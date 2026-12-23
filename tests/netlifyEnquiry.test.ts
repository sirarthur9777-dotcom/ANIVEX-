import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EXPECTED_NETLIFY_FIELD_NAMES,
  NETLIFY_CONFIRMATION_MARKER,
  NETLIFY_FORM_NAME,
  buildNetlifyFormFields,
  classifyNetlifyResponse,
  createEnquiryFingerprint,
  encodeNetlifyFormBody,
  generateClientReferenceId,
  submitNetlifyEnquiry,
  validateEnquiryFields,
} from '../src/services/netlifyEnquiry';

test('valid multi-type enquiry builds complete URL-encoded Netlify payload matching all form fields', () => {
  const validation = validateEnquiryFields({
    fullName: 'Synthetic Test User',
    email: 'synthetic.test@example.com',
    phone: '+91 00000 00000',
    company: 'Test Org & Labs',
    projectTypes: ['Website', 'ERP', 'AI / Automation', 'Website'],
    budgetRange: '₹50,000 - ₹2,00,000',
    description: 'Automated test enquiry.\nIncludes multi-line details & symbols.',
    botField: '',
  });

  assert.equal(validation.ok, true);
  if (!validation.ok) return;

  assert.deepEqual(validation.data.projectTypes, ['Website', 'ERP', 'AI / Automation']);
  const refId = generateClientReferenceId(new Date('2026-12-23T11:00:00.000Z'));
  assert.match(refId, /^ANX-2026-[A-Z0-9]{8}$/);

  const submittedAt = '2026-12-23T11:00:00.000Z';
  const fields = buildNetlifyFormFields(validation.data, {
    referenceId: refId,
    submittedAt,
    botField: '',
  });

  // Ensure exact field key parity with the static Netlify form definition
  assert.deepEqual(Object.keys(fields).sort(), [...EXPECTED_NETLIFY_FIELD_NAMES].sort());
  assert.equal(fields['form-name'], NETLIFY_FORM_NAME);
  assert.equal(fields['bot-field'], '');
  assert.equal(fields.referenceId, refId);
  assert.equal(fields.submittedAt, submittedAt);
  assert.equal(fields.projectTypes, 'Website, ERP, AI / Automation');
  assert.equal(fields.budgetRange, '₹50,000 - ₹2,00,000');

  const encoded = encodeNetlifyFormBody(fields);
  const decoded = new URLSearchParams(encoded);
  assert.equal(decoded.get('form-name'), 'project-enquiry');
  assert.equal(decoded.get('fullName'), 'Synthetic Test User');
  assert.equal(decoded.get('email'), 'synthetic.test@example.com');
  assert.equal(decoded.get('phone'), '+91 00000 00000');
  assert.equal(decoded.get('company'), 'Test Org & Labs');
  assert.equal(decoded.get('projectTypes'), 'Website, ERP, AI / Automation');
  assert.equal(decoded.get('description'), 'Automated test enquiry.\nIncludes multi-line details & symbols.');
});

test('validation rejects missing fields, invalid emails, header injection, over-length inputs, and honeypot', () => {
  assert.equal(
    validateEnquiryFields({
      fullName: 'A',
      email: 'user@example.com',
      phone: '',
      company: '',
      projectTypes: ['Website'],
      budgetRange: 'Flexible',
      description: 'Valid description',
    }).ok,
    false
  );

  assert.equal(
    validateEnquiryFields({
      fullName: 'Test User',
      email: 'user@example.com\r\nBcc: evil@example.com',
      phone: '',
      company: '',
      projectTypes: ['Website'],
      budgetRange: 'Flexible',
      description: 'Valid description',
    }).ok,
    false
  );

  assert.equal(
    validateEnquiryFields({
      fullName: 'Test User',
      email: 'user@example.com',
      phone: '',
      company: '',
      projectTypes: [],
      budgetRange: 'Flexible',
      description: 'Valid description',
    }).ok,
    false
  );

  assert.equal(
    validateEnquiryFields({
      fullName: 'Test User',
      email: 'user@example.com',
      phone: '',
      company: '',
      projectTypes: ['Website'],
      budgetRange: 'Flexible',
      description: 'x'.repeat(5001),
    }).ok,
    false
  );

  const spam = validateEnquiryFields({
    fullName: 'Bot User',
    email: 'bot@example.com',
    phone: '',
    company: '',
    projectTypes: ['Website'],
    budgetRange: 'Flexible',
    description: 'Buy spam links',
    botField: 'http://spam.example',
  });
  assert.equal(spam.ok, false);
  if (!spam.ok) assert.equal(spam.isSpam, true);
});

test('retry fingerprint stays identical for unchanged fields and changes when details change', () => {
  const first = validateEnquiryFields({
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+91 90000 00000',
    company: 'Demo Co',
    projectTypes: ['ERP', 'Website'],
    budgetRange: 'Flexible',
    description: 'Need ERP and website.',
  });
  const second = validateEnquiryFields({
    fullName: 'test user',
    email: 'TEST@example.com',
    phone: '+91 90000 00000',
    company: 'demo co',
    projectTypes: ['Website', 'ERP'],
    budgetRange: 'Flexible',
    description: 'need erp and website.',
  });
  const modified = validateEnquiryFields({
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+91 90000 11111',
    company: 'Demo Co',
    projectTypes: ['Website', 'ERP'],
    budgetRange: 'Flexible',
    description: 'need erp and website.',
  });

  assert.equal(first.ok && second.ok && modified.ok, true);
  if (!first.ok || !second.ok || !modified.ok) return;

  assert.equal(createEnquiryFingerprint(first.data), createEnquiryFingerprint(second.data));
  assert.notEqual(createEnquiryFingerprint(first.data), createEnquiryFingerprint(modified.data));
});

test('classifyNetlifyResponse rejects SPA fallback 200, Vite dev HTML, preview 503, 404, and accepts real Netlify responses', () => {
  // Generic SPA index.html HTTP 200 must NOT be treated as success
  const spaFallback = classifyNetlifyResponse(
    new Response('<!doctype html><html><body><div id="root"></div></body></html>', {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    }),
    '<!doctype html><html><body><div id="root"></div></body></html>',
    'anivexsolution.in'
  );
  assert.equal(spaFallback.accepted, false);
  assert.equal(spaFallback.reason, 'unverified_response');

  // Vite dev HTML HTTP 200 must be classified as preview_unavailable
  const viteHtml = '<script type="module" src="/@vite/client"></script><div id="root"></div>';
  const viteRes = classifyNetlifyResponse(
    new Response(viteHtml, { status: 200, headers: { 'Content-Type': 'text/html' } }),
    viteHtml,
    'localhost'
  );
  assert.equal(viteRes.accepted, false);
  assert.equal(viteRes.reason, 'preview_unavailable');

  // Express preview 503 JSON
  const preview503 = classifyNetlifyResponse(
    new Response(JSON.stringify({ accepted: false, previewMode: true }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    }),
    JSON.stringify({ accepted: false, previewMode: true }),
    'ais-dev.run.app'
  );
  assert.equal(preview503.accepted, false);
  assert.equal(preview503.reason, 'preview_unavailable');

  // 404 page even if returned with HTTP 200
  const notFound200 = classifyNetlifyResponse(
    new Response('<title>404 Not Found</title><h1>Page Not Found</h1>', {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    }),
    '<title>404 Not Found</title><h1>Page Not Found</h1>',
    'anivexsolution.in'
  );
  assert.equal(notFound200.accepted, false);
  assert.equal(notFound200.reason, 'http_error');

  // Static confirmation page marker (action="/enquiry-received.html")
  const confHtml = `<html><head><meta name="anivex-form-ack" ${NETLIFY_CONFIRMATION_MARKER} /></head><body>Enquiry Accepted</body></html>`;
  const confAccepted = classifyNetlifyResponse(
    new Response(confHtml, { status: 200, headers: { 'Content-Type': 'text/html' } }),
    confHtml,
    'anivexsolution.in'
  );
  assert.equal(confAccepted.accepted, true);
  assert.equal(confAccepted.reason, 'accepted_confirmation_page');

  // Genuine Netlify Edge POST / returning HTML with x-nf-request-id
  const edgeAccepted = classifyNetlifyResponse(
    new Response('<!doctype html><html><body>ok</body></html>', {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=UTF-8',
        'x-nf-request-id': '01JF1234567890ABCDEFGHJKLM',
      },
    }),
    '<!doctype html><html><body>ok</body></html>',
    'anivexsolution.in'
  );
  assert.equal(edgeAccepted.accepted, true);
  assert.equal(edgeAccepted.reason, 'accepted_netlify_edge');
  assert.equal(edgeAccepted.netlifyRequestId, '01JF1234567890ABCDEFGHJKLM');
});

test('submitNetlifyEnquiry handles network errors, preview 503, and mocked production acceptance with exact POST payload', async () => {
  const validation = validateEnquiryFields({
    fullName: 'Dummy Tester',
    email: 'dummy.test@example.com',
    phone: '',
    company: '',
    projectTypes: ['Custom Software', 'Mobile App'],
    budgetRange: 'Flexible',
    description: 'Testing mocked retry and payload delivery.',
  });
  assert.equal(validation.ok, true);
  if (!validation.ok) return;

  const fields = buildNetlifyFormFields(validation.data, {
    referenceId: 'ANX-2026-TEST0001',
    submittedAt: '2026-12-23T11:30:00.000Z',
  });

  // Network error on attempt 1
  const netFail = await submitNetlifyEnquiry(fields, {
    hostname: 'anivexsolution.in',
    fetchImpl: async () => {
      throw new Error('offline');
    },
  });
  assert.equal(netFail.accepted, false);
  assert.equal(netFail.reason, 'network_error');

  // Preview 503 on local host
  const previewFail = await submitNetlifyEnquiry(fields, {
    hostname: 'localhost',
    fetchImpl: async () =>
      new Response(JSON.stringify({ accepted: false, previewMode: true }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }),
  });
  assert.equal(previewFail.accepted, false);
  assert.equal(previewFail.reason, 'preview_unavailable');

  // Mocked Netlify acceptance on retry with identical stable referenceId
  let capturedUrl = '';
  let capturedMethod = '';
  let capturedContentType = '';
  let capturedBody = '';

  const okRes = await submitNetlifyEnquiry(fields, {
    hostname: 'anivexsolution.in',
    fetchImpl: async (url, init) => {
      capturedUrl = String(url);
      capturedMethod = String(init?.method || '');
      capturedContentType = String((init?.headers as Record<string, string>)?.['Content-Type'] || '');
      capturedBody = String(init?.body || '');
      return new Response(
        `<meta name="anivex-form-ack" ${NETLIFY_CONFIRMATION_MARKER} />`,
        {
          status: 200,
          headers: {
            'Content-Type': 'text/html',
            'x-nf-request-id': '01JF9876543210ABCDEFGHJKLM',
          },
        }
      );
    },
  });

  assert.equal(okRes.accepted, true);
  assert.equal(capturedUrl, '/');
  assert.equal(capturedMethod, 'POST');
  assert.equal(capturedContentType, 'application/x-www-form-urlencoded');

  const decoded = new URLSearchParams(capturedBody);
  assert.equal(decoded.get('form-name'), 'project-enquiry');
  assert.equal(decoded.get('referenceId'), 'ANX-2026-TEST0001');
  assert.equal(decoded.get('projectTypes'), 'Custom Software, Mobile App');
  assert.equal(decoded.get('phone'), 'Not specified');
  assert.equal(decoded.get('company'), 'Independent / Startup');
});

test('static index.html contains Netlify form definition matching every submitted field name and honeypot', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const formMatch = html.match(/<form[^>]*name="project-enquiry"[\s\S]*?<\/form>/);
  assert.ok(formMatch, 'Hidden static Netlify form project-enquiry must exist in index.html');
  const formHtml = formMatch[0];

  assert.match(formHtml, /data-netlify="true"/);
  assert.match(formHtml, /netlify-honeypot="bot-field"/);
  assert.match(formHtml, /action="\/enquiry-received\.html"/);

  for (const fieldName of EXPECTED_NETLIFY_FIELD_NAMES) {
    assert.ok(
      formHtml.includes(`name="${fieldName}"`),
      `Static form must include field name="${fieldName}"`
    );
  }
});
