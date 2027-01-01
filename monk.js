// Temple school. Timers advance on the same clock as the duel.
const Temple = (() => {
  const sides=['player1','player2'];
  const enraged=p=>p?.hp>0 && p.hp<p.maxHp*p.passive.threshold;
  function cast(p,s,now) {
    const wave=s.code===SKILL_CODES.VACUUM_WAVE;
    const release=now+(wave?s.charge:135);
    const end=wave?release+s.ticks*1000/s.rate:now+s.duration;
    p.templeCast={s,wave,start:now,release,end,dir:p.facing,count:0,hits:0};
    p.effects.casting=end;
  }
  function update(game,now) {
    for(const side of sides) {
      const p=game.players[side], a=p.templeCast;
      if(!a) continue;
      const other=side==='player1'?'player2':'player1', v=game.players[other],s=a.s;
      if(p.hp<=0 || p.yangSwallowedBy || p.effects.stunned>now || p.effects.chainDisabled>now) {
        if(p.effects.casting===a.end) p.effects.casting=0;
        delete p.templeCast;
        continue;
      }
      if(now<a.release) continue;
      if(a.wave) for(const fx of game.gameState.effects) {
        if(fx.type==='snowball_fly' && fx.targetRef===p) catchSnow(fx,now);
      }
      // Test each elapsed interval separately. The front reaches 100px after seven intervals.
      const due=a.wave?Math.min(s.ticks,Math.floor((now-a.release)*s.rate/1000+1e-7)):1;
      while(a.count<due && v.hp>0 && p.hp>0 && !game.gameState.winner) {
        const reach=a.wave?s.range*Math.min(1,a.count/s.travelTicks):s.range;
        a.count++;
        const d=(v.position.x-p.position.x)*a.dir;
        if(d<0||d>reach+1e-6||v.yangSwallowedBy||Math.abs(v.position.y-p.position.y)>75) continue;
        const hit=game.dealDamage(v,s.damage,side,{basicVisual:true,waveTick:a.wave});
        if(!hit.hit||hit.immune||hit.formBroken) continue;
        a.hits++;
        a.contact={x:v.position.x,y:v.position.y,time:now};
        if(v.hp<=0 || v.effects.superArmor>now) continue;
        if(a.wave) {
          const push=Math.min(s.push,Math.max(0,s.range-d));
          v.position.x=Math.max(80,Math.min(game.canvasWidth-80,v.position.x+push*a.dir));
        } else {
          game.endDefend(other);
          v.effects.stunned=Math.max(v.effects.stunned||0,now+s.knockup);
          v._knockupAnim={startTime:now,duration:s.knockup};
        }
      }
      if(now>=a.end) {
        if(p.effects.casting===a.end) p.effects.casting=0;
        delete p.templeCast;
      }
    }
  }
  const front=(a,now)=>a.s.range*Math.min(1,(now-a.release)*a.s.rate/(1000*a.s.travelTicks));
  // Ranger follow-ups travel on a separate curved path, outside the projectile list.
  function catchSnow(shot,now) {
    const p=shot.targetRef,a=p.templeCast;
    if(shot.blocked||!a?.wave||now<a.release||now>=a.end) return false;
    const t=Math.min(1,(now-shot.startTime)/shot.duration),u=(1-t)**2;
    const dx=(shot.origin.x-p.position.x)*a.dir;
    const y=(shot.origin.y-p.position.y+20)*u-20-48*sin(PI*t);
    if(dx<0||dx*u>front(a,now)||Math.abs(y)>44) return false;
    a.spark={x:p.position.x+a.dir*dx*u,y:p.position.y+y,time:now};
    shot.blocked=true;
    return true;
  }
  function block(game,q,now) {
    for(const side of sides) {
      const p=game.players[side],a=p.templeCast;
      if(!a?.wave||now<a.release||now>=a.end||q.owner===p||q.owner===side||q.side===side) continue;
      const x=(q.x-p.position.x)*a.dir, reach=front(a,now);
      const dt=q.type==='acidSpit'?Math.max(0,(now-q.startTime)/1000):.016;
      const next=((q.type==='acidSpit'?q.startX:q.x)+q.direction*q.speed*dt-p.position.x)*a.dir;
      if(Math.max(x,next)<0||Math.min(x,next)>reach||Math.abs(q.y-p.position.y)>44) continue;
      a.spark={x:p.position.x+a.dir*Math.min(reach,Math.max(0,x)),y:q.y,time:now};
      return true;
    }
    return false;
  }

  const {sin,cos,PI}=Math, tau=2*PI;
  const dark='#391e1b',gold='#ffbd32',white='#fffbdc',robe='#a33819';
  function oval(c,x,y,w,h,fill,stroke,line=2) {
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
  }
  function line(c,color,width,...pts) {
    c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  const shapes=new Map();
  function shape(c,path,color,outline) {
    if(!shapes.has(path)) shapes.set(path,new Path2D(path));
    const q=shapes.get(path);
    c.fillStyle=color;c.fill(q);
    if(outline){c.strokeStyle=outline;c.lineWidth=1.6;c.stroke(q)}
  }
  function rays(c,x,y,r,n,t) {
    for(let i=0;i<n;i++) {
      const u=i*tau/n+t*.35,l=r*(i%2?.72:1);
      line(c,i%2?white:gold,2.5*(1-t)+.3,x+cos(u)*l*t,y+sin(u)*l*t,x+cos(u)*l,y+sin(u)*l);
    }
  }
  function body(c,x,y,facing,p,now,scale=1) {
    const a=p?.templeCast,age=a?now-a.start:0,low=enraged(p);
    const up=a&&!a.wave,wave=a?.wave,charge=wave&&now<a.release;
    const walk=now-p?.strideAt<110?sin(now*.018):0,bob=sin(now*.005);
    const punch=p?.punchAt&&!a?sin(PI*Math.min(1,(now-p.punchAt)/270)):0;
    const rise=up?sin(PI*Math.max(0,Math.min(1,(age-85)/440))):0;
    const crouch=up?Math.max(0,1-Math.abs(age-85)/85):0;
    const guard=p?.animation?.current==='defend';
    c.save();c.translate(x,y+53);c.scale((a?.dir||facing)*scale,scale);
    c.lineJoin=c.lineCap='round';
    c.translate(16*rise,-36*rise);
    const waist=-39+crouch*13+(wave?6:0)+bob*1.6;
    for(const k of [-1,1]){
      const foot=k*(18+walk*13+rise*8),lift=-Math.max(0,k*walk)*10-(k>0?rise*20:0);
      line(c,dark,6,0,waist,foot+6,-22+lift,foot,lift-3,foot+7,lift-3);
      line(c,'#fff0cc',10,k*4,waist,foot+6,-22+lift);
      line(c,'#d79735',3,foot+2,-21+lift,foot+9,-23+lift);
      line(c,'#e6c69c',4,foot+3,lift-13,foot+1,lift-7);
    }
    c.translate(0,waist);
    shape(c,'M-14 -4L11 -2L17 14L3 11L-2 5L-5 15L-17 11Z','#ffefc7',dark);
    line(c,'#db9329',2,-14,9,-7,11,-4,6);
    if(low) {
      for(let j=0;j<2;j++){
        const t=(now/940+j*.5)%1;
        oval(c,0,16-t*80,28+9*sin(t*PI),6,null,'rgba(255,211,70,'+.66*sin(t*PI)+')',1.6);
      }
    }
    c.rotate(.08+punch*.19+walk*.06);
    shape(c,'M-10 -32Q0 -39 11 -31L9 -4L17 10L-16 10L-10 -4Z','#fff0cc',dark);
    shape(c,'M-14 -31L-6 -36L12 -11L8 -2L-12 -17L-20 6Z',robe,dark);
    line(c,'#ffac49',2,-11,-30,6,-9);
    line(c,'#7c1021',6,-11,0,10,-1);
    oval(c,3,-1,4,4,gold,dark,1.4);
    line(c,'#941d18',4,-6,0,-18,7,-27,6+walk*5+bob*3);
    oval(c,2,-48,14,14,'#edb475',dark,2.6);
    oval(c,-2,-55,6,2,'#ffdc97');
    line(c,dark,2,0,-49,5,-47,11,-49);
    line(c,dark,1.8,5,-45,6,-45,6,-44);
    for(const k of [-1,1]) {
      const reach=k===(p?.animation?.basic?.step===1?-1:1)?punch:0;
      const fx=wave?(charge?-5+10*k:30+2*k):k===1?21+32*reach+8*rise:-9+56*reach;
      const fy=wave?(charge?-7+9*k:-11+8*k):guard?-44:-25+k*3-49*rise*(k===1)-reach*7;
      const ex=wave&&!charge?12:k*16+reach*(k===1?15:35),ey=-6-18*reach-rise*29*(k===1);
      line(c,dark,5,k*8,-28,ex,ey,fx,fy);
      line(c,k===1?'#ffebbf':robe,10,k*8,-28,(k*8+ex)*.5,(-28+ey)*.5);
      line(c,gold,8,fx+(ex-fx)*.19,fy+(ey-fy)*.19,fx+(ex-fx)*.4,fy+(ey-fy)*.4);
      if(low){
        c.save();c.translate(fx,fy);c.scale(1,1+.18*sin(now*.025+k));
        shape(c,'M0 8Q-12 6 -9 -15L-4 -9L1 -23Q2 -13 8 -9L10 -13Q12 7 0 8Z','#ffca35ce');
        oval(c,0,-3,7,10,'#fffad6');c.restore();
      }
      oval(c,fx,fy,5.8,5.8,'#64301a',dark);
    }
    for(let j=0;j<9;j++) {
      const u=j*PI/8;
      oval(c,11*cos(u)+walk*3*sin(u),-34+(12+bob+walk*2)*sin(u),2.6,2.6,'#61311c','#2a1510',1);
    }
    if(charge) {
      const t=age/a.s.charge,r=4+13*t;
      for(let i=0;i<7;i++){
        const u=i*tau/7+age*.004,l=(1-(age/250+i*.3)%1)*41+r;
        line(c,white,1.6,-5+l*cos(u),-7+l*sin(u),-5+(l+9)*cos(u-.1),-7+(l+9)*sin(u-.1));
      }
      oval(c,-5,-7,r+5,r+5,'#ffbc3566');oval(c,-5,-7,r,r,white,gold,3);
    }
    c.restore();
  }

  function render(game,now) {
    const c=game.ctx;
    for(const side of sides) {
      const p=game.players[side],a=p.templeCast;
      if(!a||now<a.release||now>=a.end)continue;
      const age=now-a.release;
      c.save();c.translate(p.position.x,p.position.y);c.scale(a.dir,1);
      if(!a.wave) {
        if(age<315) {
          c.save();c.translate(5,-28);c.scale(a.s.range/150,1);
          c.globalAlpha*=Math.min(1,(315-age)/150);
          c.rotate(.32-Math.min(1,age/220)*.66);
          shape(c,'M4 15Q159 49 139 -71Q170 59 4 15Z','#ff9620',gold);
          shape(c,'M4 15Q148 41 139 -71Q154 71 4 15Z',white,gold);
          shape(c,'M26 1Q116 13 131 -59Q124 17 26 1Z',white);
          c.restore();
        }
        if(age>320){
          const t=(age-320)/105;
          c.translate(0,53);
          c.globalAlpha*=1-t;
          oval(c,0,0,56*t,8*t,'#d9b180ad',white);
          rays(c,0,-3,42*t,9,t);
        }
      } else {
        const length=Math.max(0,front(a,now)-10),r=36+3*sin(age*.02);
        c.translate(10,7);
        c.save();c.scale(Math.min(1,length/64),1);
        const w=Math.max(64,length);
        c.globalAlpha*=Math.min(1,age/85,(a.end-now)/130);
        for(let j=0;j<4;j++){
          const h=r*[1.18,1,.88,.61][j],end=w-j*2;
          c.beginPath();c.moveTo(16,0);
          c.bezierCurveTo(54,-h*.61,end*.55,-h-5*sin(age*.013+j),end-h,-h);
          c.bezierCurveTo(end+h*.3,-h,end+h*.3,h,end-h,h);
          c.bezierCurveTo(end*.48,h,48,h*.47,16,0);
          c.fillStyle=['#ff9b164b','#ed8212','#ffcf42','#fffdeb'][j];c.fill();
        }
        const rings=Math.max(1,Math.ceil(length/74));
        for(let j=0;j<rings;j++){
          const u=(age/790+j/rings)%1,h=r*(.42+.56*u),x=23+(w-49)*u;
          oval(c,x,0,h*.42,h,null,j%2?'#fffef4':'#ffb126bd',2.6);
          for(const k of [-1,1]){
            c.beginPath();c.arc(x,k*h*.77,h*.39,age*.009+j,age*.009+j+4.7);
            c.strokeStyle=white;c.lineWidth=2;c.stroke();
          }
        }
        c.restore();
      }
      c.restore();
      for(const m of [a.contact,a.spark]){
        if(!m)continue;
        const t=(now-m.time)/(m===a.spark?190:a.wave?66:270);
        if(t<0||t>=1)continue;
        c.save();c.globalAlpha*=1-t;
        const r=m===a.spark?32:a.wave?20:52;
        if(a.wave)oval(c,m.x,m.y,r*.6,r*.6,"#f68018");
        rays(c,m.x,m.y,r*(.5+.5*t),8,t);
        oval(c,m.x,m.y,r*t,r*t,null,white,3);
        c.restore();
      }
    }
  }
  return {cast,update,catchSnow,block,render,body,enraged};
})();
