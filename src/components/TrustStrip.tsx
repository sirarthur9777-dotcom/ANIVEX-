import React from 'react';
import { Code2, ShieldCheck, Award, HeartHandshake } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const TrustStrip: React.FC = () => {
  const { siteContent } = useCms();

  const trustStats = siteContent.trustStats && siteContent.trustStats.length > 0
    ? siteContent.trustStats.filter((t) => t.enabled !== false).sort((a, b) => a.order - b.order)
    : [
        {
          id: 'trust-1',
          title: 'Custom Engineering',
          label: 'Direct Delivery',
          description: 'No bloated templates or cookie-cutter solutions.',
          iconName: 'Code2',
        },
        {
          id: 'trust-2',
          title: '100% Code Transfer',
          label: 'Intellectual Property',
          description: 'Full repository and deployment ownership handed to you.',
          iconName: 'ShieldCheck',
        },
        {
          id: 'trust-3',
          title: 'GST Compliant',
          label: 'Indian Entity',
          description: 'Official tax invoices, contracts, and formal agreements.',
          iconName: 'Award',
        },
        {
          id: 'trust-4',
          title: 'Dedicated Support',
          label: 'Studio Model',
          description: 'Direct communication with lead engineers and founder.',
          iconName: 'HeartHandshake',
        },
      ];

  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'hearthandshake':
      case 'heart':
        return <HeartHandshake className="w-5 h-5 text-[#1D1D1F] stroke-[1.6]" />;
      case 'shieldcheck':
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-[#1D1D1F] stroke-[1.6]" />;
      case 'award':
        return <Award className="w-5 h-5 text-[#1D1D1F] stroke-[1.6]" />;
      case 'code2':
      case 'code':
      default:
        return <Code2 className="w-5 h-5 text-[#1D1D1F] stroke-[1.6]" />;
    }
  };

  return (
    <section
      id="trust-strip"
      className="bg-[#F5F5F7] py-12 sm:py-16 border-y border-black/[0.06]"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {trustStats.map((item) => (
            <div key={item.id} className="flex flex-col items-start">
              <div className="mb-3.5 text-[#1D1D1F]">
                {getIcon(item.iconName)}
              </div>
              <h2 className="font-heading font-semibold text-[16px] tracking-[-0.015em] text-[#1D1D1F]">
                {item.title}
              </h2>
              <p className="text-[13px] text-[#6E6E73] mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
