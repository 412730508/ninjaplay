// Single-target fan techniques. Charm borrows the existing control lock, but tracks
// its own expiry so that a farewell cannot remove another source of stun.
const Geisha=(()=>{
  const other=side=>side==='player1'?'player2':'player1';
  const clamp=(g,x)=>Math.max(80,Math.min(g.canvasWidth-80,x));
  const unit=x=>Math.max(0,Math.min(1,x));
  function release(v){
    const a=v.charm;
    if(!a)return;
    if(v.effects.stunned===a.end)v.effects.stunned=a.previous;
    delete v.charm;
  }
  function charm(g,side,v,s,now){
    const id=other(side);
    g.endDefend(id);
    g.interruptChannels(v,id);
    g.attackBufferUntil[id]=0;
    const bindings=g.getControlBindings()[id];
    const keys=[id==='player1'?'w':'arrowup',bindings.normal,bindings.ultimate,id==='player1'?'s':'arrowdown'];
    v.charmHeld=Object.fromEntries(keys.filter(key=>g.keys[key]).map(key=>[key,true]));
    for(const key of keys)g.keys[key]=false;
    Object.assign(g.skillPressed[id],{attack:false,normal:false,ultimate:false,defend:false});
    const end=now+s.duration;
    v.charm={owner:side,s,start:now,last:now,end,previous:v.effects.stunned||0};
    v.effects.stunned=Math.max(v.effects.stunned||0,end);
    v.effects.feared=0;
    g.playAnimation(v,'idle');
  }
  function cast(g,side,s,now){
    const p=g.players[side],v=g.players[other(side)],dir=p.facing;
    if(s.code===SKILL_CODES.CHARM_KISS){
      p.kissAt=now;
      g.gameState.projectiles.push({type:'charmKiss',owner:p,side,skill:s,direction:dir,
        speed:s.speed,x:p.position.x,y:p.position.y-30,startX:p.position.x,startTime:now,damage:s.damage});
      return;
    }
    const dx=(v.position.x-p.position.x)*dir;
    if(dx<0||dx>s.range||Math.abs(v.position.y-p.position.y)>70||v.yangSwallowedBy)return;
    const enchanted=v.charm?.owner===side&&v.charm.end>now;
    const r=g.dealDamage(v,s.damage+(enchanted?s.bonus:0),side,{basicVisual:true});
    if(!r.damage||r.blocked||r.formBroken)return;
    if(enchanted)release(v);
    v.hitFlash=Math.min(v.hitFlash||0,95);
    const canStep=!(p.effects.rooted>now)&&!g.isAdjudicatorMobilityLocked(side,now);
    p.farewell={start:now,end:now+s.travel,from:p.position.x,dir,step:canStep?s.retreat:0,
      x:v.position.x,y:v.position.y,enchanted};
    p.effects.casting=now+s.travel;
  }
  function fly(g,q,now){
    const v=g.players[other(q.side)],s=q.skill;
    if(q.owner.hp<=0||q.owner.id!=='geisha')return false;
    const end=clamp(g,q.startX+q.direction*Math.min(s.range,(now-q.startTime)*s.speed/1000));
    const from=q.x,n=Math.max(1,Math.ceil(Math.abs(end-from)/9));
    for(let i=1;i<=n;i++){
      const prev=q.x;q.x=from+(end-from)*i/n;
      if((g.players.player1.templeCast||g.players.player2.templeCast)&&Temple.block(g,q,now))return false;
      const wall=g.gameState.talentBarriers?.find(b=>b.owner!==q.owner&&b.hitsRemaining>0&&now<b.expiresAt&&
        Math.abs(q.x-b.x)<=b.width/2&&Math.abs(q.y-b.y)<=70);
      if(wall){wall.hitsRemaining--;return false}
      if(g.checkProjectileHitMinions(q)||g.checkProjectileHitPuppet(q))return false;
      if(v.hp>0&&!v.yangSwallowedBy&&Math.abs(v.position.y-q.y)<72&&
         v.position.x>=Math.min(prev,q.x)&&v.position.x<=Math.max(prev,q.x)){
        const r=g.dealDamage(v,s.damage,q.side,{basicVisual:true});
        if(r.damage&&!r.blocked&&!r.formBroken&&v.hp>0&&!(v.effects.superArmor>now))charm(g,q.side,v,s,now);
        return false;
      }
    }
    return Math.abs(end-q.startX)<s.range&&end>80&&end<g.canvasWidth-80;
  }
  function update(g,now){
    for(const side of ['player1','player2']){
      const v=g.players[side],a=v.charm,b=v.farewell;
      if(b){
        if(v.effects.stunned>now||v.effects.rooted>now||g.isAdjudicatorMobilityLocked(side,now))b.stopped=true;
        if(!b.stopped){
          const t=unit((now-b.start)/(b.end-b.start));
          v.position.x=clamp(g,b.from-b.dir*b.step*(1-(1-t)**3));
        }
        if(now>=b.end){
          if(v.effects.casting===b.end)v.effects.casting=0;
          delete v.farewell;
        }
      }
      if(!a)continue;
      const p=g.players[a.owner];
      if(!p||p.hp<=0||v.hp<=0||v.yangSwallowedBy||p.yangSwallowedBy||v.effects.superArmor>now||
          (now<a.end&&v.effects.stunned<a.end)){
        release(v);continue;
      }
      const dx=p.position.x-v.position.x;
      const dt=Math.max(0,Math.min(now,a.end)-a.last);
      const travel=Math.min(Math.max(0,Math.abs(dx)-a.s.stop),dt*a.s.walk/1000);
      a.last=now;
      a.moving=travel>0&&!(v.effects.rooted>now)&&!(a.previous>now)&&!(v.effects.stunned>a.end);
      if(dx)v.facing=Math.sign(dx);
      if(a.moving){
        v.position.x=clamp(g,v.position.x+Math.sign(dx)*travel);
        if(v.id==='monk'||v.id==='venomscale')v.strideAt=now;
      }
      if(now>=a.end)release(v);
    }
  }

  const ink='#521536',gold='#ffc777',blush='#ff8db5',cream='#fff2dc',red='#d32057';
  const paths=new Map();
  function paint(c,d,fill,edge,width=1.5){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    const p=paths.get(d);
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(p)}
  }
  function heart(c,x,y,size,turn=0){
    c.save();c.translate(x,y);c.rotate(turn);c.scale(size,size);
    paint(c,'M0 12C-4 7 -16 1 -12 -7Q-7 -15 0 -7Q7 -15 12 -7C16 1 4 7 0 12Z',red,cream,2);
    paint(c,'M-10 -4Q-7 -11 -3 -6L-7 -3Z',cream);
    paint(c,'M0 8L8 1L6 5Z',blush);c.restore();
  }
  function flower(c,x,y,r,phase=0){
    c.save();c.translate(x,y);c.rotate(phase);c.scale(r/10,r/10);
    for(let j=0;j<5;j++){
      paint(c,'M0 0Q-8 -10 -2 -11L0 -8L2 -11Q8 -10 0 0Z',j%2?blush:red,ink,1);
      c.rotate(Math.PI*.4);
    }
    c.beginPath();c.arc(0,0,2.6,0,Math.PI*2);c.fillStyle=gold;c.fill();c.restore();
  }
  function fan(c,p,now){
    const flirt=now-p?.kissAt<420;
    const swipe=now-p?.fanAt<280?Math.sin((now-p.fanAt)*Math.PI/280):0;
    c.save();c.translate(flirt?-12:0,flirt?-9:2);c.rotate(flirt?-.11:.5+swipe*.93);
    paint(c,'M-24 -15Q0 -46 24 -15L9 -6Q0 -15 -9 -6Z',red,ink,2);
    paint(c,'M-21 -17Q0 -39 21 -17L14 -12Q0 -28 -14 -12Z',cream);
    for(let k=-3;k<=3;k++){
      c.save();c.rotate(k*.32);paint(c,'M0 3V-28',null,gold,1.2);c.restore();
    }
    flower(c,-7,-20,4);flower(c,6,-17,3,.6);
    paint(c,'M-22 -17Q0 -43 22 -17',null,ink,2);
    c.restore();
  }
  function kiss(c,q,now){
    const t=(now-q.startTime)/1000;
    c.save();c.translate(q.x,q.y+Math.sin(15*t)*4);c.scale(q.direction,1);
    paint(c,'M-5 0Q-24 -12 -48 3Q-24 -5 -9 6Z','#ff8fbeaa');
    flower(c,-25,Math.sin(t*19)*6,5,t*9);
    heart(c,0,0,1.14,.23*Math.sin(t*10));c.restore();
  }
  function render(g,now){
    const c=g.ctx;
    for(const v of Object.values(g.players)){
      const a=v.charm,b=v.farewell;
      if(a&&!v.yangSwallowedBy&&!(v.id==='venomscale'&&VenomScale.hidden(v,now))){
        c.save();c.translate(v.position.x,v.position.y);
        const age=now-a.start;
        for(let i=0;i<3;i++){
          const u=(age/900+i/3)%1;
          c.globalAlpha=1-u*.8;heart(c,Math.sin(u*5+i)*31,-11-u*73,.35+.32*u,.23*Math.sin(i+u*5));
        }
        c.globalAlpha=1;c.translate(38,-52);
        heart(c,0,0,.78);
        c.beginPath();c.arc(0,0,14,-Math.PI/2,Math.PI*(1.5-2*unit(age/a.s.duration)));
        c.strokeStyle=blush;c.lineWidth=3;c.stroke();c.restore();
      }
      if(b){
        const t=unit((now-b.start)/(b.end-b.start));
        c.save();c.translate(b.x,b.y-24);c.scale(b.dir,1);
        c.globalAlpha*=1-t*t;
        paint(c,'M-70 19Q31 17 21 -51Q48 22 -70 19Z',red,cream,2);
        for(let j=0;j<6;j++)flower(c,(j-3)*20*t,Math.sin(j*4)*33*t,6,t*5+j);
        if(b.enchanted)heart(c,0,-22*t,1.6-t,-.2);
        c.restore();
      }
    }
  }
  return {cast,fly,update,render,kiss,fan,flower};
})();
