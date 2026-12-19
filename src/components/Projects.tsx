import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Check, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ProjectCMS } from '../types/cms';
import { PolicyHubVisual, VyaparDeskVisual, OpsGridVisual } from './TechVisualMockups';

export const Projects: React.FC = () => {
  const { projects } = useCms();
  const [selectedProject, setSelectedProject] = useState<ProjectCMS | null>(null);

  const fallbackProjects: ProjectCMS[] = [
    {
      id: 'policyhub-project',
      name: 'PolicyHub Governance Engine',
      client: 'Enterprise Corporate Client',
      category: 'SaaS Platform',
      projectType: 'SaaS Product',
      shortDescription: 'Enterprise document governance platform uniting granular permissions, version control, and instant semantic search.',
      fullDescription: 'Engineered to eliminate corporate document clutter and regulatory compliance friction. We designed an automated document lifecycle pipeline, audit trail system, and vector-grounded search that indexes thousands of enterprise contracts in sub-seconds.',
      techStack: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Vector DB'],
      features: ['Granular Authorization', 'Semantic Document Search', 'Automated Versioning', 'Audit Trail Compliance'],
      featured: true,
      imageBg: 'from-slate-900 to-[#0B1F3A]',
      projectUrl: '#contact',
      stats: 'Enterprise Ready',
      status: 'Featured',
      clientType: 'Anivex Flagship Product',
      timeline: '2025 – Active',
      completionDate: 'June 2025',
      overview: 'Engineered from the ground up to solve corporate document clutter, PolicyHub integrates fine-grained permission control, automated document lifecycle management, and instant semantic search.',
      displayOrder: 1,
      published: true,
    },
    {
      id: 'nexus-erp',
      name: 'Anivex VyaparDesk ERP',
      client: 'Apex Retail & Logistics India',
      category: 'Custom ERP',
      projectType: 'ERP / Business Software',
      shortDescription: 'Unified operational dashboard designed for multi-branch inventory tracking, workforce allocation, and automated GST invoices.',
      fullDescription: 'Replaced manual spreadsheets and fragmented paper billings with a real-time web portal that processes stock updates across 5 regional warehouses, generates compliant GST tax invoices, and reconciles daily financial accounts.',
      techStack: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'Tailwind CSS'],
      features: ['Multi-Branch Inventory Sync', 'GST Tax Invoicing', 'Role-Based Permissions', 'Automated Ledgers'],
      featured: true,
      imageBg: 'from-slate-900 to-[#0B1F3A]',
      projectUrl: '#contact',
      stats: '5 Branches Deployed',
      status: 'Completed',
      clientType: 'Commercial Enterprise System',
      timeline: '4 Months Development',
      completionDate: 'April 2025',
      overview: 'Replaced 5 legacy spreadsheets with a real-time web portal that processes stock updates and generates automated compliance reports.',
      displayOrder: 2,
      published: true,
    },
    {
      id: 'aura-health-app',
      name: 'Aura Mobile Companion',
      client: 'HealthCare Plus India',
      category: 'Mobile App',
      projectType: 'Mobile App',
      shortDescription: 'Cross-platform mobile application featuring offline biometric sync, health metric visualizers, and instant appointment booking.',
      fullDescription: 'Built with offline-first synchronization to ensure patient medical summaries and lab reports remain accessible even in low-connectivity rural clinic settings. Includes biometric login and instant WhatsApp notification integration.',
      techStack: ['Android', 'Kotlin', 'Firebase', 'REST APIs'],
      features: ['Biometric Authentication', 'Offline-First Sync', 'Vitals Visualizer', 'Push Appointment Reminders'],
      featured: false,
      imageBg: 'from-slate-900 to-[#0B1F3A]',
      projectUrl: '#contact',
      stats: 'Android & iOS App',
      status: 'Active',
      clientType: 'Healthcare Provider',
      timeline: '3 Months Development',
      completionDate: 'February 2025',
      overview: 'Built with offline-first synchronization to ensure patient medical summaries remain available even in low-connectivity environments.',
      displayOrder: 3,
      published: true,
    },
  ];

  const showcaseProjects: ProjectCMS[] = [
    {
      id: 'upadhyay-brothers-solar',
      name: 'Upadhyay Brothers Solar Works',
      client: 'Upadhyay Brothers Solar Works, Jaunpur',
      category: 'Business Website & Lead Platform',
      projectType: 'Website',
      shortDescription: 'Solar panel installation and rooftop power plant website with requirement selector, quote requests, calculator, and WhatsApp consultation.',
      fullDescription: 'Built for Upadhyay Brothers Solar Works in Jaunpur, UP, showcasing residential rooftop solar, commercial installations, and agricultural solar water pumps with PM Surya Ghar subsidy details, solar calculator, gallery, and instant WhatsApp consultation.',
      techStack: [],
      features: ['Residential & Commercial Flows', 'Solar Water Pump Section', 'Quote & Calculator', 'WhatsApp Consultation'],
      featured: true,
      imageBg: 'from-slate-900 to-[#0B1F3A]',
      imageUrl: '/assets/aistudio/upadhyay_brother__381dc7b3.png',
      image: '/assets/aistudio/upadhyay_brother__381dc7b3.png',
      stats: 'Live Website',
      status: 'Featured',
      clientType: 'Solar Energy Business',
      timeline: 'Delivered',
      completionDate: '2026',
      overview: 'Customer-facing website for solar panel installation and rooftop power plants in Jaunpur, UP.',
      displayOrder: 1,
      published: true,
    },
    {
      id: 'solar-erp-project',
      name: 'Solar ERP — Upadhyay Brothers',
      client: 'Upadhyay Brothers Solar Works',
      category: 'Custom Solar ERP',
      projectType: 'ERP / Business Software',
      shortDescription: 'Unified solar ERP dashboard tracking revenue, pending payments, expenses, active solar projects, GST ledgers, quotations, and invoices.',
      fullDescription: 'Custom operational ERP system for solar installations combining invoice and quotation management, payment collection status, cash and bank ledger balances, project pipeline charts, and low stock alerts.',
      techStack: [],
      features: ['Invoices & Quotations', 'Revenue & Expense Tracking', 'Active Solar Projects', 'Cash, Bank & GST Ledger'],
      featured: true,
      imageBg: 'from-slate-900 to-[#0B1F3A]',
      imageUrl: '/assets/aistudio/Solar_erp__7389175f.png',
      image: '/assets/aistudio/Solar_erp__7389175f.png',
      stats: 'Production ERP',
      status: 'Completed',
      clientType: 'Solar Energy Business',
      timeline: 'Delivered',
      completionDate: '2026',
      overview: 'Real-time solar operations, billing, GST accounting, and installation pipeline dashboard.',
      displayOrder: 2,
      published: true,
    },
    {
      id: 'csc-manager-project',
      name: 'CSC Manager — Digital Seva',
      client: 'Digital Seva & CSC Centers',
      category: 'Center Management Software',
      projectType: 'Business Software',
      shortDescription: 'Digital Seva management workspace for customers, certificates, PAN cards, scholarships, receipts, pending work, dues, and accounts.',
      fullDescription: 'Streamlines day-to-day CSC center operations with customer records, Income/Caste/Residence certificate workflows, receipt printing, payment dues tracking, daily earnings, monthly investments, and backup & sync.',
      techStack: [],
      features: ['Services & Receipts', 'Certificates, PAN & Scholarships', 'Pending Work & Dues', 'Daily Revenue & Sync'],
      featured: true,
      imageBg: 'from-slate-900 to-[#0B1F3A]',
      imageUrl: '/assets/aistudio/CSC_Manager__db817305.png',
      image: '/assets/aistudio/CSC_Manager__db817305.png',
      stats: 'Production App',
      status: 'Active',
      clientType: 'Digital Seva / CSC Centers',
      timeline: 'Delivered',
      completionDate: '2026',
      overview: 'All-in-one customer, receipt, application tracking, and accounting workspace for CSC centers.',
      displayOrder: 3,
      published: true,
    },
  ];

  const baseProjects = (projects && projects.length > 0)
    ? projects.filter((p) => p.published !== false).sort((a, b) => a.displayOrder - b.displayOrder)
    : fallbackProjects;

  const existingKeys = new Set(
    baseProjects.flatMap((p) => [
      (p.id || '').toLowerCase().trim(),
      (p.name || '').toLowerCase().trim(),
    ])
  );
  const missingShowcase = showcaseProjects.filter(
    (item) =>
      !existingKeys.has(item.id.toLowerCase()) &&
      !existingKeys.has(item.name.toLowerCase())
  );
  const activeProjects = [...missingShowcase, ...baseProjects];

  const getProjectPreview = (project: ProjectCMS): string | null => {
    const key = `${project.id} ${project.name}`.toLowerCase();
    if (project.id === 'upadhyay-brothers-solar' || key.includes('upadhyay')) {
      return project.image || project.imageUrl || '/assets/aistudio/upadhyay_brother__381dc7b3.png';
    }
    if (project.id === 'solar-erp-project' || key.includes('solar erp')) {
      return project.image || project.imageUrl || '/assets/aistudio/Solar_erp__7389175f.png';
    }
    if (project.id === 'csc-manager-project' || key.includes('csc manager')) {
      return project.image || project.imageUrl || '/assets/aistudio/CSC_Manager__db817305.png';
    }
    if (project.image && project.image.trim()) return project.image.trim();
    if (project.imageUrl && project.imageUrl.trim()) return project.imageUrl.trim();
    return null;
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-white"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Clean editorial header */}
        <div className="max-w-[700px] mb-14 sm:mb-16">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Selected Work
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] mb-3">
            Case studies built to last.
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] leading-[1.5]">
            Software, web applications, and ERP systems shipped for businesses across India.
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeProjects.map((project) => {
            const previewSrc = getProjectPreview(project);
            return (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group apple-tile rounded-[28px] overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#0A0A0C] overflow-hidden">
                  {previewSrc ? (
                    <img
                      src={previewSrc}
                      alt={`${project.name} – ${project.category || 'Digital Engineering Project by Anivex Solution'}`}
                      width={1280}
                      height={800}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : project.id === 'policyhub-project' ? (
                    <PolicyHubVisual />
                  ) : project.id === 'nexus-erp' ? (
                    <VyaparDeskVisual />
                  ) : project.id === 'aura-health-app' ? (
                    <OpsGridVisual />
                  ) : (
                    <OpsGridVisual />
                  )}
                </div>

                <div className="p-7">
                  <div className="flex items-center gap-2 text-[12px] text-[#6E6E73] mb-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.completionDate || '2025'}</span>
                  </div>

                  <h3 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F] mb-2.5">
                    {project.name}
                  </h3>

                  <p className="text-[14px] text-[#6E6E73] leading-[1.55] mb-5">
                    {project.shortDescription || project.fullDescription || project.overview}
                  </p>

                  {project.techStack && project.techStack.length > 0 && (
                    <p className="text-[12px] text-[#1D1D1F]/65 font-medium">
                      {project.techStack.slice(0, 4).join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-7 pb-7 pt-1">
                <span className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#0066CC] group-hover:underline">
                  <span>View case study</span>
                  <ChevronRight className="w-4 h-4 stroke-[2]" />
                </span>
              </div>
            </div>
            );
          })}
        </div>

        {/* Apple-style frosted Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-2xl p-7 sm:p-10 rounded-[28px] bg-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.3)] max-h-[90vh] overflow-y-auto"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2]" />
                </button>

                <div className="pr-10 mb-6">
                  <p className="text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                    {selectedProject.category} · {selectedProject.completionDate || '2025'}
                  </p>
                  <h3 className="font-heading font-semibold text-[26px] sm:text-[32px] tracking-[-0.03em] text-[#1D1D1F] leading-[1.12]">
                    {selectedProject.name}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73] mt-2">
                    Client: {selectedProject.client || selectedProject.clientType || 'Enterprise Client'}
                  </p>
                </div>

                {getProjectPreview(selectedProject) && (
                  <div className="mb-6 rounded-2xl overflow-hidden border border-black/[0.08] bg-[#F5F5F7]">
                    <img
                      src={getProjectPreview(selectedProject)!}
                      alt={selectedProject.name}
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                )}

                <div className="p-5 rounded-2xl bg-[#F5F5F7] mb-6">
                  <h4 className="text-[12px] font-semibold text-[#6E6E73] mb-2">
                    Executive Summary
                  </h4>
                  <p className="text-[14px] text-[#1D1D1F]/85 leading-[1.6]">
                    {selectedProject.fullDescription || selectedProject.overview || selectedProject.shortDescription}
                  </p>
                </div>

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-[12px] font-semibold text-[#6E6E73] mb-3">
                      Key Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-[13px] text-[#1D1D1F]">
                          <Check className="w-4 h-4 text-[#0071E3] shrink-0 stroke-[2]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.techStack && selectedProject.techStack.length > 0 && (
                  <div className="mb-8">
                    <h4 className="text-[12px] font-semibold text-[#6E6E73] mb-2">
                      Technology Stack
                    </h4>
                    <p className="text-[13px] text-[#1D1D1F]/80 font-medium">
                      {selectedProject.techStack.join(' · ')}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-5 border-t border-black/[0.08]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-full text-[13px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => {
                      setSelectedProject(null);
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium transition-colors"
                  >
                    Build something similar
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
