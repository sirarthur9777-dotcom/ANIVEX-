import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface HeroProps {
  onStartProject?: () => void;
  onExploreSolutions?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartProject, onExploreSolutions }) => {
  const { siteContent } = useCms();

  if (siteContent.heroVisible === false) {
    return null;
  }

  const badge = siteContent.heroBadge || 'Anivex Solution · Built in India';
  const heading = siteContent.heroHeading || "Technology Built for India's Next Generation of Businesses.";
  const description = siteContent.heroDescription || 'Custom websites, enterprise software, ERP systems, and mobile applications — engineered with precision and delivered with complete ownership.';
  const primaryBtnText = (siteContent.primaryButtonText || 'Start a Project').replace(/\s*→\s*$/, '').trim();
  const primaryBtnLink = siteContent.primaryButtonLink || '#contact';
  const secondaryBtnText = siteContent.secondaryButtonText || 'Explore solutions';
  const secondaryBtnLink = siteContent.secondaryButtonLink || '#services';

  const handleScroll = (href: string) => {
    const id = href.startsWith('#') ? href.substring(1) : href;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="anivex-hero-ambient bg-white pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1120px] mx-auto px-4 sm:px-6 text-center">
        {/* Subtle unboxed Apple kicker */}
        <p className="anivex-hero-eyebrow text-[13px] sm:text-[15px] font-semibold tracking-[-0.01em] text-[#6E6E73] mb-3 sm:mb-4">
          {badge}
        </p>

        {/* Monumental tight-tracked keynote headline (never hidden for LCP) */}
        <h1 className="anivex-hero-heading font-heading font-semibold text-[clamp(2.25rem,5.4vw,4.25rem)] leading-[1.06] tracking-[-0.035em] text-[#1D1D1F] max-w-[920px] mx-auto mb-5 sm:mb-6">
          {heading}
        </h1>

        {/* Concise subtitle */}
        <p className="anivex-hero-description text-[16px] sm:text-[20px] leading-[1.45] tracking-[-0.015em] text-[#6E6E73] max-w-[660px] mx-auto font-normal mb-8 sm:mb-9">
          {description}
        </p>

        {/* Iconic dual Apple CTA pair */}
        <div className="anivex-hero-cta flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 mb-14 sm:mb-18">
          <button
            type="button"
            onClick={onStartProject || (() => handleScroll(primaryBtnLink))}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap"
            id="hero-primary-btn"
          >
            {primaryBtnText}
          </button>

          <button
            type="button"
            onClick={onExploreSolutions || (() => handleScroll(secondaryBtnLink))}
            className="inline-flex items-center justify-center gap-1 px-4 py-2 text-[15px] font-medium text-[#0066CC] hover:underline tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap"
            id="hero-secondary-btn"
          >
            <span>{secondaryBtnText}</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Quiet typographic assurance strip */}
        <div className="anivex-hero-strip mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] sm:text-[13px] text-[#6E6E73] font-medium">
          <span>Production-grade architecture</span>
          <span aria-hidden="true" className="text-black/20">·</span>
          <span>GST tax invoicing</span>
          <span aria-hidden="true" className="text-black/20">·</span>
          <span>100% source code ownership</span>
        </div>
      </div>
    </section>
  );
};
