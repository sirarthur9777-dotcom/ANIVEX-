import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl } from '../services/websiteSettings';

interface CTASectionProps {
  onStartProject?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onStartProject }) => {
  const { siteContent, companyInfo, websiteSettings } = useCms();

  const heading = siteContent.ctaHeading || "Let's build something that matters.";
  const subtitle = siteContent.ctaSubtitle || 'Custom software, web applications, and enterprise ERP systems — engineered for long-term clarity and performance.';
  const primaryText = (siteContent.primaryCtaText || 'Start a Conversation').replace(/\s*→\s*$/, '').trim();
  const secondaryText = siteContent.secondaryCtaText || 'Chat on WhatsApp';

  const phone = websiteSettings?.whatsapp || websiteSettings?.phone || companyInfo?.phone || '';

  const whatsappUrl = formatWhatsAppUrl(
    phone,
    'Namaste Anivex Solution! I have an upcoming software project and would like to discuss it.'
  );

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 sm:py-32 bg-[#000000] text-white text-center">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        <p className="text-[13px] font-semibold text-[#A1A1A6] mb-3">
          Ready when you are
        </p>

        <h2 className="font-heading font-semibold text-[clamp(2.25rem,5vw,4rem)] leading-[1.06] tracking-[-0.035em] apple-gradient-text-light mb-5">
          {heading}
        </h2>

        <p className="text-[16px] sm:text-[19px] text-[#A1A1A6] leading-[1.5] max-w-[600px] mx-auto mb-9">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={onStartProject || handleScrollToContact}
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {primaryText}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 text-[15px] font-medium text-[#2997FF] hover:underline whitespace-nowrap"
          >
            <span>{secondaryText}</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </a>
        </div>

        <p className="mt-10 text-[12px] sm:text-[13px] text-[#6E6E73]">
          Free architectural scoping · Direct engineering support · GST tax invoices
        </p>
      </div>
    </section>
  );
};
