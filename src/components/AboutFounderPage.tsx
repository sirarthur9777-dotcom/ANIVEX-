import React, { useState } from 'react';
import { 
  GraduationCap, 
  User, 
  Award, 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck, 
  Briefcase, 
  Code2, 
  CheckCircle2 
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { formatWhatsAppUrl } from '../services/websiteSettings';
import { SeoHead, ImageSchemaItem } from './SeoHead';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';

interface AboutFounderPageProps {
  onBackToHome: () => void;
  onNavigateService?: (path: string) => void;
  onNavigateContact?: () => void;
}

export const AboutFounderPage: React.FC<AboutFounderPageProps> = ({
  onBackToHome,
  onNavigateService,
  onNavigateContact,
}) => {
  const { siteContent, companyInfo, websiteSettings } = useCms();
  const [activePortrait, setActivePortrait] = useState<'executive' | 'field'>('executive');
  const DEFAULT_EXEC_PHOTO = "/images/krishndas-chauhan-founder-anivex-solution.jpeg";
  const DEFAULT_FIELD_PHOTO = "/images/krishndas-chauhan-field-portrait-anivex-solution.jpeg";

  const PUBLIC_IMAGES = new Set([
    "/images/krishndas-chauhan-founder-anivex-solution.jpeg",
    "/images/krishndas-chauhan-field-portrait-anivex-solution.jpeg",
    "/images/about_indian_tech_office_1790750532643.jpg",
    "/images/hero_indian_tech_business_1790750492543.jpg",
    "/images/product_policyhub_showcase_1790750505931.jpg",
    "/images/project_vyapardesk_erp_1790750520625.jpg",
  ]);

  const resolvePublicImageSrc = (rawSrc: string | undefined, fallback: string) => {
    if (!rawSrc) return fallback;
    const normalized = rawSrc
      .trim()
      .replace(/^https?:\/\/anivexsolution\.in/i, "")
      .replace(/^\/?public\/images\//i, "/images/");
    return PUBLIC_IMAGES.has(normalized) ? normalized : fallback;
  };

  const configuredExecPhoto = resolvePublicImageSrc(siteContent.founderImage, DEFAULT_EXEC_PHOTO);
  const configuredFieldPhoto = resolvePublicImageSrc(siteContent.founderSecondaryImage, DEFAULT_FIELD_PHOTO);

  const [founderPhoto, setFounderPhoto] = useState(configuredExecPhoto);
  const [founderFieldPhoto, setFounderFieldPhoto] = useState(configuredFieldPhoto);
  const [execImgError, setExecImgError] = useState(false);
  const [fieldImgError, setFieldImgError] = useState(false);

  React.useEffect(() => {
    setFounderPhoto(configuredExecPhoto);
    setExecImgError(false);
  }, [configuredExecPhoto]);

  React.useEffect(() => {
    setFounderFieldPhoto(configuredFieldPhoto);
    setFieldImgError(false);
  }, [configuredFieldPhoto]);

  const founderName = siteContent.founderName || "Krishndas Chauhan";
  const founderRole = siteContent.founderRole || "Founder & Lead Architect";
  const founderOrg = siteContent.founderOrganization || "Anivex Solution";
  const founderAge = siteContent.founderAge || "21";
  const founderQualifications = siteContent.founderQualifications || "MCA";

  const phone = websiteSettings?.whatsapp || websiteSettings?.phone || companyInfo?.phone || '+91 9119069399';
  const whatsappUrl = formatWhatsAppUrl(
    phone,
    `Namaste Krishndas Sir, I am visiting your official profile on Anivex Solution (anivexsolution.in/aboutfounder) and would like to discuss a technology project.`
  );

  const toCanonicalImageUrl = (src: string) => {
    if (!src) return "https://anivexsolution.in/images/krishndas-chauhan-founder-anivex-solution.jpeg";
    if (src.startsWith("http://") || src.startsWith("https://")) return src;
    return `https://anivexsolution.in${src.startsWith("/") ? src : `/${src}`}`;
  };

  const execCanonicalUrl = toCanonicalImageUrl(founderPhoto);
  const fieldCanonicalUrl = toCanonicalImageUrl(founderFieldPhoto);

  const founderImageSchemas: ImageSchemaItem[] = [
    {
      url: execCanonicalUrl,
      contentUrl: execCanonicalUrl,
      name: `${founderName} — ${founderRole} of ${founderOrg} (Executive Portrait)`,
      caption: `Official Executive Studio Portrait of ${founderName}, ${founderRole} of ${founderOrg} (MCA, Mangalayatan University).`,
      description: `Official studio portrait of ${founderName}, Founder and Lead Architect of ${founderOrg}, India.`,
      encodingFormat: "image/jpeg",
      width: 900,
      height: 1599,
      representativeOfPage: true,
      aboutId: "https://anivexsolution.in/#krishndas-chauhan",
    },
    {
      url: fieldCanonicalUrl,
      contentUrl: fieldCanonicalUrl,
      name: `${founderName} — ${founderRole} of ${founderOrg} (Field & Leadership Portrait)`,
      caption: `Official Field & Technical Leadership Portrait of ${founderName}, ${founderRole} of ${founderOrg}.`,
      description: `On-site field and engineering leadership portrait of ${founderName}, Founder and Lead Architect of ${founderOrg}.`,
      encodingFormat: "image/jpeg",
      width: 1086,
      height: 1448,
      representativeOfPage: false,
      aboutId: "https://anivexsolution.in/#krishndas-chauhan",
    },
  ];

  const founderSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://anivexsolution.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About Founder",
            "item": "https://anivexsolution.in/aboutfounder"
          }
        ]
      },
      {
        "@type": "ProfilePage",
        "@id": "https://anivexsolution.in/aboutfounder#profilepage",
        "url": "https://anivexsolution.in/aboutfounder",
        "name": "Who is Krishndas Chauhan? | Founder, Anivex Solution",
        "description": "Official profile of Krishndas Chauhan (MCA), Founder and Lead Architect at Anivex Solution, engineering custom software, web apps, and ERP platforms in India.",
        "inLanguage": "en-IN",
        "isPartOf": {
          "@id": "https://anivexsolution.in/#website"
        },
        "mainEntity": {
          "@id": "https://anivexsolution.in/#krishndas-chauhan"
        },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "@id": execCanonicalUrl,
          "url": execCanonicalUrl,
          "contentUrl": execCanonicalUrl,
          "name": `${founderName} — ${founderRole} of ${founderOrg} (Executive Portrait)`,
          "caption": `Official Executive Studio Portrait of ${founderName}, ${founderRole} of ${founderOrg}.`,
          "encodingFormat": "image/jpeg",
          "representativeOfPage": true,
          "width": 900,
          "height": 1599
        },
        "image": [
          {
            "@type": "ImageObject",
            "@id": execCanonicalUrl,
            "url": execCanonicalUrl,
            "contentUrl": execCanonicalUrl,
            "name": `${founderName} — ${founderRole} of ${founderOrg} (Executive Portrait)`,
            "caption": `Official Executive Studio Portrait of ${founderName}, ${founderRole} of ${founderOrg}.`,
            "encodingFormat": "image/jpeg",
            "representativeOfPage": true,
            "width": 900,
            "height": 1599
          },
          {
            "@type": "ImageObject",
            "@id": fieldCanonicalUrl,
            "url": fieldCanonicalUrl,
            "contentUrl": fieldCanonicalUrl,
            "name": `${founderName} — ${founderRole} of ${founderOrg} (Field Portrait)`,
            "caption": `Official Field & Technical Leadership Portrait of ${founderName}, ${founderRole} of ${founderOrg}.`,
            "encodingFormat": "image/jpeg",
            "width": 1086,
            "height": 1448
          }
        ]
      },
      {
        "@type": "Person",
        "@id": "https://anivexsolution.in/#krishndas-chauhan",
        "name": founderName,
        "alternateName": [
          "Founder of Anivex Solution",
          "Who is Krishndas Chauhan",
          "Krishndas Chauhan Anivex Solution",
          "Krishndas Chauhan Founder",
          "Krishndas Chauhan Lead Architect",
          "Krishndas Chauhan Field Portrait",
          "Krishndas Chauhan Photo",
          "Krishndas Chauhan MCA",
          "Krishndas Chauhan BCA",
          "Krishna Das Chauhan",
          "Er. Krishndas Chauhan",
          "Krishndas Chauhan age"
        ],
        "givenName": "Krishndas",
        "familyName": "Chauhan",
        "gender": "https://schema.org/Male",
        "jobTitle": founderRole,
        "worksFor": {
          "@type": "Organization",
          "@id": "https://anivexsolution.in/#organization",
          "name": founderOrg,
          "url": "https://anivexsolution.in/"
        },
        "url": "https://anivexsolution.in/aboutfounder",
        "mainEntityOfPage": "https://anivexsolution.in/aboutfounder",
        "image": [
          {
            "@type": "ImageObject",
            "@id": execCanonicalUrl,
            "url": execCanonicalUrl,
            "contentUrl": execCanonicalUrl,
            "name": "Krishndas Chauhan — Founder & Lead Architect of Anivex Solution (Executive Portrait)",
            "caption": "Official Executive Studio Portrait of Krishndas Chauhan, Founder and Lead Architect of Anivex Solution",
            "encodingFormat": "image/jpeg",
            "width": 900,
            "height": 1599,
            "representativeOfPage": true
          },
          {
            "@type": "ImageObject",
            "@id": fieldCanonicalUrl,
            "url": fieldCanonicalUrl,
            "contentUrl": fieldCanonicalUrl,
            "name": "Krishndas Chauhan — Founder & Lead Architect of Anivex Solution (Field Portrait)",
            "caption": "Official Field & Technical Leadership Portrait of Krishndas Chauhan, Founder and Lead Architect of Anivex Solution",
            "encodingFormat": "image/jpeg",
            "width": 1086,
            "height": 1448
          }
        ],
        "subjectOf": [
          {
            "@type": "ImageObject",
            "@id": execCanonicalUrl,
            "url": execCanonicalUrl,
            "contentUrl": execCanonicalUrl,
            "name": "Krishndas Chauhan - Official Executive Portrait",
            "caption": "Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Executive Portrait in Studio)",
            "encodingFormat": "image/jpeg",
            "width": 900,
            "height": 1599
          },
          {
            "@type": "ImageObject",
            "@id": fieldCanonicalUrl,
            "url": fieldCanonicalUrl,
            "contentUrl": fieldCanonicalUrl,
            "name": "Krishndas Chauhan - Field & On-Site Leadership Portrait",
            "caption": "Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Field & Project Execution Portrait)",
            "encodingFormat": "image/jpeg",
            "width": 1086,
            "height": 1448
          }
        ],
        "description": `${founderName} (Age: ${founderAge}) is the ${founderRole} of ${founderOrg}. He holds a Master of Computer Applications (MCA) from Mangalayatan University and a Bachelor of Computer Applications (BCA) from APCS College of IT & Management.`,
        "alumniOf": [
          {
            "@type": "CollegeOrUniversity",
            "name": "Mangalayatan University",
            "description": "Master of Computer Applications (MCA)"
          },
          {
            "@type": "CollegeOrUniversity",
            "name": "APCS College of IT & Management",
            "description": "Bachelor of Computer Applications (BCA)"
          }
        ],
        "hasCredential": [
          {
            "@type": "EducationalOccupationalCredential",
            "name": "Master of Computer Applications (MCA)",
            "credentialCategory": "degree"
          },
          {
            "@type": "EducationalOccupationalCredential",
            "name": "Bachelor of Computer Applications (BCA)",
            "credentialCategory": "degree"
          }
        ],
        "sameAs": [
          "https://www.linkedin.com/in/krishndas-chauhan",
          "https://github.com/krishndas-chauhan",
          "https://x.com/krishndas_",
          "https://twitter.com/krishndas_",
          "https://www.instagram.com/krishndas_chauhan",
          "https://www.facebook.com/krishndas.chauhan",
          "https://anivexsolution.in/aboutfounder"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://anivexsolution.in/aboutfounder#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is the founder of Anivex Solution?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Krishndas Chauhan is the Founder and Lead Architect of Anivex Solution. He holds a Master of Computer Applications (MCA) from Mangalayatan University and a Bachelor of Computer Applications (BCA) from APCS College of IT & Management."
            }
          },
          {
            "@type": "Question",
            "name": "Who is Krishndas Chauhan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Krishndas Chauhan is an Indian software engineer and technology architect, serving as Founder and Lead Architect of Anivex Solution. He architects custom web systems, ERP platforms, and cloud applications."
            }
          },
          {
            "@type": "Question",
            "name": "What are the educational qualifications of Krishndas Chauhan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Krishndas Chauhan holds a Master of Computer Applications (MCA) from Mangalayatan University and a Bachelor of Computer Applications (BCA) from APCS College of IT & Management."
            }
          },
          {
            "@type": "Question",
            "name": "What is Krishndas Chauhan's age and organization?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Krishndas Chauhan is 21 years old and is the Founder & Lead Architect of Anivex Solution."
            }
          }
        ]
      }
    ]
  };

  const handleDiscussProject = () => {
    if (onNavigateContact) {
      onNavigateContact();
    } else {
      onBackToHome();
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] flex flex-col selection:bg-[#0071E3]/15 selection:text-[#0071E3] w-full max-w-full overflow-x-hidden">
      {/* Search Engine Optimization & Knowledge Graph Schema */}
      <SeoHead
        title="Who is Krishndas Chauhan? | Founder, Anivex Solution"
        description="Official profile of Krishndas Chauhan (MCA), Founder and Lead Architect at Anivex Solution, engineering custom software, web apps, and ERP platforms in India."
        canonicalPath="/aboutfounder"
        ogType="profile"
        ogImage="/anivex-social-preview-v2.png"
        ogImageAlt="Anivex Solution Official Logo"
        ogImageWidth={1200}
        ogImageHeight={630}
        imageSchemas={founderImageSchemas}
        twitterImage="/anivex-social-preview-v2.png"
        author="Krishndas Chauhan"
        keywords="who is krishndas chauhan, founder of anivex solution, anivex solution, krishndas chauhan founder, anivex solution founder, krishndas chauhan, krishndas chauhan mca, krishndas chauhan bca, krishndas chauhan age, lead architect anivex solution, anivex solution jaunpur, software development founder india"
        schema={founderSchema}
      />

      {/* Main Global Navigation */}
      <Navbar onNavigateService={onNavigateService} />

      {/* Main Profile Article Container with Schema.org Person Microdata */}
      <main
        id="main-content"
        itemScope
        itemType="https://schema.org/Person"
        className="flex-1 pt-24 sm:pt-32 pb-12 sm:pb-20 relative w-full max-w-full overflow-x-clip"
      >
        <meta itemProp="url" content="https://anivexsolution.in/aboutfounder" />
        <meta itemProp="name" content={founderName} />
        <meta itemProp="jobTitle" content={founderRole} />
        <meta itemProp="worksFor" content={founderOrg} />
        <meta itemProp="image" content={execCanonicalUrl} />
        <meta itemProp="image" content={fieldCanonicalUrl} />
        <link itemProp="sameAs" href="https://www.linkedin.com/in/krishndas-chauhan" />
        <link itemProp="sameAs" href="https://github.com/krishndas-chauhan" />
        <link itemProp="sameAs" href="https://x.com/krishndas_" />
        <link itemProp="sameAs" href="https://twitter.com/krishndas_" />
        <link itemProp="sameAs" href="https://www.instagram.com/krishndas_chauhan" />
        <link itemProp="sameAs" href="https://www.facebook.com/krishndas.chauhan" />


        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 relative z-10 space-y-12 sm:space-y-16 w-full max-w-full">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-3 px-2">
            <p className="text-[13px] font-semibold text-[#6E6E73]">
              Official Founder Profile · {founderOrg}
            </p>

            <h1 className="font-heading font-semibold text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] tracking-[-0.035em] text-[#1D1D1F] break-words">
              {founderName}
            </h1>

            <p className="text-[15px] sm:text-[18px] text-[#6E6E73] font-normal flex flex-wrap items-center justify-center gap-2">
              <span className="text-[#1D1D1F] font-medium">{founderRole}</span>
              <span aria-hidden="true">·</span>
              <span>{founderOrg}</span>
              <span aria-hidden="true">·</span>
              <span>{founderQualifications}</span>
            </p>
          </div>

          {/* Two-Column Grid: Visual Gallery (Left) & Core Biography (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full max-w-full">
            
            {/* Left: Official Photo Showcase */}
            <div className="lg:col-span-5 space-y-4 w-full max-w-full min-w-0">
              {/* Main Photo Frame */}
              <div className="relative aspect-[3/4] sm:aspect-[9/16] max-h-[620px] w-full rounded-[28px] overflow-hidden bg-[#1D1D1F] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)] group mx-auto">
                {activePortrait === 'executive' ? (
                  !execImgError ? (
                    <img
                      itemProp="image"
                      src={founderPhoto}
                      alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Executive Portrait)"
                      title="Krishndas Chauhan — Founder & Lead Architect of Anivex Solution (Executive Portrait)"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      width={900}
                      height={1599}
                      onError={() => {
                        if (founderPhoto !== DEFAULT_EXEC_PHOTO) {
                          setFounderPhoto(DEFAULT_EXEC_PHOTO);
                        } else {
                          setExecImgError(true);
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#122A4E] to-[#0B1F3A] text-white p-6 text-center">
                      <div className="w-24 h-24 rounded-2xl bg-[#F97316] text-white font-extrabold text-3xl flex items-center justify-center shadow-xl font-heading mb-3 border-2 border-white/20">
                        KC
                      </div>
                      <span className="font-heading font-extrabold text-lg text-white">Krishndas Chauhan</span>
                      <span className="text-xs text-[#D4A72C] font-semibold mt-0.5">Founder &amp; Lead Architect</span>
                    </div>
                  )
                ) : (
                  !fieldImgError ? (
                    <img
                      itemProp="image"
                      src={founderFieldPhoto}
                      alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (On-Site & Field Leadership Portrait)"
                      title="Krishndas Chauhan — Founder & Lead Architect of Anivex Solution (Field & Leadership Portrait)"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      width={1086}
                      height={1448}
                      onError={() => {
                        if (founderFieldPhoto !== DEFAULT_FIELD_PHOTO) {
                          setFounderFieldPhoto(DEFAULT_FIELD_PHOTO);
                        } else {
                          setFieldImgError(true);
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#122A4E] to-[#0B1F3A] text-white p-6 text-center">
                      <div className="w-24 h-24 rounded-2xl bg-[#15803D] text-white font-extrabold text-3xl flex items-center justify-center shadow-xl font-heading mb-3 border-2 border-white/20">
                        KC
                      </div>
                      <span className="font-heading font-extrabold text-lg text-white">Krishndas Chauhan</span>
                      <span className="text-xs text-[#D4A72C] font-semibold mt-0.5">Field &amp; Technical Leadership</span>
                    </div>
                  )
                )}

                {/* Bottom Overlay Info */}
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B1F3A]/95 via-[#0B1F3A]/60 to-transparent flex flex-col justify-end p-4 sm:p-6 pointer-events-none">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-[#D4A72C]">
                    {activePortrait === 'executive' ? 'Official Executive Portrait' : 'Field & Leadership Portrait'}
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 truncate">
                    Krishndas Chauhan {activePortrait === 'field' ? '• Tech Leadership' : ''}
                  </p>
                  <p className="text-[11px] text-white/80 line-clamp-2 mt-1">
                    {activePortrait === 'executive'
                      ? 'Founder and Lead Architect of Anivex Solution • MCA Graduate & Enterprise Systems Architect'
                      : 'Founder of Anivex Solution • Practical on-site software engineering and digital execution'}
                  </p>
                </div>
              </div>

              {/* Portrait Switcher Tabs (Executive vs Field) */}
              <div className="flex items-center gap-2.5 w-full">
                {/* Button 1: Executive Portrait */}
                <button
                  type="button"
                  onClick={() => setActivePortrait('executive')}
                  className={`flex-1 p-2.5 rounded-2xl transition-all text-left flex items-center gap-2.5 cursor-pointer ${
                    activePortrait === 'executive'
                      ? 'bg-[#1D1D1F] text-white shadow-sm'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                  }`}
                  aria-pressed={activePortrait === 'executive'}
                  aria-label="View Executive Studio Portrait of Krishndas Chauhan"
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#0B1F3A]/20 shrink-0 border border-current/20">
                    <img
                      itemProp="image"
                      src={founderPhoto}
                      alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Executive Portrait preview)"
                      title="Krishndas Chauhan — Executive Portrait"
                      className="w-[37.8667px] h-[42.8667px] ml-[1px] mr-[0px] mb-[0px] mt-[-4px] object-cover object-top"
                      width={900}
                      height={1599}
                      onError={() => {
                        if (founderPhoto !== DEFAULT_EXEC_PHOTO) {
                          setFounderPhoto(DEFAULT_EXEC_PHOTO);
                        }
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold truncate">Executive</span>
                      {activePortrait === 'executive' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] shrink-0" />
                      )}
                    </div>
                    <p className={`text-[10px] truncate ${activePortrait === 'executive' ? 'text-[#D4A72C]' : 'text-[#0B1F3A]/60'}`}>
                      Studio Portrait
                    </p>
                  </div>
                </button>

                {/* Button 2: Field Portrait (targeted by CSS selector 2) */}
                <button
                  type="button"
                  onClick={() => setActivePortrait('field')}
                  className={`flex-1 p-2.5 rounded-2xl transition-all text-left flex items-center gap-2.5 cursor-pointer ${
                    activePortrait === 'field'
                      ? 'bg-[#1D1D1F] text-white shadow-sm'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                  }`}
                  aria-pressed={activePortrait === 'field'}
                  aria-label="View Field & Leadership Portrait of Krishndas Chauhan"
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#0B1F3A]/20 shrink-0 border border-current/20">
                    <img
                      itemProp="image"
                      src={founderFieldPhoto}
                      alt="Krishndas Chauhan, Founder and Lead Architect of Anivex Solution (Field Portrait preview)"
                      title="Krishndas Chauhan — Field & Leadership Portrait"
                      className="w-full h-full object-cover object-top"
                      width={1086}
                      height={1448}
                      onError={() => {
                        if (founderFieldPhoto !== DEFAULT_FIELD_PHOTO) {
                          setFounderFieldPhoto(DEFAULT_FIELD_PHOTO);
                        }
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold truncate">Field Portrait</span>
                      {activePortrait === 'field' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] shrink-0" />
                      )}
                    </div>
                    <p className={`text-[10px] truncate ${activePortrait === 'field' ? 'text-[#D4A72C]' : 'text-[#0B1F3A]/60'}`}>
                      On-Site &amp; Execution
                    </p>
                  </div>
                </button>
              </div>

              {/* Verified Identity & Fast Facts Card */}
              <div className="p-6 rounded-[24px] bg-[#F5F5F7] space-y-4 w-full">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.08]">
                  <span className="text-[13px] font-semibold text-[#1D1D1F]">Executive Profile</span>
                  <span className="text-[12px] font-medium text-[#6E6E73]">Anivex Solution</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[13px]">
                  <div>
                    <span className="text-[11px] text-[#6E6E73] block">Designation</span>
                    <span className="font-semibold text-[#1D1D1F]">Founder &amp; Lead Architect</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#6E6E73] block">Highest Degree</span>
                    <span className="font-semibold text-[#1D1D1F]">MCA (Post-Graduation)</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#6E6E73] block">Location</span>
                    <span className="font-semibold text-[#1D1D1F]">Uttar Pradesh, India</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#6E6E73] block">Company</span>
                    <span className="font-semibold text-[#0066CC]">anivexsolution.in</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Comprehensive Narrative & Qualifications */}
            <div className="lg:col-span-7 space-y-6 w-full max-w-full min-w-0">
              
              {/* About the Founder Card */}
              <div className="p-6 sm:p-9 rounded-[28px] bg-[#F5F5F7] space-y-4 w-full max-w-full overflow-hidden">
                <div className="flex items-center gap-2.5 pb-3 border-b border-black/[0.08]">
                  <User className="w-5 h-5 text-[#1D1D1F] stroke-[1.6] shrink-0" />
                  <h2 className="font-heading font-semibold text-[20px] tracking-[-0.02em] text-[#1D1D1F]">
                    About the Founder
                  </h2>
                </div>

                <div className="space-y-4 text-[15px] text-[#1D1D1F]/80 leading-[1.65] font-normal break-words">
                  <p>
                    <strong className="text-[#1D1D1F] font-semibold">{founderName}</strong> is the Founder and Lead Architect of{' '}
                    <strong className="text-[#1D1D1F] font-semibold">{founderOrg}</strong>.
                  </p>

                  <p>
                    He holds a <strong className="text-[#1D1D1F] font-semibold">Master of Computer Applications (MCA)</strong> from{' '}
                    <strong className="text-[#1D1D1F] font-semibold">Mangalayatan University</strong> and a{' '}
                    <strong className="text-[#1D1D1F] font-semibold">Bachelor of Computer Applications (BCA)</strong>, both from{' '}
                    <strong className="text-[#1D1D1F] font-semibold">APCS College of IT &amp; Management</strong>.
                  </p>

                  <p>
                    His educational background in computer applications provides a strong academic foundation for his professional journey in technology and his role at Anivex Solution.
                  </p>

                  <p>
                    As the driving force behind Anivex Solution, he focuses on high-performance full-stack web applications, scalable cloud backends, modern enterprise ERP systems, and secure IT solutions tailored for modern businesses across India and international markets.
                  </p>
                </div>
              </div>

              {/* Education & Qualifications */}
              <div className="p-6 sm:p-9 rounded-[28px] bg-[#F5F5F7] space-y-5 w-full max-w-full overflow-hidden">
                <div className="flex items-center gap-2.5 pb-3 border-b border-black/[0.08]">
                  <GraduationCap className="w-5 h-5 text-[#1D1D1F] stroke-[1.6] shrink-0" />
                  <h2 className="font-heading font-semibold text-[20px] tracking-[-0.02em] text-[#1D1D1F]">
                    Education &amp; Qualifications
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 w-full">
                  <div className="p-5 rounded-2xl bg-white min-w-0">
                    <p className="text-[11px] font-semibold text-[#6E6E73] mb-1.5">Master Degree</p>
                    <h3 className="font-heading font-semibold text-[15px] text-[#1D1D1F] break-words">
                      Master of Computer Applications (MCA)
                    </h3>
                    <p className="text-[13px] text-[#0066CC] font-medium mt-1 break-words">
                      Mangalayatan University
                    </p>
                    <p className="text-[12px] text-[#6E6E73] mt-2 leading-relaxed break-words">
                      Advanced studies in distributed systems, software engineering methodologies, data structures, and enterprise architecture.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white min-w-0">
                    <p className="text-[11px] font-semibold text-[#6E6E73] mb-1.5">Bachelor Degree</p>
                    <h3 className="font-heading font-semibold text-[15px] text-[#1D1D1F] break-words">
                      Bachelor of Computer Applications (BCA)
                    </h3>
                    <p className="text-[13px] text-[#0066CC] font-medium mt-1 break-words">
                      APCS College of IT &amp; Management
                    </p>
                    <p className="text-[12px] text-[#6E6E73] mt-2 leading-relaxed break-words">
                      Comprehensive grounding in computer science, database design, algorithmic problem solving, and application programming.
                    </p>
                  </div>
                </div>
              </div>

              {/* Professional Identity Specifications Grid */}
              <div className="p-6 sm:p-9 rounded-[28px] bg-[#F5F5F7] space-y-5 w-full max-w-full overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/[0.08]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Award className="w-5 h-5 text-[#1D1D1F] stroke-[1.6] shrink-0" />
                    <h2 className="font-heading font-semibold text-[20px] tracking-[-0.02em] text-[#1D1D1F] truncate">
                      Professional Identity
                    </h2>
                  </div>
                  <span className="text-[12px] font-medium text-[#6E6E73] shrink-0">
                    Verified Leadership
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1 w-full">
                  <div className="p-4 rounded-2xl bg-white min-w-0">
                    <span className="text-[11px] text-[#6E6E73] block mb-0.5">Full Legal Name</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] break-words">{founderName}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white min-w-0">
                    <span className="text-[11px] text-[#6E6E73] block mb-0.5">Age</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] break-words">{founderAge} Years</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white min-w-0">
                    <span className="text-[11px] text-[#6E6E73] block mb-0.5">Designation</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] break-words">{founderRole}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white min-w-0">
                    <span className="text-[11px] text-[#6E6E73] block mb-0.5">Organization</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] break-words">{founderOrg}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white min-w-0">
                    <span className="text-[11px] text-[#6E6E73] block mb-0.5">Academic Qualification</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] break-words">{founderQualifications}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white min-w-0">
                    <span className="text-[11px] text-[#6E6E73] block mb-0.5">Operating Jurisdiction</span>
                    <span className="text-[14px] font-semibold text-[#1D1D1F] break-words">India &amp; Global</span>
                  </div>
                </div>
              </div>

              {/* Architectural Discipline & Core Focus */}
              <div className="p-6 sm:p-9 rounded-[28px] bg-[#F5F5F7] space-y-5 w-full max-w-full overflow-hidden">
                <div className="flex items-center gap-2.5 pb-3 border-b border-black/[0.08]">
                  <Code2 className="w-5 h-5 text-[#1D1D1F] stroke-[1.6] shrink-0" />
                  <h2 className="font-heading font-semibold text-[20px] tracking-[-0.02em] text-[#1D1D1F] break-words">
                    Architectural Discipline
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  {[
                    { title: 'Zero Technical Bloat', desc: 'Focusing on high-speed execution, ultra-low latency, and resilient modular codebases.' },
                    { title: 'Business-Centric Architecture', desc: 'Every system is designed to generate measurable business ROI, customer trust, and durability.' },
                    { title: 'Indian & Global Readiness', desc: 'Built for Indian operational workflows while meeting strict international security benchmarks.' },
                    { title: 'Transparent Engineering', desc: 'Full intellectual property ownership, milestone deliveries, and clear technical roadmaps.' },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-2.5 p-4 rounded-2xl bg-white min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[13px] font-semibold text-[#1D1D1F]">{item.title}</h3>
                        <p className="text-[12px] text-[#6E6E73] mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full">
                <button
                  type="button"
                  onClick={handleDiscussProject}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors cursor-pointer"
                >
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span>Discuss a Project</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-[14px] font-medium transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span className="truncate">Start WhatsApp Conversation</span>
                </a>
              </div>

            </div>

          </div>

          {/* Crawlable Frequently Asked Questions (SEO & AI Knowledge Graph) */}
          <div className="pt-12 border-t border-black/[0.08] space-y-8 w-full max-w-full">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <p className="text-[13px] font-semibold text-[#6E6E73]">
                Frequently Asked Questions
              </p>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[34px] tracking-[-0.025em] text-[#1D1D1F]">
                About Krishndas Chauhan
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#6E6E73]">
                Official verified answers regarding the Founder and Lead Architect of Anivex Solution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto w-full">
              {/* Question 1 */}
              <div
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="p-6 rounded-[24px] bg-[#F5F5F7] space-y-2"
              >
                <h3 itemProp="name" className="font-heading font-semibold text-[16px] text-[#1D1D1F]">
                  Who is Krishndas Chauhan?
                </h3>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text" className="text-[14px] text-[#6E6E73] leading-[1.6]">
                    <strong className="text-[#1D1D1F]">Krishndas Chauhan</strong> is an Indian software engineer, tech entrepreneur, and the <strong className="text-[#1D1D1F]">Founder &amp; Lead Architect</strong> of <strong className="text-[#1D1D1F]">Anivex Solution</strong>. He holds a Master of Computer Applications (MCA) from Mangalayatan University and leads enterprise software engineering, web application development, and scalable IT solutions.
                  </p>
                </div>
              </div>

              {/* Question 2 */}
              <div
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="p-6 rounded-[24px] bg-[#F5F5F7] space-y-2"
              >
                <h3 itemProp="name" className="font-heading font-semibold text-[16px] text-[#1D1D1F]">
                  Who is the founder of Anivex Solution?
                </h3>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text" className="text-[14px] text-[#6E6E73] leading-[1.6]">
                    <strong className="text-[#1D1D1F]">Krishndas Chauhan</strong> is the founder of <strong className="text-[#1D1D1F]">Anivex Solution</strong>. Under his leadership, Anivex Solution provides custom software engineering, ERP solutions, modern web applications, and digital transformation for Indian and global enterprises.
                  </p>
                </div>
              </div>

              {/* Question 3 */}
              <div
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="p-6 rounded-[24px] bg-[#F5F5F7] space-y-2"
              >
                <h3 itemProp="name" className="font-heading font-semibold text-[16px] text-[#1D1D1F]">
                  What is Anivex Solution?
                </h3>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text" className="text-[14px] text-[#6E6E73] leading-[1.6]">
                    <strong className="text-[#1D1D1F]">Anivex Solution</strong> (<a href="https://anivexsolution.in/" className="text-[#0066CC] hover:underline font-medium">anivexsolution.in</a>) is an Indian technology and software development company founded by Krishndas Chauhan. It engineers high-performance web applications, custom enterprise ERPs, and cloud solutions with GST compliance and 100% intellectual property handover.
                  </p>
                </div>
              </div>

              {/* Question 4 */}
              <div
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="p-6 rounded-[24px] bg-[#F5F5F7] space-y-2"
              >
                <h3 itemProp="name" className="font-heading font-semibold text-[16px] text-[#1D1D1F]">
                  What are the educational qualifications of Krishndas Chauhan?
                </h3>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text" className="text-[14px] text-[#6E6E73] leading-[1.6]">
                    Krishndas Chauhan holds a <strong className="text-[#1D1D1F]">Master of Computer Applications (MCA)</strong> from <strong className="text-[#1D1D1F]">Mangalayatan University</strong> and a <strong className="text-[#1D1D1F]">Bachelor of Computer Applications (BCA)</strong> from <strong className="text-[#1D1D1F]">APCS College of IT &amp; Management</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Global Footer */}
      <Footer
        onNavigateToPrivacy={() => {
          window.history.pushState({}, '', '/privacy-policy');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }}
        onNavigateToTerms={() => {
          window.history.pushState({}, '', '/terms-and-conditions');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }}
        onNavigateToService={onNavigateService}
      />

      {/* Persistent Floating WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
};
