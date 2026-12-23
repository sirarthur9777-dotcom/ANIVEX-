import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Check,
} from 'lucide-react';
import { ServiceSeoItem } from '../data/servicesSeoData';
import { SeoHead } from './SeoHead';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl } from '../services/websiteSettings';
import { Footer } from './Footer';

interface ServicePageProps {
  service: ServiceSeoItem;
  onNavigateHome: () => void;
  onNavigateService: (path: string) => void;
  onNavigateContact: () => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({
  service,
  onNavigateHome,
  onNavigateService,
  onNavigateContact,
}) => {
  const { websiteSettings, companyInfo } = useCms();
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const phone = websiteSettings?.phone || companyInfo?.phone || '7905668826';
  const whatsappUrl = formatWhatsAppUrl(
    websiteSettings?.whatsapp || phone,
    `Namaste Anivex Solution! I am inquiring about your ${service.title} services.`
  );

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `https://anivexsolution.in${service.path}#webpage`,
        'url': `https://anivexsolution.in${service.path}`,
        'name': service.metaTitle,
        'description': service.metaDescription,
        'inLanguage': 'en-IN',
        'isPartOf': { '@id': 'https://anivexsolution.in/#website' }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://anivexsolution.in/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Services', 'item': 'https://anivexsolution.in/#services' },
          { '@type': 'ListItem', 'position': 3, 'name': service.title, 'item': `https://anivexsolution.in${service.path}` }
        ]
      },
      {
        '@type': 'Service',
        '@id': `https://anivexsolution.in${service.path}#service`,
        'name': `${service.title} Services`,
        'serviceType': service.title,
        'description': service.metaDescription,
        'provider': {
          '@type': 'Organization',
          '@id': 'https://anivexsolution.in/#organization',
          'name': 'Anivex Solution',
          'url': 'https://anivexsolution.in/',
          'telephone': '+91 79056 68826',
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': 'Lucknow',
            'addressRegion': 'Uttar Pradesh',
            'postalCode': '226010',
            'addressCountry': 'IN'
          }
        },
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'State', 'name': 'Uttar Pradesh' },
          { '@type': 'City', 'name': 'Lucknow' },
          { '@type': 'City', 'name': 'Varanasi' },
          { '@type': 'City', 'name': 'Jaunpur' },
          { '@type': 'City', 'name': 'Machhlishahar' }
        ],
        'offers': {
          '@type': 'Offer',
          'priceCurrency': 'INR',
          'availability': 'https://schema.org/InStock',
          'url': `https://anivexsolution.in${service.path}`
        }
      },
      {
        '@type': 'FAQPage',
        'mainEntity': service.faqs.map((faq) => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': { '@type': 'Answer', 'text': faq.answer }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] selection:bg-[#0071E3]/15 selection:text-[#0071E3]">
      <SeoHead
        title={service.metaTitle}
        description={service.metaDescription}
        canonicalPath={service.path}
        keywords={service.keywords}
        schema={serviceSchema}
      />

      {/* Frosted Apple Top Bar */}
      <header className="sticky top-0 z-40 apple-glass border-b border-black/[0.08]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.75]" />
              <span>Home</span>
            </button>

            <a
              href="/"
              onClick={(e) => { e.preventDefault(); onNavigateHome(); }}
              className="hidden sm:flex items-center gap-2 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-[4px] flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/aistudio/Anivex_A_Orbit_Logo_1d45a8ea.png"
                  alt=""
                  width={28}
                  height={28}
                  className="w-full h-full object-contain rounded-[4px]"
                  aria-hidden="true"
                />
              </span>
              <span className="font-heading font-semibold text-[15px] tracking-[-0.02em] text-[#1D1D1F]">
                Anivex Solution
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={onNavigateContact}
            className="px-4 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Start a Project
          </button>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center flex-wrap gap-1.5 text-[12px] text-[#6E6E73]">
            <li>
              <button type="button" onClick={onNavigateHome} className="hover:text-[#1D1D1F] cursor-pointer">
                Home
              </button>
            </li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onNavigateHome();
                  setTimeout(() => {
                    const el = document.getElementById('services');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="hover:text-[#1D1D1F] cursor-pointer"
              >
                Services
              </button>
            </li>
            <li><ChevronRight className="w-3 h-3" /></li>
            <li className="text-[#1D1D1F] font-medium" aria-current="page">{service.title}</li>
          </ol>
        </nav>

        {/* Centered Apple Hero */}
        <section className="text-center max-w-[820px] mx-auto -mt-6">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-3">{service.badge}</p>
          <h1 className="font-heading font-semibold text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] tracking-[-0.035em] text-[#1D1D1F] mb-5">
            {service.h1}
          </h1>
          <p className="text-[16px] sm:text-[19px] text-[#6E6E73] leading-[1.5] max-w-[660px] mx-auto mb-8">
            {service.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onNavigateContact}
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium transition-colors cursor-pointer"
            >
              Request proposal
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[15px] font-medium text-[#0066CC] hover:underline"
            >
              <span>Discuss on WhatsApp</span>
              <ChevronRight className="w-4 h-4 stroke-[2]" />
            </a>
          </div>
        </section>

        {/* Overview */}
        <section className="max-w-[820px] mx-auto border-t border-black/[0.08] pt-14">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">Overview</p>
          <h2 className="font-heading font-semibold text-[28px] sm:text-[34px] tracking-[-0.025em] text-[#1D1D1F] mb-4">
            Engineering philosophy.
          </h2>
          <p className="text-[16px] text-[#6E6E73] leading-[1.65]">
            {service.overview}
          </p>
        </section>

        {/* Deliverables */}
        <section className="space-y-8">
          <div>
            <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">Deliverables</p>
            <h2 className="font-heading font-semibold text-[28px] sm:text-[34px] tracking-[-0.025em] text-[#1D1D1F]">
              What we deliver.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.deliverables.map((item, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <div className="apple-tile w-full rounded-[24px] p-7">
                  <span className="text-[12px] font-medium text-[#6E6E73] tabular-nums block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading font-semibold text-[19px] tracking-[-0.02em] text-[#1D1D1F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#6E6E73] leading-[1.55]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Dark Benefits Band */}
        <section className="rounded-[28px] bg-[#000000] text-white p-8 sm:p-12 space-y-10">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-semibold text-[#A1A1A6] mb-2">Advantages</p>
            <h2 className="font-heading font-semibold text-[28px] sm:text-[36px] tracking-[-0.03em] text-white">
              Why businesses choose Anivex Solution.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-[#161617] border border-white/[0.08] space-y-2.5"
              >
                <Check className="w-4 h-4 text-[#2997FF] stroke-[2]" />
                <h3 className="font-heading font-semibold text-[15px] text-[#F5F5F7]">
                  {benefit.title}
                </h3>
                <p className="text-[13px] text-[#A1A1A6] leading-[1.55]">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="pt-6 border-t border-white/[0.1] text-[13px] text-[#A1A1A6] leading-relaxed">
            <strong className="text-white">Regional Focus:</strong> {service.localContext}
          </p>
        </section>

        {/* Use Cases */}
        <section className="space-y-8">
          <div>
            <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">Applications</p>
            <h2 className="font-heading font-semibold text-[28px] sm:text-[34px] tracking-[-0.025em] text-[#1D1D1F]">
              Real-world use cases.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.useCases.map((useCase, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <div className="apple-tile w-full rounded-[24px] p-7 flex flex-col justify-between space-y-6">
                  <div>
                    <p className="text-[12px] font-semibold text-[#0066CC] mb-2">{useCase.industry}</p>
                    <p className="text-[14px] text-[#1D1D1F]/85 leading-[1.55]">{useCase.scenario}</p>
                  </div>
                  <div className="pt-4 border-t border-black/[0.08]">
                    <p className="text-[11px] font-semibold text-[#6E6E73] mb-1">Delivered Impact</p>
                    <p className="text-[13px] font-semibold text-[#1D1D1F]">{useCase.impact}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="border-y border-black/[0.08] py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-heading font-semibold text-[15px] text-[#1D1D1F]">
            Technology Stack
          </h2>
          <p className="text-[14px] text-[#6E6E73] font-medium">
            {service.techStack.join(' · ')}
          </p>
        </section>

        {/* Service FAQs */}
        <section className="max-w-[820px] mx-auto space-y-8">
          <div className="text-center">
            <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">FAQ</p>
            <h2 className="font-heading font-semibold text-[28px] sm:text-[34px] tracking-[-0.025em] text-[#1D1D1F]">
              Questions about {service.title}.
            </h2>
          </div>

          <div className="border-t border-black/[0.1] divide-y divide-black/[0.1]">
            {service.faqs.map((faq, idx) => (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-5 text-left flex items-center justify-between gap-6 font-heading font-semibold text-[16px] sm:text-[17px] text-[#1D1D1F] hover:text-[#0066CC] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6E6E73] shrink-0 transition-transform ${
                      openFaqIndex === idx ? 'rotate-180 text-[#1D1D1F]' : ''
                    }`}
                  />
                </button>
                {openFaqIndex === idx && (
                  <div className="pb-6 pr-8 text-[15px] text-[#6E6E73] leading-[1.6]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Related Services */}
        <section className="space-y-5">
          <h2 className="font-heading font-semibold text-[15px] text-[#6E6E73]">
            Explore related services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {service.relatedServices.map((rel, idx) => (
              <motion.div
                key={rel.path}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => onNavigateService(rel.path)}
                  className="w-full p-5 rounded-2xl bg-[#F5F5F7] hover:bg-[#E8E8ED] text-left text-[15px] font-semibold text-[#1D1D1F] flex items-center justify-between transition-colors cursor-pointer group"
                >
                  <span>{rel.title}</span>
                  <ChevronRight className="w-4 h-4 text-[#0066CC] group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer onNavigateToService={onNavigateService} />
    </div>
  );
};
