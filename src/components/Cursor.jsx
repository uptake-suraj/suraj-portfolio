import React, { useEffect, useState } from 'react';

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };
    const addHover = () => setIsHover(true);
    const removeHover = () => setIsHover(false);

    window.addEventListener('mousemove', move);
    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, []);

  useEffect(() => {
    let animId;
    const animate = () => {
      setTrail(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }));
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [pos]);

  if (!isVisible) return null;

  return (
    <>
      <div style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: isHover ? 8 : 6,
        height: isHover ? 8 : 6,
        background: '#64ffda',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'width 0.2s, height 0.2s',
        mixBlendMode: 'difference',
      }} />
      <div style={{
        position: 'fixed',
        left: trail.x,
        top: trail.y,
        width: isHover ? 40 : 28,
        height: isHover ? 40 : 28,
        border: `1.5px solid rgba(100,255,218,${isHover ? 0.8 : 0.4})`,
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9998,
        transition: 'width 0.3s, height 0.3s, border-color 0.3s',
      }} />
    </>
  );
}
