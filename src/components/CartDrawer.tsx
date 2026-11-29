import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  LocateFixed,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
  RefreshCw,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  CartItem,
  CustomerDetails,
  CustomerLocation,
  DeliveryEstimate,
  OrderType,
} from '../types';
import {
  buildWhatsAppOrder,
  DELIVERY_CONFIG,
  formatDistanceKm,
  RESTAURANT_INFO,
} from '../data/restaurantConfig';
import {
  estimateDeliveryFromAddress,
  estimateDeliveryFromGps,
  PlacesLibraryLike,
  RoutesLibraryLike,
} from '../utils/deliveryDistance';
import { DietaryMark } from './DietaryMark';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onRemove: (itemId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
  mapsEnabled: boolean;
}

interface ValidationErrors {
  name?: string;
  phone?: string;
  address?: string;
}

interface SubmittedOrderSummary {
  message: string;
  url: string;
  subtotal: number;
  deliveryCharge: number;
  grandTotal: number;
  itemCount: number;
  orderType: OrderType;
  distanceKm?: number;
}

/**
 * Safely bridges Google Maps JS libraries (Places + Routes) from the root
 * APIProvider into CartDrawer without invoking hooks when no API key exists.
 */
function MapsLibrariesBridge({
  onLibrariesReady,
}: {
  onLibrariesReady: (
    placesLib: PlacesLibraryLike | null,
    routesLib: RoutesLibraryLike | null,
  ) => void;
}) {
  const placesLib = useMapsLibrary('places') as PlacesLibraryLike | null;
  const routesLib = useMapsLibrary('routes') as RoutesLibraryLike | null;

  useEffect(() => {
    onLibrariesReady(placesLib, routesLib);
  }, [placesLib, routesLib, onLibrariesReady]);

  return null;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
  onBrowseMenu,
  mapsEnabled,
}: CartDrawerProps) {
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    instructions: '',
    location: null,
  });
  const [locationStatus, setLocationStatus] = useState<
    'idle' | 'loading' | 'captured' | 'error'
  >('idle');
  const [locationError, setLocationError] = useState<string | null>(null);
  const [userRemovedLocation, setUserRemovedLocation] = useState(false);

  const [placesLib, setPlacesLib] = useState<PlacesLibraryLike | null>(null);
  const [routesLib, setRoutesLib] = useState<RoutesLibraryLike | null>(null);
  const [deliveryEstimate, setDeliveryEstimate] =
    useState<DeliveryEstimate | null>(null);
  const [distanceStatus, setDistanceStatus] = useState<
    'idle' | 'calculating' | 'ready' | 'error'
  >('idle');
  const [distanceError, setDistanceError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedOrder, setSubmittedOrder] =
    useState<SubmittedOrderSummary | null>(null);
  const [copied, setCopied] = useState(false);

  const distanceRequestIdRef = useRef(0);
  const serviceAreaBannerRef = useRef<HTMLDivElement | null>(null);

  const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );

  const activeDeliveryEstimate =
    orderType === 'delivery' ? deliveryEstimate : null;
  const isOutsideServiceArea = Boolean(
    activeDeliveryEstimate?.isOutOfServiceArea,
  );
  const deliveryCharge =
    orderType === 'delivery' &&
    activeDeliveryEstimate &&
    !activeDeliveryEstimate.isOutOfServiceArea
      ? activeDeliveryEstimate.deliveryCharge
      : 0;
  const grandTotal = subtotal + deliveryCharge;

  const handleLibrariesReady = useCallback(
    (
      places: PlacesLibraryLike | null,
      routes: RoutesLibraryLike | null,
    ) => {
      setPlacesLib(places);
      setRoutesLib(routes);
    },
    [],
  );

  // Close drawer on Escape key and lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Clear previous confirmation screen once the user adds new items or closes an empty drawer
  useEffect(() => {
    if (items.length > 0 && submittedOrder) {
      setSubmittedOrder(null);
    }
  }, [items.length, submittedOrder]);

  useEffect(() => {
    if (!isOpen && items.length === 0 && submittedOrder) {
      setSubmittedOrder(null);
    }
  }, [isOpen, items.length, submittedOrder]);

  const computeDistanceForGps = useCallback(
    async (coords: { lat: number; lng: number }) => {
      if (!mapsEnabled || (!placesLib && !routesLib)) return null;
      const requestId = ++distanceRequestIdRef.current;
      setDistanceStatus('calculating');
      setDistanceError(null);

      const estimate = await estimateDeliveryFromGps(
        coords,
        placesLib,
        routesLib,
      );

      if (requestId !== distanceRequestIdRef.current) return null;

      if (estimate) {
        setDeliveryEstimate(estimate);
        setDistanceStatus('ready');
        setDistanceError(null);
        return estimate;
      }

      setDeliveryEstimate(null);
      setDistanceStatus('error');
      setDistanceError(
        'Could not calculate road distance from your GPS location right now. You can retry or enter your delivery address.',
      );
      return null;
    },
    [mapsEnabled, placesLib, routesLib],
  );

  const computeDistanceForAddress = useCallback(
    async (rawAddress: string) => {
      const trimmed = rawAddress.trim();
      if (!mapsEnabled || (!placesLib && !routesLib) || trimmed.length < 3) {
        return null;
      }

      const requestId = ++distanceRequestIdRef.current;
      setDistanceStatus('calculating');
      setDistanceError(null);

      const estimate = await estimateDeliveryFromAddress(
        trimmed,
        placesLib,
        routesLib,
      );

      if (requestId !== distanceRequestIdRef.current) return null;

      if (estimate) {
        setDeliveryEstimate(estimate);
        setDistanceStatus('ready');
        setDistanceError(null);
        return estimate;
      }

      setDeliveryEstimate(null);
      setDistanceStatus('error');
      setDistanceError(
        'Could not find distance for this address. Please add a nearby village, road, or PIN code (e.g. Moyna, West Bengal) or capture your GPS location.',
      );
      return null;
    },
    [mapsEnabled, placesLib, routesLib],
  );

  // Automatically calculate delivery distance from GPS (preferred) or typed address (fallback)
  useEffect(() => {
    if (!isOpen || items.length === 0 || orderType !== 'delivery') {
      return;
    }

    if (!mapsEnabled || (!placesLib && !routesLib)) {
      return;
    }

    // Priority 1: Use captured GPS location when available
    if (customer.location) {
      void computeDistanceForGps({
        lat: customer.location.lat,
        lng: customer.location.lng,
      });
      return;
    }

    // Priority 2: Customer hasn't provided GPS -> find distance from entered delivery address
    const trimmedAddress = customer.address.trim();
    if (trimmedAddress.length < 4) {
      distanceRequestIdRef.current += 1;
      setDeliveryEstimate(null);
      setDistanceStatus('idle');
      setDistanceError(null);
      return;
    }

    const debounceTimer = window.setTimeout(() => {
      void computeDistanceForAddress(trimmedAddress);
    }, 700);

    return () => {
      window.clearTimeout(debounceTimer);
    };
  }, [
    isOpen,
    items.length,
    orderType,
    mapsEnabled,
    placesLib,
    routesLib,
    customer.location,
    customer.address,
    computeDistanceForGps,
    computeDistanceForAddress,
  ]);

  const captureCustomerLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setLocationStatus('error');
      setLocationError(
        'Location sharing is not supported on this browser. Enter your delivery address below to calculate distance.',
      );
      return;
    }

    setUserRemovedLocation(false);
    setLocationStatus('loading');
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const captured: CustomerLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
          capturedAt: new Date().toISOString(),
        };
        setCustomer((prev) => ({ ...prev, location: captured }));
        setLocationStatus('captured');
      },
      (err) => {
        setLocationStatus('error');
        if (err.code === err.PERMISSION_DENIED) {
          setLocationError(
            'Location access was denied. Distance will be calculated from your entered delivery address below.',
          );
        } else if (err.code === err.TIMEOUT) {
          setLocationError(
            'Location request timed out. Try again or enter your delivery address below.',
          );
        } else {
          setLocationError(
            'Could not determine your GPS location. Distance will be calculated from your delivery address below.',
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      },
    );
  }, []);

  const handleRemoveLocation = () => {
    setUserRemovedLocation(true);
    setCustomer((prev) => ({ ...prev, location: null }));
    setLocationStatus('idle');
    setLocationError(null);
    setDeliveryEstimate(null);
    setDistanceStatus('idle');
    setDistanceError(null);
  };

  // If browser geolocation permission was already granted by the user,
  // refresh location automatically when opening the cart for Home Delivery unless explicitly removed.
  useEffect(() => {
    if (
      !isOpen ||
      orderType !== 'delivery' ||
      items.length === 0 ||
      customer.location ||
      userRemovedLocation ||
      locationStatus === 'loading'
    ) {
      return;
    }

    if ('permissions' in navigator && 'geolocation' in navigator) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((result) => {
          if (result.state === 'granted') {
            captureCustomerLocation();
          }
        })
        .catch(() => {
          // Permissions API not supported; wait for explicit button tap
        });
    }
  }, [
    isOpen,
    orderType,
    items.length,
    customer.location,
    userRemovedLocation,
    locationStatus,
    captureCustomerLocation,
  ]);

  if (!isOpen) return null;

  const validateForm = (): boolean => {
    const nextErrors: ValidationErrors = {};
    const trimmedName = customer.name.trim();
    const cleanedPhone = customer.phone.replace(/[^\d]/g, '');
    const trimmedAddress = customer.address.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (cleanedPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (orderType === 'delivery' && trimmedAddress.length < 5) {
      nextErrors.address =
        'Please provide your delivery address or nearby landmark.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (items.length === 0 || isSubmitting) return;
    if (!validateForm()) return;

    let finalEstimate: DeliveryEstimate | null =
      orderType === 'delivery' ? deliveryEstimate : null;

    // For Home Delivery, ensure distance is verified before placing the order
    if (orderType === 'delivery') {
      if (finalEstimate?.isOutOfServiceArea) {
        serviceAreaBannerRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        return;
      }

      if (!finalEstimate && mapsEnabled && (placesLib || routesLib)) {
        setIsSubmitting(true);
        try {
          if (customer.location) {
            finalEstimate = await computeDistanceForGps({
              lat: customer.location.lat,
              lng: customer.location.lng,
            });
          } else {
            finalEstimate = await computeDistanceForAddress(customer.address);
          }
        } finally {
          setIsSubmitting(false);
        }

        if (finalEstimate?.isOutOfServiceArea) {
          serviceAreaBannerRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
          return;
        }
      }
    }

    const orderPayload = buildWhatsAppOrder(
      items,
      orderType,
      customer,
      finalEstimate,
    );

    setSubmittedOrder({
      message: orderPayload.message,
      url: orderPayload.url,
      subtotal: orderPayload.subtotal,
      deliveryCharge: orderPayload.deliveryCharge,
      grandTotal: orderPayload.grandTotal,
      itemCount: totalItems,
      orderType,
      distanceKm: finalEstimate?.distanceKm,
    });

    // Open WhatsApp checkout link in a new tab using an anchor click
    const link = document.createElement('a');
    link.href = orderPayload.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clear the cart immediately after the order is placed
    onClearCart();
    setCustomer((prev) => ({ ...prev, instructions: '' }));
    setErrors({});
  };

  const handleCopyMessage = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Cart"
    >
      {mapsEnabled && (
        <MapsLibrariesBridge onLibrariesReady={handleLibrariesReady} />
      )}

      {/* Scrim Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#FAF8F4] text-[#1A1816] h-full flex flex-col shadow-2xl border-l border-[#E6E0D6]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#141311] text-[#FAF8F4] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShoppingBag
              className="w-5 h-5 text-[#D49B35] shrink-0"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-semibold truncate">
              Your Order ({totalItems})
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-[#FAF8F4]/70 hover:text-[#E3AF4B] px-2 py-1 transition-colors cursor-pointer"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart drawer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Post-Order Confirmation State (Cart Cleared) */}
        {items.length === 0 && submittedOrder ? (
          <div className="flex-1 flex flex-col items-center justify-center px-7 py-10 text-center overflow-y-auto">
            <div className="w-14 h-14 rounded-full bg-[#1B7A43]/12 text-[#1B7A43] flex items-center justify-center mb-4">
              <Check className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#1A1816]">
              Order Placed!
            </h3>
            <p className="mt-2 text-sm text-[#57524A] max-w-xs leading-relaxed">
              Your cart has been cleared and your order for{' '}
              <span className="font-semibold text-[#1A1816]">
                {submittedOrder.itemCount}{' '}
                {submittedOrder.itemCount === 1 ? 'item' : 'items'}
              </span>{' '}
              has been prepared for WhatsApp.
            </p>

            {/* Order Total Breakdown */}
            <div className="mt-5 w-full rounded-xl bg-white border border-[#E6E0D6] p-4 text-left space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#57524A]">
                <span>Itemized Subtotal</span>
                <span className="font-semibold text-[#1A1816] tabular-nums">
                  ₹{submittedOrder.subtotal}
                </span>
              </div>
              {submittedOrder.orderType === 'delivery' &&
                typeof submittedOrder.distanceKm === 'number' && (
                  <div className="flex items-center justify-between text-[#57524A]">
                    <span>
                      Delivery Charge ({formatDistanceKm(submittedOrder.distanceKm)}{' '}
                      km)
                    </span>
                    <span className="font-semibold text-[#1A1816] tabular-nums">
                      ₹{submittedOrder.deliveryCharge}
                    </span>
                  </div>
                )}
              <div className="pt-2 border-t border-[#EFECE6] flex items-center justify-between text-sm font-bold text-[#1A1816]">
                <span>Total Payable</span>
                <span className="tabular-nums">₹{submittedOrder.grandTotal}</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#6B645A] max-w-xs">
              If WhatsApp did not open automatically, tap below to send your
              order or copy the summary.
            </p>

            <div className="mt-4 w-full flex items-center gap-2">
              <a
                href={submittedOrder.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl bg-[#1B7A43] hover:bg-[#156235] text-white text-xs font-semibold transition-colors"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl border border-[#DCD5C9] bg-white hover:bg-[#EFECE6] text-xs font-semibold text-[#1A1816] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-3.5 h-3.5 text-[#1B7A43]"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmittedOrder(null);
                onClose();
                onBrowseMenu();
              }}
              className="mt-5 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-sm font-semibold transition-colors cursor-pointer"
            >
              Order More Dishes
            </button>
          </div>
        ) : items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
            <div className="w-14 h-14 rounded-full bg-[#EFECE6] text-[#9A6510] flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#1A1816]">
              Your cart is empty
            </h3>
            <p className="mt-2 text-sm text-[#57524A] max-w-xs leading-relaxed">
              Add freshly prepared Biryani, Rolls, Starters, or Curries to send
              your order directly to {RESTAURANT_INFO.name} on WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseMenu();
              }}
              className="mt-6 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-sm font-semibold transition-colors cursor-pointer"
            >
              Explore Menu
            </button>
          </div>
        ) : (
          /* Scrollable Items + Checkout Form */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex-1 flex flex-col min-h-0"
          >
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Itemized List */}
              <section aria-label="Cart items">
                <ul className="divide-y divide-[#E6E0D6]">
                  {items.map(({ item, quantity }) => (
                    <li key={item.id} className="py-3.5 first:pt-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <DietaryMark isVeg={item.isVeg} showLabel={false} />
                            <h3 className="text-sm font-semibold text-[#1A1816] truncate">
                              {item.name}
                            </h3>
                          </div>
                          <p className="mt-0.5 text-xs text-[#6B645A] tabular-nums">
                            ₹{item.price} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="p-1.5 text-[#7D756A] hover:text-[#A62B2B] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#DCD5C9] bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1A1816] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[28px] text-center text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement(item.id)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1A1816] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#1A1816] tabular-nums">
                          ₹{item.price * quantity}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Order Type Toggle */}
              <section
                aria-label="Order type"
                className="pt-4 border-t border-[#E6E0D6]"
              >
                <span className="block text-sm font-semibold text-[#1A1816] mb-2.5">
                  Order Type
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#EFECE6]">
                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('delivery');
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      orderType === 'delivery'
                        ? 'bg-white text-[#1A1816] shadow-xs'
                        : 'text-[#57524A] hover:text-[#1A1816]'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Home Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('pickup');
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[40px] rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      orderType === 'pickup'
                        ? 'bg-white text-[#1A1816] shadow-xs'
                        : 'text-[#57524A] hover:text-[#1A1816]'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Self Pickup</span>
                  </button>
                </div>

                {orderType === 'delivery' ? (
                  <p className="mt-2.5 text-xs text-[#57524A]">
                    Home delivery within{' '}
                    <span className="font-semibold text-[#1A1816]">
                      {DELIVERY_CONFIG.maxDistanceKm} km
                    </span>{' '}
                    of Moyna Bus Stand (₹{DELIVERY_CONFIG.minCharge} up to 1.3
                    km, +₹10 each extra km up to ₹{DELIVERY_CONFIG.maxCharge}).
                  </p>
                ) : (
                  <p className="mt-2.5 flex items-start gap-2 text-xs text-[#57524A]">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#9A6510] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Pickup at: {RESTAURANT_INFO.name},{' '}
                      {RESTAURANT_INFO.shortAddress} (No delivery charge)
                    </span>
                  </p>
                )}
              </section>

              {/* Customer Details Form */}
              <section
                aria-label="Customer details"
                className="space-y-4 pt-4 border-t border-[#E6E0D6]"
              >
                <h3 className="font-sans text-sm font-semibold text-[#1A1816]">
                  Your Details
                </h3>

                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block text-xs font-medium text-[#4F4A42] mb-1.5"
                  >
                    Customer Name <span className="text-[#A62B2B]">*</span>
                  </label>
                  <input
                    id="cart-customer-name"
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => {
                      setCustomer((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#1A1816] placeholder:text-[#9A9389] focus:outline-none focus:ring-2 focus:ring-[#C98E24]/40 ${
                      errors.name
                        ? 'border-[#A62B2B]'
                        : 'border-[#DCD5C9] focus:border-[#9A6510]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A62B2B]">
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Customer Phone */}
                <div>
                  <label
                    htmlFor="cart-customer-phone"
                    className="block text-xs font-medium text-[#4F4A42] mb-1.5"
                  >
                    Phone Number <span className="text-[#A62B2B]">*</span>
                  </label>
                  <input
                    id="cart-customer-phone"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => {
                      setCustomer((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }));
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 9876543210"
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#1A1816] placeholder:text-[#9A9389] focus:outline-none focus:ring-2 focus:ring-[#C98E24]/40 ${
                      errors.phone
                        ? 'border-[#A62B2B]'
                        : 'border-[#DCD5C9] focus:border-[#9A6510]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A62B2B]">
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Delivery Address (Required for Home Delivery) */}
                {orderType === 'delivery' && (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="cart-customer-address"
                        className="block text-xs font-medium text-[#4F4A42]"
                      >
                        Delivery Address / Landmark{' '}
                        <span className="text-[#A62B2B]">*</span>
                      </label>
                      {!customer.location &&
                        mapsEnabled &&
                        customer.address.trim().length >= 3 && (
                          <button
                            type="button"
                            onClick={() =>
                              void computeDistanceForAddress(customer.address)
                            }
                            disabled={distanceStatus === 'calculating'}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A6510] hover:text-[#1A1816] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Navigation
                              className="w-3 h-3"
                              aria-hidden="true"
                            />
                            <span>Check distance</span>
                          </button>
                        )}
                    </div>
                    <textarea
                      id="cart-customer-address"
                      rows={2}
                      required
                      value={customer.address}
                      onChange={(e) => {
                        setCustomer((prev) => ({
                          ...prev,
                          address: e.target.value,
                        }));
                        if (errors.address)
                          setErrors((prev) => ({
                            ...prev,
                            address: undefined,
                          }));
                      }}
                      placeholder="House / village / road & nearest landmark (e.g. Moyna Bazar, WB 721629)"
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-[#1A1816] placeholder:text-[#9A9389] focus:outline-none focus:ring-2 focus:ring-[#C98E24]/40 resize-none ${
                        errors.address
                          ? 'border-[#A62B2B]'
                          : 'border-[#DCD5C9] focus:border-[#9A6510]'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A62B2B]">
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Customer GPS Location Capture (Home Delivery Only) */}
                {orderType === 'delivery' && (
                  <div className="pt-1">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium text-[#4F4A42]">
                        Customer Location Pin (GPS)
                      </span>
                      <span className="text-[11px] text-[#7D756A]">
                        Sent in WhatsApp order
                      </span>
                    </div>

                    {customer.location ? (
                      <div className="p-3 rounded-lg bg-white border border-[#1B7A43]/40 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 min-w-0">
                            <LocateFixed
                              className="w-4 h-4 text-[#1B7A43] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <div className="text-xs min-w-0">
                              <p className="font-semibold text-[#1B7A43]">
                                Location Captured
                              </p>
                              <p className="mt-0.5 text-[#4F4A42] tabular-nums truncate">
                                {customer.location.lat.toFixed(6)},{' '}
                                {customer.location.lng.toFixed(6)}
                                {customer.location.accuracy
                                  ? ` · ±${customer.location.accuracy}m`
                                  : ''}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleRemoveLocation}
                            aria-label="Remove captured location"
                            className="p-1 text-[#7D756A] hover:text-[#A62B2B] transition-colors cursor-pointer shrink-0"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3 pt-1 border-t border-[#EFECE6] text-xs">
                          <a
                            href={`https://www.google.com/maps?q=${customer.location.lat.toFixed(6)},${customer.location.lng.toFixed(6)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#9A6510] hover:text-[#1A1816] transition-colors"
                          >
                            <span>Verify Pin on Maps</span>
                            <ExternalLink
                              className="w-3 h-3"
                              aria-hidden="true"
                            />
                          </a>
                          <span className="text-[#DCD5C9]" aria-hidden="true">
                            ·
                          </span>
                          <button
                            type="button"
                            onClick={captureCustomerLocation}
                            disabled={locationStatus === 'loading'}
                            className="inline-flex items-center gap-1 font-medium text-[#57524A] hover:text-[#1A1816] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <RefreshCw className="w-3 h-3" aria-hidden="true" />
                            <span>Refresh</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <button
                          type="button"
                          onClick={captureCustomerLocation}
                          disabled={locationStatus === 'loading'}
                          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#DCD5C9] bg-white hover:border-[#9A6510] hover:text-[#9A6510] text-xs font-semibold text-[#1A1816] transition-colors cursor-pointer disabled:opacity-60"
                        >
                          {locationStatus === 'loading' ? (
                            <>
                              <Loader2
                                className="w-4 h-4 animate-spin text-[#9A6510] shrink-0"
                                aria-hidden="true"
                              />
                              <span>Capturing your GPS location...</span>
                            </>
                          ) : (
                            <>
                              <LocateFixed
                                className="w-4 h-4 text-[#9A6510] shrink-0"
                                aria-hidden="true"
                              />
                              <span>Capture My Current Location</span>
                            </>
                          )}
                        </button>
                        <p className="text-[11px] text-[#6B645A] leading-snug">
                          Share your live GPS pin for exact distance &amp; rider
                          navigation. If unavailable, we automatically measure
                          distance from your delivery address above.
                        </p>
                        {locationError && (
                          <p className="flex items-start gap-1.5 text-xs text-[#A62B2B]">
                            <AlertCircle
                              className="w-3.5 h-3.5 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{locationError}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Delivery Distance & Service Area Status */}
                {orderType === 'delivery' && (
                  <div ref={serviceAreaBannerRef} className="pt-1">
                    {distanceStatus === 'calculating' && (
                      <div className="p-3 rounded-lg bg-white border border-[#E6E0D6] flex items-center gap-2.5 text-xs text-[#57524A]">
                        <Loader2
                          className="w-4 h-4 animate-spin text-[#9A6510] shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          Calculating distance from {RESTAURANT_INFO.landmark}...
                        </span>
                      </div>
                    )}

                    {distanceStatus === 'ready' &&
                      activeDeliveryEstimate &&
                      activeDeliveryEstimate.isOutOfServiceArea && (
                        <div
                          role="alert"
                          className="p-4 rounded-xl bg-[#FDF2F2] border border-[#A62B2B]/40 space-y-2.5"
                        >
                          <div className="flex items-start gap-2.5">
                            <AlertTriangle
                              className="w-4 h-4 text-[#A62B2B] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <div className="text-xs leading-relaxed">
                              <p className="font-bold text-[#A62B2B]">
                                You are outside of the service area
                              </p>
                              <p className="mt-1 text-[#5E2323]">
                                Your{' '}
                                {activeDeliveryEstimate.source === 'gps'
                                  ? 'current GPS location'
                                  : 'entered delivery address'}{' '}
                                is{' '}
                                <span className="font-semibold tabular-nums">
                                  {formatDistanceKm(
                                    activeDeliveryEstimate.distanceKm,
                                  )}{' '}
                                  km
                                </span>{' '}
                                away from {RESTAURANT_INFO.name} (
                                {RESTAURANT_INFO.landmark}). Home delivery is
                                available within{' '}
                                {DELIVERY_CONFIG.maxDistanceKm} km only.
                              </p>
                              {activeDeliveryEstimate.resolvedLabel && (
                                <p className="mt-1 text-[11px] text-[#7A3A3A]">
                                  Matched location:{' '}
                                  {activeDeliveryEstimate.resolvedLabel}
                                </p>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setOrderType('pickup');
                              setErrors((prev) => ({
                                ...prev,
                                address: undefined,
                              }));
                            }}
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Store className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Switch to Self Pickup Instead</span>
                          </button>
                        </div>
                      )}

                    {distanceStatus === 'ready' &&
                      activeDeliveryEstimate &&
                      !activeDeliveryEstimate.isOutOfServiceArea && (
                        <div className="p-3 rounded-lg bg-white border border-[#1B7A43]/35 space-y-1 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B7A43]">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                Distance:{' '}
                                {formatDistanceKm(
                                  activeDeliveryEstimate.distanceKm,
                                )}{' '}
                                km
                              </span>
                            </span>
                            <span className="font-bold text-[#1A1816] tabular-nums">
                              Delivery: ₹{activeDeliveryEstimate.deliveryCharge}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#57524A]">
                            Calculated from{' '}
                            {activeDeliveryEstimate.source === 'gps'
                              ? 'your GPS location'
                              : 'your delivery address'}
                            {activeDeliveryEstimate.durationMinutes
                              ? ` · ~${activeDeliveryEstimate.durationMinutes} min drive`
                              : ''}
                          </p>
                          {activeDeliveryEstimate.resolvedLabel && (
                            <p className="text-[11px] text-[#6B645A] truncate">
                              Matched: {activeDeliveryEstimate.resolvedLabel}
                            </p>
                          )}
                        </div>
                      )}

                    {distanceStatus === 'error' && distanceError && (
                      <div className="p-3 rounded-lg bg-[#FFF8EB] border border-[#D49B35]/50 flex items-start gap-2 text-xs text-[#6B4A10]">
                        <AlertCircle
                          className="w-4 h-4 text-[#9A6510] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{distanceError}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Special Instructions */}
                <div>
                  <label
                    htmlFor="cart-customer-instructions"
                    className="block text-xs font-medium text-[#4F4A42] mb-1.5"
                  >
                    Special Instructions{' '}
                    <span className="text-[#7D756A]">(Optional)</span>
                  </label>
                  <input
                    id="cart-customer-instructions"
                    type="text"
                    value={customer.instructions}
                    onChange={(e) =>
                      setCustomer((prev) => ({
                        ...prev,
                        instructions: e.target.value,
                      }))
                    }
                    placeholder="e.g. Less spicy, extra onion, pack separately"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD5C9] text-sm text-[#1A1816] placeholder:text-[#9A9389] focus:outline-none focus:border-[#9A6510] focus:ring-2 focus:ring-[#C98E24]/40"
                  />
                </div>
              </section>

              {/* Final Bill Breakdown */}
              <section
                aria-label="Order total breakdown"
                className="p-4 rounded-xl bg-white border border-[#E6E0D6] space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs text-[#57524A]">
                  <span>Itemized Subtotal</span>
                  <span className="font-semibold text-[#1A1816] tabular-nums">
                    ₹{subtotal}
                  </span>
                </div>

                {orderType === 'delivery' ? (
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57524A]">
                    <span>
                      Delivery Charge
                      {activeDeliveryEstimate && !isOutsideServiceArea
                        ? ` (${formatDistanceKm(activeDeliveryEstimate.distanceKm)} km)`
                        : ` (₹${DELIVERY_CONFIG.minCharge}–₹${DELIVERY_CONFIG.maxCharge})`}
                    </span>
                    {distanceStatus === 'calculating' ? (
                      <span className="text-[#9A6510] font-medium">
                        Calculating...
                      </span>
                    ) : isOutsideServiceArea ? (
                      <span className="text-[#A62B2B] font-semibold">
                        Outside {DELIVERY_CONFIG.maxDistanceKm} km
                      </span>
                    ) : activeDeliveryEstimate ? (
                      <span className="font-semibold text-[#1A1816] tabular-nums">
                        ₹{deliveryCharge}
                      </span>
                    ) : (
                      <span className="text-[#7D756A]">
                        Enter address / GPS
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs text-[#57524A]">
                    <span>Self Pickup Charge</span>
                    <span className="font-semibold text-[#1B7A43]">Free</span>
                  </div>
                )}

                <div className="pt-2.5 border-t border-[#EFECE6] flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-[#1A1816]">
                      Total Payable
                    </span>
                    <p className="text-[11px] text-[#6B645A]">
                      Pay directly on delivery or at pickup counter
                    </p>
                  </div>
                  <span className="text-xl font-bold text-[#1A1816] tabular-nums">
                    ₹{grandTotal}
                  </span>
                </div>
              </section>
            </div>

            {/* Sticky Drawer Footer CTA */}
            <div className="px-6 py-4 bg-white border-t border-[#E6E0D6] shrink-0">
              <button
                type="submit"
                disabled={
                  isOutsideServiceArea ||
                  distanceStatus === 'calculating' ||
                  isSubmitting
                }
                className={`w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isOutsideServiceArea
                    ? 'bg-[#DCD5C9] text-[#6B645A] cursor-not-allowed'
                    : 'bg-[#1B7A43] hover:bg-[#156235] text-white cursor-pointer focus-visible:outline-[#1B7A43] disabled:opacity-65'
                }`}
              >
                {distanceStatus === 'calculating' || isSubmitting ? (
                  <>
                    <Loader2
                      className="w-4 h-4 animate-spin shrink-0"
                      aria-hidden="true"
                    />
                    <span>Checking delivery distance...</span>
                  </>
                ) : isOutsideServiceArea ? (
                  <>
                    <AlertTriangle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Outside of Service Area (&gt; 8 km)</span>
                  </>
                ) : (
                  <>
                    <MessageCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Send Order on WhatsApp · ₹{grandTotal}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
