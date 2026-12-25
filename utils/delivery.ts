export type PincodeStatus = 'empty' | 'invalid' | 'serviceable' | 'unserviceable';

export interface PincodeCheck {
  status: PincodeStatus;
  serviceable: boolean;
  eta?: string;
  zone?: 'core' | 'extended';
  message: string;
}

const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;

/**
 * Pune-region serviceability check used at cart / checkout.
 *  - 411xxx: Pune city (Hinjewadi, Baner, Kothrud, Camp, etc.) -> same-day harvest slots
 *  - 412xxx: PCMC / Pune rural (Wakad, Pimpri, Chakan) -> next-morning slots
 *  - 410xxx: Pune district west (Lonavala, Talegaon) -> next-morning slots
 */
export function checkPincode(raw: string): PincodeCheck {
  const pincode = raw.trim();
  if (!pincode) {
    return {
      status: 'empty',
      serviceable: false,
      message: 'Enter your pincode to check fresh-harvest delivery in Pune.',
    };
  }
  if (!PINCODE_PATTERN.test(pincode)) {
    return {
      status: 'invalid',
      serviceable: false,
      message: 'Enter a valid 6-digit Indian pincode (e.g. 411057).',
    };
  }

  const prefix = pincode.slice(0, 3);
  if (prefix === '411') {
    return {
      status: 'serviceable',
      serviceable: true,
      zone: 'core',
      eta: 'Same-day harvest • 7 AM – 10 AM or 5 PM – 8 PM',
      message: 'Great news! Same-day farm-to-door delivery is available in your area.',
    };
  }
  if (prefix === '412' || prefix === '410') {
    return {
      status: 'serviceable',
      serviceable: true,
      zone: 'extended',
      eta: 'Next-morning harvest • 7 AM – 10 AM',
      message: 'Next-morning delivery is available in your area.',
    };
  }
  return {
    status: 'unserviceable',
    serviceable: false,
    message:
      'We currently deliver only within Pune district (pincodes starting 410 / 411 / 412).',
  };
}

export interface DeliverySlotOption {
  id: string;
  label: string;
  window: string;
  note: string;
  zones: Array<'core' | 'extended'>;
}

export const DELIVERY_SLOTS: DeliverySlotOption[] = [
  {
    id: 'same-day-am',
    label: 'Tomorrow 7 AM – 10 AM',
    window: '7 AM – 10 AM',
    note: 'Cut-off 8 PM tonight',
    zones: ['core', 'extended'],
  },
  {
    id: 'same-day-pm',
    label: 'Tomorrow 5 PM – 8 PM',
    window: '5 PM – 8 PM',
    note: 'Cut-off 11 AM tomorrow',
    zones: ['core'],
  },
  {
    id: 'next-day-am',
    label: 'Day After Tomorrow 7 AM – 10 AM',
    window: '7 AM – 10 AM',
    note: 'Best for planned meals',
    zones: ['core', 'extended'],
  },
];
