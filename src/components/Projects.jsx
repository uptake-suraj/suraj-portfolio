import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../data/portfolio';

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: 'relative',
        background: 'var(--bg-card)',
        border: `1px solid ${hovered ? project.color + '40' : 'var(--border)'}`,
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 60px ${project.color}15` : 'none',
      }}
    >
      {/* Top gradient strip */}
      <div style={{
        height: 3,
        background: project.gradient,
        opacity: hovered ? 1 : 0.4,
        transition: 'opacity 0.3s',
      }} />

      {/* Project preview illustration */}
      <div style={{
        height: 200,
        background: `linear-gradient(135deg, rgba(13,17,23,0.8) 0%, rgba(13,17,23,0.4) 100%)`,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at center, ${project.color}18 0%, transparent 70%)`,
          transition: 'opacity 0.3s',
          opacity: hovered ? 1 : 0.5,
        }} />

        {/* Decorative grid */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }} viewBox="0 0 400 200">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`v${i}`} x1={50 * i} y1="0" x2={50 * i} y2="200" stroke={project.color} strokeWidth="0.5" />
          ))}
          {Array.from({ length: 4 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={50 * i} x2="400" y2={50 * i} stroke={project.color} strokeWidth="0.5" />
          ))}
        </svg>

        {/* Browser mockup */}
        <div style={{
          width: '80%',
          background: 'rgba(6,8,16,0.9)',
          border: `1px solid ${project.color}30`,
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: `0 8px 32px ${project.color}20`,
          transform: hovered ? 'scale(1.02)' : 'scale(1)',
          transition: 'transform 0.3s',
        }}>
          <div style={{
            height: 28,
            background: 'rgba(255,255,255,0.04)',
            borderBottom: `1px solid ${project.color}20`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            gap: 6,
          }}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
            <div style={{
              flex: 1,
              marginLeft: 8,
              height: 14,
              background: 'rgba(255,255,255,0.06)',
              borderRadius: 3,
            }} />
          </div>
          <div style={{ padding: 16, minHeight: 90 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <div style={{ flex: 2, height: 10, background: `${project.color}25`, borderRadius: 3 }} />
              <div style={{ flex: 1, height: 10, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }} />
              <div style={{ flex: 3, height: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 3 }} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 3, height: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 3 }} />
              <div style={{ flex: 2, height: 8, background: `${project.color}20`, borderRadius: 3 }} />
            </div>
          </div>
        </div>

        {/* Icon badge */}
        <div style={{
          position: 'absolute',
          top: 16,
          right: 16,
          width: 42,
          height: 42,
          background: `${project.color}15`,
          border: `1px solid ${project.color}30`,
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.3rem',
          backdropFilter: 'blur(4px)',
        }}>
          {project.icon}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div style={{
            position: 'absolute',
            top: 16,
            left: 16,
            padding: '3px 10px',
            background: `${project.color}20`,
            border: `1px solid ${project.color}40`,
            borderRadius: 20,
            fontSize: '0.65rem',
            color: project.color,
            letterSpacing: '0.1em',
            fontWeight: 600,
          }}>
            ★ FEATURED
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: '24px 24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{
              fontSize: '0.7rem',
              color: project.color,
              letterSpacing: '0.12em',
              fontWeight: 600,
              marginBottom: 4,
            }}>{project.type}</div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}>{project.title}</h3>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 10 }}>
            <motion.a
              href={project.githubUrl}
              whileHover={{ scale: 1.1, color: project.color }}
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
              title="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </motion.a>
            <motion.a
              href={project.liveUrl}
              whileHover={{ scale: 1.1, color: project.color }}
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
              title="Live Demo"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </motion.a>
          </div>
        </div>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.875rem',
          lineHeight: 1.7,
          marginBottom: 20,
        }}>
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {project.tech.map(t => (
            <span key={t} style={{
              padding: '3px 10px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 20,
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              fontFamily: 'monospace',
              letterSpacing: '0.04em',
            }}>{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 64 }}
        >
          <p style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: 12 }}>
            03. WHAT I'VE BUILT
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
            Projects
            <div style={{ flex: 1, height: 1, background: 'var(--border)', maxWidth: 280 }} />
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
          gap: 24,
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
