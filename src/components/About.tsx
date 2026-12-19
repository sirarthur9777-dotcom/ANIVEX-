import React from 'react';
import { Target, Compass, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { AboutStudioVisual } from './TechVisualMockups';

interface AboutProps {
  onNavigateFounder?: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigateFounder }) => {
  const { siteContent } = useCms();
  const DEFAULT_FOUNDER_IMG = '/images/krishndas-chauhan-founder-anivex-solution.jpeg';
  const configuredFounderImg = siteContent.founderImage || DEFAULT_FOUNDER_IMG;
  const [founderImgSrc, setFounderImgSrc] = React.useState(configuredFounderImg);
  const [founderImageError, setFounderImageError] = React.useState(false);

  React.useEffect(() => {
    setFounderImgSrc(configuredFounderImg);
    setFounderImageError(false);
  }, [configuredFounderImg]);

  const aboutHeading = siteContent.aboutHeading || 'Technology With Purpose.';
  const aboutDescription = siteContent.aboutDescription || 'Anivex Solution helps businesses transform ideas into reliable digital products and thoughtful technology solutions.';
  const companyStory = siteContent.aboutStory || 'Founded with a mission to deliver world-class digital craftsmanship for Indian and global enterprises, Anivex Solution blends disciplined engineering with intuitive human-centric design. We eliminate technical bloat to create resilient, scalable digital systems.';
  const mission = siteContent.mission || 'To engineer scalable, resilient, and human-centric software solutions that help Indian businesses, startups, and institutions excel in the digital economy.';
  const vision = siteContent.vision || 'To be recognized as India\'s premier high-trust technology engineering firm, synonymous with disciplined delivery, architectural elegance, and tangible business results.';
  const founderName = siteContent.founderName || 'Krishndas Chauhan';
  const founderRole = siteContent.founderRole || 'Founder & Lead Architect';
  const founderDesc = siteContent.founderDescription || 'Krishndas Chauhan is the Founder of Anivex Solution, dedicated to architecting high-performance digital products, enterprise systems, and scalable technology for forward-looking enterprises.';

  const values = siteContent.values || [
    { title: 'Business First', description: 'Every line of code must create real operational efficiency or revenue growth.' },
    { title: 'Architectural Rigor', description: 'Modern, maintainable stacks engineered to stay fast as you scale.' },
    { title: 'Radical Transparency', description: 'Direct communication, realistic timelines, and clear milestones.' },
    { title: 'Indian Innovation', description: 'Global engineering standards with deep empathy for Indian operations.' },
  ];

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16 sm:mb-20">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            About Anivex Solution
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] mb-4">
            {aboutHeading}
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] leading-[1.5]">
            {aboutDescription}
          </p>
        </div>

        {/* Studio Visual + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-6">
            <AboutStudioVisual />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="font-heading font-semibold text-[26px] sm:text-[30px] tracking-[-0.025em] text-[#1D1D1F] mb-4 leading-[1.15]">
              Building for India&apos;s Future.
            </h3>
            <p className="text-[15px] sm:text-[16px] text-[#6E6E73] leading-[1.65] mb-8">
              {companyStory}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F5F5F7]">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-[#1D1D1F] stroke-[1.75]" />
                  <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Mission</h4>
                </div>
                <p className="text-[13px] text-[#6E6E73] leading-[1.55]">
                  {mission}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F5F5F7]">
                <div className="flex items-center gap-2 mb-2">
                  <Compass className="w-4 h-4 text-[#1D1D1F] stroke-[1.75]" />
                  <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Vision</h4>
                </div>
                <p className="text-[13px] text-[#6E6E73] leading-[1.55]">
                  {vision}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10 border-y border-black/[0.08] mb-16">
          {values.map((v, i) => (
            <div key={i}>
              <span className="text-[12px] font-medium text-[#6E6E73] tabular-nums block mb-2">
                0{i + 1}
              </span>
              <h4 className="font-heading font-semibold text-[16px] tracking-[-0.015em] text-[#1D1D1F] mb-1.5">
                {v.title}
              </h4>
              <p className="text-[13px] text-[#6E6E73] leading-[1.55]">
                {v.description}
              </p>
            </div>
          ))}
        </div>

        {/* Founder Spotlight Card (Schema.org Person Microdata preserved) */}
        <div
          itemScope
          itemType="https://schema.org/Person"
          className="p-7 sm:p-10 rounded-[28px] bg-[#F5F5F7] flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <meta itemProp="url" content="https://anivexsolution.in/#about" />
          <meta itemProp="worksFor" content="Anivex Solution" />
          <meta itemProp="image" content="https://anivexsolution.in/images/krishndas-chauhan-field-portrait-anivex-solution.jpeg" />
          <link itemProp="sameAs" href="https://www.linkedin.com/in/krishndas-chauhan" />
          <link itemProp="sameAs" href="https://github.com/krishndas-chauhan" />
          <link itemProp="sameAs" href="https://x.com/krishndas_" />
          <link itemProp="sameAs" href="https://twitter.com/krishndas_" />
          <link itemProp="sameAs" href="https://www.instagram.com/krishndas_chauhan" />
          <link itemProp="sameAs" href="https://www.facebook.com/krishndas.chauhan" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#1D1D1F] shrink-0 flex items-center justify-center shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
              {!founderImageError ? (
                <img
                  itemProp="image"
                  src={founderImgSrc}
                  alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Executive Portrait)"
                  title="Krishndas Chauhan — Founder & Lead Architect, Anivex Solution"
                  className="ml-[-2px] mr-[-2px] mt-[0px] mb-[-3px] pl-[0px] w-[91.8667px] h-[101.8667px] object-cover object-top"
                  loading="lazy"
                  decoding="async"
                  width="900"
                  height="1599"
                  onError={() => {
                    if (founderImgSrc !== DEFAULT_FOUNDER_IMG) {
                      setFounderImgSrc(DEFAULT_FOUNDER_IMG);
                    } else {
                      setFounderImageError(true);
                    }
                  }}
                />
              ) : (
                <span className="font-heading font-semibold text-white text-lg sm:text-xl">KC</span>
              )}
            </div>

            <div>
              <p itemProp="jobTitle" className="text-[12px] font-semibold text-[#6E6E73] mb-1">
                {founderRole}
              </p>
              <h3 itemProp="name" className="font-heading font-semibold text-[22px] sm:text-[26px] tracking-[-0.025em] text-[#1D1D1F]">
                {founderName}
              </h3>
              <p itemProp="description" className="text-[14px] text-[#6E6E73] leading-[1.55] max-w-xl mt-1.5">
                {founderDesc}
              </p>
            </div>
          </div>

          <a
            href="/aboutfounder"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateFounder) {
                onNavigateFounder();
              } else {
                window.history.pushState({}, '', '/aboutfounder');
                window.dispatchEvent(new PopStateEvent('popstate'));
              }
            }}
            className="inline-flex items-center gap-1 px-6 py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0"
            aria-label={`Learn more about ${founderName}, Founder of Anivex Solution`}
          >
            <span>About founder</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </a>
        </div>
      </div>
    </section>
  );
};
