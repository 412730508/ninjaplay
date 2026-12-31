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
  function swing(c,e,t,detail) {
    const id=e.element;
    const [ink,hue]=colors[id] || colors.fanxiangyu;
    const push=1-(1-Math.min(1,t*2.5))**3, fall=Math.max(0,(t-.42)/.58);
    const beat=Math.sin(Math.PI*t);
    const reach=e.reach || 75;
    c.translate(e.x,e.y+9); c.scale(e.facing,1);
    c.globalAlpha*=1-fall*fall;
    if (detail) vfxHalo(c, Math.min(46,reach*.6)*push, 0, 42*beat, e.empowered?gold:hue);
    if (id==='shamisen') {
      const tone=e.perfect?gold:e.accent?'#ff4086':hue;
      const spread=reach*(1-(1-t)**3);
      for(const side of [-1,1]) {
        c.save(); c.scale(side*spread/100,1);
        for(let i=-1;i<=1;i++) {
          c.save(); c.translate(0,i*6); c.scale(1,beat);
          paint(c,'M0 0C30 -35 54 36 100 0',null,ink,3);
          paint(c,'M0 0C30 -35 54 36 100 0',null,i?white:tone,1.7);
          c.restore();
        }
        c.restore();
        c.save();c.translate(side*spread,-beat*16);c.rotate(-.21);
        paint(c,'M-6 0V-20L13 -24V-5H10V-17L-3 -14V0Z',tone,ink);
        ring(c,-9,1,6,4,-.4,ink,2,tone);ring(c,7,-4,6,4,-.4,ink,2,tone);
        c.restore();
      }
      if(e.perfect||e.accent) ring(c,0,0,spread,beat*42,0,tone,3);
      return;
    }
    if (id==='scorpion') {
      const length=reach*(1-(1-push)*.86-.86*fall**2);
      const lift=-48*Math.sin(5*t);
      c.translate(12,0);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(length*.47,lift,length-12,0);
      for(const [color,w] of [[ink,7],[hue,4],[white,1]]) {
        c.lineWidth=w;c.strokeStyle=color;c.stroke();
      }
      c.translate(length-12,0);c.rotate(-lift/100);
      paint(c,'M-29 -7L-18 -3L-26 -15Q-8 -12 3 0Q-12 14 -26 14L-18 4L-29 7Z',hue,ink,2);
      paint(c,'M-21 0L-14 -3L-3 0L-14 3Z',white);
      return;
    }
    // Projectile release is deliberately short. The projectile owns its flight.
    if (id==='ranger'||id==='warlock') {
      c.translate(25+push*9,3);c.scale(.65+.4*beat,.6+.45*beat);
      if(id==='ranger') {
        const accent=e.empowered?gold:hue;
        for(const s of [-1,1]){
          c.save(); c.scale(1,s);
          paint(c,'M4 1Q16 -21 -16 -35L-11 -23L-20 -25Q-1 -6 4 1Z',accent,ink,2);
          paint(c,'M3 0Q5 -13 -12 -29',null,white,2);
          c.restore();
        }
        star(c,9,0,10,accent);
      } else {
        c.rotate(t*2);
        for(let i=0;i<4;i++){
          c.rotate(Math.PI/2);
          paint(c,'M0 -10Q-23 -11 -19 -34L-13 -24L-10 -29Q-8 -18 0 -10Z',hue,ink,2);
        }
        ring(c,0,0,13,13,0,ink,5);ring(c,0,0,13,13,0,hue);
      }
      return;
    }
    c.scale(reach/75*(.27+.73*push),.72+.33*beat);
    // The moving edge is followed by a tapered afterimage, not another emitter.
    if (detail && beat>.05) {
      c.save(); c.globalAlpha*=beat*.78;
      if (id==='forgefire'||id==='adjudicator'||id==='gladiator'||id==='stephen'&&!e.smoke) {
        c.rotate(id==='adjudicator' ? -1.32+1.72*push : -.76+1.45*t);
        paint(c,'M11 -56Q56 -54 69 4L39 2Q45 -32 11 -56Z',hue+'97');
        paint(c,'M10 -56Q53 -54 69 4L62 -4Q53 -44 10 -56Z',white);
      } else if(id==='ronin'||id==='taijutsu'||id==='azure_disciple'||id==='puppeteer'){
        c.translate(12*t,0);
        paint(c,'M-14 -14L49 -9L12 -9ZM-13 12L58 9L34 13Z',white,ink,.9);
      } else if(id==='rei'||id==='suijin'||id==='kage'||id==='yanghong'){
        star(c,24+16*t,-18-13*t,7*beat,ink,t);
        star(c,66+8*t,19-10*t,5*beat,ink,-t);
      }
      c.restore();
    }
    switch(id) {
      case 'relic':
        for(let i=-1;i<2;i++){c.save();c.translate(0,i*19);c.rotate(i*.13);paint(c,'M5 0L61 -7L76 0L61 7Z',hue,ink,2);c.restore()}break;
      case 'hour':
        ring(c,55,0,20,34,t*2,ink,6);ring(c,55,0,20,34,t*2,hue,3);
        paint(c,'M13 6L52 -22L74 -8L50 24Z',hue,ink,2);break;
      case 'hive':
        paint(c,'M8 -42Q67 -47 79 8L63 -9Q48 -35 8 -42ZM7 42Q67 47 79 -8L63 9Q48 35 7 42Z',hue,ink,2);break;
      case 'mask':
        c.rotate(-.75+t*1.5);
        paint(c,'M6 -39Q99 -12 34 45Q75 -11 6 -39Z',hue,ink,2);
        paint(c,'M37 -26L67 -18L59 5L44 10Z M42 -19L49 -12L55 -14L50 -8Z',white,ink,1);
        break;
      case 'geisha':
        c.rotate(-.7+t*1.3);
        paint(c,'M4 9L45 -43Q72 -19 76 11L61 15Q53 -15 4 9Z',hue,ink,2);
        for(let i=0;i<4;i++){
          c.save();c.translate(35+11*i,-25+i*14);c.rotate(i+t*2);
          paint(c,'M0 6Q-10 -6 -3 -7L0 -4L3 -7Q9 -2 0 6Z',white,ink,1);c.restore();
        }break;
      case 'chaos':
        for(let j=0;j<3;j++){
          c.save();c.rotate((j-1)*.48-.48+.96*t);c.translate(36+27*t,0);c.rotate(t*3);
          paint(c,'M-7 -12H7V12H-7Z',['#ff5186','#65ffcd','#ffcf50'][j],ink,2);
          paint(c,'M0 -7L4 0L0 7L-4 0Z',white);c.restore();
        }break;
      case 'frost':
        c.rotate(-.6+1.13*t);
        paint(c,'M3 14L45 -18L82 -14L61 -5L69 -1L21 6Z',hue,ink,2);
        paint(c,'M12 11L46 -15L79 -14L39 -6Z',white);
        for(let i=0;i<3;i++)star(c,40+i*15,-20+i*14,8*beat,ink,t);break;
      case 'yomi':
        c.rotate(-.94+1.7*t);
        paint(c,'M-6 -24Q87 -54 78 32Q63 -15 -6 -24Z',hue,ink,2);
        paint(c,'M23 -25Q70 -26 75 20Q62 -14 23 -25Z',white);
        for(let j=0;j<4;j++)star(c,18+j*13,-14+j*j,4*beat,hue,t+j);
        break;
      case 'werewolf':
        c.rotate(.56-t*1.14);
        for(let i=0;i<3;i++){
          c.save();c.translate(5-i*7,i*11);
          paint(c,'M5 18Q36 -36 78 -29Q50 -24 5 18Z',i===1?white:hue,ink,2);c.restore();
        }
        star(c,65,-19,13*beat,white,t);break;
      case 'monk':
        for(let n=0;n<3;n++) {
          c.beginPath();c.ellipse(19+46*t-12*n,0,4+3*t,9+15*t-n*3,0,0,Math.PI*2);
          c.strokeStyle=n?hue:white;c.lineWidth=2;c.stroke();
        }
        break;
      case 'venomscale':
        c.rotate(-.75+1.38*t);
        for(let i=-1;i<=1;i++) {
          c.save();c.translate(-i*6,i*14);
          paint(c,'M8 23Q34 -19 79 -12Q47 -5 8 23Z',hue,ink,2);
          paint(c,'M18 15Q45 -9 72 -11',null,white,1.6);
          c.restore();
        }
        if(e.ambush) star(c,58,-8,21*beat,ink,t*2);
        break;
      case 'fujin':
        for(let i=0;i<3;i++){
          c.save();c.translate(6-i*3,(i-1)*19);c.rotate(.44*t-.38+i*.12);
          paint(c,'M4 4Q59 -31 75 2Q69 -10 31 5L39 -2Z',i===1?white:hue,ink);
          c.restore();
        }
        break;
      case 'katon':
        c.translate(0,-14*t);
        paint(c,'M5 19Q22 17 13 -8L31 5Q34 -8 17 -23Q42 -23 51 -8L46 -29Q88 -9 71 17Q51 35 5 19Z','#ff4016',ink,2);
        paint(c,'M22 17Q46 18 37 -7L53 4L55 -13Q87 19 45 21Z','#ffb00f');
        paint(c,'M42 17Q58 12 58 0Q75 19 42 17Z',white);
        break;
      case 'forgefire':
        c.rotate(-.76+1.45*t);
        paint(c,'M4 -5L21 -5L25 -15L72 -9L80 0L63 12L23 9L20 5L4 5Z',ink,hue,2);
        paint(c,'M25 5L42 -4L38 2L63 -4L54 3L76 -1L61 9Z',hue);
        paint(c,'M23 7L60 8L74 1',null,white,2);
        if(e.third) paint(c,'M5 20Q77 21 72 -34Q100 26 26 33L45 23Z',gold,hue,2);
        break;
      case 'suijin':
        c.rotate(.27-.73*t);
        paint(c,'M6 23C36 14 33 -30 62 -29C86 -26 79 8 57 1C69 2 67 -17 56 -9Q46 28 6 23Z',hue,ink,2);
        paint(c,'M8 23Q32 16 43 -15L40 -8Q57 -43 73 -20L64 -23L69 -16Q52 -27 43 -2Q33 20 8 23Z',white);
        if(detail) for(let i=0;i<3;i++)ring(c,34+i*13+12*t,15+i*3-20*t,4,2,-.65,ink,1,white);
        break;
      case 'raijin':
        c.translate(0,Math.sin(t*22)*4);
        line(c,'M10 -15L45 -6L30 4L79 -2L58 6L63 4L43 26',ink,hue,7);
        line(c,'M39 -5L54 -25L58 -16L72 -27',ink,hue,3);
        star(c,77,-2,13*beat,ink,t*2);break;
      case 'doton':
        for(let i=0;i<3;i++){
          c.save();c.translate(24+i*20,23-17*Math.sin(Math.max(0,t-i*.09)*Math.PI));c.rotate(i*.24-.2);
          paint(c,'M-13 17L-11 -11L1 -30L13 -14L11 13L-5 20Z','#915334',ink,2);
          paint(c,'M-10 -11L1 -28L11 -14L1 -8L-4 13L-4 -5Z',hue);
          paint(c,'M-9 -12L1 -27L7 -20',null,white,2);c.restore();
        }break;
      case 'kage':
        c.rotate(-.34+t*.5);
        paint(c,'M5 15Q41 -29 80 -7L56 -3L69 3L30 13L39 4Z',ink,hue,2);
        paint(c,'M28 6L55 -7L74 -6L51 1Z',hue);
        c.translate(58,0);c.rotate(7*t);
        for(let i=0;i<4;i++){c.rotate(Math.PI/2);paint(c,'M-6 0L-2 -18L5 -4L6 0Z',ink,'#ddbcff');}
        ring(c,0,0,3,3,0,hue);break;
      case 'rei':
        c.translate(0,-beat*11);
        paint(c,'M4 17C39 40 28 -29 61 -21C88 -15 76 15 55 10Q36 34 4 17Z','#b3fff5',ink,2);
        paint(c,'M43 3Q54 12 65 5Q58 18 43 3Z',hue);
        ring(c,59,-7,2,4,-.3,ink,1,ink);ring(c,69,-8,2,4,.1,ink,1,ink);
        ring(c,60,-27,12,3,-.13,ink,3);ring(c,60,-27,12,3,-.13,gold,1.6);break;
      case 'dokusei':
        c.rotate(-.12+.29*t);
        paint(c,'M6 11Q42 28 34 -9Q53 -39 77 -14L66 -2L44 0Q40 33 6 11Z',hue,ink,2);
        paint(c,'M49 -4L53 13L58 -4M64 -6L70 9L73 -10',white,ink);
        paint(c,'M48 -18L64 -14L56 -11Z',ink);
        if(detail)ring(c,68,10+16*t,3,5,0,ink,1,hue);break;
      case 'taijutsu':
        paint(c,'M4 -19L52 -10V10L4 21L23 8L9 5L31 0Z',hue,ink);
        ring(c,49,0,7+7*t,22+14*t,0,ink,5);ring(c,49,0,7+7*t,22+14*t,0,white,2);
        paint(c,'M41 -10L53 -18L73 -14L77 -3L72 13L50 14L40 8Z','#ffbe67',ink,2);
        paint(c,'M50 -14L47 10M57 -14L54 10M65 -14L62 10',null,white,3);break;
      case 'ronin':
        c.rotate(-.35+t*.48);
        paint(c,'M-4 2L51 -7L92 0L46 5Z',ink,hue,2);
        paint(c,'M-11 3L94 0L42 -2Z',white);
        star(c,60,0,21*beat,hue,.28);break;
      case 'beastmaster':
        c.rotate(-.6+t);
        for(let i=-1;i<=1;i++){
          c.save(); c.translate(i*6,i*15);
          paint(c,'M8 12Q22 -17 74 -9Q35 -1 8 12Z',hue,ink,2);
          paint(c,'M15 6Q35 -10 69 -9',null,white,2);c.restore();
        }break;
      case 'adjudicator':
        c.translate(17,8); c.rotate(-1.32+1.72*push+.2*fall);
        paint(c,'M-9 -4H33V4H-9ZM27 -19H54V19H27Z',ink,hue,2);
        paint(c,'M22 -24H59V-16H22ZM22 16H59V24H22ZM31 0L40 -10L50 0L40 10Z',hue,ink,2);
        star(c,40,0,6,white);break;
      case 'exileblade':
        c.rotate(.64-1.21*t);
        paint(c,'M10 30Q52 26 64 4L41 8L73 -12L56 -14L71 -38Q95 26 10 30Z',hue,ink,2);
        paint(c,'M21 29Q79 21 72 -32Q90 23 21 29Z',white);
        paint(c,'M48 -22L54 -30L62 -23L54 -15Z',white,ink);break;
      case 'puppeteer':
        for(let i=-1;i<=1;i++){
          c.save();c.translate(0,i*(13+6*beat));c.rotate(i*.19);
          paint(c,'M8 0Q29 7 54 0',null,ink,3);paint(c,'M8 0Q29 7 54 0',null,white,1.4);
          paint(c,'M41 0L53 -6L74 0L53 6Z',hue,ink,2);
          paint(c,'M50 0H71L54 4Z',white);c.restore();
        }break;
      case 'azure_disciple':
        for(let i=-1;i<=1;i+=2) {
          c.save();c.scale(1,i);c.translate(0,-6*beat);
          line(c,'M7 -3L23 -12L39 -12L47 -4L68 -4',ink,hue,3);
          ring(c,23,-12,3,3,0,ink,1,white);c.restore();
        }
        c.translate(61,0);c.rotate(4*t);
        paint(c,'M-16 0L-8 -14H8L16 0L8 14H-8Z',ink,hue,2);
        paint(c,'M4 -11L-8 1H-1L-5 11L9 -2H2Z',white);break;
      case 'stephen':
        if(e.smoke){
          c.translate(0,-t*23);
          line(c,'M8 -3C38 31 59 -29 34 -14C14 4 57 20 75 -7', '#39465b','#bbc8d3',7);
          ring(c,67,-9,7+8*t,12+12*t,.35,'#455169',5);
          ring(c,67,-9,7+8*t,12+12*t,.35,white,2);break;
        }
        c.rotate(-.94+1.51*t);
        paint(c,'M7 -4H36V4H7Z',ink,hue,2);
        paint(c,'M33 -10H73L69 17Q46 24 33 16Z','#c2d8de',ink,2);
        paint(c,'M34 12Q50 18 70 11L68 17Q49 22 34 16Z',white);ring(c,65,-4,2,2,0,ink);break;
      case 'yanghong':
        paint(c,'M3 9Q31 26 46 -7L37 -14L61 -11Q41 40 3 9Z','#8b5029',ink);
        c.translate(55,-beat*9);c.rotate(t*4);
        ring(c,0,0,18,18,0,ink,2,hue); ring(c,0,0,14,14,0,'#c16a1c',3);
        paint(c,'M0 -10L8 0L0 10L-8 0Z',white,ink);star(c,12,-12,9,ink);break;
      case 'gladiator':
        c.rotate(-.68+1.11*t);
        for(let i=0;i<4;i++){
          ring(c,12+i*12,0,9,i%2?3:6,0,ink,6);ring(c,12+i*12,0,9,i%2?3:6,0,gold,2);
        }
        c.translate(63,0);c.rotate(t*5);
        for(let i=0;i<6;i++){c.rotate(Math.PI/3);paint(c,'M-6 -9L0 -23L6 -9Z',hue,ink,2);}
        ring(c,0,0,13,13,0,gold,2,ink);star(c,0,0,10,hue);break;
      case 'fanxiangyu':
        c.translate(47,-8*beat); c.rotate(-.21);
        paint(c,'M-26 -19H24L31 -11V11L24 18H-14L-30 27L-25 15L-31 10V-12Z',white,ink,3);
        paint(c,'M-19 -10H-11L-13 3H-17ZM-17 6H-13V10H-17ZM-6 -10H2L0 3H-4ZM-4 6H0V10H-4Z',ink);
        paint(c,'M7 -2L14 -2L10 -13L25 1L17 1L20 12Z',hue,ink);break;
    }
  }

  function flight(c,p,now) {
    c.save();c.translate(p.x,p.y);c.scale(p.direction,1);c.lineJoin='round';
    const arrow=p.type==='rangerArrow', [ink,hue]=colors[arrow?'ranger':'warlock'];
    const tone=p.empowered?gold:hue;
    const age=Math.max(0,now-p.startTime);
    c.save();c.scale(Math.min(1,age/125),.72+.28*Math.sin(age*.03));
    paint(c,'M-75 0Q-29 -9 -5 -3V3Q-35 7 -75 0Z',tone+'ad');
    paint(c,'M-60 0H-3',null,white,1.5);c.restore();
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

  function impact(c,e,t,detail) {
    const [ink,hue]=colors[e.element] || colors.fanxiangyu;
    c.translate(e.targetX,e.targetY+7);c.scale(e.facing,1);
    c.globalAlpha*=1-t*t;
    const size=e.power*(.6+.4*Math.sin(t*Math.PI));
    c.scale(size,size);
    if (detail) vfxHalo(c,0,0,37*(1-t),hue);
    if (['ronin','exileblade','kage','beastmaster','forgefire'].includes(e.element)) {
      c.save();c.rotate(-.84);c.scale(1-t*.6,1-t);
      paint(c,'M-49 0L-4 -4L50 0L6 4Z',white,ink,2);
      c.restore();
    } else if (['doton','adjudicator','gladiator','taijutsu'].includes(e.element)) {
      ring(c,0,0,9+24*t,11+27*t,0,ink,4*(1-t));
      ring(c,0,0,9+24*t,11+27*t,0,gold,2*(1-t));
    }
    star(c,0,0,23*(1-t),ink,.35);
    const n=detail?6:3;
    for(let i=0;i<n;i++){
      c.rotate(Math.PI*2/n);c.save();c.translate(10+27*t,0);c.scale(1-t,.9);
      paint(c,'M0 0L9 -3L22 0L8 3Z',i%2?hue:white,ink,1.3);c.restore();
    }
  }
  return {swing,impact,flight};
})();
