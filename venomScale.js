// Per-duel state. All timers use the battle clock, including the three bites.
const VenomScale = (() => {
  const sides = ['player1','player2'];
  const other = side => side === 'player1' ? 'player2' : 'player1';
  const bound = (game,x) => Math.max(80,Math.min(game.canvasWidth-80,x));

  function reset(game,now) {
    game.gameState.acidPools = [];
    game.gameState.projectiles = game.gameState.projectiles.filter(s=>s.type!=='acidSpit');
    for(const p of Object.values(game.players)) {
      if(!p) continue;
      delete p.effects.corrosion;
      delete p.pinnedUntil;
      delete p.lastPoolTick;
      if(p.id!=='venomscale') continue;
      if(p.predator) Object.assign(p,p.predator.base);
      delete p.predator;
      delete p.hunt;
      p.coldSince=now;
      p.lastClaw=-Infinity;
      p.lastSpit=-Infinity;
      p.effects.superArmor=0;
    }
  }
  function cold(p,now) {
    return p?.id==='venomscale' && !p.predator && !p.hunt && p.hp>0 &&
      now-p.coldSince>=p.passive.delay;
  }
  function hidden(p,now) {
    if(!cold(p,now)) return false;
    const elapsed=now-p.coldSince-p.passive.delay;
    return elapsed<p.passive.period || elapsed%p.passive.period>=p.passive.reveal;
  }
  function claw(p,now) {
    const crit=cold(p,now);
    p.coldSince=p.lastClaw=now;
    return crit;
  }
  function spit(game,side,s,now) {
    const p=game.players[side],x=p.position.x;
    p.coldSince=p.lastSpit=now;
    game.gameState.projectiles.push({type:'acidSpit',owner:p,side,skill:s,x,y:p.position.y-33,
      startX:x,startTime:now,direction:p.facing,endX:bound(game,x+p.facing*s.range),speed:s.speed,damage:s.damage});
  }
  function fly(game,q,now) {
    const target=game.players[other(q.side)],s=q.skill,d=q.direction;
    const end=q.startX+d*Math.min(Math.abs(q.endX-q.startX),Math.max(0,now-q.startTime)*s.speed/1000);
    const dx=(target.position.x-q.x)*d;
    // Sweep the segment in travel order, including walls, minions and puppets.
    const hit=target.hp>0 && !target.yangSwallowedBy && dx>=0 && dx<=(end-q.x)*d+.001 &&
      Math.abs(target.position.y-q.y-33)<=game.getCollisionRadius(target);
    const stop=hit?target.position.x:end;
    const start=q.x, steps=Math.max(1,Math.ceil(Math.abs(stop-start)/12));
    let blocked=false;
    for(let i=1;i<=steps;i++) {
      q.x=start+(stop-start)*i/steps;
      const wall=(game.gameState.talentBarriers||[]).find(b=>b.owner!==q.owner && b.hitsRemaining>0 &&
        now<b.expiresAt && Math.abs(b.x-q.x)<=b.width/2 && Math.abs(q.y-b.y)<=70);
      if(wall) { wall.hitsRemaining--; blocked=true; break; }
      if(game.checkProjectileHitMinions(q)||game.checkProjectileHitPuppet(q)) { blocked=true; break; }
    }
    if(!hit && !blocked && Math.abs(q.x-q.endX)>.001) return true;
    if(hit&&!blocked) {
      const result=game.dealDamage(target,s.damage,q.side,{basicVisual:true});
      if(result.hit&&!result.immune&&!result.formBroken&&target.hp>0) {
        target.effects.corrosion={owner:q.side,next:now+s.tick,until:now+s.duration,skill:s};
      }
    }
    game.gameState.acidPools.push({owner:q.side,x:q.x,y:q.y+33,next:now+s.tick,until:now+s.poolDuration,skill:s});
    return false;
  }
  function acid(game,now) {
    const pools=game.gameState.acidPools;
    for(const side of sides) {
      const p=game.players[side], mark=p.effects.corrosion;
      if(!mark) continue;
      while(p.hp>0 && mark.next<=Math.min(now,mark.until)) {
        mark.next+=mark.skill.tick;
        game.dealDamage(p,mark.skill.dot,mark.owner,{acidTick:true,isDamageOverTime:true});
      }
    }
    for(const pool of pools) {
      const p=game.players[other(pool.owner)],s=pool.skill;
      while(pool.next<=Math.min(now,pool.until)) {
        const tick=pool.next;
        pool.next+=s.tick;
        if(p.hp<=0 || p.effects.corrosion?.until>=tick || p.lastPoolTick>tick-s.tick) continue;
        if(Math.hypot(p.position.x-pool.x,p.position.y-pool.y)<=s.radius) {
          p.lastPoolTick=tick;
          game.dealDamage(p,s.dot,pool.owner,{acidTick:true,isDamageOverTime:true});
        }
      }
    }
    for(const p of Object.values(game.players)) if(p.effects.corrosion?.until<=now) delete p.effects.corrosion;
    if(pools.length) game.gameState.acidPools=pools.filter(pool=>pool.until>now);
  }
  function transform(p,s,now) {
    p.coldSince=now;
    p.predator={start:now,end:now+s.duration,spent:false,
      base:{attackDamage:p.attackDamage,attackSpeed:p.attackSpeed,moveSpeed:p.moveSpeed}};
    p.attackDamage=s.attackDamage; p.attackSpeed=s.attackSpeed; p.moveSpeed=s.moveSpeed;
    p.effects.superArmor=now+s.armor;
  }
  function revert(p,now) {
    if(!p.predator || p.predator.end>now) return;
    p.coldSince=p.predator.end;
    Object.assign(p,p.predator.base);
    delete p.predator;
  }
  function leap(game,side,now) {
    const p=game.players[side],s=p.skills.ultimate;
    if(!p.predator||p.predator.spent||now>=p.predator.end||p.effects.rooted>now||
      p.effects.casting>now||game.isAdjudicatorMobilityLocked(side,now)) return;
    p.predator.spent=true;
    p.hunt={start:now,from:p.position.x,dir:p.facing,to:bound(game,p.position.x+p.facing*s.range)};
    p.coldSince=now;
  }
  function pursuit(game,side,now) {
    const p=game.players[side],h=p.hunt,s=p.skills.ultimate;
    const victim=other(side),v=game.players[victim];
    if(!h) return;
    if(p.hp<=0||v.hp<=0||p.yangSwallowedBy||v.yangSwallowedBy||(p.effects.superArmor<=now && p.effects.stunned>now)||
      (p.effects.superArmor<=now && p.effects.rooted>now)||game.isAdjudicatorMobilityLocked(side,now)) {
      if(h.pin && v.pinnedUntil===h.pin+s.pin) {
        if(v.effects.stunned===v.pinnedUntil) v.effects.stunned=0;
        delete v.pinnedUntil;
      }
      delete p.hunt;
      return;
    }
    if(!h.pin) {
      const dist=Math.min(Math.abs(h.to-h.from),s.range*(now-h.start)/s.travel);
      const dx=(v.position.x-h.from)*h.dir;
      const hit=dx>=0&&dx<=dist && Math.abs(v.position.y-p.position.y)<=70;
      p.position.x=bound(game,h.from+h.dir*(hit?Math.max(0,dx-41):dist));
      if(!hit) {
        if(dist>=Math.abs(h.to-h.from)) delete p.hunt;
        return;
      }
      const result=game.dealDamage(v,s.damage,side,{basicVisual:true});
      if(!result.hit||result.immune||result.formBroken||v.hp<=0||v.effects.superArmor>now) {
        delete p.hunt; return;
      }
      h.pin=now; h.bites=0; h.anchor=v.position.x;
      v.pinnedUntil=now+s.pin;
      v.effects.stunned=Math.max(v.effects.stunned||0,v.pinnedUntil);
      game.endDefend(victim);
    }
    v.position.x=h.anchor;
    while(h.bites<s.bites && now>=h.pin+(h.bites+1)*s.biteInterval && v.hp>0) {
      h.bites++;
      const result=game.dealDamage(v,s.biteDamage,side,{basicVisual:true,ignoreDefense:true});
      if(result.formBroken) { delete p.hunt; return; }
    }
    if(now>=h.pin+s.pin||v.hp<=0) {
      delete v.pinnedUntil; delete p.hunt;
      p.coldSince=now;
    }
  }
  function update(game,now) {
    acid(game,now);
    for(const side of sides) {
      const p=game.players[side];
      if(p.id!=='venomscale')continue;
      revert(p,now);
      if(p.hunt) pursuit(game,side,now);
    }
  }
  return {reset,claw,cold,hidden,spit,fly,transform,leap,revert,update};
})();
