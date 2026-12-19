import React, { useState } from 'react';
import { Mail, Phone, CheckCircle2, AlertCircle, MessageCircle, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl, formatPhoneTel } from '../services/websiteSettings';

interface ContactProps {
  preselectedProjectType?: string;
  preselectedBudget?: string;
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

  const [selectedType, setSelectedType] = useState<string>(preselectedProjectType || 'Website');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const phone = websiteSettings?.phone || companyInfo?.phone || '';
  const whatsappNumber = websiteSettings?.whatsapp || phone;
  const email = websiteSettings?.email || companyInfo?.businessEmail || '';
  const phoneTel = formatPhoneTel(phone);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      const res = await submitContactEnquiry({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        projectType: selectedType,
        budgetRange: preselectedBudget || 'Flexible',
        description: formData.message,
      });

      if (res.success) {
        setSubmitSuccess(res.message || 'Thank you. Your inquiry has been received and we will respond within 24 hours.');
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        });
      } else {
        setSubmitError('Failed to send inquiry. Please try again or reach us on WhatsApp.');
      }
    } catch {
      setSubmitError('Unable to send inquiry right now. Please message us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDraftUrl = formatWhatsAppUrl(
    whatsappNumber,
    `*New Project Inquiry - Anivex Solution*
*Name:* ${formData.fullName || 'Not specified'}
*Phone:* ${formData.phone || 'Not specified'}
*Email:* ${formData.email || 'Not specified'}
*Project Type:* ${selectedType}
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
            <div className="mb-8">
              <label className="text-[14px] font-semibold text-[#1D1D1F] block mb-3">
                What are you looking to build?
              </label>
              <div className="flex flex-wrap gap-2">
                {projectOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedType(opt)}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedType === opt
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-white text-[#1D1D1F] hover:bg-black/[0.06]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {submitSuccess && (
              <div className="p-4 rounded-2xl bg-[#EBF7EE] text-[#1D7A46] flex items-start gap-3 mb-6 text-[13px] font-medium">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{submitSuccess}</span>
              </div>
            )}

            {submitError && (
              <div className="p-4 rounded-2xl bg-red-50 text-red-700 flex items-start gap-3 mb-6 text-[13px] font-medium">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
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
                  <label className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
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
                  <label className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    maxLength={40}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 79056 68826"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                    Company
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Apex Industries"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#1D1D1F] mb-1.5">
                  Project Details *
                </label>
                <textarea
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
