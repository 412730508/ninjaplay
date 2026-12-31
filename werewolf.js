// The mark belongs to the attacker. Copies and mirror matches never share a timer.
const Wolf=(()=>{
  const sides=['player1','player2'];
  const clamp=(g,x)=>Math.max(80,Math.min(g.canvasWidth-80,x));
  function scent(p,v,now){
    return v.hp>0 && !v.yangSwallowedBy && (v.hp<v.maxHp*p.passive.threshold || p.scentUntil>now);
  }
  function feed(g,p,v,now){
    if(!scent(p,v,now)||p.hp<=0||p.hp>=p.maxHp||p.wolfHealAt>now)return;
    const factor=p.effects.healReduction>now?1-(p.effects.healReductionPercent||0):1;
    const heal=Math.min(p.maxHp-p.hp,Math.floor(p.passive.heal*factor));
    if(heal<=0)return;
    p.hp+=heal;
    p.wolfHealAt=now+p.passive.interval;
    g.addDamageNumber(p.position.x,p.position.y,heal,'heal');
  }
  function cast(g,p,s,now){
    const dir=p.facing,x=p.position.x;
    if(s.code===SKILL_CODES.WOLF_POUNCE){
      p.wolfLeap={from:x,dir,start:now,end:now+s.travel,s};
      p.effects.casting=now+s.travel;
    }else{
      p.wolfPack={x:clamp(g,x+s.offset*dir),y:p.position.y,dir,start:now,count:0,s};
    }
  }
  function leap(g,side,p,v,a,now){
    const interrupted=p.effects.stunned>now||p.effects.rooted>now||p.effects.chainDisabled>now||
      g.isAdjudicatorMobilityLocked(side,now);
    if(!interrupted){
      const reach=a.s.range*Math.min(1,(now-a.start)/a.s.travel);
      const dx=(v.position.x-a.from)*a.dir;
      // Resolve contact at claw range, without overshooting and snapping back.
      const hit=dx>=0&&dx<=a.s.range&&dx<=reach+60&&!v.yangSwallowedBy&&Math.abs(v.position.y-p.position.y)<=70;
      const travelled=(p.position.x-a.from)*a.dir;
      const x=a.from+a.dir*(hit?Math.max(travelled,dx-60):reach);
      p.position.x=clamp(g,x);
      if(hit){
        const r=g.dealDamage(v,a.s.damage,side,{basicVisual:true});
        if(r.hit&&!r.immune&&!r.formBroken){
          p.scentUntil=now+a.s.mark;
          p.wolfHit={x:v.position.x,y:v.position.y,start:now,dir:a.dir};
        }
      }else if(now<a.end&&p.position.x===x)return;
    }
    if(p.effects.casting===a.end)p.effects.casting=0;
    delete p.wolfLeap;
  }
  function update(g,now){
    for(const side of sides){
      const p=g.players[side],v=g.players[side==='player1'?'player2':'player1'];
      if(p.id!=='werewolf')continue;
      if(p.hp<=0||p.yangSwallowedBy||g.gameState.winner){
        if(p.wolfLeap&&p.effects.casting===p.wolfLeap.end)p.effects.casting=0;
        delete p.wolfLeap;delete p.wolfPack;continue;
      }
      if(p.wolfLeap)leap(g,side,p,v,p.wolfLeap,now);
      if(p.wolfHit&&now-p.wolfHit.start>280)delete p.wolfHit;
      const a=p.wolfPack;
      if(!a)continue;
      const s=a.s,age=now-a.start;
      // Count elapsed volleys even on a slow frame. Each volley can hit only once.
      while(a.count<3&&age>=s.delay+a.count*s.interval&&v.hp>0&&p.hp>0&&!g.gameState.winner){
        const last=++a.count===3;
        if(v.yangSwallowedBy||Math.abs(v.position.x-a.x)>s.radius||Math.abs(v.position.y-a.y)>80)continue;
        const r=g.dealDamage(v,last?s.finish:s.damage,side,{basicVisual:true});
        if(last&&r.hit&&!r.immune&&!r.formBroken&&v.hp>0&&!(v.effects.superArmor>now)){
          v.effects.rooted=Math.max(v.effects.rooted||0,now+s.root);
        }
      }
      if(age>=s.delay+2*s.interval+380)delete p.wolfPack;
    }
  }
  const paths=new Map(),ink='#10152e',ice='#afffff',silver='#e7f3ff',blue='#596baf';
  function shape(c,d,color,edge=ink,w=2){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    const path=paths.get(d);
    if(color){c.fillStyle=color;c.fill(path)}
    if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(path)}
  }
  function oval(c,x,y,w,h,fill,stroke,width=2){
    c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  function head(c,lit){
    shape(c,'M-13 -4L-20 -24L-5 -15L4 -19L8 -15L17 -24L16 -4L24 1L20 9L10 14L-6 16L-21 11L-15 5L-24 5Z',blue);
    shape(c,'M-15 -18L-6 -11L-12 -8ZM12 -11L15 -18L15 -9Z','#f38c99',null);
    shape(c,'M-18 -1L-6 -7L-2 -15L5 -9L8 -12L13 -5L7 4L-4 4Z',ink,null);
    shape(c,'M-21 4L-10 2L-13 -4L2 3L7 0L21 2L15 12L1 17L-13 13L-6 10Z',silver);
    shape(c,'M-9 -6L2 -2L-1 1L-6 0ZM7 -3L14 -7L12 -2L8 -1Z',lit?'#ff466a':ice,null);
    shape(c,'M16 0L25 1L21 6L17 5ZM3 7L19 6L12 12Z',ink,null);
    shape(c,'M6 7L10 8L8 12ZM13 7H16L14 10Z',silver,null);
  }
  function spirit(c,x,y,dir,t,final){
    c.save();c.translate(x,y-19*Math.sin(t*Math.PI));c.scale(dir,1);
    c.globalAlpha*=.85*Math.sin(t*Math.PI);
    const hue=final?'#b884f3':'#59ccff';
    shape(c,'M-118 -16L-48 -12L-61 -24L-3 -16L28 -31L42 -8L33 12L-1 7L-52 13L-34 1L-102 3L-57 -4Z',blue,hue);
    shape(c,'M-35 -10Q-99 -4 -109 -40L-77 -27L-82 -35L-27 -21ZM-27 1L-67 23L-56 7L-61 3L-25 -6M13 -6L50 18L61 16L55 24L31 20L-1 4Z',ink,ice);
    c.translate(36,-15);c.rotate(.25);head(c,final);c.restore();
  }
  function pack(c,a,now){
    const s=a.s,age=now-a.start,r=s.radius,end=s.delay+2*s.interval;
    c.save();c.translate(a.x,a.y);c.scale(a.dir,1);
    c.globalAlpha*=Math.max(0,Math.min(1,age/150,(end+380-age)/380));
    const last=age>s.delay+s.interval+310;
    const tint=last?'#ebb0ff':ice;
    oval(c,0,43,r,18,'#24216299',tint,2);
    oval(c,0,43,r-12,13,null,'#9989ff',1);
    for(const k of [-1,1]){
      c.save();c.translate(k*r,43);
      shape(c,'M0 5L-6 -9L0 -42L6 -9Z',blue,tint);
      c.restore();
    }
    c.save();c.translate(0,-93+4*Math.sin(age*.006));
    oval(c,0,0,32,32,'#171d4dc9',tint);
    shape(c,'M-8 -28A29 29 0 1 0 26 12Q-16 27 -8 -28Z',tint,null);
    for(let j=0;j<3;j++)oval(c,9*j-5,0,3,3,j<a.count?blue:silver,null);
    c.restore();
    for(let i=0;i<3;i++){
      const dt=age-s.delay-i*s.interval;
      if(dt< -500||dt>350)continue;
      const t=(dt+500)/850;
      for(const dir of i===2?[1,-1]:[i===0?1:-1]){
        const x=dir*r*(dt<0?dt/500:dt/350);
        spirit(c,x,7+dir*11,dir,t,i===2);
      }
      if(dt>=0){
        c.save();c.globalAlpha*=1-dt/350;
        oval(c,0,35,r*(.3+.7*dt/350),22,null,tint,4);
        c.restore();
      }
    }
    c.restore();
  }
  function render(g,now){
    const c=g.ctx;
    for(const side of sides){
      const p=g.players[side];
      if(p.id!=='werewolf')continue;
      c.save();c.lineJoin='round';
      if(p.wolfPack)pack(c,p.wolfPack,now);
      const prey=g.players[side==='player1'?'player2':'player1'];
      if(scent(p,prey,now)){
        c.save();c.translate(p.position.x,p.position.y+46);
        oval(c,0,0,37,8,'#740a3e66','#ff6089',1.7);
        const n=now%800/800;
        c.globalAlpha*=1-n;
        oval(c,0,0,37+16*n,8+5*n,null,'#ff9ab8',2);
        c.restore();
      }
      if(p.wolfLeap){
        const a=p.wolfLeap;
        c.save();c.translate(p.position.x,p.position.y);c.scale(a.dir,1);
        c.globalAlpha*=.65;
        shape(c,'M18 -33L-132 -6L-46 -9L-80 6L6 -4Z',blue,ice);c.restore();
      }
      const m=p.wolfHit;
      if(m){
        const t=(now-m.start)/280;
        c.save();c.translate(m.x,m.y);c.scale(m.dir,1);c.globalAlpha*=Math.max(0,1-t);
        for(const k of [-1,1]){
          c.save();c.scale(1,k);c.translate(0,-t*23);
          shape(c,'M-41 -32Q0 -49 41 -32L27 0L20 -24L10 -9L0 -26L-18 -7L-23 -23L-32 1Z',silver,blue);c.restore();
        }
        c.restore();
      }
      c.restore();
    }
  }
  return {scent,feed,cast,update,render,head};
})();
