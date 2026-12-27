import type { BookingServiceParam } from '../data/studio';

const VALID_SERVICES: ReadonlySet<BookingServiceParam> = new Set([
  'ad',
  'review',
  'unboxing',
  'choose',
]);

/**
 * Parses only the non-personal `?service=` query parameter.
 * Unknown or missing values fall back cleanly to `'choose'`.
 */
export function parseServiceParam(search: string): BookingServiceParam {
  const params = new URLSearchParams(search);
  const raw = params.get('service')?.trim().toLowerCase();
  if (raw && VALID_SERVICES.has(raw as BookingServiceParam)) {
    return raw as BookingServiceParam;
  }
  return 'choose';
}

export function initBookingPreselection(): void {
  const serviceSelect = document.getElementById('booking-service') as HTMLSelectElement | null;
  if (!serviceSelect) return;

  const selected = parseServiceParam(window.location.search);
  serviceSelect.value = selected;
}
