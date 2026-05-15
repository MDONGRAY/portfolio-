import { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { skills } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';

/* Animated progress bar */
function SkillBar({ name, level, delay }) {
  const ref      = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({ width: `${level}%`, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay } });
    }
  }, [isInView, controls, level, delay]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-gray-300">{name}</span>
        <span className="text-xs text-primary-400 font-mono">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-accent-400"
          initial={{ width: 0 }}
          animate={controls}
        />
      </div>
    </div>
  );
}

/* Category icon map */
const categoryMeta = {
  Frontend:    { emoji: '🎨', color: 'from-purple-500 to-primary-500' },
  Backend:     { emoji: '⚙️', color: 'from-primary-500 to-blue-500'   },
  Database:    { emoji: '🗄️', color: 'from-blue-500 to-cyan-500'      },
  Programming: { emoji: '💡', color: 'from-yellow-500 to-orange-500'  },
  Tools:       { emoji: '🛠️', color: 'from-emerald-500 to-teal-500'   },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-dark-900">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="section-wrapper">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary-500" />
            <span className="text-primary-400 text-sm font-semibold tracking-widest uppercase">Skills</span>
          </div>
          <h2 className="section-heading">
            Technologies I{' '}
            <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-gray-400 max-w-xl mt-2">
            A curated stack built through real projects, self-learning, and hackathon pressure.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {Object.entries(skills).map(([category, items], catIdx) => {
            const meta = categoryMeta[category] || { emoji: '⭐', color: 'from-gray-500 to-gray-400' };
            return (
              <ScrollReveal key={category} delay={catIdx * 0.1}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(99,102,241,0.15)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="glass-card p-6 h-full"
                >
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-lg shadow-lg`}>
                      {meta.emoji}
                    </div>
                    <h3 className="text-white font-bold">{category}</h3>
                  </div>

                  {/* Skill bars */}
                  {items.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={catIdx * 0.1 + si * 0.1}
                    />
                  ))}
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Tech pill cloud */}
        <ScrollReveal delay={0.3} className="mt-16">
          <p className="text-center text-gray-500 text-sm mb-5 uppercase tracking-widest">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['REST APIs', 'FastAPI', 'Python', 'JWT Auth', 'Postman', 'Vercel', 'Linux CLI', 'Tailwind CSS', 'Figma'].map((t) => (
              <motion.span
                key={t}
                whileHover={{ scale: 1.08 }}
                className="skill-pill text-sm px-4 py-1.5 cursor-default"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
