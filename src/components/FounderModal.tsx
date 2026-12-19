import React, { useEffect, useState } from 'react';
import { X, ExternalLink, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl } from '../services/websiteSettings';

interface FounderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FounderModal: React.FC<FounderModalProps> = ({ isOpen, onClose }) => {
  const { siteContent, companyInfo, websiteSettings } = useCms();
  const [modalActivePortrait, setModalActivePortrait] = useState<'executive' | 'field'>('executive');
  const DEFAULT_EXEC_PHOTO = '/images/krishndas-chauhan-founder-anivex-solution.jpeg';
  const DEFAULT_FIELD_PHOTO = '/images/krishndas-chauhan-field-portrait-anivex-solution.jpeg';
  const configuredExecPhoto = siteContent.founderImage || DEFAULT_EXEC_PHOTO;
  const configuredFieldPhoto = siteContent.founderSecondaryImage || DEFAULT_FIELD_PHOTO;
  const [founderPhoto, setFounderPhoto] = useState(configuredExecPhoto);
  const [founderFieldPhoto, setFounderFieldPhoto] = useState(configuredFieldPhoto);
  const [execModalImgError, setExecModalImgError] = useState(false);
  const [fieldModalImgError, setFieldModalImgError] = useState(false);

  useEffect(() => {
    setFounderPhoto(configuredExecPhoto);
    setExecModalImgError(false);
  }, [configuredExecPhoto]);

  useEffect(() => {
    setFounderFieldPhoto(configuredFieldPhoto);
    setFieldModalImgError(false);
  }, [configuredFieldPhoto]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const founderName = siteContent.founderName || 'Krishndas Chauhan';
  const founderRole = siteContent.founderRole || 'Founder & Lead Architect';
  const founderOrg = siteContent.founderOrganization || 'Anivex Solution';
  const founderAge = siteContent.founderAge || '21';
  const founderQualifications = siteContent.founderQualifications || 'MCA';

  const phone = websiteSettings?.whatsapp || websiteSettings?.phone || companyInfo?.phone || '+91 9119069399';
  const whatsappUrl = formatWhatsAppUrl(
    phone,
    `Hello Krishndas Sir, I reviewed your profile on Anivex Solution and would like to connect directly regarding an engineering / technology project.`
  );

  const handleDiscussProject = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xl transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="founder-modal-title"
        className="relative bg-white w-full max-w-4xl rounded-[28px] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.35)] overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto"
      >
        {/* Top Bar */}
        <div className="px-6 sm:px-8 py-4 border-b border-black/[0.08] flex items-center justify-between shrink-0">
          <span id="founder-modal-title" className="text-[13px] font-semibold text-[#1D1D1F]">
            About the Founder
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close founder profile"
          >
            <X className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Portrait */}
            <div className="md:col-span-5 space-y-3">
              <div className="relative aspect-[3/4] w-full rounded-[24px] overflow-hidden bg-[#1D1D1F]">
                {modalActivePortrait === 'executive' ? (
                  !execModalImgError ? (
                    <img
                      src={founderPhoto}
                      alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Executive Portrait)"
                      width={900}
                      height={1599}
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                      fetchPriority="high"
                      onError={() => {
                        if (founderPhoto !== DEFAULT_EXEC_PHOTO) {
                          setFounderPhoto(DEFAULT_EXEC_PHOTO);
                        } else {
                          setExecModalImgError(true);
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#1D1D1F] text-white p-6 text-center">
                      <span className="font-heading font-semibold text-3xl mb-2">KC</span>
                      <span className="text-[14px] font-semibold">Krishndas Chauhan</span>
                    </div>
                  )
                ) : (
                  !fieldModalImgError ? (
                    <img
                      src={founderFieldPhoto}
                      alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Field & Leadership Portrait)"
                      width={1086}
                      height={1448}
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                      fetchPriority="high"
                      onError={() => {
                        if (founderFieldPhoto !== DEFAULT_FIELD_PHOTO) {
                          setFounderFieldPhoto(DEFAULT_FIELD_PHOTO);
                        } else {
                          setFieldModalImgError(true);
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#1D1D1F] text-white p-6 text-center">
                      <span className="font-heading font-semibold text-3xl mb-2">KC</span>
                      <span className="text-[14px] font-semibold">Krishndas Chauhan</span>
                    </div>
                  )
                )}
              </div>

              {/* Segmented Toggle */}
              <div className="flex items-center p-1 rounded-full bg-[#F5F5F7]">
                <button
                  type="button"
                  onClick={() => setModalActivePortrait('executive')}
                  className={`flex-1 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                    modalActivePortrait === 'executive'
                      ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Executive
                </button>
                <button
                  type="button"
                  onClick={() => setModalActivePortrait('field')}
                  className={`flex-1 py-1.5 rounded-full text-[12px] font-medium transition-all cursor-pointer ${
                    modalActivePortrait === 'field'
                      ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Field Portrait
                </button>
              </div>
            </div>

            {/* Bio */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">
                  {founderRole} · {founderOrg}
                </p>
                <h2 className="font-heading font-semibold text-[30px] sm:text-[34px] tracking-[-0.03em] text-[#1D1D1F] leading-[1.1]">
                  {founderName}
                </h2>
              </div>

              <div className="space-y-3 text-[15px] text-[#6E6E73] leading-[1.6]">
                <p>
                  <strong className="text-[#1D1D1F] font-semibold">{founderName}</strong> is the Founder and Lead Architect of{' '}
                  <strong className="text-[#1D1D1F] font-semibold">{founderOrg}</strong>.
                </p>
                <p>
                  He holds a <strong className="text-[#1D1D1F] font-semibold">Master of Computer Applications (MCA)</strong> from{' '}
                  <strong className="text-[#1D1D1F] font-semibold">Mangalayatan University</strong> and a{' '}
                  <strong className="text-[#1D1D1F] font-semibold">Bachelor of Computer Applications (BCA)</strong> from{' '}
                  <strong className="text-[#1D1D1F] font-semibold">APCS College of IT &amp; Management</strong>.
                </p>
                <p>
                  His academic grounding supports his work architecting full-stack web platforms, custom ERP systems, and reliable digital products for growing enterprises.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[#F5F5F7]">
                  <p className="text-[11px] font-semibold text-[#6E6E73] mb-1">MCA</p>
                  <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Master of Computer Applications</h4>
                  <p className="text-[12px] text-[#6E6E73] mt-0.5">Mangalayatan University</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F5F5F7]">
                  <p className="text-[11px] font-semibold text-[#6E6E73] mb-1">BCA</p>
                  <h4 className="text-[13px] font-semibold text-[#1D1D1F]">Bachelor of Computer Applications</h4>
                  <p className="text-[12px] text-[#6E6E73] mt-0.5">APCS College of IT &amp; Management</p>
                </div>
              </div>
            </div>
          </div>

          {/* Identity Summary */}
          <div className="pt-6 border-t border-black/[0.08] space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-[13px]">
              <div>
                <span className="text-[11px] text-[#6E6E73] block">Name</span>
                <span className="font-semibold text-[#1D1D1F]">{founderName}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6E6E73] block">Age</span>
                <span className="font-semibold text-[#1D1D1F]">{founderAge} Years</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6E6E73] block">Designation</span>
                <span className="font-semibold text-[#1D1D1F]">{founderRole}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6E6E73] block">Organization</span>
                <span className="font-semibold text-[#1D1D1F]">{founderOrg}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#6E6E73] block">Qualification</span>
                <span className="font-semibold text-[#1D1D1F]">{founderQualifications}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/krishndas-chauhan' },
                { label: 'GitHub', href: 'https://github.com/krishndas-chauhan' },
                { label: 'X (Twitter)', href: 'https://x.com/krishndas_' },
                { label: 'Instagram', href: 'https://www.instagram.com/krishndas_chauhan' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-[12px] font-medium transition-colors"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="w-3 h-3 text-[#6E6E73]" />
                </a>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-black/[0.08]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1 px-5 py-2.5 text-[14px] font-medium text-[#0066CC] hover:underline"
            >
              <span>Chat with founder</span>
              <ChevronRight className="w-4 h-4 stroke-[2]" />
            </a>
            <button
              type="button"
              onClick={handleDiscussProject}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors cursor-pointer"
            >
              Discuss a project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
