const VenomArt = (() => {
  const ink='#061b21', moss='#09603e', jade='#23ab66', lime='#acff52', yellow='#ffdf32';
  const sin=Math.sin, tau=Math.PI*2, clamp=x=>Math.min(1,Math.max(0,x));
  const paths=new Map();
  function shape(c,d,fill,stroke,width=1.6) {
    if(!paths.has(d)) paths.set(d,new Path2D(d));
    const path=paths.get(d);
    if(fill){c.fillStyle=fill;c.fill(path);}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(path);}
  }
  function disk(c,x,y,w,h,color,edge,angle=0) {
    c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fillStyle=color;c.fill();
    if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke();}
  }
  function line(c,color,w) {c.lineWidth=w;c.strokeStyle=color;c.stroke();}
  function limb(c,x,y,j,k,u,v,width,hue) {
    c.beginPath();c.moveTo(x,y);c.lineTo(j,k);c.lineTo(u,v);
    line(c,ink,width+2);line(c,hue,width);
  }
  function talons(c,x,y,size,angle) {
    c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
    shape(c,'M-4 -4Q9 -11 18 -3L7 -3Q17 -2 18 5L6 1Q14 5 12 10L-3 4Z',lime,ink);
    c.restore();
  }
  function head(c) {
    disk(c,0,0,18,18,moss,ink);
    shape(c,'M-17 -5L-31 -15L-24 -2L-34 4L-15 2Z',jade,ink);
    shape(c,'M-17 -8Q0 -13 17 -8L18 6Q12 21 -5 17L-16 8Z','#08151d',ink);
    shape(c,'M-13 4L3 1L15 5L3 13Z','#173234');
    shape(c,'M-10 -6L3 -2Q-5 6 -10 -6ZM6 -2L16 -7Q15 3 6 -2Z',yellow);
    shape(c,'M-5 -5L-4 1L-3 -4M11 -5L12 0L13 -6',ink);
    shape(c,'M-13 -11L0 -15L12 -12L2 -11L0 -7L-4 -11Z',lime);
    shape(c,'M-8 5L-4 11L-3 5M10 5L8 10L7 5',jade);
  }
  // Feet remain at the same baseline throughout the transition.
  function body(c,x,y,facing,p,now,scale=1) {
    const form=p?.predator,h=p?.hunt,age=form?now-form.start:0;
    const t=form?clamp(age/290):0;
    const moving=p&&now-p.strideAt<95, gait=now*(form ? .029 : .017);
    const walk=moving?sin(gait):0, sway=sin(now*.005);
    const bite=h?.pin?Math.pow(Math.max(0,Math.cos((now-h.pin)*tau/250)),4):0;
    const reach=h&&!h.pin?13:bite*8;
    const strike=p?Math.max(0,sin(Math.PI*clamp((now-p.lastClaw)/270))):0;
    const spit=p?sin(Math.PI*clamp((now-p.lastSpit)/330)):0;
    const guard=p?.animation?.current==='defend';
    c.save();c.translate(x,y+53);c.scale(facing*scale,scale);c.lineCap=c.lineJoin='round';
    if(form && form.end-now<500)c.globalAlpha*=.62+.36*sin(now*.047);
    if(form&&age<480) {
      const a=clamp(age/480);
      for(let i=0;i<6;i++)disk(c,(i-2.5)*17*a,-16-(i%3+1)*26*a,13+14*a,12+14*a,'rgba(7,70,43,'+(.78*(1-a))+')');
    }
    if(h&&!h.pin){
      for(let i=1;i<=3;i++) {
        c.save();c.translate(-25*i,-33+i*3);c.globalAlpha*=.6/i;
        shape(c,'M-48 3L-7 -6L-20 -17L31 -10L49 2L17 8L-26 12L-11 5Z',jade,lime);c.restore();
      }
    }
    const size = form ? 1+(p.skills.ultimate.scale-1)*t : 1;
    c.scale(size,size);
    const hipX=-16*t,hipY=-48+26*t+sway*1.3, neckX=26*t+reach+spit*10+strike*6;
    const neckY=-91+65*t+(moving?2*sin(gait*2):sway*2)+(guard?9:0);
    const hue=form?'#064532':moss;
    c.beginPath();c.moveTo(hipX,hipY);
    c.bezierCurveTo(-30,-28+t*10,-46,-3-22*t,-64-t*25,-21+sway*13+walk*9);
    line(c,ink,6+t*3);line(c,jade,3+t*3);

    for(const side of [-1,1]){
      const footX=hipX+side*(10+12*walk)-6*t;
      const footY=-Math.max(0,side*walk)*10;
      limb(c,hipX,hipY,hipX+side*(9+8*t)+walk*4,-24+t*13,footX,footY,4+t*2,side<0?'#124234':jade);
      if(!form){
        c.save();c.translate(footX,footY);
        shape(c,'M-5 -16L6 -19L4 1L-4 1Z',moss,ink);
        shape(c,'M-4 -13L5 -16L5 -12L-3 -9Z',lime);
        c.restore();
      }
      limb(c,footX-2,footY,footX+1,footY,footX+6,footY,3,hue);
    }
    limb(c,hipX,hipY,(hipX+neckX)/2-4*t,(hipY+neckY)*.5-6*t,neckX,neckY,6+5*t,hue);
    c.save();
    c.translate(hipX,hipY);c.rotate(Math.atan2(neckX-hipX,hipY-neckY));
    c.scale(1+t*.22,Math.hypot(neckY-hipY,neckX-hipX)/42);
    shape(c,'M-9 -42L11 -40L15 -29L8 -10L13 8L-13 6L-8 -12L-15 -32Z',ink,ink);
    for(let j=0;j<4;j++){
      c.save();c.translate(0,-12-j*7);
      shape(c,'M-11 -6L0 -3L11 -6L9 1L0 6L-9 0Z',j%2?moss:jade,ink);
      shape(c,'M-8 -3L0 0L9 -3L1 3Z',j===3?lime:'#89db71');
      c.restore();
    }
    shape(c,'M-12 -6L12 -7L10 -1L-10 1Z',lime,ink);
    shape(c,'M-10 -38L-18 -52L-3 -43L0 -34L15 -46L9 -30L1 -24Z',jade,ink);
    c.restore();
    if(t>0){
      for(let i=0;i<5;i++){
        c.save();c.translate(hipX+(neckX-hipX)*i/5,hipY+(neckY-hipY)*i/5-3-5*sin(i*.7));
        c.scale(t,t);shape(c,'M-6 0L-11 -14L5 -2Z',i%2?jade:lime,ink);c.restore();
      }
    }
    for(const side of [-1,1]){
      const wrist=neckX+(1-t)*(side*18+strike*21)+t*(side*13-10*walk*side+strike*(side>0?24:4));
      const wy=guard&&!form?-85:neckY+(1-t)*(41-29*strike)+t*(-neckY-5* Math.max(0,-side*walk)-3-strike*(side>0?28:6));
      limb(c,neckX-4,neckY+5,neckX+side*16-8*t,neckY+20-t*10,wrist,wy,4+2*t,side<0?moss:jade);
      if(!form){
        disk(c,neckX+side*8,neckY+8,6,moss,ink);
        disk(c,wrist,wy,5,jade,ink);
      }
      talons(c,wrist,wy,.59+.43*t,form?0:side*.3);
    }
    c.translate(neckX,neckY);
    if(t<.5)head(c);
    else {
      c.save();c.rotate(.11+.28*(1-bite)+spit*.21);
      shape(c,'M-8 0L26 1L20 9L-5 8Z',jade,ink);
      shape(c,'M4 2L8 -3L12 2L17 -3L20 2Z','#ffffbc');c.restore();
      shape(c,'M-24 -19L-5 -13L9 -14L13 -8L27 -5L29 2L8 0L-9 4L-18 -4L-27 -6L-13 -8Z',hue,ink,2);
      shape(c,'M-14 -12L7 -7L-9 -6ZM-9 -3L-4 0L-15 -2Z',jade);
      shape(c,'M-4 -10L10 -6Q2 -1 -4 -10Z',yellow);shape(c,'M2 -9L4 -4L5 -8Z',ink);
      shape(c,'M6 0L10 5L12 0L17 7L20 1L23 6L26 1Z','#faffc9');
      disk(c,22,-3,2,1,ink);
    }
    if (h?.pin && now-h.pin>=250) {
      const a=(now-h.pin)%250/250;
      c.globalAlpha*=1-a;
      c.translate(10,9);
      c.rotate(-.6+h.bites*.3);
      for(let i=0;i<3;i++) {
        shape(c,'M-17 9Q-3 -7 17 -9L-4 1Z','#fbffc5','#7ce942');
        c.translate(0,5);
      }
    }
    c.restore();
  }
  function pool(c,p,now,detail) {
    const left=p.until-now;
    if(left<=0)return;
    const r=p.skill.radius;
    c.save();c.globalAlpha*=clamp(left/480);c.translate(p.x,p.y+49);
    disk(c,0,0,r,14,'#134d29b0','#113c29');
    disk(c,0,-3,r-2,11,'#83ed1ca1',lime);
    for(let i=0;i<(detail?7:3);i++){
      const u=(now/800+i*.397)%1,x=sin(i*8+1)*r*.8;
      disk(c,x,-4-21*u,1+4*sin(u*Math.PI),2+4*sin(u*Math.PI),'#50b502af',lime);
    }
    c.restore();
  }
  function spit(c,q,now) {
    c.save();c.translate(q.x,q.y);c.scale(q.direction,1);
    shape(c,'M-32 -9Q-20 -2 -6 -9Q12 -15 13 0Q10 14 -5 9Q-12 4 -29 6L-17 0Z','#8eea12','#124e27',2);
    disk(c,4,-4,6,3,'#efffad');
    for(let i=0;i<3;i++)disk(c,-24-i*7,sin(now*.025+i*2)*8,3-i*.6,3-i*.6,lime,moss);
    c.restore();
  }
  function mark(c,p,now) {
    const left=p.effects.corrosion.until-now;
    if(left<=0)return;
    c.save();c.translate(p.position.x,p.position.y);c.globalAlpha*=clamp(left/360);
    for(let i=0;i<5;i++){
      const u=(now/940+i*.37)%1;
      disk(c,sin(4*i+u*3)*23,34-78*u,3,5,lime,moss);
    }
    c.translate(26,-49);shape(c,'M0 -13Q-17 7 0 10Q17 7 0 -13Z',lime,ink);
    shape(c,'M-4 3L0 -3L4 3',null,ink,2);c.restore();
  }
  function status(c,p,side,width,now) {
    const active=p.predator, ready=VenomScale.cold(p,now);
    const ratio=active?clamp((active.end-now)/p.skills.ultimate.duration):clamp((now-p.coldSince)/p.passive.delay);
    const text=active?(active.spent?'掠食者':'可突襲'):(ready?'伏擊就緒':'冷血獵手');
    c.save();c.translate(side==='player1'?16:width-188,16);
    c.fillStyle='#071f23ee';c.beginPath();c.roundRect(0,0,172,44,8);c.fill();
    c.textAlign='left';c.font='bold 14px system-ui';c.fillStyle=ready?yellow:lime;
    c.fillText(text,10,19);c.fillStyle='#ffffff';c.textAlign='right';
    c.fillText(p.hp+' / '+p.maxHp,161,19);
    c.fillStyle='#355452';c.fillRect(10,25,152,6);c.fillStyle=jade;c.fillRect(10,25,152*p.hp/p.maxHp,6);
    c.fillStyle=active?yellow:lime;c.fillRect(10,34,152*ratio,3);c.restore();
  }
  return {body,pool,spit,mark,status};
})();
