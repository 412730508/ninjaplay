// Only sample live combat state. Never schedule a second copy of a gameplay timer.
const SustainedEffects = (() => {
  const clamp = n => Math.max(0, Math.min(1, n));
  const hidden = (p, now) => !p || p.hp <= 0 || p.yangSwallowedBy ||
    p.stephenSmokeInvisibleUntil > now || p.effects.stealthActive > now ||
    p.effects.invisible > now || ['ascending', 'descending'].includes(p.fanForm?.phase);

  function stroke(ctx, color, width, x, y, endX, endY) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(endX, endY);
    vfxLine(ctx, color, width);
  }

  function gem(ctx, x, y, w, h, color) {
    ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + w, y);
    ctx.lineTo(x, y + h); ctx.lineTo(x - w, y); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
  }

  // The shield folds inward as the heal comes due. Ripple starts at contact.
  function tide(ctx, p, now, detail) {
    const left = p.effects.waterShieldActive - now;
    const a = now * .004, size = .65 + .35 * clamp(left / 360);
    const charge = Math.min(1, (p.waterShieldStoredDamage || 0) / 16);
    ctx.save();
    ctx.scale(size, size);
    for (let i = 0; i < (detail ? 3 : 2); i++) {
      ctx.save(); ctx.rotate((i - 1) * .65 + .18 * Math.sin(a));
      vfxArc(ctx, 0, 0, 40 + charge * 6, 58, a + i * 2.1, 4, 5, i === 1 ? '#ecffff' : '#5de7ffd9');
      ctx.restore();
    }
    const u = (now - p.effects.tideImpactAt) / 340;
    if (u >= 0 && u < 1) {
      ctx.globalAlpha = 1 - u;
      ctx.beginPath(); ctx.ellipse(0, 0, 38 + u * 34, 52 + u * 21, 0, 0, TAU);
      vfxLine(ctx, '#c5ffff', 4 - 3 * u);
    }
    ctx.restore();
    if (left < 450) vfxStar(ctx, 0, 38 * left / 450, 17 * Math.sin(left / 450 * Math.PI), '#8dffdc');
  }

  // Discrete luminous scales follow either the orbit or the remaining charge.
  function scales(ctx, radius, angle, count, lit, color, height = 16) {
    for (let i = 0; i < count; i++) {
      const a = angle + i * TAU / count;
      const x = radius * Math.cos(a), y = height * Math.sin(a);
      gem(ctx, x, y, 4, 7, i < lit ? color : '#29335099');
      if (i < lit) gem(ctx, x - 1, y - 1, 1.5, 3, '#fff');
    }
  }

  function siphon(ctx, p, link, now, curse) {
    if (!link || hidden(link.target, now) || now >= link.startTime + link.duration) return;
    const dx = link.target.position.x - p.position.x, dy = link.target.position.y - p.position.y;
    const period = link.tickInterval || 1000;
    const u = clamp((now - link.lastTickTime) / period);
    const height = (curse ? -1 : 1) * (20 + Math.min(39, Math.abs(dx) * .11));
    ctx.beginPath(); ctx.moveTo(dx, dy); ctx.quadraticCurveTo(dx / 2, dy / 2 + height, 0, 0);
    vfxLine(ctx, curse ? '#bb16518c' : '#c434448c', 4);
    vfxLine(ctx, curse ? '#ff90ce' : '#ff9982', 1);
    for (let i = 0; i < 3; i++) {
      const t = clamp(u * 1.18 - i * .09);
      const x = dx * (1 - t), y = dy * (1 - t) + 2 * height * t * (1 - t);
      gem(ctx, x, y, 5 - i, 8 - i, i ? '#fa4868' : '#fff1d9');
    }
    if (link.lastTickTime > link.startTime && u < .32) vfxStar(ctx, 0, 0, 26 * (1 - u / .32), '#ff92b3');
  }

  function guardian(ctx, p, now, isRock) {
    const left = (isRock ? p.effects.blocking : p.effects.parryActive) - now;
    const size = clamp(left / 235);
    const a = now * .005;
    for (let i = -1; i <= 1; i++) {
      const x = (isRock ? (42 - Math.abs(i) * 10) * p.facing : 46 * p.facing) * size;
      const y = i * 30 + Math.sin(a + i) * 3;
      if (isRock) {
        gem(ctx, x, y, 14, 21, '#643b22');
        gem(ctx, x, y - 2, 10, 16, '#db9754');
        stroke(ctx, '#ffe5ad', 2, x - 9, y, x, y - 18);
      } else {
        stroke(ctx, '#fff0a6', 2, x - 8, y, x + 8, y);
        gem(ctx, x, y, 4, 9, '#ffca54');
      }
    }
    if (!isRock) stroke(ctx, '#ffdd83', 2, 46 * p.facing * size, -40, 46 * p.facing * size, 40);
  }

  function ritual(ctx, p, now, detail) {
    const start = p.spiritChargeStart;
    const max = p.skills.ultimate.maxChargeTime / (p.skills.ultimate.chargeSpeedMultiplier || 1);
    const t = clamp((now - start) / max);
    const r = 78 - 57 * t;
    for (let i = 0; i < (detail ? 6 : 3); i++) {
      const a = TAU * i / (detail ? 6 : 3) + t * 7;
      const x = r * Math.cos(a), y = -55 * t + r * .56 * Math.sin(a);
      gem(ctx, x, y, 5, 11, '#e687ff');
      vfxStar(ctx, x, y, 5, '#fff');
    }
    vfxHalo(ctx, 0, -55 * t, 18 + 28 * t, '#eb82ff');
    vfxStar(ctx, 0, -55 * t, t * 27, '#fff8f0');
  }

  function sparksOnThread(ctx, dx, dy, u, color, n) {
    for (let i = 0; i < n; i++) {
      const t = (u + i / n) % 1;
      vfxStar(ctx, dx * t, dy * t, 4 + 5 * Math.sin(t * Math.PI), color, .65);
    }
  }

  function channel(ctx, p, now, detail) {
    const coffee = p.yangCoffee;
    if (coffee && now < coffee.startedAt + coffee.skill.maxDuration) {
      const t = (now - coffee.startedAt) / coffee.skill.tickRate;
      const progress = clamp((now - coffee.startedAt) / coffee.skill.maxDuration);
      const length = coffee.skill.range * p.facing;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const u = i / 24;
        ctx.lineTo(length * u, 5 + Math.sin(13 * u - t * Math.PI) * (7 + 6 * progress));
      }
      vfxLine(ctx, '#844620cc', 5); vfxLine(ctx, '#fff2c7', 2);
      for (let i = 0; i < (detail ? 3 : 1); i++) {
        const u = (t * .32 + i / 3) % 1;
        vfxArc(ctx, length * u, 5, 15, 9, u * 12, 5, 4, '#ffe7b7');
      }
    }
    const swallow = p.yangUltimate;
    if (swallow?.phase === 'swallow' && swallow.endsAt > now) {
      const t = (swallow.nextTick - now) / 1000;
      const r = 32 + 22 * clamp(t);
      vfxArc(ctx, 0, 0, r, r, now * .007, 4.8, 5, '#ff839c');
      scales(ctx, r, now * .007, 4, Math.ceil((swallow.endsAt - now) / 1000), '#ffcb58', r);
    }
    if (p.stephenSmokeUntil > now) {
      for (let i = 0; i < 3; i++) {
        const u = (now / 1150 + i / 3) % 1;
        vfxArc(ctx, 0, 36 - u * 76, 44 - u * 22, 13, now * .007 + i * 2, 4.5, 9, '#c0ccf3ad');
      }
    }
    const ult = p.stephenUltimate;
    if (ult && ult.endsAt > now) {
      const age = now - ult.startedAt;
      if (ult.form === 'steak') {
        const u = (age % ult.skill.tickRate) / ult.skill.tickRate;
        const r = ult.skill.radius;
        for (let i = -2; i <= 2; i++) {
          const x = i * r * .43;
          const h = 28 + 26 * Math.sin(Math.PI * u);
          ctx.beginPath(); ctx.moveTo(x, 47);
          ctx.bezierCurveTo(x - 26, 30, x + 19, 47 - h, x + Math.sin(i + age * .009) * 10, 35 - h);
          vfxLine(ctx, i % 2 ? '#ffbc5aa6' : '#fff0bfad', 2.5);
        }
      } else {
        for (let i = 0; i < (detail ? 5 : 3); i++) {
          const u = (age / 850 + i * .2) % 1;
          vfxArc(ctx, ult.facing * u * ult.skill.range, 12 * Math.sin(9 * u), 12 + u * 22, 17 + 34 * u,
            u * 8, 4, 6, '#dcf5ff8c');
        }
      }
    }
    if (p.stephenChargeStart && p.skills.normal.maxCharge) {
      const t = clamp((now - p.stephenChargeStart) / p.skills.normal.maxCharge);
      scales(ctx, 37, now * .004, 8, Math.floor(8 * t), '#ffac5d', 42);
    }
  }

  function playerEffects(ctx, p, side, state, now, detail) {
    const e = p.effects, x = p.position.x, y = p.position.y - 26;
    const a = now * .004;
    ctx.save();
    ctx.translate(x, y);
    if (e.waterShieldActive > now) tide(ctx, p, now, detail);
    if (e.blocking > now && p.id === 'doton') guardian(ctx, p, now, true);
    if (e.parryActive > now) guardian(ctx, p, now, false);
    if (p.spiritChargeStart && p.id === 'rei' && e.casting > now) ritual(ctx, p, now, detail);
    if (p.id === 'ronin' && p.iaiFlashTimer && e.casting > now) {
      const u = clamp(1 - (e.casting - now) / p.skills.ultimate.channelTime);
      vfxStar(ctx, p.facing * (42 - u * 29), 17, 4 + 25 * u, '#dfffff', .5);
    }
    if (p.windSlashRecastUntil > now && p.windSlashRecastTarget && !hidden(p.windSlashRecastTarget, now)) {
      const target = p.windSlashRecastTarget.position;
      const dx = target.x - x, dy = target.y - 26 - y;
      const u = (p.windSlashRecastUntil - now) / 750;
      for (let i = 0; i < 3; i++) {
        const t = (u + i / 3) % 1;
        vfxArc(ctx, dx * t, dy * t + Math.sin(t * 8) * 6, 8, 17, a + t * 6, 4, 3, '#a5ffffb5');
      }
    }
    if (e.burning > now || e.flameMark > now) {
      const hot = e.burning > now;
      const count = hot ? 3 : 1;
      for (let i = 0; i < count; i++) {
        const u = (now / 610 + i / count) % 1;
        const px = hot ? 19 * Math.sin(a + i * 2) : 26;
        gem(ctx, px, 22 - 47 * u, 5 * (1 - u), 12 * (1 - u), hot ? '#ff6534' : '#ffba53');
      }
    }
    if (e.poisonStacks && e.poisonDotEnd > now) {
      for (let i = 0; i < Math.min(3, e.poisonStacks); i++) {
        const u = (a * .35 + i / 3) % 1;
        ctx.beginPath(); ctx.arc(Math.cos(a + i) * 24, 29 - 59 * u, 3 + 3 * u, 0, TAU);
        vfxLine(ctx, '#a7ff71', 1.6);
      }
    }
    if ((e.superArmor > now && p.id === 'taijutsu') || e.gladiatorWillUntil > now || p.gladiatorBerserkUntil > now) {
      const fury = p.gladiatorBerserkUntil > now;
      for (const s of [-1, 1]) {
        const px = s * (31 + Math.sin(a * 4) * 3);
        ctx.beginPath(); ctx.moveTo(px, 31); ctx.lineTo(px * 1.34, 9);
        ctx.lineTo(px, 12); ctx.lineTo(px * 1.17, -21 - 11 * Math.cos(a * 2));
        vfxLine(ctx, fury ? '#ff4538' : p.id === 'taijutsu' ? '#ff8f86' : '#ffd674', fury ? 5 : 3);
      }
    }
    if (p.golemTransforming || p.isGolem) {
      const rise = p.golemTransforming ? clamp((now - p.golemTransforming.startTime) / p.golemTransforming.duration) : 1;
      const n = Math.max(1, Math.min(7, p.beastStacks || 0));
      for (let i = 0; i < n; i++) {
        const b = a * .55 + i * TAU / n;
        const px = Math.cos(b) * 63, py = 43 - rise * (55 + 22 * Math.sin(b * 2));
        gem(ctx, px, py, 8, 13, '#5a4039'); gem(ctx, px - 2, py - 2, 4, 8, '#ffc978');
      }
    }
    if (p.fanForm?.phase === 'transformed' && p.fanForm.endsAt > now) {
      const form = p.fanForm;
      ctx.save(); ctx.translate(0, 48);
      scales(ctx, 47, a * .65, 5, Math.ceil(5 * (form.endsAt - now) / form.duration), '#ffe386', 9);
      ctx.restore();
    }
    const talisman = e.talismanState;
    if (talisman?.phase === 'cycling' && now - talisman.startTime < 5000) {
      const colors = { red: '#ff875c', blue: '#77e7ff', purple: '#c090ff' };
      for (let i = 0; i < talisman.colors.length; i++) {
        const b = i * TAU / 3 + a;
        const size = i === talisman.currentIndex ? 10 : 4;
        gem(ctx, 38 * Math.cos(b), 41 * Math.sin(b), size, size * 1.52, colors[talisman.colors[i]]);
      }
    }
    if (e.lightningGuard > now) {
      const b = Math.floor(now / 150);
      for (const s of [-1, 1]) vfxLightning(ctx, 32 * s, 35, 0, -65, b, '#aa65ff', false);
    }
    if (e.snowballBuff > now) scales(ctx, 42, a, 3, e.snowballCharges, '#90edff', 32);
    if (e.empoweredShot > now) vfxStar(ctx, p.facing * 26, Math.sin(a) * 4, 11, '#fff48c');
    siphon(ctx, p, e.bloodTether, now, false);
    siphon(ctx, p, e.bloodCurseTether, now, true);
    if (p.id === 'stephen' || p.id === 'yanghong') channel(ctx, p, now, detail);
    const puppet = state.puppet?.[side];
    if (puppet?.active && p.id === 'puppeteer') {
      const dx = puppet.x - x, dy = puppet.y - 26 - y;
      stroke(ctx, '#dca2ff70', 1, 0, 0, dx, dy);
      sparksOnThread(ctx, dx, dy, now / 960, '#f2caff', 2);
      const r = 10 + Math.min(20, puppet.storedDamage || 0);
      vfxArc(ctx, dx, dy, r, r, a * 2, 4, 3, '#e4a8ff');
    }
    const mimic = state.shadowMimic?.[side];
    if (p.id === 'kage' && mimic?.expiresAt > now) {
      const r = 40 * clamp((mimic.expiresAt - now) / 400);
      vfxArc(ctx, mimic.x - x, mimic.y + 20 - y, 4 + r, 10, -a * 2, 4.7, 7, '#ae8cff');
    }
    const exec = p.executionState;
    if (p.isExecuting && exec && now < exec.startTime + exec.duration && !hidden(exec.targetRef, now)) {
      const u = clamp((now - exec.startTime) / exec.duration);
      const target = exec.targetRef.position;
      for (let i = 0; i < 3; i++) {
        const r = 91 - 57 * u;
        vfxArc(ctx, target.x - x, target.y - y - 25, r, r, u * 14 + i * TAU / 3, 1.6, 6, '#7affea');
      }
    }
    ctx.restore();
  }


  function concert(ctx, canon, now, detail) {
    const age = now - canon.startTime;
    if (age < 0 || age >= canon.duration) return;
    const movement = Math.min(2, Math.floor(age / 1000));
    const beat = (age % 1000) / 1000;
    const color = ['#a6eeff','#ddaaff','#ffde76'][movement];
    const count = detail ? 3 + movement : 2;
    ctx.save();
    ctx.translate(canon.centerX, canon.centerY - 30);
    ctx.globalAlpha = clamp((canon.duration - age) / 180);
    for (let line = 0; line < count; line++) {
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const x = (i - 12) * (6 + movement * 2.5);
        const amp = (7 + movement * 4) * Math.sin(Math.PI * i / 24);
        const y = line * 5 - 11 + amp * Math.sin(i * .43 + beat * TAU + .23 * line);
        ctx.lineTo(x, y);
        if ((i + line * 5) % 24 === Math.floor(beat * 24)) vfxStarOnStaff(ctx, x, y, color);
      }
      vfxLine(ctx, color, 1.3);
    }
    ctx.restore();
  }

  // fillRect leaves the current staff path intact.
  function vfxStarOnStaff(ctx, x, y, color) {
    ctx.fillStyle = color; ctx.fillRect(x - 3, y - 2, 6, 5);
    ctx.fillRect(x + 2, y - 12, 1.5, 14);
  }

  function field(ctx, area, y, remaining, phase, court) {
    if (remaining <= 0) return;
    const radius = area.radius, count = court ? 8 : 5;
    for (const s of [-1, 1]) {
      const x = area.x + s * radius;
      const h = court ? 128 : 83;
      stroke(ctx, court ? '#f4c24e99' : '#f7874688', 2, x, y, x, y - h);
      for (let i = 0; i < count; i++) {
        const v = (i + .5) / count;
        const lit = remaining * count > i;
        const color = lit ? court ? '#ffe99a' : '#ff9656' : '#40313bc0';
        const size = lit ? 5 + 2 * Math.sin(phase - i) : 3;
        if (court) gem(ctx, x, y - h * v, size, 7, color);
        else {
          const offset = i % 2 ? 3 : -3;
          ctx.beginPath(); ctx.ellipse(x + offset, y - h * v, size, 9, .35 * s, 0, TAU);
          vfxLine(ctx, color, 2.6);
        }
      }
      vfxStar(ctx, x, y - h * remaining, 10, '#fffae2');
    }
  }

  function embers(ctx, x, ground, width, time, remaining, detail) {
    const count = Math.min(detail ? 12 : 6, Math.ceil(width / 24));
    if (!(count > 0)) return;
    ctx.save();
    ctx.translate(x - width / 2, ground);
    ctx.globalAlpha = .83 * clamp(remaining / 320);
    const w = width / count;
    for (let i = 0; i < count; i++) {
      const u = i * 2.34 + time * .009;
      const h = 23 + Math.sin(u) * 9 + Math.sin(u * 1.53) * 6;
      const lean = Math.sin(u * .65) * 9;
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-5, -h * .52, w * .63, -h * .5, w / 2 + lean, -h);
      ctx.quadraticCurveTo(w, -h * .45, w, 0);
      ctx.fillStyle = i % 2 ? '#f8491aa6' : '#ff7c198c'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(3, 0); ctx.quadraticCurveTo(w * .5, -h, w - 3, 0);
      ctx.fillStyle = '#ffda64c9'; ctx.fill();
      ctx.translate(w, 0);
    }
    ctx.restore();
  }

  function render(game, now, detail) {
    const { ctx, gameState: state, players } = game;
    if (state.winner || state.countdown && now < state.countdown.startedAt + state.countdown.duration) return;
    ctx.save();
    ctx.lineCap = ctx.lineJoin = 'round';
    const a = now * .006;
    for (const side of ['player1', 'player2']) {
      const p = players[side];
      if (hidden(p, now)) continue;
      playerEffects(ctx, p, side, state, now, detail);
      const canon = state.shamisenCanon?.[side];
      if (canon?.active && p.id === 'shamisen') concert(ctx, canon, now, detail);
      const storm = state.azureUlt?.[side];
      if (storm?.active && p.id === 'azure_disciple' && now < storm.startTime + storm.duration) {
        const count = storm.strikeCount;
        const progress = clamp(1 - (storm.nextStrikeTime - now) / storm.strikeInterval);
        ctx.save(); ctx.translate(p.position.x, p.position.y + 12);
        scales(ctx, 79, a, count, count - storm.strikesSpawned, '#7bfaff', 23);
        if (count > storm.strikesSpawned) {
          vfxLightning(ctx, -52, 0, 104, 0, Math.floor(a * 3), '#3aabef', false);
          vfxStar(ctx, 0, 7, 25 * progress, '#efffff', 1.6);
        }
        ctx.restore();
      }
      if (p.id === 'kage') {
        for (const clone of state.shadowClones[side]) {
          if (now < clone.spawnAt || now >= clone.expiresAt) continue;
          const r = 18 * clamp((clone.expiresAt - now) / 400);
          vfxArc(ctx, clone.x, clone.y + 21, 4 + r, 6, a + clone.index, 4, 5, '#b892ffcc');
        }
      }
    }
    const domain = state.adjudicatorDomain;
    if (domain && domain.expiresAt > now) {
      field(ctx, domain, (players[domain.ownerId]?.position.y ?? 550) + 22, clamp((domain.expiresAt - now) / domain.duration), a, true);
    }
    const arena = state.gladiatorArena;
    if (arena && arena.expiresAt > now) {
      field(ctx, arena, arena.y + 22, clamp((arena.expiresAt - now) / arena.vfxDuration), a, false);
    }
    const chain = state.chainOfPain;
    if (chain?.endTime > now && !hidden(chain.scorpion, now) && !hidden(chain.enemy, now)) {
      const from = chain.scorpion.position, to = chain.enemy.position;
      ctx.save(); ctx.translate(from.x, from.y - 26);
      const dx = to.x - from.x, dy = to.y - from.y;
      const progress = clamp((now - chain.startTime) / (chain.endTime - chain.startTime));
      const n = Math.max(3, Math.min(detail ? 14 : 8, Math.ceil(Math.hypot(dx, dy) / 15)));
      const pitch = Math.max(7, Math.hypot(dx, dy) / n);
      const sag = 23 * (1 - progress) ** 2;
      for (let i = 0; i < n; i++) {
        const u = (i + .5) / n;
        const lit = (progress * 4 - u + 1) % 1 < .22;
        ctx.beginPath();
        ctx.ellipse(dx * u, dy * u + sag * Math.sin(u * Math.PI), pitch * .65, i % 2 ? 4 : 7,
          Math.atan2(dy + sag * Math.PI * Math.cos(u * Math.PI), dx), 0, TAU);
        vfxLine(ctx, '#591629', 5);
        vfxLine(ctx, lit ? '#fff1bd' : '#ff6a52', 2);
      }
      if (progress > .84) vfxStar(ctx, dx, dy, 26 * Math.sin((progress - .84) * Math.PI / .16), '#ffdfa0');
      ctx.restore();
    }
    for (const h of state.hazards) {
      const left = h.createdAt + h.duration - now;
      if (left <= 0) continue;
      if (h.type === 'fire_trail' || h.type === 'scorch_trail') embers(ctx, h.x, h.y, h.width, now, left, detail);
      else if (!h.type || h.type === 'scorpion_thorns' || h.type === 'lingering_mist') {
        for (let i = 0; i < 5; i++) {
          const u = (now / 850 + i * .37) % 1;
          gem(ctx, h.x + (i - 2) * h.width / 5, h.y - u * 20, 3, 9 * (1 - u), '#a7ee50bc');
        }
      }
    }
    for (const zone of state.fireZones || []) {
      if (zone.expiresAt > now) embers(ctx, zone.x, zone.y + 23, zone.radius * 2, now, zone.expiresAt - now, detail);
    }
    for (const smoke of state.puppetSmoke) {
      if (smoke.expiresAt <= now) continue;
      for (let i = 0; i < 3; i++) {
        const u = ((now - smoke.startTime) / 1050 + i / 3) % 1;
        vfxArc(ctx, smoke.x, smoke.y + 18 - u * 39, smoke.radius * (1 - .45 * u), 14, -a + i * 2, 4, 7, '#dea8ff9c');
      }
    }
    for (const trap of state.traps) {
      if (trap.triggered || trap.expiresAt <= now) continue;
      const r = trap.triggerRadius * (.82 + .13 * Math.sin(a));
      vfxArc(ctx, trap.x, trap.y + 22, r, 8, a, 3, 6, '#9fea5b');
    }
    for (const m of state.minions) {
      if (m.hp <= 0 || now >= m.spawnTime + m.lifespan) continue;
      const left = (m.spawnTime + m.lifespan - now) / m.lifespan;
      vfxArc(ctx, m.x, m.y + 17, 19, 5, a, TAU * left, 5, '#ff7266');
    }
    ctx.restore();
  }

  return { render };
})();
