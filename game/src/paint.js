'use strict';
/* Shared painting helpers. Every scene is drawn in a 640x480 coordinate space,
   twice per level: once plain (left) and once with a set of difference ids
   switched on (right). Same code, same layout — only the toggled details move. */
const Paint = (() => {
  function skyGradient(c, top, mid, bottom, horizon) {
    const g = c.createLinearGradient(0, 0, 0, horizon || 480);
    g.addColorStop(0, top);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, bottom);
    c.fillStyle = g;
    c.fillRect(0, 0, 640, 480);
  }

  function rr(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }

  function fillRR(c, x, y, w, h, r, color) {
    rr(c, x, y, w, h, r);
    c.fillStyle = color;
    c.fill();
  }

  function circle(c, x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function ellipse(c, x, y, rx, ry, color, rot) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function poly(c, points, color) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  function line(c, x1, y1, x2, y2, color, width) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.strokeStyle = color;
    c.lineWidth = width || 2;
    c.lineCap = 'round';
    c.stroke();
  }

  function cloud(c, x, y, s, color) {
    c.fillStyle = color;
    const blobs = [[0, 0, 30], [-30, 6, 22], [30, 6, 24], [-12, -12, 24], [16, -10, 20]];
    for (const [dx, dy, r] of blobs) {
      c.beginPath();
      c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
      c.fill();
    }
    c.fillRect(x - 44 * s, y, 88 * s, 14 * s);
  }

  function bird(c, x, y, s, color) {
    c.strokeStyle = color;
    c.lineWidth = 2.4 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 11 * s, y);
    c.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
    c.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
    c.stroke();
  }

  function pineTree(c, x, baseY, h, dark, light, snow) {
    fillRR(c, x - 4, baseY - h * 0.16, 8, h * 0.16, 3, '#6b4a2f');
    const tiers = 3;
    for (let i = 0; i < tiers; i++) {
      const w = h * (0.52 - i * 0.11);
      const topY = baseY - h * (0.32 + i * 0.26);
      const botY = baseY - h * (0.08 + i * 0.26);
      poly(c, [[x - w / 2, botY], [x + w / 2, botY], [x, topY]], i % 2 ? light : dark);
      if (snow) {
        poly(c, [[x - w * 0.22, botY - (botY - topY) * 0.55],
                 [x + w * 0.22, botY - (botY - topY) * 0.55],
                 [x, topY]], 'rgba(255,255,255,0.9)');
      }
    }
  }

  function roundTree(c, x, baseY, s, greens) {
    fillRR(c, x - 5 * s, baseY - 46 * s, 10 * s, 46 * s, 4 * s, '#6b4a2f');
    const blobs = [[0, -78, 38], [-32, -58, 28], [32, -58, 28], [-14, -96, 28], [18, -94, 26]];
    blobs.forEach(([dx, dy, r], i) => circle(c, x + dx * s, baseY + dy * s, r * s, greens[i % greens.length]));
  }

  function star(c, x, y, r, color, points) {
    const n = points || 5;
    c.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const rad = i % 2 === 0 ? r : r * 0.45;
      const a = -Math.PI / 2 + (i * Math.PI) / n;
      const px = x + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  function sparkle(c, x, y, r, color) {
    poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y],
             [x + r * 0.28, y + r * 0.28], [x, y + r],
             [x - r * 0.28, y + r * 0.28], [x - r, y],
             [x - r * 0.28, y - r * 0.28]], color);
  }

  function glow(c, x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  function text(c, str, x, y, size, color, align, weight) {
    c.fillStyle = color;
    c.font = (weight || 700) + ' ' + size + 'px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
    c.textAlign = align || 'center';
    c.textBaseline = 'middle';
    c.fillText(str, x, y);
  }

  function shadowEllipse(c, x, y, rx, ry) {
    ellipse(c, x, y, rx, ry, 'rgba(40,25,10,0.18)');
  }

  /* Deterministic pseudo-random from a seed, so both panels scatter identically. */
  function seeded(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  return { skyGradient, rr, fillRR, circle, ellipse, poly, line, cloud, bird,
           pineTree, roundTree, star, sparkle, glow, text, shadowEllipse, seeded };
})();
