import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href:  `mailto:${personalInfo.email}`,
    color: 'text-red-400 bg-red-500/10',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'mohit-dongray-067a25380',
    href:  personalInfo.linkedin,
    color: 'text-blue-400 bg-blue-500/10',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/mohitdongray',
    href:  personalInfo.github,
    color: 'text-gray-300 bg-white/10',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personalInfo.location,
    href:  null,
    color: 'text-emerald-400 bg-emerald-500/10',
  },
];

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim())                          errs.name    = 'Name is required';
    if (!form.email.trim())                          errs.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email))       errs.email   = 'Invalid email address';
    if (!form.message.trim())                        errs.message = 'Message cannot be empty';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          // Securely load from environment variables
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New Portfolio Message from ${form.name}`,
          from_name: form.name
        })
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrors({ submit: result.message || 'Failed to send message. Please try again later.' });
      }
    } catch (error) {
      setStatus('error');
      setErrors({ submit: 'Network error. Please try again later.' });
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  return (
    <section id="contact" className="relative py-24 bg-dark-800/50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="section-wrapper">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary-500" />
            <span className="text-primary-400 text-sm font-semibold tracking-widest uppercase">Contact</span>
          </div>
          <h2 className="section-heading">
            Let's{' '}
            <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-gray-400 max-w-xl mt-2">
            Have a project idea, job opportunity, or just want to say hi? I'm always open to a conversation.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 mt-12">
          {/* Left — contact links */}
          <div className="lg:col-span-2 space-y-4">
            {contactLinks.map(({ icon: Icon, label, value, href, color }, i) => (
              <ScrollReveal key={label} delay={i * 0.1} direction="left">
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="glass-card p-4 flex items-center gap-4"
                >
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-gray-500 mb-0.5 uppercase tracking-wider">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('mailto') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className="text-sm text-gray-300 hover:text-primary-300 transition-colors truncate block"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm text-gray-300">{value}</span>
                    )}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}

            {/* Availability note */}
            <ScrollReveal delay={0.4} direction="left">
              <div className="glass-card p-5 mt-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 text-sm font-semibold">Available for opportunities</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Open to full-time roles, internships, and freelance projects in full-stack development and AI.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — form */}
          <ScrollReveal delay={0.15} direction="right" className="lg:col-span-3">
            <div className="glass-card p-6 md:p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-gray-400 mb-6">Thanks for reaching out, Mohit will get back to you soon.</p>
                  <button onClick={() => setStatus('idle')} className="btn-outline text-sm">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="text-sm text-gray-400 mb-1.5 block">
                      Your Name <span className="text-primary-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. John Smith"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-600
                                  focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm
                                  ${errors.name ? 'border-red-500/60' : 'border-white/10 focus:border-primary-500/50'}`}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12} />{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="text-sm text-gray-400 mb-1.5 block">
                      Email Address <span className="text-primary-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-600
                                  focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm
                                  ${errors.email ? 'border-red-500/60' : 'border-white/10 focus:border-primary-500/50'}`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12} />{errors.email}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="text-sm text-gray-400 mb-1.5 block">
                      Message <span className="text-primary-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the opportunity or project..."
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-600
                                  focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm resize-none
                                  ${errors.message ? 'border-red-500/60' : 'border-white/10 focus:border-primary-500/50'}`}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12} />{errors.message}</p>}
                  </div>

                  {/* Submit */}
                  {errors.submit && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                      <AlertCircle size={16} />
                      {errors.submit}
                    </div>
                  )}
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Send Message
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-gray-600 text-center">
                    Or reach directly at{' '}
                    <a href={`mailto:${personalInfo.email}`} className="text-primary-400 hover:underline">
                      {personalInfo.email}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
