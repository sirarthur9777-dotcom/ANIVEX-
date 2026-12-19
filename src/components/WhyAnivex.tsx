import React from 'react';
import { TrendingUp, Cpu, Layers, HeartHandshake } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const WhyAnivex: React.FC = () => {
  const { siteContent } = useCms();
  const whySettings = siteContent.whyAnivex;

  if (whySettings?.enabled === false) {
    return null;
  }

  const heading = whySettings?.heading || 'Why Anivex Solution';
  const description = whySettings?.description || 'Technology should serve real business goals — reducing overhead, accelerating growth, and creating lasting advantage.';

  const features = (whySettings?.features && whySettings.features.length > 0)
    ? [...whySettings.features].sort((a, b) => a.order - b.order)
    : [
        {
          id: 'why-1',
          number: '01',
          title: 'Business First',
          description: 'Built around real business requirements, daily workflows, and bottom-line growth.',
          iconName: 'TrendingUp',
          order: 1,
        },
        {
          id: 'why-2',
          number: '02',
          title: 'Modern Technology',
          description: 'React, Node.js, TypeScript, and resilient cloud architecture built to stay fast.',
          iconName: 'Cpu',
          order: 2,
        },
        {
          id: 'why-3',
          number: '03',
          title: 'Custom Solutions',
          description: 'No one-size-fits-all templates or bloated plugins. Engineered specifically for you.',
          iconName: 'Layers',
          order: 3,
        },
        {
          id: 'why-4',
          number: '04',
          title: 'Long-Term Support',
          description: 'Continuous updates, security care, and direct engineering support after launch.',
          iconName: 'HeartHandshake',
          order: 4,
        },
      ];

  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'cpu':
        return <Cpu className="w-5 h-5 text-[#1D1D1F] stroke-[1.5]" />;
      case 'layers':
        return <Layers className="w-5 h-5 text-[#1D1D1F] stroke-[1.5]" />;
      case 'hearthandshake':
      case 'support':
        return <HeartHandshake className="w-5 h-5 text-[#1D1D1F] stroke-[1.5]" />;
      case 'trendingup':
      default:
        return <TrendingUp className="w-5 h-5 text-[#1D1D1F] stroke-[1.5]" />;
    }
  };

  return (
    <section
      id="why-anivex"
      className="py-24 sm:py-32 bg-[#F5F5F7]"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[680px] mx-auto mb-16">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Principles
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] mb-4">
            {heading}
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] leading-[1.5]">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((item, index) => (
            <div
              key={item.id}
              className="apple-tile-white rounded-[24px] p-7 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  {getIcon(item.iconName)}
                  <span className="text-[12px] font-medium text-[#6E6E73] tabular-nums">
                    {item.number || `0${index + 1}`}
                  </span>
                </div>

                <h3 className="font-heading font-semibold text-[19px] tracking-[-0.02em] text-[#1D1D1F] mb-2">
                  {item.title}
                </h3>

                <p className="text-[14px] text-[#6E6E73] leading-[1.55]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
