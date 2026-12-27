import type { BookingServiceParam } from '../data/studio';

export type BookingStyle = 'presenter' | 'faceless' | 'undecided';

export interface BookingFormInput {
  service: BookingServiceParam;
  product: string;
  style: BookingStyle;
  aiAssistance: boolean;
  brief: string;
  name: string;
  productLink: string;
  budget: string;
  deadline: string;
}

export interface BookingValidationErrors {
  service?: string;
  product?: string;
  style?: string;
  brief?: string;
  productLink?: string;
  deadline?: string;
}

const VALID_SERVICES: ReadonlySet<BookingServiceParam> = new Set([
  'ad',
  'review',
  'unboxing',
  'choose',
]);

const VALID_STYLES: ReadonlySet<BookingStyle> = new Set([
  'presenter',
  'faceless',
  'undecided',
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

export function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidIsoCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  return (
    parsed.getFullYear() === y &&
    parsed.getMonth() === m - 1 &&
    parsed.getDate() === d
  );
}

/**
 * Validates booking fields locally without touching URL, logs, or persistent storage.
 */
export function validateBookingInput(
  raw: BookingFormInput,
  todayIso: string = getLocalTodayIso()
): {
  valid: boolean;
  errors: BookingValidationErrors;
  cleaned: BookingFormInput;
} {
  const cleaned: BookingFormInput = {
    service: VALID_SERVICES.has(raw.service) ? raw.service : 'choose',
    product: raw.product.trim(),
    style: VALID_STYLES.has(raw.style) ? raw.style : 'undecided',
    aiAssistance: Boolean(raw.aiAssistance),
    brief: raw.brief.trim(),
    name: raw.name.trim(),
    productLink: raw.productLink.trim(),
    budget: raw.budget.trim() || 'undecided',
    deadline: raw.deadline.trim(),
  };

  const errors: BookingValidationErrors = {};

  if (!VALID_SERVICES.has(raw.service)) {
    errors.service = 'Choose a valid service option.';
  }

  if (cleaned.product.length === 0) {
    errors.product = 'Enter your product or brand name.';
  }

  if (!VALID_STYLES.has(raw.style)) {
    errors.style = 'Choose a production style or Undecided.';
  }

  if (cleaned.brief.length === 0) {
    errors.brief = 'Share a short brief of what the video should show.';
  }

  if (cleaned.productLink.length > 0) {
    try {
      const url = new URL(cleaned.productLink);
      if (url.protocol !== 'https:' || !url.hostname) {
        errors.productLink = 'Enter a valid https:// product link.';
      }
    } catch {
      errors.productLink = 'Enter a valid https:// product link.';
    }
  }

  if (cleaned.deadline.length > 0) {
    if (!isValidIsoCalendarDate(cleaned.deadline)) {
      errors.deadline = 'Enter a valid calendar date.';
    } else if (cleaned.deadline < todayIso) {
      errors.deadline = 'Choose today or a future date.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned,
  };
}

export function initBookingPreselection(): void {
  const serviceSelect = document.getElementById('booking-service') as HTMLSelectElement | null;
  if (!serviceSelect) return;

  serviceSelect.value = parseServiceParam(window.location.search);
}

function readFormInput(form: HTMLFormElement): BookingFormInput {
  const serviceEl = form.elements.namedItem('service') as HTMLSelectElement | null;
  const productEl = form.elements.namedItem('product') as HTMLInputElement | null;
  const styleEl = form.querySelector('input[name="style"]:checked') as HTMLInputElement | null;
  const aiEl = form.elements.namedItem('aiAssistance') as HTMLInputElement | null;
  const briefEl = form.elements.namedItem('brief') as HTMLTextAreaElement | null;
  const nameEl = form.elements.namedItem('name') as HTMLInputElement | null;
  const linkEl = form.elements.namedItem('productLink') as HTMLInputElement | null;
  const budgetEl = form.elements.namedItem('budget') as HTMLSelectElement | null;
  const deadlineEl = form.elements.namedItem('deadline') as HTMLInputElement | null;

  return {
    service: (serviceEl?.value ?? 'choose') as BookingServiceParam,
    product: productEl?.value ?? '',
    style: (styleEl?.value ?? 'undecided') as BookingStyle,
    aiAssistance: Boolean(aiEl?.checked),
    brief: briefEl?.value ?? '',
    name: nameEl?.value ?? '',
    productLink: linkEl?.value ?? '',
    budget: budgetEl?.value ?? 'undecided',
    deadline: deadlineEl?.value ?? '',
  };
}

function renderValidationErrors(form: HTMLFormElement, errors: BookingValidationErrors): void {
  const fieldMap: Array<{
    key: keyof BookingValidationErrors;
    errorId: string;
    controlId?: string;
  }> = [
    { key: 'service', errorId: 'error-service', controlId: 'booking-service' },
    { key: 'product', errorId: 'error-product', controlId: 'booking-product' },
    { key: 'style', errorId: 'error-style' },
    { key: 'brief', errorId: 'error-brief', controlId: 'booking-brief' },
    { key: 'productLink', errorId: 'error-link', controlId: 'booking-link' },
    { key: 'deadline', errorId: 'error-deadline', controlId: 'booking-deadline' },
  ];

  let firstInvalidControl: HTMLElement | null = null;

  for (const item of fieldMap) {
    const errorEl = document.getElementById(item.errorId);
    const controlEl = item.controlId ? document.getElementById(item.controlId) : null;
    const message = errors[item.key] ?? '';

    if (errorEl) {
      errorEl.textContent = message;
    }

    if (controlEl) {
      if (message) {
        controlEl.setAttribute('aria-invalid', 'true');
        if (!firstInvalidControl) firstInvalidControl = controlEl;
      } else {
        controlEl.removeAttribute('aria-invalid');
      }
    }
  }

  if (firstInvalidControl) {
    firstInvalidControl.focus();
  } else if (errors.style) {
    const firstRadio = form.querySelector('input[name="style"]') as HTMLElement | null;
    firstRadio?.focus();
  }
}

export function initBookingValidation(): void {
  const form = document.getElementById('booking-form') as HTMLFormElement | null;
  const prepareBtn = document.getElementById('prepare-quote-btn');
  if (!form || !prepareBtn) return;

  const deadlineEl = document.getElementById('booking-deadline') as HTMLInputElement | null;
  if (deadlineEl) {
    deadlineEl.min = getLocalTodayIso();
  }

  const runValidation = () => {
    const result = validateBookingInput(readFormInput(form));
    renderValidationErrors(form, result.errors);
    return result;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runValidation();
  });

  prepareBtn.addEventListener('click', () => {
    runValidation();
  });
}

const SERVICE_LABELS: Record<BookingServiceParam, string> = {
  ad: 'Product ad',
  review: 'Product review',
  unboxing: 'Unboxing',
  choose: 'Help me choose',
};

const STYLE_LABELS: Record<BookingStyle, string> = {
  presenter: 'Presenter-led',
  faceless: 'Faceless',
  undecided: 'Undecided',
};

const BUDGET_LABELS: Record<string, string> = {
  undecided: 'Undecided / discuss scope',
  starter: 'Starter single-video scope',
  multi: 'Multi-deliverable campaign',
};

/**
 * Generates a plain-text enquiry summary including only supplied fields.
 */
export function formatBookingMessage(raw: BookingFormInput): string {
  const lines: string[] = [
    'Hello, I would like to discuss a product video project.',
    '',
    `Service: ${SERVICE_LABELS[raw.service] ?? 'Help me choose'}`,
    `Style: ${STYLE_LABELS[raw.style] ?? 'Undecided'}`,
  ];

  const product = raw.product.trim();
  if (product) lines.push(`Product / Brand: ${product}`);

  if (raw.aiAssistance) {
    lines.push('AI assistance: Interested in optional AI-assisted visuals or voice');
  }

  const brief = raw.brief.trim();
  if (brief) {
    lines.push('', 'Brief:', brief);
  }

  const name = raw.name.trim();
  if (name) lines.push('', `Name: ${name}`);

  const link = raw.productLink.trim();
  if (link) lines.push(`Product link: ${link}`);

  const budget = raw.budget.trim();
  if (budget && budget !== 'undecided') {
    lines.push(`Budget: ${BUDGET_LABELS[budget] ?? budget}`);
  }

  const deadline = raw.deadline.trim();
  if (deadline) lines.push(`Target deadline: ${deadline}`);

  return lines.join('\n');
}

export const WHATSAPP_URL_CHAR_WARNING_THRESHOLD = 1600;

export function initMessagePreview(): void {
  const form = document.getElementById('booking-form') as HTMLFormElement | null;
  const previewEl = document.getElementById('preview-message') as HTMLTextAreaElement | null;
  const charCountEl = document.getElementById('preview-char-count');
  const syncNoticeEl = document.getElementById('preview-sync-notice');
  const resetBtn = document.getElementById('reset-preview-btn');
  const lengthWarnEl = document.getElementById('preview-length-warning');
  const prepareBtn = document.getElementById('prepare-quote-btn');

  if (!form || !previewEl) return;

  let isManuallyEdited = false;

  const updateMeta = (text: string) => {
    if (charCountEl) {
      charCountEl.textContent = `${text.length} chars`;
    }
    if (lengthWarnEl) {
      lengthWarnEl.hidden = text.length < WHATSAPP_URL_CHAR_WARNING_THRESHOLD;
    }
  };

  const regenerateFromForm = () => {
    const generated = formatBookingMessage(readFormInput(form));
    previewEl.value = generated;
    isManuallyEdited = false;
    if (syncNoticeEl) syncNoticeEl.hidden = true;
    updateMeta(generated);
  };

  // Initial population in active memory (supports Back/bfcache without persistent storage)
  regenerateFromForm();

  const onFormMutate = () => {
    if (!isManuallyEdited) {
      regenerateFromForm();
    } else if (syncNoticeEl) {
      syncNoticeEl.hidden = false;
    }
  };

  form.addEventListener('input', onFormMutate);
  form.addEventListener('change', onFormMutate);

  prepareBtn?.addEventListener('click', () => {
    const result = validateBookingInput(readFormInput(form));
    if (result.valid && !isManuallyEdited) {
      regenerateFromForm();
      previewEl.focus();
    }
  });

  previewEl.addEventListener('input', () => {
    isManuallyEdited = true;
    updateMeta(previewEl.value);
  });

  resetBtn?.addEventListener('click', () => {
    regenerateFromForm();
    previewEl.focus();
  });
}

/**
 * Builds a properly UTF-8 encoded WhatsApp URL only when a verified number is configured.
 */
export function buildWhatsAppUrl(
  whatsappNumber: string | undefined,
  message: string
): string | undefined {
  const digits = whatsappNumber?.replace(/[^\d]/g, '') ?? '';
  if (!digits) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function initWhatsAppHandoff(): void {
  const form = document.getElementById('booking-form') as HTMLFormElement | null;
  const previewEl = document.getElementById('preview-message') as HTMLTextAreaElement | null;
  const whatsappBtn = document.getElementById('whatsapp-handoff-btn') as HTMLButtonElement | null;
  const statusEl = document.getElementById('handoff-status');

  if (!form || !previewEl || !whatsappBtn) return;

  whatsappBtn.addEventListener('click', () => {
    const validation = validateBookingInput(readFormInput(form));
    renderValidationErrors(form, validation.errors);
    if (!validation.valid) return;

    const message = previewEl.value.trim() || formatBookingMessage(validation.cleaned);
    const url = buildWhatsAppUrl(whatsappBtn.dataset.whatsapp, message);
    if (!url) return;

    window.open(url, '_blank', 'noopener,noreferrer');

    if (statusEl) {
      statusEl.textContent = 'Send the message in WhatsApp to finish your request.';
      statusEl.hidden = false;
    }
  });
}

/**
 * Copies message text via Clipboard API or selects the textarea for manual copy on failure.
 */
export async function copyBriefText(
  previewEl: {
    value: string;
    focus: () => void;
    select: () => void;
    setSelectionRange?: (start: number, end: number) => void;
  },
  clipboardWrite?: (text: string) => Promise<void>
): Promise<'copied' | 'manual'> {
  const text = previewEl.value;
  const writer =
    clipboardWrite ??
    (typeof navigator !== 'undefined' && navigator.clipboard?.writeText
      ? (t: string) => navigator.clipboard.writeText(t)
      : undefined);

  if (writer) {
    try {
      await writer(text);
      return 'copied';
    } catch {
      // Fall through to manual text selection
    }
  }

  previewEl.focus();
  previewEl.select();
  previewEl.setSelectionRange?.(0, text.length);
  return 'manual';
}

export function initCopyAndEmailFallback(): void {
  const form = document.getElementById('booking-form') as HTMLFormElement | null;
  const previewEl = document.getElementById('preview-message') as HTMLTextAreaElement | null;
  const copyBtn = document.getElementById('copy-brief-btn');
  const statusEl = document.getElementById('handoff-status');

  if (!form || !previewEl || !copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    if (!previewEl.value.trim()) {
      const validation = validateBookingInput(readFormInput(form));
      renderValidationErrors(form, validation.errors);
      if (!validation.valid) return;
      previewEl.value = formatBookingMessage(validation.cleaned);
    }

    const outcome = await copyBriefText(previewEl);
    if (statusEl) {
      statusEl.textContent =
        outcome === 'copied'
          ? 'Brief copied to your clipboard.'
          : 'Clipboard access is unavailable. The message above is selected—press Ctrl+C (or Cmd+C) to copy.';
      statusEl.hidden = false;
    }
  });
}
