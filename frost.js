// Events live on the duel clock. Each basic attack has a separate detonation.
const Frost=(()=>{
  const target=(g,side)=>g.players[side==='player1'?'player2':'player1'];
  const clip=x=>Math.max(0,Math.min(1,x));
  function add(g,side,kind,start,duration,extra){
    const list=g.gameState.frost ||= [];
    list.push({side,kind,start,end:start+duration,...extra});
  }
  function basic(g,side,now){
    const s=g.players[side].passive;
    for(const a of g.gameState.frost||[]){
      if(a.side===side&&a.kind==='seal'&&now<a.end)a.armed=true;
    }
    add(g,side,'echo',now,s.delay,{s});
  }
  function cast(g,side,s,now){
    const p=g.players[side],dir=p.facing,y=p.position.y;
    if(s.code===SKILL_CODES.FROST_SEAL){
      add(g,side,'wave',now,s.travel,{x:p.position.x,y,dir,s});
    }else{
      add(g,side,'clock',now,s.windup,{x:p.position.x+s.offset*dir,y,s});
    }
  }
  function freeze(g,a,v,time){
    const end=time+a.s.freeze;
    if(v.effects.superArmor>time||end<=Date.now())return;
    v.effects.stunned=Math.max(v.effects.stunned||0,end);
    g.endDefend(a.side==='player1'?'player2':'player1');
    add(g,a.side,'ice',time,a.s.freeze,{});
  }
  function update(g,now){
    const q=g.gameState.frost;
    if(g.gameState.winner){delete g.gameState.frost;return}
    // Process overdue detonations in time order, including follow-ups on slow frames.
    q.sort((a,b)=>a.end-b.end);
    for(const a of q){
      const v=target(g,a.side),p=g.players[a.side],s=a.s;
      if(g.gameState.winner||p.hp<=0||v.hp<=0){delete g.gameState.frost;return}
      if(a.kind==='ice'){
        if(!(v.effects.stunned>now)||v.effects.superArmor>now)a.done=true;
        continue;
      }
      if(a.kind==='shards')continue;
      if(a.kind==='wave'){
        const d=(v.position.x-a.x)*a.dir;
        if(d<0||d>s.range*clip((now-a.start)/s.travel)||Math.abs(v.position.y-a.y)>70||v.yangSwallowedBy)continue;
      }else if(now<a.end)continue;
      a.done=true;
      const clock=a.kind==='clock',wave=a.kind==='wave';
      if(clock&&(Math.abs(v.position.x-a.x)>s.radius||Math.abs(v.position.y-a.y)>80))continue;
      const damage=clock||wave||a.kind==='echo'?s.damage:s.burst;
      const r=g.dealDamage(v,damage,a.side,{basicVisual:true});
      if(!r.damage||r.formBroken||v.hp<=0)continue;
      if(wave){
        if(!r.blocked&&!(v.effects.superArmor>now))g.applyStephenSlow(v,s.slow,s.delay,now);
        add(g,a.side,'seal',now,s.delay,{s,armed:false});
      }else if(clock){
        if(!r.blocked)freeze(g,a,v,a.end);
        add(g,a.side,'bell',a.end,s.delay,{s});
      }else{
        if(a.armed&&!r.blocked)freeze(g,a,v,a.end);
        add(g,a.side,'shards',now,330,{x:v.position.x,y:v.position.y,big:a.kind==='bell',small:a.kind==='echo'});
      }
    }
    const live=q.filter(a=>!a.done&&a.end>now);
    if(live.length&&!g.gameState.winner)g.gameState.frost=live;
    else delete g.gameState.frost;
  }

  const tau=2*Math.PI,white='#f7ffff',cyan='#8cffff',deep='#29429b',paths=new Map();
  function path(c,d,fill,stroke,w=2){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    const p=paths.get(d);
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
  }
  function ring(c,r,color,w=2,portion=1,fill){
    c.beginPath();c.arc(0,0,r,-tau/4,tau*(portion-.25));
    if(fill){c.fillStyle=fill;c.fill()}
    c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function crystal(c,x,y,w,h,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(w/12,h/48);
    path(c,'M-10 0L-12 -24L0 -48L12 -18L8 0Z','#609fff','#d5ffff',1.5);
    path(c,'M0 -46L-9 -23L-7 -3L2 -17Z','#bbfbff');
    path(c,'M2 -17L9 -18L6 0L-6 0Z','#4753be');
    path(c,'M-9 -23L0 -46L2 -17Z',white);c.restore();
  }
  function flake(c,r,color,turn=0){
    c.save();c.scale(r/24,r/24);c.rotate(turn);
    for(let j=0;j<6;j++){
      path(c,'M0 0V-24M-7 -18L0 -11L7 -18',null,color,2.6);
      c.rotate(tau/6);
    }
    c.restore();
  }
  function dial(c,a,t){
    c.save();c.translate(a.x,a.y+43);c.scale(1,.185);
    const r=a.s.radius;
    ring(c,r,deep,12,1,'#304abc95');ring(c,r,cyan,5);ring(c,r-13,white,3,1-t);
    flake(c,r*.78,cyan,t*.6);c.restore();
    c.save();c.translate(a.x,a.y-153);
    ring(c,46,deep,6,1,'#172d69d9');ring(c,46,cyan,2);ring(c,40,white,3,1-t);
    for(let i=0;i<12;i++){
      path(c,i%3?'M0 -37V-33':'M0 -38V-29',null,cyan,2);c.rotate(tau/12);
    }
    flake(c,16,cyan,-t);
    c.rotate(t*tau);path(c,'M-3 6L0 -36L3 6Z',white,deep,1);c.restore();
    for(const k of [-1,1])crystal(c,a.x+k*r,a.y+45,13,38+50*t,k*.15);
  }
  function render(g,now,front){
    const c=g.ctx,slots={player1:0,player2:0};
    for(const a of g.gameState.frost){
      const v=target(g,a.side),t=clip((now-a.start)/(a.end-a.start));
      const field=a.kind==='wave'||a.kind==='clock';
      if(front===field)continue;
      if(!field&&(v.yangSwallowedBy||v.effects.invisible>now||v.effects.stealthActive>now||
        v.stephenSmokeInvisibleUntil>now||(v.id==='venomscale'&&VenomScale.hidden(v,now))))continue;
      c.save();c.lineJoin=c.lineCap='round';
      if(a.kind==='clock')dial(c,a,t);
      else if(a.kind==='wave'){
        c.translate(a.x,a.y+48);c.scale(a.dir,1);
        for(let i=0;i<8;i++){
          const u=t*9-i;
          if(u>0&&u<3)crystal(c,(i+1)*a.s.range/9,0,16,94*Math.sin(u*Math.PI/3),.45);
        }
      }else if(a.kind==='shards'){
        c.translate(a.x,a.y-6);c.globalAlpha*=1-t;
        const scale=a.big ? 1.35 : a.small ? .45 : .82;c.scale(scale,scale);
        ring(c,14+68*t,cyan,4*(1-t));
        for(let i=0;i<8;i++){
          c.rotate(tau/8);crystal(c,0,-10-68*t,6,24*(1-t),.25+t);
        }
      }else{
        c.translate(v.position.x,v.position.y);
        if(a.kind==='ice'){
          c.globalAlpha*=Math.min(1,(1-t)*9);
          for(const k of [-1,1])crystal(c,k*31,48,15,80,k*.24);
          path(c,'M-34 44L-41 -23L-16 -73L9 -85L37 -45L42 15L24 50Z','#5ec9ff72',cyan,3);
          path(c,'M-34 44L-7 2L-16 -73L-41 -23ZM-7 2L37 -45L24 50Z','#d3ffff55',white,1);
          if(t>.35)path(c,'M-20 -60L-3 -40L-11 -28L4 -12L-5 -4M-11 -28L-30 -24',null,cyan,1.6);
          if(t>.5)path(c,'M-35 -20L-9 -4L-17 3L7 8L-1 35M7 8L33 -2',null,white,2);
        }else if(a.kind==='echo'){
          c.translate(-41-slots[a.side]++*21,-46);
          ring(c,10,deep,3,1,'#1a3079');ring(c,10,white,2,1-t);flake(c,7,cyan,t);
        }else{
          c.translate(43,-56);
          const tone=a.armed?'#ffe681':cyan;
          ring(c,19,deep,4,1,'#182c71');ring(c,19,tone,3,1-t);flake(c,14,tone,t*1.6);
          if(a.armed)ring(c,23,tone,1.5);
        }
      }
      c.restore();
    }
  }
  return {basic,cast,update,render};
})();
