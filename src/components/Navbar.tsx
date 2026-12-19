import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl } from '../services/websiteSettings';
import { emitLocationSync } from '../lib/modalHistoryGuard';

interface NavbarProps {
  onNavigateService?: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateService }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { siteContent, websiteSettings, companyInfo } = useCms();

  const phone = websiteSettings?.phone || companyInfo?.phone || '';
  const whatsappUrl = formatWhatsAppUrl(
    websiteSettings?.whatsapp || phone,
    'Namaste Anivex Solution! I would like to inquire about your software engineering and digital solutions.'
  );

  useEffect(() => {
    if (window.location.hash) {
      const initialId = window.location.hash.substring(1);
      const element = document.getElementById(initialId);
      if (element) {
        setTimeout(() => {
          const navHeight = 64;
          const rect = element.getBoundingClientRect();
          const targetY = Math.max(0, rect.top + window.scrollY - navHeight);
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }, 150);
      }
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const sections = ['hero', 'about', 'services', 'products', 'why-anivex', 'testimonials', 'pricing', 'faq', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToTarget = (href: string) => {
    setMobileMenuOpen(false);

    let cleanHref = (href || '').trim();
    if (!cleanHref) cleanHref = '#hero';

    if (cleanHref.startsWith('http://') || cleanHref.startsWith('https://')) {
      try {
        const parsed = new URL(cleanHref);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return;
        if (parsed.hostname !== window.location.hostname) {
          const anchor = document.createElement('a');
          anchor.href = parsed.toString();
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.click();
          return;
        }
        if (parsed.hash) {
          cleanHref = parsed.hash;
        }
      } catch {
        return;
      }
    }

    let targetId = '';
    if (cleanHref.includes('#')) {
      targetId = cleanHref.split('#')[1];
    } else if (cleanHref.startsWith('/')) {
      targetId = cleanHref.replace(/^\//, '');
    } else {
      targetId = cleanHref;
    }

    targetId = targetId.toLowerCase().trim();

    if (targetId === '' || targetId === 'home') {
      targetId = 'hero';
    } else if (targetId === 'why' || targetId === 'whyanivex') {
      targetId = 'why-anivex';
    }

    const validSections = ['hero', 'about', 'services', 'products', 'why-anivex', 'testimonials', 'pricing', 'faq', 'contact'];
    if (onNavigateService && !cleanHref.includes('#') && !validSections.includes(targetId)) {
      onNavigateService(targetId);
      return;
    }

    const performScroll = (shouldPushHistory: boolean) => {
      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (shouldPushHistory && window.location.hash !== '#hero') {
          window.history.pushState(null, '', '#hero');
          emitLocationSync();
        }
        setActiveSection('hero');
        return;
      }

      const safeId = targetId.replace(/[^a-z0-9-]/g, '');
      const el = safeId
        ? document.getElementById(safeId) || document.getElementById(safeId.replace(/-/g, ''))
        : null;

      if (el) {
        const navHeight = 64;
        const rect = el.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        const targetScrollTop = Math.max(0, absoluteTop - navHeight);

        window.scrollTo({ top: targetScrollTop, behavior: 'smooth' });

        const nextHash = `#${targetId}`;
        if (shouldPushHistory && window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
          emitLocationSync();
        }
        setActiveSection(targetId);
      } else if (shouldPushHistory && window.location.pathname !== '/') {
        const targetPath = targetId === 'hero' ? '/' : `/#${targetId}`;
        window.history.pushState({}, '', targetPath);
        window.dispatchEvent(new PopStateEvent('popstate'));
        setTimeout(() => {
          const elem = document.getElementById(targetId);
          if (elem) {
            const navHeight = 64;
            const rect = elem.getBoundingClientRect();
            const targetY = Math.max(0, rect.top + window.scrollY - navHeight);
            window.scrollTo({ top: targetY, behavior: 'smooth' });
          }
        }, 180);
      }
    };

    performScroll(true);
    setTimeout(() => performScroll(false), 80);
    setTimeout(() => performScroll(false), 240);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    navigateToTarget(href);
  };

  const navSettings = siteContent.navbar;
  const navItems = (navSettings?.items && navSettings.items.length > 0)
    ? navSettings.items
        .filter((item) => item.visible && !item.href.toLowerCase().includes('projects'))
        .sort((a, b) => a.order - b.order)
    : [
        { id: '1', label: 'Services', href: '#services', visible: true, order: 1 },
        { id: '2', label: 'Products', href: '#products', visible: true, order: 2 },
        { id: '3', label: 'About', href: '#about', visible: true, order: 3 },
        { id: '4', label: 'Pricing', href: '#pricing', visible: true, order: 4 },
        { id: '5', label: 'FAQ', href: '#faq', visible: true, order: 5 },
      ];

  const brandName = navSettings?.brandName || 'Anivex Solution';
  const rawCtaText = navSettings?.ctaText || 'Start a Project';
  const ctaText = rawCtaText.replace(/\s*→\s*$/, '').trim() || 'Start a Project';
  const ctaLink = navSettings?.ctaLink || '#contact';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 apple-glass ${
        isScrolled
          ? 'border-b border-black/[0.08]'
          : 'border-b border-black/[0.04]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-12 sm:h-13 flex items-center justify-between gap-4">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2 shrink-0 group cursor-pointer"
          id="nav-logo"
        >
          <span className="w-7 h-7 rounded-[4px] flex items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-105">
            <img
              src="/assets/aistudio/Anivex_A_Orbit_Logo_1d45a8ea.png"
              alt=""
              width={28}
              height={28}
              className="w-full h-full object-contain rounded-[4px]"
              aria-hidden="true"
            />
          </span>
          <span className="font-heading font-semibold text-[15px] tracking-[-0.02em] text-[#1D1D1F] whitespace-nowrap">
            {brandName}
          </span>
        </a>

        {/* Zone 2: Minimal Apple navigation links */}
        <nav className="hidden lg:flex items-center gap-7" id="desktop-nav" aria-label="Main navigation">
          {navItems.map((link) => {
            const targetKey = link.href.replace(/^[/#]+/, '').toLowerCase();
            const isActive = activeSection === targetKey || (targetKey === 'home' && activeSection === 'hero');
            return (
              <a
                key={link.id || link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-[12px] tracking-[-0.01em] transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-[#1D1D1F] font-semibold'
                    : 'text-[#1D1D1F]/70 hover:text-[#1D1D1F] font-normal'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary Apple CTA pill */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={ctaLink}
            onClick={(e) => handleNavClick(e, ctaLink)}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[12px] font-medium tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap"
            id="nav-cta-btn"
          >
            {ctaText}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 rounded-full text-[#1D1D1F] hover:bg-black/[0.05] transition-colors cursor-pointer flex items-center justify-center"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 stroke-[1.75]" /> : <Menu className="w-5 h-5 stroke-[1.75]" />}
        </button>
      </div>

      {/* Apple-style clean frosted mobile menu sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-black/[0.08] px-6 py-5"
            id="mobile-menu-drawer"
          >
            <div className="flex flex-col divide-y divide-black/[0.06]">
              {navItems.map((link) => {
                const targetKey = link.href.replace(/^[/#]+/, '').toLowerCase();
                const isItemActive = activeSection === targetKey || (targetKey === 'hero' && activeSection === 'hero') || (targetKey === 'home' && activeSection === 'hero');

                return (
                  <button
                    key={link.id || link.label}
                    type="button"
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`w-full flex items-center justify-between py-3.5 text-[20px] font-semibold tracking-[-0.02em] text-left cursor-pointer transition-colors ${
                      isItemActive ? 'text-[#0071E3]' : 'text-[#1D1D1F] hover:text-[#0071E3]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#6E6E73]" />
                  </button>
                );
              })}
            </div>

            <div className="pt-5 mt-2 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={(e) => handleNavClick(e, ctaLink)}
                className="w-full py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium text-center transition-colors cursor-pointer"
              >
                {ctaText}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-[14px] font-medium text-center transition-colors cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
