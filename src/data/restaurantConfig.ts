import { CartItem, CustomerDetails, DeliveryEstimate, OrderType } from '../types';

/**
 * ============================================================================
 * NEW ROYAL FOODS — RESTAURANT CONFIGURATION
 * ============================================================================
 * Update brand contact details, hours, delivery rates, social links, or logo paths here.
 */
export const DELIVERY_CONFIG = {
  maxDistanceKm: 8,
  minCharge: 10,
  maxCharge: 80,
} as const;

export const DELIVERY_CHARGE_SLABS = [
  { maxKm: 1.3, charge: 10 },
  { maxKm: 2.3, charge: 20 },
  { maxKm: 3.3, charge: 30 },
  { maxKm: 4.3, charge: 40 },
  { maxKm: 5.3, charge: 50 },
  { maxKm: 6.3, charge: 60 },
  { maxKm: 7.3, charge: 70 },
  { maxKm: 8.0, charge: 80 },
] as const;

export function getDeliveryChargeForDistance(distanceKm: number): number | null {
  if (distanceKm < 0 || distanceKm > DELIVERY_CONFIG.maxDistanceKm) {
    return null;
  }
  const matchedSlab = DELIVERY_CHARGE_SLABS.find(
    (slab) => distanceKm <= slab.maxKm,
  );
  return matchedSlab ? matchedSlab.charge : null;
}

export function formatDistanceKm(distanceKm: number): string {
  const hundredths = Math.round(distanceKm * 100);
  return hundredths % 10 === 0 ? distanceKm.toFixed(1) : distanceKm.toFixed(2);
}

export const RESTAURANT_INFO = {
  name: 'New ROYAL FOODS',
  shortName: 'ROYAL FOODS',
  tagline:
    'Serving fresh, flavorful local favorites and hearty meals right at Moyna Bus Stand. Quality ingredients, generous portions, and fast takeaway or local delivery.',
  address: 'Bus Stand, Moyna (Hoglabarhi), Moyna, West Bengal 721629, India',
  shortAddress: 'Bus Stand, Moyna (Hoglabarhi), WB 721629',
  landmark: 'Moyna Bus Stand',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61590602376364',
  hoursDisplay: 'Monday – Sunday: 1:00 PM – 10:00 PM',
  hoursShort: '1:00 PM – 10:00 PM',
  openHourIst: 13, // 1:00 PM IST
  closeHourIst: 22, // 10:00 PM IST
  phoneDisplay: '+91 7364010755',
  phoneHref: 'tel:+917364010755',
  whatsappNumber: '917364010755',
  whatsappDirectUrl: 'https://wa.me/917364010755',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Moyna+Bus+Stand+West+Bengal+721629+India',
  // Official New ROYAL FOODS company logo & hero imagery
  logoImage: '/assets/aistudio/aaaaa_6f989400.jpg',
  heroImage: '/src/assets/images/hero_royal_feast_1795757844860.jpg',
} as const;

export const OPENING_HOURS_SCHEDULE = [
  { day: 'Monday', hours: '1:00 PM – 10:00 PM' },
  { day: 'Tuesday', hours: '1:00 PM – 10:00 PM' },
  { day: 'Wednesday', hours: '1:00 PM – 10:00 PM' },
  { day: 'Thursday', hours: '1:00 PM – 10:00 PM' },
  { day: 'Friday', hours: '1:00 PM – 10:00 PM' },
  { day: 'Saturday', hours: '1:00 PM – 10:00 PM' },
  { day: 'Sunday', hours: '1:00 PM – 10:00 PM' },
] as const;

/**
 * Checks if the kitchen is currently open based on India Standard Time (Asia/Kolkata).
 */
export function getKitchenOpenStatus(): { isOpen: boolean; label: string } {
  try {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    });
    const currentHour = Number(formatter.format(new Date()));
    const isOpen =
      currentHour >= RESTAURANT_INFO.openHourIst &&
      currentHour < RESTAURANT_INFO.closeHourIst;
    return {
      isOpen,
      label: isOpen ? 'Open Now' : 'Opens Daily at 1:00 PM',
    };
  } catch {
    return {
      isOpen: true,
      label: 'Open Daily 1:00 PM – 10:00 PM',
    };
  }
}

/**
 * Formats an itemized WhatsApp order message and returns both the raw text
 * and the encoded wa.me checkout URL.
 */
export function buildWhatsAppOrder(
  items: CartItem[],
  orderType: OrderType,
  customer: CustomerDetails,
  deliveryEstimate?: DeliveryEstimate | null,
): { message: string; url: string; subtotal: number; deliveryCharge: number; grandTotal: number } {
  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );
  const deliveryCharge =
    orderType === 'delivery' && deliveryEstimate
      ? deliveryEstimate.deliveryCharge
      : 0;
  const grandTotal = subtotal + deliveryCharge;

  const orderTypeLabel =
    orderType === 'delivery'
      ? 'Home Delivery'
      : 'Self Pickup (Moyna Bus Stand)';

  const itemLines = items.map(
    (entry, index) =>
      `${index + 1}. ${entry.item.name} x ${entry.quantity} = ₹${entry.item.price * entry.quantity}`,
  );

  const lines: string[] = [
    `*New Order — ${RESTAURANT_INFO.name}*`,
    `--------------------------------`,
    `*Order Type:* ${orderTypeLabel}`,
    `*Customer Name:* ${customer.name.trim()}`,
    `*Phone:* ${customer.phone.trim()}`,
  ];

  if (orderType === 'delivery' && customer.address.trim()) {
    lines.push(`*Delivery Address / Landmark:* ${customer.address.trim()}`);
  } else {
    lines.push(`*Pickup Location:* ${RESTAURANT_INFO.shortAddress}`);
  }

  if (orderType === 'delivery' && customer.location) {
    const lat = customer.location.lat.toFixed(6);
    const lng = customer.location.lng.toFixed(6);
    const pinUrl = `https://www.google.com/maps?q=${lat},${lng}`;
    lines.push(
      `*Customer GPS Location:* ${lat}, ${lng}`,
      `*Google Maps Pin:* ${pinUrl}`,
    );
  } else if (
    orderType === 'delivery' &&
    deliveryEstimate?.destinationCoords
  ) {
    const lat = deliveryEstimate.destinationCoords.lat.toFixed(6);
    const lng = deliveryEstimate.destinationCoords.lng.toFixed(6);
    const pinUrl = `https://www.google.com/maps?q=${lat},${lng}`;
    lines.push(`*Delivery Location Pin:* ${pinUrl}`);
  }

  if (orderType === 'delivery' && deliveryEstimate) {
    const sourceText =
      deliveryEstimate.source === 'gps' ? 'GPS location' : 'delivery address';
    lines.push(
      `*Distance from Restaurant:* ${formatDistanceKm(deliveryEstimate.distanceKm)} km (${sourceText})`,
    );
  }

  lines.push(
    `--------------------------------`,
    `*Order Items:*`,
    ...itemLines,
    `--------------------------------`,
    `*Itemized Subtotal:* ₹${subtotal}`,
  );

  if (orderType === 'delivery' && deliveryEstimate) {
    lines.push(
      `*Delivery Charge (${formatDistanceKm(deliveryEstimate.distanceKm)} km):* ₹${deliveryCharge}`,
    );
  } else if (orderType === 'delivery') {
    lines.push(
      `*Delivery Charge:* ₹${DELIVERY_CONFIG.minCharge}–₹${DELIVERY_CONFIG.maxCharge} (based on distance, up to ${DELIVERY_CONFIG.maxDistanceKm} km)`,
    );
  }

  lines.push(`*Total Payable:* ₹${grandTotal}`);

  if (customer.instructions.trim()) {
    lines.push(`*Special Instructions:* ${customer.instructions.trim()}`);
  }

  lines.push(``, `Please confirm my order. Thank you!`);

  const message = lines.join('\n');
  const url = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return { message, url, subtotal, deliveryCharge, grandTotal };
}
