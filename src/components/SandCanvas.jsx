import { useEffect, useRef, useState } from 'react';
import { SandSim, buildPalette } from '../lib/sand.js';

const CELL = 4; // CSS pixels per grain
const STEPS_PER_FRAME = 2;
const PRESEED_FRAMES = 360; // simulated instantly on load
const AUTO_POUR_FRAMES = 240; // then a gentle live stream until the visitor takes over

export default function SandCanvas() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const simRef = useRef(null);
  const [grains, setGrains] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d');
    const palette = buildPalette();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let image;
    let pixels;
    let raf = 0;
    let visible = true;
    let frame = 0;
    let autoFrames = reduceMotion ? 0 : AUTO_POUR_FRAMES;
    const pointer = { down: false, x: 0, y: 0, px: 0, py: 0 };

    const fit = () => {
      const { width, height } = wrap.getBoundingClientRect();
      const cols = Math.max(1, Math.floor(width / CELL));
      const rows = Math.max(1, Math.floor(height / CELL));
      if (!simRef.current) simRef.current = new SandSim(cols, rows);
      else simRef.current.resize(cols, rows);
      off.width = cols;
      off.height = rows;
      image = offCtx.createImageData(cols, rows);
      pixels = new Uint32Array(image.data.buffer);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.imageSmoothingEnabled = false;
    };

    const toCell = (e) => {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX - r.left) / CELL, (e.clientY - r.top) / CELL];
    };

    const onDown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      const [x, y] = toCell(e);
      Object.assign(pointer, { down: true, x, y, px: x, py: y });
      autoFrames = 0;
      setTouched(true);
      start();
    };
    const onMove = (e) => {
      if (!pointer.down) return;
      [pointer.x, pointer.y] = toCell(e);
    };
    const onUp = () => {
      pointer.down = false;
    };

    const tick = () => {
      const sim = simRef.current;
      if (pointer.down) {
        // Interpolate between pointer samples so fast strokes stay continuous.
        const dx = pointer.x - pointer.px;
        const dy = pointer.y - pointer.py;
        const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 2));
        for (let i = 1; i <= n; i++) {
          sim.pour(pointer.px + (dx * i) / n, pointer.py + (dy * i) / n, 3, 0.45);
        }
        pointer.px = pointer.x;
        pointer.py = pointer.y;
      } else if (autoFrames > 0) {
        autoFrames--;
        const x = sim.cols / 2 + Math.sin(frame / 70) * sim.cols * 0.3;
        sim.pour(x, 2, 2, 0.35);
      }

      for (let s = 0; s < STEPS_PER_FRAME; s++) sim.step();
      const count = sim.render(pixels, palette);
      offCtx.putImageData(image, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0, canvas.width, canvas.height);

      if (frame++ % 10 === 0) setGrains(count);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    fit();

    // Pre-simulate a small dune so the first impression isn't an empty box.
    // Cheap (~a few ms) and also gives reduced-motion visitors a static scene.
    const sim = simRef.current;
    for (let f = 0; f < PRESEED_FRAMES; f++, frame++) {
      sim.pour(sim.cols / 2 + Math.sin(frame / 70) * sim.cols * 0.3, 2, 2, 0.35);
      for (let s = 0; s < STEPS_PER_FRAME; s++) sim.step();
    }

    const ro = new ResizeObserver(() => {
      fit();
      start();
    });
    ro.observe(wrap);

    // Stop burning CPU when the sandbox scrolls out of view.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const clear = () => {
    simRef.current?.clear();
    setGrains(0);
  };

  return (
    <figure className="sandbox">
      <div className="sandbox-bar">
        <span className="sandbox-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sandbox-title">sandbox.js</span>
        <span className="sandbox-count" aria-live="off">
          {grains.toLocaleString()} grains
        </span>
        <button type="button" className="sandbox-clear" onClick={clear}>
          Clear
        </button>
      </div>
      <div className="sandbox-stage" ref={wrapRef}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive falling-sand simulation. Click and drag to pour sand."
        />
        <p className={`sandbox-hint${touched ? ' is-hidden' : ''}`} aria-hidden="true">
          Click &amp; drag to pour sand
        </p>
      </div>
      <figcaption>
        A falling-sand cellular automaton, written from scratch on <code>&lt;canvas&gt;</code>.
      </figcaption>
    </figure>
  );
}
