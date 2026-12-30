// Static silhouettes are shared. Poses and pulses sample the skill's own clock.
const SignatureSkills = (() => {
  const tau = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  const unit = x => Math.min(1, Math.max(0,x));
  const ease = x => 1 - (1-unit(x))**3;
  const cream = '#fff4cd', gold = '#ffbd48', basalt = '#242536', jade = '#64ffdc';
  const paths = new Map();
  function art(c, d, fill, edge, w=1.6) {
    let path = paths.get(d);
    if (!path) { path=new Path2D(d); paths.set(d,path); }
    if (fill) { c.fillStyle=fill; c.fill(path); }
    if (edge) { c.strokeStyle=edge; c.lineWidth=w; c.stroke(path); }
  }
  function pen(c, color, width) {
    c.strokeStyle=color; c.lineWidth=width; c.stroke();
  }
  function oval(c,x,y,w,h,fill,edge,l=2,angle=0) {
    c.beginPath(); c.ellipse(x,y,w,h,angle,0,tau);
    if (fill) { c.fillStyle=fill; c.fill(); }
    if (edge) pen(c,edge,l);
  }
  function glow(c,x,y,r,color) {
    if(r<1)return;
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color+'bc'); g.addColorStop(1,color+'00');
    c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r);
  }
  function flare(c,x,y,size,color) {
    c.save(); c.translate(x,y); c.scale(size,size);
    art(c,'M0 -14L2 -2L10 0L2 2L0 14L-2 2L-10 0L-2 -2Z',cream,color);
    c.restore();
  }

  // A stone gate closes around a jade keystone. A successful block breaks the seal.
  function wall(c,p,now,detail) {
    const left=p.effects.blocking-now, age=p.skills.normal.duration-left;
    if(left<=0 || age<0)return;
    const open=ease(age/245), pulse=sin(age*.009);
    c.save();c.scale(p.facing,1);
    c.translate(41*open,17+(1-open)*45);
    c.globalAlpha*=unit(left/145);
    oval(c,-39,58,57,10,'#1e1c35a3','#ffc966',1.4);
    for(const side of [-1,1]){
      c.save();c.scale(1,side);c.translate(0,18*(1-open)+2*pulse);
      art(c,'M-24 12L15 6L12 31L2 58L-21 67L-12 46Z',basalt,'#ffc773',2);
      art(c,'M-17 17L9 12L7 30L-14 55L-4 33Z','#886255');
      art(c,'M-11 19L1 26L-8 40L8 26L5 17Z','#dca467');
      art(c,'M-17 54L-3 47L7 33',null,jade,2);
      c.restore();
    }
    if(detail)glow(c,0,0,41+6*pulse,'#25f7c8');
    art(c,'M-25 -6L-12 -23L9 -24L23 -9L21 12L6 25L-14 20L-25 5Z',basalt,gold,2);
    c.rotate(open*Math.PI/2);
    art(c,'M0 -19L16 0L0 19L-16 0Z','#15665f',jade,2);
    art(c,'M0 -13L7 0L0 13L-7 0Z',jade);
    flare(c,0,0,.55+.16*pulse,'#24847b');
    c.restore();
  }
  function quake(c,e,t,detail) {
    const land=ease(t*3.8), rise=land*(1-ease((t-.57)*2.4));
    c.globalAlpha*=unit((1-t)*3.8);
    oval(c,0,0,e.outer*land,44*land,'#33214147','#422f44',5);
    oval(c,0,0,e.outer*land,44*land,null,jade,2);
    oval(c,0,0,e.inner*land,31*land,'#c8532066',gold,3);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      c.save();c.scale(land*e.outer/250,1);
      art(c,'M0 1L35 -9L74 4L114 -17L142 -9L189 -16L206 0L250 -2L207 8L186 -8L138 5L115 -5L80 16L40 1Z',basalt);
      art(c,'M0 1L35 -5L79 10L114 -11L138 -4L189 -12L206 4L249 -2',null,cream,2);
      c.restore();
      for(let i=0;i<4;i++){
        const a=unit((t-.043*i)*6);
        c.save();c.translate(e.inner*(.29+.205*i),i%2?10:-9);
        c.scale(.74+.16*(i%2),(.62+.55*(i%2))*rise*ease(a));
        art(c,'M-23 1L-14 -42L18 -92L26 -49L17 -8L6 6Z',basalt,'#ffc261',2.5);
        art(c,'M-18 -7L-10 -41L15 -85L4 -40L-6 -30Z','#b56b40');
        art(c,'M16 -80L20 -48L4 -30L14 -31L1 2L6 -23L-7 -19L10 -49Z','#ff892a');
        art(c,'M17 -77L10 -48L-4 -30',null,cream,2);
        c.restore();
      }
      if(detail)for(let i=0;i<5;i++){
        const u=unit((t-i*.024)*1.35);
        c.save();c.translate((38+i*29)*(1+u*.42),-sin(u*Math.PI)*(90+34*(i%2)));
        c.rotate(i+u*7);art(c,'M-5 -3L2 -7L7 3L-3 6Z',basalt,gold);c.restore();
      }
      c.restore();
    }
  }

  function meat(c) {
    art(c,'M-22 1C-22 -14 -2 -13 6 -16C25 -19 29 3 17 11C8 17 -22 19 -22 1Z','#912f20','#401629',3);
    art(c,'M-20 0C-14 -14 0 -8 9 -14C27 -15 26 9 9 11Q-17 18 -20 0Z','#ce5931','#ffdeb1',2.5);
    art(c,'M-15 -1L-6 9M-8 -6L3 7M0 -7L10 6M8 -11L17 1',null,'#58222a',3);
    art(c,'M-13 -5L-6 -7M3 -9L7 -10',null,cream,2);
    oval(c,11,-5,4,3,cream,'#873524',1);
  }
  function steak(c,p,now) {
    const s=p.skills.normal;
    const eating=p.stephenEatingUntil>now;
    if(!eating&&!p.stephenChargeStart)return;
    const age=now-p.stephenChargeStart;
    const u=eating?unit(1-(p.stephenEatingUntil-now)/s.eatDuration):unit(age/s.maxCharge);
    const hot=!eating&&age>s.stunChargeThreshold;
    c.save();c.scale(p.facing,1);c.translate(34,-6);
    if(eating){
      c.translate(-19*sin(u*Math.PI),-28*sin(Math.PI*u));
      if(u>.5) {
        c.save();c.translate(22,-42*u);c.scale(u,u);
        art(c,'M-3 -11H3V-3H11V3H3V11H-3V3H-11V-3H-3Z','#67ff91','#124436',2);c.restore();
      }
      const bite=1-Math.floor(u*4)*.22;c.scale(bite,bite);
    } else {
      if(hot)glow(c,0,0,48+sin(age*.025)*6,'#ff4d12');
      c.save();c.rotate(age*.002);
      for(let i=0;i<4;i++){
        c.rotate(Math.PI/2);c.beginPath();c.arc(0,0,30,.1,1.42);
        pen(c,basalt,5);pen(c,u*4>=i+1||hot?gold:cream,2);
      }
      c.restore();
      c.translate(0,sin(age*.01)*3);c.scale(.72+u*.42,.72+u*.42);
      if(hot)flare(c,19,-14,1,'#ff8c27');
    }
    meat(c);c.restore();
  }
  function thrown(c,p,now) {
    c.save();c.translate(p.x,p.y);c.scale(p.direction,1);
    const age=now-p.createdAt;
    c.save();c.scale(.83+.17*sin(age*.041),1);
    art(c,'M7 -13L-55 -21L-34 -8L-86 -6L-32 4L-59 16L4 12Z',p.ignoreDefense?'#f44119':'#bd4c27','#5f211c');
    art(c,'M0 -9L-44 -14L-18 -5L-67 -5L-24 1L-36 9L6 9Z',gold);
    art(c,'M-10 -7L-34 -2L-9 5Z',cream);
    c.restore();c.rotate(age*.014);meat(c);c.restore();
  }
  function grill(c,u,now,detail) {
    const r=u.skill.radius, age=now-u.startedAt;
    const pulse=(1-unit((now-u.nextTick+u.skill.tickRate)/u.skill.tickRate))**3;
    c.translate(0,49);
    oval(c,0,6,r,39,'#2a1d28','#4b2320',3);
    oval(c,0,0,r,39,'#431c25','#ff9d36',4);
    c.save();c.clip();
    for(let i=-7;i<=7;i++){
      const x=i*r/7;
      c.beginPath();c.moveTo(x-14,39);c.lineTo(x+14,-39);pen(c,'#140f19',11);
      pen(c,i%2?'#f94a16':'#b63119',4);pen(c,'#ffcc59',1+2*pulse);
    }
    c.restore();
    const count=detail?9:5;
    for(let i=0;i<count;i++){
      const a=i/(count-1)*Math.PI;
      c.save();c.translate((r-13)*cos(a),-sin(a)*24);
      c.scale((i%2?-1:1)*(detail?1:1.45),.78+.22*sin(age*.012+i*5)+.63*pulse);
      art(c,'M-18 2Q-28 -19 -12 -38L-10 -23Q2 -37 -3 -66Q20 -51 13 -26L22 -37Q30 -7 14 4Z','#f63811','#9e2419',2);
      art(c,'M-10 1Q-14 -14 -5 -27L-2 -18L5 -46Q16 -32 13 -3Z','#ffb323');
      art(c,'M-5 0L2 -21L8 1Z',cream);
      c.restore();
    }
    oval(c,0,0,r-3,37,null,'#ffdf91',1+2*pulse);
  }
  function cloud(c,flip) {
    c.save();c.scale(1,flip);
    art(c,'M-54 11C-76 -4 -41 -32 -27 -20C-13 -54 27 -43 27 -24C58 -36 70 12 36 16C10 24 -34 28 -54 11Z','#292940d9','#959ec4',2);
    art(c,'M-47 8C-65 -7 -25 -25 -26 -3C-27 9 -46 4 -39 -3C-42 3 -32 3 -33 -4C-40 -14 -54 0 -47 8M-22 -13Q2 -56 23 -18Q52 -27 49 -1Q38 -22 17 -10Q8 -34 -22 -13Z','#c1d3ec');
    c.restore();
  }
  function mist(c,p,now,detail) {
    const u=p.stephenUltimate;
    if(u&&now<u.endsAt){
      c.save();
      if(u.form==='steak')grill(c,u,now,detail);
      else {
        const age=now-u.startedAt,r=u.skill.range;
        c.scale(u.facing,1);c.translate(0,-39);c.scale(r/300,u.skill.width/120);
        art(c,'M8 -8Q142 -55 256 -53C308 -53 310 51 269 55Q148 51 8 10Z','#252139bf','#d6ebff');
        for(let i=0;i<(detail?5:3);i++){
          const t=(age/940+i/(detail?5:3))%1;
          c.save();c.translate(17+225*t,13*sin(7*t+i));
          c.scale(.44+.58*t,.45+.83*t);c.globalAlpha*=unit((1-t)*7);
          cloud(c,i%2?1:-1);c.restore();
        }
      }
      c.restore();
    }
    if(p.stephenSmokeUntil>now&&p.stephenSmokeInvisibleUntil<=now){
      const age=now-p.stephenSmokeInvisibleUntil;
      c.save();c.translate(0,-20);c.scale(p.skills.normal.radius/55,1);
      c.globalAlpha*=unit((p.stephenSmokeUntil-now)/240);
      for(let i=0;i<3;i++){
        c.save();c.translate(sin(age*.008+i*3)*4,31-i*28);
        c.scale(.94-i*.08,.86);cloud(c,i%2?-1:1);c.restore();
      }
      c.restore();
    }
  }

  function dragon(c,u,age) {
    c.save();c.scale(u.facing*u.skill.range/300,u.skill.width/120);
    c.translate(249+4*sin(age*.015),-14+7*sin(age*.008));
    c.scale(.8+.2*ease(age/260),.85+.15*ease(age/260));
    art(c,'M-7 -12L-40 -35L-28 -16L-67 -22L-38 -5L-55 11L-25 9L-8 19L37 10L40 -6Z','#292439','#9489bb',2);
    c.save();c.translate(0,5);c.rotate(.22+.22*sin(age*.02));
    art(c,'M-12 1L31 1L40 -4L35 11L-3 18L-31 13Z','#54537a','#dbe9ff',2);
    art(c,'M0 4L9 -6L14 3L25 -7L28 3Z',cream);
    c.restore();
    art(c,'M-44 -43L-5 -24L6 -28L17 -14L41 -13L46 0L32 8L-8 -1L-38 10L-25 -9L-60 -19L-24 -18Z','#383552','#e6efff',2);
    art(c,'M-22 -16L7 -9L-2 -5Z','#53fff1','#18aabc');
    art(c,'M-10 -13L4 -9L-1 -8Z',cream);
    art(c,'M5 0L11 10L17 2L26 16L32 4Z',cream,'#624676',1);
    art(c,'M31 -9L39 -9L35 -5Z',basalt);
    art(c,'M-36 -36L-15 -24L-23 -22ZM-34 -7L-56 1L-27 -2Z','#95f9fc');
    c.restore();
  }

  function coffee(c,p,now,detail) {
    const brew=p.yangCoffee, age=now-brew.startedAt;
    if(age<0||age>=brew.skill.maxDuration)return;
    const r=brew.skill.range, beat=age/brew.skill.tickRate;
    const wave=x=>sin(13*x-beat*2.3)*7;
    c.save();c.scale(p.facing,1);c.translate(0,-6);
    c.lineCap='round';
    c.beginPath();
    for(let i=0;i<=32;i++){
      const x=i/32;
      c.lineTo(23+(r-42)*x,wave(x));
    }
    pen(c,'#461b20',32);pen(c,'#cd7239',28);pen(c,'#80371e',22);pen(c,'#ffdf9c',2);
    // Milk leaves travel down the espresso in pairs, like a barista's rosetta.
    const n=detail?9:5;
    for(let i=0;i<n;i++){
      const u=(i+beat*.54)%n/n;
      c.save();c.translate(23+(r-42)*u,wave(u));c.rotate(.23*cos(13*u-beat*2.3));
      c.scale((r-42)/n/40,.88+.16*sin(i+beat*3));
      for(const side of [-1,1]){
        c.save();c.scale(1,side);
        art(c,'M-19 0C-4 -2 2 -18 18 -10Q11 0 -19 0Z',cream);
        c.restore();
      }
      c.restore();
    }
    c.save();c.translate(r-18,wave(1));c.scale(.9+.1*sin(beat*6.28),1);
    oval(c,0,0,18,18,'#b55724','#512215',2);
    art(c,'M0 12C-24 -3 -7 -16 0 -6C7 -16 24 -3 0 12Z',cream);c.restore();
    c.translate(25,0);c.rotate(.48);
    oval(c,-14,1,8,8,null,'#623324',6);oval(c,-14,1,8,8,null,cream,3);
    art(c,'M-14 -11H15Q17 16 0 16Q-15 16 -14 -11Z',cream,'#562025',2);
    oval(c,0,-11,15,5,'#833826','#57201e',2);c.restore();
  }
  function coin(c,x,y,r) {
    oval(c,x,y,r,r,'#ffa828','#502039',2);
    oval(c,x,y,r*.69,r*.69,null,cream,1.6);
    c.fillStyle='#75332d';c.fillRect(x-r*.26,y-r*.26,r*.52,r*.52);
  }
  function tongue(c,p,now,detail) {
    const u=p.yangUltimate, age=now-u.startedAt;
    if(age<0||now>=u.endsAt)return;
    const ready=u.phase==='windup';
    const end=ready?ease(age/u.skill.windup):1-ease(age/270);
    c.save();c.translate(0,-11);
    const dx=ready?(u.target?u.target.position.x-p.position.x:u.facing*u.skill.range):u.pullX;
    const dy=ready&&u.target?u.target.position.y-p.position.y:(u.pullY||0);
    if(end>.01){
      c.save();c.rotate(Math.atan2(dy,dx));
      const length=Math.hypot(dx,dy)*end;
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(length*.35,-28*end,length*.64,34*end,length,0);
      pen(c,'#561733',22);pen(c,'#d82757',17);pen(c,'#ff8497',9);pen(c,'#ffe0cb',2);
      c.translate(length,0);c.rotate(age*.012);
      if(u.target){
        c.beginPath();c.arc(0,0,21+4*sin(age*.02),0,5.6);
        pen(c,'#571936',13);pen(c,'#ff5678',9);pen(c,'#ffd5ad',2);
      }else oval(c,0,0,15,10,'#ff8292','#661433');
      c.restore();
    }
    c.translate((ready ? Math.sign(dx)||u.facing : u.facing)*32,18);
    const tick=ready?0:unit(1-(u.nextTick-now)/1000);
    const bite=ready?end:sin(tick*Math.PI);
    c.scale(.59+.30*bite,.46+.36*bite);
    oval(c,0,0,39,38,'#271329','#591531',6);
    oval(c,0,0,36,33,null,'#ff617a',5);
    art(c,'M-37 -17L-53 -31L-39 -3ZM37 -17L53 -31L39 -3Z',gold,'#591531',2);
    art(c,'M-28 -26Q-12 -42 12 -33',null,'#ffd2b3',3);
    for(const s of [-1,1]){
      c.save();c.scale(1,s);
      art(c,'M-31 -13Q0 -45 31 -13L20 -2L17 -17L8 -9L0 -23L-9 -9L-16 -16L-22 -2Z',cream,'#991d48',1.6);
      c.restore();
    }
    if(!ready){
      const count=Math.max(1,Math.ceil((u.endsAt-now)/1000));
      for(let i=0;i<count;i++){
        const a=age*.006+i*Math.PI, r=i===0?52*(1-tick):52;
        coin(c,cos(a)*r,sin(a)*r,10);
      }
      if(detail)flare(c,28,-21,.8+.3*bite,'#e67618');
    }
    c.restore();
  }
  function ground(game,now,detail) {
    const c=game.ctx;
    for(const e of game.gameState.effects){
      const t=(now-e.startTime)/e.duration;
      if(!(t>=0&&t<1))continue;
      if(e.type==='fault'){
        c.save();c.translate(e.x,e.y+48);quake(c,e,t,detail);c.restore();
      }else if(e.type==='jadeBreak'){
        c.save();c.translate(e.x,e.y);c.globalAlpha*=1-t;
        for(let i=0;i<6;i++){
          c.rotate(tau/6);c.save();c.translate(19+50*ease(t),0);c.rotate(t*4);
          art(c,'M-11 -6L1 -11L9 1L3 15L-6 4Z',basalt,jade,2);c.restore();
        }
        flare(c,0,0,4*(1-t),jade);c.restore();
      }else if(e.type==='spit'){
        c.save();c.translate(e.x,e.y-28);c.globalAlpha*=1-t;
        c.scale((e.to-e.x)/100,1);
        art(c,'M0 1Q50 -21 100 0Q59 18 0 1Z','#c4235480');
        art(c,'M0 0Q50 -14 100 0M0 0Q60 12 100 0',null,'#ffdc9e',2);
        c.restore();
      }
    }
    for(const p of Object.values(game.players)){
      if(p?.id!=='stephen'||p.hp<=0||p.yangSwallowedBy||p.stephenSmokeInvisibleUntil>now)continue;
      c.save();c.translate(p.position.x,p.position.y);mist(c,p,now,detail);c.restore();
    }
  }
  return {dragon,ground,wall,coffee,tongue,steak,thrown};
})();
