// Cached vector silhouettes and highlights, in local coordinates facing right.
const CAST_ART = {
  RLC: ["#944264","#ffbd50",["rush","M-7 1Q13 25 26 -9L22 9Q6 24 -7 1Z","M-6 0L14 0"],["cut","M-12 2L15 -20L8 0L28 -8L8 15Z","M0 -8L10 7"]],
  HRS: ["#30618a","#ffca60",["rush","M-16 8L-4 -21L8 8L18 -15L25 8Z","M-6 0L14 0"],["cut","M-12 -18H18L-10 18H18Z","M0 -8L10 7"]],
  HVE: ["#8544b3","#c7ff63",["rush","M-18 -2L9 -8L32 1L8 7Z","M-6 0L14 0"],["cut","M0 0Q-23 -35 19 -8L7 0Q30 23 0 11Z","M0 -8L10 7"]],
  MSK: ['#443072','#67ffdb',
    ['rush','M-8 -16Q18 -10 22 -17Q24 5 8 16Q-6 12 -8 -16Z','M-4 -6L4 -2M11 -2L19 -7'],
    ['cut','M-9 -18Q16 15 43 -22Q30 22 5 9Z','M-9 -11Q12 28 40 -9']],
  GEI: ['#a01959','#ff9cbe',
    ['rush','M0 6C-17 -12 2 -17 8 -9C13 -19 31 -10 8 9Z','M-4 -6Q0 -12 4 -7'],
    ['cut','M-7 8L6 -24Q39 -17 52 11L3 17Z','M4 13L18 -19M5 13L36 -7']],
  CHS: ['#672297','#ff68bd',
    ['rush','M-16 -11L24 -24L48 6L8 17Z','M-3 -8L20 -15L34 3L9 9Z'],
    ['pulse','M-57 -6L-6 -38L16 -22L54 -30L28 24L-24 31L-18 7Z','M-19 -9L0 -21L17 -3L4 17Z']],
  ICE: ['#3a56be','#bfffff',
    ['rise','M-22 5L-12 -28L-3 -7L8 -44L14 -15L32 -28L24 5Z','M-9 0L-12 -22M2 0L8 -37M17 0L28 -22'],
    ['pulse','M0 -43L13 -18L38 -20L25 0L38 20L11 19L0 43L-12 18L-38 20L-24 0L-38 -20L-11 -18Z','M0 -36V36M-31 -16L31 16M-31 16L31 -16']],
  YOM: ['#751337','#ff8745',
    ['rush','M-20 2L36 -3L30 -20Q74 -9 47 19L46 5Z','M-17 2L49 1L38 -11'],
    ['pulse','M-54 5L-36 -35L-31 -7L0 -22L31 -7L36 -35L54 5L0 22Z','M-36 -1L0 15L36 -1']],
  WLF: ['#354680','#9dfbff',
    ['rush','M-18 7L4 -15L3 -5L28 -18L17 -4L55 2L18 9L-4 20Z','M-8 4L11 -2L35 3'],
    ['pulse','M-26 -30Q-43 17 5 24L27 8Q21 41 -12 34Q-54 23 -26 -30Z','M-22 -20L-4 -5L17 -23L9 9L-5 16Z']],
  MNK: ['#a53718','#ffda61',
    ['rise','M0 25Q96 28 79 -70Q122 38 0 25Z','M14 13Q76 17 76 -49'],
    ['pulse','M0 0Q94 -54 87 0Q88 48 0 0Z','M8 0H76M55 -16Q68 0 55 16']],
  VSC: ['#064329','#b7ff36',
    ['rush','M3 6Q32 -24 48 -12L29 -4Q44 7 3 6Z','M14 1L39 -9'],
    ['pulse','M-42 26L-53 -24L-21 -6L0 -56L20 -8L48 -31L42 28L0 14Z','M-31 -2L0 13L30 -3']],
  WND: ['#06658a','#7cffff',
    ['rush','M-95 17Q-38 -6 82 -7Q0 -2 -95 17 M-72 -11Q-15 -38 90 -14Q12 -23 -72 -11','M-56 21L43 4 M-38 -32L48 -27'],
    ['spin','M-103 22C-133 -65 64 -87 101 -14C38 -66 -87 -43 -103 22 M103 -22C133 65 -64 87 -101 14C-38 66 87 43 103 -22','M-92 -31Q21 -101 105 -17 M92 31Q-21 101 -105 17']],
  FIR: ['#cc2413','#ffac34',
    ['rush','M53 5Q26 37 -75 15L-34 11L-100 -15L-33 -4L-62 -33L4 -15L-17 -43Q62 -14 53 5','M-63 0Q3 26 43 3L9 -3L19 -12L-18 -7'],
    ['pulse','M18 24C-17 0 30 -19 12 -48Q42 -35 40 -16L56 -33Q93 14 48 26Q76 -4 48 -9Q49 8 36 11L29 -10Z','M7 -28Q-7 25 40 32Q79 34 80 -5']],
  FRG: ['#a92e05','#ffca53',
    ['spin','M-111 2Q-24 -68 105 -20L71 -19L90 -6Q-25 -38 -111 2 M111 -2Q26 65 -105 20L-71 19L-90 6Q25 38 111 -2','M-90 32Q22 67 101 13 M-97 -14Q9 -71 88 -32'],
    ['cut','M12 10L38 -21L43 -11L191 -42L164 -16L44 3L42 14Z','M24 4L176 -33 M53 -25L47 12 M67 -28L61 10 M80 -32L75 7']],
  WAT: ['#1159c9','#79eaff',
    ['rise','M0 -65C-20 -32 -82 14 0 41C-60 7 -6 -16 0 -65 M8 -46Q78 20 7 41Q54 10 8 -46','M-38 -22C-79 59 80 59 40 -12 M-28 21Q9 44 37 10'],
    ['rush','M-66 17Q-36 -44 7 -26L-4 -50L34 -31L76 -38L60 -22L89 -6L45 0L77 9L39 13Q-9 -33 -66 17','M28 -22L49 -18L40 -15Z M55 -7Q127 -19 79 17 M-59 30Q-16 -16 25 11']],
  THU: ['#8132bd','#fff358',
    ['rush','M-81 13L-11 -14L-24 1L80 -24L10 6L21 -7Z','M-52 -12L1 -34L-9 -22L26 -31 M0 22L23 10L22 18L73 2'],
    ['cut','M7 -8L71 -32L53 -12L121 -23L68 11L77 -3L13 14Z','M38 -29L79 -47L71 -37L117 -49 M48 23L90 9L82 22L132 -6']],
  ROC: ['#69402c','#edb77b',
    ['rise','M-46 26L-55 -12L-36 -37L-22 -29L-28 25Z M27 27L21 -31L43 -42L58 -10L44 27Z','M-54 -12L-37 -5L-35 16 M23 -30L42 -23L55 -11 M42 -23L37 17'],
    ['ground','M-131 0L-101 -7L-89 -30L-74 -5L-57 -56L-39 -41L-33 0L29 0L45 -26L62 -12L85 -45L96 -10L143 0Z','M-89 -28L-88 -9L-64 2L-56 -54L-48 -14L-25 2 M63 1L85 -43L80 -5L131 1']],
  SHA: ['#391277','#bc8cff',
    ['rush','M-70 -21L38 -6L-12 -36L78 -3L-53 22L24 -3Z','M-52 -8L-20 0L-73 7 M-5 19L73 5'],
    ['spin','M-14 -14Q-7 -72 56 -54Q9 -40 14 -14Q72 -7 54 56Q40 9 14 14Q7 72 -56 54Q-9 40 -14 14Q-72 7 -54 -56Q-40 -9 -14 -14','M0 -18L18 0L0 18L-18 0Z']],
  SPI: ['#9634af','#ffb4e5',
    ['rush','M15 -30L52 -36L62 18L25 24Z','M26 -18L45 -21L34 8L50 5 M39 -29L38 14 M3 -7L-21 -2'],
    ['rise','M0 -87L8 -51L46 -44L8 -39L0 -4L-8 -39L-46 -44L-8 -51Z','M-69 -21Q0 -69 69 -21Q0 -1 -69 -21 M0 -68L22 -45L0 -22L-22 -45Z']],
  PSN: ['#127144','#aeff53',
    ['rush','M-33 2L12 -9L34 -7L23 -15L84 -5L27 6L36 0Z','M-35 -7L19 -19 M-14 9L37 5'],
    ['ground','M-62 0Q-33 -6 -58 -46L-34 -25L-32 -52L-19 -18L-6 -27L-16 -1 M12 0Q44 -22 34 -53L53 -33L68 -42L48 -12L56 -19L48 0','M-44 -31L-25 -3 M14 0L43 -21L46 -36']],
  TAI: ['#a21927','#ff6455',
    ['cut','M-23 12L27 -23L54 -19L62 -2L52 14L18 15Z','M19 -16L25 -3L53 -7 M32 -21L37 -5 M44 -20L48 -6 M-32 -1L12 -18'],
    ['spin','M-73 0A73 59 0 1 1 52 41L73 46L29 57L36 14L44 32A59 45 0 1 0 -73 0','M-82 0Q-73 64 18 65 M-64 18L-55 37L-28 46']],
  ELF: ['#258657','#b9ff94',
    ['rise','M0 -22Q-41 -14 -42 -56Q-8 -53 0 -22 M4 -24Q6 -63 43 -63Q44 -27 4 -24','M-34 -48L0 -19L36 -54 M0 -19Q-10 0 9 12'],
    ['rush','M-79 30Q-51 -18 41 -37L18 -18L37 -23L11 -6L-13 -4L-4 0Z','M-86 37Q-15 -6 47 -39 M-47 23L9 8']],
  BLD: ['#7c002a','#ff4867',
    ['cut','M-22 -8Q26 -39 76 3L58 0L67 14Q35 -20 -22 -8 M0 13Q54 -9 111 13Q72 8 0 13','M20 -21L25 23 M41 -15L46 25 M60 -9L64 18'],
    ['pulse','M0 -56C-9 -34 -42 -9 -28 15Q0 48 28 15C42 -9 9 -34 0 -56','M-16 -7Q-25 18 2 20 M-54 -23L-34 21L0 39L34 21L54 -23']],
  RNN: ['#446691','#ecffff',
    ['cut','M-85 23L156 -40L38 -5Z','M-39 17L127 -26 M23 -22L32 14'],
    ['cut','M-130 6L6 -6L188 -9L22 3Z','M-10 -36L12 -4L-3 21 M24 -17L-23 16 M42 6L131 3']],
  BST: ['#462352','#df8ad7',
    ['rush','M-13 26C16 -81 63 43 106 -36C84 55 33 -45 -13 26','M4 16Q23 -17 47 -4T91 -8 M25 4L28 0 M39 6L41 1 M53 11L54 5'],
    ['rise','M-20 9L-55 -22L-62 -61L-22 -30L0 -42L24 -30L62 -61L55 -22L20 9L0 24Z','M-45 -31L-12 -14L-6 -2L-29 -12Z M45 -31L12 -14L6 -2L29 -12Z M-9 9L0 19L9 9'],
    ['cut','M12 -19L36 -37L69 -22L75 6L53 23L16 14Z','M13 -18L42 -8L69 -21 M42 -8L51 21'],
    ['ground','M-46 0L-26 -26L-18 -4L22 0L33 -32L57 0Z','M-60 0L62 0']],
  SCP: ['#8a1020','#ff7860',
    ['ground','M-49 0Q-63 -45 -28 -34L-39 -18L-34 -29Q-52 -18 -36 0 M-16 0Q-24 -60 16 -44L3 -22L4 -36Q-9 -27 0 0 M22 0Q36 -44 55 -24L42 -14L46 -25Q30 -16 38 0','M-54 -16L-43 -15 M-15 -29L-4 -26 M28 -17L37 -11'],
    ['cut','M-33 0L97 -9L80 -17L130 -8L87 6L97 -3Z','M-21 -4L-5 -4L0 4L-17 6Z M8 -6L26 -6L32 1L15 3Z M40 -8L56 -9L63 -1L45 1Z']],
  ADJ: ['#aa6015','#ffe584',
    ['rise','M20 -44L55 -28Q58 14 20 33Q43 -4 20 -44','M25 -35L47 -26L42 3L25 24 M12 -7L60 -7'],
    ['rise','M0 -80L7 -63L4 -5L26 5L-26 5L-4 -5L-7 -63Z','M-61 -54L61 -54 M-44 -54L-64 -22Q-44 -3 -24 -22L-44 -54 M44 -54L24 -22Q44 -3 64 -22L44 -54 M-64 -22L-24 -22 M24 -22L64 -22']],
  EXL: ['#036b77','#5effdf',
    ['rush','M-55 26L20 -17L-17 -18L83 -38L9 0L31 -1Z','M-39 29L69 -17 M-69 19L-7 -11'],
    ['spin','M0 -68L14 -11L56 30L3 13L-58 34L-13 -3Z','M0 -47L2 -4L43 22 M2 -4L-39 22 M-40 -24Q-18 -52 14 -48']],
  PUP: ['#7430a7','#eabaff',
    ['rise','M-29 -46L24 -60L30 -50L-23 -37Z M-21 -64L30 -37L24 -33L-28 -57Z','M-25 -44L-36 11L-14 21 M27 -36L38 11L17 21 M0 -46L0 -16'],
    ['cut','M-84 -36L67 13L92 10L70 27Z M-68 29L73 -32L98 -31L75 -19Z','M-60 -18L70 14 M-70 21L76 -22 M-9 -9L0 -20L11 -10L0 1Z']],
  AZR: ['#133fc5','#62dcff',
    ['rise','M36 -91L-4 -27L16 -32L-9 28L52 -48L30 -43Z','M-15 -8L-36 1L-29 -18L-50 -11 M37 -15L60 -30L53 -12L73 -22'],
    ['rise','M-68 -81L-45 -17L-38 -33L-12 14L-30 -56L-39 -41Z M68 -81L45 -17L38 -33L12 14L30 -56L39 -41Z M0 -107L9 -42L0 16L-9 -42Z','M-65 -41L-35 -9L-43 -6L-21 12 M65 -41L35 -9L43 -6L21 12']],
  SHM: ['#ac4338','#ffd68a',
    ['pulse','M14 -42Q74 -2 14 39Q54 -3 14 -42 M37 -48Q110 0 37 46Q90 -2 37 -48','M-27 -11Q35 18 100 -18 M-19 0Q41 28 110 -9 M-16 12Q42 39 110 5'],
    ['spin','M-74 0Q-56 -60 0 -57Q-57 -48 -74 0 M74 0Q56 60 0 57Q57 48 74 0','M-79 5C-36 -76 36 76 79 -5 M-80 -5C-36 -86 36 66 80 -15 M-79 15C-36 -66 36 86 79 5 M-28 -14L-28 -42L1 -47L1 -12']],
  STP: ['#a04223','#ffba62',
    ['rise','M12 1Q50 -33 68 1Q52 18 12 1','M28 -7L37 6 M39 -10L48 5 M50 -10L57 1'],
    ['ground','M-90 0Q0 -22 90 0Q0 15 -90 0','M-58 -9Q-73 -21 -48 -37 M-10 -13Q-26 -30 -1 -47 M38 -10Q18 -25 47 -41'],
    ['rise','M-27 19C56 -8 -47 -29 14 -63C-21 -29 86 -1 -27 19','M-34 14Q-4 1 -17 -17 M18 -56Q-8 -41 30 -18'],
    ['rush','M4 -18Q72 -47 121 -16Q97 -30 4 -5','M0 0Q72 -26 110 11Q51 -13 57 9']],
  YH: ['#904724','#ffd096',
    ['pulse','M12 -3Q57 27 70 -8Q67 36 12 -3','M26 -4C27 -25 55 -19 50 -7S34 -6 40 -12 M32 -22Q42 -32 36 -40'],
    ['rush','M18 -6Q52 -22 93 0Q36 -8 18 9','M15 -4Q53 -17 82 -3']],
  GLD: ['#995323','#ffd274',
    ['rise','M-38 -39L0 -50L38 -39L35 0L0 31L-35 0Z','M-28 -32L0 -39L28 -32L26 -4L0 20L-26 -4Z M0 -39L0 15'],
    ['ground','M-84 0L-65 -34L-39 -11L-30 -37L-6 -12L0 -56L10 -12L37 -39L42 -13L73 -32L82 0Z','M-82 2L82 2 M-62 8L62 8']],
  FXY: ['#826225','#ffe293',
    ['cut','M-5 -42L57 -7L-5 27L30 -7Z','M28 -39L80 -7L28 23 M57 -35L99 -7L57 20'],
    ['spin','M0 -67L15 -20L64 -20L24 9L39 54L0 27L-39 54L-24 9L-64 -20L-15 -20Z','M0 -52L50 -17L31 42L-31 42L-50 -17Z M0 -25L24 -8L15 20L-15 20L-24 -8Z']]
};

// All motion is sampled from the effect's clock. No new emitters or timers.
// Geometry is drawn in local coordinates, independently of the physics objects.
const TAU = Math.PI * 2;
function vfxLine(ctx, color, width) {
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function vfxHalo(ctx, x, y, radius, color) {
  if (radius < 1) return;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, color + 'ab');
  grad.addColorStop(.36, color + '54');
  grad.addColorStop(1, color + '00');
  ctx.fillStyle = grad;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

function vfxStar(ctx, x, y, r, color, aspect = 1) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    const len = i % 2 ? r * .17 : r;
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * aspect);
  }
  ctx.fillStyle = color;
  ctx.fill();
}

// Tapered brush stroke, with a narrow leading edge.
function vfxArc(ctx, x, y, rx, ry, angle, sweep, weight, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.arc(0, 0, rx, angle - sweep, angle);
  ctx.arc(0, 0, Math.max(1, rx - weight), angle, angle - sweep * .92, true);
  ctx.lineTo(rx * Math.cos(angle - sweep), rx * Math.sin(angle - sweep));
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function vfxLightning(ctx, x, y, dx, dy, phase, color, detail) {
  const len = Math.max(1, Math.hypot(dx, dy));
  const n = Math.min(28, Math.max(11, Math.ceil(len / 22)));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.lineJoin = 'bevel';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (let i = 1; i <= n; i++) {
    const u = i / n, px = u * len;
    const py = Math.sin(u * Math.PI) * (Math.sin(i * 7.91 + phase) * 17 + Math.sin(i * 2.9) * 11);
    ctx.lineTo(px, py);
    if (detail && i % 5 === 2 && u < .88) {
      const branch = i % 2 ? 1 : -1;
      ctx.lineTo(px + 11, py + 28 * branch);
      ctx.lineTo(px + 7, py + 37 * branch);
      ctx.lineTo(px + 38, py + 64 * branch);
      ctx.moveTo(px, py);
    }
  }
  if (detail) vfxLine(ctx, color + '38', 17);
  vfxLine(ctx, color, 5);
  vfxLine(ctx, '#faffff', 1.8);
  ctx.restore();
}

function drawSkyStrike(ctx, x, floor, progress, detail) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - progress ** 2);
  vfxLightning(ctx, x, floor, 0, -floor, Math.floor(progress * 4) + x, '#269cff', detail);
  vfxHalo(ctx, x, floor, 65, '#31cdff');
  vfxStar(ctx, x, floor, 75 * (1 - progress), '#eeffff', .5);
  for (let side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, floor);
    ctx.lineTo(x + side * 19, floor - 9);
    ctx.lineTo(x + side * 34, floor - 5);
    ctx.lineTo(x + side * (45 + 48 * progress), floor - 25 * progress);
    vfxLine(ctx, '#8bffff', 2);
  }
  ctx.restore();
}

// The projectile head stays on the collision point. Only its wake undulates.
function drawSpellFlight(ctx, shot, now, detail) {
  const age = Math.max(0, now - shot.startTime);
  const phase = age * .015;
  const len = Math.min(160, 26 + age * shot.speed / 1000);
  ctx.save();
  ctx.translate(shot.x, shot.y);
  ctx.scale(shot.direction, 1);
  ctx.lineJoin = ctx.lineCap = 'round';
  if (shot.type === 'waterdragon') {
    const wave = ctx.createLinearGradient(-len, 0, 0, 0);
    wave.addColorStop(0, '#1836cb00');
    wave.addColorStop(.6, '#198bf2');
    wave.addColorStop(1, '#80ffff');
    const segments = detail ? 22 : 12;
    const mid = u => Math.sin(phase - u * 7) * 19 * Math.sin(u * Math.PI);
    ctx.beginPath();
    for (let k = 0; k <= 2 * segments; k++) {
      const u = 1 - Math.abs(1 - k / segments);
      ctx.lineTo(-len * u, mid(u) + (k < segments ? 1 : -1) * 12 * (1 - u));
    }
    ctx.fillStyle = wave;
    ctx.fill();
    vfxLine(ctx, '#91faff', 1.3);
    if (detail) {
      for (let i = 1; i <= 7; i++) {
        const u = i / 9;
        vfxArc(ctx, -u * len, mid(u), 12 - 6 * u, 15 - u * 10, 1.6, 3, 2, '#caffff');
      }
    }
    vfxHalo(ctx, 0, 0, 36, '#5cdfff');
    ctx.rotate(.12 * Math.sin(phase));
    ctx.beginPath();
    ctx.moveTo(-18, 5);
    ctx.lineTo(-33, -17); ctx.lineTo(-14, -11);
    ctx.lineTo(-27, -29); ctx.lineTo(-4, -14);
    ctx.lineTo(9, -15); ctx.lineTo(22, -3);
    ctx.lineTo(5, 0); ctx.lineTo(16, 6); ctx.lineTo(-7, 9);
    ctx.closePath(); ctx.fillStyle = '#0865c5'; ctx.fill();
    vfxLine(ctx, '#bfffff', 2.4);
    vfxStar(ctx, 4, -8, 7, '#fffaac', .6);
    ctx.beginPath();
    ctx.moveTo(12, 0); ctx.bezierCurveTo(36, 4, 3, 27, -32, 15 + Math.sin(phase) * 6);
    ctx.moveTo(-5, -14); ctx.quadraticCurveTo(-24, -38, -51, -23);
    vfxLine(ctx, '#f3ffff', 1.5);
  } else if (shot.type === 'fireball') {
    vfxHalo(ctx, -7, 0, 48, '#fa4515');
    for (let i = 0; i < 3; i++) {
      const d = Math.min(114, len) * (1 - i * .25);
      const flick = Math.sin(phase * 1.7 + i * 3) * 12;
      const r = 19 - 5 * i;
      ctx.beginPath(); ctx.moveTo(-d, flick);
      ctx.bezierCurveTo(-d * .55, flick - r, -38, -r * 1.5, 0, -r);
      ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
      ctx.bezierCurveTo(-33, r, -d * .7, flick + r * 1.6, -d, flick);
      ctx.fillStyle = ['#e73511','#ff9b21','#fff7b7'][i]; ctx.fill();
    }
    vfxArc(ctx, 0, 0, 25, 25, phase, 4, 3, '#ffe578');
  } else if (shot.type === 'spiritbomb') {
    vfxHalo(ctx, 0, 0, 38, '#ff89ea');
    for (let i = 0; i < 2; i++) {
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-22, 30 * (i ? 1 : -1), -47, Math.sin(phase) * 15, -Math.min(80, len), 0);
      vfxLine(ctx, i ? '#ffb9ee' : '#ae70ff', 3);
    }
    ctx.rotate(phase * .5);
    vfxArc(ctx, 0, 0, 18, 18, 2, 5, 4, '#ffe5f8');
    vfxStar(ctx, 0, 0, 15, '#ffffff');
    vfxStar(ctx, 20, 0, 5, '#ffb3ea');
  }
  ctx.restore();
}


// Each move draws a gesture in its own space. The ink motif can be repeated,
// unfolded, or suppressed when the moving spell itself carries the design.
function stageMove(ctx, cast, shape, lines, t, open, detail) {
  const { code, light, shade } = cast;
  const a = t * TAU;
  const beat = Math.sin(Math.PI * t);
  const distance = cast.travel ?? 145;
  const stamp = (x, y, angle, scale) => {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(angle); ctx.scale(scale, scale);
    ctx.fillStyle = shade + 'a8'; ctx.fill(shape);
    ctx.lineWidth = 2.5; ctx.strokeStyle = light; ctx.stroke(shape);
    ctx.lineWidth = 1.6; ctx.strokeStyle = '#fff'; ctx.stroke(lines);
    ctx.restore();
  };
  const crescent = (x, y, r, angle, color = light) => {
    vfxArc(ctx, x, y, r, r * .74, angle, 2.95, r * .16, shade);
    vfxArc(ctx, x, y, r, r * .74, angle, 2.7, r * .09, color);
    vfxArc(ctx, x, y, r + 1, r * .74 + 1, angle, 1.9, 2, '#fff');
  };
  const strands = (span, count, twist, width) => {
    const g = ctx.createLinearGradient(0, 0, span || 1, 0);
    g.addColorStop(0, shade + '11'); g.addColorStop(.45, light); g.addColorStop(1, '#ffffff');
    for (let i = 0; i < count; i++) {
      const h = (i - (count - 1) / 2) * width;
      const offset = Math.sin(a + i) * twist;
      ctx.beginPath(); ctx.moveTo(0, h);
      ctx.bezierCurveTo(span * .32, h + offset, span * .65, -h - offset, span, -h);
      vfxLine(ctx, g, i % 2 ? 1.5 : 3);
    }
  };
  ctx.globalAlpha = Math.min(1, (1 - t) * 2);
  ctx.lineCap = ctx.lineJoin = 'round';
  if (cast.impact) {
    vfxHalo(ctx, 0, 0, 58 * (1 - t), light);
    if (code === 'WAT_002') {
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.beginPath(); ctx.moveTo(0, 17);
        ctx.quadraticCurveTo(45, 25, 58 * open, -55 * beat);
        ctx.quadraticCurveTo(24, -6, 0, 17);
        ctx.fillStyle = '#298addad'; ctx.fill(); vfxLine(ctx, '#a8ffff', 2);
        vfxArc(ctx, 0, 19, 12 + open * 65, 11, 2, 4, 5, '#bcffff');
        ctx.restore();
      }
    } else if (code === 'FIR_002') {
      for (let i = 0; i < 6; i++) {
        const angle = TAU * i / 6 + open;
        stamp(28 * open * Math.cos(angle), 28 * open * Math.sin(angle), angle + 1.72, .58 * (1 - t));
      }
      vfxStar(ctx, 0, 0, 50 * (1 - t), '#fffad5');
    } else {
      for (let i = 0; i < 7; i++) {
        const angle = TAU * i / 7 + t;
        vfxStar(ctx, 63 * open * Math.cos(angle), 63 * open * Math.sin(angle), 11 * beat, light, 1.5);
      }
    }
    return true;
  }
  switch (code) {
    case 'WND_001':
      strands(distance, 3, 44, 14);
      for (let i = 0; i < 3; i++) vfxArc(ctx, distance * (open - i * .2), 0, 12, 45 - 5 * i, a + i, 4, 3, light);
      return true;
    case 'WND_002':
      for (let i = 0; i < 4; i++) {
        const r = (42 + i * 27) * (.54 + .54 * open);
        vfxArc(ctx, Math.sin(a + i) * 11, 26 - i * 22 * open, r, r * .26, a * 1.5 + i * 2, 4.6, 14, light);
        vfxArc(ctx, 0, 22 - i * 22 * open, r, r * .26, a * 1.5 + i * 2, 4, 4, '#faffff');
      }
      return true;
    case 'FIR_001': {
      const span = Math.max(1, distance);
      const fire = ctx.createLinearGradient(0, 0, span, 0);
      fire.addColorStop(0, '#e92c0800');
      fire.addColorStop(.38, '#ef300b');
      fire.addColorStop(.8, '#ff931e');
      fire.addColorStop(1, '#fff3ac');
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const base = 12 - layer * 6;
        const x0 = span * (.1 * layer + .32 * t);
        const w = (span - x0) / 7;
        ctx.moveTo(x0, base);
        for (let i = 0; i < 7; i++) {
          const x = x0 + w * i;
          const h = (20 + 16 * Math.sin(i * 2.14 + a + layer) + 12 * i / 7) * (1 - t * .68);
          ctx.quadraticCurveTo(x + w * .28, base - 3, x - w * .53, base - h);
          ctx.quadraticCurveTo(x + w * .4, base - h * .5, x + w, base - 7);
        }
        ctx.quadraticCurveTo(span + 39, base - 26, span - 14, base + 8);
        ctx.quadraticCurveTo(span * .55, base + 17, x0, base);
        ctx.fillStyle = layer === 0 ? fire : layer === 1 ? '#ffba29ab' : '#fffaa072';
        ctx.fill();
      }
      vfxHalo(ctx, span, 0, beat * 56, light);
      vfxStar(ctx, span, 0, 27 * beat, '#fffcbb', 1.5);
      return true;
    }
    case 'FIR_002': case 'WAT_002': case 'SPI_001': case 'PSN_001':
      // The muzzle contracts into the departing projectile.
      ctx.translate(30, 8);
      for (let i = 0; i < 2; i++) vfxArc(ctx, 0, 0, 9 + 11 * beat, 18 + 19 * beat, a + i * Math.PI, 2.6, 5, light);
      vfxStar(ctx, 0, 0, 26 * (1 - t), '#fff', .7);
      return true;
    case 'FRG_001':
      ctx.translate(distance, 0);
      for (let i = 0; i < 3; i++) crescent(0, 0, 123 - i * 19, open * 8 - i * .92);
      return true;
    case 'FRG_002': {
      const chop = cast.release ? Math.min(1, t * 4) : 0;
      ctx.rotate(-1.23 + 1.38 * chop * chop);
      const size = cast.release ? 2.08 : .6 + open * 1.48;
      vfxHalo(ctx, 41, 1, 55, light);
      stamp(0, 0, 0, size);
      if (chop > .05) crescent(0, 0, 165 * size, chop * 1.45 - 1.5);
      return true;
    }
    case 'WAT_001':
      for (let i = 0; i < 2; i++) {
        ctx.save(); ctx.rotate(i ? .56 : -.56);
        vfxArc(ctx, 0, 0, 35 + beat * 9, 61, a + i * Math.PI, 5.5, 9, i ? light : '#3f9dff');
        ctx.restore();
      }
      for (let i = 0; i < 5; i++) {
        const u = a + i * TAU / 5;
        ctx.beginPath(); ctx.arc(48 * Math.cos(u), 56 * Math.sin(u), 3 + i % 3, 0, TAU);
        vfxLine(ctx, '#bcfbff', 1.7);
      }
      return true;
    case 'THU_001':
      vfxLightning(ctx, 0, 0, distance, 0, Math.floor(5 * t), '#cf8cff', detail);
      vfxStar(ctx, distance, 0, 52 * beat, light, 1.4);
      return true;
    case 'THU_002': {
      const hit = Math.min(220, Math.max(35, cast.aim ?? 92));
      const u = (t * 2) % 1;
      const h = t < .5 ? -17 : 17;
      vfxLightning(ctx, 0, h, hit, -h, Math.floor(9 * t), light, detail);
      vfxStar(ctx, hit, 0, 42 * Math.sin(Math.PI * u), '#fff59e', 1.2);
      crescent(hit, 0, 15 + u * 33, u * 5 + h);
      return true;
    }
    case 'ROC_001':
      for (let i = 0; i < 3; i++) stamp(0, 21 * (1 - open), (i - 1) * (1.26 - t * .3), .65 + .29 * open);
      return true;
    case 'ROC_002': case 'PSN_002': case 'GLD_002': case 'BST_004': {
      const extent = code === 'ROC_002' ? 160 : code === 'GLD_002' ? 122 : 67;
      ctx.translate(0, 21);
      for (const side of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(0, 0);
        for (let i = 1; i <= 9; i++) ctx.lineTo(open * side * extent * i / 9, Math.sin(i * 4) * 6);
        vfxLine(ctx, shade, 6); vfxLine(ctx, light, 1.7);
      }
      ctx.scale(.68 + open * .45, .12 + beat * 1.26);
      stamp(0, 0, 0, 1);
      if (detail) stamp(0, 3, 0, .62);
      return true;
    }
    case 'SHA_001': case 'ELF_002': case 'EXL_001':
      strands(distance, 3, 26, 9);
      for (let i = 0; i < 4; i++) {
        const pos = (open - i * .2);
        if (pos < 0) continue;
        const y = Math.sin(pos * 5 + a) * 16;
        if (code === 'SHA_001') {
          ctx.fillStyle = '#25103a9c'; ctx.beginPath(); ctx.arc(distance * pos, -21, 10, 0, TAU); ctx.fill();
          stamp(distance * pos, 0, -.18, .46);
        } else if (code === 'ELF_002') stamp(distance * pos, y, a + i * 2, .33);
        else crescent(distance * pos, y * .4, 48 - i * 6, 1 + i * .25);
      }
      return true;
    case 'SHA_002':
      for (let i = 0; i < 6; i++) {
        const u = TAU * i / 6 + (1 - open) * 2;
        stamp(83 * open * Math.cos(u), 70 * open * Math.sin(u), a + i, .28);
      }
      return true;
    case 'SPI_002': case 'FXY_002': case 'ADJ_002': {
      const high = code === 'SPI_002';
      const r = 40 + open * 64;
      for (let i = 0; i < 3; i++) vfxArc(ctx, 0, 35, r - i * 7, 18 - i * 2, i * 2 + a, 4, 4, light);
      for (let i = 0; i < 5; i++) {
        const u = TAU * i / 5 + a * .5;
        const x = Math.cos(u) * r, y = Math.sin(u) * 18;
        if (code === 'FXY_002') stamp(x, y - 30 * beat, u, .23);
        else {
          ctx.beginPath(); ctx.moveTo(x, y + 33); ctx.lineTo(x, y + 33 - beat * (high ? 135 : 55));
          vfxLine(ctx, light + '9a', 2);
          vfxStar(ctx, x, y + 33 - beat * (high ? 135 : 55), 7, light);
        }
      }
      vfxHalo(ctx, 0, -38, 64 * beat, light);
      stamp(0, -24 * open, code === 'ADJ_002' ? .2 * Math.sin(a) : 0, .42 + .66 * open);
      return true;
    }
    case 'TAI_001': case 'TAI_002':
      ctx.translate(distance, 0);
      crescent(0, -15, 68 * (.4 + open), t * 5.4 + 1);
      vfxStar(ctx, 18, 12, beat * 44, light, .65);
      if (code === 'TAI_001') stamp(0, 0, -.3, .71);
      return true;
    case 'ELF_001':
      for (let i = 0; i < 4; i++) stamp(0, 0, i * Math.PI / 2 + a * .27, .4 + .45 * open);
      vfxStar(ctx, 0, 0, 20 * beat, '#f0ff9d');
      return true;
    case 'BLD_001': case 'BLD_002': {
      const span = code === 'BLD_002' ? cast.aim ?? 135 : 88 * open;
      strands(span, 3, 39, 6);
      for (let i = 0; i < 4; i++) {
        const u = (i * .25 + t) % 1;
        stamp(span * (code === 'BLD_002' ? 1 - u : u), Math.sin(TAU * u) * 11, 1.5, .23);
      }
      return true;
    }
    case 'RNN_001': case 'RNN_002': {
      const span = distance || 140;
      ctx.rotate(code === 'RNN_001' ? -.08 : .035);
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(span + 26, 0);
      vfxLine(ctx, '#0b142b', 12 * (1 - t)); vfxLine(ctx, '#ebffff', 5 * (1 - t));
      vfxStar(ctx, span * open, 0, 52 * beat, '#fff', .74);
      for (let i = 1; i < 6; i++) stamp(span * i / 6, (i % 2 ? 1 : -1) * 36 * t, -1.2, .16);
      return true;
    }
    case 'BST_001': {
      const span = Math.min(300, Math.max(45, cast.aim ?? 180)) * (1 - t ** 3);
      ctx.beginPath(); ctx.moveTo(0, 15);
      ctx.bezierCurveTo(span * .33, -100 * beat, span * .65, 74 * beat, span, -18);
      vfxLine(ctx, shade, 17); vfxLine(ctx, light, 8); vfxLine(ctx, '#642c7b', 4);
      crescent(span, -9, 19, -a);
      return true;
    }
    case 'BST_002':
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(s * (40 + i * 13), -52);
        ctx.lineTo(s * (17 + i * 13), 48 * open); vfxLine(ctx, light, 4);
      }
      stamp(0, -35 * open, 0, .5 + .6 * open);
      return true;
    case 'SCP_001':
      for (const offset of [-1, 0, 1]) stamp(offset * open * 68, 18, .3 * offset, .5 + beat * .29);
      return true;
    case 'SCP_002': {
      const span = cast.aim ?? 185;
      for (let i = 0; i <= 10; i++) {
        ctx.beginPath();
        ctx.ellipse(span * i / 10, Math.sin(i * Math.PI / 10) * 36 * (1 - open), Math.abs(span) / 17 + 2, i % 2 ? 3 : 8, 0, 0, TAU);
        vfxLine(ctx, shade, 5); vfxLine(ctx, light, 2);
      }
      return true;
    }
    case 'ADJ_001': case 'GLD_001':
      for (let i = 0; i < 2; i++) crescent(0, 0, 63 + i * 8, 1.32 + i * Math.PI + (1 - open) * 2);
      stamp(0, 0, 0, open); return true;
    case 'EXL_002':
      for (let i = 0; i < 3; i++) crescent(33, 0, 28 + open * 32, a + i * TAU / 3);
      stamp(33, 0, a, .45); return true;
    case 'PUP_001': case 'PUP_002': {
      const span = cast.travel || 100;
      strands(span, 5, 85 * (1 - open), 15);
      const u = code === 'PUP_001' ? open : t;
      vfxStar(ctx, u * span, 0, 27 * beat, '#fff');
      stamp(span * .5, -37 * (1 - open), 0, .36 + .22 * beat);
      return true;
    }
    case 'AZR_001': case 'AZR_002':
      for (let i = 0; i < 3; i++) {
        const u = a + i * TAU / 3;
        vfxLightning(ctx, 0, 0, 62 * Math.cos(u), 61 * Math.sin(u), i + Math.floor(t * 6), light, false);
      }
      vfxStar(ctx, 0, 0, 29 * beat, '#fff'); return true;
    case 'SHM_001': case 'SHM_002':
      for (let i = 0; i < 5; i++) {
        const radius = 10 + ((t + i * .075) % 1) * 134;
        vfxArc(ctx, 0, 0, radius, radius * .6, a + i * .42, 4.7, 2.5, i % 2 ? '#fff' : light);
      }
      stamp(0, 0, 0, .7); return true;
    case 'STP_001': case 'STP_002': case 'STP_003': case 'STP_004':
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 31;
        ctx.beginPath(); ctx.moveTo(x, 14);
        ctx.bezierCurveTo(x - 31, -5, x + 37, -35, x + Math.sin(a + i) * 21, -90 * open);
        vfxLine(ctx, light + '8b', 6 - i * 2);
      }
      break;
    case 'YH_001': case 'YH_002':
      for (let i = 0; i < 3; i++) vfxArc(ctx, 42, 13, 19 + 20 * open, 8 + i * 4, i * 1.8 + a, 4, 6, code === 'YH_001' ? '#ffe3ae' : '#ff7497');
      break;
    case 'FXY_001':
      for (let i = 0; i < 3; i++) stamp(open * 80 - i * 23, 0, 0, .8 - .17 * i);
      return true;
  }
  return false;
}


class ParticleSystem {
  constructor() {
    this.particles = [];
    this.environmentParticles = [];
    this.casts = [];
    this.paths = new Map();
    this.screenShake = { intensity: 0, duration: 0 };
    this.currentMap = 'grassland';
    this.frameMs = 16;
    this.maxParticles = 96;
  }

  reset() {
    this.particles.length = this.environmentParticles.length = this.casts.length = 0;
    this.screenShake.intensity = this.screenShake.duration = 0;
  }

  // Keep skill silhouettes independent of the expendable spark budget.
  createSkillEffect(code, x, y, facing = 1, context = {}) {
    // Live channels draw their own opening, pulses and release.
    if (context.sustained) return;
    const [family, slot] = code.split('_');
    const palette = CAST_ART[family];
    const art = palette?.[Number(slot) + 1];
    if (!art) {
      console.warn('未處理的技能特效代碼', code);
      return;
    }
    const [motion] = art;
    const smoke = family === 'STP' && Number(slot) > 2;
    const duration = code === 'FRG_002' ? (context.release ? 360 : (context.charge || 700))
      : code === 'THU_002' || code === 'SHM_002' ? 620
      : motion === 'cut' ? 340 : motion === 'rush' ? 390 : 520;
    if (this.casts.length >= 8) this.casts.shift();
    this.casts.push({ code, x, y: motion === 'ground' ? y : y - 29, facing: facing < 0 ? -1 : 1,
      art, duration, impact: context.impact, release: context.release, travel: context.travel, aim: context.aim, age: 0, shade: smoke ? '#534b73' : palette[0], light: smoke ? '#d6eeff' : palette[1] });
    // Preserve these small, hand-authored animation accents.
    if (code === 'GLD_001') this.createGladiatorWillEffect(x, y);
    if (code === 'GLD_002') this.createGladiatorStompEffect(x, y);
    if (code === 'YH_001') this.createYangHongCoffeeEffect(x, y, facing);
    if (code === 'YH_002') this.createYangHongTongueEffect(x, y, facing);
  }

  renderCasts(ctx) {
    if (typeof Path2D === 'undefined') return;
    for (const cast of this.casts) {
      const { code, art, shade, light, facing } = cast;
      const [motion, body, edge] = art;
      if (!this.paths.has(code)) this.paths.set(code, [new Path2D(body), new Path2D(edge)]);
      const [shape, lines] = this.paths.get(code);
      const t = cast.age / cast.duration;
      const open = 1 - (1 - t) ** 3;
      const fade = Math.min(1, (1 - t) * 1.75);
      ctx.save();
      ctx.translate(cast.x, cast.y);
      ctx.scale(facing, 1);
      if (stageMove(ctx, cast, shape, lines, t, open, this.maxParticles > 44)) {
        ctx.restore();
        continue;
      }
      switch (motion) {
        case 'rush': ctx.translate(82 * open, -4 * open); ctx.scale(.6 + open * .6, 1 - t * .6); break;
        case 'spin': ctx.rotate(open * 2.7); ctx.scale(.52 + open * .6, .52 + open * .6); break;
        case 'ground': ctx.scale(.4 + open * .7, .2 + Math.sin(Math.PI * open) * .9); break;
        case 'rise': ctx.translate(0, 12 - open * 20); ctx.scale(.78 + .22 * open, .5 + .5 * open); break;
        case 'cut': ctx.scale(.45 + .76 * open, 1.25 - t); break;
        case 'pulse': ctx.scale(.52 + open * .72, .52 + open * .72); break;
      }
      // Crisp rim and moving specular line, without per-particle blur.
      ctx.lineJoin = ctx.lineCap = 'round';
      // One receding contour suggests motion without a trail of objects.
      if (this.maxParticles > 44 && t < .7) {
        ctx.save();
        ctx.globalAlpha = .32 * (1 - t / .7);
        ctx.strokeStyle = light;
        ctx.lineWidth = 2;
        if (motion === 'spin') ctx.rotate(-.38);
        else if (motion === 'rush' || motion === 'cut') ctx.translate(-24 * open, 4);
        else ctx.scale(.8, .8);
        ctx.stroke(shape);
        ctx.restore();
      }
      const ink = ctx.createLinearGradient(-75, 24, 98, -38);
      ink.addColorStop(0, shade);
      ink.addColorStop(.15 + .65 * open, light);
      ink.addColorStop(1, shade);
      ctx.globalAlpha = .74 * fade;
      ctx.fillStyle = ink;
      ctx.fill(shape);
      ctx.strokeStyle = shade;
      ctx.lineWidth = 5;
      ctx.stroke(shape);
      ctx.globalAlpha = fade;
      ctx.strokeStyle = light;
      ctx.lineWidth = 2.2;
      ctx.stroke(shape);
      ctx.translate(0, 3 * (1 - open));
      ctx.strokeStyle = '#fffff4';
      ctx.lineWidth = 1.8;
      ctx.stroke(lines);
      ctx.restore();
    }
  }

  burst(x, y, color, count = 4, speed = 92, life = 220) {
    const n = Math.min(count, this.maxParticles - this.particles.length);
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n + .35;
      this.particles.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 20,
        size: i % 2 ? 2 : 3, color, life, maxLife: life, alpha: 1, type: 'spark' });
    }
  }

  createEnhancedHitEffect(x, y, damage, critical) {
    this.burst(x, y - 24, critical ? '#ffe18c' : '#fff5ed', critical ? 6 : 3, 158, 160);
    if (critical) this.createScreenShake(4, 100);
  }

  createComboTrail(x, y, count) {
    if (count % 3 === 0) this.burst(x, y - 22, '#ffe48e', 3, 195, 180);
  }

  createThunderAfterimagEffect(x, y, endX, endY) {
    const n = Math.min(9, Math.ceil(Math.abs(endX - x) / 45));
    for (let i = 0; i < n; i++) {
      const t = i / n;
      this.burst(x + (endX - x) * t, y + (endY - y) * t - 25, '#fff783', 1, 18, 145);
    }
  }

  createFireballTrailEffect(x, y) { this.burst(x, y, "#ffa04c", 1, 20, 145); }
  createFireballExplosionEffect(x, y) { this.createSkillEffect('FIR_002', x, y + 29, 1, { impact: true }); }
  createWaterDragonTrailEffect(x, y) { this.burst(x, y, "#75dfff", 1, 20, 145); }
  createWaterDragonExplosionEffect(x, y) { this.createSkillEffect('WAT_002', x, y + 29, 1, { impact: true }); }
  createWaterShieldImpactEffect(x, y) { this.burst(x, y, "#75dfff", 4); }
  createWaterShieldEndEffect(x, y) { this.burst(x, y, "#75dfff", 6); }
  createWaterSlowEffect(x, y) { this.burst(x, y, "#75dfff", 2); }
  createThunderGroundMarkEffect(x, y) { this.burst(x, y, "#fff387", 4); }
  createThunderPunchImpactEffect(x, y) { this.burst(x, y, "#fff387", 5); }
  createThunderStunEffect(x, y) { this.burst(x, y, "#fff387", 3); }
  createLightningGuardEffect(x, y) { this.burst(x, y, "#fff387", 5); }
  createStunEffect(x, y) { this.burst(x, y, "#fff387", 3); }
  createRockShatterEffect(x, y) { this.burst(x, y, "#d0a173", 6); }
  createRockArmorFlashEffect(x, y) { this.burst(x, y, "#d0a173", 3); }
  createRockStunEffect(x, y) { this.burst(x, y, "#d0a173", 3); }
  createEarthquakeWallImpactEffect(x, y) { this.burst(x, y, "#d0a173", 7); }
  createShadowCloneEffect(x, y) { this.burst(x, y, "#bc95ff", 2); }
  createShadowStrikeEffect(x, y) { this.burst(x, y, "#bc95ff", 2); }
  createWindDashEffect(x, y) { this.burst(x, y, "#bc95ff", 2); }
  createVenomDartTrailEffect(x, y) { this.burst(x, y, "#98ef61", 1, 20, 145); }
  createPoisonDetonateEffect(x, y) { this.burst(x, y, "#98ef61", 6); }
  createPoisonDotEffect(x, y) { this.burst(x, y, "#98ef61", 1, 20, 145); }
  createThornTrapTriggerEffect(x, y) { this.burst(x, y, "#98ef61", 5); }
  createSuplexSlamEffect(x, y) { this.burst(x, y, "#ff7f68", 6); }
  createExecuteFinisherEffect(x, y) { this.burst(x, y, "#ff7f68", 8); }
  createFearFireZoneEffect(x, y) { this.burst(x, y, "#ff7f68", 4); }
  createRangerArrowTrailEffect(x, y) { this.burst(x, y, "#c6ffad", 1, 20, 145); }
  createRangerArrowHitEffect(x, y) { this.burst(x, y, "#c6ffad", 3); }
  createEnchantOrbEffect(x, y) { this.burst(x, y, "#c6ffad", 4); }
  createBloodBoltTrailEffect(x, y) { this.burst(x, y, "#ff426a", 1, 20, 145); }
  createBloodBoltHitEffect(x, y) { this.burst(x, y, "#ff426a", 4); }
  createFlashCutEffect(x, y) { this.burst(x, y, "#edffff", 3); }

  createGladiatorWillEffect(x, y) {
    this.particles.push({ x, y: y - 25, radius: 16, maxRadius: 46, color: '#F3B94F', life: 420, maxLife: 420, alpha: 0.72, type: 'taijutsu_impact_ring' });
    this.particles.push({ x, y: y - 25, endX: x - 23, endY: y - 5, color: '#FFE7A3', width: 4, life: 340, maxLife: 340, alpha: 0.9, type: 'impact_fist_line' });
    this.particles.push({ x, y: y - 25, endX: x + 23, endY: y - 5, color: '#D88A30', width: 4, life: 340, maxLife: 340, alpha: 0.9, type: 'impact_fist_line' });
  }

  createGladiatorStompEffect(x, y) {
    for (let ring = 0; ring < 3; ring++) {
      this.particles.push({ x, y: y + 22, radius: 8, maxRadius: 54 + ring * 23, color: ring === 1 ? '#FFF0B0' : '#D9943F', life: 500 + ring * 70, maxLife: 640, alpha: 0.74 - ring * 0.13, type: 'taijutsu_impact_ring' });
    }
    for (let shard = 0; shard < 8; shard++) {
      const side = shard % 2 ? 1 : -1;
      this.particles.push({ x: x + side * 8, y: y + 18, endX: x + side * (26 + shard * 3), endY: y + 8 - (shard % 3) * 5, color: shard % 2 ? '#E8C477' : '#FFF0C1', width: 2.5, life: 250 + (shard % 3) * 30, maxLife: 310, alpha: 0.9, type: 'impact_fist_line' });
    }
  }

  createYangHongCoffeeEffect(x, y, facing = 1) {
    const direction = facing < 0 ? -1 : 1;
    // Coffee crema and a short, readable pour stream; the gameplay's sustained
    // channel supplies repeated ticks, so this cue stays compact rather than noisy.
    this.particles.push({
      x: x + direction * 24, y: y - 38, radius: 3, maxRadius: 19,
      color: '#D99A55', life: 300, maxLife: 300, alpha: 0.8,
      type: 'coffee_crema_ring'
    });
    this.particles.push({
      x: x + direction * 18, y: y - 54, endX: x + direction * 55,
      endY: y - 33, width: 5, color: '#C47A3B', life: 260,
      maxLife: 260, alpha: 0.8, type: 'coffee_pour_stream'
    });
    for (let i = 0; i < 5; i++) {
      const progress = (i + 1) / 6;
      this.particles.push({
        x: x + direction * (22 + progress * 31),
        y: y - 50 + progress * 18 + (Math.random() - 0.5) * 7,
        vx: direction * (10 + Math.random() * 20),
        vy: -15 - Math.random() * 22,
        size: 2 + Math.random() * 2,
        color: i % 2 ? '#F5D7A0' : '#8D4E2B',
        life: 280 + Math.random() * 120, maxLife: 400,
        alpha: 0.9, type: 'coffee_splash'
      });
    }
  }

  createYangHongTongueEffect(x, y, facing = 1) {
    const direction = facing < 0 ? -1 : 1;
    // A forked, tapered lash silhouette is more legible than a generic burst.
    const originX = x + direction * 20;
    const originY = y - 42;
    const tipX = x + direction * 108;
    const tipY = y - 46;
    this.particles.push({
      x: originX, y: originY, endX: tipX, endY: tipY,
      width: 7, color: '#F06B88', life: 260, maxLife: 260,
      alpha: 0.95, type: 'tongue_lash'
    });
    this.particles.push({
      x: originX + direction * 10, y: originY - 5,
      endX: tipX - direction * 8, endY: tipY - 7,
      width: 2, color: '#FFD0D7', life: 230, maxLife: 230,
      alpha: 0.95, type: 'tongue_highlight'
    });
    this.particles.push({
      x: tipX, y: tipY, radius: 3, maxRadius: 22,
      color: '#FF8CA2', life: 300, maxLife: 300, alpha: 0.8,
      type: 'tongue_impact_ring'
    });
  }

  // 八名基礎忍者的普攻不再共用同一種命中火花；這些效果只負責演出，不改變判定。
  createElementalBasicAttackEffect(element, x, y, facing, reach = 74) {
    const handX = x + facing * 24;
    const handY = y - 28;
    const tipX = x + facing * reach;

    if (element === 'fujin') {
      for (let trail = 0; trail < 3; trail++) {
        const lift = -18 + trail * 13;
        this.particles.push({
          x: handX, y: handY + lift,
          endX: tipX, endY: handY - lift * 0.35,
          color: trail === 1 ? '#E7FFFF' : '#59D9F5', width: 2 + (trail === 1 ? 1 : 0),
          life: 170 + trail * 35, maxLife: 275, alpha: 0.9 - trail * 0.16, type: 'wind_attack_cut'
        });
      }
      return;
    }

    if (element === 'katon') {
      for (let spark = 0; spark < 5; spark++) {
        const spread = (Math.random() - 0.5) * 42;
        this.particles.push({
          x: handX + facing * (12 + Math.random() * 18), y: handY + spread * 0.24,
          vx: facing * (85 + Math.random() * 90), vy: spread - 55 - Math.random() * 35,
          size: 2 + Math.random() * 3, color: spark % 3 === 0 ? '#FFF3B0' : spark % 2 ? '#FF8A00' : '#FF3D21',
          life: 280 + Math.random() * 130, maxLife: 410, alpha: 0.95, type: 'fire_spark'
        });
      }
      this.particles.push({ x: handX + facing * 28, y: handY, radius: 4, maxRadius: 26, color: '#FF5A1F', life: 230, maxLife: 230, alpha: 0.55, type: 'fire_attack_ring' });
      return;
    }

    if (element === 'suijin') {
      this.particles.push({ x: handX, y: handY + 4, endX: tipX, endY: handY - 5, color: '#B8F4FF', width: 4, life: 260, maxLife: 260, alpha: 0.75, type: 'water_stream' });
      for (let drop = 0; drop < 5; drop++) {
        const progress = (drop + 1) / 8;
        this.particles.push({
          x: handX + facing * reach * progress, y: handY + Math.sin(progress * Math.PI) * -16 + (Math.random() - 0.5) * 10,
          vx: facing * (12 + Math.random() * 18), vy: -20 - Math.random() * 24,
          size: 2 + Math.random() * 2, color: drop % 2 ? '#4FC3F7' : '#E1F5FE',
          life: 330, maxLife: 330, alpha: 0.85, type: 'water_splash'
        });
      }
      return;
    }

    if (element === 'raijin') {
      const midpointX = x + facing * (reach * 0.48);
      for (let bolt = 0; bolt < 3; bolt++) {
        const offset = (bolt - 1) * 9;
        this.particles.push({
          x: handX, y: handY + offset,
          endX: midpointX + facing * 12, endY: handY - offset * 1.6,
          color: bolt === 1 ? '#FFFFFF' : '#FFE94A', width: bolt === 1 ? 3 : 2,
          life: 130 + bolt * 25, maxLife: 190, alpha: 1 - bolt * 0.18, type: 'thunder_lightning_bolt'
        });
        this.particles.push({
          x: midpointX + facing * 12, y: handY - offset * 1.6,
          endX: tipX, endY: handY + offset * 0.5,
          color: bolt === 1 ? '#FFFFFF' : '#FFF176', width: bolt === 1 ? 3 : 2,
          life: 120 + bolt * 25, maxLife: 190, alpha: 1 - bolt * 0.18, type: 'thunder_lightning_bolt'
        });
      }
      return;
    }

    if (element === 'doton') {
      for (let chip = 0; chip < 5; chip++) {
        const angle = -1.35 + Math.random() * 1.1;
        this.particles.push({
          x: handX + facing * 16, y: handY + 18,
          vx: facing * (44 + Math.random() * 62), vy: Math.sin(angle) * (45 + Math.random() * 42) - 38,
          size: 3 + Math.random() * 4, color: chip % 2 ? '#A1887F' : '#6D4C41',
          life: 390, maxLife: 390, alpha: 0.92, type: 'rock_debris'
        });
      }
      this.particles.push({ x: handX + facing * 24, y: handY + 26, endX: tipX, endY: handY + 30, color: '#5D4037', width: 3, life: 260, maxLife: 260, alpha: 0.8, type: 'ground_crack' });
      return;
    }

    if (element === 'kage') {
      for (let shade = 0; shade < 4; shade++) {
        this.particles.push({
          x: handX - facing * shade * 13, y: handY - 8 + shade * 7,
          vx: facing * (34 + shade * 13), vy: -12 + shade * 7,
          size: 7 - shade, color: shade === 0 ? '#C4B5FD' : '#3B1B63',
          life: 235 + shade * 35, maxLife: 340, alpha: 0.68, type: 'shadow_trail'
        });
      }
      this.particles.push({ x: handX, y: handY - 4, endX: tipX, endY: handY - 15, color: '#D8B4FE', width: 2.5, life: 185, maxLife: 185, alpha: 0.9, type: 'blade_slash' });
      return;
    }

    if (element === 'rei') {
      for (let charm = 0; charm < 5; charm++) {
        const progress = (charm + 1) / 6;
        this.particles.push({
          x: handX + facing * reach * progress, y: handY - 10 + Math.sin(progress * Math.PI) * -12,
          vx: facing * (12 + charm * 5), vy: -34 - charm * 6,
          size: 3 + (charm % 2), color: charm % 2 ? '#FCE4EC' : '#F48FB1',
          life: 390, maxLife: 390, alpha: 0.88, type: 'spirit_burst'
        });
      }
      this.particles.push({ x: tipX, y: handY - 8, radius: 3, maxRadius: 20, color: '#F8BBD0', life: 270, maxLife: 270, alpha: 0.72, type: 'spirit_attack_ring' });
      return;
    }

    if (element === 'dokusei') {
      for (let drop = 0; drop < 5; drop++) {
        const spread = (drop - 3) * 6;
        this.particles.push({
          x: handX + facing * (15 + drop * 5), y: handY + spread * 0.32,
          vx: facing * (42 + Math.random() * 52), vy: spread - 38 - Math.random() * 20,
          size: 2 + Math.random() * 2.5, color: drop % 2 ? '#B6FF52' : '#42C978',
          life: 360, maxLife: 360, alpha: 0.9, type: 'poison_drip'
        });
      }
      this.particles.push({ x: tipX, y: handY + 2, radius: 4, maxRadius: 24, color: '#76FF03', life: 280, maxLife: 280, alpha: 0.56, type: 'poison_attack_ring' });
      return;
    }

    if (element === 'taijutsu') {
      for (let burst = 0; burst < 5; burst++) {
        const angle = -1.15 + Math.random() * 2.3;
        this.particles.push({ x: handX + facing * 14, y: handY + 7, vx: Math.cos(angle) * (85 + Math.random() * 60) * facing, vy: Math.sin(angle) * (78 + Math.random() * 56), size: 2 + Math.random() * 3, color: burst % 2 ? '#FF8A80' : '#FF5252', life: 255, maxLife: 255, alpha: 0.92, type: 'rock_debris' });
      }
      this.particles.push({ x: handX + facing * 16, y: handY + 13, endX: tipX, endY: handY + 13, color: '#FFE2E2', width: 4, life: 145, maxLife: 145, alpha: 0.86, type: 'impact_fist_line' });
      return;
    }

    if (element === 'ranger') {
      this.particles.push({ x: handX, y: handY, endX: tipX + facing * 48, endY: handY - 6, color: '#E6FFB8', width: 1.5, life: 240, maxLife: 240, alpha: 0.78, type: 'ranger_arrow_line' });
      for (let leaf = 0; leaf < 4; leaf++) {
        this.particles.push({ x: handX + facing * (14 + leaf * 13), y: handY + (leaf - 1.5) * 7, vx: facing * (25 + leaf * 7), vy: -22 - leaf * 8, size: 2.5 + Math.random() * 2, color: leaf % 2 ? '#B8F58A' : '#4CAF50', life: 340, maxLife: 340, alpha: 0.82, type: 'wind_blade' });
      }
      return;
    }

    if (element === 'warlock') {
      for (let link = 0; link < 5; link++) {
        this.particles.push({ x: handX + facing * link * 13, y: handY + Math.sin(link * 1.8) * 7, endX: handX + facing * (link * 13 + 11), endY: handY + Math.sin((link + 1) * 1.8) * 7, color: link % 2 ? '#FF8A9A' : '#9B1028', width: 3, life: 300, maxLife: 300, alpha: 0.85, type: 'blood_chain_line' });
      }
      return;
    }

    if (element === 'ronin') {
      this.particles.push({ x: handX - facing * 8, y: handY + 11, endX: tipX + facing * 18, endY: handY - 21, color: '#FFFFFF', width: 3.5, life: 175, maxLife: 175, alpha: 0.92, type: 'blade_slash' });
      this.particles.push({ x: handX, y: handY + 18, endX: tipX, endY: handY - 5, color: '#90A4AE', width: 2, life: 240, maxLife: 240, alpha: 0.7, type: 'blade_slash' });
      return;
    }

    if (element === 'beastmaster') {
      for (let claw = 0; claw < 3; claw++) {
        const lift = (claw - 1) * 12;
        this.particles.push({ x: handX, y: handY + lift, endX: tipX, endY: handY + lift - 18, color: claw === 1 ? '#FFE0A5' : '#9B7650', width: claw === 1 ? 4 : 2.5, life: 210, maxLife: 210, alpha: 0.86, type: 'beast_claw_line' });
      }
      return;
    }

    if (element === 'scorpion') {
      const segments = Math.max(4, Math.round(reach / 35));
      for (let segment = 0; segment < segments; segment++) {
        const offsetY = Math.sin(segment * 1.25) * 11;
        this.particles.push({ x: handX + facing * segment * 34, y: handY + offsetY, endX: handX + facing * (segment + 1) * 34, endY: handY + Math.sin((segment + 1) * 1.25) * 11, color: segment === segments - 1 ? '#FF7A7A' : '#8B1E2D', width: segment === segments - 1 ? 4 : 2.5, life: 280, maxLife: 280, alpha: 0.85, type: 'scorpion_whip_line' });
      }
      return;
    }

    if (element === 'adjudicator') {
      this.particles.push({ x: handX, y: handY - 24, endX: tipX, endY: handY + 22, color: '#FFF8D5', width: 6, life: 230, maxLife: 230, alpha: 0.84, type: 'gavel_swing_line' });
      this.particles.push({ x: tipX, y: handY + 22, radius: 3, maxRadius: 24, color: '#D4A72C', life: 220, maxLife: 220, alpha: 0.72, type: 'gavel_stamp_ring' });
      return;
    }

    if (element === 'exileblade') {
      for (let blade = 0; blade < 3; blade++) {
        this.particles.push({ x: handX - facing * blade * 10, y: handY + (blade - 1) * 11, endX: tipX + facing * (16 + blade * 9), endY: handY - (blade - 1) * 10, color: blade === 1 ? '#E5FFFF' : '#49D8D3', width: blade === 1 ? 3 : 2, life: 175 + blade * 35, maxLife: 260, alpha: 0.86, type: 'exile_wind_blade' });
      }
      return;
    }
    if (element === 'forgefire') {
      this.particles.push({ x: handX, y: handY + 8, endX: tipX + facing * 22, endY: handY - 19, color: '#FFE08A', width: 5, life: 210, maxLife: 210, alpha: 0.9, type: 'flame_blade_line' });
      for (let spark = 0; spark < 5; spark++) this.particles.push({ x: handX + facing * (20 + spark * 9), y: handY + (spark - 2) * 7, vx: facing * (38 + spark * 7), vy: -28 - spark * 6, size: 2 + Math.random() * 2, color: spark % 2 ? '#FFB000' : '#FF5A1F', life: 280, maxLife: 280, alpha: 0.88, type: 'fire_spark' });
      return;
    }
    if (element === 'puppeteer') {
      for (let thread = 0; thread < 4; thread++) this.particles.push({ x: handX, y: handY + (thread - 1.5) * 9, endX: tipX, endY: handY - (thread - 1.5) * 10, color: thread % 2 ? '#E9D5FF' : '#A855F7', width: 1.5, life: 240, maxLife: 240, alpha: 0.8, type: 'puppet_thread_line' });
      return;
    }
    if (element === 'azure_disciple') {
      for (let bolt = 0; bolt < 3; bolt++) this.particles.push({ x: handX, y: handY + (bolt - 1) * 8, endX: tipX, endY: handY - (bolt - 1) * 10, color: bolt === 1 ? '#FFFFFF' : '#75D9FF', width: bolt === 1 ? 3 : 2, life: 160, maxLife: 160, alpha: 0.9, type: 'thunder_lightning_bolt' });
      return;
    }
    if (element === 'shamisen') {
      for (let wave = 0; wave < 3; wave++) this.particles.push({ x: handX, y: handY + (wave - 1) * 8, endX: tipX, endY: handY + (wave - 1) * 14, color: wave === 1 ? '#FFF0D6' : '#FFD180', width: wave === 1 ? 3 : 2, life: 260, maxLife: 260, alpha: 0.82, type: 'shamisen_attack_wave' });
    }
    if (element === 'gladiator') {
      this.particles.push({ x: handX, y: handY + 8, endX: tipX, endY: handY + 2, color: '#F4D28D', width: 4, life: 190, maxLife: 190, alpha: 0.9, type: 'impact_fist_line' });
      this.particles.push({ x: tipX, y: handY + 2, radius: 3, maxRadius: 21, color: '#C93636', life: 230, maxLife: 230, alpha: 0.68, type: 'taijutsu_impact_ring' });
    }
  }

  createElementalImpactEffect(element, x, y) {
    if (element === 'fujin') {
      for (let ring = 0; ring < 2; ring++) {
        this.particles.push({ x, y: y - 18, radius: 6, maxRadius: 35 + ring * 18, color: ring ? '#4FC3F7' : '#E7FFFF', life: 260, maxLife: 260, alpha: 0.7 - ring * 0.18, type: 'wind_impact_ring' });
      }
      return;
    }
    if (element === 'katon') {
      for (let ember = 0; ember < 5; ember++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 55 + Math.random() * 75;
        this.particles.push({ x, y: y - 20, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 36, size: 2 + Math.random() * 3, color: ember % 3 ? '#FF5A1F' : '#FFE082', life: 360, maxLife: 360, alpha: 1, type: 'explosion_fire' });
      }
      return;
    }
    if (element === 'suijin') {
      this.particles.push({ x, y: y - 18, radius: 4, maxRadius: 48, color: '#E1F5FE', life: 320, maxLife: 320, alpha: 0.8, type: 'water_ripple_ring' });
      for (let splash = 0; splash < 5; splash++) {
        this.particles.push({ x, y: y - 16, vx: (Math.random() - 0.5) * 130, vy: -55 - Math.random() * 85, size: 2 + Math.random() * 3, color: splash % 2 ? '#4FC3F7' : '#B3E5FC', life: 420, maxLife: 420, alpha: 0.9, type: 'water_splash' });
      }
      return;
    }
    if (element === 'raijin') {
      this.particles.push({ x, y: y - 18, radius: 4, maxRadius: 52, color: '#FFFFFF', life: 170, maxLife: 170, alpha: 0.9, type: 'thunder_punch_ring' });
      for (let spark = 0; spark < 5; spark++) {
        const angle = (Math.PI * 2 / 12) * spark;
        this.particles.push({ x, y: y - 18, endX: x + Math.cos(angle) * (22 + Math.random() * 32), endY: y - 18 + Math.sin(angle) * (22 + Math.random() * 32), color: spark % 3 ? '#FFEB3B' : '#FFFFFF', width: 2, life: 220, maxLife: 220, alpha: 1, type: 'thunder_lightning_bolt' });
      }
      return;
    }
    if (element === 'doton') {
      this.particles.push({ x, y: y - 5, radius: 3, maxRadius: 54, color: '#A1887F', life: 300, maxLife: 300, alpha: 0.72, type: 'rock_impact_ring' });
      for (let chip = 0; chip < 5; chip++) {
        this.particles.push({ x, y: y - 10, vx: (Math.random() - 0.5) * 155, vy: -48 - Math.random() * 84, size: 3 + Math.random() * 4, color: chip % 2 ? '#8D6E63' : '#BCAAA4', life: 430, maxLife: 430, alpha: 0.95, type: 'rock_debris' });
      }
      return;
    }
    if (element === 'kage') {
      for (let slash = 0; slash < 3; slash++) {
        const lift = (slash - 1) * 14;
        this.particles.push({ x: x - 24, y: y - 20 + lift, endX: x + 28, endY: y - 27 - lift, color: slash === 1 ? '#E9D5FF' : '#6D28D9', width: slash === 1 ? 3 : 2, life: 230, maxLife: 230, alpha: 0.9, type: 'blade_slash' });
      }
      this.particles.push({ x, y: y - 18, radius: 4, maxRadius: 38, color: '#4C1D95', life: 280, maxLife: 280, alpha: 0.65, type: 'shadow_impact_wave' });
      return;
    }
    if (element === 'rei') {
      this.particles.push({ x, y: y - 20, radius: 3, maxRadius: 48, color: '#FCE4EC', life: 340, maxLife: 340, alpha: 0.8, type: 'spirit_impact_ring' });
      for (let wisp = 0; wisp < 5; wisp++) {
        this.particles.push({ x, y: y - 18, vx: (Math.random() - 0.5) * 105, vy: -48 - Math.random() * 74, size: 2 + Math.random() * 3, color: wisp % 2 ? '#F48FB1' : '#FFF1F7', life: 440, maxLife: 440, alpha: 0.9, type: 'spirit_burst' });
      }
      return;
    }
    if (element === 'dokusei') {
      this.particles.push({ x, y: y - 16, radius: 4, maxRadius: 42, color: '#9CFF39', life: 360, maxLife: 360, alpha: 0.7, type: 'poison_impact_ring' });
      for (let splash = 0; splash < 5; splash++) {
        this.particles.push({ x, y: y - 16, vx: (Math.random() - 0.5) * 125, vy: -34 - Math.random() * 78, size: 2 + Math.random() * 3, color: splash % 2 ? '#7CFF5B' : '#21A35A', life: 430, maxLife: 430, alpha: 0.9, type: 'poison_drip' });
      }
      return;
    }
    if (element === 'taijutsu') {
      this.particles.push({ x, y: y - 7, radius: 3, maxRadius: 58, color: '#FF8A80', life: 240, maxLife: 240, alpha: 0.85, type: 'taijutsu_impact_ring' });
      for (let impact = 0; impact < 5; impact++) {
        const angle = Math.PI * 2 * impact / 12;
        this.particles.push({ x, y: y - 16, endX: x + Math.cos(angle) * (24 + Math.random() * 30), endY: y - 16 + Math.sin(angle) * (18 + Math.random() * 26), color: impact % 2 ? '#FF5252' : '#FFE2E2', width: 2.5, life: 185, maxLife: 185, alpha: 0.9, type: 'impact_fist_line' });
      }
      return;
    }
    if (element === 'ranger') {
      this.particles.push({ x, y: y - 18, radius: 4, maxRadius: 34, color: '#D8FF83', life: 260, maxLife: 260, alpha: 0.76, type: 'ranger_leaf_ring' });
      for (let leaf = 0; leaf < 5; leaf++) {
        this.particles.push({ x, y: y - 17, vx: (Math.random() - 0.5) * 112, vy: -28 - Math.random() * 68, size: 2 + Math.random() * 2, color: leaf % 2 ? '#8BC34A' : '#E6FFB8', life: 330, maxLife: 330, alpha: 0.88, type: 'wind_blade' });
      }
      return;
    }
    if (element === 'warlock') {
      this.particles.push({ x, y: y - 18, radius: 4, maxRadius: 42, color: '#FF4D67', life: 310, maxLife: 310, alpha: 0.72, type: 'blood_impact_ring' });
      for (let drop = 0; drop < 5; drop++) {
        this.particles.push({ x, y: y - 18, vx: (Math.random() - 0.5) * 112, vy: -30 - Math.random() * 76, size: 2 + Math.random() * 3, color: drop % 2 ? '#FF6B7B' : '#850019', life: 390, maxLife: 390, alpha: 0.88, type: 'poison_drip' });
      }
      return;
    }
    if (element === 'ronin') {
      for (let cut = 0; cut < 3; cut++) {
        this.particles.push({ x: x - 31, y: y - 10 + cut * 13, endX: x + 34, endY: y - 37 + cut * 10, color: cut === 1 ? '#FFFFFF' : '#B0BEC5', width: cut === 1 ? 3 : 2, life: 220, maxLife: 220, alpha: 0.88, type: 'blade_slash' });
      }
      this.particles.push({ x, y: y - 18, radius: 3, maxRadius: 35, color: '#ECEFF1', life: 210, maxLife: 210, alpha: 0.65, type: 'ronin_cut_ring' });
      return;
    }
    if (element === 'beastmaster') {
      this.particles.push({ x, y: y - 16, radius: 3, maxRadius: 46, color: '#D7B980', life: 260, maxLife: 260, alpha: 0.7, type: 'beast_claw_ring' });
      for (let claw = 0; claw < 3; claw++) this.particles.push({ x: x - 22, y: y - 9 + claw * 12, endX: x + 26, endY: y - 28 + claw * 12, color: claw === 1 ? '#FFE0A5' : '#8C6544', width: 3, life: 230, maxLife: 230, alpha: 0.9, type: 'beast_claw_line' });
      return;
    }
    if (element === 'scorpion') {
      this.particles.push({ x, y: y - 15, radius: 4, maxRadius: 38, color: '#FF6B6B', life: 300, maxLife: 300, alpha: 0.72, type: 'scorpion_sting_ring' });
      for (let drop = 0; drop < 5; drop++) this.particles.push({ x, y: y - 16, vx: (Math.random() - 0.5) * 95, vy: -38 - Math.random() * 60, size: 2 + Math.random() * 2, color: drop % 2 ? '#D32F2F' : '#7A1522', life: 350, maxLife: 350, alpha: 0.88, type: 'poison_drip' });
      return;
    }
    if (element === 'adjudicator') {
      this.particles.push({ x, y: y - 10, radius: 4, maxRadius: 48, color: '#FFF8D5', life: 260, maxLife: 260, alpha: 0.76, type: 'verdict_stamp_ring' });
      this.particles.push({ x: x - 28, y: y - 31, endX: x + 28, endY: y + 12, color: '#D4A72C', width: 4, life: 240, maxLife: 240, alpha: 0.88, type: 'gavel_swing_line' });
      return;
    }
    if (element === 'exileblade') {
      this.particles.push({ x, y: y - 17, radius: 4, maxRadius: 44, color: '#83FFF6', life: 250, maxLife: 250, alpha: 0.76, type: 'exile_impact_ring' });
      for (let cut = 0; cut < 4; cut++) this.particles.push({ x: x - 27, y: y - 25 + cut * 13, endX: x + 30, endY: y - 38 + cut * 10, color: cut % 2 ? '#E5FFFF' : '#4DE6DD', width: 2.5, life: 210, maxLife: 210, alpha: 0.88, type: 'exile_wind_blade' });
      return;
    }
    if (element === 'forgefire') {
      this.particles.push({ x, y: y - 17, radius: 4, maxRadius: 48, color: '#FFB000', life: 240, maxLife: 240, alpha: 0.75, type: 'forge_impact_ring' });
      for (let ember = 0; ember < 5; ember++) this.particles.push({ x, y: y - 17, vx: (Math.random() - 0.5) * 130, vy: -35 - Math.random() * 75, size: 2 + Math.random() * 3, color: ember % 2 ? '#FFB000' : '#FF4D00', life: 340, maxLife: 340, alpha: 0.9, type: 'explosion_fire' });
      return;
    }
    if (element === 'puppeteer') {
      this.particles.push({ x, y: y - 16, radius: 4, maxRadius: 40, color: '#D8B4FE', life: 300, maxLife: 300, alpha: 0.72, type: 'puppet_impact_ring' });
      for (let needle = 0; needle < 5; needle++) { const angle = Math.PI * 2 * needle / 6; this.particles.push({ x, y: y - 16, endX: x + Math.cos(angle) * 38, endY: y - 16 + Math.sin(angle) * 30, color: '#F3E5F5', width: 1.5, life: 250, maxLife: 250, alpha: 0.82, type: 'phantom_needle_line' }); }
      return;
    }
    if (element === 'azure_disciple') {
      this.particles.push({ x, y: y - 17, radius: 4, maxRadius: 46, color: '#FFFFFF', life: 190, maxLife: 190, alpha: 0.86, type: 'azure_impact_ring' });
      return;
    }
    if (element === 'shamisen') {
      for (let ring = 0; ring < 3; ring++) this.particles.push({ x, y: y - 16, radius: 4, maxRadius: 30 + ring * 17, color: ring === 1 ? '#FFF0D6' : '#FFD180', life: 320, maxLife: 320, alpha: 0.74 - ring * 0.13, type: 'shamisen_impact_ring' });
    }
    if (element === 'gladiator') {
      this.particles.push({ x, y: y + 18, radius: 5, maxRadius: 46, color: '#F3B94F', life: 300, maxLife: 300, alpha: 0.82, type: 'taijutsu_impact_ring' });
      for (let chip = 0; chip < 4; chip++) {
        const side = chip % 2 ? 1 : -1;
        this.particles.push({ x: x + side * 5, y: y + 20, endX: x + side * (20 + chip * 5), endY: y + 5, color: '#E4C17A', width: 2, life: 180, maxLife: 180, alpha: 0.85, type: 'impact_fist_line' });
      }
    }
  }
  createScreenShake(intensity, duration) {
    this.screenShake = {
      intensity: intensity,
      duration: duration,
      startTime: Date.now()
    };
  }

  update(deltaTime) {
    // Drop decoration first on slower devices. Ignore tab suspension for load estimates.
    if (deltaTime > 0 && deltaTime < 150) {
      this.frameMs += (deltaTime - this.frameMs) * .08;
      if (this.frameMs > 24) this.maxParticles = 44;
      else if (this.frameMs < 19) this.maxParticles = 96;
    }
    let live = 0;
    for (const c of this.casts) {
      c.age += deltaTime;
      if (c.age < c.duration) this.casts[live++] = c;
    }
    this.casts.length = live;
    if (this.particles.length > this.maxParticles) {
      this.particles.splice(0, this.particles.length - this.maxParticles);
    }
    let writeIdx = 0;
    for (let readIdx = 0; readIdx < this.particles.length; readIdx++) {
      const particle = this.particles[readIdx];
      particle.life -= deltaTime;

      if (particle.life <= 0) continue; // 頝喲?撌脫香鈭∠?蝎?

      if (particle.vx !== undefined) particle.x += particle.vx * deltaTime / 1000;
      if (particle.vy !== undefined) {
        particle.y += particle.vy * deltaTime / 1000;

        if (particle.type === 'fire_spark' || particle.type === 'ember' ||
            particle.type === 'launch_spark' || particle.type === 'explosion_fire') {
          particle.vy += 150 * deltaTime / 1000;
        }

        if (particle.type === 'water_drop' || particle.type === 'water_splash' ||
            particle.type === 'water_splash_large' || particle.type === 'water_drip') {
          particle.vy += 200 * deltaTime / 1000;
        }

        if (particle.type === 'water_bubble') {
          particle.vy -= 50 * deltaTime / 1000;
        }

        if ((particle.type === 'dragon_body' || particle.type === 'dragon_head' || particle.type === 'dragon_eye') && particle.wavePhase !== undefined) {
          particle.y += Math.sin(Date.now() * 0.004 + particle.wavePhase) * (particle.waveAmp || 0.3);
        }

        if (particle.type === 'shadow_particle' || particle.type === 'shadow_burst' ||
            particle.type === 'clone_particle' || particle.type === 'shadow_fade') {
          particle.vy += 100 * deltaTime / 1000;
        }
      }

      if (particle.type === 'defend_shield_orbit') {
        particle.angle += 0.02;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'water_shield_orbit' || particle.type === 'water_droplet' ||
          particle.type === 'water_wrap') {
        particle.angle += particle.rotationSpeed || 0.01;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'thunder_fist_orbit' || particle.type === 'thunder_stun_orbit') {
        particle.angle += particle.rotationSpeed || 0.05;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'stun_star') {
        particle.angle += 0.05;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'rock_debris' || particle.type === 'earthquake_debris' ||
          particle.type === 'earthquake_stone' || particle.type === 'wall_rock_splash') {
        particle.vy += 200 * deltaTime / 1000;
      }

      if (particle.type === 'rock_orbit') {
        particle.angle += particle.rotationSpeed || 0.015;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'rock_stun_symbol') {
        particle.angle += particle.rotationSpeed || 0.1;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'counter_aura') {
        particle.angle += particle.rotationSpeed || 0.05;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'spirit_trail' || particle.type === 'spirit_burst' ||
          particle.type === 'talisman_ash' || particle.type === 'judgment_radiance') {
        particle.vy += 80 * deltaTime / 1000;
      }

      if (particle.type === 'spirit_orbit' || particle.type === 'heal_aura' ||
          particle.type === 'judgment_aura' || particle.type === 'judgment_heal_aura') {
        particle.angle += particle.rotationSpeed || 0.05;
        particle.x = particle.baseX + Math.cos(particle.angle) * particle.radius;
        particle.y = particle.baseY + Math.sin(particle.angle) * particle.radius;
      }

      if (particle.type === 'poison_drip') {
        particle.vy += 150 * deltaTime / 1000;
      }

      if (particle.type === 'judgment_beam' && particle.currentY !== undefined) {
        const progress = 1 - (particle.life / particle.maxLife);
        particle.currentY = particle.targetY * progress;
      }

      if (particle.type === 'combo_spark' && particle.gravity) {
        particle.vy += particle.gravity * deltaTime / 1000;
      }

      if (particle.gravity && particle.type !== 'combo_spark') {
        particle.vy += particle.gravity * deltaTime / 1000;
      }

      particle.alpha = particle.life / particle.maxLife;

      this.particles[writeIdx++] = particle;
    }
    this.particles.length = writeIdx;

    this.updateEnvironmentParticles(deltaTime);

    if (this.screenShake.duration > 0) {
      this.screenShake.duration -= deltaTime;
      if (this.screenShake.duration <= 0) this.screenShake.intensity = 0;
    }
  }

  render(ctx) {
    ctx.save();
    if (this.screenShake.intensity > 0) {
      const shakeX = (Math.random() - 0.5) * this.screenShake.intensity;
      const shakeY = (Math.random() - 0.5) * this.screenShake.intensity;
      ctx.translate(shakeX, shakeY);
    }

    // 粒子可在同一幀被建立、更新與繪製；為避免壽命插值短暫超出 0~1，
    // 所有圓形半徑都在進入 Canvas API 前統一限制在合法範圍。
    const renderProgress = particle => {
      const life = Number(particle.life);
      const maxLife = Number(particle.maxLife);
      if (!Number.isFinite(life) || !Number.isFinite(maxLife) || maxLife <= 0) return 0;
      return Math.max(0, Math.min(1, 1 - life / maxLife));
    };
    const nonNegative = value => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;

    // A hit stop can skip update while combat is still emitting effects.
    if (this.particles.length > this.maxParticles) {
      this.particles.splice(0, this.particles.length - this.maxParticles);
    }
    this.particles.forEach(particle => {
      ctx.save();
      if (!Number.isFinite(particle.x) || !Number.isFinite(particle.y)) {
        ctx.restore();
        return;
      }
      if (particle.size !== undefined) particle.size = nonNegative(particle.size);
      if (particle.radius !== undefined) particle.radius = nonNegative(particle.radius);
      if (particle.maxRadius !== undefined) particle.maxRadius = nonNegative(particle.maxRadius);
      ctx.globalAlpha = particle.alpha || 1;

      if (particle.type === 'fire_aura' || particle.type === 'fire_trail' ||
          particle.type === 'fire_thrust' || particle.type === 'explosion_fire' ||
          particle.type === 'vortex_fire' || particle.type === 'fireball_trail' ||
          particle.type === 'fire_afterimage') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'shadow_trail' || particle.type === 'shadow_afterimage' ||
          particle.type === 'shadow_particle' || particle.type === 'shadow_burst' ||
          particle.type === 'clone_particle' || particle.type === 'shadow_spiral' ||
          particle.type === 'counter_burst' || particle.type === 'shadow_smoke' ||
          particle.type === 'shadow_blade' || particle.type === 'shadow_sparkle') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'blade_slash' || particle.type === 'crit_slash') {
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = particle.width || 3;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : particle.type === 'crit_slash' ? 15 : 10;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.endX, particle.endY);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'shadow_ring' || particle.type === 'shadow_impact_wave' ||
               particle.type === 'counter_wave' || particle.type === 'shadow_wave') {
        const progress = renderProgress(particle);
        particle.radius = particle.maxRadius * progress;

        ctx.strokeStyle = particle.color;
        ctx.lineWidth = 2;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'shadow_ground' || particle.type === 'shadow_mark') {
        if (particle.size && !isNaN(particle.size) && isFinite(particle.size)) {
          const gradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size
          );
          gradient.addColorStop(0, particle.color);
          gradient.addColorStop(1, 'transparent');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (particle.endX !== undefined && particle.endY !== undefined) {
          ctx.strokeStyle = particle.color;
          ctx.lineWidth = particle.width || 2;
          ctx.globalAlpha = particle.alpha || 0.7;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.endX, particle.endY);
          ctx.stroke();
        }
      }
      else if (particle.type === 'crit_burst' || particle.type === 'counter_flash') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 12;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'shadow_symbol' || particle.type === 'skull_symbol') {
        ctx.font = `${particle.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : particle.type === 'skull_symbol' ? 20 : 15;
        ctx.fillText(particle.text, particle.x, particle.y);
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'counter_aura' || particle.type === 'shadow_counter_aura') {
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size || 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'thunder_spark' || particle.type === 'static_spark' ||
               particle.type === 'thunder_trail' || particle.type === 'thunder_flicker' ||
               particle.type === 'thunder_afterimage' || particle.type === 'thunder_chain' ||
               particle.type === 'thunder_spark_fist' || particle.type === 'air_static' ||
               particle.type === 'thunder_impact_flash' || particle.type === 'thunder_stun_spark' ||
               particle.type === 'thunder_fist_orbit' || particle.type === 'thunder_stun_orbit' ||
               particle.type === 'thunder_ground_rune') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 10;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'dragon_head') {
        const s = particle.size;
        const grad = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, s);
        grad.addColorStop(0, '#E1F5FE');
        grad.addColorStop(0.4, particle.color);
        grad.addColorStop(1, 'rgba(2,119,189,0)');
        ctx.shadowColor = '#29B6F6';
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 16;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, s, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'dragon_body') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 12;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(225,245,254,0.25)';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      else if (particle.type === 'dragon_eye') {
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 14;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'water_drop' || particle.type === 'water_splash' ||
               particle.type === 'water_trail' || particle.type === 'water_bubble' ||
               particle.type === 'water_burst' || particle.type === 'water_glow' ||
               particle.type === 'water_pillar' || particle.type === 'water_flash' ||
               particle.type === 'water_splash_large') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'wind_aura' || particle.type === 'wind_blade' ||
               particle.type === 'wind_ground_trail' || particle.type === 'wind_afterimage') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 10;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'rock_debris' || particle.type === 'earthquake_debris' ||
               particle.type === 'earthquake_stone' || particle.type === 'rock_dust' ||
               particle.type === 'earthquake_dust' || particle.type === 'rock_armor_flash') {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      else if (particle.type === 'rock_orbit') {
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 5;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'thunder_symbol' || particle.type === 'rock_stun_symbol') {
        if (particle.text) {
          ctx.font = `${particle.size}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = particle.color;
          ctx.shadowColor = particle.color;
          ctx.shadowBlur = this.maxParticles === 44 ? 0 : 15;
          ctx.fillText(particle.text, particle.x, particle.y);
          ctx.shadowBlur = 0;
        }
      }
      else if (particle.type === 'poison_mist' || particle.type === 'poison_drip') {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 10;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      else if (particle.type === 'poison_symbol') {
        ctx.font = `${particle.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 20;
        ctx.fillText(particle.text, particle.x, particle.y);
        ctx.shadowBlur = 0;
      }
      else if (particle.type.includes('_ring') || particle.type.includes('_wave') ||
               particle.type.includes('_glow') || particle.type.includes('_circle')) {
        if (particle.radius !== undefined && particle.maxRadius !== undefined) {
          const progress = renderProgress(particle);
          particle.radius = particle.maxRadius * progress;

          ctx.strokeStyle = particle.color;
          ctx.lineWidth = 2;
          ctx.shadowColor = particle.color;
          ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }
      else if (particle.endX !== undefined && particle.endY !== undefined) {
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = particle.width || 2;
        if (particle.type.includes('lightning') || particle.type.includes('thunder')) {
          ctx.shadowColor = particle.color;
          ctx.shadowBlur = this.maxParticles === 44 ? 0 : 10;
        }
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.endX, particle.endY);
        ctx.stroke();
        if (ctx.shadowBlur > 0) ctx.shadowBlur = 0;
      }
      // Shamisen note/canon emoji particles
      else if (particle.type === 'shamisen_note_trail' || particle.type === 'shamisen_canon_note') {
        ctx.font = particle.size + 'px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = particle.color || '#FFFFFF';
        ctx.shadowColor = particle.color || '#FFD700';
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 10;
        ctx.fillText(particle.text || '♪', particle.x, particle.y);
        ctx.shadowBlur = 0;
      }
      // Shamisen expanding sound wave ring
      else if (particle.type === 'shamisen_wave_ring') {
        const progress = renderProgress(particle);
        const r = particle.radius + progress * (particle.maxRadius - particle.radius);
        const alpha = (particle.alpha || 0.5) * (particle.life / particle.maxLife);
        ctx.strokeStyle = particle.color || '#F5DEB3';
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2 * (particle.life / particle.maxLife);
        ctx.shadowColor = particle.color || '#F5DEB3';
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 6;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, Math.max(r, 1), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }
      // Shamisen bright flash circle
      else if (particle.type === 'shamisen_flash') {
        const progress = renderProgress(particle);
        const r = progress * (particle.maxRadius || 40);
        const alpha = (particle.alpha || 0.8) * (1 - progress);
        ctx.fillStyle = particle.color || '#FFFFFF';
        ctx.globalAlpha = alpha;
        ctx.shadowColor = particle.color || '#FFFFFF';
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 20;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, Math.max(r, 1), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }
      // Shamisen musical staff line (fading horizontal line)
      else if (particle.type === 'shamisen_staff_line') {
        const alpha = (particle.alpha || 0.4) * (particle.life / particle.maxLife);
        ctx.strokeStyle = particle.color || '#FFD700';
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1;
        ctx.shadowColor = particle.color || '#FFD700';
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 4;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.x + (particle.width || 60), particle.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }
      // Shamisen staccato burst particles
      else if (particle.type === 'staccato_burst' || particle.type === 'staccato_ring') {
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 8;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size || 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }      // ?? ?蝎?皜脫?嚗?摨?
      else {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size || 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });

    this.renderEnvironmentParticles(ctx);

    this.renderCasts(ctx);
    ctx.restore();
  }

  setCurrentMap(mapId) {
    this.currentMap = mapId;
  }

  createEnvironmentParticles(canvasWidth, canvasHeight) {
    const maxParticles = this.maxParticles === 44 ? 6 : 14;

    if (this.environmentParticles.length > maxParticles) {
      this.environmentParticles = this.environmentParticles.slice(-maxParticles);
    }

    if (this.environmentParticles.length < maxParticles && Math.random() < 0.09) { // 15% 璈?瘥??Ｙ?
      let particle = null;

      switch(this.currentMap) {
        case 'grassland': // ?? - ?渲???
          if (Math.random() < 0.5) {
            particle = {
              type: 'butterfly',
              x: Math.random() * canvasWidth,
              y: Math.random() * canvasHeight * 0.6,
              vx: (Math.random() - 0.5) * 30,
              vy: Math.sin(Date.now() * 0.003) * 20,
              size: 4 + Math.random() * 3,
              color: ['#FF69B4', '#FFB6C1', '#FFA500'][Math.floor(Math.random() * 3)],
              life: 5000,
              maxLife: 5000,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.1
            };
          } else {
            particle = {
              type: 'petal',
              x: -20,
              y: Math.random() * canvasHeight * 0.7,
              vx: 30 + Math.random() * 20,
              vy: Math.sin(Date.now() * 0.002) * 10,
              size: 3 + Math.random() * 2,
              color: ['#FFB6C1', '#FFC0CB', '#FFD700'][Math.floor(Math.random() * 3)],
              life: 8000,
              maxLife: 8000,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.15
            };
          }
          break;

        case 'forest': // 璉格? - ?質???迫摮?
          if (Math.random() < 0.6) {
            particle = {
              type: 'leaf',
              x: Math.random() * canvasWidth,
              y: -20,
              vx: (Math.random() - 0.5) * 15,
              vy: 20 + Math.random() * 15,
              size: 4 + Math.random() * 3,
              color: ['#8B4513', '#A0522D', '#CD853F', '#228B22'][Math.floor(Math.random() * 4)],
              life: 10000,
              maxLife: 10000,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.12
            };
          } else {
            particle = {
              type: 'spore',
              x: Math.random() * canvasWidth,
              y: canvasHeight,
              vx: (Math.random() - 0.5) * 10,
              vy: -25 - Math.random() * 15,
              size: 2 + Math.random() * 2,
              color: '#90EE90',
              life: 6000,
              maxLife: 6000,
              glow: true
            };
          }
          break;

        case 'castle': // ? - ?啣△???
          if (Math.random() < 0.7) {
            particle = {
              type: 'dust',
              x: Math.random() * canvasWidth,
              y: canvasHeight - 100 + Math.random() * 50,
              vx: (Math.random() - 0.5) * 20,
              vy: -10 - Math.random() * 20,
              size: 1 + Math.random() * 2,
              color: 'rgba(200, 200, 200, 0.5)',
              life: 3000,
              maxLife: 3000
            };
          } else {
            particle = {
              type: 'ember',
              x: Math.random() * canvasWidth,
              y: canvasHeight,
              vx: (Math.random() - 0.5) * 8,
              vy: -30 - Math.random() * 20,
              size: 2 + Math.random() * 1,
              color: '#FFA500',
              life: 4000,
              maxLife: 4000,
              glow: true
            };
          }
          break;

        case 'ship': // ?嫣? - 瘚琿?絲曈亦噬瘥?
          if (Math.random() < 0.5) {
            // 瘚琿
            particle = {
              type: 'mist',
              x: -50,
              y: canvasHeight * 0.6 + Math.random() * canvasHeight * 0.3,
              vx: 40 + Math.random() * 20,
              vy: (Math.random() - 0.5) * 5,
              size: 20 + Math.random() * 30,
              color: 'rgba(200, 220, 240, 0.2)',
              life: 7000,
              maxLife: 7000
            };
          } else {
            particle = {
              type: 'feather',
              x: Math.random() * canvasWidth,
              y: -20,
              vx: (Math.random() - 0.5) * 10,
              vy: 15 + Math.random() * 10,
              size: 3 + Math.random() * 2,
              color: '#FFFFFF',
              life: 8000,
              maxLife: 8000,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.2
            };
          }
          break;
      }

      if (particle) {
        this.environmentParticles.push(particle);
      }
    }
  }

  updateEnvironmentParticles(deltaTime) {
    const dt = deltaTime / 1000;

    this.environmentParticles = this.environmentParticles.filter(particle => {
      particle.life -= deltaTime;
      if (particle.life <= 0) return false;

      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;

      if (particle.rotation !== undefined && particle.rotationSpeed) {
        particle.rotation += particle.rotationSpeed;
      }

      if (particle.type === 'butterfly') {
        particle.vx += Math.sin(Date.now() * 0.005) * 2;
        particle.vy = Math.sin(Date.now() * 0.003) * 20;
      } else if (particle.type === 'leaf' || particle.type === 'petal' || particle.type === 'feather') {
        particle.vx += Math.sin(Date.now() * 0.004) * 0.5;
      }

      return true;
    });
  }

  renderEnvironmentParticles(ctx) {
    this.environmentParticles.forEach(particle => {
      ctx.save();
      ctx.globalAlpha = particle.life / particle.maxLife;

      if (particle.glow) {
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = this.maxParticles === 44 ? 0 : 10;
      }

      ctx.translate(particle.x, particle.y);
      if (particle.rotation !== undefined) {
        ctx.rotate(particle.rotation);
      }

      if (particle.type === 'butterfly') {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.ellipse(-particle.size/2, 0, particle.size, particle.size*1.5, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(particle.size/2, 0, particle.size, particle.size*1.5, 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (particle.type === 'leaf' || particle.type === 'petal') {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, particle.size, particle.size * 1.8, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (particle.type === 'mist') {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, particle.size, particle.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });
  }

}

const particleSystem = new ParticleSystem();
