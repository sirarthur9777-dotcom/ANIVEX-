import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, CheckCircle2, AlertCircle, MessageCircle, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl, formatPhoneTel } from '../services/websiteSettings';

import {
  ENQUIRY_RECIPIENT_EMAIL,
  NETLIFY_CONFIRMATION_PATH,
  NETLIFY_FORM_NAME,
  buildNetlifyFormFields,
  createEnquiryFingerprint,
  generateClientReferenceId,
  submitNetlifyEnquiry,
  validateEnquiryFields,
} from '../services/netlifyEnquiry';

interface ContactProps {
  preselectedProjectType?: string;
  preselectedBudget?: string;
}

interface PendingSubmission {
  fingerprint: string;
  referenceId: string;
  submittedAt: string;
  savedToDb: boolean;
}

export const Contact: React.FC<ContactProps> = ({ preselectedProjectType, preselectedBudget }) => {
  const { submitContactEnquiry, companyInfo, websiteSettings } = useCms();

  const projectOptions = [
    'Website',
    'Mobile App',
    'ERP',
    'Custom Software',
    'AI / Automation',
    'UI/UX',
    'Other',
  ];

  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    preselectedProjectType?.trim() || 'Website',
  ]);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [botField, setBotField] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const inFlightRef = useRef(false);
  const lastAcceptedRef = useRef<{ fingerprint: string; at: number } | null>(null);
  const pendingSubmissionRef = useRef<PendingSubmission | null>(null);

  useEffect(() => {
    const incoming = preselectedProjectType?.trim();
    if (!incoming) return;
    setSelectedTypes((prev) => (prev.includes(incoming) ? prev : [...prev, incoming]));
  }, [preselectedProjectType]);

  const phone = websiteSettings?.phone || companyInfo?.phone || '';
  const whatsappNumber = websiteSettings?.whatsapp || phone;
  const email = websiteSettings?.email || companyInfo?.businessEmail || '';
  const phoneTel = formatPhoneTel(phone);

  const toggleProjectType = (opt: string) => {
    setSelectedTypes((prev) => {
      if (prev.includes(opt)) {
        return prev.length > 1 ? prev.filter((item) => item !== opt) : prev;
      }
      return [...prev, opt];
    });
  };

  const selectedTypesLabel = selectedTypes.join(', ');
  const budgetRange = preselectedBudget?.trim() || 'Flexible';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current) return;

    setSubmitSuccess(null);
    setSubmitError(null);

    const validation = validateEnquiryFields({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      projectTypes: selectedTypes,
      budgetRange,
      description: formData.message,
      botField,
    });

    if (!validation.ok) {
      setSubmitError('error' in validation ? validation.error : 'Please review your enquiry details.');
      return;
    }

    const validated = validation.data;
    const fingerprint = createEnquiryFingerprint(validated);
    const nowMs = Date.now();
    if (
      lastAcceptedRef.current &&
      lastAcceptedRef.current.fingerprint === fingerprint &&
      nowMs - lastAcceptedRef.current.at < 30_000
    ) {
      setSubmitError('This enquiry was just submitted. Please wait a moment before sending again.');
      return;
    }

    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      const existingPending =
        pendingSubmissionRef.current && pendingSubmissionRef.current.fingerprint === fingerprint
          ? pendingSubmissionRef.current
          : null;

      let referenceId = existingPending?.referenceId || generateClientReferenceId();
      const submittedAt = existingPending?.submittedAt || new Date().toISOString();
      let savedToDb = existingPending?.savedToDb || false;

      // 1. Preserve existing secure Firestore CMS storage — skip duplicate write on retry of the same enquiry
      if (!savedToDb) {
        try {
          const dbRes = await submitContactEnquiry({
            fullName: validated.fullName,
            email: validated.email,
            phone: validated.phone,
            company: validated.company,
            projectType: validated.firestoreProjectType,
            budgetRange: validated.budgetRange,
            description: validated.description,
          });
          if (dbRes.success) {
            savedToDb = true;
            if (dbRes.referenceId) {
              referenceId = dbRes.referenceId;
            }
          }
        } catch {
          savedToDb = false;
        }
      }

      pendingSubmissionRef.current = {
        fingerprint,
        referenceId,
        submittedAt,
        savedToDb,
      };

      // 2. Submit URL-encoded payload to Netlify native Forms ("project-enquiry")
      const fields = buildNetlifyFormFields(validated, {
        referenceId,
        submittedAt,
        botField,
      });
      const netlifyResult = await submitNetlifyEnquiry(fields);

      if (netlifyResult.accepted) {
        lastAcceptedRef.current = { fingerprint, at: Date.now() };
        pendingSubmissionRef.current = null;
        setSubmitSuccess(
          `Thank you, ${validated.fullName}. Your enquiry for ${validated.projectTypesLabel} has been accepted by Netlify Forms (Reference ID: ${referenceId}). Email notification forwarding to ${ENQUIRY_RECIPIENT_EMAIL} is processed separately by Netlify; for urgent projects you can also reach us on WhatsApp.`
        );
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        });
        setBotField('');
      } else if (netlifyResult.reason === 'preview_unavailable') {
        const dbStatus = savedToDb
          ? `Your enquiry was saved to the CMS database (Reference ID: ${referenceId}), and retrying will not create a duplicate record.`
          : 'Your details are still in the form below.';
        setSubmitError(
          `Preview mode: automatic Netlify Forms email delivery is unavailable here and only runs on the live Netlify site (anivexsolution.in). ${dbStatus} You can also message us directly on WhatsApp.`
        );
      } else if (savedToDb) {
        setSubmitError(
          `Your enquiry was saved to our CMS database (Reference ID: ${referenceId}), but Netlify Forms did not confirm receipt: ${netlifyResult.message} Click "Send inquiry" to retry without creating a duplicate database record, or message us on WhatsApp.`
        );
      } else {
        setSubmitError(
          `Unable to submit enquiry: ${netlifyResult.message} Your inputs have been kept below so you can retry or message us on WhatsApp.`
        );
      }
    } catch {
      setSubmitError('Unable to send inquiry right now. Your inputs have been kept so you can retry or message us on WhatsApp.');
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const whatsappDraftUrl = formatWhatsAppUrl(
    whatsappNumber,
    `*New Project Inquiry - Anivex Solution*
*Name:* ${formData.fullName || 'Not specified'}
*Phone:* ${formData.phone || 'Not specified'}
*Email:* ${formData.email || 'Not specified'}
*Project Type(s):* ${selectedTypesLabel}
*Message:* ${formData.message || 'I would like to discuss my project requirements.'}`
  );

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white border border-black/[0.12] text-[14px] text-[#1D1D1F] placeholder-[#6E6E73]/70 focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15 focus:outline-none transition-all';

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[680px] mx-auto mb-16">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Contact
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] mb-3">
            Start your project.
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] leading-[1.5]">
            Share your requirements. Our engineering team will respond with a clear scope and timeline within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-8 bg-[#F5F5F7] rounded-[28px] p-7 sm:p-10">
            <fieldset className="mb-8">
              <legend className="text-[14px] font-semibold text-[#1D1D1F] block mb-3">
                What are you looking to build?
              </legend>
              <div className="flex flex-wrap gap-2">
                {projectOptions.map((opt) => {
                  const isSelected = selectedTypes.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleProjectType(opt)}
                      className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-white text-[#1D1D1F] hover:bg-black/[0.06]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {submitSuccess && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-2xl bg-[#EBF7EE] text-[#1D7A46] flex items-start gap-3 mb-6 text-[13px] font-medium"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{submitSuccess}</span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                aria-live="assertive"
                className="p-4 rounded-2xl bg-red-50 text-red-700 flex items-start gap-3 mb-6 text-[13px] font-medium"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <form
              name={NETLIFY_FORM_NAME}
              method="POST"
              action={NETLIFY_CONFIRMATION_PATH}
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value={NETLIFY_FORM_NAME} />
              <input type="hidden" name="referenceId" value="" readOnly />
              <input type="hidden" name="submittedAt" value="" readOnly />
              <input type="hidden" name="projectTypes" value={selectedTypesLabel} />
              <input type="hidden" name="budgetRange" value={budgetRange} />
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-bot-field">Leave this field empty</label>
                <input
                  id="contact-bot-field"
                  type="text"
                  name="bot-field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={120}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ramesh Kumar"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={160}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ramesh@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 79056 68826"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    maxLength={160}
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Apex Industries"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-details" className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                  Project Details *
                </label>
                <textarea
                  id="contact-details"
                  name="description"
                  rows={4}
                  required
                  minLength={5}
                  maxLength={5000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your goals, key features, and ideal timeline..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[14px] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  id="contact-submit-btn"
                >
                  {isSubmitting ? 'Sending...' : 'Send inquiry'}
                </button>

                <a
                  href={whatsappDraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1 px-5 py-3 text-[14px] font-medium text-[#0066CC] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <span>Send via WhatsApp</span>
                  <ChevronRight className="w-4 h-4 stroke-[2]" />
                </a>
              </div>
            </form>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-[19px] tracking-[-0.02em] text-[#1D1D1F] mb-2">
                Direct channels
              </h3>
              <p className="text-[14px] text-[#6E6E73] leading-[1.55]">
                Prefer a quick call or message? Connect with our team directly.
              </p>
            </div>

            <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              <a
                href={formatWhatsAppUrl(whatsappNumber, 'Namaste Anivex Solution! I want to discuss a new software project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 group"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#1D1D1F] stroke-[1.6]" />
                  <div>
                    <span className="text-[12px] text-[#6E6E73] block">WhatsApp</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F]">{phone}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6E73] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={phoneTel}
                className="flex items-center justify-between py-4 group"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#1D1D1F] stroke-[1.6]" />
                  <div>
                    <span className="text-[12px] text-[#6E6E73] block">Phone</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F]">{phone}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6E73] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center justify-between py-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-[#1D1D1F] stroke-[1.6] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[12px] text-[#6E6E73] block">Email</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] truncate block">{email}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6E73] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F5F7]">
              <p className="text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                Transparent Engagement
              </p>
              <h4 className="font-heading font-semibold text-[15px] text-[#1D1D1F] mb-2">
                GST Invoicing &amp; Milestone Delivery
              </h4>
              <p className="text-[13px] text-[#6E6E73] leading-[1.55]">
                Every engagement includes a formal agreement, clear sprint milestones, GST tax invoices, and 100% source code ownership.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
