import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  ExternalLink,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { LinkedinIcon, GithubIcon, WhatsAppIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const { socialLinks } = personalInfo;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject.';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Direct fallback via mailto to guarantee message delivery without backend dependencies
    const mailtoUrl = `mailto:${encodeURIComponent(socialLinks.email.address)}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject} - from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Hi Abdurrehman,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
    )}`;

    setIsSubmitted(true);
    
    // Open user's default email client
    window.location.href = mailtoUrl;
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#07090e] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-electric/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Have a Project or Opportunity in Mind?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            I'm open to connecting with developers, agencies, recruiters, and clients for full-stack web projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Communication Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#0f131f]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Direct Contact Options
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Reach out through your preferred channel for internships, web inquiries, or collaborative projects.
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Email Card */}
                <div className="p-4 rounded-xl bg-[#080b12] border border-white/5 hover:border-electric/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-electric/10 text-electric">
                        <Mail className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-white">Email Address</span>
                    </div>
                    <button
                      onClick={() => handleCopy(socialLinks.email.address, 'email')}
                      className="text-[11px] font-mono text-slate-400 hover:text-electric flex items-center gap-1"
                      title="Copy email address"
                    >
                      {copiedKey === 'email' ? (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Copy className="w-3 h-3" /> Copy
                        </span>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${socialLinks.email.address}`}
                    className="block text-xs font-mono text-cyan-300 hover:text-white transition-colors"
                  >
                    {socialLinks.email.display}
                  </a>
                </div>

                {/* WhatsApp Card */}
                <div className="p-4 rounded-xl bg-[#080b12] border border-white/5 hover:border-emerald-500/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                        <WhatsAppIcon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-white">WhatsApp</span>
                    </div>
                    <button
                      onClick={() => handleCopy(socialLinks.whatsapp.number, 'whatsapp')}
                      className="text-[11px] font-mono text-slate-400 hover:text-emerald-400 flex items-center gap-1"
                      title="Copy phone number"
                    >
                      {copiedKey === 'whatsapp' ? (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Copy className="w-3 h-3" /> Copy
                        </span>
                      )}
                    </button>
                  </div>
                  <a
                    href={socialLinks.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-white transition-colors"
                  >
                    <span>{socialLinks.whatsapp.display}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* LinkedIn Card */}
                <div className="p-4 rounded-xl bg-[#080b12] border border-white/5 hover:border-blue-500/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                        <LinkedinIcon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-white">LinkedIn Profile</span>
                    </div>
                  </div>
                  <a
                    href={socialLinks.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-400 hover:text-white transition-colors"
                  >
                    <span>{socialLinks.linkedin.handle}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* GitHub Card */}
                <div className="p-4 rounded-xl bg-[#080b12] border border-white/5 hover:border-slate-500/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-800 text-slate-300">
                        <GithubIcon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-white">GitHub Code</span>
                    </div>
                  </div>
                  <a
                    href={socialLinks.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{socialLinks.github.handle}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>

              {/* Professional Closing Statement */}
              <div className="pt-4 border-t border-white/10">
                <blockquote className="font-display font-medium italic text-sm text-slate-300">
                  "Let's turn ideas into something meaningful."
                </blockquote>
                <p className="text-[11px] font-mono text-electric mt-1">
                  — Abdurrehman
                </p>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form with Validation & Fallback */}
          <div className="lg:col-span-7">
            
            <div className="bg-[#0f131f]/85 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill out the fields below to initiate conversation.
                  </p>
                </div>
                <MessageSquare className="w-5 h-5 text-electric" />
              </div>

              {isSubmitted && (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs space-y-2 animate-fade-in">
                  <div className="flex items-center gap-2 font-bold text-white text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Message Formatted Successfully!
                  </div>
                  <p>
                    Your default email client was opened with your message. If it didn't trigger automatically, feel free to write directly to <span className="text-white underline">{socialLinks.email.address}</span>.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-mono text-slate-300">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Smith"
                      className={`w-full px-4 py-3 rounded-xl bg-[#080b12] text-xs sm:text-sm text-white border transition-colors focus:outline-none focus:ring-1 focus:ring-electric ${
                        errors.name ? 'border-rose-500' : 'border-white/10 focus:border-electric'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-rose-400 font-mono">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono text-slate-300">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[#080b12] text-xs sm:text-sm text-white border transition-colors focus:outline-none focus:ring-1 focus:ring-electric ${
                        errors.email ? 'border-rose-500' : 'border-white/10 focus:border-electric'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-400 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject Field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-mono text-slate-300">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Internship Opportunity / Website Project"
                    className={`w-full px-4 py-3 rounded-xl bg-[#080b12] text-xs sm:text-sm text-white border transition-colors focus:outline-none focus:ring-1 focus:ring-electric ${
                      errors.subject ? 'border-rose-500' : 'border-white/10 focus:border-electric'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-rose-400 font-mono">{errors.subject}</p>
                  )}
                </div>

                {/* Message Field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-slate-300">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share the details of your project, timeline, or inquiry..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#080b12] text-xs sm:text-sm text-white border transition-colors focus:outline-none focus:ring-1 focus:ring-electric resize-none ${
                      errors.message ? 'border-rose-500' : 'border-white/10 focus:border-electric'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-rose-400 font-mono">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-electric to-blue-600 text-white hover:brightness-110 shadow-lg shadow-electric/25 hover:shadow-electric/40 transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>

                <p className="text-[11px] text-center text-slate-500 font-mono pt-2">
                  Client-side verified • Direct mailto transmission guarantees 0 lost messages
                </p>
              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
