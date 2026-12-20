import React from 'react';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  skills: string[];
  status: 'Verified' | 'Completed';
  icon: string;
}

export const CertificationsGrid: React.FC = () => {
  const certifications: Certification[] = [
    {
      id: 'devops',
      title: 'DevOps Bootcamp Specialization',
      issuer: 'Cloud & DevOps Training Program',
      category: 'Cloud & Infrastructure',
      date: '2024 – 2025',
      skills: ['Docker', 'Kubernetes', 'CI/CD Pipelines', 'Linux (Bash)', 'AWS Infrastructure'],
      status: 'Completed',
      icon: '🐳'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
      {certifications.map((cert) => (
        <div
          key={cert.id}
          className="rounded-xl border border-white/10 bg-[#0d121d]/82 backdrop-blur-xl p-5 flex flex-col justify-between hover:border-[#61AFEF]/45 hover:-translate-y-1 transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.45)] group"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-[#ABB2BF]/20 pb-2.5">
              <span className="text-[20px]">{cert.icon}</span>
              <span className="text-[11px] px-2 py-0.5 border border-[#98C379] text-[#98C379] bg-[#98C379]/10">
                ● {cert.status}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[12px] text-[#61AFEF] uppercase tracking-wider font-semibold">
                {cert.category}
              </span>
              <h4 className="text-white text-[17px] font-semibold group-hover:text-[#61AFEF] transition-colors leading-snug">
                {cert.title}
              </h4>
              <p className="text-[#ABB2BF] text-[13px]">
                {cert.issuer}
              </p>
              <span className="text-[11px] text-[#ABB2BF]/70">
                Period: {cert.date}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#ABB2BF]/15">
              {cert.skills.map((s, i) => (
                <span
                  key={i}
                  className="text-[11px] bg-[#282C33] text-[#ABB2BF] px-2 py-0.5 border border-[#ABB2BF]/20"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-[#ABB2BF]/20 flex items-center justify-between text-[12px]">
            <span className="text-[#ABB2BF]/60">Credential ID: AK-{cert.id.toUpperCase()}</span>
            <span className="text-[#61AFEF] group-hover:translate-x-1 transition-transform">
              [ Validated ]
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
