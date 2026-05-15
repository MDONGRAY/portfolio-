import { motion } from 'framer-motion';
import {
  MapPin, Mail, ArrowRight, Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolio';

/* Floating orb decorators */
const Orb = ({ className }) => (
  <div className={`orb ${className}`} />
);

/* Animated code snippet badge */
function CodeBadge() {
  return (
    <motion.div
      className="glass-card px-4 py-3 inline-flex items-center gap-3 font-mono text-sm"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="flex w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
      <span className="text-gray-400">{'>'}</span>
      <span className="text-primary-300">mohit</span>
      <span className="text-gray-500">.</span>
      <span className="text-accent-400">build</span>
      <span className="text-gray-300">(</span>
      <span className="text-emerald-300">'amazing things'</span>
      <span className="text-gray-300">)</span>
    </motion.div>
  );
}

/* Social icon link */
function SocialLink({ href, icon: Icon, label }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.15, y: -2 }}
      whileTap={{ scale: 0.9 }}
      className="w-10 h-10 rounded-xl glass-card flex items-center justify-center
                 text-gray-400 hover:text-white hover:border-primary-500/40 transition-colors"
    >
      <Icon size={18} />
    </motion.a>
  );
}

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center animated-bg overflow-hidden"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Decorative orbs */}
      <Orb className="w-96 h-96 bg-primary-600 top-10 -left-32" />
      <Orb className="w-80 h-80 bg-accent-500 -bottom-20 right-10 animation-delay-3000" />
      <Orb className="w-64 h-64 bg-purple-600 top-1/2 left-1/2" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary-400/40"
          style={{
            top:  `${20 + i * 12}%`,
            left: `${10 + i * 14}%`,
          }}
          animate={{ y: [-10, 10, -10], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="section-wrapper w-full pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ─── Left Column ─── */}
          <div>
            {/* Top badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                         bg-primary-900/40 border border-primary-700/40
                         text-primary-300 text-sm font-medium mb-6"
            >
              <Sparkles size={14} className="text-primary-400" />
              Open to Work — Full Stack & AI Roles
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4"
            >
              <span className="text-white">Hi, I'm </span>
              <br />
              <span className="gradient-text">Mohit</span>
              <br />
              <span className="text-white">Dongray</span>
            </motion.h1>

            {/* Role pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {['Full Stack Developer', 'AI Enthusiast', 'MERN Stack'].map((tag) => (
                <span key={tag} className="skill-pill text-sm px-4 py-1.5">{tag}</span>
              ))}
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-lg text-gray-400 leading-relaxed mb-8 max-w-lg"
            >
              {personalInfo.bio}
            </motion.p>

            {/* Location + email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8"
            >
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-primary-400" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail size={14} className="text-primary-400" />
                {personalInfo.email}
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <button
                onClick={() => scrollToSection('#projects')}
                className="btn-primary group"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-outline"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3"
            >
              <SocialLink href={personalInfo.linkedin} icon={LinkedinIcon} label="LinkedIn" />
              <SocialLink href={personalInfo.github}   icon={GithubIcon}   label="GitHub"   />
              <SocialLink href={`mailto:${personalInfo.email}`} icon={Mail} label="Email" />
            </motion.div>
          </div>

          {/* ─── Right Column – Visual Card ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col items-center gap-6"
          >
            {/* Developer card */}
            <div className="glass-card p-8 w-full max-w-md relative overflow-hidden">
              {/* Card glow */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl" />

              {/* Avatar placeholder with initials */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-2xl font-black text-white shadow-xl shadow-primary-900/50">
                  MD
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">Mohit Dongray</h2>
                  <p className="text-gray-400 text-sm">Full Stack Developer</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-xs">Available for hire</span>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Projects',    value: '5+' },
                  { label: 'AI Builds',   value: '2'  },
                  { label: 'Year Exp.',   value: '2+' },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center p-3 rounded-xl bg-white/5">
                    <div className="text-2xl font-black gradient-text">{value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              {/* Tech stack icons row */}
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'MongoDB', 'Python', 'AI/ML', 'Git'].map((t) => (
                  <span key={t} className="skill-pill">{t}</span>
                ))}
              </div>
            </div>

            {/* Code badge */}
            <CodeBadge />

            {/* Terminal-style snippet */}
            <motion.div
              className="glass-card p-4 w-full max-w-md font-mono text-xs"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="flex items-center gap-1.5 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-gray-600 text-[10px]">terminal</span>
              </div>
              <div className="space-y-1">
                <div><span className="text-primary-400">$</span> <span className="text-gray-300">git status</span></div>
                <div className="text-emerald-400">✓ All systems ready</div>
                <div><span className="text-primary-400">$</span> <span className="text-gray-300">npm run build:future</span></div>
                <div className="text-accent-400 animate-pulse">⟳ Building something great...</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            className="w-5 h-8 rounded-full border border-gray-700 flex items-start justify-center p-1"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 rounded-full bg-primary-400"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
