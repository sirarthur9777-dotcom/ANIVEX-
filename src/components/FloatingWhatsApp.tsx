import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl } from '../services/websiteSettings';

export const FloatingWhatsApp: React.FC = () => {
  const { companyInfo, websiteSettings } = useCms();

  const phone = websiteSettings?.whatsapp || websiteSettings?.phone || companyInfo?.phone || '';
  const defaultMessage = 'Namaste Anivex Solution! I am interested in discussing a website/software project.';
  const whatsappUrl = formatWhatsAppUrl(phone, defaultMessage);

  return (
    <aside aria-label="WhatsApp Contact" className="fixed bottom-5 right-5 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1D1D1F]/90 hover:bg-[#000000] text-white backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.22)] border border-white/10 text-[13px] font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
        aria-label="Chat with Anivex Solution on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-4 h-4 stroke-[2]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </aside>
  );
};
