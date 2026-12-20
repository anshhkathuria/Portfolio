import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Create mailto fallback link as well
    const subject = encodeURIComponent(`Portfolio Inquiry: ${formData.title || 'Hello Ansh'}`);
    const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`);
    window.open(`mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`, '_blank');
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', title: '', message: '' });
    }, 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-white/10 bg-[#0d121d]/82 backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
      <h3 className="text-white text-[20px] font-semibold flex items-center gap-2">
        <span className="text-[#61AFEF]">#</span>
        <span>Send a Direct Message</span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-mono text-[#ABB2BF]">Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
            className="border border-[#ABB2BF] bg-[#1e2125] text-white p-2.5 text-[15px] focus:outline-none focus:border-[#61AFEF] transition-colors"
          />
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-mono text-[#ABB2BF]">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="your.email@domain.com"
            className="border border-[#ABB2BF] bg-[#1e2125] text-white p-2.5 text-[15px] focus:outline-none focus:border-[#61AFEF] transition-colors"
          />
        </div>
      </div>

      {/* Subject Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-mono text-[#ABB2BF]">Subject / Purpose</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Research collaboration, project inquiry, or hiring"
          className="border border-[#ABB2BF] bg-[#1e2125] text-white p-2.5 text-[15px] focus:outline-none focus:border-[#61AFEF] transition-colors"
        />
      </div>

      {/* Message Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-mono text-[#ABB2BF]">Message *</label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Your message details..."
          className="border border-[#ABB2BF] bg-[#1e2125] text-white p-2.5 text-[15px] focus:outline-none focus:border-[#61AFEF] transition-colors resize-y"
        />
      </div>

      {/* Submit Button & Status */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <button
          type="submit"
          className="border border-[#61AFEF] text-white hover:bg-[#61AFEF]/20 px-6 py-2.5 font-medium text-[16px] transition-colors cursor-pointer flex items-center gap-2"
        >
          <span>Send Message !!</span>
          <span className="text-[#61AFEF]">&gt;</span>
        </button>

        {submitted && (
          <span className="text-[#98C379] font-mono text-[14px]">
            ✓ Message opened in your email client!
          </span>
        )}
      </div>
    </form>
  );
};
