import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { FaqCMS } from '../types/cms';
import { formatWhatsAppUrl } from '../services/websiteSettings';

export const FaqSection: React.FC = () => {
  const { faqs, companyInfo, websiteSettings } = useCms();
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const phone = websiteSettings?.whatsapp || websiteSettings?.phone || companyInfo?.phone || '';

  const whatsappUrl = formatWhatsAppUrl(
    phone,
    'Namaste Anivex Solution! I have a question about your software development process.'
  );

  const fallbackFaqs: FaqCMS[] = [
    {
      id: 'faq-founder',
      question: 'Who is the founder of Anivex Solution?',
      answer: 'Krishndas Chauhan is the Founder and Lead Architect of Anivex Solution. Holding a Master of Computer Applications (MCA) from Mangalayatan University, he directs full-stack software architecture, cloud platforms, and custom digital product engineering.',
      category: 'Leadership',
      displayOrder: 1,
      published: true,
    },
    {
      id: 'faq-who-is-kc',
      question: 'Who is Krishndas Chauhan?',
      answer: 'Krishndas Chauhan is an Indian software engineer, tech entrepreneur, and technology architect. As Founder and Lead Architect of Anivex Solution, he architects custom ERPs, scalable SaaS platforms, and enterprise web applications for growing businesses across India and internationally.',
      category: 'Leadership',
      displayOrder: 2,
      published: true,
    },
    {
      id: 'faq-1',
      question: 'What types of software solutions does Anivex Solution build?',
      answer: 'We design and develop custom web applications, Android & iOS mobile apps, custom ERP systems, GST-compliant billing software, and conversion-focused business websites.',
      category: 'General',
      displayOrder: 3,
      published: true,
    },
    {
      id: 'faq-2',
      question: 'How long does a typical project take to develop and launch?',
      answer: 'High-speed business websites and MVPs typically take 1 to 3 weeks. Comprehensive custom software or ERP solutions typically require 4 to 8 weeks depending on the complexity and scope.',
      category: 'Process',
      displayOrder: 2,
      published: true,
    },
    {
      id: 'faq-3',
      question: 'Do you provide GST tax invoices and Indian payment options?',
      answer: 'Yes, absolutely. We provide official GST tax invoices for all client engagements, and accept UPI (Google Pay, PhonePe, Paytm), IMPS/NEFT direct bank transfers, and standard business payment methods.',
      category: 'Billing',
      displayOrder: 3,
      published: true,
    },
    {
      id: 'faq-4',
      question: 'Will we have full ownership of the source code and IP?',
      answer: 'Yes. Upon project completion and handover, you receive 100% intellectual property ownership, complete source code repository access, and all associated deployment assets.',
      category: 'Ownership',
      displayOrder: 4,
      published: true,
    },
    {
      id: 'faq-5',
      question: 'What kind of support do you provide after launch?',
      answer: 'Every Anivex Solution engagement includes post-launch warranty support, bug fixes, server monitoring, and direct WhatsApp communication for rapid responses. We also offer ongoing maintenance retainers.',
      category: 'Support',
      displayOrder: 5,
      published: true,
    },
  ];

  const activeFaqs = (faqs && faqs.length > 0)
    ? faqs.filter((f) => f.published !== false).sort((a, b) => a.displayOrder - b.displayOrder)
    : fallbackFaqs;

  const categories = ['All', ...Array.from(new Set(activeFaqs.map((f) => f.category || 'General')))];

  const filteredFaqs = selectedCategory === 'All'
    ? activeFaqs
    : activeFaqs.filter((f) => (f.category || 'General') === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 bg-[#F5F5F7]"
    >
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Questions
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] mb-3">
            Clear answers, zero jargon.
          </h2>
          <p className="text-[16px] text-[#6E6E73]">
            Everything you need to know about working with Anivex Solution.
          </p>
        </div>

        {/* Segmented Control */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-1 p-1 bg-black/[0.05] rounded-full w-fit max-w-full mx-auto mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-[12px] font-medium rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Hairline Accordion */}
        <div className="border-t border-black/[0.1] divide-y divide-black/[0.1]">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full py-5 text-left flex items-center justify-between gap-6 cursor-pointer focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-semibold text-[16px] sm:text-[18px] tracking-[-0.015em] text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6E6E73] shrink-0 transition-transform duration-200 stroke-[1.75] ${
                      isOpen ? 'rotate-180 text-[#1D1D1F]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-8 text-[15px] text-[#6E6E73] leading-[1.6]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quiet WhatsApp link */}
        <div className="mt-12 text-center">
          <p className="text-[14px] text-[#6E6E73] mb-2">
            Have a specific question about your project?
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[15px] font-medium text-[#0066CC] hover:underline"
          >
            <span>Chat with our team on WhatsApp</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </a>
        </div>
      </div>
    </section>
  );
};
