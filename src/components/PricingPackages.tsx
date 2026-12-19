import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { initialPricingPackages } from '../data/initialCmsData';
import { formatWhatsAppUrl } from '../services/websiteSettings';

interface PricingPackagesProps {
  onSelectPackage?: (packageName: string, budgetRange: string) => void;
}

export const PricingPackages: React.FC<PricingPackagesProps> = ({ onSelectPackage }) => {
  const { siteContent, pricingPackages, companyInfo, websiteSettings } = useCms();
  const phone = websiteSettings?.whatsapp || websiteSettings?.phone || companyInfo?.phone || '';

  const displayPackages = (pricingPackages && pricingPackages.length > 0)
    ? pricingPackages.filter((p) => p.published !== false)
    : initialPricingPackages;

  const pricingHeading = siteContent.pricingHeading || 'Simple, transparent pricing.';
  const pricingDescription =
    siteContent.pricingDescription ||
    'Milestone-based invoicing in Indian Rupees with official GST documentation and complete source code ownership.';

  const handleChoose = (pkg: typeof displayPackages[0]) => {
    if (onSelectPackage) {
      onSelectPackage(pkg.projectType || 'Website', pkg.budgetRange || 'Under ₹50,000');
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getWhatsappUrl = (pkgName: string) => {
    const text = `Namaste Anivex Solution! I am interested in the ${pkgName} package. Please share a detailed quotation.`;
    return formatWhatsAppUrl(phone, text);
  };

  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Pricing
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] mb-4">
            {pricingHeading}
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] leading-[1.5]">
            {pricingDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayPackages.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <div
                key={pkg.id}
                className={`rounded-[28px] p-7 flex flex-col justify-between transition-all duration-200 ${
                  isFeatured
                    ? 'bg-[#1D1D1F] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)]'
                    : 'apple-tile text-[#1D1D1F]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[12px] mb-5">
                    <span className={`font-semibold ${isFeatured ? 'text-[#2997FF]' : 'text-[#6E6E73]'}`}>
                      {pkg.badge}
                    </span>
                    <span className={isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'}>
                      {pkg.timeline}
                    </span>
                  </div>

                  <h3 className={`font-heading font-semibold text-[21px] tracking-[-0.02em] mb-2 ${isFeatured ? 'text-white' : 'text-[#1D1D1F]'}`}>
                    {pkg.name}
                  </h3>

                  <div className="flex items-baseline gap-1.5 my-4">
                    <span className={`font-heading font-semibold text-[30px] tracking-[-0.03em] tabular-nums ${isFeatured ? 'text-white' : 'text-[#1D1D1F]'}`}>
                      {pkg.price}
                    </span>
                    {pkg.price.startsWith('₹') && (
                      <span className={`text-[12px] ${isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'}`}>
                        starting
                      </span>
                    )}
                  </div>

                  <p className={`text-[13px] leading-[1.55] mb-6 ${isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'}`}>
                    {pkg.description}
                  </p>

                  <ul className={`space-y-2.5 pt-5 border-t text-[13px] mb-8 ${isFeatured ? 'border-white/[0.12] text-[#F5F5F7]/85' : 'border-black/[0.08] text-[#1D1D1F]/85'}`}>
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 stroke-[2] ${isFeatured ? 'text-[#2997FF]' : 'text-[#0071E3]'}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleChoose(pkg)}
                    className={`w-full py-2.5 px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                      isFeatured
                        ? 'bg-[#0071E3] hover:bg-[#0077ED] text-white'
                        : 'bg-[#1D1D1F] hover:bg-black text-white'
                    }`}
                  >
                    Choose package
                  </button>

                  <a
                    href={getWhatsappUrl(pkg.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2 px-3 text-[13px] font-medium transition-colors flex items-center justify-center gap-0.5 cursor-pointer hover:underline ${
                      isFeatured ? 'text-[#2997FF]' : 'text-[#0066CC]'
                    }`}
                  >
                    <span>Ask on WhatsApp</span>
                    <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
