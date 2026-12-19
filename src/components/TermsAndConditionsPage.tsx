import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './Footer';
import { useCms } from '../context/CmsContext';

interface TermsAndConditionsPageProps {
  onBackToHome: () => void;
}

export const TermsAndConditionsPage: React.FC<TermsAndConditionsPageProps> = ({ onBackToHome }) => {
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
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">Legal · Terms</p>
          <h1 className="font-heading font-semibold text-[36px] sm:text-[48px] tracking-[-0.03em] text-[#1D1D1F] mb-3 leading-[1.08]">
            Terms &amp; Conditions
          </h1>
          <p className="text-[14px] text-[#6E6E73]">
            Last Updated: August 2026 · Governing software engineering agreements, quotations, intellectual property, and client engagements.
          </p>
        </div>

        <article className="space-y-10 text-[15px] text-[#1D1D1F]/85 leading-[1.7]">
          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">1. Agreement &amp; Acceptance</h2>
            <p>
              These Terms &amp; Conditions (&quot;Terms&quot;) govern all business engagements, custom software contracts, quotations, and services provided by <strong>Anivex Solution</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;) to the client entity or individual (&quot;Client&quot;, &quot;you&quot;).
            </p>
            <p>
              By signing a Service Agreement, accepting an Anivex Solution quotation, remitting an advance payment, or commissioning development work, you agree to be bound by these Terms in full.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">2. Proposals, Quotations &amp; Scope of Work</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[#6E6E73]">
              <li>All quotations and estimates provided by Anivex Solution are valid for 30 calendar days from the date of issuance unless explicitly stated otherwise in writing.</li>
              <li>A project commences upon receipt of the mutually agreed advance payment and written confirmation of the technical scope specification.</li>
              <li>Any functionality, module, integration, or feature not itemized in the accepted quotation or Statement of Work (SOW) constitutes a Change Order and will be estimated separately.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">3. Invoicing, Payments &amp; Indian GST Compliance</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[#6E6E73]">
              <li>Official tax invoices are issued in Indian National Rupees (INR) or internationally recognized currencies with compliant Indian Goods &amp; Services Tax (18% GST).</li>
              <li>Unless alternate milestone terms are defined in an executed contract, standard billing operates on milestone schedule: 40% initial kickoff advance, 40% on staging beta milestone, and 20% on final production deployment.</li>
              <li>Invoices are payable within 7 business days via IMPS, NEFT, RTGS, UPI, or verified corporate banking channels.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">4. Intellectual Property Rights (100% Client Ownership)</h2>
            <p>We firmly believe in clear, uncompromised intellectual property ownership for our clients:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#6E6E73]">
              <li><strong className="text-[#1D1D1F]">Custom Software Ownership:</strong> Upon 100% full financial settlement of all contractual invoices, 100% ownership of the bespoke source code, database architectures, graphics, and custom algorithms developed specifically for the Client shall transfer exclusively to the Client.</li>
              <li><strong className="text-[#1D1D1F]">Pre-Existing Tools:</strong> Anivex Solution retains the rights to open-source libraries, general-purpose boilerplate utilities, and third-party modules integrated into the solution, granting the Client an irrevocable, royalty-free, perpetual license to use them.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">5. Client Responsibilities &amp; Feedback Windows</h2>
            <p>
              Timely delivery relies on collaborative communication. The Client agrees to provide necessary access credentials, brand assets, APIs, and feedback within reasonable review windows (typically 3 to 5 business days). Extended delays in client feedback may lead to adjusted delivery timelines.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">6. Warranty Period &amp; Post-Launch Support</h2>
            <p>
              Every software delivery by Anivex Solution includes a standard <strong>30 to 60-day post-launch warranty period</strong> starting from the production deployment date. During this period, any technical defect or bug deviating from agreed specifications will be remediated at no extra charge. Ongoing maintenance retainers and SLA support are available following the warranty.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Anivex Solution shall not be liable for indirect, incidental, punitive, or consequential damages resulting from third-party server downtimes, client data loss, or external API outages. In all events, our total aggregate liability is limited to the fees actually paid to Anivex Solution for the specific project engagement under dispute.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-semibold text-[21px] tracking-[-0.02em] text-[#1D1D1F]">8. Governing Law &amp; Dispute Resolution</h2>
            <p>
              These Terms and any project contracts executed with Anivex Solution shall be governed by, construed, and enforced in accordance with the Laws of the Republic of India. In the event of any legal dispute, both parties submit to the exclusive jurisdiction of the competent courts in India.
            </p>
          </section>

          <section className="space-y-3 p-7 rounded-[24px] bg-[#F5F5F7]">
            <h2 className="font-heading font-semibold text-[18px] text-[#1D1D1F]">
              Legal Notice &amp; Contract Administration
            </h2>
            <p className="text-[13px] text-[#6E6E73]">
              For contractual inquiries, master service agreements, or formal legal notices, please contact:
            </p>
            <div className="pt-2 text-[13px] space-y-1 text-[#1D1D1F]">
              <p><strong>Entity:</strong> {websiteSettings?.companyName || 'Anivex Solution'}</p>
              <p><strong>Lead Architect:</strong> Krishndas Chauhan</p>
              <p><strong>Email:</strong> <a href={`mailto:${email}`} className="text-[#0066CC] hover:underline font-medium">{email}</a></p>
              <p><strong>Direct WhatsApp:</strong> {phone}</p>
              <p><strong>Location:</strong> India</p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};
