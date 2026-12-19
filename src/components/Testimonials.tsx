import React from 'react';
import { useCms } from '../context/CmsContext';
import { TestimonialCMS } from '../types/cms';

export const Testimonials: React.FC = () => {
  const { testimonials } = useCms();

  const fallbackTestimonials: TestimonialCMS[] = [
    {
      id: 'test-1',
      customerName: 'Rajesh Varma',
      company: 'Apex Logistics & Freight',
      designation: 'Managing Director',
      profileImage: '',
      testimonial: 'Anivex Solution built our multi-branch inventory and dispatch management system in record time. Their deep understanding of Indian GST billing and local warehouse operations made the whole transition seamless.',
      rating: 5,
      featured: true,
      published: true,
      displayOrder: 1,
    },
    {
      id: 'test-2',
      customerName: 'Priya Sundaram',
      company: 'FinTrack Digital',
      designation: 'Co-Founder & COO',
      profileImage: '',
      testimonial: 'The level of craftsmanship Krishndas and the Anivex Solution team deliver is exceptional. Clean architecture, lightning-fast UI, and zero fluff. They are our go-to technology engineering partner.',
      rating: 5,
      featured: true,
      published: true,
      displayOrder: 2,
    },
    {
      id: 'test-3',
      customerName: 'Amitabh Sharma',
      company: 'MedSecure Health Systems',
      designation: 'Head of Technology',
      profileImage: '',
      testimonial: 'From architecture scoping to high-speed MVP deployment, Anivex Solution delivered exactly what was promised. Their responsive WhatsApp support and sprint accountability are top-tier.',
      rating: 5,
      featured: true,
      published: true,
      displayOrder: 3,
    },
  ];

  const activeTestimonials = (testimonials && testimonials.length > 0)
    ? testimonials.filter((t) => t.published !== false).sort((a, b) => a.displayOrder - b.displayOrder)
    : fallbackTestimonials;

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 bg-[#F5F5F7]"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <p className="text-[13px] font-semibold text-[#6E6E73] mb-2">
            Client Perspectives
          </p>
          <h2 className="font-heading font-semibold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-[#1D1D1F]">
            Trusted by businesses that value craft.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeTestimonials.map((item) => (
            <div
              key={item.id}
              className="apple-tile-white rounded-[28px] p-8 flex flex-col justify-between"
            >
              <p className="text-[15px] sm:text-[16px] text-[#1D1D1F] leading-[1.6] tracking-[-0.01em] mb-8">
                &ldquo;{item.testimonial}&rdquo;
              </p>

              <div className="pt-5 border-t border-black/[0.06] flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#1D1D1F] text-white font-semibold text-[14px] flex items-center justify-center shrink-0">
                  {item.customerName.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-semibold text-[14px] text-[#1D1D1F] truncate">
                    {item.customerName}
                  </h3>
                  <p className="text-[12px] text-[#6E6E73] truncate">
                    {item.designation}, {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
