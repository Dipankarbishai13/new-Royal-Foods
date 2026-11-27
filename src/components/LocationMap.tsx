import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2, MapPin, Navigation } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantConfig';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
}

function MoynaMapInner() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupError, setLookupError] = useState(false);

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    const locateMoynaBusStand = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: 'Moyna Bus Stand, Moyna, West Bengal 721629, India',
          fields: ['location', 'displayName', 'formattedAddress'],
          maxResultCount: 1,
        });

        const firstPlace = response.places?.[0];
        if (!cancelled && firstPlace?.location) {
          const lat = firstPlace.location.lat();
          const lng = firstPlace.location.lng();
          const placeData: ResolvedPlace = {
            lat,
            lng,
            displayName: RESTAURANT_INFO.name,
            formattedAddress:
              firstPlace.formattedAddress || RESTAURANT_INFO.address,
          };
          setResolvedPlace(placeData);
          if (map) {
            map.setCenter({ lat, lng });
            map.setZoom(16);
          }
        } else if (!cancelled) {
          setLookupError(true);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setLookupError(true);
        }
      }
    };

    locateMoynaBusStand();
    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    lookupError
  ) {
    return <LocationFallbackCard />;
  }

  if (!resolvedPlace) {
    return (
      <div className="w-full h-[420px] lg:h-[520px] rounded-2xl bg-[#EFECE6] border border-[#E6E0D6] flex flex-col items-center justify-center gap-3 text-[#57524A]">
        <Loader2 className="w-6 h-6 animate-spin text-[#9A6510]" aria-hidden="true" />
        <p className="text-sm font-medium">
          Locating Moyna Bus Stand on Google Maps...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[420px] lg:h-[520px] rounded-2xl overflow-hidden border border-[#E6E0D6] bg-[#EFECE6]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
        defaultZoom={16}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat: resolvedPlace.lat, lng: resolvedPlace.lng }}
          title={RESTAURANT_INFO.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#C98E24"
            borderColor="#141311"
            glyphColor="#141311"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1A1816] font-sans">
              <p className="font-display font-semibold text-sm text-[#1A1816]">
                {RESTAURANT_INFO.name}
              </p>
              <p className="mt-1 text-xs text-[#4F4A42] leading-snug">
                {RESTAURANT_INFO.address}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#9A6510]">
                Open Daily: {RESTAURANT_INFO.hoursShort}
              </p>
              <a
                href={RESTAURANT_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1A1816] underline hover:text-[#9A6510]"
              >
                <span>Open Directions</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function LocationFallbackCard() {
  return (
    <div className="w-full h-[420px] lg:h-[520px] rounded-2xl bg-[#181614] text-[#FAF8F4] border border-white/10 p-8 flex flex-col items-center justify-center text-center">
      <div className="w-14 h-14 rounded-full bg-[#C98E24]/15 text-[#E3AF4B] flex items-center justify-center mb-4">
        <MapPin className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-2xl font-semibold text-[#FAF8F4]">
        {RESTAURANT_INFO.name}
      </h3>
      <p className="mt-2 text-sm text-[#FAF8F4]/75 max-w-sm leading-relaxed">
        {RESTAURANT_INFO.address}
      </p>
      <p className="mt-2 text-xs text-[#E3AF4B]">
        {RESTAURANT_INFO.hoursDisplay}
      </p>
      <a
        href={RESTAURANT_INFO.mapsSearchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#C98E24] hover:bg-[#B47B1B] text-[#141311] text-sm font-semibold transition-colors"
      >
        <Navigation className="w-4 h-4" aria-hidden="true" />
        <span>Open Moyna Bus Stand in Google Maps</span>
      </a>
    </div>
  );
}

export function LocationMap() {
  if (!GOOGLE_MAPS_API_KEY) {
    return <LocationFallbackCard />;
  }

  return <MoynaMapInner />;
}
