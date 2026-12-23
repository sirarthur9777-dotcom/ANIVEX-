export const NETLIFY_FORM_NAME = 'project-enquiry';
export const NETLIFY_CONFIRMATION_PATH = '/enquiry-received.html';
export const NETLIFY_CONFIRMATION_MARKER = 'content="project-enquiry-accepted"';
export const ENQUIRY_RECIPIENT_EMAIL = 'info@anivexsolution.in';

export interface EnquiryDraft {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectTypes: string[];
  budgetRange: string;
  description: string;
  botField?: string;
}

export interface ValidatedEnquiryFields {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectTypes: string[];
  projectTypesLabel: string;
  firestoreProjectType: string;
  budgetRange: string;
  description: string;
}

export interface NetlifyFormFields {
  'form-name': string;
  'bot-field': string;
  referenceId: string;
  submittedAt: string;
  projectTypes: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  budgetRange: string;
  description: string;
}

export const EXPECTED_NETLIFY_FIELD_NAMES: ReadonlyArray<keyof NetlifyFormFields> = [
  'form-name',
  'bot-field',
  'referenceId',
  'submittedAt',
  'projectTypes',
  'fullName',
  'email',
  'phone',
  'company',
  'budgetRange',
  'description',
];

export type NetlifySubmitReason =
  | 'accepted_confirmation_page'
  | 'accepted_netlify_edge'
  | 'preview_unavailable'
  | 'http_error'
  | 'unverified_response'
  | 'network_error';

export interface NetlifySubmitResult {
  accepted: boolean;
  reason: NetlifySubmitReason;
  statusCode?: number;
  netlifyRequestId?: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;
const CRLF_REGEX = /[\r\n]/;

export function normalizeProjectTypes(items: readonly string[]): string[] {
  const seen = new Set<string>();
  const deduped: string[] = [];

  for (const raw of items) {
    if (typeof raw !== 'string') continue;
    const cleaned = raw.trim().slice(0, 60);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(cleaned);
    }
    if (deduped.length >= 10) break;
  }

  return deduped;
}

export function generateClientReferenceId(now = new Date()): string {
  const randomBytes = new Uint8Array(8);
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(randomBytes);
  } else {
    for (let i = 0; i < randomBytes.length; i += 1) {
      randomBytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const suffix = Array.from(randomBytes, (b) => (b % 36).toString(36))
    .join('')
    .toUpperCase();
  return `ANX-${now.getFullYear()}-${suffix}`;
}

export function validateEnquiryFields(
  draft: EnquiryDraft
): { ok: true; data: ValidatedEnquiryFields } | { ok: false; error: string; isSpam?: boolean } {
  if ((draft.botField || '').trim()) {
    return {
      ok: false,
      isSpam: true,
      error: 'Unable to submit enquiry. Please contact us directly on WhatsApp.',
    };
  }

  const fullName = (draft.fullName || '').trim();
  const email = (draft.email || '').trim();
  const phone = (draft.phone || '').trim();
  const company = (draft.company || '').trim();
  const budgetRange = (draft.budgetRange || '').trim() || 'Flexible';
  const description = (draft.description || '').trim();
  const projectTypes = normalizeProjectTypes(draft.projectTypes || []);

  if (fullName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (fullName.length > 120) {
    return { ok: false, error: 'Full name must be 120 characters or fewer.' };
  }
  if (CRLF_REGEX.test(fullName)) {
    return { ok: false, error: 'Full name cannot contain line breaks.' };
  }
  if (!email || email.length > 160 || CRLF_REGEX.test(email) || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (phone.length > 40 || CRLF_REGEX.test(phone)) {
    return { ok: false, error: 'Please enter a valid phone / WhatsApp number (40 characters or fewer).' };
  }
  if (company.length > 160 || CRLF_REGEX.test(company)) {
    return { ok: false, error: 'Company name must be 160 characters or fewer.' };
  }
  if (budgetRange.length > 120 || CRLF_REGEX.test(budgetRange)) {
    return { ok: false, error: 'Budget range must be 120 characters or fewer.' };
  }
  if (projectTypes.length === 0) {
    return { ok: false, error: 'Please select at least one project type.' };
  }
  if (description.length < 5) {
    return { ok: false, error: 'Please share at least a brief description of your project (5+ characters).' };
  }
  if (description.length > 5000) {
    return { ok: false, error: 'Project details must be 5,000 characters or fewer.' };
  }

  const projectTypesLabel = projectTypes.join(', ');
  return {
    ok: true,
    data: {
      fullName,
      email,
      phone,
      company,
      projectTypes,
      projectTypesLabel,
      firestoreProjectType: projectTypesLabel.slice(0, 120),
      budgetRange,
      description,
    },
  };
}

export function createEnquiryFingerprint(data: ValidatedEnquiryFields): string {
  return JSON.stringify([
    data.fullName.toLowerCase(),
    data.email.toLowerCase(),
    data.phone.toLowerCase(),
    data.company.toLowerCase(),
    [...data.projectTypes].map((item) => item.toLowerCase()).sort(),
    data.budgetRange.toLowerCase(),
    data.description.toLowerCase(),
  ]);
}

export function buildNetlifyFormFields(
  data: ValidatedEnquiryFields,
  meta: { referenceId: string; submittedAt: string; botField?: string }
): NetlifyFormFields {
  return {
    'form-name': NETLIFY_FORM_NAME,
    'bot-field': (meta.botField || '').trim(),
    referenceId: meta.referenceId.trim(),
    submittedAt: meta.submittedAt.trim(),
    projectTypes: data.projectTypesLabel,
    fullName: data.fullName,
    email: data.email,
    phone: data.phone || 'Not specified',
    company: data.company || 'Independent / Startup',
    budgetRange: data.budgetRange || 'Flexible',
    description: data.description,
  };
}

export function encodeNetlifyFormBody(fields: NetlifyFormFields): string {
  return new URLSearchParams(fields as unknown as Record<string, string>).toString();
}

export function isLocalOrPreviewHost(hostname: string): boolean {
  const host = (hostname || '').toLowerCase().trim();
  if (!host) return false;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '[::1]' ||
    host.endsWith('.run.app') ||
    host.endsWith('.local') ||
    host.endsWith('.web.app') ||
    host.endsWith('.firebaseapp.com')
  );
}

export function classifyNetlifyResponse(
  response: Pick<Response, 'ok' | 'status' | 'headers' | 'url'>,
  bodyText: string,
  hostname = ''
): NetlifySubmitResult {
  const statusCode = response.status;
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const netlifyRequestId = (response.headers.get('x-nf-request-id') || '').trim() || undefined;
  const body = bodyText || '';

  if (statusCode === 503) {
    return {
      accepted: false,
      reason: 'preview_unavailable',
      statusCode,
      netlifyRequestId,
      message:
        'Netlify Forms email delivery is unavailable in this preview environment. It is only active on the live Netlify production site (anivexsolution.in).',
    };
  }

  if (!response.ok) {
    return {
      accepted: false,
      reason: 'http_error',
      statusCode,
      netlifyRequestId,
      message: `Netlify Forms did not accept the submission (HTTP ${statusCode}).`,
    };
  }

  // Reject explicit JSON error/preview payloads even if a proxy returned HTTP 200.
  if (contentType.includes('application/json')) {
    let parsed: { accepted?: boolean; previewMode?: boolean; error?: string } = {};
    try {
      parsed = JSON.parse(body);
    } catch {
      parsed = {};
    }
    if (parsed.previewMode) {
      return {
        accepted: false,
        reason: 'preview_unavailable',
        statusCode,
        netlifyRequestId,
        message:
          parsed.error ||
          'Netlify Forms email delivery is unavailable in this preview environment. It is only active on the live Netlify production site (anivexsolution.in).',
      };
    }
    return {
      accepted: false,
      reason: 'unverified_response',
      statusCode,
      netlifyRequestId,
      message: parsed.error || 'Received an unexpected JSON response instead of a Netlify Forms confirmation.',
    };
  }

  // Never treat local Vite dev server HTML responses as a successful Netlify submission.
  if (body.includes('/@vite/client') || body.includes('/@react-refresh')) {
    return {
      accepted: false,
      reason: 'preview_unavailable',
      statusCode,
      netlifyRequestId,
      message:
        'Netlify Forms email delivery is unavailable in this local preview. Submissions are processed on the live Netlify site (anivexsolution.in).',
    };
  }

  // Reject 404 fallback page even if misconfigured to return HTTP 200.
  if (
    (response.url || '').toLowerCase().endsWith('/404.html') ||
    /<title>\s*404\b/i.test(body) ||
    /page not found/i.test(body.slice(0, 600))
  ) {
    return {
      accepted: false,
      reason: 'http_error',
      statusCode,
      netlifyRequestId,
      message: 'Form endpoint returned a not-found page instead of a Netlify Forms confirmation.',
    };
  }

  // Deterministic Path 1: dedicated static confirmation page marker (action="/enquiry-received.html").
  if (body.includes(NETLIFY_CONFIRMATION_MARKER)) {
    return {
      accepted: true,
      reason: 'accepted_confirmation_page',
      statusCode,
      netlifyRequestId,
      message: 'Accepted by Netlify Forms.',
    };
  }

  // Deterministic Path 2: genuine Netlify Edge response header on HTML (real production POST /).
  if (netlifyRequestId && contentType.includes('text/html') && !isLocalOrPreviewHost(hostname)) {
    return {
      accepted: true,
      reason: 'accepted_netlify_edge',
      statusCode,
      netlifyRequestId,
      message: 'Accepted by Netlify Forms.',
    };
  }

  // Generic HTTP 200 HTML without confirmation marker or Netlify edge header (e.g. SPA fallback / preview).
  if (isLocalOrPreviewHost(hostname)) {
    return {
      accepted: false,
      reason: 'preview_unavailable',
      statusCode,
      netlifyRequestId,
      message:
        'Netlify Forms email delivery is unavailable in this preview environment. It is only active on the live Netlify production site (anivexsolution.in).',
    };
  }

  return {
    accepted: false,
    reason: 'unverified_response',
    statusCode,
    netlifyRequestId,
    message:
      'Could not verify acceptance by Netlify Forms (the server returned a generic page rather than a Netlify confirmation).',
  };
}

export async function submitNetlifyEnquiry(
  fields: NetlifyFormFields,
  options: {
    fetchImpl?: typeof fetch;
    hostname?: string;
    endpoint?: string;
    timeoutMs?: number;
  } = {}
): Promise<NetlifySubmitResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const hostname =
    options.hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '');
  const endpoint = options.endpoint ?? '/';
  const timeoutMs = options.timeoutMs ?? 10_000;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html,application/json;q=0.9,*/*;q=0.8',
      },
      body: encodeNetlifyFormBody(fields),
      signal: controller.signal,
    });

    const bodyText = await response.text().catch(() => '');
    return classifyNetlifyResponse(response, bodyText, hostname);
  } catch {
    return {
      accepted: false,
      reason: 'network_error',
      message: 'Unable to reach Netlify Forms right now. Please check your connection and retry.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
