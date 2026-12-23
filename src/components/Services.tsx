import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Globe, Smartphone, BarChart3, Sparkles, Layout, Cloud, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ServiceCMS } from '../types/cms';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { services } = useCms();
  const prefersReducedMotion = useReducedMotion();

  const fallbackServices: ServiceCMS[] = [
    {
      id: 'web-development',
      number: '01',
      title: 'Web Development',
      description: 'High-speed, SEO-optimized web applications, client portals, and e-commerce platforms built with React, Next.js, and TypeScript.',
      fullDescription: 'We build high-performance web applications and corporate websites engineered for conversion, speed, and clean code.',
      iconName: 'Globe',
      features: ['React & Next.js Stacks', 'Sub-second Load Times', 'Search Engine Optimization', 'Enterprise Security'],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      displayOrder: 1,
      published: true,
    },
    {
      id: 'mobile-applications',
      number: '02',
      title: 'Mobile Applications',
      description: 'Modern Android and cross-platform mobile apps with fluid native interactions, offline data sync, and biometric security.',
      fullDescription: 'Production-ready Android and cross-platform mobile apps with responsive layouts and instant API syncing.',
      iconName: 'Smartphone',
      features: ['Android Native & Cross-Platform', 'Offline Data Sync', 'Biometric Authentication', 'Play Store Publishing'],
      technologies: ['Android', 'Kotlin', 'React Native', 'Firebase'],
      displayOrder: 2,
      published: true,
    },
    {
      id: 'erp-business',
      number: '03',
      title: 'ERP & Business Software',
      description: 'Custom ERPs, multi-warehouse inventory systems, GST billing software, and unified operational dashboards for growing enterprises.',
      fullDescription: 'Replace chaotic spreadsheets with tailored operational engines connecting inventory, GST billing, and executive reporting.',
      iconName: 'BarChart3',
      features: ['GST-Compliant Invoicing', 'Multi-Warehouse Inventory', 'Role-Based Access Control', 'Automated Daily Ledgers'],
      technologies: ['Node.js', 'PostgreSQL', 'Express', 'React', 'Docker'],
      displayOrder: 3,
      published: true,
    },
    {
      id: 'ai-automation',
      number: '04',
      title: 'AI & Automation',
      description: 'Practical workflow automation, document intelligence, customer triage systems, and internal productivity tooling.',
      fullDescription: 'Practical machine learning and automation integrated cleanly into your existing business software.',
      iconName: 'Sparkles',
      features: ['Document Text Extraction', 'Intelligent Workflow Triage', 'Vector Semantic Search', 'Internal Copilot Tools'],
      technologies: ['Python', 'Gemini API', 'LangChain', 'FastAPI', 'PostgreSQL'],
      displayOrder: 4,
      published: true,
    },
    {
      id: 'ui-ux-design',
      number: '05',
      title: 'UI/UX Design',
      description: 'Clean, intuitive, and accessible digital interfaces crafted with disciplined typographic hierarchy and spatial clarity.',
      fullDescription: 'Human-centric design systems, component libraries, and interactive high-fidelity prototypes.',
      iconName: 'Layout',
      features: ['Accessible Design Systems', 'Interactive Prototyping', 'User Flow Optimization', 'Conversion Funnels'],
      technologies: ['Figma', 'Design Tokens', 'Tailwind CSS', 'WCAG AA Standards'],
      displayOrder: 5,
      published: true,
    },
    {
      id: 'cloud-digital',
      number: '06',
      title: 'Cloud & Digital Solutions',
      description: 'Resilient cloud infrastructure, automated deployment pipelines, database management, and ongoing maintenance retainers.',
      fullDescription: 'Full lifecycle cloud architecture, SSL configurations, backups, and continuous post-launch monitoring.',
      iconName: 'Cloud',
      features: ['Zero-Downtime Deployments', 'Database Backup & Replication', 'API Gateways & Microservices', 'Server Health Monitoring'],
      technologies: ['AWS', 'Google Cloud', 'Docker', 'Linux', 'Vercel'],
      displayOrder: 6,
      published: true,
    },
  ];

  const activeServices = (services && services.length > 0)
    ? services.filter((s) => s.published !== false).sort((a, b) => a.displayOrder - b.displayOrder)
    : fallbackServices;

  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'smartphone':
        return <Smartphone className="w-6 h-6 text-[#1D1D1F] stroke-[1.5]" />;
      case 'barchart3':
      case 'erp':
        return <BarChart3 className="w-6 h-6 text-[#1D1D1F] stroke-[1.5]" />;
      case 'sparkles':
      case 'ai':
        return <Sparkles className="w-6 h-6 text-[#1D1D1F] stroke-[1.5]" />;
      case 'layout':
      case 'design':
        return <Layout className="w-6 h-6 text-[#1D1D1F] stroke-[1.5]" />;
      case 'cloud':
        return <Cloud className="w-6 h-6 text-[#1D1D1F] stroke-[1.5]" />;
      case 'globe':
      default:
        return <Globe className="w-6 h-6 text-[#1D1D1F] stroke-[1.5]" />;
    }
  };

  const isErpService = (service: ServiceCMS): boolean => {
    const id = service.id?.toLowerCase() || '';
    const title = service.title?.toLowerCase() || '';
    return id.includes('erp') || id.includes('billing') || title.includes('erp');
  };

  const getServicePath = (service: ServiceCMS): string => {
    const id = service.id?.toLowerCase() || '';
    const title = service.title?.toLowerCase() || '';
    if (id.includes('web-dev') || id.includes('website') || title === 'web development') return '/web-development';
    if (id.includes('ui-ux') || id.includes('design') || title.includes('ui/ux')) return '/web-design';
    if (id.includes('mobile') || id.includes('android') || title.includes('mobile')) return '/mobile-applications';
    if (id.includes('ai') || id.includes('automation') || title.includes('ai')) return '/ai-automation';
    if (id.includes('cloud') || id.includes('digital') || title.includes('cloud')) return '/cloud-digital';
    if (id.includes('web-app') || title.includes('web application')) return '/web-application-development';
    if (id.includes('custom') || title.includes('custom software')) return '/custom-software';
    return '/software-development';
  };

  const navigateToServicePage = (path: string) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const handleCardClick = (service: ServiceCMS) => {
    if (isErpService(service)) {
      if (onSelectService) {
        onSelectService(service.title);
      } else {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigateToServicePage(getServicePath(service));
  };

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        {/* Clean unboxed Apple section header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px] mb-14 sm:mb-16"
        >
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Capabilities
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Everything you need to build, launch, and scale.
          </h2>
        </motion.div>

        {/* Asymmetric Apple Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {activeServices.map((service, index) => {
            const isFeatured = index === 0 || index === 2;
            const spanClass =
              index === 0
                ? 'lg:col-span-2'
                : index === 3
                ? 'lg:col-span-1'
                : '';

            return (
              <motion.div
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex ${spanClass}`}
              >
                <div
                  onClick={() => handleCardClick(service)}
                  className={`group apple-tile w-full rounded-[28px] p-7 sm:p-9 flex flex-col justify-between cursor-pointer ${
                    isFeatured && index === 0 ? 'min-h-[300px]' : 'min-h-[280px]'
                  }`}
                >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="anivex-service-icon w-11 h-11 rounded-2xl bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[12px] font-medium text-[#6E6E73] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading font-semibold text-[22px] sm:text-[26px] tracking-[-0.025em] text-[#1D1D1F] mb-2.5 leading-[1.15]">
                    {service.title}
                  </h3>

                  <p className="text-[14px] sm:text-[15px] text-[#6E6E73] leading-[1.55] max-w-[520px]">
                    {service.description}
                  </p>

                  {service.features && service.features.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#1D1D1F]/70 font-medium">
                      {service.features.slice(0, index === 0 ? 4 : 3).map((feat, idx) => (
                        <span key={idx}>{feat}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-4 border-t border-black/[0.06] flex items-center justify-between">
                  {isErpService(service) ? (
                    <span className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#0066CC] group-hover:underline">
                      <span>Request consultation</span>
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </span>
                  ) : (
                    <>
                      <a
                        href={getServicePath(service)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          navigateToServicePage(getServicePath(service));
                        }}
                        className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#0066CC] hover:underline cursor-pointer"
                      >
                        <span>Learn more</span>
                        <ChevronRight className="w-4 h-4 stroke-[2]" />
                      </a>
                      <span className="text-[13px] font-medium text-[#1D1D1F]/60 group-hover:text-[#1D1D1F] transition-colors">
                        Explore page
                      </span>
                    </>
                  )}
                </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
