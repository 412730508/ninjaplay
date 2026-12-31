// One shared arena per duel. Position and damage still use the regular map coordinates.
const Yomi=(()=>{
  const sides=['player1','player2'];
  const other=side=>side==='player1'?'player2':'player1';
  const clip=t=>Math.max(0,Math.min(1,t));
  function cast(p,s,now){
    const gate=s.code===SKILL_CODES.HELL_GATE;
    const end=now+(gate?s.windup:s.travel);
    p.soulCast={gate,start:now,end,s,dir:p.facing,x:p.position.x};
    p.effects.casting=end;
  }
  function release(p,a){
    if(p.effects.casting===a.end)p.effects.casting=0;
    delete p.soulCast;
  }
  function counter(g,v,amount){
    const h=g.gameState.hell;
    if(g.players[h.owner]!==v)return;
    h.left-=amount;
    if(h.left<=0||v.hp<=0)delete g.gameState.hell;
  }
  function hook(g,side,p,v,a,now){
    if(a.pull){
      if(v.effects.superArmor>now||v.yangSwallowedBy||(now<a.end&&v.effects.stunned<a.end)){release(p,a);return}
      const t=clip((now-a.pull)/a.s.pull);
      v.position.x=a.from+(a.to-a.from)*(1-(1-t)**2);
      if(now>=a.end)release(p,a);
      return;
    }
    const dist=(v.position.x-a.x)*a.dir;
    const reach=clip((now-a.start)/a.s.travel)*a.s.range;
    if(dist>=0&&dist<=reach&&Math.abs(p.position.y-v.position.y)<75&&!v.yangSwallowedBy){
      const result=g.dealDamage(v,a.s.damage,side,{basicVisual:true});
      if(result.damage>0&&!result.formBroken&&v.hp>0){
        p.soulUntil=now+p.passive.duration;
        if(!(v.effects.superArmor>now)&&dist>60&&!result.blocked){
          a.from=v.position.x;a.to=a.x+60*a.dir;a.pull=now;a.end=now+a.s.pull;
          p.effects.casting=a.end;
          v.effects.stunned=Math.max(v.effects.stunned||0,a.end);
          g.endDefend(other(side));
          return;
        }
      }
      release(p,a);
    }else if(now>=a.end)release(p,a);
  }
  function update(g,now){
    for(const side of sides){
      const p=g.players[side],v=g.players[other(side)],a=p.soulCast;
      if(!a)continue;
      if(g.gameState.winner||p.hp<=0||v.hp<=0||p.yangSwallowedBy||p.effects.stunned>now||p.effects.chainDisabled>now){
        release(p,a);continue;
      }
      if(!a.gate){hook(g,side,p,v,a,now);continue}
      if(now<a.end)continue;
      release(p,a);
      const s=a.s;
      if(g.gameState.hell||v.yangSwallowedBy||Math.abs(v.position.x-a.x)>s.range)continue;
      const hit=g.dealDamage(v,s.damage,side,{basicVisual:true});
      if(!hit.damage||hit.formBroken||hit.blocked||v.hp<=0||p.hp<=0||v.effects.superArmor>now)continue;
      const land=now+s.fall;
      p.effects.casting=land;
      v.effects.stunned=Math.max(v.effects.stunned||0,land);
      g.endDefend(other(side));
      g.gameState.hell={owner:side,s,land,end:land+s.duration,next:land+s.interval,left:s.escape};
    }
    const h=g.gameState.hell;
    if(!h)return;
    const p=g.players[h.owner],v=g.players[other(h.owner)];
    if(g.gameState.winner||p.hp<=0||v.hp<=0||p.id!=='yomi'){delete g.gameState.hell;return}
    while(h.next<=Math.min(now,h.end)&&g.gameState.hell===h&&v.hp>0&&!g.gameState.winner){
      h.next+=h.s.interval;
      if(!v.yangSwallowedBy)g.dealDamage(v,h.s.burn,h.owner,{basicVisual:true,isDamageOverTime:true});
    }
    if(now>=h.end||g.gameState.winner)delete g.gameState.hell;
  }
  const red='#ff4934',fire='#ffcc65',black='#160d21',paths=new Map();
  function art(c,d,color,edge,w=2){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    const shape=paths.get(d);
    if(color){c.fillStyle=color;c.fill(shape)}
    if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(shape)}
  }
  function ring(c,x,y,w,h,color,edge,l=2){
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
    if(color){c.fillStyle=color;c.fill()}
    if(edge){c.strokeStyle=edge;c.lineWidth=l;c.stroke()}
  }
  function links(c,x,y,dx,dy){
    const length=Math.hypot(dx,dy),n=Math.ceil(length/13);
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    for(let i=0;i<n;i++){
      ring(c,7+i*13,0,8,i%2?2:5,null,black,5);
      ring(c,7+i*13,0,8,i%2?2:5,null,i%2?red:fire,2);
    }
    c.restore();
  }
  function fireTongue(c,x,y,s,time){
    c.save();c.translate(x,y);c.scale(s,s*(1+.27*Math.sin(time*.012+x)));
    art(c,'M-16 0Q-24 -23 -9 -30L-9 -15Q3 -26 -3 -56Q17 -39 10 -19L19 -31Q24 -9 11 0Z',red);
    art(c,'M-9 0L-3 -12L1 -8L6 -27L10 -10L7 0Z',fire);c.restore();
  }
  function render(g,now){
    const c=g.ctx;
    for(const side of sides){
      const p=g.players[side],a=p.soulCast;
      if(!a)continue;
      c.save();c.translate(a.x,p.position.y);c.scale(a.dir,1);
      if(!a.gate){
        const v=g.players[other(side)];
        const d=a.pull?(v.position.x-a.x)*a.dir:a.s.range*clip((now-a.start)/a.s.travel);
        links(c,16,-14,d-16,6);
        c.translate(d,-8);c.rotate(a.pull?Math.PI:0);
        art(c,'M-21 -3L-4 -6L-11 -27Q22 -17 9 9L-8 21L0 6L-21 4Z',red,black,3);
        art(c,'M-8 -22Q19 -10 2 11L6 -6Z',fire);
      }else{
        const t=clip((now-a.start)/a.s.windup);
        ring(c,0,45,a.s.range,26,'#290822c9',red,4);
        ring(c,0,45,a.s.range*(1-t),22*(1-t),null,fire,3);
        for(let i=0;i<12;i++){
          const u=i*Math.PI/6+t;
          fireTongue(c,Math.cos(u)*a.s.range,45+26*Math.sin(u),.23+t*.42,now);
        }
        for(const k of [-1,1])links(c,12*k,0,142*k*t,44);
      }
      c.restore();
    }
  }
  function fall(c,h,p,now){
    if(now>=h.land)return;
    const t=clip(1-(h.land-now)/h.s.fall);
    const x=p.position.x,y=p.position.y;
    c.beginPath();c.rect(x-220,y-400,440,460);c.clip();
    c.translate(0,t<.5?720*t*t:-180*(2-2*t)**2);
    c.globalAlpha*=Math.abs(2*t-1);
  }
  // The arena is vector scenery, independent of the selected map and its collision rules.
  let backdrop,lastFloor;
  function scenery(c,w,H,floor){
    const sky=c.createLinearGradient(0,0,0,floor);
    sky.addColorStop(0,'#0d081c');sky.addColorStop(.57,'#731134');sky.addColorStop(1,'#ff481c');
    c.fillStyle=sky;c.fillRect(0,0,w,H);
    const cx=w/2;
    const glow=c.createRadialGradient(cx,235,95,cx,235,460);
    glow.addColorStop(0,'#fa351e80');glow.addColorStop(1,'#fa351e00');
    c.fillStyle=glow;c.fillRect(0,0,w,floor);
    ring(c,cx,232,128,128,'#ff602c','#fa3724',5);
    ring(c,cx,232,137,137,null,'#e64236',1);
    ring(c,cx+12,218,114,114,'#370d27');
    for(let i=0;i<36;i++){
      c.save();c.translate(cx,232);c.rotate(i*Math.PI/18);
      art(c,'M0 -140L3 -148L0 -158L-3 -148Z',i%3?'#9d3340':'#ff9364');c.restore();
    }
    for(let i=0;i<22;i++){
      const x=i*w/21;c.save();c.translate(x,floor);c.scale(1,.65+.36*Math.cos(i*21));
      art(c,'M-74 0L-57 -127L-32 -90L-6 -303L29 -174L36 -226L77 0Z','#4a102a');
      c.restore();
    }
    c.save();c.translate(cx,floor);
    for(const k of [-1,1]){
      c.save();c.scale(k,1);
      c.save();c.globalAlpha=.58;
      links(c,157,-310,cx-138,-168);
      links(c,146,-195,cx-139,-98);
      c.restore();
      art(c,'M100 0L126 -292H164L190 0Z',black,'#9c2333',4);
      art(c,'M135 -257H155L158 -222H132Z',fire,red,5);
      art(c,'M0 -333L189 -349L239 -387L213 -320L161 -303H0Z',black,'#ac2b30',4);
      art(c,'M0 -278H207V-259H0Z',black);
      art(c,'M17 -315L172 -327L202 -344L185 -317L77 -305Z','#801d2b');
      for(let j=0;j<4;j++){
        c.save();c.translate(168+j*14,-260);
        art(c,'M0 0V46',null,black,2);
        ring(c,0,49,5,10,'#b02c29',black);ring(c,0,49,2,6,fire);c.restore();
      }
      art(c,'M220 0L275 -278L306 -183L389 -385L399 -142L523 -360L493 -185L740 -290V25Z','#230d22');
      c.restore();
    }
    art(c,'M0 -348L45 -305L0 -235L-45 -305Z','#320f25',red,5);
    c.fillStyle=fire;c.font='bold 38px serif';c.textAlign='center';c.fillText('獄',0,-285);
    c.restore();
  }
  function realm(g,now){
    const c=g.ctx,h=g.gameState.hell,w=g.canvasWidth,H=g.canvasHeight;
    const floor=g.players[h.owner].position.y+50;
    const t=clip(1-(h.land-now)/h.s.fall);
    if(t<.5){
      g.renderBackground();c.save();c.fillStyle='rgba(46,0,20,'+t*1.75+')';c.fillRect(0,0,w,H);
      for(const p of Object.values(g.players)){
        ring(c,p.position.x,floor,90,19,black,red,4);
        for(const k of [-1,1])links(c,p.position.x+62*k,floor,-52*k,-100*(1-t*2));
      }
      c.restore();return;
    }
    c.save();
    const cx=w/2;
    if(!backdrop||backdrop.width!==w||backdrop.height!==H||lastFloor!==floor){
      backdrop=document.createElement('canvas');
      backdrop.width=w;backdrop.height=H;lastFloor=floor;
      scenery(backdrop.getContext('2d'),w,H,floor);
    }
    c.drawImage(backdrop,0,0);
    for(let i=0;i<18;i++)fireTongue(c,i*w/17,floor+6,1.2+.5*Math.sin(i*9),now);
    c.fillStyle='#190f24';c.fillRect(0,floor,w,H-floor);
    c.fillStyle=red;c.fillRect(0,floor,w,4);
    for(let i=0;i<10;i++){
      c.save();c.translate(i*w/10,floor+3);
      art(c,'M0 0L38 24L19 38L106 78L44 40L51 23Z','#862239');c.restore();
    }
    for(let i=0;i<26;i++)ring(c,(i*193)%w,floor-(now*.065+i*89)%430,1.8,3,fire);
    c.textAlign='center';c.font='bold 20px system-ui';c.lineWidth=5;c.strokeStyle=black;c.fillStyle='#ffdfa1';
    const msg='無間墜獄   '+(Math.max(0,h.end-Math.max(h.land,now))/1000).toFixed(1)+' 秒   ｜   對冥忍者再造成 '+h.left+' 點傷害即可破界';
    c.strokeText(msg,cx,floor+53);c.fillText(msg,cx,floor+53);
    const until=h.next-now;
    if(until<350){
      const v=g.players[other(h.owner)];
      if(!v.yangSwallowedBy&&!(v.id==='venomscale'&&VenomScale.hidden(v,now))) {
        ring(c,v.position.x,floor,49,10,'#ff582977',fire);
        for(const k of [-1,1])fireTongue(c,v.position.x+k*26,floor,1.4*(1-until/350),now);
      }
    }
    c.restore();
  }
  return {cast,update,counter,render,realm,fall};
})();
