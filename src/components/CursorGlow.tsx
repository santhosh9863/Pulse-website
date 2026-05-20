'use client';

import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handle = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[100] transition-[left,top] duration-300 ease-out"
      style={{
        left: pos.x - 150,
        top: pos.y - 150,
        width: 300,
        height: 300,
        background:
          'radial-gradient(circle, rgba(78,122,199,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
      }}
    />
  );
}
