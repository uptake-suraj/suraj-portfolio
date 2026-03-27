import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{
      padding: '40px 24px',
      borderTop: '1px solid var(--border)',
      textAlign: 'center',
    }}>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
          lineHeight: 1.8,
        }}
      >
        Designed & Built by{' '}
        <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>Suraj Pithva</span>
        <br />
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        style={{
          marginTop: 12,
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
        }}
      >
        © {new Date().getFullYear()} All Rights Reserved
      </motion.p>
    </footer>
  );
}
