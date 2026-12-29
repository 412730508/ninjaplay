// Three guardian seals. Artwork is compiled once, all travel follows combat clocks.
const RangerEffects = (() => {
  const clamp = t => Math.max(0, Math.min(1, t));
  const palette = {
    purple: ['#210f47', '#9e54fb', '#efcaff', '雷電守護'],
    red: ['#5a1223', '#ff4a19', '#ffe486', '恐懼火焰'],
    blue: ['#052e64', '#009dea', '#b8ffff', '雪球附魔']
  };
  const paths = new Map();
  function ink(c, d, fill, edge, width = 1.5) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    const path = paths.get(d);
    if (fill) { c.fillStyle = fill; c.fill(path); }
    if (edge) { c.strokeStyle = edge; c.lineWidth = width; c.stroke(path); }
  }

  function crest(c, color, size, spin = 0) {
    const [deep, bright, rim] = palette[color];
    c.save(); c.scale(size, size);
    c.lineJoin = 'round';
    if (color === 'red') {
      ink(c, 'M0 16Q-17 12 -12 -6L-6 -2Q-2 -8 -5 -18Q7 -13 6 -4L11 -8Q17 9 0 16Z', bright, rim);
      ink(c, 'M0 13Q-9 10 -4 1L-1 5L3 -6Q9 8 0 13', '#fff1a0');
    } else if (color === 'purple') {
      ink(c, 'M-14 -9L0 -16L14 -9L12 5L0 17L-12 5Z', deep, bright, 2);
      ink(c, 'M5 -16L-9 2L-1 2L-5 14L9 -4L1 -4Z', '#fff6ff', rim, 1);
    } else {
      c.rotate(spin);
      for (let i = 0; i < 6; i++) {
        c.rotate(TAU / 6);
        ink(c, 'M0 0V-15 M-4 -11L0 -7L4 -11', null, rim, 2);
      }
      ink(c, 'M0 -5L5 0L0 5L-5 0Z', '#fff');
    }
    c.restore();
  }

  function chooser(c, x, y, state, interval, now) {
    c.save(); c.translate(x, y - 24); c.lineJoin = c.lineCap = 'round';
    const color = state.colors[state.currentIndex];
    const u = clamp((now - state.lastCycleTime) / interval);
    for (let i = 0; i < state.colors.length; i++) {
      const key = state.colors[i], selected = i === state.currentIndex;
      const [dark, main, light] = palette[key];
      c.save(); c.translate((i - 1) * 42, selected ? -9 - 4 * (1 - u) ** 3 : 1);
      c.rotate((i - 1) * .15); c.scale(selected ? 1.06 : .78, selected ? 1.06 : .78);
      if (selected) vfxHalo(c, 0, 0, 36, main);
      ink(c, 'M0 -26L17 -15L17 13L0 26L-17 13L-17 -15Z', dark, selected ? '#ffecaa' : main, 2.5);
      ink(c, 'M-13 -7L-13 -13L0 -21L13 -13L13 -7M-13 7L-13 11L0 21L13 11L13 7', null, light, 1.1);
      crest(c, key, .89);
      if (selected) vfxStar(c, 15, -15, 7, '#fff5c0');
      c.restore();
    }
    c.fillStyle = '#0c152fed'; c.beginPath(); c.roundRect(-42, 23, 84, 21, 8); c.fill();
    c.fillStyle = palette[color][2]; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 13px system-ui'; c.fillText(palette[color][3], 0, 33);
    c.fillStyle = palette[color][1]; c.fillRect(-31, 42, 62 * (1 - u), 2);
    c.restore();
  }

  // A fox mask rises from the seal, its tails flare at each burn tick.
  function fire(c, z, now, detail) {
    const age = now - z.startedAt, left = z.expiresAt - now;
    if (left <= 0) return;
    const t = age * .006, rise = 1 - (1 - clamp(age / 330)) ** 3;
    const flare = clamp(1 - (now - z.lastTick) / 330);
    const r = z.radius + 40;
    c.save(); c.translate(z.x, z.y + 24);
    c.globalAlpha = clamp(left / 300);
    c.lineJoin = c.lineCap = 'round';
    c.fillStyle = '#7e14289e'; c.beginPath(); c.ellipse(0, 0, r, 13, 0, 0, TAU); c.fill();
    vfxHalo(c, 0, -20, r + 10, '#ff4b0b');
    for (let i = 0; i < 3; i++) vfxArc(c, 0, 0, r - 5 * i, 12 + i, t + i * 2.1, 3.8, 7, i === 1 ? '#fff38c' : '#ff662c');
    for (const side of [-1, 1]) {
      c.save(); c.scale(side * r / 70, rise * (.72 + .28 * clamp(left / 330)));
      for (let j = 0; j < (detail ? 3 : 2); j++) {
        c.save();
        c.rotate(.12 + j * .29 + .08 * Math.sin(t + j));
        c.scale(.92, .98 - j * .1 + flare * .23);
        c.beginPath(); c.moveTo(0, 0);
        c.bezierCurveTo(32, -12, 10, -39, 21 + Math.sin(t + j) * 7, -57);
        c.quadraticCurveTo(20, -41, 33, -37);
        c.bezierCurveTo(36, -18, 19, 0, 0, 0);
        c.fillStyle = j % 2 ? '#c52523e8' : '#ff5217ed'; c.fill();
        vfxLine(c, '#ffb531', 2);
        ink(c, 'M5 -3Q23 -17 23 -35Q35 -15 5 -3', '#fff485');
        c.restore();
      }
      c.restore();
    }
    c.translate(0, -rise * (77 + 5 * Math.sin(t) + flare * 10));
    c.scale(.72 + .2 * flare, .72 + .2 * flare);
    vfxHalo(c, 0, 0, 48, '#ff6918');
    for (const side of [-1, 1]) {
      c.save(); c.scale(side, 1);
      ink(c, 'M0 -18L9 -16L27 -34L24 -5L30 3L15 12L0 24', '#ffe7bd', '#912329', 2.4);
      ink(c, 'M12 -13L23 -25L19 -9Z M8 9L24 0L15 10Z', '#e83818');
      ink(c, 'M3 3L20 -6Q15 7 3 3', '#541128', '#ff5d17');
      ink(c, 'M8 2L15 -2L11 3Z', '#ffff8a');
      c.restore();
    }
    ink(c, 'M0 -18L4 -10L0 -4L-4 -10Z M-4 13L4 13L0 17Z', '#bc2320');
    c.restore();
  }

  // Segmented thunder wings flex open on a successful reflection.
  function guard(c, p, now, detail) {
    const e = p.effects;
    const age = now - e.lightningGuard + (p.skills.normal.purple?.duration || 4000), left = e.lightningGuard - now;
    const pulse = clamp(1 - (now - (e.rangerReflection?.at ?? -1000)) / 300);
    const t = age * .005, size = .5 + .5 * clamp(Math.min(age, left) / 230);
    c.save(); c.translate(p.position.x, p.position.y - 25);
    c.globalAlpha = clamp(left / 230); c.lineJoin = 'round';
    for (const side of [-1, 1]) {
      c.save(); c.scale(side * size, size);
      c.translate(21, 17);
      c.rotate(.09 * Math.sin(t) + pulse * .42);
      for (let j = 0; j < 3; j++) {
        c.save(); c.translate(0, j * 9); c.scale(1 - .13 * j, 1 - .23 * j);
        ink(c, 'M0 0L4 -28L22 -37L46 -68L40 -36L27 -24L36 -26L16 -6Z', '#381170d9', '#b087ff', 2);
        ink(c, 'M5 -6L13 -25L32 -36L42 -58L36 -35L20 -20Z', j === 0 ? '#efdcff' : '#ab78ff');
        c.restore();
      }
      c.restore();
    }
    for (let i = 0; i < 3; i++) {
      const a = t * .59 + i * TAU / 3;
      vfxArc(c, 0, 0, 41 * size, 50 * size, a, 1.72, 3.5, '#ebe1ff');
      const x = 41 * Math.cos(a) * size, y = 50 * Math.sin(a) * size;
      vfxStar(c, x, y, 6 + pulse * 8, '#fff8ff');
    }
    if (detail && Math.sin(t * 3) > .35) {
      const s = Math.sin(t) > 0 ? 1 : -1;
      vfxLightning(c, 27 * s, 23, 31 * s, -66, Math.floor(age / 105), '#bd80ff', false);
    }
    if (pulse > 0) {
      const dx = e.rangerReflection.x - p.position.x;
      const dy = e.rangerReflection.y - p.position.y;
      c.globalAlpha *= pulse;
      vfxLightning(c, 0, 0, dx, dy, Math.floor(now / 60), '#9c57ff', detail);
      vfxStar(c, dx, dy, 29 * pulse, '#faf1ff');
    }
    c.restore();
  }

  function ice(c, x, y, size, spin) {
    c.save(); c.translate(x, y); c.scale(size, size); c.rotate(spin);
    c.lineJoin = 'round';
    ink(c, 'M0 -17L13 -8L13 8L0 17L-13 8L-13 -8Z', '#113e84', '#dcffff', 1.8);
    ink(c, 'M0 -16L12 -8L0 -4L-12 -8Z M0 16L4 2L12 -7L12 7Z', '#47c4fa');
    crest(c, 'blue', .8); c.restore();
  }

  function orbit(p, i, now) {
    const age = now - p.effects.snowballBuff + (p.skills.normal.blue?.duration || 4000);
    const t = age * .0027;
    const r = 47 + 18 * (1 - clamp(age / 330));
    const a = t + i * TAU / (p.skills.normal.blue?.snowballCharges || 3);
    const x = r * Math.cos(a), y = 38 * Math.sin(a);
    const tilt = -.28 * p.facing;
    return { x: p.position.x + x * Math.cos(tilt) - y * Math.sin(tilt),
      y: p.position.y - 25 + x * Math.sin(tilt) + y * Math.cos(tilt) };
  }

  function frost(c, p, now, detail) {
    const e = p.effects;
    const age = now - e.snowballBuff + (p.skills.normal.blue?.duration || 4000), left = e.snowballBuff - now;
    const t = age * .0027;
    const r = 47 + 18 * (1 - clamp(age / 330));
    c.save(); c.translate(p.position.x, p.position.y - 25);
    c.globalAlpha = clamp(left / 240);
    c.rotate(-.28 * p.facing);
    for (let i = 0; i < e.snowballCharges; i++) {
      const a = t + i * TAU / (p.skills.normal.blue?.snowballCharges || 3);
      const x = r * Math.cos(a), y = 38 * Math.sin(a);
      vfxArc(c, 0, 0, r, 38, a, 1.14, 5, '#1976c5');
      vfxArc(c, 0, 0, r, 38, a, 1.1, 2, '#e4ffff');
      if (detail) vfxHalo(c, x, y, 23, '#31dfff');
      ice(c, x, y, .8 + .11 * Math.sin(a), t * .64);
      vfxStar(c, x - 9, y - 6, 5 + 2 * Math.sin(t * 4), '#fff');
    }
    c.restore();
  }

  function snowball(c, shot, now) {
    const t = clamp((now - shot.startTime) / shot.duration);
    const dx = shot.targetRef.position.x - shot.origin.x;
    const dy = shot.targetRef.position.y - 20 - shot.origin.y;
    c.save(); c.translate(shot.origin.x, shot.origin.y);
    c.beginPath();
    let x = 0, y = 0;
    for (let i = 0; i <= 9; i++) {
      const u = Math.max(0, t - (9 - i) * .045);
      const s = 1 - (1 - u) ** 2;
      x = dx * s; y = dy * s - 48 * Math.sin(u * Math.PI);
      c.lineTo(x, y);
    }
    vfxLine(c, '#1166b7a6', 6); vfxLine(c, '#e4ffff', 2);
    ice(c, x, y, .9, t * 5);
    c.restore();
  }

  function shatter(c, x, y, progress) {
    c.save(); c.translate(x, y); c.globalAlpha = 1 - progress;
    for (let i = 0; i < 6; i++) {
      c.rotate(TAU / 6);
      c.save(); c.translate(0, 9 + progress * 41);
      ink(c, 'M0 12L-4 0L0 -5L4 0Z', '#53caff', '#efffff');
      c.restore();
    }
    vfxStar(c, 0, 0, 32 * (1 - progress), '#fff');
    c.restore();
  }

  return { orbit, chooser, fire, guard, frost, snowball, shatter };
})();
