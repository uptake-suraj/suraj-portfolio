import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../data/portfolio';

const techIcons = {
  "React.js": { icon: "⚛️", color: "#61dafb" },
  "Next.js": { icon: "▲", color: "#ffffff" },
  "Tailwind CSS": { icon: "🌊", color: "#06b6d4" },
  "MUI": { icon: "🎨", color: "#007fff" },
  "HTML5": { icon: "🧱", color: "#e34f26" },
  "CSS3": { icon: "💅", color: "#1572b6" },
  "JavaScript": { icon: "JS", color: "#f7df1e" },
  "Python": { icon: "🐍", color: "#3776ab" },
  "MySQL": { icon: "🗄️", color: "#4479a1" },
  "Git": { icon: "🔀", color: "#f05032" },
  "Vite": { icon: "⚡", color: "#646cff" },
  "Figma": { icon: "🎯", color: "#f24e1e" },
};

const categoryColors = {
  framework: '#4f8ef7',
  styling: '#64ffda',
  core: '#f97316',
  backend: '#a855f7',
  tools: '#eab308',
};

function SkillBar({ skill, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const icon = techIcons[skill.name] || { icon: '◆', color: '#64ffda' };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{
        padding: '18px 20px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s, transform 0.3s',
      }}
      whileHover={{ borderColor: `${categoryColors[skill.category]}40`, y: -2 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 6,
            background: `${icon.color}15`,
            border: `1px solid ${icon.color}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: skill.name === 'Next.js' || skill.name === 'JavaScript' ? '11px' : '14px',
            color: icon.color,
            fontFamily: skill.name === 'JavaScript' ? 'monospace' : 'inherit',
            fontWeight: skill.name === 'JavaScript' ? 'bold' : 'normal',
          }}>
            {icon.icon}
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '0.9rem',
            color: 'var(--text-primary)',
          }}>{skill.name}</span>
        </div>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '0.9rem',
          color: categoryColors[skill.category],
        }}>{skill.level}%</span>
      </div>

      {/* Progress bar */}
      <div style={{
        height: 4,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: delay + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${categoryColors[skill.category]}, ${categoryColors[skill.category]}aa)`,
            borderRadius: 2,
            boxShadow: `0 0 8px ${categoryColors[skill.category]}60`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="skills"
      style={{
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 6vw, 80px)',
        background: 'linear-gradient(180deg, transparent, rgba(100,255,218,0.02) 50%, transparent)',
      }}
      ref={ref}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 64 }}
        >
          <p style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: 12 }}>
            02. WHAT I WORK WITH
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}>
            Skills & Tech
            <div style={{ flex: 1, height: 1, background: 'var(--border)', maxWidth: 280 }} />
          </h2>
        </motion.div>

        {/* Category legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 40,
          }}
        >
          {Object.entries(categoryColors).map(([cat, color]) => (
            <div key={cat} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 12px',
              background: `${color}10`,
              border: `1px solid ${color}25`,
              borderRadius: 20,
              fontSize: '0.75rem',
              color: color,
              letterSpacing: '0.08em',
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: color }} />
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </div>
          ))}
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16,
        }}>
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}
