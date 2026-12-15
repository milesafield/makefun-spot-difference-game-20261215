'use strict';
/* Scenes 3-5: forest cabin, snow station, space station. Same contract as
   scenes-a.js — painters receive the set of difference ids switched on. */
const ScenesB = (() => {
  const P = Paint;

  /* ---------------- Level 3: forest cabin ---------------- */
  function paintForestCabin(c, d) {
    P.skyGradient(c, '#a8ddf0', '#d8f0d0', '#fdeec9', 320);
    P.glow(c, 556, 76, 80, 'rgba(255,226,140,0.8)');
    P.circle(c, 556, 76, 32, '#ffd94d');
    P.circle(c, 556, 76, 25, '#ffe98a');
    P.cloud(c, 130, 62, 0.8, 'rgba(255,255,255,0.95)');
    P.cloud(c, 360, 46, 0.62, 'rgba(255,255,255,0.9)');
    P.bird(c, 250, 104, 0.9, '#4a5e4a');
    P.bird(c, 292, 122, 0.75, '#4a5e4a');
    // far hills
    P.poly(c, [[0, 300], [0, 216], [120, 168], [260, 224], [400, 180], [540, 228], [640, 196], [640, 300]], '#9ccb96');
    P.poly(c, [[0, 330], [0, 262], [160, 226], [330, 272], [500, 238], [640, 276], [640, 330]], '#7ab877');
    // meadow
    const meadow = c.createLinearGradient(0, 318, 0, 480);
    meadow.addColorStop(0, '#8fce7a');
    meadow.addColorStop(1, '#5da653');
    c.fillStyle = meadow;
    c.fillRect(0, 318, 640, 162);
    // background pines
    P.pineTree(c, 52, 330, 190, '#2f6e4f', '#3d8a63');
    P.pineTree(c, 118, 322, 140, '#35755a', '#45936c');
    P.pineTree(c, 588, 332, 200, '#2f6e4f', '#3d8a63');
    P.pineTree(c, 522, 320, 132, '#35755a', '#45936c');
    P.roundTree(c, 196, 330, 0.95, ['#4e9e57', '#67b96a', '#3d8a4a']);
    P.roundTree(c, 470, 336, 0.8, ['#67b96a', '#4e9e57', '#7cc47c']);
    // owl appears in the left pine on the right panel
    if (d.has('owl')) {
      const ox = 52, oy = 218;
      P.ellipse(c, ox, oy, 15, 19, '#8a5a33');
      P.ellipse(c, ox, oy + 6, 10, 12, '#e8d3ae');
      P.circle(c, ox - 6, oy - 8, 6.5, '#fff6e0');
      P.circle(c, ox + 6, oy - 8, 6.5, '#fff6e0');
      P.circle(c, ox - 6, oy - 8, 3, '#2b2118');
      P.circle(c, ox + 6, oy - 8, 3, '#2b2118');
      P.poly(c, [[ox - 3, oy - 2], [ox + 3, oy - 2], [ox, oy + 3]], '#e9a13b');
      P.poly(c, [[ox - 14, oy - 16], [ox - 8, oy - 24], [ox - 4, oy - 15]], '#8a5a33');
      P.poly(c, [[ox + 14, oy - 16], [ox + 8, oy - 24], [ox + 4, oy - 15]], '#8a5a33');
    }
    // cabin body: log walls
    P.shadowEllipse(c, 340, 416, 130, 14);
    P.fillRR(c, 248, 292, 188, 118, 6, '#a9713f');
    c.strokeStyle = 'rgba(90,55,25,0.55)';
    c.lineWidth = 3;
    for (let i = 1; i < 6; i++) {
      c.beginPath();
      c.moveTo(250, 292 + i * 20);
      c.lineTo(434, 292 + i * 20);
      c.stroke();
    }
    P.fillRR(c, 248, 292, 14, 118, 6, '#8a5a33');
    P.fillRR(c, 422, 292, 14, 118, 6, '#8a5a33');
    // roof with shingle rows
    P.poly(c, [[226, 300], [458, 300], [408, 232], [276, 232]], '#b5533c');
    P.poly(c, [[226, 300], [458, 300], [450, 286], [234, 286]], '#9c4530');
    c.strokeStyle = 'rgba(120,50,30,0.5)';
    c.lineWidth = 2.5;
    for (const [y, inset] of [[276, 16], [258, 30], [242, 44]]) {
      c.beginPath();
      c.moveTo(226 + inset, y);
      c.lineTo(458 - inset, y);
      c.stroke();
    }
    P.fillRR(c, 270, 224, 144, 13, 6, '#8c3d29');
    // chimney and its smoke (smoke vanishes)
    P.fillRR(c, 392, 176, 34, 62, 4, '#9a8d7d');
    P.fillRR(c, 386, 168, 46, 13, 4, '#7d7264');
    if (!d.has('smoke')) {
      P.cloud(c, 416, 140, 0.55, 'rgba(255,255,255,0.92)');
      P.cloud(c, 438, 106, 0.72, 'rgba(255,255,255,0.85)');
      P.cloud(c, 466, 70, 0.9, 'rgba(255,255,255,0.72)');
    }
    // windows (left one goes dark blue)
    function cabinWindow(x, lit) {
      P.fillRR(c, x - 4, 316, 48, 52, 5, '#6b4a2f');
      P.fillRR(c, x, 320, 40, 44, 4, lit ? '#ffd94d' : '#33566e');
      if (lit) P.glow(c, x + 20, 342, 42, 'rgba(255,205,90,0.45)');
      P.line(c, x + 20, 320, x + 20, 364, '#6b4a2f', 4);
      P.line(c, x, 342, x + 40, 342, '#6b4a2f', 4);
      P.fillRR(c, x - 6, 366, 52, 9, 4, '#8a5a33');
      P.circle(c, x + 6, 364, 5, '#e56aa0');
      P.circle(c, x + 20, 362, 5, '#f2704d');
      P.circle(c, x + 34, 364, 5, '#e56aa0');
    }
    cabinWindow(272, !d.has('window'));
    cabinWindow(372, true);
    // door with a wreath (wreath vanishes)
    P.fillRR(c, 326, 326, 44, 84, 8, '#5e7a3a');
    P.fillRR(c, 332, 334, 32, 30, 5, '#4c6630');
    P.circle(c, 362, 372, 4, '#ffd94d');
    if (!d.has('wreath')) {
      c.strokeStyle = '#2f6e4f';
      c.lineWidth = 9;
      c.beginPath();
      c.arc(348, 349, 13, 0, Math.PI * 2);
      c.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + 0.4;
        P.circle(c, 348 + Math.cos(a) * 13, 349 + Math.sin(a) * 13, 3.6, '#d94f30');
      }
      P.poly(c, [[348, 364], [340, 374], [348, 372]], '#d94f30');
      P.poly(c, [[348, 364], [356, 374], [348, 372]], '#d94f30');
    }
    // stepping-stone path
    for (const [x, y, rx] of [[348, 424, 26], [340, 446, 30], [352, 468, 34]]) {
      P.ellipse(c, x, y, rx, 9, '#cfc4ae');
      P.ellipse(c, x - 4, y - 2, rx * 0.7, 6, '#e2d8c2');
    }
    // fence
    for (const fx of [150, 186, 222, 462, 498, 534]) {
      P.fillRR(c, fx, 372, 9, 44, 4, '#c9a86a');
      P.poly(c, [[fx - 1, 374], [fx + 10, 374], [fx + 4.5, 362]], '#c9a86a');
    }
    P.fillRR(c, 144, 384, 96, 7, 3, '#b8935a');
    P.fillRR(c, 456, 384, 96, 7, 3, '#b8935a');
    // woodpile
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 4 - (r === 2 ? 1 : 0); i++) {
        const x = 452 + i * 21 + (r % 2) * 9, y = 402 - r * 18;
        P.circle(c, x, y, 10, '#c9a86a');
        P.circle(c, x, y, 6, '#e0c28d');
        P.circle(c, x, y, 2.6, '#a9713f');
      }
    }
    // mushroom cluster (caps change colour)
    const cap = d.has('mushroom') ? '#7a5fc0' : '#d94f30';
    for (const [x, s] of [[128, 1], [156, 0.75], [106, 0.6]]) {
      P.fillRR(c, x - 5 * s, 440 - 16 * s, 10 * s, 18 * s, 4, '#f6e3c2');
      c.beginPath();
      c.arc(x, 440 - 14 * s, 17 * s, Math.PI, 0);
      c.closePath();
      c.fillStyle = cap;
      c.fill();
      P.circle(c, x - 7 * s, 440 - 22 * s, 3.4 * s, '#fff6e0');
      P.circle(c, x + 6 * s, 440 - 26 * s, 2.8 * s, '#fff6e0');
      P.circle(c, x + 1 * s, 440 - 18 * s, 2.4 * s, '#fff6e0');
    }
    // flower patch (petals change colour)
    const petal = d.has('flowers') ? '#ffd94d' : '#f28bb4';
    const frnd = P.seeded(23);
    for (let i = 0; i < 14; i++) {
      const x = 176 + frnd() * 96, y = 434 + frnd() * 34;
      P.line(c, x, y + 8, x, y, '#3d8a4a', 2.5);
      for (let k = 0; k < 5; k++) {
        const a = (k * Math.PI * 2) / 5;
        P.circle(c, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4.4, petal);
      }
      P.circle(c, x, y, 3.4, '#fff3c9');
    }
    // grass tufts and scattered blossoms
    const grnd = P.seeded(31);
    c.strokeStyle = '#4e9e57';
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const x = 16 + grnd() * 608, y = 428 + grnd() * 44;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x - 3, y - 10, x - 7, y - 14);
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 2, y - 11, x + 6, y - 15);
      c.stroke();
    }
    // fox by the fence (vanishes)
    if (!d.has('fox')) {
      const fx = 556, fy = 440;
      P.shadowEllipse(c, fx, fy + 18, 40, 7);
      P.poly(c, [[fx + 26, fy - 6], [fx + 58, fy - 26], [fx + 62, fy + 2], [fx + 34, fy + 12]], '#e07b39');
      P.poly(c, [[fx + 50, fy - 20], [fx + 58, fy - 26], [fx + 62, fy + 2], [fx + 54, fy - 2]], '#fff6e0');
      P.ellipse(c, fx, fy, 34, 19, '#e8873f');
      P.ellipse(c, fx - 4, fy + 8, 24, 11, '#f6e3c2');
      P.circle(c, fx - 34, fy - 16, 16, '#e8873f');
      P.poly(c, [[fx - 48, fy - 26], [fx - 44, fy - 44], [fx - 34, fy - 30]], '#e8873f');
      P.poly(c, [[fx - 32, fy - 30], [fx - 24, fy - 44], [fx - 20, fy - 27]], '#e8873f');
      P.poly(c, [[fx - 46, fy - 29], [fx - 43, fy - 39], [fx - 37, fy - 30]], '#5b3a22');
      P.poly(c, [[fx - 50, fy - 10], [fx - 34, fy - 4], [fx - 36, fy - 18]], '#fff6e0');
      P.circle(c, fx - 49, fy - 11, 3.4, '#2b2118');
      P.circle(c, fx - 38, fy - 19, 3, '#2b2118');
      P.fillRR(c, fx - 24, fy + 12, 9, 16, 4, '#c9662a');
      P.fillRR(c, fx + 14, fy + 12, 9, 16, 4, '#c9662a');
    }
  }

  /* ---------------- Level 4: snow station ---------------- */
  function paintSnowStation(c, d) {
    P.skyGradient(c, '#bfe0f2', '#e6f2fa', '#fdf6ec', 300);
    P.glow(c, 84, 70, 66, 'rgba(255,230,160,0.75)');
    P.circle(c, 84, 70, 27, '#ffe9a8');
    P.cloud(c, 240, 58, 0.75, 'rgba(255,255,255,0.95)');
    P.cloud(c, 500, 44, 0.6, 'rgba(255,255,255,0.92)');
    // mountains with snowy caps
    P.poly(c, [[-20, 300], [110, 108], [250, 300]], '#8fb3cc');
    P.poly(c, [[110, 108], [76, 162], [96, 150], [112, 170], [128, 148], [146, 164]], '#ffffff');
    P.poly(c, [[380, 300], [520, 128], [660, 300]], '#7ea6c4');
    P.poly(c, [[520, 128], [488, 178], [506, 166], [522, 186], [538, 164], [554, 180]], '#ffffff');
    P.poly(c, [[150, 300], [320, 168], [490, 300]], '#a8c6dc');
    P.poly(c, [[320, 168], [292, 208], [308, 198], [322, 216], [336, 196], [350, 210]], '#ffffff');
    // snowy ground
    const snow = c.createLinearGradient(0, 292, 0, 480);
    snow.addColorStop(0, '#ffffff');
    snow.addColorStop(1, '#dcecf6');
    c.fillStyle = snow;
    c.fillRect(0, 292, 640, 188);
    P.ellipse(c, 120, 330, 150, 26, '#eef6fc');
    P.ellipse(c, 540, 322, 140, 24, '#eef6fc');
    // pines in snow
    P.pineTree(c, 44, 356, 150, '#2c5e50', '#37755f', true);
    P.pineTree(c, 606, 350, 140, '#2c5e50', '#37755f', true);
    P.pineTree(c, 160, 330, 96, '#35755a', '#45936c', true);
    // station building
    P.shadowEllipse(c, 320, 392, 150, 13);
    P.fillRR(c, 212, 238, 216, 142, 6, '#f3e2c2');
    P.fillRR(c, 212, 238, 216, 20, 6, '#e2c896');
    // roof with snow
    P.poly(c, [[192, 244], [448, 244], [398, 184], [242, 184]], '#8c4a3a');
    P.poly(c, [[192, 244], [448, 244], [440, 232], [200, 232]], '#ffffff');
    P.poly(c, [[242, 184], [398, 184], [390, 196], [250, 196]], '#ffffff');
    // roof flag (changes colour)
    P.line(c, 320, 184, 320, 138, '#6b4a2f', 4);
    P.poly(c, [[320, 138], [320, 158], [352, 148]], d.has('flag') ? '#1f9e8f' : '#d94f30');
    P.circle(c, 320, 136, 4.5, '#e9a13b');
    // station sign (one character changes)
    P.fillRR(c, 248, 196, 144, 34, 8, '#33566e');
    c.strokeStyle = '#ffd94d';
    c.lineWidth = 2.5;
    P.rr(c, 248, 196, 144, 34, 8);
    c.stroke();
    P.text(c, d.has('sign') ? '雪原車店' : '雪原車站', 320, 214, 24, '#fff6e0');
    // clock (hands move)
    P.circle(c, 320, 268, 27, '#fffdf6');
    c.strokeStyle = '#33566e';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(320, 268, 27, 0, Math.PI * 2);
    c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      P.circle(c, 320 + Math.cos(a) * 20, 268 + Math.sin(a) * 20, 2, '#33566e');
    }
    if (d.has('clock')) {
      P.line(c, 320, 268, 320, 250, '#2b2118', 4);
      P.line(c, 320, 268, 336, 268, '#2b2118', 4);
    } else {
      P.line(c, 320, 268, 308, 256, '#2b2118', 4);
      P.line(c, 320, 268, 320, 248, '#2b2118', 4);
    }
    P.circle(c, 320, 268, 3.5, '#d94f30');
    // door and windows
    P.fillRR(c, 296, 312, 48, 68, 8, '#6b4a2f');
    P.fillRR(c, 304, 320, 32, 28, 5, '#ffd94d');
    P.circle(c, 336, 352, 4, '#ffd94d');
    for (const wx of [232, 368]) {
      P.fillRR(c, wx, 308, 40, 44, 5, '#33566e');
      P.fillRR(c, wx + 4, 312, 32, 36, 4, '#ffe9a8');
      P.line(c, wx + 20, 312, wx + 20, 348, '#33566e', 3.5);
      P.fillRR(c, wx - 3, 350, 46, 8, 4, '#ffffff');
    }
    // platform
    P.fillRR(c, 120, 380, 430, 18, 5, '#b9c9d6');
    P.fillRR(c, 120, 380, 430, 6, 3, '#ffffff');
    // platform lamp (goes out)
    P.line(c, 168, 380, 168, 292, '#37474f', 5);
    P.poly(c, [[150, 292], [186, 292], [168, 272]], '#37474f');
    if (!d.has('lamp')) P.glow(c, 168, 302, 44, 'rgba(255,214,120,0.85)');
    P.circle(c, 168, 302, 11, d.has('lamp') ? '#8fa5b5' : '#ffd94d');
    // bench and suitcase (suitcase vanishes)
    P.fillRR(c, 206, 362, 74, 9, 4, '#8a5a33');
    P.fillRR(c, 206, 340, 74, 8, 4, '#a9713f');
    P.fillRR(c, 212, 371, 7, 12, 3, '#5b3a22');
    P.fillRR(c, 268, 371, 7, 12, 3, '#5b3a22');
    P.fillRR(c, 204, 336, 80, 7, 3, '#ffffff');
    if (!d.has('suitcase')) {
      P.shadowEllipse(c, 432, 396, 30, 6);
      P.fillRR(c, 406, 356, 52, 40, 8, '#b5533c');
      P.fillRR(c, 406, 356, 52, 12, 8, '#9c4530');
      c.strokeStyle = '#6b4a2f';
      c.lineWidth = 4;
      P.rr(c, 420, 344, 24, 14, 6);
      c.stroke();
      P.fillRR(c, 424, 368, 16, 12, 3, '#ffd94d');
      P.fillRR(c, 406, 350, 52, 8, 4, '#ffffff');
    }
    // train on the right
    P.shadowEllipse(c, 544, 448, 96, 10);
    P.fillRR(c, 466, 330, 162, 74, 16, '#2f7fc4');
    P.fillRR(c, 466, 330, 162, 20, 16, '#ffffff');
    P.fillRR(c, 466, 376, 162, 12, 5, '#ffd94d');
    P.fillRR(c, 600, 342, 28, 62, 12, '#2568a3');
    for (let i = 0; i < 4; i++) {
      const wx = 480 + i * 36;
      const lit = i === 2 ? !d.has('trainwin') : true;
      P.fillRR(c, wx, 358, 28, 24, 6, lit ? '#ffe9a8' : '#33566e');
      if (lit) P.circle(c, wx + 14, 374, 6, 'rgba(180,120,60,0.55)');
    }
    P.circle(c, 612, 392, 8, '#ffd94d');
    P.glow(c, 612, 392, 26, 'rgba(255,220,130,0.7)');
    for (const wx of [494, 544, 596]) {
      P.circle(c, wx, 412, 15, '#37474f');
      P.circle(c, wx, 412, 6.5, '#9aa5b1');
    }
    // tracks
    P.line(c, 0, 436, 640, 428, '#8fa5b5', 5);
    P.line(c, 0, 456, 640, 448, '#8fa5b5', 5);
    c.strokeStyle = '#a98a63';
    c.lineWidth = 6;
    for (let i = 0; i < 13; i++) {
      const x = 18 + i * 52;
      c.beginPath();
      c.moveTo(x, 430);
      c.lineTo(x - 4, 460);
      c.stroke();
    }
    // signal light (red turns green)
    P.line(c, 392, 430, 392, 316, '#37474f', 6);
    P.fillRR(c, 376, 272, 32, 52, 9, '#263238');
    P.circle(c, 392, 288, 9, d.has('signal') ? '#3a4a52' : '#e4572e');
    P.circle(c, 392, 310, 9, d.has('signal') ? '#37c978' : '#3a4a52');
    if (d.has('signal')) P.glow(c, 392, 310, 26, 'rgba(80,230,150,0.7)');
    else P.glow(c, 392, 288, 26, 'rgba(255,110,70,0.7)');
    // snowman (scarf changes colour)
    const sx = 96, sy = 416;
    P.shadowEllipse(c, sx, sy + 34, 44, 8);
    P.circle(c, sx, sy + 8, 30, '#ffffff');
    P.circle(c, sx, sy - 34, 21, '#ffffff');
    c.strokeStyle = '#c8dcea';
    c.lineWidth = 2;
    c.beginPath(); c.arc(sx, sy + 8, 30, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(sx, sy - 34, 21, 0, Math.PI * 2); c.stroke();
    P.circle(c, sx - 7, sy - 40, 2.8, '#2b2118');
    P.circle(c, sx + 7, sy - 40, 2.8, '#2b2118');
    P.poly(c, [[sx, sy - 34], [sx + 22, sy - 30], [sx, sy - 28]], '#f28c28');
    for (let i = 0; i < 3; i++) P.circle(c, sx, sy - 2 + i * 13, 3.2, '#37474f');
    const scarf = d.has('scarf') ? '#8e5fc0' : '#d94f30';
    P.fillRR(c, sx - 20, sy - 20, 40, 11, 5, scarf);
    P.fillRR(c, sx + 8, sy - 12, 12, 30, 5, scarf);
    P.line(c, sx - 26, sy - 2, sx - 52, sy - 26, '#6b4a2f', 4.5);
    P.line(c, sx + 26, sy - 2, sx + 50, sy - 30, '#6b4a2f', 4.5);
    P.fillRR(c, sx - 17, sy - 66, 34, 9, 4, '#37474f');
    P.fillRR(c, sx - 12, sy - 88, 24, 24, 4, '#37474f');
    P.fillRR(c, sx - 12, sy - 70, 24, 7, 3, '#d94f30');
    // falling snow (identical scatter on both panels)
    const srnd = P.seeded(53);
    for (let i = 0; i < 90; i++) {
      P.circle(c, srnd() * 640, srnd() * 470, 1.4 + srnd() * 2.2, 'rgba(255,255,255,0.85)');
    }
  }

  /* ---------------- Level 5: space station ---------------- */
  function paintSpaceStation(c, d) {
    P.skyGradient(c, '#0b1026', '#1b2450', '#2c2a5e', 480);
    const srnd = P.seeded(97);
    for (let i = 0; i < 130; i++) {
      const x = srnd() * 640, y = srnd() * 400;
      P.circle(c, x, y, 0.8 + srnd() * 1.7, 'rgba(255,250,230,' + (0.35 + srnd() * 0.65) + ')');
    }
    P.sparkle(c, 96, 70, 9, '#ffe9a8');
    P.sparkle(c, 428, 52, 7, '#bfe8f5');
    // one big star changes colour
    P.sparkle(c, 216, 118, 15, d.has('star') ? '#f28bb4' : '#ffd94d');
    P.glow(c, 216, 118, 30, d.has('star') ? 'rgba(242,139,180,0.5)' : 'rgba(255,217,77,0.5)');
    // ringed planet (ring vanishes)
    P.glow(c, 528, 104, 92, 'rgba(150,180,255,0.35)');
    if (!d.has('ring')) {
      c.strokeStyle = '#e8c98a';
      c.lineWidth = 9;
      c.beginPath();
      c.ellipse(528, 108, 86, 24, -0.32, Math.PI * 0.95, Math.PI * 2.02);
      c.stroke();
    }
    const planet = c.createRadialGradient(506, 82, 8, 528, 104, 58);
    planet.addColorStop(0, '#bfe0f5');
    planet.addColorStop(0.55, '#6fb3dd');
    planet.addColorStop(1, '#3a6ea8');
    c.fillStyle = planet;
    c.beginPath();
    c.arc(528, 104, 52, 0, Math.PI * 2);
    c.fill();
    c.save();
    c.beginPath();
    c.arc(528, 104, 52, 0, Math.PI * 2);
    c.clip();
    P.ellipse(c, 500, 88, 34, 11, 'rgba(255,255,255,0.5)');
    P.ellipse(c, 552, 122, 40, 13, 'rgba(90,160,110,0.65)');
    P.ellipse(c, 516, 138, 26, 9, 'rgba(255,255,255,0.4)');
    c.restore();
    if (!d.has('ring')) {
      c.strokeStyle = '#f2d9a0';
      c.lineWidth = 9;
      c.beginPath();
      c.ellipse(528, 108, 86, 24, -0.32, Math.PI * 0.02, Math.PI * 1.02);
      c.stroke();
      c.strokeStyle = 'rgba(200,160,90,0.8)';
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(528, 108, 98, 28, -0.32, Math.PI * 0.05, Math.PI * 0.98);
      c.stroke();
    }
    // small moon
    P.circle(c, 66, 168, 19, '#d8dce6');
    P.circle(c, 59, 162, 5, '#b9c0cf');
    P.circle(c, 73, 176, 4, '#b9c0cf');
    // comet (vanishes)
    if (!d.has('comet')) {
      const tail = c.createLinearGradient(268, 62, 356, 104);
      tail.addColorStop(0, 'rgba(160,225,255,0)');
      tail.addColorStop(1, 'rgba(190,240,255,0.9)');
      c.strokeStyle = tail;
      c.lineWidth = 11;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(272, 64);
      c.lineTo(350, 100);
      c.stroke();
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(284, 52);
      c.lineTo(350, 98);
      c.stroke();
      P.glow(c, 356, 102, 30, 'rgba(190,240,255,0.85)');
      P.circle(c, 356, 102, 9, '#eaf9ff');
    }
    // station truss and solar wings (left wing loses a panel)
    P.line(c, 96, 232, 544, 232, '#9aa5b1', 7);
    function solarWing(x, panels, dir) {
      for (let i = 0; i < panels; i++) {
        const px = x + dir * i * 52;
        P.fillRR(c, Math.min(px, px + dir * 46), 196, 46, 72, 5, '#2c4a8a');
        P.fillRR(c, Math.min(px, px + dir * 46) + 4, 200, 38, 64, 4, '#3a63b8');
        c.strokeStyle = 'rgba(160,200,255,0.55)';
        c.lineWidth = 1.6;
        for (let k = 1; k < 4; k++) {
          const gx = Math.min(px, px + dir * 46) + 4 + k * 9.5;
          c.beginPath(); c.moveTo(gx, 200); c.lineTo(gx, 264); c.stroke();
        }
        for (let k = 1; k < 5; k++) {
          c.beginPath();
          c.moveTo(Math.min(px, px + dir * 46) + 4, 200 + k * 13);
          c.lineTo(Math.min(px, px + dir * 46) + 42, 200 + k * 13);
          c.stroke();
        }
      }
    }
    solarWing(250, d.has('panels') ? 2 : 3, -1);
    solarWing(390, 3, 1);
    // central modules
    P.fillRR(c, 262, 204, 116, 58, 26, '#e8ecf2');
    P.fillRR(c, 262, 204, 116, 20, 16, '#ffffff');
    P.fillRR(c, 296, 262, 48, 44, 10, '#cfd8e4');
    P.fillRR(c, 282, 306, 76, 34, 14, '#e8ecf2');
    c.strokeStyle = '#9aa5b1';
    c.lineWidth = 3;
    P.rr(c, 262, 204, 116, 58, 26);
    c.stroke();
    // module windows; one light changes colour
    for (let i = 0; i < 4; i++) {
      const wx = 282 + i * 26;
      const col = i === 1 && d.has('light') ? '#37c978' : '#ffd94d';
      P.circle(c, wx, 236, 8, '#33566e');
      P.circle(c, wx, 236, 5.5, col);
    }
    P.circle(c, 320, 284, 13, '#33566e');
    P.circle(c, 320, 284, 9, '#bfe8f5');
    P.ellipse(c, 316, 280, 4, 6, 'rgba(255,255,255,0.8)');
    P.text(c, '星塵號', 320, 326, 15, '#33566e');
    // blinking beacon + antenna
    P.line(c, 320, 204, 320, 168, '#9aa5b1', 4);
    P.glow(c, 320, 162, 24, 'rgba(255,110,90,0.8)');
    P.circle(c, 320, 162, 6, '#e4572e');
    // dish that flips direction
    const flip = d.has('dish') ? -1 : 1;
    P.line(c, 368, 262, 368 + flip * 16, 238, '#9aa5b1', 5);
    c.save();
    c.translate(368 + flip * 24, 230);
    c.rotate(flip * -0.7);
    c.beginPath();
    c.ellipse(0, 0, 26, 12, 0, 0, Math.PI * 2);
    c.fillStyle = '#e8ecf2';
    c.fill();
    c.strokeStyle = '#9aa5b1';
    c.lineWidth = 3;
    c.stroke();
    c.restore();
    P.circle(c, 368 + flip * 24, 230, 4, '#e4572e');
    // little satellite drifting by
    P.fillRR(c, 128, 300, 30, 20, 5, '#cfd8e4');
    P.fillRR(c, 92, 304, 32, 13, 3, '#3a63b8');
    P.fillRR(c, 162, 304, 32, 13, 3, '#3a63b8');
    P.circle(c, 143, 310, 5, '#ffd94d');
    // moon surface
    const ground = c.createLinearGradient(0, 392, 0, 480);
    ground.addColorStop(0, '#c9cedb');
    ground.addColorStop(1, '#9aa2b5');
    c.fillStyle = ground;
    c.beginPath();
    c.moveTo(0, 410);
    c.quadraticCurveTo(160, 384, 330, 402);
    c.quadraticCurveTo(500, 420, 640, 398);
    c.lineTo(640, 480);
    c.lineTo(0, 480);
    c.closePath();
    c.fill();
    for (const [x, y, rx] of [[70, 448, 34], [300, 456, 42], [560, 450, 36], [440, 434, 22]]) {
      P.ellipse(c, x, y, rx, rx * 0.3, '#aab2c4');
      P.ellipse(c, x, y - 3, rx * 0.78, rx * 0.22, '#bcc4d4');
    }
    // rocket (window changes colour)
    P.shadowEllipse(c, 118, 442, 42, 8);
    P.poly(c, [[92, 392], [74, 438], [96, 438]], '#d94f30');
    P.poly(c, [[144, 392], [162, 438], [140, 438]], '#d94f30');
    c.beginPath();
    c.moveTo(96, 438);
    c.lineTo(96, 366);
    c.quadraticCurveTo(96, 322, 118, 300);
    c.quadraticCurveTo(140, 322, 140, 366);
    c.lineTo(140, 438);
    c.closePath();
    c.fillStyle = '#f2f4f8';
    c.fill();
    P.poly(c, [[104, 330], [132, 330], [124, 308], [112, 308]], '#d94f30');
    P.fillRR(c, 96, 398, 44, 13, 4, '#d94f30');
    P.circle(c, 118, 362, 14, '#33566e');
    P.circle(c, 118, 362, 10, d.has('rocketwin') ? '#f28bb4' : '#7fd4f0');
    P.ellipse(c, 114, 357, 3.5, 5, 'rgba(255,255,255,0.85)');
    // plant dome
    P.shadowEllipse(c, 548, 440, 62, 9);
    c.beginPath();
    c.arc(548, 438, 56, Math.PI, 0);
    c.closePath();
    c.fillStyle = 'rgba(170,225,245,0.4)';
    c.fill();
    P.fillRR(c, 540, 420, 16, 18, 3, '#8a5a33');
    P.line(c, 548, 420, 548, 398, '#3d8a4a', 4);
    P.ellipse(c, 534, 402, 13, 7, '#4e9e57', -0.6);
    P.ellipse(c, 562, 398, 13, 7, '#67b96a', 0.6);
    P.ellipse(c, 548, 388, 8, 13, '#7cc47c');
    P.circle(c, 548, 380, 6, '#f28bb4');
    c.strokeStyle = 'rgba(220,245,255,0.9)';
    c.lineWidth = 3.5;
    c.beginPath();
    c.arc(548, 438, 56, Math.PI, 0);
    c.stroke();
    P.line(c, 548, 382, 548, 438, 'rgba(220,245,255,0.55)', 2.5);
    P.fillRR(c, 486, 434, 124, 10, 5, '#8f99ad');
    // astronaut planting a flag (flag changes colour)
    const ax = 402, ay = 412;
    P.shadowEllipse(c, ax + 6, ay + 34, 36, 7);
    P.line(c, ax + 44, ay + 32, ax + 44, ay - 44, '#cfd8e4', 4);
    P.poly(c, [[ax + 44, ay - 44], [ax + 44, ay - 22], [ax + 76, ay - 33]],
           d.has('flag') ? '#37c978' : '#e56aa0');
    P.star(c, ax + 56, ay - 33, 6, '#fff6e0');
    // suit body
    P.fillRR(c, ax - 17, ay - 22, 34, 40, 13, '#f2f4f8');
    P.fillRR(c, ax - 17, ay - 22, 34, 13, 10, '#d94f30');
    P.fillRR(c, ax - 10, ay - 4, 20, 15, 4, '#cfd8e4');
    P.circle(c, ax - 4, ay + 3, 3, '#e4572e');
    P.circle(c, ax + 4, ay + 3, 3, '#37c978');
    // helmet
    P.circle(c, ax, ay - 40, 20, '#f2f4f8');
    P.ellipse(c, ax + 3, ay - 40, 14, 15, '#33566e');
    P.ellipse(c, ax - 2, ay - 46, 5, 7, 'rgba(190,240,255,0.85)');
    // arms and legs
    c.strokeStyle = '#e8ecf2';
    c.lineWidth = 12;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(ax + 14, ay - 14); c.lineTo(ax + 38, ay - 30); c.stroke();
    c.beginPath(); c.moveTo(ax - 14, ay - 14); c.lineTo(ax - 28, ay + 6); c.stroke();
    c.beginPath(); c.moveTo(ax - 8, ay + 16); c.lineTo(ax - 12, ay + 34); c.stroke();
    c.beginPath(); c.moveTo(ax + 9, ay + 16); c.lineTo(ax + 16, ay + 34); c.stroke();
    P.fillRR(c, ax - 22, ay + 32, 20, 9, 4, '#9aa5b1');
    P.fillRR(c, ax + 8, ay + 32, 20, 9, 4, '#9aa5b1');
    // backpack
    P.fillRR(c, ax - 30, ay - 20, 13, 34, 6, '#cfd8e4');
    P.circle(c, ax - 23, ay - 10, 3.4, '#e4572e');
  }

  return { paintForestCabin, paintSnowStation, paintSpaceStation };
})();
