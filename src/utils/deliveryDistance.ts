import {
  DELIVERY_CONFIG,
  getDeliveryChargeForDistance,
} from '../data/restaurantConfig';
import { DeliveryEstimate } from '../types';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface PlacesLibraryLike {
  Place: {
    searchByText: (request: {
      textQuery: string;
      fields: string[];
      maxResultCount?: number;
      locationBias?: {
        center: LatLngPoint;
        radius: number;
      };
    }) => Promise<{
      places?: Array<{
        location?: { lat: () => number; lng: () => number } | null;
        displayName?: string | null;
        formattedAddress?: string | null;
      }>;
    }>;
  };
}

export interface RoutesLibraryLike {
  Route?: {
    computeRoutes: (request: {
      origin: LatLngPoint | string;
      destination: LatLngPoint | string;
      travelMode: 'DRIVING';
      fields: string[];
    }) => Promise<{
      routes?: Array<{
        distanceMeters?: number;
        durationMillis?: number;
      }>;
    }>;
  };
}

const RESTAURANT_SEARCH_QUERY =
  'Moyna Bus Stand, Moyna, West Bengal 721629, India';

// Session cache for the API-resolved restaurant origin (never hardcoded)
let cachedRestaurantOrigin: LatLngPoint | null = null;
let pendingOriginPromise: Promise<LatLngPoint | null> | null = null;

function isQuotaError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err);
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('OVER_QUERY_LIMIT') ||
    message.includes('429')
  );
}

function notifyQuotaIfNeeded(err: unknown): boolean {
  if (isQuotaError(err)) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    return true;
  }
  return false;
}

/**
 * Computes straight-line distance in meters between two API/GPS coordinates
 * as a fallback if road routing is unavailable for a remote rural pin.
 */
function haversineDistanceMeters(a: LatLngPoint, b: LatLngPoint): number {
  const earthRadiusMeters = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * earthRadiusMeters * Math.asin(Math.min(1, Math.sqrt(h)));
}

function buildDeliveryEstimate(params: {
  distanceMeters: number;
  durationMillis?: number;
  source: 'gps' | 'address';
  method: 'routes' | 'straight-line';
  resolvedLabel?: string;
  destinationCoords?: LatLngPoint;
}): DeliveryEstimate {
  const roundedKm = Math.round((params.distanceMeters / 1000) * 100) / 100;
  const slabCharge = getDeliveryChargeForDistance(roundedKm);
  const isOutOfServiceArea =
    slabCharge === null || roundedKm > DELIVERY_CONFIG.maxDistanceKm;
  const deliveryCharge = slabCharge ?? 0;
  const durationMinutes =
    typeof params.durationMillis === 'number' && params.durationMillis > 0
      ? Math.max(1, Math.round(params.durationMillis / 60000))
      : undefined;

  return {
    distanceKm: roundedKm,
    distanceMeters: Math.round(params.distanceMeters),
    durationMinutes,
    deliveryCharge,
    isOutOfServiceArea,
    source: params.source,
    method: params.method,
    resolvedLabel: params.resolvedLabel,
    destinationCoords: params.destinationCoords,
  };
}

/**
 * Resolves the restaurant origin from Google Maps Places API (New).
 */
export async function resolveRestaurantOrigin(
  placesLib: PlacesLibraryLike | null,
): Promise<LatLngPoint | null> {
  if (cachedRestaurantOrigin) {
    return cachedRestaurantOrigin;
  }
  if (!placesLib) {
    return null;
  }
  if (pendingOriginPromise) {
    return pendingOriginPromise;
  }

  pendingOriginPromise = (async () => {
    try {
      const response = await placesLib.Place.searchByText({
        textQuery: RESTAURANT_SEARCH_QUERY,
        fields: ['location', 'displayName', 'formattedAddress'],
        maxResultCount: 1,
      });
      const firstPlace = response.places?.[0];
      if (firstPlace?.location) {
        cachedRestaurantOrigin = {
          lat: firstPlace.location.lat(),
          lng: firstPlace.location.lng(),
        };
        return cachedRestaurantOrigin;
      }
      return null;
    } catch (err) {
      notifyQuotaIfNeeded(err);
      return null;
    } finally {
      pendingOriginPromise = null;
    }
  })();

  return pendingOriginPromise;
}

/**
 * Computes road distance using the modern Maps JS Routes API (`Route.computeRoutes`).
 * Docs: https://developers.google.com/maps/documentation/javascript/reference/route?utm_campaign=gmp_mcp_codeassist_v1_aistudio
 */
async function computeRoadRoute(
  routesLib: RoutesLibraryLike | null,
  origin: LatLngPoint | string,
  destination: LatLngPoint | string,
): Promise<{ distanceMeters: number; durationMillis?: number } | null> {
  if (!routesLib?.Route?.computeRoutes) return null;

  try {
    const response = await routesLib.Route.computeRoutes({
      origin,
      destination,
      travelMode: 'DRIVING',
      fields: ['distanceMeters', 'durationMillis'],
    });

    const primaryRoute = response?.routes?.[0];
    if (
      primaryRoute &&
      typeof primaryRoute.distanceMeters === 'number' &&
      Number.isFinite(primaryRoute.distanceMeters)
    ) {
      return {
        distanceMeters: primaryRoute.distanceMeters,
        durationMillis: primaryRoute.durationMillis,
      };
    }
    return null;
  } catch (err) {
    notifyQuotaIfNeeded(err);
    return null;
  }
}

/**
 * Calculates distance & ₹10/km delivery fee from the restaurant to a customer GPS pin.
 */
export async function estimateDeliveryFromGps(
  customerCoords: LatLngPoint,
  placesLib: PlacesLibraryLike | null,
  routesLib: RoutesLibraryLike | null,
): Promise<DeliveryEstimate | null> {
  const originPoint = await resolveRestaurantOrigin(placesLib);
  const routeOrigin: LatLngPoint | string =
    originPoint ?? RESTAURANT_SEARCH_QUERY;

  const roadRoute = await computeRoadRoute(
    routesLib,
    routeOrigin,
    customerCoords,
  );
  if (roadRoute) {
    return buildDeliveryEstimate({
      distanceMeters: roadRoute.distanceMeters,
      durationMillis: roadRoute.durationMillis,
      source: 'gps',
      method: 'routes',
      destinationCoords: customerCoords,
    });
  }

  if (originPoint) {
    const straightMeters = haversineDistanceMeters(originPoint, customerCoords);
    return buildDeliveryEstimate({
      distanceMeters: straightMeters,
      source: 'gps',
      method: 'straight-line',
      destinationCoords: customerCoords,
    });
  }

  return null;
}

/**
 * Resolves a customer's typed delivery address via Places API (New) Text Search
 * and computes driving distance from the restaurant via Routes API (`Route.computeRoutes`).
 */
export async function estimateDeliveryFromAddress(
  rawAddress: string,
  placesLib: PlacesLibraryLike | null,
  routesLib: RoutesLibraryLike | null,
): Promise<DeliveryEstimate | null> {
  const trimmed = rawAddress.trim();
  if (trimmed.length < 3) return null;

  const originPoint = await resolveRestaurantOrigin(placesLib);
  const routeOrigin: LatLngPoint | string =
    originPoint ?? RESTAURANT_SEARCH_QUERY;

  let resolvedCoords: LatLngPoint | undefined;
  let resolvedLabel: string | undefined;

  if (placesLib) {
    const hasRegionHint = /west\s*bengal|\bwb\b|india|\b72\d{4}\b/i.test(
      trimmed,
    );
    const queriesToTry = hasRegionHint
      ? [trimmed]
      : [trimmed, `${trimmed}, Moyna, West Bengal, India`];

    for (const query of queriesToTry) {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['location', 'displayName', 'formattedAddress'],
          maxResultCount: 1,
          ...(originPoint
            ? {
                locationBias: {
                  center: originPoint,
                  radius: 35000,
                },
              }
            : {}),
        });
        const firstPlace = response.places?.[0];
        if (firstPlace?.location) {
          resolvedCoords = {
            lat: firstPlace.location.lat(),
            lng: firstPlace.location.lng(),
          };
          resolvedLabel =
            firstPlace.formattedAddress || firstPlace.displayName || undefined;
          break;
        }
      } catch (err) {
        if (notifyQuotaIfNeeded(err)) {
          return null;
        }
      }
    }
  }

  // Compute driving distance using resolved coordinates if available, else the address text
  const destinationTarget: LatLngPoint | string =
    resolvedCoords ??
    (/west\s*bengal|india/i.test(trimmed)
      ? trimmed
      : `${trimmed}, West Bengal, India`);

  const roadRoute = await computeRoadRoute(
    routesLib,
    routeOrigin,
    destinationTarget,
  );
  if (roadRoute) {
    return buildDeliveryEstimate({
      distanceMeters: roadRoute.distanceMeters,
      durationMillis: roadRoute.durationMillis,
      source: 'address',
      method: 'routes',
      resolvedLabel,
      destinationCoords: resolvedCoords,
    });
  }

  if (originPoint && resolvedCoords) {
    const straightMeters = haversineDistanceMeters(originPoint, resolvedCoords);
    return buildDeliveryEstimate({
      distanceMeters: straightMeters,
      source: 'address',
      method: 'straight-line',
      resolvedLabel,
      destinationCoords: resolvedCoords,
    });
  }

  return null;
}
