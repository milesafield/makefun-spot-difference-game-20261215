'use strict';
/* Scenes 1-2. Each painter takes (ctx, diffs) where diffs is a Set of the
   difference ids switched on for the right-hand panel (empty for the left). */
const ScenesA = (() => {
  const P = Paint;

  /* ---------------- Level 1: sunset lighthouse ---------------- */
  function paintLighthouse(c, d) {
    P.skyGradient(c, '#7ec8e3', '#f9d976', '#ffb27d', 300);
    // sun with halo
    P.glow(c, 108, 108, 92, 'rgba(255,214,120,0.75)');
    P.circle(c, 108, 108, 40, '#ffd94d');
    P.circle(c, 108, 108, 33, '#ffe98a');
    // clouds (one vanishes on the right)
    if (!d.has('cloud')) P.cloud(c, 238, 66, 0.85, 'rgba(255,251,240,0.95)');
    P.cloud(c, 438, 52, 0.7, 'rgba(255,246,230,0.92)');
    P.cloud(c, 352, 118, 0.5, 'rgba(255,240,220,0.85)');
    P.cloud(c, 70, 196, 0.55, 'rgba(255,238,214,0.8)');
    P.bird(c, 300, 150, 1, '#5b4a3a');
    P.bird(c, 338, 168, 0.8, '#5b4a3a');
    P.bird(c, 178, 168, 0.9, '#6b5540');
    // distant headland
    P.poly(c, [[0, 268], [90, 238], [190, 262], [250, 282], [0, 292]], '#8fb8a8');
    // sea
    const sea = c.createLinearGradient(0, 272, 0, 392);
    sea.addColorStop(0, '#3fa7c4');
    sea.addColorStop(1, '#1f7a9e');
    c.fillStyle = sea;
    c.fillRect(0, 272, 640, 122);
    // sun glitter path
    const rnd = P.seeded(41);
    c.fillStyle = 'rgba(255,224,140,0.75)';
    for (let i = 0; i < 26; i++) {
      const y = 282 + rnd() * 100;
      const w = 12 + rnd() * 34 * ((y - 272) / 120);
      c.fillRect(108 - w / 2 + (rnd() - 0.5) * 46, y, w, 3);
    }
    // wave caps
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 2.4;
    c.lineCap = 'round';
    const waves = [[300, 306], [392, 330], [250, 352], [452, 302], [120, 330], [540, 352], [330, 376]];
    for (const [x, y] of waves) {
      c.beginPath();
      c.moveTo(x - 18, y);
      c.quadraticCurveTo(x - 6, y - 6, x + 4, y);
      c.quadraticCurveTo(x + 12, y + 5, x + 20, y - 1);
      c.stroke();
    }
    // sailboat (sail changes colour)
    P.shadowEllipse(c, 212, 340, 44, 7);
    P.poly(c, [[176, 322], [250, 322], [236, 340], [190, 340]], '#8a5a33');
    P.fillRR(c, 176, 316, 74, 8, 3, '#a9713f');
    P.line(c, 213, 316, 213, 252, '#6b4a2f', 4);
    P.poly(c, [[218, 258], [218, 312], [252, 312]], d.has('sail') ? '#f2704d' : '#fff6e0');
    P.poly(c, [[208, 266], [208, 312], [182, 312]], '#f9d976');
    P.poly(c, [[213, 252], [213, 240], [230, 246]], '#d94f30');
    // rocks under the lighthouse
    P.poly(c, [[428, 394], [470, 348], [540, 340], [606, 366], [640, 394]], '#7d7468');
    P.poly(c, [[470, 394], [512, 356], [576, 362], [610, 394]], '#948a7a');
    P.ellipse(c, 500, 386, 34, 12, '#6e6455');
    // lighthouse tower with bands (middle band changes colour)
    const towerX = 512;
    const bands = ['#fff6e0', '#d94f30', '#fff6e0', '#d94f30', '#fff6e0'];
    for (let i = 0; i < 5; i++) {
      const yTop = 150 + i * 40;
      const wTop = 30 + i * 3.2;
      const wBot = 30 + (i + 1) * 3.2;
      let color = bands[i];
      if (i === 1 && d.has('stripe')) color = '#1f9e8f';
      P.poly(c, [[towerX - wTop, yTop], [towerX + wTop, yTop],
                 [towerX + wBot, yTop + 40], [towerX - wBot, yTop + 40]], color);
    }
    P.fillRR(c, towerX - 13, 286, 26, 44, 10, '#5b3a22');       // door
    P.circle(c, towerX + 6, 310, 3, '#ffd94d');
    P.fillRR(c, towerX - 10, 196, 20, 26, 8, '#2b4a5e');        // window
    P.fillRR(c, towerX - 7, 199, 14, 20, 6, '#bfe8f5');
    // gallery + lamp room + roof
    P.fillRR(c, towerX - 40, 138, 80, 13, 5, '#37474f');
    for (let i = 0; i < 7; i++) P.fillRR(c, towerX - 36 + i * 12, 122, 4, 17, 2, '#37474f');
    P.glow(c, towerX, 112, 54, 'rgba(255,230,150,0.8)');
    P.fillRR(c, towerX - 24, 94, 48, 36, 6, '#ffe9a8');
    P.fillRR(c, towerX - 24, 94, 48, 36, 6, 'rgba(255,255,255,0)');
    c.strokeStyle = '#37474f';
    c.lineWidth = 4;
    P.rr(c, towerX - 24, 94, 48, 36, 6);
    c.stroke();
    P.line(c, towerX, 94, towerX, 130, '#37474f', 3);
    P.poly(c, [[towerX - 32, 96], [towerX + 32, 96], [towerX, 62]], '#d94f30');
    P.circle(c, towerX, 58, 6, '#37474f');
    // keeper's cottage
    P.fillRR(c, 368, 318, 74, 48, 4, '#fff2d9');
    P.poly(c, [[360, 320], [450, 320], [405, 288]], '#b5533c');
    P.fillRR(c, 396, 334, 20, 32, 3, '#6b4a2f');
    P.fillRR(c, 376, 330, 16, 16, 3, '#ffd94d');
    P.fillRR(c, 420, 330, 16, 16, 3, '#bfe8f5');
    // sand
    const sand = c.createLinearGradient(0, 388, 0, 480);
    sand.addColorStop(0, '#f7dc9f');
    sand.addColorStop(1, '#eec27c');
    c.fillStyle = sand;
    c.fillRect(0, 388, 640, 92);
    c.fillStyle = 'rgba(255,255,255,0.85)';
    c.beginPath();
    c.moveTo(0, 388);
    for (let x = 0; x <= 640; x += 40) c.quadraticCurveTo(x + 20, 380, x + 40, 388);
    c.lineTo(640, 398);
    c.lineTo(0, 398);
    c.closePath();
    c.fill();
    // beach umbrella (canopy changes colour)
    P.shadowEllipse(c, 140, 452, 62, 9);
    P.line(c, 128, 448, 142, 372, '#8a5a33', 5);
    const umbA = d.has('umbrella') ? '#2f7fc4' : '#d94f30';
    for (let i = 0; i < 6; i++) {
      const a1 = Math.PI + (i * Math.PI) / 6;
      const a2 = Math.PI + ((i + 1) * Math.PI) / 6;
      c.beginPath();
      c.moveTo(142, 368);
      c.arc(142, 368, 66, a1, a2);
      c.closePath();
      c.fillStyle = i % 2 ? '#fff6e0' : umbA;
      c.fill();
    }
    P.circle(c, 142, 364, 5, '#8a5a33');
    // towel, bucket, starfish, shells
    P.poly(c, [[62, 452], [150, 452], [162, 472], [74, 472]], '#4fae9c');
    P.poly(c, [[86, 452], [104, 452], [112, 472], [94, 472]], '#fff6e0');
    P.poly(c, [[196, 430], [226, 430], [221, 456], [201, 456]], '#f2a65a');
    P.fillRR(c, 193, 424, 36, 9, 4, '#d94f30');
    P.star(c, 268, 452, 15, '#f28c4b');
    P.circle(c, 268, 452, 3.5, '#d96f30');
    P.ellipse(c, 306, 466, 11, 7, '#f6c9d4');
    P.ellipse(c, 470, 458, 12, 7, '#f6c9d4');
    P.ellipse(c, 556, 442, 10, 6, '#e8b4c8');
    // grass tufts
    c.strokeStyle = '#7a9e4f';
    c.lineWidth = 3;
    for (const gx of [36, 588, 612, 352]) {
      for (let i = -2; i <= 2; i++) {
        c.beginPath();
        c.moveTo(gx, 470);
        c.quadraticCurveTo(gx + i * 4, 452, gx + i * 7, 444 - Math.abs(i) * -2);
        c.stroke();
      }
    }
    // a crab appears on the right only
    if (d.has('crab')) {
      const cx = 352, cy = 440;
      P.shadowEllipse(c, cx, cy + 14, 30, 6);
      P.ellipse(c, cx, cy, 24, 15, '#e4572e');
      P.ellipse(c, cx, cy - 4, 17, 10, '#f2704d');
      P.circle(c, cx - 8, cy - 16, 5, '#fff6e0');
      P.circle(c, cx + 8, cy - 16, 5, '#fff6e0');
      P.circle(c, cx - 8, cy - 16, 2.4, '#2b2118');
      P.circle(c, cx + 8, cy - 16, 2.4, '#2b2118');
      P.circle(c, cx - 32, cy - 8, 11, '#e4572e');
      P.circle(c, cx + 32, cy - 8, 11, '#e4572e');
      c.strokeStyle = '#c94a24';
      c.lineWidth = 4;
      c.lineCap = 'round';
      for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.moveTo(cx + s * 20, cy + 6 + i * 4);
          c.lineTo(cx + s * (36 + i * 3), cy + 16 + i * 3);
          c.stroke();
        }
      }
    }
  }

  /* ---------------- Level 2: night market ---------------- */
  function stall(c, cx, awningA, awningB, signText, signColor) {
    // posts and counter
    P.fillRR(c, cx - 82, 218, 9, 196, 4, '#5b3a22');
    P.fillRR(c, cx + 73, 218, 9, 196, 4, '#5b3a22');
    P.fillRR(c, cx - 88, 336, 176, 78, 6, '#8a5a33');
    P.fillRR(c, cx - 88, 336, 176, 14, 6, '#a9713f');
    for (let i = 0; i < 5; i++) P.line(c, cx - 60 + i * 30, 356, cx - 60 + i * 30, 408, 'rgba(70,42,18,0.45)', 3);
    // striped awning with scalloped edge
    for (let i = 0; i < 8; i++) {
      const x = cx - 96 + i * 24;
      P.poly(c, [[x, 196], [x + 24, 196], [x + 28, 240], [x - 4, 240]], i % 2 ? awningB : awningA);
      P.circle(c, x + 12, 241, 12, i % 2 ? awningB : awningA);
    }
    P.fillRR(c, cx - 96, 188, 192, 12, 6, '#5b3a22');
    // hanging sign
    P.line(c, cx - 26, 252, cx - 26, 264, '#3a2a18', 3);
    P.line(c, cx + 26, 252, cx + 26, 264, '#3a2a18', 3);
    P.fillRR(c, cx - 44, 264, 88, 40, 8, signColor);
    c.strokeStyle = '#ffd94d';
    c.lineWidth = 2.5;
    P.rr(c, cx - 44, 264, 88, 40, 8);
    c.stroke();
    P.text(c, signText, cx, 285, 26, '#fff6e0');
    // warm light under the awning
    P.glow(c, cx, 310, 92, 'rgba(255,196,96,0.35)');
  }

  function lantern(c, x, y, s, color) {
    P.line(c, x, y - 34 * s, x, y - 20 * s, '#3a2a18', 2.5);
    P.glow(c, x, y, 44 * s, 'rgba(255,180,90,0.45)');
    P.ellipse(c, x, y, 21 * s, 17 * s, color);
    c.strokeStyle = 'rgba(120,40,20,0.5)';
    c.lineWidth = 1.6;
    for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) {
      c.beginPath();
      c.ellipse(x, y, Math.abs(21 * s * Math.cos(k * 1.4)) + 1, 17 * s, 0, 0, Math.PI * 2);
      c.stroke();
    }
    P.fillRR(c, x - 8 * s, y - 21 * s, 16 * s, 6 * s, 2, '#e9a13b');
    P.fillRR(c, x - 8 * s, y + 15 * s, 16 * s, 6 * s, 2, '#e9a13b');
    P.line(c, x, y + 21 * s, x, y + 34 * s, '#e9a13b', 3);
  }

  function paintNightMarket(c, d) {
    P.skyGradient(c, '#1d2447', '#33356b', '#5b4a7a', 300);
    const rnd = P.seeded(7);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * 640, y = rnd() * 210;
      P.circle(c, x, y, 1 + rnd() * 1.6, 'rgba(255,246,220,' + (0.35 + rnd() * 0.6) + ')');
    }
    // crescent moon
    P.glow(c, 574, 58, 52, 'rgba(255,240,190,0.5)');
    P.circle(c, 574, 58, 26, '#ffedb3');
    P.circle(c, 588, 50, 22, '#272c55');
    // rooftops silhouette
    P.poly(c, [[0, 240], [0, 176], [70, 176], [70, 150], [150, 150], [150, 196],
               [250, 196], [250, 140], [340, 140], [340, 186], [450, 186],
               [450, 156], [540, 156], [540, 200], [640, 200], [640, 240]], '#232048');
    const winRnd = P.seeded(19);
    for (let i = 0; i < 26; i++) {
      const x = 14 + winRnd() * 610, y = 158 + winRnd() * 66;
      P.fillRR(c, x, y, 9, 12, 2, winRnd() > 0.4 ? 'rgba(255,205,110,0.9)' : 'rgba(140,150,200,0.5)');
    }
    // string lights
    for (const [y0, sag] of [[96, 44], [140, 36]]) {
      c.strokeStyle = 'rgba(20,16,40,0.8)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-6, y0);
      c.quadraticCurveTo(320, y0 + sag * 2, 646, y0 - 8);
      c.stroke();
      const bulbColors = ['#ffd94d', '#f2704d', '#4fd1c5', '#f6c9d4', '#ffe9a8'];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const x = -6 + t * 652;
        const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
        P.glow(c, x, y + 7, 13, 'rgba(255,205,110,0.5)');
        P.circle(c, x, y + 7, 4.2, bulbColors[i % bulbColors.length]);
      }
    }
    // ground
    const gnd = c.createLinearGradient(0, 408, 0, 480);
    gnd.addColorStop(0, '#4a3a5e');
    gnd.addColorStop(1, '#372b4a');
    c.fillStyle = gnd;
    c.fillRect(0, 408, 640, 72);
    c.strokeStyle = 'rgba(255,230,190,0.14)';
    c.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      c.moveTo(i * 104 - 30, 480);
      c.lineTo(i * 104 + 26, 410);
      c.stroke();
    }
    // three stalls (middle awning and right sign change)
    stall(c, 128, '#d94f30', '#fff2d9', '糖葫蘆', '#8c2f1b');
    stall(c, 320, d.has('awning') ? '#e56aa0' : '#1f9e8f', '#fff2d9', '珍珠茶', '#14524a');
    stall(c, 512, '#e9a13b', '#fff2d9', d.has('sign') ? '手工餅' : '手工糕', '#7a4a12');
    // left stall: skewers + fruit crates (fruit changes colour)
    for (let i = 0; i < 5; i++) {
      const x = 66 + i * 17;
      P.line(c, x, 336, x, 292, '#c9a86a', 2.5);
      for (let j = 0; j < 3; j++) P.circle(c, x, 300 + j * 13, 6.5, j % 2 ? '#d94f30' : '#b52a1e');
    }
    P.fillRR(c, 150, 352, 62, 40, 4, '#6b4a2f');
    const fruit = d.has('fruit') ? '#7ac74f' : '#f28c28';
    const fruitHi = d.has('fruit') ? '#a5dd8a' : '#ffb35c';
    for (let r = 0; r < 2; r++) {
      for (let i = 0; i < 4; i++) {
        const fx = 162 + i * 15, fy = 348 - r * 14;
        P.circle(c, fx, fy, 8.5, fruit);
        P.circle(c, fx - 3, fy - 3, 3, fruitHi);
      }
    }
    // middle stall: cups with straws and a steamer stack
    for (let i = 0; i < 4; i++) {
      const x = 262 + i * 26;
      P.poly(c, [[x, 306], [x + 18, 306], [x + 15, 336], [x + 3, 336]], '#f6e3c2');
      P.fillRR(c, x - 1, 300, 20, 8, 3, '#e56aa0');
      P.line(c, x + 12, 300, x + 18, 282, '#d94f30', 3.5);
      P.circle(c, x + 6, 328, 3, '#3a2a18');
      P.circle(c, x + 12, 330, 3, '#3a2a18');
    }
    for (let i = 0; i < 3; i++) {
      P.ellipse(c, 386, 330 - i * 15, 27, 10, '#c9a86a');
      P.ellipse(c, 386, 324 - i * 15, 27, 10, '#e0c28d');
    }
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 3;
    c.lineCap = 'round';
    for (const sx of [374, 390, 402]) {
      c.beginPath();
      c.moveTo(sx, 296);
      c.quadraticCurveTo(sx - 6, 282, sx + 2, 268);
      c.stroke();
    }
    // right stall: pastry trays
    for (let r = 0; r < 2; r++) {
      P.fillRR(c, 452, 318 + r * 16, 118, 8, 3, '#9aa5b1');
      for (let i = 0; i < 5; i++) {
        const x = 466 + i * 24, y = 314 + r * 16;
        P.ellipse(c, x, y, 10, 7, r ? '#e8b4c8' : '#f2c063');
        P.circle(c, x, y - 6, 3.4, '#d94f30');
      }
    }
    // big lanterns (the left one changes colour)
    lantern(c, 52, 128, 1.15, d.has('lantern') ? '#8e5fc0' : '#e4572e');
    lantern(c, 320, 118, 0.95, '#e9a13b');
    lantern(c, 452, 132, 0.85, '#e4572e');
    // balloon bunch (middle balloon changes colour)
    P.line(c, 592, 252, 578, 196, 'rgba(255,246,220,0.8)', 1.8);
    P.line(c, 592, 252, 596, 188, 'rgba(255,246,220,0.8)', 1.8);
    P.line(c, 592, 252, 614, 198, 'rgba(255,246,220,0.8)', 1.8);
    P.ellipse(c, 576, 176, 17, 21, '#4fd1c5');
    P.ellipse(c, 596, 166, 18, 22, d.has('balloon') ? '#ffd94d' : '#e56aa0');
    P.ellipse(c, 616, 178, 16, 20, '#f2704d');
    P.ellipse(c, 570, 168, 5, 8, 'rgba(255,255,255,0.55)');
    P.ellipse(c, 590, 158, 5, 8, 'rgba(255,255,255,0.55)');
    // stools and a crate the cat sits on (cat vanishes)
    for (const sx of [96, 160, 288, 352, 480]) {
      P.fillRR(c, sx - 16, 436, 32, 9, 4, '#d94f30');
      P.fillRR(c, sx - 13, 445, 6, 20, 2, '#8a5a33');
      P.fillRR(c, sx + 7, 445, 6, 20, 2, '#8a5a33');
    }
    P.fillRR(c, 528, 424, 58, 42, 4, '#6b4a2f');
    P.line(c, 528, 445, 586, 445, 'rgba(40,24,10,0.5)', 3);
    if (!d.has('cat')) {
      const cx = 557, cy = 408;
      P.shadowEllipse(c, cx, cy + 17, 26, 5);
      P.ellipse(c, cx, cy, 21, 15, '#f2a65a');
      P.circle(c, cx - 15, cy - 13, 12, '#f2a65a');
      P.poly(c, [[cx - 25, cy - 20], [cx - 21, cy - 32], [cx - 14, cy - 22]], '#f2a65a');
      P.poly(c, [[cx - 12, cy - 23], [cx - 6, cy - 32], [cx - 3, cy - 20]], '#f2a65a');
      P.poly(c, [[cx - 22, cy - 21], [cx - 20, cy - 28], [cx - 16, cy - 22]], '#f6c9d4');
      c.strokeStyle = '#d97f33';
      c.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(cx + 2 + i * 8, cy - 13);
        c.lineTo(cx + 2 + i * 8, cy - 4);
        c.stroke();
      }
      c.strokeStyle = '#f2a65a';
      c.lineWidth = 6;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx + 19, cy + 6);
      c.quadraticCurveTo(cx + 36, cy + 2, cx + 32, cy - 16);
      c.stroke();
      P.circle(c, cx - 19, cy - 14, 2.2, '#2b2118');
      P.circle(c, cx - 10, cy - 14, 2.2, '#2b2118');
      P.poly(c, [[cx - 16, cy - 9], [cx - 13, cy - 9], [cx - 14.5, cy - 6.5]], '#d94f6a');
    }
  }

  return { paintLighthouse, paintNightMarket };
})();
