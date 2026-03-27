import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { personal } from '../data/portfolio';

function AvatarIllustration() {
  return (
    <svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 360, display: 'block' }}>
      {/* Background glow */}
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(100,255,218,0.15)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id="skinGrad" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f4c89a" />
          <stop offset="100%" stopColor="#e8a870" />
        </radialGradient>
        <radialGradient id="shirtGrad" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#1a2744" />
          <stop offset="100%" stopColor="#0d1526" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <clipPath id="circleClip">
          <circle cx="200" cy="200" r="190" />
        </clipPath>
      </defs>

      {/* Outer decorative ring */}
      <circle cx="200" cy="200" r="195" fill="none" stroke="rgba(100,255,218,0.15)" strokeWidth="1" strokeDasharray="6,4" />
      <circle cx="200" cy="200" r="185" fill="none" stroke="rgba(100,255,218,0.08)" strokeWidth="1" />

      {/* Main circle background */}
      <circle cx="200" cy="200" r="180" fill="#0d1117" />
      <circle cx="200" cy="200" r="180" fill="url(#bgGlow)" />

      {/* Grid pattern inside circle */}
      <g clipPath="url(#circleClip)" opacity="0.3">
        {Array.from({length: 12}).map((_, i) => (
          <line key={`v${i}`} x1={20 + i * 35} y1="20" x2={20 + i * 35} y2="380" stroke="rgba(100,255,218,0.1)" strokeWidth="0.5" />
        ))}
        {Array.from({length: 10}).map((_, i) => (
          <line key={`h${i}`} x1="20" y1={20 + i * 35} x2="380" y2={20 + i * 35} stroke="rgba(100,255,218,0.1)" strokeWidth="0.5" />
        ))}
      </g>

      {/* Shirt / torso */}
      <ellipse cx="200" cy="385" rx="130" ry="90" fill="url(#shirtGrad)" />
      {/* Collar */}
      <path d="M 165 295 Q 200 320 235 295 L 240 310 Q 200 345 160 310 Z" fill="#1e3366" />
      {/* Shirt accent line */}
      <line x1="200" y1="318" x2="200" y2="420" stroke="rgba(100,255,218,0.2)" strokeWidth="1.5" />

      {/* Neck */}
      <rect x="183" y="265" width="34" height="40" rx="10" fill="url(#skinGrad)" />

      {/* Head */}
      <ellipse cx="200" cy="210" rx="75" ry="80" fill="url(#skinGrad)" />

      {/* Hair */}
      <path d="M 130 200 Q 128 140 200 128 Q 272 140 270 200 Q 260 158 200 150 Q 140 158 130 200 Z" fill="#1a1008" />
      {/* Hair top curve */}
      <path d="M 145 175 Q 200 128 255 175 Q 240 145 200 138 Q 160 145 145 175 Z" fill="#221509" />
      {/* Hair side tuft left */}
      <path d="M 128 200 Q 123 180 132 165 Q 140 158 148 170 Q 135 178 130 200 Z" fill="#1a1008" />
      {/* Hair side tuft right */}
      <path d="M 272 200 Q 277 180 268 165 Q 260 158 252 170 Q 265 178 270 200 Z" fill="#1a1008" />

      {/* Ears */}
      <ellipse cx="127" cy="215" rx="12" ry="16" fill="#e8a870" />
      <ellipse cx="273" cy="215" rx="12" ry="16" fill="#e8a870" />
      <ellipse cx="127" cy="215" rx="7" ry="10" fill="#d4916a" />
      <ellipse cx="273" cy="215" rx="7" ry="10" fill="#d4916a" />

      {/* Eyes */}
      <ellipse cx="175" cy="205" rx="14" ry="13" fill="white" />
      <ellipse cx="225" cy="205" rx="14" ry="13" fill="white" />
      <circle cx="178" cy="207" r="8" fill="#2a1a0a" />
      <circle cx="228" cy="207" r="8" fill="#2a1a0a" />
      <circle cx="181" cy="204" r="3" fill="#111" />
      <circle cx="231" cy="204" r="3" fill="#111" />
      <circle cx="183" cy="202" r="1.5" fill="white" />
      <circle cx="233" cy="202" r="1.5" fill="white" />

      {/* Eyebrows */}
      <path d="M 162 190 Q 175 183 188 188" stroke="#2a1a0a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 212 188 Q 225 183 238 190" stroke="#2a1a0a" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M 197 210 Q 193 228 188 235 Q 200 240 212 235 Q 207 228 203 210" fill="#d4916a" opacity="0.7" />

      {/* Smile */}
      <path d="M 182 252 Q 200 268 218 252" stroke="#c47a50" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Teeth */}
      <path d="M 184 254 Q 200 266 216 254 Q 200 262 184 254 Z" fill="white" opacity="0.6" />

      {/* Tech badge on shirt */}
      <rect x="150" y="360" width="100" height="28" rx="4" fill="rgba(100,255,218,0.1)" stroke="rgba(100,255,218,0.3)" strokeWidth="1" />
      <text x="200" y="379" textAnchor="middle" fill="#64ffda" fontSize="11" fontFamily="monospace" fontWeight="bold">Frontend Dev</text>

      {/* Floating code elements */}
      <g filter="url(#glow)" opacity="0.8">
        <rect x="18" y="100" width="60" height="22" rx="4" fill="rgba(13,17,23,0.9)" stroke="rgba(100,255,218,0.3)" strokeWidth="1" />
        <text x="48" y="115" textAnchor="middle" fill="#64ffda" fontSize="9" fontFamily="monospace">React.js</text>

        <rect x="318" y="130" width="62" height="22" rx="4" fill="rgba(13,17,23,0.9)" stroke="rgba(79,142,247,0.4)" strokeWidth="1" />
        <text x="349" y="145" textAnchor="middle" fill="#4f8ef7" fontSize="9" fontFamily="monospace">Next.js</text>

        <rect x="22" y="310" width="70" height="22" rx="4" fill="rgba(13,17,23,0.9)" stroke="rgba(168,85,247,0.35)" strokeWidth="1" />
        <text x="57" y="325" textAnchor="middle" fill="#a855f7" fontSize="9" fontFamily="monospace">Tailwind</text>

        <rect x="305" y="300" width="72" height="22" rx="4" fill="rgba(13,17,23,0.9)" stroke="rgba(249,115,22,0.35)" strokeWidth="1" />
        <text x="341" y="315" textAnchor="middle" fill="#f97316" fontSize="9" fontFamily="monospace">TypeScript</text>
      </g>

      {/* Accent dots */}
      <circle cx="50" cy="60" r="4" fill="rgba(100,255,218,0.5)" />
      <circle cx="350" cy="60" r="3" fill="rgba(79,142,247,0.5)" />
      <circle cx="50" cy="380" r="3" fill="rgba(168,85,247,0.5)" />
      <circle cx="350" cy="380" r="4" fill="rgba(249,115,22,0.4)" />
    </svg>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 6vw, 80px)',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: 64 }}
      >
        <p style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: 12 }}>
          01. WHO I AM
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
          About Me
          <div style={{ flex: 1, height: 1, background: 'var(--border)', maxWidth: 280 }} />
        </h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'center',
      }}>
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            style={{ width: '100%', maxWidth: 360 }}
          >
            <AvatarIllustration />
          </motion.div>
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
            lineHeight: 1.8,
            marginBottom: 24,
          }}>
            Hi! I'm <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Suraj Pithva</span>, a passionate Frontend Developer with over{' '}
            <span style={{ color: 'var(--accent-cyan)' }}>2 years of hands-on experience</span> building beautiful, responsive, and performant web applications.
          </p>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
            lineHeight: 1.8,
            marginBottom: 32,
          }}>
            Currently working at <span style={{ color: 'var(--accent-cyan)', fontWeight: 500 }}>Uptake Infotech Pvt. Ltd.</span>, where I craft high-quality UIs using React, Next.js, and modern CSS frameworks. I thrive on turning complex designs into clean, maintainable code.
          </p>

          {/* Info cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            marginBottom: 32,
          }}>
            {[
              { label: 'Experience', value: '2 Yr 2 Mo' },
              { label: 'Company', value: 'Uptake Infotech' },
              { label: 'Role', value: 'Frontend Dev' },
              { label: 'Projects', value: '5 Delivered' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                style={{
                  padding: '14px 18px',
                  background: 'rgba(100,255,218,0.04)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                }}
              >
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: 4 }}>
                  {item.label}
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                }}>
                  {item.value}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.a
            whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(100,255,218,0.2)' }}
            whileTap={{ scale: 0.97 }}
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 28px',
              background: 'transparent',
              border: '1px solid var(--accent-cyan)',
              borderRadius: 4,
              color: 'var(--accent-cyan)',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.9rem',
              letterSpacing: '0.04em',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(100,255,218,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Download Resume
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
