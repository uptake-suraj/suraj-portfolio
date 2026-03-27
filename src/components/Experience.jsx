import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { experience } from '../data/portfolio';

function TimelineItem({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        gap: '0 32px',
        position: 'relative',
      }}
    >
      {/* Timeline dot and line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'var(--bg-card)',
            border: '2px solid var(--accent-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(100,255,218,0.2)',
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
          </svg>
        </motion.div>
        {index < experience.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
            style={{
              width: 2,
              flex: 1,
              minHeight: 40,
              background: 'linear-gradient(to bottom, var(--accent-cyan), var(--border))',
              transformOrigin: 'top',
              margin: '8px 0',
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: index < experience.length - 1 ? 48 : 0 }}>
        <div style={{
          padding: '28px 32px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          position: 'relative',
          overflow: 'hidden',
          transition: 'border-color 0.3s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(100,255,218,0.25)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          {/* Glow on hover */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: 2,
            background: 'linear-gradient(90deg, var(--accent-cyan), transparent)',
          }} />

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: 4,
              }}>{item.role}</h3>
              <p style={{
                color: 'var(--accent-cyan)',
                fontWeight: 500,
                fontSize: '0.9rem',
              }}>{item.company}</p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{
                padding: '4px 12px',
                background: 'rgba(100,255,218,0.08)',
                border: '1px solid rgba(100,255,218,0.2)',
                borderRadius: 20,
                fontSize: '0.75rem',
                color: 'var(--accent-cyan)',
                fontWeight: 500,
                marginBottom: 6,
                whiteSpace: 'nowrap',
              }}>{item.duration}</div>
              <div style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                textAlign: 'right',
              }}>{item.period}</div>
            </div>
          </div>

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            lineHeight: 1.7,
            marginBottom: 20,
          }}>{item.description}</p>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {item.highlights.map((h, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.15 + 0.5 + i * 0.07 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  color: 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: 'var(--accent-cyan)', fontSize: '0.7rem', marginTop: 4, flexShrink: 0 }}>▶</span>
                {h}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 6vw, 80px)',
        background: 'linear-gradient(180deg, transparent, rgba(79,142,247,0.02) 50%, transparent)',
      }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 64 }}
        >
          <p style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: 12 }}>
            04. WHERE I'VE WORKED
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
            Experience
            <div style={{ flex: 1, height: 1, background: 'var(--border)', maxWidth: 280 }} />
          </h2>
        </motion.div>

        <div>
          {experience.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
