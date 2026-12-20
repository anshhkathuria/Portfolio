import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { SkillBox } from '../components/SkillBox';
// import { ProfileAvatar } from '../components/ProfileAvatar';
// import { DecorativeDots } from '../components/DecorativeDots';
import { TechSphere } from '../components/TechSphere';
import { SpotlightCard } from '../components/SpotlightCard';
import { SkillsMeters } from '../components/SkillsMeters';
import { ResearchCard } from '../components/ResearchCard';
import { CertificationsGrid } from '../components/CertificationsGrid';
import { QuoteCard } from '../components/QuoteCard';
import { EducationTimeline, ExperienceTimeline } from '../components/Timeline';
import { ContactForm } from '../components/ContactForm';
import { MatrixRainBackground } from '../components/MatrixRainBackground';
import { TypewriterHero } from '../components/TypewriterHero';

interface HomeViewProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenResume }) => {
  const [projectFilter, setProjectFilter] = useState<'all' | 'web' | 'ai' | 'systems'>('all');

  const filterMatches = (category = '', tech: string[] = []) => {
    if (projectFilter === 'all') return true;
    const text = `${category} ${tech.join(' ')}`.toLowerCase();
    if (projectFilter === 'web') return /web|mern|react|webrtc|html|bootstrap/.test(text);
    if (projectFilter === 'ai') return /deep learning|ml|ai|tensorflow|opencv|security/.test(text);
    if (projectFilter === 'systems') return /c language|systems|rtos|mini os|streamlit|pandas/.test(text);
    return true;
  };

  const filteredProjects = portfolioData.projects.filter((p) => filterMatches(p.category, p.tech));
  const filteredSmallProjects = portfolioData.smallProjects.filter((sp) => filterMatches(sp.category, sp.tech));

  return (
    <div className="flex flex-col gap-32">
      {/* =========================================================================
          1. HERO & ABOUT ME (First Page Experience)
      ========================================================================= */}
      <section id="hero" className="pt-8 md:pt-16 flex flex-col gap-20">
        {/* Hero Top Intro */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Column: Heading, Role, & CTAs */}
          <div className="flex-1 max-w-[580px] flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-[#61AFEF] font-mono text-[14px] uppercase tracking-wider">
                [ Welcome to my portfolio ]
              </span>
              <TypewriterHero />
              <p className="text-[18px] sm:text-[22px] text-white/90 font-medium font-mono pt-1">
                <span className="text-[#61AFEF]">Full-Stack Developer</span>
              </p>
            </div>

            <p className="text-[16px] text-[#ABB2BF] leading-relaxed">
              {portfolioData.personal.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('contacts')}
                className="border border-[#61AFEF] text-white hover:bg-[#61AFEF]/20 px-5 py-2.5 font-medium text-[15px] transition-colors cursor-pointer"
              >
                Contact me!!
              </button>

              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="border border-[#61AFEF] bg-[#61AFEF]/10 text-white hover:bg-[#61AFEF] px-5 py-2.5 font-mono text-[15px] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <span>[ View CV Online ]</span>
                </button>
              )}

              <a
                href={portfolioData.personal.resumeFile}
                download="Ansh_Kathuria_Resume.pdf"
                className="border border-[#ABB2BF] text-[#ABB2BF] hover:border-white hover:text-white px-5 py-2.5 font-mono text-[15px] transition-colors"
              >
                Download CV &darr;
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Tech Sphere */}
          <TechSphere />

          {/* Right Column: Profile Avatar (Commented out for now)
          <div className="relative">
            <div className="absolute -top-6 -right-6 hidden sm:block">
              <DecorativeDots rows={5} cols={5} />
            </div>
            <div className="absolute -bottom-8 -left-8 hidden sm:block">
              <DecorativeDots rows={4} cols={5} />
            </div>
            <ProfileAvatar />
          </div>
          */}
        </div>

        {/* Section: About Me */}
        <div id="about-me" className="pt-8 flex flex-col gap-8 scroll-mt-24">
          <SectionHeading title="about-me" lineWidth="max-w-[400px]" />

          {/* 2-Column Layout: Text on Left, Animated Moving Alphabets in Empty Space on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
            {/* Left Column: Clean Text & Equal-Sized Highlight Tags */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-5">
                {portfolioData.personal.bio.map((para, i) => (
                  <p
                    key={i}
                    className={`leading-relaxed ${
                      i === 0
                        ? 'text-white text-[20px] sm:text-[22px] font-semibold font-mono'
                        : 'text-[16px] text-[#ABB2BF]'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Highlights & Facts Tags — All Equal Size */}
              <div className="flex flex-col gap-2.5 pt-2">
                {portfolioData.funFacts.map((fact, index) => (
                  <div
                    key={index}
                    className="w-full rounded-lg border border-white/10 p-3.5 text-[13px] text-[#ABB2BF] hover:text-white hover:border-[#61AFEF]/50 transition-all bg-[#0d121d]/82 backdrop-blur-md flex items-center gap-2.5 select-none"
                  >
                    <span className="text-[#61AFEF] font-mono font-bold shrink-0 text-[14px]">&gt;</span>
                    <span className="leading-snug">{fact}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Stealth Cipher Alphabets Switching in Place */}
            <div className="lg:col-span-5 relative w-full min-h-[380px] lg:min-h-full overflow-hidden pointer-events-none select-none">
              <MatrixRainBackground opacity={0.85} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. RESUME HIGHLIGHTS (Education & Experience Timeline)
      ========================================================================= */}
      <section id="resume" className="flex flex-col gap-12 scroll-mt-24">
        <SectionHeading
          title="resume-highlights"
          lineWidth="max-w-[400px]"
          rightAction={
            <div className="flex items-center gap-3">
              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="text-[#61AFEF] hover:underline font-mono text-[14px] cursor-pointer"
                >
                  [ View CV Online ]
                </button>
              )}
              <a
                href={portfolioData.personal.resumeFile}
                download="Ansh_Kathuria_Resume.pdf"
                className="text-[#ABB2BF] hover:text-white font-mono text-[14px]"
              >
                [ Download &darr; ]
              </a>
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Education Column */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="text-[#61AFEF] text-[22px] font-bold font-mono">01.</span>
              <h3 className="text-white text-[24px] font-semibold">Education</h3>
            </div>
            <EducationTimeline items={portfolioData.education} />
          </div>

          {/* Experience Column */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="text-[#61AFEF] text-[22px] font-bold font-mono">02.</span>
              <h3 className="text-white text-[24px] font-semibold">Experience</h3>
            </div>
            <ExperienceTimeline items={portfolioData.experience} />
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CORE COMPETENCIES & SKILL MATRIX
      ========================================================================= */}
      <section id="skills" className="flex flex-col gap-12 scroll-mt-24">
        <SectionHeading title="core-competencies-&-skills" lineWidth="max-w-[450px]" />

        {/* Interactive Radial Meters */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] text-white font-mono uppercase tracking-wider flex items-center gap-2">
            <span className="text-[#61AFEF]">&gt;</span>
            <span>Interactive Proficiency Dials:</span>
          </h3>
          <SkillsMeters />
        </div>

        {/* Comprehensive Skill Matrix Categories */}
        <div className="flex flex-col gap-4 pt-4">
          <h3 className="text-[16px] text-white font-mono uppercase tracking-wider flex items-center gap-2">
            <span className="text-[#61AFEF]">&gt;</span>
            <span>Domain Skill Matrix:</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioData.skills.map((category, idx) => (
              <SkillBox key={idx} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PROJECTS (NeevX, LostLink, GoLAN, Biometrics, etc.)
      ========================================================================= */}
      <section id="projects" className="flex flex-col gap-12 scroll-mt-24">
        <SectionHeading
          title="projects"
          lineWidth="max-w-[400px]"
          rightAction={
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#61AFEF] hover:underline font-mono text-[14px]"
            >
              [ View GitHub ~~&gt; ]
            </a>
          }
        />

        {/* Project Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px]">
          {[
            { id: 'all', label: '[ All ]' },
            { id: 'web', label: '[ Full-Stack & Web ]' },
            { id: 'ai', label: '[ AI/ML & Security ]' },
            { id: 'systems', label: '[ Systems & Data ]' },
          ].map((tab) => {
            const active = projectFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setProjectFilter(tab.id as 'all' | 'web' | 'ai' | 'systems')}
                className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#61AFEF] bg-[#61AFEF]/15 text-white font-semibold'
                    : 'border-[#ABB2BF]/30 bg-[#0b0e14]/80 text-[#ABB2BF] hover:border-[#61AFEF]/60 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {/* Small College Projects */}
        {filteredSmallProjects.length > 0 && (
          <div className="flex flex-col gap-6 pt-4">
            <h3 className="text-[16px] text-white font-mono uppercase tracking-wider flex items-center gap-2">
              <span className="text-[#61AFEF]">&gt;</span>
              <span>Small College Projects:</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSmallProjects.map((sp, idx) => (
                <SpotlightCard
                  key={sp.id}
                  accent={idx % 2 === 0 ? 'blue' : 'green'}
                  className="p-5 sm:p-6 group"
                >
                  <div className="flex flex-col justify-between h-full gap-4">
                    <div className="flex flex-col gap-2.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#5eead4] bg-[#5eead4]/10 border border-[#5eead4]/25 rounded-full px-2.5 py-0.5 self-start">
                        {sp.category}
                      </span>
                      <h4 className="text-white text-[18px] font-semibold group-hover:text-[#61AFEF] transition-colors leading-snug">
                        {sp.title}
                      </h4>
                      <p className="text-[13px] text-[#ABB2BF] leading-relaxed">
                        {sp.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 pt-3 border-t border-white/10">
                      <div className="flex flex-wrap gap-1.5 text-[11px] text-[#ABB2BF] font-mono">
                        {sp.tech.map((t, i) => (
                          <span key={i} className="bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                      <a
                        href={sp.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[12px] font-mono text-[#61AFEF] hover:underline self-start"
                      >
                        Code &lt;~&gt;
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          5. RESEARCH & PUBLICATIONS
      ========================================================================= */}
      <section id="research" className="flex flex-col gap-12 scroll-mt-24">
        <SectionHeading title="research-&-publications" lineWidth="max-w-[420px]" />

        {/* Featured Research Card */}
        <ResearchCard paper={portfolioData.research} />

        {/* Deep Dive Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SpotlightCard accent="blue" className="p-5 font-mono">
            <h4 className="text-[16px] font-semibold text-white flex items-center gap-2 mb-2.5">
              <span className="text-[#61AFEF] font-mono">01.</span>
              <span>Side-Channel &amp; Fault Injection</span>
            </h4>
            <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
              Evaluates non-invasive DPA/CPA power analysis, JTAG/SWD debug extraction, and voltage/EM glitching on commercial MCUs and SoCs.
            </p>
          </SpotlightCard>

          <SpotlightCard accent="green" className="p-5 font-mono">
            <h4 className="text-[16px] font-semibold text-white flex items-center gap-2 mb-2.5">
              <span className="text-[#98C379] font-mono">02.</span>
              <span>Countermeasure Verification</span>
            </h4>
            <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
              Introduces a closed-loop verification workflow confirming masking, glitch detectors, and debug lockouts survive active attacks.
            </p>
          </SpotlightCard>

          <SpotlightCard accent="violet" className="p-5 font-mono">
            <h4 className="text-[16px] font-semibold text-white flex items-center gap-2 mb-2.5">
              <span className="text-[#a78bfa] font-mono">03.</span>
              <span>Automated PCB &amp; Governance</span>
            </h4>
            <p className="text-[14px] text-[#ABB2BF] leading-relaxed">
              Combines FPN/U-Net PCB netlist reconstruction with ETSI EN 303 645 test profiles and a mandatory legal–ethical pre-test gate.
            </p>
          </SpotlightCard>
        </div>
      </section>

      {/* =========================================================================
          6. CERTIFICATIONS
      ========================================================================= */}
      <section id="certifications" className="flex flex-col gap-12 scroll-mt-24">
        <SectionHeading title="certifications" lineWidth="max-w-[350px]" />
        <CertificationsGrid />
      </section>

      {/* =========================================================================
          7. QUOTE & CONTACTS
      ========================================================================= */}
      <section id="contacts" className="flex flex-col gap-16 scroll-mt-24">
        {/* Interactive Quote Card with Cycle Action */}
        <QuoteCard />

        {/* Contacts Header & Layout */}
        <div className="flex flex-col gap-10">
          <SectionHeading title="contacts" lineWidth="max-w-[300px]" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Contact Info & Notice */}
            <div className="flex flex-col gap-8">
              <p className="text-[16px] text-[#ABB2BF] leading-relaxed">
                {portfolioData.personal.contactNotice}
              </p>

              <div className="rounded-xl border border-white/10 p-6 bg-[#0d121d]/82 backdrop-blur-xl flex flex-col gap-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                <h4 className="text-white text-[18px] font-semibold flex items-center gap-2">
                  <span className="text-[#61AFEF]">#</span>
                  <span>Direct Information</span>
                </h4>

                <div className="flex flex-col gap-3 text-[15px] pt-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[#61AFEF] font-mono font-bold w-16">Email:</span>
                    <a
                      href={`mailto:${portfolioData.personal.email}`}
                      className="text-white hover:text-[#61AFEF] transition-colors"
                    >
                      {portfolioData.personal.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#61AFEF] font-mono font-bold w-16">Phone:</span>
                    <a
                      href={`tel:${portfolioData.personal.phone}`}
                      className="text-white hover:text-[#61AFEF] transition-colors"
                    >
                      {portfolioData.personal.phone}
                    </a>
                  </div>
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
                  <div className="flex items-center gap-3">
                    <span className="text-[#61AFEF] font-mono font-bold w-16">Location:</span>
                    <span className="text-white">{portfolioData.personal.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Working Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};
