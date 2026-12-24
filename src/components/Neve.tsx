import { useEffect, useRef } from 'react';

export default function Neve() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let w = 0;
    let h = 0;
    const flocos = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.4,
      v: 0.0004 + Math.random() * 0.0011,
      fase: Math.random() * Math.PI * 2,
      balanco: 0.2 + Math.random() * 0.8,
    }));
    const redimensionar = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    redimensionar();
    window.addEventListener('resize', redimensionar);
    const desenhar = (tempo: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (const f of flocos) {
        f.y += f.v;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        const x = (f.x + Math.sin(tempo / 1600 + f.fase) * 0.012 * f.balanco) * w;
        ctx.beginPath();
        ctx.arc(x, f.y * h, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(desenhar);
    };
    raf = requestAnimationFrame(desenhar);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', redimensionar); };
  }, []);

  return <canvas ref={ref} className="neve" aria-hidden="true" />;
}
