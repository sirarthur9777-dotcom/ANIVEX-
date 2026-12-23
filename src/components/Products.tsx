import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Check, ChevronRight, ExternalLink, LayoutGrid, Maximize2, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useCms } from '../context/CmsContext';
import { ProductCMS } from '../types/cms';
import {
  AnivexAttendanceVisual,
  TheIdMakerVisual,
  PolicyHubVisual,
  VyaparDeskVisual,
  OpsGridVisual,
} from './TechVisualMockups';
import { DEFAULT_WEBSITE_SETTINGS, formatWhatsAppUrl } from '../services/websiteSettings';

const PRODUCT_PREVIEW_IMAGES: Record<string, string> = {
  'anivex-attendance': '/assets/aistudio/Anivex_Attendence__7225ee4f.png',
  'the-id-maker': '/assets/aistudio/the_id_maker__0c0936e0.png',
  'solar-erp': '/assets/aistudio/Solar_erp__7389175f.png',
  'csc-manager': '/assets/aistudio/CSC_Manager__db817305.png',
  'upadhyay-brothers-solar': '/assets/aistudio/upadhyay_brother__381dc7b3.png',
  policyhub: '/images/product_policyhub_showcase_1790750505931.jpg',
  vyapardesk: '/images/project_vyapardesk_erp_1790750520625.jpg',
  'anivex-ops': '/images/hero_indian_tech_business_1790750492543.jpg',
};

const REQUIRED_PRODUCTS: ProductCMS[] = [
  {
    id: 'anivex-attendance',
    name: 'Anivex Attendance',
    category: 'Attendance Management System',
    tagline: 'Smart QR-Based Teacher Attendance & School Management Solution',
    description:
      'Anivex Attendance is a modern multi-school attendance management system designed for educational institutions. It enables schools to manage teacher attendance through QR code scanning and GPS-based location verification. The platform includes centralized school administration, teacher registration and approval, attendance tracking, salary management and digital salary slips. It helps institutions simplify attendance operations, maintain accurate records and improve administrative efficiency.',
    status: 'Available',
    badge: 'Attendance Management System',
    features: [
      'QR Code-Based Attendance',
      'GPS & School Location Verification',
      'Multi-School Management',
      'Teacher Registration & Approval',
      'Attendance Tracking & Reports',
      'Automated Salary Calculation',
      'Digital Salary Slips',
    ],
    technologies: [],
    productUrl: '#contact',
    image: '/assets/aistudio/Anivex_Attendence__7225ee4f.png',
    actionLabel: 'Inquire on WhatsApp',
    cta: 'Inquire on WhatsApp',
    featured: true,
    displayOrder: 1,
    published: true,
  },
  {
    id: 'the-id-maker',
    name: 'The ID Maker',
    category: 'ID Card Design & Management Software',
    tagline: 'Professional ID Card Creation & Customization Software',
    description:
      'The ID Maker is a professional ID card designing solution developed to simplify the creation of customized identity cards. It provides an easy-to-use interface for designing, editing and personalizing ID cards with a focus on professional layouts and efficient card creation. The software aims to make the ID card designing process faster, simpler and more convenient.',
    status: 'Available',
    badge: 'ID Card Design & Management Software',
    features: [
      'Professional ID Card Designer',
      'Customizable ID Card Templates',
      'Student & Employee Details',
      'Photo Integration',
      'Custom Text & Layout Editing',
      'Professional Card Design',
      'Easy-to-Use Interface',
    ],
    technologies: [],
    productUrl: '#contact',
    image: '/assets/aistudio/the_id_maker__0c0936e0.png',
    actionLabel: 'Inquire on WhatsApp',
    cta: 'Inquire on WhatsApp',
    featured: true,
    displayOrder: 2,
    published: true,
  },
  {
    id: 'solar-erp',
    name: 'Solar ERP',
    category: 'Solar Business ERP Software',
    tagline: 'Complete Solar Operations, Billing & GST Ledger ERP',
    description:
      'A dedicated ERP dashboard for solar installation businesses to track revenue, payments received, pending collections, expenses, active solar projects, quotations, invoices, cash & bank positions, and low stock inventory alerts in one workspace.',
    status: 'Available',
    badge: 'Solar ERP Platform',
    features: [
      'Invoice & Quotation Management',
      'Revenue & Payment Tracking',
      'Pending Payments & Collections',
      'Expense & Profit Overview',
      'Active Solar Projects Pipeline',
      'Cash, Bank & GST Ledgers',
      'Low Stock Inventory Alerts',
    ],
    technologies: [],
    productUrl: '#contact',
    image: '/assets/aistudio/Solar_erp__7389175f.png',
    actionLabel: 'Inquire on WhatsApp',
    cta: 'Inquire on WhatsApp',
    featured: true,
    displayOrder: 3,
    published: true,
  },
  {
    id: 'csc-manager',
    name: 'CSC Manager',
    category: 'Digital Seva & CSC Center Software',
    tagline: 'Complete Customer, Certificate, Receipt & Accounts Manager',
    description:
      'A focused Digital Seva workspace built for CSC centers to manage customers, service receipts, Income/Caste/Residence certificates, PAN cards, scholarships, pending work, payment dues, daily earnings, monthly investments, and cloud backup & sync.',
    status: 'Available',
    badge: 'CSC Center Software',
    features: [
      'Customer & Receipt Management',
      'Income, Caste & Residence Certificates',
      'PAN Card & Scholarship Tracking',
      'Pending Work & Status Workflow',
      'Payment Dues & Daily Earnings',
      'Monthly Investment & Accounts',
      'Backup & Sync',
    ],
    technologies: [],
    productUrl: '#contact',
    image: '/assets/aistudio/CSC_Manager__db817305.png',
    actionLabel: 'Inquire on WhatsApp',
    cta: 'Inquire on WhatsApp',
    featured: true,
    displayOrder: 4,
    published: true,
  },
  {
    id: 'upadhyay-brothers-solar',
    name: 'Upadhyay Brothers Solar Works',
    category: 'Solar Website & Lead Platform',
    tagline: 'Solar Panel Installation & Rooftop Power Plant Platform',
    description:
      'A customer-facing solar solutions platform for homes, businesses, and agriculture in Jaunpur, UP featuring PM Surya Ghar subsidy details, requirement selection, solar calculator, free quote requests, and instant WhatsApp consultation.',
    status: 'Available',
    badge: 'Solar Web Platform',
    features: [
      'Residential Rooftop Solar',
      'Commercial Solar Plants',
      'Solar Water Pumps (Agriculture)',
      'PM Surya Ghar Subsidy Info',
      'Free Solar Quote & Calculator',
      'WhatsApp Consultation',
    ],
    technologies: [],
    productUrl: 'https://upadhyaybrotherssolarworks.in/',
    image: '/assets/aistudio/upadhyay_brother__381dc7b3.png',
    actionLabel: 'Visit Website',
    cta: 'Visit Website',
    featured: true,
    displayOrder: 5,
    published: true,
  },
];

function getProductPreviewImage(prod: ProductCMS): string | null {
  const cleanImage = prod.image && prod.image.trim() && !/imgix\.net/i.test(prod.image)
    ? prod.image.trim()
    : '';
  const key = `${prod.id} ${prod.name}`.toLowerCase();

  if (prod.id === 'anivex-attendance' || key.includes('attendance')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES['anivex-attendance'];
  }
  if (prod.id === 'the-id-maker' || key.includes('id maker')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES['the-id-maker'];
  }
  if (prod.id === 'solar-erp' || key.includes('solar erp')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES['solar-erp'];
  }
  if (
    prod.id === 'csc-manager' ||
    key.includes('csc') ||
    key.includes('digital seva')
  ) {
    return PRODUCT_PREVIEW_IMAGES['csc-manager'];
  }
  if (prod.id === 'upadhyay-brothers-solar' || key.includes('upadhyay') || key.includes('solar works')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES['upadhyay-brothers-solar'];
  }
  if (prod.id === 'policyhub' || key.includes('policyhub') || key.includes('policy')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES.policyhub;
  }
  if (prod.id === 'vyapardesk' || key.includes('vyapardesk') || key.includes('vyapar')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES.vyapardesk;
  }
  if (prod.id === 'anivex-ops' || key.includes('opsgrid') || key.includes('anivex-ops')) {
    return cleanImage || PRODUCT_PREVIEW_IMAGES['anivex-ops'];
  }
  if (cleanImage) {
    return cleanImage;
  }
  return null;
}

const UPADHYAY_WEBSITE_URL = 'https://upadhyaybrotherssolarworks.in/';

function getProductWebsiteUrl(prod: ProductCMS): string | null {
  const key = `${prod.id} ${prod.name}`.toLowerCase();
  if (prod.id === 'upadhyay-brothers-solar' || key.includes('upadhyay') || key.includes('solar works')) {
    return UPADHYAY_WEBSITE_URL;
  }
  const ctaText = `${prod.cta || ''} ${prod.actionLabel || ''}`.toLowerCase();
  const url = (prod.productUrl || '').trim();
  if (
    ctaText.includes('visit website') &&
    /^https?:\/\//i.test(url) &&
    !url.includes('anivex.com/products/')
  ) {
    return url;
  }
  return null;
}

function matchesProductIdentity(existing: ProductCMS, required: ProductCMS): boolean {
  const existingKey = `${existing.id || ''} ${existing.name || ''}`.toLowerCase();
  if (existing.id?.toLowerCase().trim() === required.id.toLowerCase()) return true;
  if (existing.name?.toLowerCase().trim() === required.name.toLowerCase()) return true;
  if (required.id === 'anivex-attendance' && existingKey.includes('attendance')) return true;
  if (required.id === 'the-id-maker' && existingKey.includes('id maker')) return true;
  if (required.id === 'solar-erp' && existingKey.includes('solar erp')) return true;
  if (required.id === 'csc-manager' && (existingKey.includes('csc') || existingKey.includes('digital seva'))) return true;
  if (required.id === 'upadhyay-brothers-solar' && (existingKey.includes('upadhyay') || existingKey.includes('solar works'))) return true;
  return false;
}

function isOfficeShowcasePhoto(src: string): boolean {
  return src.startsWith('/images/') && !src.includes('founder');
}

function buildProductWhatsAppMessage(prod: ProductCMS): string {
  const lines: string[] = [
    'Namaste Anivex Solution! I am interested in exploring this product:',
    '',
    `*Product:* ${prod.name}`,
  ];

  if (prod.category || prod.badge) {
    lines.push(`*Category:* ${prod.category || prod.badge}`);
  }
  if (prod.tagline) {
    lines.push(`*Overview:* ${prod.tagline}`);
  }
  if (prod.status) {
    lines.push(`*Status:* ${prod.status}`);
  }
  if (prod.description) {
    lines.push(`*Details:* ${prod.description}`);
  }
  if (prod.features && prod.features.length > 0) {
    lines.push(`*Key Features:* ${prod.features.join(', ')}`);
  }
  if (prod.technologies && prod.technologies.length > 0) {
    lines.push(`*Tech Stack:* ${prod.technologies.join(', ')}`);
  }

  lines.push('', 'Please share demo access, pricing, and more details.');
  return lines.join('\n');
}

function renderFallbackVisual(prod: ProductCMS): React.ReactNode {
  const key = `${prod.id} ${prod.name}`.toLowerCase();
  if (prod.id === 'anivex-attendance' || key.includes('attendance')) {
    return <AnivexAttendanceVisual />;
  }
  if (prod.id === 'the-id-maker' || key.includes('id maker')) {
    return <TheIdMakerVisual />;
  }
  if (prod.id === 'policyhub' || key.includes('policyhub')) {
    return <PolicyHubVisual />;
  }
  if (prod.id === 'vyapardesk' || key.includes('vyapardesk')) {
    return <VyaparDeskVisual />;
  }
  return <OpsGridVisual />;
}

export const Products: React.FC = () => {
  const { products, websiteSettings, companyInfo } = useCms();
  const prefersReducedMotion = useReducedMotion();
  const [previewItem, setPreviewItem] = useState<{ src: string; name: string; tagline?: string } | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const whatsappNumber =
    websiteSettings?.whatsapp?.trim() ||
    websiteSettings?.phone?.trim() ||
    companyInfo?.phone?.trim() ||
    DEFAULT_WEBSITE_SETTINGS.whatsapp;

  const fallbackProducts: ProductCMS[] = [
    ...REQUIRED_PRODUCTS,
    {
      id: 'policyhub',
      name: 'PolicyHub',
      category: 'Enterprise Governance',
      tagline: 'Smart Policy & Compliance Governance',
      description: 'Organize, govern, and access critical policies, business contracts, and compliance documents with instant semantic search.',
      status: 'Available',
      badge: 'Enterprise Platform',
      features: ['Granular Access Control', 'Automated Versioning', 'Semantic Document Search', 'Audit Trail Logging'],
      technologies: ['React', 'TypeScript', 'Firebase', 'Vector Search'],
      productUrl: '#contact',
      image: '/images/product_policyhub_showcase_1790750505931.jpg',
      actionLabel: 'Inquire on WhatsApp',
      cta: 'Inquire on WhatsApp',
      featured: true,
      displayOrder: 6,
      published: true,
    },
    {
      id: 'vyapardesk',
      name: 'VyaparDesk ERP',
      category: 'ERP & Billing Software',
      tagline: 'GST Billing, Invoicing & Inventory Engine',
      description: 'Fast GST invoice generation, barcode stock tracking, and multi-warehouse ledger reconciliation built for Indian enterprises.',
      status: 'Available',
      badge: 'Indian Business Engine',
      features: ['Instant GST Invoice Printing', 'Barcode Stock Tracking', 'Multi-Warehouse Sync', 'Automated WhatsApp Invoices'],
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      productUrl: '#contact',
      image: '/images/project_vyapardesk_erp_1790750520625.jpg',
      actionLabel: 'Schedule Demo',
      cta: 'Schedule Demo',
      featured: true,
      displayOrder: 7,
      published: true,
    },
    {
      id: 'anivex-ops',
      name: 'Anivex OpsGrid',
      category: 'Operations Dashboard',
      tagline: 'Unified Enterprise Operations & Resource Monitor',
      description: 'A unified operational workspace combining business analytics, team permissions, and real-time process execution.',
      status: 'In Development',
      badge: 'Operations Platform',
      features: ['Modular Metrics Widgets', 'Role-Based Access', 'Custom Workflow Connectors', 'Real-time Alerts'],
      technologies: ['React', 'Next.js', 'WebSockets', 'Tailwind CSS'],
      productUrl: '#contact',
      image: '/images/hero_indian_tech_business_1790750492543.jpg',
      actionLabel: 'Request Early Access',
      cta: 'Request Early Access',
      featured: false,
      displayOrder: 8,
      published: true,
    },
  ];

  const baseProducts = (products && products.length > 0)
    ? products.filter((p) => p.published !== false && p.id !== 'anivex-ai').sort((a, b) => a.displayOrder - b.displayOrder)
    : fallbackProducts;

  // Ensure all 5 showcased software products with uploaded screenshots always appear alongside existing products without duplicating renamed Firestore entries
  const missingAdditions = REQUIRED_PRODUCTS.filter(
    (req) => !baseProducts.some((existing) => matchesProductIdentity(existing, req))
  );
  const activeProducts = [...missingAdditions, ...baseProducts];

  const safeActiveSlide = Math.min(activeSlide, Math.max(0, activeProducts.length - 1));

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleCarouselScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      cancelAnimationFrame(scrollRafRef.current);
    }
    scrollRafRef.current = requestAnimationFrame(() => {
      const container = carouselRef.current;
      if (!container) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      if (maxScrollLeft > 0 && container.scrollLeft >= maxScrollLeft - 8) {
        setActiveSlide(activeProducts.length - 1);
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const targetAnchor = containerRect.left + 16;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      const slides = Array.from(container.children) as HTMLElement[];
      slides.forEach((slide, idx) => {
        const dist = Math.abs(slide.getBoundingClientRect().left - targetAnchor);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveSlide(closestIdx);
    });
  }, [activeProducts.length]);

  const scrollToSlide = useCallback((index: number) => {
    const container = carouselRef.current;
    if (!container) return;
    const slide = container.children[index] as HTMLElement | undefined;
    if (!slide) return;

    const containerRect = container.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    const nextLeft = Math.max(0, container.scrollLeft + (slideRect.left - containerRect.left) - 16);
    container.scrollTo({ left: nextLeft, behavior: 'smooth' });
    setActiveSlide(index);
  }, []);

  const handleToggleAllMobile = useCallback((expand: boolean) => {
    setShowAllMobile(expand);
    if (!expand) {
      setActiveSlide(0);
      requestAnimationFrame(() => {
        if (carouselRef.current) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
        }
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  const gridClasses =
    activeProducts.length === 1
      ? 'grid-cols-1 max-w-[540px] mx-auto'
      : activeProducts.length === 2
        ? 'grid-cols-1 lg:grid-cols-2 max-w-[1040px] mx-auto'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      ref={sectionRef}
      id="products"
      className="py-16 sm:py-24 md:py-32 bg-[#000000] text-white overflow-x-clip"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 min-w-0">
        {/* Centered obsidian Apple Pro header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[720px] mx-auto mb-10 sm:mb-14 md:mb-20"
        >
          <p className="text-[13px] font-semibold text-[#A1A1A6] mb-2">
            Products
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.035em] apple-gradient-text-light mb-3 sm:mb-4">
            Engineered by Anivex.
          </h2>
          <p className="text-[15px] sm:text-[18px] text-[#A1A1A6] leading-[1.5]">
            Purpose-built software solutions for educational institutions, solar businesses, CSC centers, and modern enterprises.
          </p>
        </motion.div>

        {/* Mobile (<768px): Compact Touch-Swipeable Scroll-Snap Carousel & View All Toggle */}
        <div className="md:hidden">
          <AnimatePresence mode="wait" initial={false}>
            {!showAllMobile ? (
              <motion.div
                key="mobile-carousel"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              >
                <div
                  ref={carouselRef}
                  onScroll={handleCarouselScroll}
                  role="region"
                  aria-label="Products carousel"
                  aria-roledescription="carousel"
                  className="flex items-stretch overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 sm:-mx-6 px-4 sm:px-6 pb-2 scroll-pl-4 sm:scroll-pl-6 overscroll-x-contain touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden after:content-[''] after:shrink-0 after:w-1 sm:after:w-3"
                >
                  {activeProducts.map((prod, idx) => {
                    const whatsappUrl = formatWhatsAppUrl(whatsappNumber, buildProductWhatsAppMessage(prod));
                    const websiteUrl = getProductWebsiteUrl(prod);
                    const rawLabel = prod.cta || prod.actionLabel || 'Inquire on WhatsApp';
                    const cleanLabel = rawLabel.replace(/\s*→\s*$/, '').trim() || 'Inquire on WhatsApp';
                    const previewSrc = getProductPreviewImage(prod);

                    return (
                      <article
                        key={prod.id}
                        aria-roledescription="slide"
                        aria-label={`${idx + 1} of ${activeProducts.length}: ${prod.name}`}
                        className={`apple-tile-dark rounded-[22px] overflow-hidden flex flex-col justify-between shrink-0 snap-start ${
                          activeProducts.length === 1 ? 'w-full' : 'w-[86%] sm:w-[74%]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="relative aspect-[16/10] bg-[#0A0A0C] overflow-hidden border-b border-white/[0.06]">
                            {previewSrc ? (
                              <button
                                type="button"
                                onClick={() => setPreviewItem({ src: previewSrc, name: prod.name, tagline: prod.tagline })}
                                className="relative w-full h-full block text-left cursor-zoom-in"
                                aria-label={`View full preview of ${prod.name}`}
                              >
                                <img
                                  src={previewSrc}
                                  alt={`${prod.name} – ${prod.tagline || 'Software Preview by Anivex Solution'}`}
                                  width={1280}
                                  height={800}
                                  className={`w-full h-full object-cover ${isOfficeShowcasePhoto(previewSrc) ? 'object-center' : 'object-top'}`}
                                  loading={idx === 0 ? 'eager' : 'lazy'}
                                />
                                <span className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-medium text-white flex items-center gap-1 border border-white/15">
                                  <Maximize2 className="w-2.5 h-2.5" />
                                  <span>Preview</span>
                                </span>
                              </button>
                            ) : (
                              renderFallbackVisual(prod)
                            )}
                          </div>

                          <div className="p-4 min-w-0">
                            <div className="flex items-center justify-between gap-2 text-[11px] text-[#A1A1A6] mb-1.5">
                              <span className="truncate">{prod.category || prod.badge || 'Software'}</span>
                              <span className="text-[#30D158] font-medium shrink-0">{prod.status}</span>
                            </div>

                            <h3 className="font-heading font-semibold text-[18px] leading-[1.2] tracking-[-0.02em] text-[#F5F5F7] mb-1 truncate">
                              {prod.name}
                            </h3>

                            {prod.tagline && (
                              <p className="text-[12px] font-medium text-[#2997FF] mb-2 truncate">
                                {prod.tagline}
                              </p>
                            )}

                            <p className="text-[13px] text-[#A1A1A6] leading-[1.5] line-clamp-2">
                              {prod.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-1 mt-auto space-y-1.5">
                          {websiteUrl ? (
                            <>
                              <a
                                href={websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-2.5 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <span>Visit Website</span>
                                <ExternalLink className="w-3.5 h-3.5 stroke-[2]" />
                              </a>
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-1.5 px-3 rounded-full text-[#2997FF] hover:text-white font-medium text-[12px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                              >
                                <span>Inquire on WhatsApp</span>
                                <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
                              </a>
                            </>
                          ) : (
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full py-2.5 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[13px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            >
                              <span>{cleanLabel}</span>
                              <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Pagination Dots */}
                {activeProducts.length > 1 && (
                  <div
                    className="flex items-center justify-center gap-1.5 mt-5"
                    role="tablist"
                    aria-label="Product carousel pagination"
                  >
                    {activeProducts.map((prod, idx) => {
                      const isActive = idx === safeActiveSlide;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View product ${idx + 1}: ${prod.name}`}
                          onClick={() => scrollToSlide(idx)}
                          className="p-1 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2997FF] rounded-full"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-300 ${
                              isActive
                                ? 'w-6 bg-[#0071E3]'
                                : 'w-1.5 bg-white/25 hover:bg-white/45'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* View All Products Button */}
                {activeProducts.length > 1 && (
                  <div className="mt-5 flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleToggleAllMobile(true)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#161617] hover:bg-[#232325] border border-white/[0.12] text-[#F5F5F7] text-[13px] font-medium transition-colors cursor-pointer"
                    >
                      <LayoutGrid className="w-3.5 h-3.5 text-[#2997FF]" />
                      <span>View All Products ({activeProducts.length})</span>
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="mobile-all-products"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-3 pb-1">
                  <p className="text-[12px] font-medium text-[#A1A1A6]">
                    All {activeProducts.length} products
                  </p>
                  <button
                    type="button"
                    onClick={() => handleToggleAllMobile(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#161617] hover:bg-[#232325] border border-white/[0.12] text-[#F5F5F7] text-[12px] font-medium transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3 h-3 text-[#2997FF]" />
                    <span>Carousel View</span>
                  </button>
                </div>

                {activeProducts.map((prod) => {
                  const whatsappUrl = formatWhatsAppUrl(whatsappNumber, buildProductWhatsAppMessage(prod));
                  const websiteUrl = getProductWebsiteUrl(prod);
                  const rawLabel = prod.cta || prod.actionLabel || 'Inquire on WhatsApp';
                  const cleanLabel = rawLabel.replace(/\s*→\s*$/, '').trim() || 'Inquire on WhatsApp';
                  const previewSrc = getProductPreviewImage(prod);

                  return (
                    <article
                      key={prod.id}
                      className="apple-tile-dark rounded-[22px] overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[16/10] bg-[#0A0A0C] overflow-hidden border-b border-white/[0.06]">
                        {previewSrc ? (
                          <button
                            type="button"
                            onClick={() => setPreviewItem({ src: previewSrc, name: prod.name, tagline: prod.tagline })}
                            className="relative w-full h-full block text-left cursor-zoom-in"
                            aria-label={`View full preview of ${prod.name}`}
                          >
                            <img
                              src={previewSrc}
                              alt={`${prod.name} – ${prod.tagline || 'Software Preview by Anivex Solution'}`}
                              width={1280}
                              height={800}
                              className={`w-full h-full object-cover ${isOfficeShowcasePhoto(previewSrc) ? 'object-center' : 'object-top'}`}
                              loading="lazy"
                            />
                            <span className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-medium text-white flex items-center gap-1 border border-white/15">
                              <Maximize2 className="w-2.5 h-2.5" />
                              <span>Preview</span>
                            </span>
                          </button>
                        ) : (
                          renderFallbackVisual(prod)
                        )}
                      </div>

                      <div className="p-4 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#A1A1A6] mb-1.5">
                          <span className="truncate">{prod.category || prod.badge || 'Software'}</span>
                          <span className="text-[#30D158] font-medium shrink-0">{prod.status}</span>
                        </div>

                        <h3 className="font-heading font-semibold text-[19px] leading-[1.2] tracking-[-0.02em] text-[#F5F5F7] mb-1">
                          {prod.name}
                        </h3>

                        {prod.tagline && (
                          <p className="text-[12px] font-medium text-[#2997FF] mb-2">
                            {prod.tagline}
                          </p>
                        )}

                        <p className="text-[13px] text-[#A1A1A6] leading-[1.55] line-clamp-2 mb-3">
                          {prod.description}
                        </p>

                        {prod.features && prod.features.length > 0 && (
                          <div className="pt-3 border-t border-white/[0.08] mb-4">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#A1A1A6] mb-2">
                              Key Features
                            </p>
                            <ul className="space-y-1.5 text-[12px] text-[#F5F5F7]/85">
                              {prod.features.slice(0, 4).map((feat, idx) => (
                                <li key={idx} className="flex items-start gap-2 leading-[1.35]">
                                  <Check className="w-3.5 h-3.5 text-[#30D158] shrink-0 mt-0.5 stroke-[2.25]" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="space-y-1.5">
                          {websiteUrl ? (
                            <>
                              <a
                                href={websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-2.5 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <span>Visit Website</span>
                                <ExternalLink className="w-3.5 h-3.5 stroke-[2]" />
                              </a>
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-1.5 px-3 rounded-full text-[#2997FF] hover:text-white font-medium text-[12px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                              >
                                <span>Inquire on WhatsApp</span>
                                <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
                              </a>
                            </>
                          ) : (
                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full py-2.5 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[13px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            >
                              <span>{cleanLabel}</span>
                              <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}

                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleToggleAllMobile(false)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#161617] hover:bg-[#232325] border border-white/[0.12] text-[#F5F5F7] text-[13px] font-medium transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#2997FF]" />
                    <span>Back to Carousel</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop (>=768px): Preserved Product Showcase Grid with gentle viewport reveal & desktop-only hover polish */}
        <div className={`hidden md:grid ${gridClasses} gap-6 sm:gap-7`}>
          {activeProducts.map((prod, index) => {
            const whatsappUrl = formatWhatsAppUrl(whatsappNumber, buildProductWhatsAppMessage(prod));
            const websiteUrl = getProductWebsiteUrl(prod);
            const rawLabel = prod.cta || prod.actionLabel || 'Inquire on WhatsApp';
            const cleanLabel = rawLabel.replace(/\s*→\s*$/, '').trim() || 'Inquire on WhatsApp';
            const previewSrc = getProductPreviewImage(prod);

            return (
              <motion.div
                key={prod.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex"
              >
                <div
                  className="apple-tile-dark anivex-product-card w-full rounded-[28px] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Product Visual Showcase */}
                    <div className="relative aspect-[16/10] bg-[#0A0A0C] overflow-hidden border-b border-white/[0.06] group">
                      {previewSrc ? (
                        <button
                          type="button"
                          onClick={() => setPreviewItem({ src: previewSrc, name: prod.name, tagline: prod.tagline })}
                          className="relative w-full h-full block text-left cursor-zoom-in"
                          aria-label={`View full preview of ${prod.name}`}
                        >
                          <img
                            src={previewSrc}
                            alt={`${prod.name} – ${prod.tagline || 'Software Preview by Anivex Solution'}`}
                            width={1280}
                            height={800}
                            className={`anivex-product-thumb w-full h-full object-cover ${isOfficeShowcasePhoto(previewSrc) ? 'object-center' : 'object-top'}`}
                            loading="lazy"
                          />
                          <span className="anivex-product-preview-pill opacity-0 transition-opacity absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-[11px] font-medium text-white flex items-center gap-1.5 border border-white/15">
                          <Maximize2 className="w-3 h-3" />
                          <span>Preview</span>
                        </span>
                      </button>
                    ) : (
                      renderFallbackVisual(prod)
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-3 text-[12px] text-[#A1A1A6] mb-2.5">
                      <span className="truncate">{prod.category || prod.badge || 'Software'}</span>
                      <span className="text-[#30D158] font-medium shrink-0">{prod.status}</span>
                    </div>

                    <h3 className="font-heading font-semibold text-[24px] tracking-[-0.025em] text-[#F5F5F7] mb-1.5">
                      {prod.name}
                    </h3>

                    <p className="text-[13px] font-medium text-[#2997FF] mb-3.5">
                      {prod.tagline}
                    </p>

                    <p className="text-[14px] text-[#A1A1A6] leading-[1.6] mb-5">
                      {prod.description}
                    </p>

                    {prod.features && prod.features.length > 0 && (
                      <div className="pt-4 border-t border-white/[0.08]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1A6] mb-3">
                          Key Features
                        </p>
                        <ul
                          className={`grid ${
                            activeProducts.length <= 2
                              ? 'grid-cols-1 sm:grid-cols-2 gap-x-4'
                              : 'grid-cols-1'
                          } gap-y-2 text-[13px] text-[#F5F5F7]/85`}
                        >
                          {prod.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2 leading-[1.4]">
                              <Check className="w-3.5 h-3.5 text-[#30D158] shrink-0 mt-0.5 stroke-[2.25]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Direct Action CTA (Website link for Upadhyay Brothers Solar Works, WhatsApp for others) */}
                <div className="px-7 pb-7 pt-2 space-y-2.5">
                  {websiteUrl ? (
                    <>
                      <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[14px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Visit Website</span>
                        <ExternalLink className="w-4 h-4 stroke-[2]" />
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-4 rounded-full text-[#2997FF] hover:text-white font-medium text-[13px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Inquire on WhatsApp</span>
                        <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
                      </a>
                    </>
                  ) : (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[14px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>{cleanLabel}</span>
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </a>
                  )}
                </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Software Screenshot Lightbox */}
      <AnimatePresence>
        {previewItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-xl"
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[24px] bg-[#161617] border border-white/10 overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
                <div className="min-w-0 pr-4">
                  <p className="text-[14px] font-semibold text-[#F5F5F7] truncate">{previewItem.name}</p>
                  {previewItem.tagline && (
                    <p className="text-[12px] text-[#A1A1A6] truncate">{previewItem.tagline}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-[#0A0A0C] p-2 sm:p-4 max-h-[80vh] overflow-auto">
                <img
                  src={previewItem.src}
                  alt={previewItem.name}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
