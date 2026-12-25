// A small falling-sand cellular automaton.
//
// The world is a flat Uint8Array: 0 is empty, 1–255 index into a colour
// palette. Each step walks the grid bottom-up so a grain that falls is never
// processed twice in the same step, and each row is scanned in a random
// direction so piles don't lean to one side.

const GRADIENT = [
  [97, 71, 135], // brand purple (from the logo)
  [139, 92, 246],
  [217, 70, 239],
  [251, 113, 133],
  [251, 191, 36],
];

// Precompute 255 packed RGBA colours along the gradient. Index 0 stays
// transparent. Packed as little-endian ABGR to write straight into ImageData.
export function buildPalette() {
  const palette = new Uint32Array(256);
  const segments = GRADIENT.length - 1;
  for (let i = 1; i < 256; i++) {
    const t = ((i - 1) / 254) * segments;
    const s = Math.min(Math.floor(t), segments - 1);
    const f = t - s;
    const [r0, g0, b0] = GRADIENT[s];
    const [r1, g1, b1] = GRADIENT[s + 1];
    const r = Math.round(r0 + (r1 - r0) * f);
    const g = Math.round(g0 + (g1 - g0) * f);
    const b = Math.round(b0 + (b1 - b0) * f);
    palette[i] = (255 << 24) | (b << 16) | (g << 8) | r;
  }
  return palette;
}

export class SandSim {
  constructor(cols, rows) {
    this.cols = 0;
    this.rows = 0;
    this.grid = new Uint8Array(0);
    this.hue = 1; // position along the palette, drifts as you pour
    this.hueDir = 1;
    this.resize(cols, rows);
  }

  // Resize while keeping existing grains anchored to the floor.
  resize(cols, rows) {
    const old = this.grid;
    const oldCols = this.cols;
    const oldRows = this.rows;
    this.cols = cols;
    this.rows = rows;
    this.grid = new Uint8Array(cols * rows);
    const w = Math.min(cols, oldCols);
    const h = Math.min(rows, oldRows);
    for (let y = 1; y <= h; y++) {
      const src = (oldRows - y) * oldCols;
      const dst = (rows - y) * cols;
      this.grid.set(old.subarray(src, src + w), dst);
    }
  }

  clear() {
    this.grid.fill(0);
  }

  // Drop grains in a rough circle around (cx, cy), in cell coordinates.
  pour(cx, cy, radius = 2, density = 0.5) {
    const { cols, rows, grid } = this;
    const r2 = radius * radius;
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (dx * dx + dy * dy > r2 || Math.random() > density) continue;
        const x = Math.round(cx + dx);
        const y = Math.round(cy + dy);
        if (x < 0 || x >= cols || y < 0 || y >= rows) continue;
        const i = y * cols + x;
        if (grid[i]) continue;
        // Small jitter gives the pile some texture.
        const jitter = Math.round((Math.random() - 0.5) * 10);
        grid[i] = Math.max(1, Math.min(255, Math.round(this.hue) + jitter));
        this.advanceHue();
      }
    }
  }

  advanceHue() {
    this.hue += 0.18 * this.hueDir;
    if (this.hue >= 255) this.hueDir = -1;
    if (this.hue <= 1) this.hueDir = 1;
  }

  step() {
    const { cols, rows, grid } = this;
    for (let y = rows - 2; y >= 0; y--) {
      const row = y * cols;
      const reverse = Math.random() < 0.5;
      for (let n = 0; n < cols; n++) {
        const x = reverse ? cols - 1 - n : n;
        const i = row + x;
        const c = grid[i];
        if (!c) continue;
        const below = i + cols;
        if (!grid[below]) {
          grid[below] = c;
          grid[i] = 0;
          continue;
        }
        const dir = Math.random() < 0.5 ? -1 : 1;
        if (x + dir >= 0 && x + dir < cols && !grid[below + dir]) {
          grid[below + dir] = c;
          grid[i] = 0;
        } else if (x - dir >= 0 && x - dir < cols && !grid[below - dir]) {
          grid[below - dir] = c;
          grid[i] = 0;
        }
      }
    }
  }

  // Write colours into a Uint32Array view of ImageData; returns grain count.
  render(out, palette) {
    const { grid } = this;
    let count = 0;
    for (let i = 0; i < grid.length; i++) {
      const c = grid[i];
      out[i] = palette[c];
      if (c) count++;
    }
    return count;
  }
}
