// Short-lived attack poses. Coordinates are local to the attacking hand.
// Only static outlines are cached. All motion comes from the existing combat clock.
const BasicAttacks = (() => {
  const colors = {
    relic:["#231433","#ffbd50"],
    hour:["#152d43","#ffca60"],
    hive:["#211739","#c7ff63"],
    mask:['#442872','#73ffdb'],
    geisha:['#9f194c','#ffafc8'],
    chaos:['#532171','#ff5b97'],
    frost:['#4465e1','#bfffff'],
    yomi:['#600e38','#ff7041'],
    werewolf:['#46336d','#8dfcff'],
    monk:['#933915','#ffcd47'],
    venomscale:['#073c2d','#a1ff35'],
    fujin:['#08576a','#28dabe'], katon:['#9e1e13','#ff7812'], forgefire:['#52192e','#ff4d0a'],
    suijin:['#144196','#3abfff'], raijin:['#63319c','#ffd631'], doton:['#562f27','#e8a459'],
    kage:['#160f31','#9f60ff'], rei:['#35349e','#5affee'], dokusei:['#412362','#9ced3c'],
    taijutsu:['#952019','#ff9e27'], ranger:['#054f42','#45eb98'], warlock:['#510a32','#ff2353'],
    ronin:['#361834','#fa4960'], beastmaster:['#19472a','#ace845'], scorpion:['#481632','#ffae14'],
    adjudicator:['#412670','#ffcd52'], exileblade:['#123d54','#35fbd0'], puppeteer:['#492224','#ff7953'],
    azure_disciple:['#182d89','#4de8ff'], shamisen:['#502580','#fc79df'], stephen:['#6c2922','#ffad47'],
    yanghong:['#612612','#ffd358'], gladiator:['#471d2a','#e6323d'], fanxiangyu:['#213361','#52bcff']
  };
  const paths = new Map();
  const white = '#fffee2', gold = '#ffcf49';
  function paint(c, d, fill, edge, w = 1.5) {
    let path = paths.get(d);
    if (!path) { path = new Path2D(d); paths.set(d, path); }
    if (fill) {c.fillStyle = fill; c.fill(path);}
    if (edge) {c.strokeStyle = edge; c.lineWidth = w; c.stroke(path);}
  }
  function ring(c,x,y,a,b,angle,color,w=2,fill) {
    c.beginPath(); c.ellipse(x,y,a,b,angle,0,Math.PI*2);
    if (fill) {c.fillStyle=fill; c.fill();}
    c.strokeStyle=color; c.lineWidth=w; c.stroke();
  }
  function star(c,x,y,r,ink,angle=0) {
    c.save(); c.translate(x,y); c.rotate(angle); c.scale(r/10,r/10);
    paint(c,'M0 -13L2 -2L10 0L2 2L0 13L-2 2L-10 0L-2 -2Z',white,ink,1.6);
    c.restore();
  }
  function line(c,d,ink,hue,w=5) {
    paint(c,d,null,ink,w+2);
    paint(c,d,null,hue,w);
    paint(c,d,null,white,1.2);
  }
  // Hand targets are in torso coordinates, measured from the hip.
  // Each pair of targets drives both the elbow and the held item's transform.
  // Peak time, guard height, punch height, lift through the target and body turn.
  const boxing={
    fujin:[.23,-35,-36,9,.25],katon:[.3,-29,-27,2,.32],
    suijin:[.32,-31,-24,20,.16],raijin:[.21,-39,-36,2,.23],
    doton:[.39,-25,-39,-18,.31],kage:[.24,-30,-24,5,.28],
    rei:[.3,-34,-29,10,.14],dokusei:[.26,-31,-25,3,.23],
    taijutsu:[.31,-41,-37,9,.34],beastmaster:[.32,-25,-40,-16,.31],
    exileblade:[.24,-32,-30,6,.24],azure_disciple:[.22,-39,-34,1,.22],
    hive:[.26,-26,-28,13,.19],mask:[.28,-34,-31,6,.18],
    frost:[.3,-30,-32,0,.2],fanxiangyu:[.31,-26,-34,-7,.23]
  };
  const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  function rig(id,action,now,sway){
    const t=action ? Math.max(0,(now-action.start)/action.duration) : 1;
    const alt=action?.step===1, finisher=action?.step===2;
    const heavy=id==='forgefire'||id==='adjudicator'||id==='hour'||id==='doton';
    const style=boxing[id];
    const peak=style?.[0]??(heavy ? .38 : .28);
    const load=smooth(t/.12)*(1-smooth((t-.12)/(peak-.12)));
    const drive=smooth((t-.1)/(peak-.1))*(1-smooth((t-peak-.06)/(.94-peak)));
    const follow=smooth((t-peak)/.19)*(1-smooth((t-peak-.19)/(.81-peak)));
    const loose=1-drive;
    const fists=!!style;
    const dual=fists||id==='gladiator'||id==='werewolf';
    const lead=dual&&alt?-1:1;
    let lean=(heavy ? .29:.21)*drive-.1*load+.04*follow;
    const front={x:24,y:-29+2*sway,angle:0},back={x:0,y:-31+sway,angle:0};
    const hand=lead===1?front:back, guard=lead===1?back:front;
    const motion={front,back,lead,lean,fists,drive,load,follow,t,action};
    if(dual||id==='hour'){
      // Jabs, a cross from the back shoulder and a rising third hit.
      const high=finisher||(style?.[3]??0)>10;
      const claw=id==='werewolf';
      const reach=claw?39:heavy?47:50;
      const lift=claw?22:finisher?17:(style?.[3]??6);
      const ready=fists||id==='hour';
      front.y=(style?.[1]??(ready?-35:-24))+sway;
      back.x=ready?7:0;back.y=ready?-37-sway:-28-sway;
      if(id==='taijutsu'||id==='kage')back.y-=5;
      if(id==='beastmaster'||id==='doton')front.y+=6;
      guard.x-=drive*4;guard.y+=drive*5;
      hand.x+=drive*(reach-hand.x)-load*10;
      hand.y+=load*(high?20:-6)+drive*((style?.[2]??-32)-hand.y+lift*.25-7)-follow*lift;
      hand.angle=(high?-.4:.14)*drive+(claw ? .65*follow:0);
      motion.lean=(style?.[4]??(heavy ? .34 : .24))*drive-.11*load+.06*follow;
      return motion;
    }
    switch(id){
      case 'ronin':case 'forgefire':case 'adjudicator':{
        const blade=id!=='adjudicator';
        const up=alt&&blade&&!action?.third;
        front.x=23-load*12+drive*(blade?6:16);
        front.y=-21+sway+(up?14:-30)*load-drive*8+(up?-14:15)*follow;
        front.angle=.37+load*(up?1.98:-.92)+drive*(1.18-motion.lean)+follow*(up?-1.1:.85);
        if(blade){
          back.x=front.x-12*Math.sin(front.angle);
          back.y=front.y+12*Math.cos(front.angle);
        }
        break;
      }
      case 'ranger':{
        // A nocked arrow rests at the cheek. The existing shot spawns at (+30,-20).
        const release=action ? 1-smooth((t-.24)/.72) : 0;
        motion.lean=-.04*release;
        front.x=31+release*3;front.y=-21+sway*loose;
        back.x=1-8*release;back.y=front.y-8*release;
        motion.draw=1-release;
        break;
      }
      case 'warlock':
        motion.release=action ? 1-smooth((t-.15)/.78) : 0;
        motion.lean=motion.release*.13;
        front.x=21+12*motion.release;front.y=-7-6*motion.release+sway;
        break;
      case 'shamisen':
        motion.lean=.05*drive;
        front.x=14+sway;front.y=-19;
        back.x=8+11*drive-6*load;back.y=-17+10*follow;
        break;
      case 'puppeteer':
        front.y=-37-11*load+12*drive;front.x=21+15*drive;
        back.x=-19-5*drive;back.y=-25+9*load-11*drive;
        front.angle=.12-drive*.32-load*.37;back.angle=-front.angle;
        break;
      case 'scorpion':case 'yomi':
        front.y=-19-31*load-11*drive+10*follow;
        front.x=21-19*load+14*drive;front.angle=drive*.55-load*.84;break;
      case 'relic':case 'geisha':case 'chaos':
        front.x=24-10*load+17*drive;
        front.y=-26+(alt?1:-1)*(16*load-15*follow)-3*drive;
        front.angle=.1+(alt?1:-1)*.52*load+drive*(id==='geisha' ? .42:1.28)+(alt?-.68:.55)*follow;
        break;
      case 'stephen':case 'yanghong':
        front.x=21-8*load+21*drive;front.y=-14-12*drive+8*follow;
        front.angle=load*-.5+drive*(id==='stephen' ? .98:.52);break;
    }
    return motion;
  }

  // Two connected segments; extending a far shoulder represents the torso turning.
  function joint(k,hand){
    const shoulder=k<0 ? -12+Math.max(0,hand.x-14)*.46 : 12;
    const dx=hand.x-shoulder,dy=hand.y+36;
    const dist=Math.max(.001,Math.hypot(dx,dy));
    const length=Math.max(19,dist*.501);
    const bend=Math.acos(Math.min(1,dist/(2*length)));
    const axis=Math.atan2(-dx,dy);
    return {shoulder,upper:axis+bend,fore:-2*bend,length};
  }
  function tether(c,id,k,m,now,mid,light){
    const punch=k===m.lead?m.drive:0;
    const len=id==='scorpion'?(m.action?.reach||240)-42:id==='gladiator'?28:29;
    const end=12+(len-12)*punch;
    const sag=1-punch;
    const ink='#1a1327';
    const point=u=>[end*u+Math.sin(u*5+now*.005)*sag*6*u,
      34*sag*u+Math.sin(u*5.7-4*m.t)*Math.sin(u*Math.PI)*(id==='scorpion'?21:6)*(1-.65*punch)];
    if(id==='scorpion'){
      c.rotate(-m.front.angle-m.lean);
      c.beginPath();c.moveTo(0,0);
      for(let i=1;i<=24;i++)c.lineTo(...point(i/24));
      for(const [color,w] of [[ink,6],[mid,3],[light,1]]){
        c.strokeStyle=color;c.lineWidth=w;c.stroke();
      }
      c.rotate(.32);line(c,'M0 7V-10',ink,light,4);return;
    }
    c.rotate(-(k===1?m.front:m.back).angle-m.lean);
    let prev=point(0);prev[0]=0;
    for(let i=1;i<=6;i++){
      const next=point(i/6);
      const [dx,dy]=[next[0]-prev[0],next[1]-prev[1]];
      c.save();c.translate(prev[0],prev[1]);c.rotate(Math.atan2(dy,dx));
      const r=Math.hypot(dx,dy)/2;
      ring(c,r,0,r+1,i%2?2.4:1.2,0,ink,4);
      ring(c,r,0,r+1,i%2?2.4:1.2,0,light,1.6);
      c.restore();prev=next;
    }
    if(id==='yomi'){
      c.translate(...prev);c.rotate(sag*1.24);
      paint(c,'M-3 -3L8 -5Q25 -3 15 10L7 13L10 4L13 6Q16 -2 4 2L-3 3Z','#ffe2a0',ink,2);
      paint(c,'M-3 -4L6 -4L4 3L-3 3Z',mid,ink);
    }
  }

  function lute(c,m){
    const ink='#341d32',tone=m.action?.perfect?'#ffdd7b':'#ff98d9';
    if(m.action&&m.t>.14){
      const r=(m.action.reach||200)*smooth((m.t-.14)/.74);
      c.save();c.globalAlpha*=.8*(1-m.t);
      for(let i=0;i<(m.action.accent?3:2);i++){
        const size=r-i*15;if(size>0)ring(c,0,0,size,size*.42,0,i?tone:'#ffeec2',2);
      }
      c.restore();
    }
    c.rotate(.47);
    line(c,'M0 -12V-48',ink,'#c17742',6);
    paint(c,'M-4 -27Q-5 -16 -13 -6Q-23 17 0 20Q23 17 13 -6Q5 -16 4 -27Z','#a94334',ink,2);
    paint(c,'M-3 -23Q-4 -12 -11 -4Q-17 15 0 17Q17 15 11 -4Q4 -12 3 -23Z','#f0b868',ink);
    for(let i=0;i<4;i++){
      c.save();c.translate(0,-47+i*4);line(c,'M-6 0H6',ink,gold,1);c.restore();
    }
    for(const x of [-4,-1.5,1.5,4]){
      c.beginPath();c.moveTo(x*.48,-43);c.quadraticCurveTo(x+Math.sin(m.t*60)*m.drive*3,0,x,11);
      c.strokeStyle='#fff6cc';c.lineWidth=1;c.stroke();
    }
    paint(c,'M-7 10H7V13H-7Z',ink);
  }


  function flight(c,p,now) {
    c.save();c.translate(p.x,p.y);c.scale(p.direction,1);c.lineJoin='round';
    const arrow=p.type==='rangerArrow', [ink,hue]=colors[arrow?'ranger':'warlock'];
    const tone=p.empowered?gold:hue;
    const age=Math.max(0,now-p.startTime);
    c.save();c.scale(Math.min(1,age/125),.72+.28*Math.sin(age*.03));
    paint(c,'M-32 0Q-18 -5 -5 -3V3Q-18 5 -32 0Z',tone+'ad');
    paint(c,'M-27 0H-3',null,white,1.5);c.restore();
    if(arrow) {
      paint(c,'M-31 0L-39 -8L-24 -7L-16 0L-24 7L-39 8Z',tone,ink);
      line(c,'M-28 0H4',ink,tone,3);
      paint(c,'M-7 -10L17 0L-7 10L-2 0Z',tone,ink,2);
      paint(c,'M-4 -6L14 0H1Z',white);
      if(p.empowered) star(c,2,0,13,ink,age*.009);
    } else {
      paint(c,'M-41 -11Q-20 0 -12 -7Q1 -17 14 0Q1 17 -12 7Q-20 0 -41 11L-23 0Z',tone,ink,2);
      paint(c,'M-22 0Q-6 -10 7 0Q-6 10 -22 0Z',ink);
      star(c,0,0,6,tone,age*.009);
    }
    c.restore();
  }

  function impact(c,e,t) {
    const [ink,hue]=colors[e.element]||colors.fanxiangyu;
    c.translate(e.targetX-e.facing*8,e.targetY+4);
    c.globalAlpha*=1-t;
    star(c,0,0,10*e.power*(1-t*.7),ink,.42);
    for(let i=0;i<3;i++){
      c.rotate(2.094);c.save();c.translate(7+t*9,0);
      paint(c,'M0 0L5 -2L9 0L5 2Z',hue,ink,1);c.restore();
    }
  }
  return {rig,joint,tether,lute,impact,flight};
})();
