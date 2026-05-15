import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';

function ProjectCard({ project, index }) {
  return (
    <ScrollReveal delay={index * 0.15}>
      <motion.div
        whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(0,0,0,0.4)' }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="glass-card p-6 h-full flex flex-col group relative overflow-hidden"
      >
        {/* Gradient top border */}
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.color} 
                         opacity-60 group-hover:opacity-100 transition-opacity`} />

        {/* Glow blob */}
        <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${project.color} 
                         opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500 rounded-full`} />

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} 
                             flex items-center justify-center text-white font-black text-sm shadow-lg`}>
              {index + 1}
            </div>
            {project.featured && (
              <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full px-2.5 py-0.5 font-medium">
                <Star size={10} fill="currentColor" /> Featured
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub repository"
            >
              <GithubIcon size={14} />
            </motion.a>
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              aria-label="Live demo"
            >
              <ExternalLink size={14} />
            </motion.a>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-white font-bold text-lg mb-3 group-hover:text-primary-300 transition-colors leading-snug">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 text-gray-300 border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto pt-4 border-t border-white/5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-outline justify-center py-2 text-sm"
          >
            <GithubIcon size={14} /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 btn-primary justify-center py-2 text-sm"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 bg-dark-800/50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="section-wrapper">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary-500" />
            <span className="text-primary-400 text-sm font-semibold tracking-widest uppercase">Projects</span>
          </div>
          <h2 className="section-heading">
            Things I've{' '}
            <span className="gradient-text">Built</span>
          </h2>
          <p className="text-gray-400 max-w-xl mt-2">
            Real-world applications combining my full-stack and AI expertise — built with purpose, shipped with care.
          </p>
        </ScrollReveal>

        {/* Project cards grid */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More projects note */}
        <ScrollReveal delay={0.3} className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            More projects available on{' '}
            <a
              href="https://github.com/mohitdongray"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 transition-colors underline underline-offset-4"
            >
              GitHub
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
