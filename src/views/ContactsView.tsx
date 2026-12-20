import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';

export const ContactsView: React.FC = () => {
  return (
    <div className="flex flex-col gap-20 pt-8">
      {/* Page Title */}
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px] sm:text-[36px] font-semibold text-white flex items-center">
          <span className="text-[#61AFEF]">/</span>
          <span>contacts</span>
        </h1>
        <p className="text-[#ABB2BF] text-[16px]">
          Let’s discuss research, projects, or internship opportunities
        </p>
      </div>

      {/* Main Grid: Notice + Info and Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Contact Info & Notice */}
        <div className="flex flex-col gap-8">
          <p className="text-[16px] text-[#ABB2BF] leading-relaxed">
            {portfolioData.personal.contactNotice}
          </p>

          {/* Contact Details Card */}
          <div className="border border-[#ABB2BF] p-6 bg-[#282C33] flex flex-col gap-4">
            <h4 className="text-white text-[18px] font-semibold flex items-center gap-2">
              <span className="text-[#61AFEF]">#</span>
              <span>Direct Channels</span>
            </h4>

            <div className="flex flex-col gap-4 text-[15px] pt-2">
              {/* Email */}
              <div className="flex items-center gap-3">
                <span className="text-[#61AFEF] font-mono font-bold w-16">Email:</span>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-white hover:text-[#61AFEF] transition-colors"
                >
                  {portfolioData.personal.email}
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <span className="text-[#61AFEF] font-mono font-bold w-16">Phone:</span>
                <a
                  href={`tel:${portfolioData.personal.phone}`}
                  className="text-white hover:text-[#61AFEF] transition-colors"
                >
                  {portfolioData.personal.phone}
                </a>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-3">
                <span className="text-[#61AFEF] font-mono font-bold w-16">LinkedIn:</span>
                <a
                  href={portfolioData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:text-[#61AFEF] transition-colors"
                >
                  linkedin.com/in/ansh-kathuria
                </a>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3">
                <span className="text-[#61AFEF] font-mono font-bold w-16">Base:</span>
                <span className="text-white">{portfolioData.personal.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Contact Form */}
        <ContactForm />
      </div>

      {/* Social Profiles Section */}
      <section className="flex flex-col gap-6 border-t border-[#ABB2BF]/20 pt-12">
        <SectionHeading title="online-profiles" lineWidth="max-w-[240px]" />

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="border border-[#ABB2BF] px-5 py-2.5 text-[#ABB2BF] hover:text-white hover:border-[#61AFEF] font-mono text-[15px] transition-colors bg-[#282C33]"
          >
            LinkedIn &rarr;
          </a>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="border border-[#ABB2BF] px-5 py-2.5 text-[#ABB2BF] hover:text-white hover:border-[#61AFEF] font-mono text-[15px] transition-colors bg-[#282C33]"
          >
            GitHub &rarr;
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="border border-[#ABB2BF] px-5 py-2.5 text-[#ABB2BF] hover:text-white hover:border-[#61AFEF] font-mono text-[15px] transition-colors bg-[#282C33]"
          >
            Email Me &rarr;
          </a>
        </div>
      </section>
    </div>
  );
};
