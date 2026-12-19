import React from 'react';
import {
  Globe,
  Cpu,
  Database,
  ShieldCheck,
  Code2,
  Layers,
  CheckCircle2,
  Lock,
  FileText,
  BarChart3,
  QrCode,
  MapPin,
  Building2,
  User,
  LayoutTemplate,
  Image as ImageIcon,
} from 'lucide-react';

// Hero: Sleek macOS-style software studio display frame
export const HeroTechVisual: React.FC = () => {
  return (
    <div className="relative rounded-[28px] bg-[#161617] text-white p-2 sm:p-3 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.28)] border border-black/10 text-left overflow-hidden">
      {/* Window Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-[11px] font-medium text-[#A1A1A6] tracking-tight truncate px-4">
          anivexsolution.in — Architecture Workspace
        </span>
        <span className="text-[11px] text-[#6E6E73] hidden sm:inline">ap-south-1</span>
      </div>

      {/* Main Canvas */}
      <div className="p-4 sm:p-7 bg-[#000000] rounded-[20px] mt-2 space-y-5">
        {/* Top Row: Clean 3-node architecture */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#161617] border border-white/[0.06]">
            <Globe className="w-5 h-5 text-[#2997FF] mb-3 stroke-[1.6]" />
            <p className="text-[14px] font-semibold text-[#F5F5F7] tracking-[-0.015em]">
              Web &amp; Mobile
            </p>
            <p className="text-[12px] text-[#A1A1A6] mt-1 leading-relaxed">
              React, Next.js, TypeScript, and native Android apps built for speed.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#161617] border border-white/[0.06]">
            <Cpu className="w-5 h-5 text-[#F5F5F7] mb-3 stroke-[1.6]" />
            <p className="text-[14px] font-semibold text-[#F5F5F7] tracking-[-0.015em]">
              Core API Engine
            </p>
            <p className="text-[12px] text-[#A1A1A6] mt-1 leading-relaxed">
              Scalable Node.js services, GST billing logic, and role-based security.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#161617] border border-white/[0.06]">
            <Database className="w-5 h-5 text-[#30D158] mb-3 stroke-[1.6]" />
            <p className="text-[14px] font-semibold text-[#F5F5F7] tracking-[-0.015em]">
              Cloud Data Layer
            </p>
            <p className="text-[12px] text-[#A1A1A6] mt-1 leading-relaxed">
              PostgreSQL and Firestore with automated backups and full IP handover.
            </p>
          </div>
        </div>

        {/* Bottom Split: Code snippet + Delivery spec */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
          <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-[#161617] border border-white/[0.06]">
            <div className="flex items-center justify-between text-[11px] text-[#A1A1A6] pb-3 mb-3 border-b border-white/[0.06]">
              <span className="flex items-center gap-2 font-medium">
                <Code2 className="w-3.5 h-3.5 text-[#2997FF]" />
                <span>project.config.ts</span>
              </span>
              <span className="text-[#30D158]">Verified Build</span>
            </div>
            <pre className="text-[12px] sm:text-[13px] leading-[1.7] font-mono text-[#F5F5F7]/90 overflow-x-auto">
              <code>
                <span className="text-[#2997FF]">export const</span> engagement = &#123;{'\n'}
                {'  '}studio: <span className="text-[#30D158]">&apos;Anivex Solution&apos;</span>,{'\n'}
                {'  '}stack: <span className="text-[#30D158]">&apos;Custom Full-Stack&apos;</span>,{'\n'}
                {'  '}invoicing: <span className="text-[#30D158]">&apos;Official GST (₹)&apos;</span>,{'\n'}
                {'  '}ownership: <span className="text-[#30D158]">&apos;100% Client IP&apos;</span>,{'\n'}
                &#125;;
              </code>
            </pre>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#161617] border border-white/[0.06] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#30D158] stroke-[1.6]" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#F5F5F7]">Enterprise Security</p>
                <p className="text-[12px] text-[#A1A1A6] mt-0.5">TLS encryption &amp; automated backups</p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#161617] border border-white/[0.06] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-[#2997FF] stroke-[1.6]" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#F5F5F7]">Direct Engineering</p>
                <p className="text-[12px] text-[#A1A1A6] mt-0.5">Clean code, zero template bloat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// PolicyHub: Minimalist obsidian governance UI preview
export const PolicyHubVisual: React.FC = () => {
  return (
    <div className="w-full h-full p-5 bg-[#0A0A0C] text-white flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#2997FF] stroke-[1.75]" />
          <span className="font-semibold text-[13px] tracking-tight text-[#F5F5F7]">PolicyHub</span>
        </div>
        <span className="text-[11px] text-[#A1A1A6]">Governance</span>
      </div>

      <div className="space-y-3 my-auto py-3">
        <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[12px] font-medium text-[#F5F5F7]">NDAs &amp; Contracts</span>
            <span className="text-[11px] text-[#30D158]">Active</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1">
            <div className="bg-[#2997FF] h-1 rounded-full w-4/5" />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[12px] font-medium text-[#F5F5F7]">GST Compliance Archive</span>
            <span className="text-[11px] text-[#30D158]">Verified</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1">
            <div className="bg-[#30D158] h-1 rounded-full w-full" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#A1A1A6] pt-2 border-t border-white/[0.08]">
        <span>Role-Based Access</span>
        <span>Semantic Search</span>
      </div>
    </div>
  );
};

// VyaparDesk ERP: Clean dark billing UI preview
export const VyaparDeskVisual: React.FC = () => {
  return (
    <div className="w-full h-full p-5 bg-[#0A0A0C] text-white flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#30D158] stroke-[1.75]" />
          <span className="font-semibold text-[13px] tracking-tight text-[#F5F5F7]">VyaparDesk ERP</span>
        </div>
        <span className="text-[11px] text-[#A1A1A6]">INR Billing</span>
      </div>

      <div className="space-y-3 my-auto py-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
            <p className="text-[10px] text-[#A1A1A6] uppercase tracking-wider">Invoices</p>
            <p className="font-semibold text-[15px] text-[#F5F5F7] tabular-nums mt-1">₹1,48,500</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
            <p className="text-[10px] text-[#A1A1A6] uppercase tracking-wider">Branches</p>
            <p className="font-semibold text-[15px] text-[#30D158] tabular-nums mt-1">4 Active</p>
          </div>
        </div>

        <div className="px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.06] text-[12px] flex items-center justify-between">
          <span className="text-[#A1A1A6]">GST Tax Split</span>
          <span className="text-[#F5F5F7] font-medium tabular-nums">18% CGST / SGST</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#A1A1A6] pt-2 border-t border-white/[0.08]">
        <span>Barcode Inventory</span>
        <span>WhatsApp PDF</span>
      </div>
    </div>
  );
};

// About Studio: Refined Apple architectural studio card
export const AboutStudioVisual: React.FC = () => {
  return (
    <div className="w-full rounded-[28px] bg-[#161617] p-6 sm:p-8 text-white flex flex-col justify-between min-h-[340px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)]">
      <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden p-0.5 shrink-0">
            <img src="/assets/aistudio/Anivex_A_Orbit_Logo_1d45a8ea.png" alt="Anivex Solution" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div>
            <p className="font-heading font-semibold text-[15px] text-[#F5F5F7] tracking-[-0.015em]">
              Anivex Solution
            </p>
            <p className="text-[12px] text-[#A1A1A6]">Software Engineering Studio · India</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 my-6">
        <div className="p-4 rounded-2xl bg-white/[0.05]">
          <Code2 className="w-5 h-5 text-[#2997FF] mb-2.5 stroke-[1.6]" />
          <p className="font-semibold text-[14px] text-[#F5F5F7]">Custom Code</p>
          <p className="text-[12px] text-[#A1A1A6] mt-0.5">Built from first principles</p>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.05]">
          <Layers className="w-5 h-5 text-[#F5F5F7] mb-2.5 stroke-[1.6]" />
          <p className="font-semibold text-[14px] text-[#F5F5F7]">Modern Stack</p>
          <p className="text-[12px] text-[#A1A1A6] mt-0.5">React, Node &amp; Cloud</p>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.05]">
          <ShieldCheck className="w-5 h-5 text-[#30D158] mb-2.5 stroke-[1.6]" />
          <p className="font-semibold text-[14px] text-[#F5F5F7]">100% IP Rights</p>
          <p className="text-[12px] text-[#A1A1A6] mt-0.5">Complete code handover</p>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.05]">
          <CheckCircle2 className="w-5 h-5 text-[#2997FF] mb-2.5 stroke-[1.6]" />
          <p className="font-semibold text-[14px] text-[#F5F5F7]">GST Invoicing</p>
          <p className="text-[12px] text-[#A1A1A6] mt-0.5">Official Indian entity</p>
        </div>
      </div>

      <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#A1A1A6]">
        <span>Founded by Krishndas Chauhan</span>
        <span className="text-[#F5F5F7]">Lucknow, India</span>
      </div>
    </div>
  );
};

// OpsGrid: Minimalist operations overview preview
export const OpsGridVisual: React.FC = () => {
  return (
    <div className="w-full h-full p-5 bg-[#0A0A0C] text-white flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#F5F5F7] stroke-[1.75]" />
          <span className="font-semibold text-[13px] tracking-tight text-[#F5F5F7]">Anivex OpsGrid</span>
        </div>
        <span className="text-[11px] text-[#A1A1A6]">Operations</span>
      </div>

      <div className="space-y-3 my-auto py-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
            <p className="text-[10px] text-[#A1A1A6] uppercase tracking-wider">Availability</p>
            <p className="font-semibold text-[15px] text-[#30D158] tabular-nums mt-1">99.98%</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">
            <p className="text-[10px] text-[#A1A1A6] uppercase tracking-wider">Workspaces</p>
            <p className="font-semibold text-[15px] text-[#F5F5F7] tabular-nums mt-1">Unified</p>
          </div>
        </div>

        <div className="px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.06] text-[12px] flex items-center justify-between">
          <span className="text-[#A1A1A6]">Team Permissions</span>
          <span className="text-[#F5F5F7] font-medium">Role-Based</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#A1A1A6] pt-2 border-t border-white/[0.08]">
        <span>Modular Widgets</span>
        <span>Workflow Connectors</span>
      </div>
    </div>
  );
};

// Anivex Attendance: Minimalist obsidian QR & GPS school attendance UI preview
export const AnivexAttendanceVisual: React.FC = () => {
  return (
    <div className="w-full h-full p-5 sm:p-6 bg-[#0A0A0C] text-white flex flex-col justify-between">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <QrCode className="w-4 h-4 text-[#2997FF] stroke-[1.75]" />
          <span className="font-semibold text-[13px] tracking-tight text-[#F5F5F7]">
            Anivex Attendance
          </span>
        </div>
        <span className="flex items-center gap-1 text-[11px] text-[#30D158] font-medium">
          <MapPin className="w-3 h-3 stroke-[2]" />
          <span>GPS Verified</span>
        </span>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-3 my-auto py-3 items-stretch">
        {/* QR Scan Frame */}
        <div className="col-span-5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center mb-2.5">
            <QrCode className="w-10 h-10 sm:w-12 sm:h-12 text-[#F5F5F7] stroke-[1.5]" />
          </div>
          <span className="text-[11px] font-medium text-[#F5F5F7]">Teacher Scan</span>
          <span className="text-[10px] text-[#A1A1A6] mt-0.5">Campus Geofence</span>
        </div>

        {/* Multi-School & Payroll Modules */}
        <div className="col-span-7 flex flex-col justify-between gap-2.5">
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <Building2 className="w-4 h-4 text-[#2997FF] shrink-0 stroke-[1.6]" />
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#F5F5F7] truncate">Multi-School Admin</p>
                <p className="text-[10px] text-[#A1A1A6] truncate">Registration &amp; approvals</p>
              </div>
            </div>
            <CheckCircle2 className="w-3.5 h-3.5 text-[#30D158] shrink-0" />
          </div>

          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-4 h-4 text-[#F5F5F7] shrink-0 stroke-[1.6]" />
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#F5F5F7] truncate">Attendance Reports</p>
                <p className="text-[10px] text-[#A1A1A6] truncate">Live tracking &amp; logs</p>
              </div>
            </div>
            <span className="text-[10px] text-[#2997FF] font-medium shrink-0">Active</span>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-[#30D158] shrink-0 stroke-[1.6]" />
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#F5F5F7] truncate">Digital Salary Slips</p>
                <p className="text-[10px] text-[#A1A1A6] truncate">Automated calculation</p>
              </div>
            </div>
            <span className="text-[10px] text-[#30D158] font-medium shrink-0">Ready</span>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="flex items-center justify-between text-[11px] text-[#A1A1A6] pt-2 border-t border-white/[0.08]">
        <span>QR &amp; GPS Verification</span>
        <span>Payroll Automation</span>
      </div>
    </div>
  );
};

// The ID Maker: Minimalist obsidian ID card designer canvas preview
export const TheIdMakerVisual: React.FC = () => {
  return (
    <div className="w-full h-full p-5 sm:p-6 bg-[#0A0A0C] text-white flex flex-col justify-between">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-[#2997FF] stroke-[1.75]" />
          <span className="font-semibold text-[13px] tracking-tight text-[#F5F5F7]">
            The ID Maker
          </span>
        </div>
        <span className="text-[11px] text-[#A1A1A6]">Card Studio</span>
      </div>

      {/* Main Designer Canvas */}
      <div className="grid grid-cols-12 gap-3 my-auto py-3 items-stretch">
        {/* Live ID Card Preview */}
        <div className="col-span-7 p-3.5 rounded-2xl bg-[#161617] border border-white/[0.1] flex flex-col justify-between shadow-inner">
          <div className="flex items-center justify-between mb-2">
            <div className="h-1.5 w-12 rounded-full bg-[#2997FF]" />
            <span className="text-[9px] uppercase tracking-wider text-[#A1A1A6]">ID Card</span>
          </div>

          <div className="flex items-center gap-3 my-1">
            <div className="w-11 h-14 rounded-lg bg-white/[0.07] border border-white/[0.12] flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-[#A1A1A6] stroke-[1.5]" />
            </div>
            <div className="flex-1 space-y-2 min-w-0">
              <div className="h-2 w-4/5 rounded-full bg-[#F5F5F7]/80" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/30" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.08]">
            <span className="text-[9px] text-[#A1A1A6]">Student &amp; Staff</span>
            <span className="text-[9px] text-[#30D158] font-medium">Print Ready</span>
          </div>
        </div>

        {/* Editor Controls Mock */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center gap-2">
            <LayoutTemplate className="w-3.5 h-3.5 text-[#2997FF] shrink-0 stroke-[1.7]" />
            <span className="text-[11px] text-[#F5F5F7] truncate">Templates</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center gap-2">
            <ImageIcon className="w-3.5 h-3.5 text-[#30D158] shrink-0 stroke-[1.7]" />
            <span className="text-[11px] text-[#F5F5F7] truncate">Photo Crop</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-[#F5F5F7] shrink-0 stroke-[1.7]" />
            <span className="text-[11px] text-[#F5F5F7] truncate">Text &amp; Layout</span>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="flex items-center justify-between text-[11px] text-[#A1A1A6] pt-2 border-t border-white/[0.08]">
        <span>Custom Templates</span>
        <span>Photo Integration</span>
      </div>
    </div>
  );
};

