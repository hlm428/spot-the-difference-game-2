// AFTERIMAGE ATLAS: Twin Restoration
// Procedural 2D Canvas illustrator for 7 worlds, 47 distinct objects, and hollow gold restoration seals.

import { resolveDiffDrawable } from './differences.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawPolygon(ctx, cx, cy, r, sides, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = rot + (i * Math.PI * 2) / sides;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawStar(ctx, cx, cy, rO, rI, pts, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < pts * 2; i++) {
    const r = i % 2 === 0 ? rO : rI;
    const a = rot + (i * Math.PI) / pts;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function circ(ctx, x, y, r, fill, doStroke = true) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  if (doStroke) ctx.stroke();
}

function ell(ctx, x, y, rx, ry, rot, fill, doStroke = true) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
  if (doStroke) ctx.stroke();
}

function box(ctx, x, y, w, h, fill, doStroke = true) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  if (doStroke) ctx.strokeRect(x, y, w, h);
}

// ==================== 7 WORLD BACKDROP PAINTERS ====================

const WORLD_PAINTERS = {
  'sunken-kingdom'(ctx, w, h, pal, rand) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, pal.skyTop);
    g.addColorStop(0.55, pal.skyBottom);
    g.addColorStop(1, pal.mid);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 6; i++) {
      const bx = w * (0.08 + i * 0.17);
      const bw = w * (0.06 + rand() * 0.04);
      const sg = ctx.createLinearGradient(bx, 0, bx + w * 0.12, h * 0.72);
      sg.addColorStop(0, 'rgba(255,255,224,0.34)');
      sg.addColorStop(1, 'rgba(255,255,224,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(bx, 0); ctx.lineTo(bx + bw, 0);
      ctx.lineTo(bx + bw + w * 0.16, h * 0.75); ctx.lineTo(bx + w * 0.06, h * 0.75);
      ctx.closePath(); ctx.fill();
    }

    ctx.fillStyle = 'rgba(13,86,122,0.42)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68);
    ctx.quadraticCurveTo(w * 0.25, h * 0.44, w * 0.5, h * 0.58);
    ctx.quadraticCurveTo(w * 0.78, h * 0.40, w, h * 0.64);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = pal.structure;
    ctx.lineWidth = Math.max(8, w * 0.022);
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.62, w * 0.27, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = Math.max(2, w * 0.004);
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.62, w * 0.281, Math.PI, 0); ctx.stroke();

    const sand = ctx.createLinearGradient(0, h * 0.65, 0, h);
    sand.addColorStop(0, pal.ground);
    sand.addColorStop(1, pal.groundShade);
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72);
    ctx.bezierCurveTo(w * 0.3, h * 0.64, w * 0.7, h * 0.76, w, h * 0.69);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = 'rgba(255,245,210,0.45)';
    ctx.lineWidth = Math.max(1.5, w * 0.003);
    for (let i = 0; i < 4; i++) {
      const ry = h * (0.78 + i * 0.055);
      ctx.beginPath(); ctx.moveTo(w * 0.08, ry);
      ctx.quadraticCurveTo(w * 0.5, ry - h * 0.02, w * 0.92, ry + h * 0.01); ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      circ(ctx, w * (0.05 + rand() * 0.9), h * (0.08 + rand() * 0.55), Math.max(2, w * (0.004 + rand() * 0.007)), 'rgba(255,255,255,0.35)', false);
    }
  },

  'glass-gardens'(ctx, w, h, pal, rand) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    sky.addColorStop(0, pal.skyTop); sky.addColorStop(1, pal.skyBottom);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(31,157,110,0.45)';
    ctx.lineWidth = Math.max(3, w * 0.008);
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.68, w * (0.26 + i * 0.12), h * (0.58 + i * 0.05), 0, Math.PI, 0); ctx.stroke();
    }
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath(); ctx.moveTo(0, h * 0.12 * i); ctx.lineTo(w, h * 0.12 * i); ctx.stroke();
    }

    ctx.fillStyle = '#2d8a68';
    ctx.beginPath(); ctx.moveTo(0, h * 0.66);
    for (let x = 0; x <= w; x += w * 0.125) ctx.quadraticCurveTo(x + w * 0.06, h * 0.52, x + w * 0.125, h * 0.65);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    const fl = ctx.createLinearGradient(0, h * 0.68, 0, h);
    fl.addColorStop(0, pal.ground); fl.addColorStop(1, pal.groundShade);
    ctx.fillStyle = fl; ctx.fillRect(0, h * 0.68, w, h * 0.32);

    ctx.fillStyle = 'rgba(255,248,224,0.55)';
    ctx.beginPath();
    ctx.moveTo(w * 0.36, h * 0.68); ctx.lineTo(w * 0.64, h * 0.68);
    ctx.lineTo(w * 0.84, h); ctx.lineTo(w * 0.16, h); ctx.closePath(); ctx.fill();

    for (let i = 0; i < 16; i++) {
      circ(ctx, w * rand(), h * (0.1 + rand() * 0.55), Math.max(2, w * 0.004), 'rgba(255,240,150,0.55)', false);
    }
  },

  'last-platform'(ctx, w, h, pal, rand) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    sky.addColorStop(0, pal.skyTop); sky.addColorStop(0.65, pal.skyBottom); sky.addColorStop(1, pal.mid);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    circ(ctx, w * 0.5, h * 0.56, w * 0.16, '#fff1b5', false);

    ctx.strokeStyle = pal.structure;
    ctx.lineWidth = Math.max(6, w * 0.016);
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, w * 0.44, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.lineWidth = Math.max(3, w * 0.007);
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, w * 0.38, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.08 + i * 0.105);
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.52 + Math.sin(a) * w * 0.38);
      ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.44, h * 0.52 + Math.sin(a) * w * 0.44);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(43,50,82,0.55)'; ctx.fillRect(0, h * 0.58, w, h * 0.14);
    ctx.fillStyle = pal.ground; ctx.fillRect(0, h * 0.68, w, h * 0.32);
    ctx.fillStyle = '#ffd166'; ctx.fillRect(0, h * 0.68, w, h * 0.025);

    ctx.fillStyle = '#3b3248';
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h * 0.68); ctx.lineTo(w * 0.56, h * 0.68);
    ctx.lineTo(w * 0.48, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = '#d9e2ec'; ctx.lineWidth = Math.max(2, w * 0.005);
    ctx.beginPath();
    ctx.moveTo(w * 0.28, h * 0.68); ctx.lineTo(w * 0.12, h);
    ctx.moveTo(w * 0.46, h * 0.68); ctx.lineTo(w * 0.36, h); ctx.stroke();

    for (let i = 0; i < 4; i++) {
      ell(ctx, w * (0.15 + i * 0.24), h * (0.18 + (rand() - 0.5) * 0.08), w * 0.11, h * 0.03, 0, 'rgba(255,224,150,0.25)', false);
    }
  },

  'dust-of-stars'(ctx, w, h, pal, rand) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    sky.addColorStop(0, pal.skyTop); sky.addColorStop(0.65, pal.skyBottom); sky.addColorStop(1, '#9d4edd');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 40; i++) {
      circ(ctx, w * rand(), h * rand() * 0.58, Math.max(1.2, w * (0.002 + rand() * 0.004)), i % 4 === 0 ? '#ffd166' : 'rgba(255,255,255,0.85)', false);
    }

    ctx.strokeStyle = 'rgba(255,209,102,0.25)'; ctx.lineWidth = Math.max(1.5, w * 0.003);
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, w * 0.36, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();

    ctx.fillStyle = '#5a2d82';
    ctx.beginPath(); ctx.moveTo(0, h * 0.66);
    ctx.quadraticCurveTo(w * 0.32, h * 0.52, w * 0.65, h * 0.64);
    ctx.quadraticCurveTo(w * 0.85, h * 0.56, w, h * 0.62);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    const dune = ctx.createLinearGradient(0, h * 0.62, 0, h);
    dune.addColorStop(0, pal.ground); dune.addColorStop(1, pal.groundShade);
    ctx.fillStyle = dune;
    ctx.beginPath(); ctx.moveTo(0, h * 0.72);
    ctx.bezierCurveTo(w * 0.28, h * 0.58, w * 0.68, h * 0.78, w, h * 0.66);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = Math.max(2, w * 0.004);
    ell(ctx, w * 0.5, h * 0.86, w * 0.22, h * 0.07, 0, '#4cc9f0', true);
  },

  'skyborne'(ctx, w, h, pal, rand) {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, pal.skyTop); sky.addColorStop(0.68, pal.skyBottom); sky.addColorStop(1, '#e8f9ff');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    circ(ctx, w * 0.12, h * 0.12, w * 0.10, 'rgba(255,255,224,0.4)', false);

    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 9; i++) {
      circ(ctx, w * (i * 0.13), h * (0.86 + Math.sin(i * 1.4) * 0.04), w * (0.09 + rand() * 0.035), '#ffffff', false);
    }
    ctx.fillRect(0, h * 0.88, w, h * 0.14);

    ctx.strokeStyle = '#8d5524'; ctx.lineWidth = Math.max(3, w * 0.007);
    ctx.beginPath(); ctx.moveTo(w * 0.24, h * 0.74);
    ctx.quadraticCurveTo(w * 0.5, h * 0.86, w * 0.76, h * 0.74); ctx.stroke();
  },

  'crystal-veins'(ctx, w, h, pal, rand) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.skyTop); bg.addColorStop(0.58, pal.skyBottom); bg.addColorStop(1, '#261047');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, w * 0.42);
    glow.addColorStop(0, 'rgba(0,245,212,0.30)'); glow.addColorStop(1, 'rgba(0,245,212,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#1b0b36';
    ctx.beginPath(); ctx.moveTo(0, 0);
    for (let i = 0; i <= 8; i++) ctx.lineTo(w * (i / 8), h * (0.07 + (i % 2 === 0 ? 0.09 : 0.03) + rand() * 0.03));
    ctx.lineTo(w, 0); ctx.closePath(); ctx.fill();

    const fl = ctx.createLinearGradient(0, h * 0.68, 0, h);
    fl.addColorStop(0, pal.ground); fl.addColorStop(1, pal.groundShade);
    ctx.fillStyle = fl; ctx.fillRect(0, h * 0.70, w, h * 0.30);

    ctx.strokeStyle = 'rgba(0,245,212,0.55)'; ctx.lineWidth = Math.max(2, w * 0.005);
    ctx.beginPath(); ctx.moveTo(0, h * 0.76); ctx.lineTo(w * 0.34, h * 0.82);
    ctx.lineTo(w * 0.66, h * 0.75); ctx.lineTo(w, h * 0.84); ctx.stroke();
  },

  'clockwork-eclipse'(ctx, w, h, pal) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.74);
    sky.addColorStop(0, pal.skyTop); sky.addColorStop(0.55, pal.skyBottom); sky.addColorStop(1, pal.mid);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,190,11,0.25)'; ctx.lineWidth = Math.max(4, w * 0.01);
    ctx.beginPath(); ctx.arc(w * 0.24, h * 0.40, w * 0.16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w * 0.76, h * 0.40, w * 0.16, 0, Math.PI * 2); ctx.stroke();

    ctx.save();
    ctx.translate(w * 0.5, h * 0.32);
    for (let i = 0; i < 16; i++) {
      ctx.rotate(Math.PI / 8);
      ctx.fillStyle = 'rgba(255,215,90,0.14)';
      ctx.beginPath(); ctx.moveTo(-w * 0.018, 0); ctx.lineTo(w * 0.018, 0); ctx.lineTo(0, -w * 0.45); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    const fl = ctx.createLinearGradient(0, h * 0.68, 0, h);
    fl.addColorStop(0, pal.ground); fl.addColorStop(1, pal.groundShade);
    ctx.fillStyle = fl; ctx.fillRect(0, h * 0.68, w, h * 0.32);

    ctx.strokeStyle = 'rgba(23,18,38,0.35)'; ctx.lineWidth = Math.max(2, w * 0.004);
    ctx.beginPath(); ctx.moveTo(0, h * 0.68); ctx.lineTo(w, h * 0.68);
    for (let i = -3; i <= 3; i++) {
      ctx.moveTo(w * 0.5 + i * w * 0.06, h * 0.68);
      ctx.lineTo(w * 0.5 + i * w * 0.20, h);
    }
    ctx.stroke();
  },
};

// ==================== 47 ILLUSTRATED OBJECT PAINTERS ====================

const OBJECT_PAINTERS = {
  coralDome(ctx, s, it, ink) {
    const r = s * 0.85;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.fillStyle = it.color2;
    roundRect(ctx, -r * 0.92, r * 0.16, r * 1.84, r * 0.48, r * 0.12); ctx.fill(); ctx.stroke();

    ctx.fillStyle = it.color;
    ctx.beginPath();
    if (it.variant === 'pointed') {
      ctx.moveTo(-r * 0.86, r * 0.18);
      ctx.quadraticCurveTo(-r * 0.72, -r * 0.55, 0, -r * 0.95);
      ctx.quadraticCurveTo(r * 0.72, -r * 0.55, r * 0.86, r * 0.18);
    } else ctx.arc(0, r * 0.18, r * 0.86, Math.PI, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = Math.max(2, s * 0.035);
    ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.55, Math.PI * 1.15, Math.PI * 1.55); ctx.stroke();

    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.035);
    circ(ctx, 0, -r * (it.variant === 'pointed' ? 0.98 : 0.74), r * 0.14, '#ffd43b');
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(0, r * 0.62, r * 0.28, Math.PI, 0); ctx.closePath(); ctx.fill();
  },

  jellyfish(ctx, s, it, ink) {
    const r = s * 0.62;
    ctx.strokeStyle = it.color2; ctx.lineWidth = Math.max(2.2, s * 0.045);
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * r * 0.28, r * 0.05);
      ctx.bezierCurveTo(i * r * 0.42, r * 0.45, i * r * 0.14, r * 0.72, i * r * 0.3, r * 1.05); ctx.stroke();
    }
    ctx.fillStyle = it.color; ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.88, Math.PI, 0);
    ctx.quadraticCurveTo(r * 0.45, r * 0.26, 0, r * 0.12);
    ctx.quadraticCurveTo(-r * 0.45, r * 0.26, -r * 0.88, r * 0.08);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ell(ctx, -r * 0.28, -r * 0.34, r * 0.28, r * 0.16, -0.4, 'rgba(255,255,255,0.5)', false);
  },

  pearlClam(ctx, s, it, ink) {
    const r = s * 0.74;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.ellipse(0, -r * 0.16, r * 0.92, r * 0.56, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, r * 0.12, r * 0.96, r * 0.42, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    const xs = (it.count || 3) === 1 ? [0] : [-r * 0.42, 0, r * 0.42];
    for (const px of xs) {
      circ(ctx, px, r * 0.04, r * (xs.length === 1 ? 0.28 : 0.22), it.color2);
      circ(ctx, px - r * 0.07, -r * 0.03, r * 0.07, '#ffffff', false);
    }
  },

  amphora(ctx, s, it, ink) {
    const r = s * 0.68;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.beginPath(); ctx.arc(-r * 0.42, -r * 0.32, r * 0.26, Math.PI * 0.5, Math.PI * 1.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.42, -r * 0.32, r * 0.26, -Math.PI * 0.6, Math.PI * 0.5); ctx.stroke();
    ctx.fillStyle = it.color;
    ctx.beginPath();
    ctx.moveTo(-r * 0.24, -r * 0.78); ctx.lineTo(r * 0.24, -r * 0.78);
    ctx.bezierCurveTo(r * 0.72, -r * 0.28, r * 0.68, r * 0.45, r * 0.24, r * 0.80);
    ctx.lineTo(-r * 0.24, r * 0.80);
    ctx.bezierCurveTo(-r * 0.68, r * 0.45, -r * 0.72, -r * 0.28, -r * 0.24, -r * 0.78);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.46, -r * 0.08, r * 0.92, r * 0.22, it.color2);
  },

  seaTurtle(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ell(ctx, r * 0.78, -r * 0.05, r * 0.26, r * 0.20, 0, it.color2);
    ell(ctx, r * 0.22, -r * 0.56, r * 0.24, r * 0.42, 0.5, it.color2);
    ell(ctx, r * 0.22, r * 0.56, r * 0.24, r * 0.42, -0.5, it.color2);
    ell(ctx, -r * 0.54, -r * 0.36, r * 0.22, r * 0.16, -0.4, it.color2);
    ell(ctx, -r * 0.54, r * 0.36, r * 0.22, r * 0.16, 0.4, it.color2);
    ell(ctx, 0, 0, r * 0.68, r * 0.50, 0, it.color);
    ctx.fillStyle = it.color2; drawPolygon(ctx, 0, 0, r * 0.28, 6, 0); ctx.fill(); ctx.stroke();
    circ(ctx, r * 0.86, -r * 0.10, r * 0.06, ink, false);
  },

  reefBanner(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    box(ctx, -r * 0.62, -r * 0.85, r * 0.12, r * 1.75, '#ffd43b');
    ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.moveTo(-r * 0.50, -r * 0.76); ctx.lineTo(r * 0.78, -r * 0.76);
    if (it.variant === 'shield') {
      ctx.lineTo(r * 0.78, r * 0.18); ctx.lineTo(r * 0.14, r * 0.54); ctx.lineTo(-r * 0.50, r * 0.18);
    } else {
      ctx.lineTo(r * 0.44, -r * 0.26); ctx.lineTo(r * 0.78, r * 0.24); ctx.lineTo(-r * 0.50, r * 0.24);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color2; drawStar(ctx, r * 0.06, -r * 0.26, r * 0.26, r * 0.12, 5); ctx.fill(); ctx.stroke();
  },

  crestEmblem(ctx, s, it, ink) {
    const r = s * 0.68;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.045);
    circ(ctx, 0, 0, r * 0.86, it.color2);
    ctx.fillStyle = it.color;
    if (it.variant === 'crescent') {
      ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0.35, Math.PI * 2 - 0.35);
      ctx.arc(r * 0.26, 0, r * 0.44, Math.PI * 2 - 0.5, 0.5, true); ctx.closePath();
    } else if (it.variant === 'diamond') drawPolygon(ctx, 0, 0, r * 0.62, 4, 0);
    else drawStar(ctx, 0, 0, r * 0.62, r * 0.28, 8);
    ctx.fill(); ctx.stroke();
  },

  coralPillar(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.035);
    box(ctx, -r * 0.28, -r * 0.95, r * 0.56, r * 1.9, it.color);
    box(ctx, -r * 0.42, -r * 1.05, r * 0.84, r * 0.22, it.color2);
    box(ctx, -r * 0.42, r * 0.82, r * 0.84, r * 0.22, it.color2);
  },

  seaweedFan(ctx, s, it, ink) {
    const r = s * 0.68;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.035);
    for (let i = -2; i <= 2; i++) ell(ctx, i * r * 0.26, -r * 0.12, r * 0.18, r * 0.72, i * 0.25, i % 2 === 0 ? it.color : it.color2);
  },

  coralBush(ctx, s, it, ink) {
    const r = s * 0.65;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.035);
    circ(ctx, -0.45 * r, 0.15 * r, 0.42 * r, it.color2);
    circ(ctx, 0.45 * r, 0.15 * r, 0.42 * r, it.color2);
    circ(ctx, 0, -0.1 * r, 0.52 * r, it.color);
  },

  treasureChest(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.fillStyle = it.color; roundRect(ctx, -r * 0.82, -r * 0.42, r * 1.64, r * 1.0, r * 0.16); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.82, -r * 0.06, r * 1.64, r * 0.18, it.color2);
    box(ctx, -r * 0.16, -r * 0.20, r * 0.32, r * 0.42, it.color2);
  },

  glassArch(ctx, s, it, ink) {
    const r = s * 0.82;
    ctx.strokeStyle = it.color; ctx.lineWidth = Math.max(4, s * 0.08);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.75, Math.PI, 0); ctx.lineTo(r * 0.75, r * 0.9);
    ctx.moveTo(-r * 0.75, 0); ctx.lineTo(-r * 0.75, r * 0.9); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.5, s * 0.025); ctx.stroke();
  },

  gardenBush(ctx, s, it, ink) {
    const r = s * 0.70;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.035);
    for (const [px, py, pr] of [[-0.42, 0.1, 0.46], [0.42, 0.1, 0.46], [0, -0.18, 0.56]]) circ(ctx, px * r, py * r, pr * r, it.color);
    for (const [bx, by] of [[-0.32, -0.05], [0.24, -0.22], [0.1, 0.16]]) circ(ctx, bx * r, by * r, r * 0.12, it.color2, false);
  },

  terracottaPot(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    for (let i = -1; i <= 1; i++) ell(ctx, i * r * 0.34, -r * 0.42, r * 0.24, r * 0.46, i * 0.42, it.color2);
    ctx.fillStyle = it.color;
    ctx.beginPath();
    ctx.moveTo(-r * 0.58, -r * 0.08); ctx.lineTo(r * 0.58, -r * 0.08);
    ctx.lineTo(r * 0.42, r * 0.78); ctx.lineTo(-r * 0.42, r * 0.78); ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.66, -r * 0.22, r * 1.32, r * 0.20, it.color);
  },

  stainedRose(ctx, s, it, ink) {
    const r = s * 0.80;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2.2, s * 0.04);
    ctx.fillStyle = it.color;
    it.variant === 'diamond' ? drawPolygon(ctx, 0, 0, r * 0.92, 4, 0) : (ctx.beginPath(), ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2));
    ctx.fill(); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.fillStyle = i % 2 === 0 ? it.color2 : '#ffffff';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.64, a, a + Math.PI / 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    circ(ctx, 0, 0, r * 0.26, it.color);
  },

  sunflower(ctx, s, it, ink) {
    const r = s * 0.66;
    const c = it.count || 3;
    const offs = c === 1 ? [[0, 0, 1.15]] : c === 2 ? [[-0.36, 0.08, 0.85], [0.36, -0.06, 0.9]] : [[-0.48, 0.14, 0.72], [0.48, 0.14, 0.72], [0, -0.18, 0.86]];
    for (const [ox, oy, sc] of offs) {
      const fx = ox * r, fy = oy * r, fr = r * 0.56 * sc;
      ctx.strokeStyle = '#2b9348'; ctx.lineWidth = Math.max(3, s * 0.05);
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, r * 0.92); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.6, s * 0.032);
      ctx.fillStyle = it.color; drawStar(ctx, fx, fy, fr, fr * 0.58, 10); ctx.fill(); ctx.stroke();
      circ(ctx, fx, fy, fr * 0.42, it.color2);
    }
  },

  butterfly(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    if (it.variant === 'folded') ell(ctx, r * 0.34, -r * 0.15, r * 0.42, r * 0.62, 0.3, it.color);
    else {
      for (const d of [-1, 1]) {
        ell(ctx, d * r * 0.46, -r * 0.24, r * 0.48, r * 0.36, d * -0.35, it.color);
        ell(ctx, d * r * 0.38, r * 0.32, r * 0.36, r * 0.28, d * 0.35, it.color);
      }
    }
    ell(ctx, 0, 0, r * 0.12, r * 0.56, 0, it.color2);
  },

  koiFountain(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2.5, s * 0.045);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.75); ctx.quadraticCurveTo(-r * 0.55, -r * 0.85, -r * 0.62, r * 0.18);
    ctx.moveTo(0, -r * 0.75); ctx.quadraticCurveTo(r * 0.55, -r * 0.85, r * 0.62, r * 0.18); ctx.stroke();

    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    if (it.variant === 'chalice') {
      ctx.fillStyle = it.color2;
      ctx.beginPath(); ctx.moveTo(-r * 0.38, -r * 0.35); ctx.lineTo(r * 0.38, -r * 0.35);
      ctx.lineTo(r * 0.16, r * 0.32); ctx.lineTo(-r * 0.16, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      box(ctx, -r * 0.18, -r * 0.62, r * 0.36, r * 0.90, it.color2);
      box(ctx, -r * 0.48, -r * 0.30, r * 0.96, r * 0.18, it.color2);
    }
    ell(ctx, 0, r * 0.32, r * 0.92, r * 0.34, 0, it.color);
  },

  gardenLantern(ctx, s, it, ink) {
    const r = s * 0.68;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.95); ctx.lineTo(0, -r * 0.55); ctx.stroke();
    ctx.fillStyle = it.color2;
    ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 0.36); ctx.lineTo(0, -r * 0.66); ctx.lineTo(r * 0.55, -r * 0.36); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color; roundRect(ctx, -r * 0.42, -r * 0.36, r * 0.84, r * 0.96, r * 0.18); ctx.fill(); ctx.stroke();
    circ(ctx, 0, r * 0.12, r * 0.22, 'rgba(255,255,255,0.65)', false);
  },

  stationPillar(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036);
    box(ctx, -r * 0.22, -r, r * 0.44, r * 2, it.color);
    box(ctx, -r * 0.34, -r * 0.52, r * 0.68, r * 0.18, it.color2);
  },

  platformBench(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.036);
    box(ctx, -r * 0.85, -r * 0.22, r * 1.7, r * 0.28, it.color);
    box(ctx, -r * 0.85, r * 0.12, r * 1.7, r * 0.22, it.color);
    box(ctx, -r * 0.72, r * 0.34, r * 0.16, r * 0.32, it.color2, false);
    box(ctx, r * 0.56, r * 0.34, r * 0.16, r * 0.32, it.color2, false);
  },

  locomotive(ctx, s, it, ink) {
    const r = s * 0.85;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2.2, s * 0.036);
    circ(ctx, -r * 0.58, -r * 0.78, r * 0.20, 'rgba(255,250,235,0.85)', false);
    circ(ctx, -r * 0.34, -r * 0.88, r * 0.24, 'rgba(255,250,235,0.85)', false);
    ctx.fillStyle = it.color;
    roundRect(ctx, -r * 0.92, -r * 0.24, r * 1.24, r * 0.64, r * 0.12); ctx.fill(); ctx.stroke();
    roundRect(ctx, r * 0.16, -r * 0.62, r * 0.72, r * 1.02, r * 0.10); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.72, -r * 0.66, r * 0.24, r * 0.44, '#2b3252');
    box(ctx, -r * 0.92, r * 0.02, r * 1.80, r * 0.14, it.color2, false);
    box(ctx, r * 0.30, -r * 0.48, r * 0.42, r * 0.34, it.color2);
    for (const wx of [-0.62, -0.14, 0.38, 0.72]) {
      circ(ctx, wx * r, r * 0.44, r * 0.20, it.color2);
      circ(ctx, wx * r, r * 0.44, r * 0.07, ink, false);
    }
  },

  stationClock(ctx, s, it, ink) {
    const r = s * 0.76;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2.2, s * 0.042);
    circ(ctx, 0, 0, r * 0.92, it.color2);
    circ(ctx, 0, 0, r * 0.74, it.color);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56);
      ctx.lineTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68); ctx.stroke();
    }
    ctx.lineWidth = Math.max(3, s * 0.055);
    ctx.beginPath(); ctx.moveTo(0, 0);
    if (it.variant === 'four') { ctx.lineTo(r * 0.38, r * 0.24); ctx.moveTo(0, 0); ctx.lineTo(r * 0.05, r * 0.54); }
    else { ctx.lineTo(-r * 0.38, -r * 0.26); ctx.moveTo(0, 0); ctx.lineTo(r * 0.44, -r * 0.34); }
    ctx.stroke();
  },

  semaphore(ctx, s, it, ink) {
    const r = s * 0.74;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    box(ctx, -r * 0.12, -r * 0.85, r * 0.24, r * 1.75, '#2b3252');
    ctx.save(); ctx.translate(0, -r * 0.42); ctx.rotate(it.angle || -0.35);
    ctx.fillStyle = it.color; roundRect(ctx, -r * 0.12, -r * 0.16, r * 0.96, r * 0.32, r * 0.08); ctx.fill(); ctx.stroke();
    box(ctx, r * 0.42, -r * 0.16, r * 0.18, r * 0.32, it.color2, false);
    ctx.restore();
  },

  suitcaseStack(ctx, s, it, ink) {
    const r = s * 0.72;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    for (let i = 0; i < (it.count || 3); i++) {
      const wb = r * (1.45 - i * 0.22), hb = r * 0.42, yb = r * 0.46 - i * hb * 0.98;
      ctx.fillStyle = i % 2 === 0 ? it.color : it.color2;
      roundRect(ctx, -wb / 2, yb, wb, hb, r * 0.08); ctx.fill(); ctx.stroke();
      box(ctx, -wb * 0.28, yb, wb * 0.10, hb, '#ffd166', false);
      box(ctx, wb * 0.18, yb, wb * 0.10, hb, '#ffd166', false);
    }
  },

  sandDome(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036);
    ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.arc(0, r * 0.22, r * 0.78, Math.PI, 0);
    ctx.lineTo(r * 0.78, r * 0.78); ctx.lineTo(-r * 0.78, r * 0.78); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color2; ctx.beginPath(); ctx.arc(0, r * 0.78, r * 0.28, Math.PI, 0); ctx.closePath(); ctx.fill();
  },

  duneCactus(ctx, s, it, ink) {
    const r = s * 0.65;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.036); ctx.fillStyle = it.color;
    for (const [x, y, w, h, rad] of [[-0.18, -0.72, 0.36, 1.44, 0.16], [-0.62, -0.30, 0.44, 0.24, 0.10], [0.18, -0.10, 0.44, 0.24, 0.10]]) {
      roundRect(ctx, x * r, y * r, w * r, h * r, rad * r); ctx.fill(); ctx.stroke();
    }
  },

  ringedPlanet(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    if (it.variant === 'crescent') {
      ctx.fillStyle = it.color;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0.4, Math.PI * 2 - 0.4);
      ctx.arc(r * 0.32, 0, r * 0.56, Math.PI * 2 - 0.6, 0.6, true); ctx.closePath(); ctx.fill(); ctx.stroke();
      return;
    }
    ctx.strokeStyle = it.color2; ctx.lineWidth = Math.max(4, s * 0.09);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.15, r * 0.34, -0.28, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    circ(ctx, 0, 0, r * 0.64, it.color);
    ctx.strokeStyle = it.color2; ctx.lineWidth = Math.max(4, s * 0.09);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.15, r * 0.34, -0.28, 0, Math.PI); ctx.stroke();
  },

  telescope(ctx, s, it, ink) {
    const r = s * 0.76;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2.4, s * 0.045);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(-r * 0.52, r * 0.82);
    ctx.moveTo(0, 0); ctx.lineTo(r * 0.52, r * 0.82);
    ctx.moveTo(0, 0); ctx.lineTo(0, r * 0.86); ctx.stroke();
    ctx.save(); ctx.rotate(it.angle || -0.45);
    ctx.fillStyle = it.color;
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, -r * 0.14); ctx.lineTo(r * 0.74, -r * 0.28);
    ctx.lineTo(r * 0.74, r * 0.28); ctx.lineTo(-r * 0.68, r * 0.14); ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, r * 0.62, -r * 0.30, r * 0.18, r * 0.60, it.color2);
    ctx.restore();
  },

  starLantern(ctx, s, it, ink) {
    const r = s * 0.70;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.95); ctx.lineTo(0, -r * 0.62); ctx.stroke();
    ctx.fillStyle = it.color; drawStar(ctx, 0, 0, r * 0.76, r * 0.36, 6); ctx.fill(); ctx.stroke();
    circ(ctx, 0, 0, r * 0.28, it.color2);
  },

  astrolabe(ctx, s, it, ink) {
    const r = s * 0.76;
    ctx.strokeStyle = it.color; ctx.lineWidth = Math.max(3.5, s * 0.065);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.80, 0, Math.PI * 2); ctx.stroke();
    if (it.variant === 'compass') {
      ctx.fillStyle = it.color2; ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036);
      drawStar(ctx, 0, 0, r * 0.68, r * 0.22, 4); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.80, r * 0.34, 0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.80, r * 0.34, -0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036);
      circ(ctx, 0, 0, r * 0.26, it.color2);
    }
  },

  cloudPuff(ctx, s, it) {
    const r = s * 0.76;
    for (const [cx, cy, cr] of [[-0.48, 0.10, 0.42], [0.48, 0.12, 0.40], [0, -0.10, 0.54]]) circ(ctx, cx * r, cy * r, cr * r, it.color, false);
  },

  skyIsland(ctx, s, it, ink) {
    const r = s * 0.85;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036);
    ctx.fillStyle = it.color2;
    ctx.beginPath();
    ctx.moveTo(-r * 0.92, -r * 0.08); ctx.lineTo(r * 0.92, -r * 0.08);
    ctx.lineTo(r * 0.36, r * 0.66); ctx.lineTo(0, r * 0.86); ctx.lineTo(-r * 0.46, r * 0.58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ell(ctx, 0, -r * 0.10, r * 0.96, r * 0.28, 0, it.color);
  },

  hotAirBalloon(ctx, s, it, ink) {
    const r = s * 0.82;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.038);
    ctx.beginPath(); ctx.moveTo(-r * 0.24, r * 0.36); ctx.lineTo(-r * 0.18, r * 0.62);
    ctx.moveTo(r * 0.24, r * 0.36); ctx.lineTo(r * 0.18, r * 0.62); ctx.stroke();
    ctx.fillStyle = '#b07d4f'; roundRect(ctx, -r * 0.24, r * 0.60, r * 0.48, r * 0.30, r * 0.06); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.arc(0, -r * 0.22, r * 0.68, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(r * 0.26, r * 0.38); ctx.lineTo(-r * 0.26, r * 0.38); ctx.closePath(); ctx.fill(); ctx.stroke();
    ell(ctx, 0, -r * 0.18, r * 0.26, r * 0.66, 0, it.color2);
  },

  windmill(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.moveTo(-r * 0.34, -r * 0.56); ctx.lineTo(r * 0.34, -r * 0.56);
    ctx.lineTo(r * 0.50, r * 0.78); ctx.lineTo(-r * 0.50, r * 0.78); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color2; ctx.beginPath(); ctx.arc(0, -r * 0.56, r * 0.36, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    const blades = it.variant === 'six' ? 6 : 4;
    ctx.save(); ctx.translate(0, -r * 0.34);
    for (let i = 0; i < blades; i++) {
      ctx.rotate((Math.PI * 2) / blades);
      box(ctx, -r * 0.09, 0, r * 0.18, r * 0.78, it.color2);
    }
    circ(ctx, 0, 0, r * 0.14, '#ffd93d');
    ctx.restore();
  },

  skyship(ctx, s, it, ink) {
    const r = s * 0.80;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.038);
    ctx.fillStyle = '#8d5524'; roundRect(ctx, -r * 0.38, r * 0.32, r * 0.76, r * 0.28, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color2;
    ctx.beginPath(); ctx.moveTo(-r * 0.72, -r * 0.12); ctx.lineTo(-r * 1.06, -r * 0.44); ctx.lineTo(-r * 0.96, r * 0.20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ell(ctx, 0, -r * 0.12, r * 0.92, r * 0.44, 0, it.color);
    box(ctx, -r * 0.84, -r * 0.20, r * 1.68, r * 0.16, it.color2);
  },

  lighthouse(ctx, s, it, ink) {
    const r = s * 0.82;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.038);
    ctx.fillStyle = it.color2;
    ctx.beginPath(); ctx.moveTo(-r * 0.28, -r * 0.56); ctx.lineTo(r * 0.28, -r * 0.56);
    ctx.lineTo(r * 0.48, r * 0.82); ctx.lineTo(-r * 0.48, r * 0.82); ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.34, -r * 0.24, r * 0.68, r * 0.26, it.color, false);
    box(ctx, -r * 0.42, r * 0.26, r * 0.84, r * 0.28, it.color, false);
    box(ctx, -r * 0.24, -r * 0.82, r * 0.48, r * 0.26, '#ffe066');
    ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.moveTo(-r * 0.34, -r * 0.82); ctx.lineTo(0, -r * 1.05); ctx.lineTo(r * 0.34, -r * 0.82); ctx.closePath(); ctx.fill(); ctx.stroke();
  },

  crystalArch(ctx, s, it, ink) {
    const r = s * 0.80;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036); ctx.fillStyle = it.color;
    ctx.beginPath(); ctx.moveTo(-r * 0.32, r * 0.9); ctx.lineTo(-r * 0.26, -r * 0.85);
    ctx.lineTo(0, -r * 1.05); ctx.lineTo(r * 0.26, -r * 0.85); ctx.lineTo(r * 0.32, r * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.08, -r * 0.72, r * 0.16, r * 1.35, it.color2, false);
  },

  runeStone(ctx, s, it, ink) {
    const r = s * 0.68;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.8, s * 0.036);
    ctx.fillStyle = it.color; drawPolygon(ctx, 0, 0, r * 0.65, 6, Math.PI / 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = it.color2; drawPolygon(ctx, 0, 0, r * 0.28, 4, 0); ctx.fill();
  },

  crystalCluster(ctx, s, it, ink) {
    const r = s * 0.82;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.038);
    for (const [sx, sy, rot, sc] of [[-0.44, 0.22, -0.35, 0.66], [0.44, 0.22, 0.35, 0.66], [0, 0.02, 0, 0.94]]) {
      ctx.save(); ctx.translate(sx * r, sy * r); ctx.rotate(rot);
      ctx.fillStyle = it.color;
      ctx.beginPath(); ctx.moveTo(0, -r * sc); ctx.lineTo(r * 0.28 * sc, -r * 0.35 * sc);
      ctx.lineTo(r * 0.22 * sc, r * 0.55 * sc); ctx.lineTo(-r * 0.22 * sc, r * 0.55 * sc);
      ctx.lineTo(-r * 0.28 * sc, -r * 0.35 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = it.color2; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.moveTo(0, -r * sc); ctx.lineTo(r * 0.28 * sc, -r * 0.35 * sc); ctx.lineTo(0, r * 0.55 * sc); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  },

  minecart(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    const xs = (it.count || 3) === 1 ? [0] : [-0.42, 0, 0.42];
    for (const ox of xs) { ctx.fillStyle = it.color; drawPolygon(ctx, ox * r, -r * 0.32, r * 0.28, 5); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#3c2a5e';
    ctx.beginPath(); ctx.moveTo(-r * 0.84, -r * 0.20); ctx.lineTo(r * 0.84, -r * 0.20);
    ctx.lineTo(r * 0.62, r * 0.48); ctx.lineTo(-r * 0.62, r * 0.48); ctx.closePath(); ctx.fill(); ctx.stroke();
    box(ctx, -r * 0.74, 0, r * 1.48, r * 0.14, it.color2, false);
    circ(ctx, -0.42 * r, r * 0.58, r * 0.20, '#ffd166');
    circ(ctx, 0.42 * r, r * 0.58, r * 0.20, '#ffd166');
  },

  prismObelisk(ctx, s, it, ink) {
    const r = s * 0.80;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    if (it.variant === 'stepped') {
      box(ctx, -r * 0.54, r * 0.26, r * 1.08, r * 0.56, it.color);
      box(ctx, -r * 0.36, -r * 0.30, r * 0.72, r * 0.56, it.color);
      box(ctx, -r * 0.18, -r * 0.82, r * 0.36, r * 0.52, it.color2);
    } else {
      ctx.fillStyle = it.color;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.96); ctx.lineTo(r * 0.44, -r * 0.42);
      ctx.lineTo(r * 0.52, r * 0.82); ctx.lineTo(-r * 0.52, r * 0.82); ctx.lineTo(-r * 0.44, -r * 0.42); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = it.color2;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.96); ctx.lineTo(r * 0.44, -r * 0.42); ctx.lineTo(0, r * 0.82); ctx.closePath(); ctx.fill();
    }
  },

  brassColumn(ctx, s, it, ink) {
    const r = s * 0.78;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.036);
    box(ctx, -r * 0.24, -r * 0.95, r * 0.48, r * 1.9, it.color);
    box(ctx, -r * 0.36, -r * 0.20, r * 0.72, r * 0.16, it.color2, false);
    box(ctx, -r * 0.36, r * 0.34, r * 0.72, r * 0.16, it.color2, false);
  },

  brassGear(ctx, s, it, ink) {
    const r = s * 0.76;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.fillStyle = it.color; drawStar(ctx, 0, 0, r * 0.92, r * 0.68, 10); ctx.fill(); ctx.stroke();
    circ(ctx, 0, 0, r * 0.40, it.color2);
    circ(ctx, 0, 0, r * 0.18, '#141226', false);
  },

  eclipseDial(ctx, s, it, ink) {
    const r = s * 0.82;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2.2, s * 0.04);
    ctx.fillStyle = it.color; drawStar(ctx, 0, 0, r * 0.98, r * 0.74, 14); ctx.fill(); ctx.stroke();
    circ(ctx, it.variant === 'crescent' ? r * 0.22 : 0, 0, r * 0.56, it.color2);
    ctx.strokeStyle = it.color; ctx.lineWidth = Math.max(2, s * 0.04);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.64, 0, Math.PI * 2); ctx.stroke();
  },

  mechOwl(ctx, s, it, ink) {
    const r = s * 0.74;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    ell(ctx, 0, r * 0.10, r * 0.56, r * 0.70, 0, it.color);
    ctx.fillStyle = it.color;
    for (const d of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(d * r * 0.42, -r * 0.36); ctx.lineTo(d * r * 0.54, -r * 0.82); ctx.lineTo(d * r * 0.12, -r * 0.54); ctx.closePath(); ctx.fill(); ctx.stroke();
      circ(ctx, d * 0.22 * r, -r * 0.18, r * 0.20, '#ffffff');
      circ(ctx, d * 0.22 * r, -r * 0.18, r * 0.09, it.color2, false);
    }
    ctx.fillStyle = it.color2;
    ctx.beginPath(); ctx.moveTo(-r * 0.12, 0); ctx.lineTo(r * 0.12, 0); ctx.lineTo(0, r * 0.22); ctx.closePath(); ctx.fill(); ctx.stroke();
  },

  pendulum(ctx, s, it, ink) {
    const r = s * 0.80;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2.2, s * 0.042);
    circ(ctx, 0, -r * 0.74, r * 0.16, it.color2);
    ctx.save(); ctx.translate(0, -r * 0.74); ctx.rotate(it.angle || -0.35);
    ctx.strokeStyle = it.color; ctx.lineWidth = Math.max(3.5, s * 0.06);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r * 1.25); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.04);
    circ(ctx, 0, r * 1.25, r * 0.34, it.color);
    circ(ctx, 0, r * 1.25, r * 0.14, it.color2, false);
    ctx.restore();
  },
};

function paintItem(ctx, w, h, item, ink) {
  const painter = OBJECT_PAINTERS[item.kind];
  if (!painter) return;
  const minDim = Math.min(w, h);
  ctx.save();
  ctx.translate(item.x * w, item.y * h);
  if (item.flip) ctx.scale(-1, 1);
  ctx.shadowColor = 'rgba(10,14,28,0.32)';
  ctx.shadowBlur = Math.max(4, minDim * 0.015);
  ctx.shadowOffsetY = Math.max(2, minDim * 0.008);
  painter(ctx, (item.size || 0.11) * minDim, item, ink);
  ctx.restore();
}

// ==================== HOLLOW GOLD RESTORATION SEALS & OVERLAYS ====================

function paintHollowGoldRing(ctx, w, h, diff, scaleMul, animProgress) {
  const minDim = Math.min(w, h);
  const cx = diff.x * w;
  const cy = diff.y * h;
  const pop = animProgress < 1 ? 1 + Math.sin(animProgress * Math.PI) * 0.18 : 1;
  const r = Math.max(diff.r * 1.12, 0.088) * minDim * scaleMul * pop;
  const ringThick = Math.max(4.5, minDim * 0.019 * scaleMul);

  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(12,16,30,0.88)';
  ctx.lineWidth = ringThick + Math.max(4, minDim * 0.012);
  ctx.stroke();

  ctx.strokeStyle = '#ffbe0b'; ctx.lineWidth = ringThick; ctx.stroke();
  ctx.strokeStyle = '#fff5bd'; ctx.lineWidth = Math.max(1.8, ringThick * 0.32); ctx.stroke();

  const tickDist = r + ringThick * 0.65;
  const tickSize = Math.max(3.5, minDim * 0.012 * scaleMul);
  ctx.fillStyle = '#ffe066'; ctx.strokeStyle = '#121626'; ctx.lineWidth = Math.max(1.5, minDim * 0.004);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    drawPolygon(ctx, cx + Math.cos(a) * tickDist, cy + Math.sin(a) * tickDist, tickSize, 4, 0);
    ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function paintHintBeacon(ctx, w, h, diff, nowMs) {
  const minDim = Math.min(w, h);
  const pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.008);
  const r = (Math.max(diff.r * 1.15, 0.095) + pulse * 0.022) * minDim;

  ctx.save();
  ctx.setLineDash([Math.max(8, minDim * 0.028), Math.max(5, minDim * 0.016)]);
  ctx.lineDashOffset = -(nowMs * 0.04);
  ctx.beginPath(); ctx.arc(diff.x * w, diff.y * h, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(12,18,34,0.85)'; ctx.lineWidth = Math.max(7, minDim * 0.024); ctx.stroke();
  ctx.strokeStyle = '#00f5d4'; ctx.lineWidth = Math.max(4, minDim * 0.013); ctx.stroke();
  ctx.restore();
}

function paintWrongMarks(ctx, w, h, marks, nowMs) {
  const minDim = Math.min(w, h);
  const arm = minDim * 0.036;
  for (const m of marks) {
    const age = nowMs - m.ts;
    if (age > 950) continue;
    const cx = m.x * w, cy = m.y * h;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age / 950);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - arm, cy - arm); ctx.lineTo(cx + arm, cy + arm);
    ctx.moveTo(cx + arm, cy - arm); ctx.lineTo(cx - arm, cy + arm);
    ctx.strokeStyle = 'rgba(15,10,20,0.85)'; ctx.lineWidth = Math.max(7, minDim * 0.024); ctx.stroke();
    ctx.strokeStyle = '#ff3355'; ctx.lineWidth = Math.max(4, minDim * 0.013); ctx.stroke();
    ctx.restore();
  }
}

export function getRegisteredObjectKinds() {
  return Object.keys(OBJECT_PAINTERS);
}

export function renderSceneCanvas(canvas, blueprint, side, state, nowMs = performance.now()) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !canvas.width || !canvas.height) return;
  const { width: w, height: h } = canvas;
  const { world, scene, props, diffs } = blueprint;
  const rand = mulberry32(scene.seed * 7919 + 17);

  ctx.clearRect(0, 0, w, h);
  WORLD_PAINTERS[world.id]?.(ctx, w, h, world.palette, rand);

  for (const prop of props) paintItem(ctx, w, h, prop, world.palette.ink);
  for (const diff of diffs) {
    const drawable = resolveDiffDrawable(diff, side);
    if (drawable) paintItem(ctx, w, h, drawable, world.palette.ink);
  }

  ctx.save();
  ctx.strokeStyle = 'rgba(255,224,130,0.45)';
  ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.008);
  ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
  ctx.restore();

  if (state.hintDiffId) {
    const hd = diffs.find((d) => d.id === state.hintDiffId && !state.foundIds.has(d.id));
    if (hd) paintHintBeacon(ctx, w, h, hd, nowMs);
  }

  const ringScale = state.ringScale || 1.0;
  for (const diff of diffs) {
    if (state.foundIds.has(diff.id)) {
      const ts = state.foundTimestamps?.get(diff.id) ?? 0;
      paintHollowGoldRing(ctx, w, h, diff, ringScale, ts ? Math.min(1, (nowMs - ts) / 380) : 1);
    }
  }

  if (state.wrongMarks?.length) {
    const sideMarks = state.wrongMarks.filter((m) => m.side === side);
    if (sideMarks.length) paintWrongMarks(ctx, w, h, sideMarks, nowMs);
  }
}

export function renderWorldEmblem(canvas, world) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width: w, height: h } = canvas;
  const pal = world.palette;
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, pal.skyTop); g.addColorStop(1, pal.skyBottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = pal.ground; ctx.fillRect(0, h * 0.72, w, h * 0.28);
  paintItem(ctx, w, h, { kind: world.emblemKind, x: 0.5, y: 0.50, size: 0.44, color: pal.accent, color2: pal.accent2, variant: 'a' }, pal.ink);
}
