import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl, formatPhoneTel } from '../services/websiteSettings';

interface FooterProps {
  onNavigateToPrivacy?: () => void;
  onNavigateToTerms?: () => void;
  onNavigateToService?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToPrivacy, onNavigateToTerms, onNavigateToService }) => {
  const { companyInfo, websiteSettings } = useCms();
  const phone = websiteSettings?.phone || companyInfo?.phone || '';
  const email = websiteSettings?.email || companyInfo?.businessEmail || '';
  const whatsappUrl = formatWhatsAppUrl(websiteSettings?.whatsapp || phone, 'Namaste Anivex Solution!');
  const phoneTel = formatPhoneTel(phone);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      const targetUrl = sectionId === 'hero' ? '/' : `/#${sectionId}`;
      window.history.pushState({}, '', targetUrl);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 180);
      }
      return;
    }

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleServiceClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (onNavigateToService) {
      onNavigateToService(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateToPrivacy) {
      onNavigateToPrivacy();
    } else {
      window.history.pushState({}, '', '/privacy-policy');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleTermsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateToTerms) {
      onNavigateToTerms();
    } else {
      window.history.pushState({}, '', '/terms-and-conditions');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <footer className="bg-[#F5F5F7] text-[#6E6E73] border-t border-black/[0.08]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-black/[0.08]">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-3">
            <a href="/#hero" onClick={(e) => handleSectionClick(e, 'hero')} className="inline-block">
              <img
                src="/assets/aistudio/Anivex_Solution_Tech_Logo_8a05b93a.png"
                alt="Anivex Solution"
                width={160}
                height={69}
                className="w-[160px] h-[69px] object-contain mix-blend-multiply"
              />
            </a>

            <p className="text-[13px] text-[#6E6E73] leading-[1.6] max-w-xs">
              Modern websites, enterprise software, ERP systems, and mobile applications — built with precision in India.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-[12px]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0066CC] hover:underline font-medium"
              >
                WhatsApp
              </a>
              <a href={phoneTel} className="text-[#1D1D1F] hover:underline font-medium">
                {phone}
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[12px] font-semibold text-[#1D1D1F] mb-3">Explore</p>
            <ul className="space-y-2 text-[12px]">
              <li><a href="/#hero" onClick={(e) => handleSectionClick(e, 'hero')} className="hover:text-[#1D1D1F] transition-colors">Home</a></li>
              <li><a href="/#services" onClick={(e) => handleSectionClick(e, 'services')} className="hover:text-[#1D1D1F] transition-colors">Services</a></li>
              <li><a href="/#products" onClick={(e) => handleSectionClick(e, 'products')} className="hover:text-[#1D1D1F] transition-colors">Products</a></li>
              <li><a href="/#about" onClick={(e) => handleSectionClick(e, 'about')} className="hover:text-[#1D1D1F] transition-colors">About</a></li>
              <li>
                <a
                  href="/aboutfounder"
                  onClick={(e) => {
                    e.preventDefault();
                    window.history.pushState({}, '', '/aboutfounder');
                    window.dispatchEvent(new PopStateEvent('popstate'));
                  }}
                  className="hover:text-[#1D1D1F] transition-colors"
                >
                  About Founder
                </a>
              </li>
              <li><a href="/#faq" onClick={(e) => handleSectionClick(e, 'faq')} className="hover:text-[#1D1D1F] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[12px] font-semibold text-[#1D1D1F] mb-3">Services</p>
            <ul className="space-y-2 text-[12px]">
              <li><a href="/web-development" onClick={(e) => handleServiceClick(e, '/web-development')} className="hover:text-[#1D1D1F] transition-colors">Web Development</a></li>
              <li><a href="/web-design" onClick={(e) => handleServiceClick(e, '/web-design')} className="hover:text-[#1D1D1F] transition-colors">UI/UX Design</a></li>
              <li><a href="/mobile-applications" onClick={(e) => handleServiceClick(e, '/mobile-applications')} className="hover:text-[#1D1D1F] transition-colors">Mobile Applications</a></li>
              <li><a href="/ai-automation" onClick={(e) => handleServiceClick(e, '/ai-automation')} className="hover:text-[#1D1D1F] transition-colors">AI &amp; Automation</a></li>
              <li><a href="/cloud-digital" onClick={(e) => handleServiceClick(e, '/cloud-digital')} className="hover:text-[#1D1D1F] transition-colors">Cloud &amp; Digital</a></li>
              <li><a href="/custom-software" onClick={(e) => handleServiceClick(e, '/custom-software')} className="hover:text-[#1D1D1F] transition-colors">Custom Software</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[12px] font-semibold text-[#1D1D1F] mb-3">Company</p>
            <ul className="space-y-2 text-[12px]">
              <li>
                <a href={`mailto:${email}`} className="hover:text-[#1D1D1F] transition-colors break-all">
                  {email}
                </a>
              </li>
              <li>{websiteSettings?.headquarters || 'Lucknow, Uttar Pradesh, India'}</li>
              <li>
                <a href="/privacy-policy" onClick={handlePrivacyClick} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-and-conditions" onClick={handleTermsClick} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6E6E73]">
          <p>Copyright © 2026 Anivex Solution. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <a href="/privacy-policy" onClick={handlePrivacyClick} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" onClick={handleTermsClick} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">
              Terms of Use
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-8 h-8 rounded-full bg-black/[0.06] hover:bg-black/[0.12] text-[#1D1D1F] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 stroke-[2]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
