import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './Footer';
import { useCms } from '../context/CmsContext';

interface PrivacyPolicyPageProps {
  onBackToHome: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBackToHome }) => {
  const { websiteSettings, companyInfo } = useCms();
  const phone = websiteSettings?.phone || companyInfo?.phone || '';
  const email = websiteSettings?.email || companyInfo?.businessEmail || '';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] flex flex-col justify-between selection:bg-[#0071E3]/15 selection:text-[#0071E3]">
      <header className="sticky top-0 z-40 apple-glass border-b border-black/[0.08]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.75]" />
            <span>Home</span>
          </button>

          <a href="/" onClick={(e) => { e.preventDefault(); onBackToHome(); }} className="flex items-center gap-2 cursor-pointer">
            <span className="w-7 h-7 rounded-[4px] flex items-center justify-center overflow-hidden">
              <img src="/assets/aistudio/Anivex_A_Orbit_Logo_1d45a8ea.png" alt="Anivex Solution" width={28} height={28} className="w-full h-full object-contain rounded-[4px]" />
            </span>
            <span className="font-heading font-semibold text-[15px] tracking-[-0.02em] text-[#1D1D1F]">
              Anivex Solution
            </span>
          </a>
        </div>
      </header>

      <main className="max-w-[780px] mx-auto px-4 sm:px-6 py-16 sm:py-24 flex-1 w-full">
        <div className="mb-12 border-b border-black/[0.08] pb-8">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">Legal · Privacy</p>
          <h1 className="font-heading font-semibold text-[36px] sm:text-[48px] tracking-[-0.03em] text-[#1D1D1F] mb-3 leading-[1.08]">
            Privacy Policy
          </h1>
          <p className="text-[14px] text-[#6E6E73]">
            Last Updated: August 2026 · Compliant with Indian Information Technology Act (2000) &amp; Digital Personal Data Protection (DPDP) Act 2023.
          </p>
        </div>

        <article className="space-y-10 text-[15px] text-[#1D1D1F]/85 leading-[1.7]">
          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">1. Introduction &amp; Overview</h2>
            <p>
              Welcome to <strong>Anivex Solution</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We provide bespoke software engineering, enterprise web applications, ERP systems, mobile application development, and technological consulting services to Indian and global businesses.
            </p>
            <p>
              This Privacy Policy explains how we collect, store, handle, and protect your information when you access our website (<strong>https://anivexsolution.in</strong>), submit project inquiries, communicate through WhatsApp/email, or contract our engineering services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">2. Information We Collect</h2>
            <p>We only collect data that is strictly necessary for software consulting, project scoping, and business invoicing:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#6E6E73]">
              <li><strong className="text-[#1D1D1F]">Contact Inquiries:</strong> Full name, professional email address, phone number, company name, and project scope details provided voluntarily through our scoping form.</li>
              <li><strong className="text-[#1D1D1F]">Commercial &amp; Billing Data:</strong> GSTIN (Goods and Services Tax Identification Number), registered corporate address, PAN, and transaction reference numbers when processing official invoices and contracts.</li>
              <li><strong className="text-[#1D1D1F]">Technical Logs &amp; Diagnostics:</strong> Browser type, operating system, and anonymous access logs solely used for server security, performance monitoring, and anti-fraud verification.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">3. How We Use Your Data</h2>
            <p>We process your data strictly for legitimate operational purposes:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#6E6E73]">
              <li>To evaluate your technical requirements and formulate detailed project proposals, quotations, and service agreements.</li>
              <li>To execute contractually agreed software development milestones, source code deployments, and ongoing support retainers.</li>
              <li>To generate legally compliant GST tax invoices and verify banking/UPI remittances.</li>
              <li>To maintain direct project communication via phone, email, and verified WhatsApp business channels.</li>
            </ul>
            <p className="font-medium text-[#1D1D1F]">
              We do NOT sell, rent, monetize, or trade your personal or business data to third-party advertisers or data brokers under any circumstances.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">4. Data Protection &amp; Security Controls</h2>
            <p>
              We implement enterprise security standards to safeguard your project information. All data transmissions are encrypted using Transport Layer Security (TLS/HTTPS). Cloud infrastructure, databases, and source code repositories are fortified with multi-factor authentication and role-based access control.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">5. Intellectual Property &amp; Code Confidentiality</h2>
            <p>
              Any proprietary business logic, proprietary datasets, product architecture specifications, and custom source code shared during our engagements are treated as strictly confidential under bilateral non-disclosure provisions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">6. Your Rights under Indian Law (DPDP Act)</h2>
            <p>Under the Digital Personal Data Protection Act, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#6E6E73]">
              <li>Request an audit copy of the personal information stored in our systems.</li>
              <li>Request correction or rectification of incomplete or inaccurate business information.</li>
              <li>Request the erasure of your contact inquiry details when no ongoing legal contract or tax retention requirement exists.</li>
            </ul>
          </section>

          <section className="space-y-3 p-7 rounded-[24px] bg-[#F5F5F7]">
            <h2 className="font-heading font-semibold text-[18px] text-[#1D1D1F]">
              Grievance Officer &amp; Data Inquiries
            </h2>
            <p className="text-[13px] text-[#6E6E73]">
              For any privacy-related requests, questions regarding data handling, or grievance redressal, please write directly to our compliance desk:
            </p>
            <div className="pt-2 text-[13px] space-y-1 text-[#1D1D1F]">
              <p><strong>Entity:</strong> {websiteSettings?.companyName || 'Anivex Solution'}</p>
              <p><strong>Designation:</strong> Data Grievance Redressal Officer</p>
              <p><strong>Official Email:</strong> <a href={`mailto:${email}`} className="text-[#0066CC] hover:underline font-medium">{email}</a></p>
              <p><strong>Direct WhatsApp / Helpline:</strong> {phone}</p>
              <p><strong>Jurisdiction:</strong> India</p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};
