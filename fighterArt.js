// Draw the costume on the animated skeleton. Local coordinates face right.
// Paths contain only fixed silhouettes. Poses and cloth movement use transforms.
const FighterArt = (() => {
  const palettes={
    relic:["#231433","#944264","#ffbd50","#81f1ed"],
    hour:["#152d43","#30618a","#ffca60","#fff1bd"],
    hive:["#211739","#8544b3","#c7ff63","#ffabed"],
    mask:['#211933','#544483','#56edc7','#fff3d3'],
    geisha:['#471332','#b32654','#ffbe72','#ffefdb'],
    chaos:['#28163e','#9e2877','#6fffdb','#fff0c9'],
    frost:['#222752','#526bce','#92ffff','#efffff'],
    yomi:['#290e2d','#961937','#ff9044','#ffe4b6'],
    werewolf:['#202443','#5564a0','#82faff','#d5ebff'],
    fujin:['#17455d','#1bada9','#97ffec','#e1f5fb'],
    katon:['#4d1b2d','#dc3031','#ffaf35','#32202e'],
    forgefire:['#472131','#993733','#ffbe45','#e35c23'],
    suijin:['#193877','#297dde','#80f7ff','#d1f5ff'],
    raijin:['#32304a','#e29218','#fff251','#ffdf56'],
    doton:['#493445','#a46946','#ffb750','#8e6754'],
    kage:['#261e48','#6334ae','#db82ff','#9780de'],
    rei:['#37315d','#936bd9','#84fff2','#f6eeff'],
    dokusei:['#123c40','#238859','#c1fd4b','#3b7163'],
    taijutsu:['#422134','#c4333f','#ffc25b','#302133'],
    ranger:['#143d38','#299356','#ffe081','#f6cd74'],
    warlock:['#42152f','#a2143c','#ff6375','#eee2ee'],
    ronin:['#213349','#476383','#fc9553','#253852'],
    beastmaster:['#413236','#90613b','#70eed4','#eed6a6'],
    scorpion:['#381834','#ac2833','#ff8550','#d13837'],
    adjudicator:['#29213b','#8e4a44','#ffcf54','#faf0ce'],
    exileblade:['#132338','#157883','#45ffe0','#cedee7'],
    puppeteer:['#322053','#793989','#ffd16c','#ebe2ff'],
    azure_disciple:['#122f61','#235ddd','#5cffff','#75caff'],
    shamisen:['#501f45','#b5446a','#ffd391','#271b39'],
    stephen:['#432331','#a42b2a','#ffcb60','#fff1d8'],
    yanghong:['#472839','#995435','#ffce88','#f5debe'],
    gladiator:['#402337','#b33838','#ffd774','#d2a261'],
    fanxiangyu:['#152444','#375b91','#72e7ff','#e6f3ff']
  };
  const paths=new Map(),ink='#100f21',silver='#fff9e7',rad=Math.PI/180;
  function paint(c,d,fill,edge=ink,width=1.8){
    let o=paths.get(d);
    if(!o){o=new Path2D(d);paths.set(d,o)}
    if(fill){c.fillStyle=fill;c.fill(o)}
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(o)}
  }
  function disc(c,x,y,r,fill,edge=ink,w=1.5){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();
    if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke()}
  }
  function draw(c,x,y,f,id,face,scale,form,animator) {
    const [dark,mid,light,hair]=palettes[id],now=Date.now();
    const sway=Math.sin(now*.004+x*.008),flutter=Math.sin(now*.007);
    const heavy=['hour','gladiator','doton','forgefire','beastmaster','werewolf'].includes(id);
    const robe=['relic','mask','geisha','chaos','frost','yomi','adjudicator','shamisen','rei','puppeteer','suijin','warlock'].includes(id);
    const civilian=['stephen','yanghong','fanxiangyu'].includes(id);
    const fist=['taijutsu','raijin','azure_disciple','beastmaster','werewolf'].includes(id);
    const idle=animator.animations.idle.includes(f);
    const stride=animator.animations.walk.indexOf(f);
    const phase=stride*2*Math.PI/animator.animations.walk.length;
    const wolf=id==='werewolf';
    const leap=wolf&&form?.wolfLeap,pack=wolf&&form?.wolfPack;
    const howl=pack&&now-pack.start<450;
    const lean=leap?.dir ? .97 : howl ? -.34 : (wolf ? .23 : 0)+(f.body?.rotation||0)*rad*.72;
    const P=(...args)=>paint(c,...args),D=(...args)=>disc(c,...args);
    const L=(d,h,w=1.6)=>P(d,null,h,w);
    const tilt=(a,b,r=0)=>{c.save();c.translate(a,b);c.rotate(r)};
    const end=()=>c.restore();
    function gem(x,y,r,h=light) {
      tilt(x,y);c.scale(r/5,r/5);
      P('M0 -6L5 0 0 6 -5 0Z',h);
      P('M0 -4L0 1 -3 0Z',silver,null);end();
    }
    function cloth(){
      tilt(-8,-39,.07*sway);
      if(wolf){
        tilt(3,38,.13*sway);
        P('M4 -3Q-43 8 -58 -25L-57 -16L-70 -28Q-67 -5 -52 3L-60 2Q-38 25 -4 10Z',mid);
        P('M-47 -10L-58 -25L-57 -16L-70 -28Q-67 -5 -52 3L-60 2L-42 12L-46 4L-34 6Z',hair);
        end();
      }
      if(id==='relic'){
        for(const side of [-1,1])for(const up of [-1,1]){
          tilt(6,10+up*8,up*.11*sway);
          c.scale(side,up);
          L('M0 0L26 4L39 24',ink,12);L('M0 0L26 4L39 24',mid,8);
          D(26,4,5,light);D(39,24,7,dark);gem(39,24,5,hair);
          L('M32 20L40 15',light,3);end();
        }
      }
      if(id==='hive'){
        for(const k of [-1,1]){
          tilt(6,9,k*.22+.13*Math.sin(now/87));c.scale(k,1);
          P('M0 0Q18 -48 50 -39Q48 -9 0 0Z','#dd92ffad');
          L('M0 0L45 -36M22 -17L41 -15M30 -24L32 -36',hair,1.6);
          P('M0 2L34 0L43 19L32 39L36 19L27 8Z',mid);
          L('M38 15L32 39',light,2);end();
        }
      }
      if(id==='hour'){
        D(4,-22,27,dark);D(4,-22,24,mid,light);
        for(let i=0;i<12;i++){tilt(4,-22,i*Math.PI/6+now/4000);L('M0 -19V-25',light,2.5);end()}
      }
      if(id==='geisha'){
        tilt(-8,15,.1*sway);
        P('M-4 -8L-21 -17L-22 -2L-15 3L-23 14L-9 17L-4 9L1 18L6 2Z',mid);
        P('M-2 3L-18 43L-8 39L-2 48L4 5Z',dark);
        L('M-12 34L-4 15L-4 35',light,1.6);
        Geisha.flower(c,-12,-3,7);end();
      }
      if(id==='chaos'){
        tilt(-9,-3,sway*.18);
        P('M2 -10L-27 -17L-14 -4L-36 4L-17 9L-25 21L-6 14Z',mid);
        L('M-16 -9L-9 -3L-22 4',light);
        for(let i=0;i<3;i++){
          tilt(-20-4*i,16+i*12,-.3*i+.23*flutter);
          gem(0,0,5,['#ff5086',light,'#ffda55'][i]);end();
        }
        end();
      }
      if(id==='frost'){
        tilt(-10,-1,sway*.12);
        P('M4 -15Q-20 -28 -25 -6L-36 -15L-29 1L-42 3L-20 14L-10 4L0 19Z',hair);
        L('M-26 -3L-13 -11L-6 -6',light,3);
        for(let i=0;i<3;i++){
          tilt(-8,14+i*6,.32+i*.23);
          P('M-4 -9L5 -6L3 17L-2 29L-6 9Z',mid);
          P('M-3 -6L2 11L-2 25Z',light,null);end();
        }
        end();
      }
      if(id==='yomi'){
        tilt(-12,-16,sway*.12);
        P('M0 -6Q-30 -14 -28 19L-38 9Q-41 31 -25 39L-28 31L-15 47Q-4 30 -15 14L-5 8Z',dark);
        L('M-25 30Q-9 15 -21 11Q-27 7 -14 -1',mid,4);
        for(let j=0;j<6;j++)D(-9-j*3,13+j*6,3,ink,light,1.5);
        end();
      }
      if(id==='exileblade'){
        P('M-2 -7L-20 -9L-27 -19L-28 4L-43 33L-24 21L-33 45L-10 25L2 7Z',dark);
        L('M-24 -9L-22 4L-36 25M-13 12L-26 36',light,2);
      }
      if(id==='azure_disciple'){
        for(let i=0;i<3;i++) {
          tilt(-15,-4+i*14,.2*sway);
          D(-7,0,7,dark,light,2);D(-7,0,3,mid,null);end();
        }
      }
      if(['fujin','katon','raijin','kage','taijutsu'].includes(id)){
        tilt(0,0,.1*flutter);
        P('M0 -6Q-24 -13 -37 -1L-56 -5Q-40 8 -26 3L-40 14Q-18 10 1 4Z',mid);
        L('M-4 -4Q-26 -8 -36 0',light,2);end();
        tilt(0,0,-.18*sway);
        P('M0 -1Q-22 8 -25 20L-42 21Q-17 29 -10 13L1 7Z',dark);
        L('M-25 21L-11 10',mid,3);end();
      }
      if(robe||['ranger','gladiator','ronin','beastmaster'].includes(id)){
        P('M4 -2Q-15 0 -20 33L-37 56L-23 52L-26 60L-6 55L10 50L12 9Z',dark);
        P('M0 1L-15 35L-30 53L-13 46L-7 29L-8 44L8 29Z',mid,null);
        L('M-2 0Q-15 8 -17 33L-29 50',light);
      }
      if(id==='ranger'){
        for(let i=0;i<3;i++){tilt(-14-i*5,6-i*4,-.7+i*.18);L('M0 23V-17',hair,2);P('M0 -10L-4 -14V-23L0 -19L4 -23V-14Z',light);end()}
        P('M-23 -1L-11 3L4 33L-7 39Z','#794127');
      }
      if(id==='dokusei'){
        for(let k=0;k<2;k++){tilt(-12-9*k,9+7*k,-.4);P('M-4 -14H4V-9L7 -6V12Q0 18 -7 12V-6L-4 -9Z',dark);P('M-5 -3L5 -6V11L0 14 -5 11Z',light,null);L('M-3 1V8',silver);end()}
      }
      if(id==='scorpion'){
        for(let k=0;k<8;k++){
          const t=k*.38;
          tilt(-10-28*Math.sin(t),17+31*Math.cos(t)+sway*k*.7,-t);
          P('M-6 -8L5 -6L7 2L0 8L-7 3Z',k%2?mid:dark);
          L('M-4 1L0 5L5 1',light);end();
        }
        tilt(-23,-13+sway*5);P('M-7 1Q3 -13 12 7L4 4L-3 10Z',light);end();
      }
      end();
    }
    function leg(k,pose={}){
      let a=(pose.upperRotation||0)*rad*.84-k*.31-.1;
      let b=(pose.lowerRotation||0)*rad*.8+.18;
      if(leap){a=k<0?1.28:.45;b=.55}
      else if(stride>=0) {
        // Keep the supporting foot on the floor and fold the passing knee.
        const dx=17*k*Math.sin(phase);
        const dy=43-12*Math.max(0,k*Math.cos(phase));
        b=Math.acos((dx*dx+dy*dy-25*25-22*22)/(2*25*22));
        a=-Math.atan2(dx,dy)-Math.atan2(22*Math.sin(b),25+22*Math.cos(b));
      }
      tilt(k*6,0,a);
      P('M-6 -3L6 -3L7 10L4 24L-4 24L-7 13Z',dark);
      L('M-4 3L-4 13L-2 19',mid,2.4);
      tilt(0,25,b);
      L('M0 -3V24',ink,9);L('M0 1V20',dark,6);
      P('M-5 2L5 0L4 16L-4 18Z',heavy?mid:dark);
      L('M-4 6L4 4M-3 10L4 8',heavy?hair:mid,2.4);
      if(heavy||fist)gem(0,1,4);
      else L('M-4 1L4 -1',light,2);
      tilt(0,22,-a-b);
      P('M-5 -4L3 -5L6 -1L12 1V5H-5Z',dark);
      L('M-4 4H11',mid,2);end();end();end();
    }
    function torso(){
      tilt(0,0);c.scale(heavy?1.24:1,1);
      P('M-6 -50H7L8 -43L15 -38L11 -18L10 -4L16 9L-15 9L-11 -7L-15 -37L-7 -43Z',dark);
      P('M-11 -38L8 -42L12 -34L8 -11L-3 -9L-5 -24Z',civilian?hair:mid,null);
      if(robe||id==='ronin'||id==='ranger'){
        P('M-11 -9L10 -9L21 22L6 17L2 9L-3 23L-19 18Z',mid);
        P('M-9 -7L1 4L-8 20L-16 16Z',dark,null);
        L('M-17 15L-5 20L0 9M8 15L17 19',light,2);
        P('M-10 -44L10 -22L8 -15L-14 -37Z',hair);
        P('M11 -43L-9 -17L-8 -8L15 -35Z',dark);
        L('M11 -38L-7 -14',light,2);
        if(id==='shamisen')for(let i=0;i<3;i++)D(8+i*2,6+4*i,1.7,hair,null);
      }else if(heavy){
        for(let i=0;i<3;i++){
          tilt(0,-19-i*8);
          P('M-12 -6L0 -2L12 -6L11 1L1 7L-11 2Z',i===1?dark:mid);
          L('M-10 -4L0 0L10 -4',i===1?hair:light);end();
        }
        P('M-13 -3H13L16 12L8 15L5 4L2 16L-5 14L-5 4L-9 14L-16 10Z',dark);
        L('M-11 1L-12 8M0 2V12M10 0L12 9',mid,3);
        gem(1,-31,6);
      }else if(civilian){
        if(id==='fanxiangyu'){
          P('M-14 -39L-7 -43L3 -13L11 -42L15 -35L11 6L-12 8Z',mid);
          P('M-8 -40L2 -35L6 -20L2 -15L-2 -31Z',light);
          L('M-10 -38L-4 -31L-7 -28L1 -15M12 -36L8 -29L10 -26L4 -16',hair,2);
          D(3,-7,1.8,light);
        }else{
          P('M-9 -36L9 -36L10 -10L15 13L-15 13L-10 -11Z',id==='stephen'?hair:mid);
          L('M-9 -35L-5 -43M9 -35L6 -43',light,3);
          P('M-7 -2H8V7L1 10L-7 6Z',dark);
          L('M-6 0H7',light);
          if(id==='stephen')P('M-13 -45L0 -41L12 -45L6 -34L-2 -30Z',mid);
          else {D(0,-25,6,hair);L('M2 -30Q-5 -28 1 -23L-2 -20',dark,2)}
        }
      }else{
        P('M-13 -38L-6 -42L12 -20L10 -11Z',dark);
        L('M-10 -38L9 -16M-10 -30L-4 -23',light);
        P('M12 -42L-11 -18L-9 -9L14 -33Z',mid);
        L('M11 -40L-9 -18',ink,3);
        gem(0,-26,5);
        if(fist)L('M-9 -16L0 -12L9 -16',silver,2);
      }
      switch(id){
        case 'relic':
          P('M-13 -20L13 -12L19 23L5 17L-6 28L-16 16Z',mid);
          L('M-13 -13L13 -6M-12 9L14 17',light,3);
          for(let j=-1;j<=1;j++)D(j*9,j*2-3,4,light);break;
        case 'hour':
          P('M-14 -33L14 -33L0 -19L12 -6H-12L0 -19Z',light);
          gem(0,-19,5,mid);L('M-14 3L0 12L14 3',hair,4);break;
        case 'hive':
          for(let j=0;j<3;j++){
            tilt(0,j*11-25);P('M-12 -8L0 -2L12 -8L9 2L0 9L-9 2Z',mid);
            L('M-7 0L0 5L7 0',light,2);end();
          }break;
        case 'mask':
          P('M-12 -22L12 -20L19 23L8 17L0 32L-8 18L-22 25Z',mid);
          P('M-10 -22L11 -19L-7 17L-17 24L-10 1Z',dark);
          L('M10 -18L-9 14M-16 17L-1 24L14 12',light,1.8);
          gem(0,0,5,light);break;
        case 'geisha':
          P('M-11 -20L11 -18L17 21L4 30L-3 23L-14 29L-18 16Z',dark);
          P('M-11 -20L9 -17L14 16L4 26L-3 19L4 3Z',mid);
          L('M-15 24L0 14L8 5M6 26L15 17',hair,2);
          Geisha.flower(c,-9,11,5);Geisha.flower(c,6,13,4,.4);
          P('M-12 -22L12 -21L12 -11L-12 -10Z',light);break;
        case 'chaos':
          P('M-13 -40L-6 -41L0 -32L7 -44L14 -40L2 -17L-11 -25Z',ink);
          P('M-13 -42L-11 -35L-2 -27L-5 -39Z','#ff4e85');
          P('M1 -29L8 -41L17 -43L10 -32Z',light);
          gem(0,-25,5,'#ffd34d');
          P('M-14 -3L-4 1L-10 22L-19 10Z','#ff4e85');gem(-11,8,4,hair);break;
        case 'frost':
          P('M-16 -38L-11 -44L0 -38L11 -43L14 -37L3 -26L-3 -32L-8 -26Z',hair);
          gem(-1,-27,6);
          L('M-9 -5L-14 12L-6 9L-2 17L3 9L13 14',light,2);break;
        case 'yomi':
          P('M-14 -38L0 -21L14 -38L9 -21L0 -13L-10 -21Z',ink);
          L('M-13 -34L0 -18L12 -35',light,2);
          P('M-12 -5L-5 -6L-6 16L-15 21Z',hair);
          L('M-11 0L-9 4L-12 8L-9 12',mid,2);
          gem(0,-24,5);break;
        case 'werewolf':
          P('M-15 -44L-23 -41L-17 -34L-20 -28L-10 -30L-12 -21L-3 -26L3 -18L11 -28L18 -25L15 -36L22 -39L8 -44Z',hair);
          P('M-12 -38L3 -28L15 -37L10 -40L-4 -44Z','#b92350');
          gem(3,-26,6,form?.wolfHealAt>now?mid:light);break;
        case 'raijin':
          P('M9 -40L-6 -25L0 -25L-4 -13L12 -29L5 -28Z',light);break;
        case 'exileblade':
          P('M-11 -41L13 -36L8 -28L14 -26L6 -17L-12 -26Z',hair);
          L('M-10 -36L7 -30M-10 -30L4 -24',mid,2);break;
        case 'adjudicator':
          L('M-11 -35Q-2 -14 10 -35',light,2);D(0,-23,5,light);L('M-3 -24H3M0 -26V-20',dark);break;
        case 'doton':
          P('M-12 -36L-1 -40L12 -35L10 -21L1 -12L-10 -20Z',hair);
          P('M-9 -31L-1 -35L7 -32L1 -28L6 -22L0 -17L-7 -21Z',dark);
          L('M3 -34L-2 -29L1 -24L-2 -19',light,2);break;
        case 'gladiator':
          for(let i=0;i<5;i++)D(-9+i*5,-36+i*4,3,dark,hair,1.8);break;
        case 'beastmaster':
          P('M-15 -39L-7 -42L1 -36L14 -42L12 -26L7 -31L3 -19L-1 -27L-6 -20L-8 -29L-15 -26Z',hair);
          gem(1,-32,5);break;
        case 'warlock':
          P('M0 -14Q-13 -20 1 -36Q16 -21 0 -14Z',mid);
          L('M0 -19Q-5 -21 0 -28',light,2);break;
        case 'azure_disciple':
          P('M-11 -38L11 -29L-4 -22L12 -19L-7 -12L-3 -17L-12 -21L2 -28Z',light);break;
        case 'suijin':
          P('M-15 13Q-4 17 -5 7Q-3 1 4 4Q-2 6 1 11L-5 17Z',light,null);break;
        case 'katon':
          P('M-6 -15Q-12 -24 -3 -29L-4 -23Q2 -27 1 -36Q17 -20 4 -15Z',mid);
          P('M-3 -16L2 -26L6 -20L3 -16Z',light,null);break;
        case 'shamisen':
          tilt(-12,-8,.17*flutter);P('M0 0L-14 -10L-16 2L-6 3L-14 12L-4 14Z',mid);gem(-4,0,4);end();break;
      }
      if(id!=='fanxiangyu'){
        P('M-12 -11L12 -10L13 -3L-12 -3Z',ink);
        L('M-11 -8L10 -6',light,2);gem(4,-7,4);
        if(!civilian){
          tilt(-9,-7,.1*flutter);
          P('M0 -1L-15 17L-8 16L-10 24L3 8L3 0Z',mid);
          L('M-10 13L-3 5',light);end();
        }
      }
      end();
    }
    function head(){
      const h=f.head||{};
      tilt((h.x||0)*.6,-59+(h.y||0)*.65,(h.rotation||0)*rad*.68);
      if(wolf){
        if(howl)c.rotate(-.68);else if(leap)c.rotate(-.87);
        Wolf.head(c,form?.scentUntil>now);
        end();return;
      }
      if(id==='yomi'){
        P('M-16 12L-22 -9L-12 -19L1 -22L16 -14L19 -3L14 13L1 18Z',dark);
        P('M-15 -8L-24 -14L-22 -29L-15 -18L-4 -14L2 -21L9 -13L17 -17L22 -27L22 -14L12 -4Z',hair);
        P('M-13 -8L-2 -14L2 -9L15 -10L12 2L17 4L11 14L3 18L-10 12L-6 4Z',mid);
        P('M-11 -6L2 0L-7 3ZM6 -1L16 -6L12 2Z',light,ink,1);
        P('M-6 4L4 9L14 4L10 13L3 15Z',ink);
        P('M-5 5L0 8L-1 14ZM9 8L14 5L10 14Z',hair,null);
        gem(3,-10,4);
        end();return;
      }
      if(id==='frost'){
        D(0,0,17,dark);
        P('M-18 8L-20 -9L-12 -18L-4 -24L1 -17L14 -20L21 -9L10 -11L14 -5L3 -8L-5 0L-6 -7L-14 13Z',hair);
        P('M-12 3L2 5L16 2L12 13L2 17L-10 12Z',mid);
        P('M-4 -3L3 0L2 2L-2 2ZM6 0L15 -4L12 2L7 2Z',light,null);
        L('M-7 6L0 9L8 7',light);
        P('M-14 -5L-19 -20L-10 -12L-9 -27L-1 -10L-8 -2Z',mid);
        gem(-9,-7,6);end();return;
      }
      if(id==='chaos'){
        P('M-16 -5Q-32 -27 -34 -6Q-30 -35 -7 -19L-5 -26L4 -16Q19 -34 26 -20L20 -22L21 -12L13 -5Z',mid);
        P('M-14 -6Q-15 -27 2 -30L-4 -21L7 -9Z',light);
        D(-33,-7,3,'#ffd34d');D(24,-21,3,light);
        P('M-16 -10L1 -14L18 -9L16 5L5 18L-10 12Z',hair);
        P('M3 -13L18 -9L16 5L5 18L0 7L7 1L1 -3Z',ink);
        P('M-11 -4L-1 -8L1 -2L-4 3Z',mid,null);
        P('M7 -2L16 -7L12 1Z',light,null);
        L('M-7 5L1 10',ink,2);L('M2 10L12 5',hair,2);
        gem(-11,4,3,'#ff4e85');end();return;
      }
      if(id==='geisha'){
        D(-7,-16,10,ink);D(-13,-10,9,ink);
        L('M-24 -20L3 -19M-18 -26L-3 -12',light,2);
        D(-24,-20,2.6,mid);D(-18,-26,2.6,mid);
        D(0,0,16,hair);
        P('M-13 11Q-24 -2 -13 -15Q1 -25 15 -13L20 -5L9 -7L4 -11Q0 -3 -10 -2L-9 9Z',ink);
        L('M0 -2L4 0L6 -1M10 -1L14 -3',ink,1.8);
        L('M-3 3L1 4M12 2L14 1','#ff9d9a',2);
        L('M5 8L8 9L11 7',mid,2.1);
        L('M-14 -4V9',light);
        Geisha.flower(c,-14,-10,7);Geisha.flower(c,-20,-4,4,.4);
        D(-14,10,2,mid);end();return;
      }
      if(id==='relic'){
        P('M-18 3L-22 -20L-9 -15L0 -27L9 -16L22 -20L17 7L1 20Z',mid,ink,1.3);
        P('M-14 -6L0 -11L17 -6L13 8L2 16L-12 8Z',dark,ink,1.3);
        P('M-19 -16L0 -13L20 -16L16 -9L0 -6L-16 -9Z',light,ink,1.3);
        P('M-10 -3L-1 0L-4 4L-9 2ZM5 0L14 -4L12 2L7 4Z',hair,ink,1.3);
        P('M-8 7L2 9L12 6L5 18L-3 17Z',light,ink,1.3);
        P('M-4 -14L0 -20L5 -14L0 -8Z',hair,ink,1.3);
        end();return;
      }
      if(id==='hour'){
        P('M-19 -12L-8 -21L11 -20L20 -10L16 10L5 19L-10 14L-18 4Z',mid,ink,1.3);
        P('M-18 -10L-4 -5L19 -11L16 2L2 8L-15 2Z',dark,ink,1.3);
        P('M-16 -5L1 -2L17 -7L12 0L2 3L-11 0Z',hair,ink,1.3);
        P('M-13 -20L-1 -7L14 -20L6 -20L0 -15L-6 -21Z',light,ink,1.3);
        P('M-6 6L3 9L13 5L8 15L1 19Z',light,ink,1.3);
        end();return;
      }
      if(id==='hive'){
        P('M-17 -31L-6 -14L8 -14L19 -31L16 -10L21 0L10 12L0 20L-17 8L-21 -9Z',mid,ink,1.3);
        P('M-16 -7L-1 -3L15 -9L14 6L2 16L-12 6Z',dark,ink,1.3);
        P('M-14 -4L-1 1L-4 8L-11 5ZM6 0L14 -6L13 4L7 7Z',light,ink,1.3);
        P('M-10 -17L0 -23L10 -16L2 -1Z',hair,ink,1.3);
        P('M-14 6L-4 9L1 21L-10 14ZM14 5L7 9L3 20L13 12Z',light,ink,1.3);
        end();return;
      }
      if(id==='mask'){
        P('M-20 12Q-23 -17 -8 -24L4 -19L15 -14L19 15L-4 22Z',dark);
        P('M-14 -17L3 -12L18 -19L16 3Q13 17 5 18Q-9 15 -12 2Z',hair);
        P('M-10 -6L2 -2L0 2L-7 0ZM7 -2L16 -8L13 0L9 2Z',ink);
        L('M-7 -3L-1 -1M10 -2L14 -5M3 -10L4 -5M-8 3L-4 9M12 3L10 8',light,2);
        L('M1 11L6 9L9 10',ink,1.4);end();return;
      }
      const photo=id==='stephen'?animator.stephenHeadImage:id==='yanghong'?animator.yangHongHeadImage:id==='fanxiangyu'?animator.fanHeadImage:null;
      if(photo?.naturalWidth){
        c.imageSmoothingEnabled=false;
        if(id!=='stephen')c.scale(-1,1);
        c.drawImage(photo,-21,-23,42,42);end();return;
      }
      if(id==='shamisen'||id==='ranger'||id==='rei'){
        tilt(-10,-8,sway*.13);
        P('M0 0Q-22 -13 -24 9T-35 39Q-14 34 -17 17L-9 32L-3 10Z',hair);
        L('M-3 1Q-20 -5 -20 14',mid,3);end();
      }
      D(0,0,17,dark,ink,2.4);
      const open=id==='ranger'||id==='shamisen'||id==='taijutsu'||id==='adjudicator';
      P('M-13 -8Q2 -14 16 -6L16 6Q12 17 2 16L-12 8Z',open?'#ffcb99':ink,null);
      if(id==='ranger'||id==='rei')P('M-10 0L-27 -5Q-21 6 -11 8Z',open?'#f0b482':silver);
      if(!open) {
        P('M-15 1L4 4L16 1L14 10L5 16L-8 13Z',dark);
        L('M-10 5L5 10L13 6',mid,2);
      }
      P('M-8 -5L2 -1L1 2L-5 1ZM6 -1L15 -6L12 1L7 2Z',open?ink:light,null);
      if(open)L('M4 9H8',dark,1.3);
      if(id==='dokusei'||id==='scorpion'){
        P('M-11 1L5 4L15 1L11 13L2 16L-9 11Z',mid);
        L('M-5 5L0 12M5 6L5 12M12 5L9 11',light,2);
        if(id==='dokusei'){D(-10,8,6,ink);D(-10,8,3,light,null)}
      }
      switch(id){
        case 'exileblade':
          P('M-18 0L-26 -21L-14 -13L-7 -23L17 -21L10 -14L22 -14L14 -5L-8 -8L-12 3Z',hair);
          P('M-20 -13L-4 -10L12 -15L5 -7L-8 -2Z',mid);
          L('M-3 -12L-7 5',light,2);break;
        case 'suijin':
          P('M-16 4Q-30 -24 -3 -20Q-12 -13 6 -19L16 -25Q19 -11 6 -10L17 -7L-9 -6Z',mid);
          L('M-17 -4Q-21 -15 -10 -16Q-6 -7 10 -16',light,2);break;
        case 'azure_disciple':
          P('M-14 -2L-24 -12L-17 -10L-22 -22L-5 -14L-5 -26L6 -17L16 -19L13 -10L19 -7L-6 -7Z',hair);
          L('M-16 -9L-3 -11L4 -7L14 -10',mid,3);
          P('M-13 -12L-18 -4L-12 -4L-13 6L-5 -6L-11 -5Z',light);break;
        case 'gladiator': case 'forgefire': case 'doton':
          if(id==='gladiator'){
            P('M-6 -15Q-18 -26 -32 -10L-29 -23Q-14 -39 11 -26L6 -13Z',mid);
            L('M-25 -22Q-14 -32 5 -24',light,2);
          }
          P('M-18 7L-19 -7L-12 -17L4 -21L15 -13L19 -5L5 -8L-8 -6L-9 11L-16 14Z',hair);
          P('M-18 -6L-5 -10L-11 -15L4 -18L-2 -12L16 -7L5 -4L-9 -5L-12 9L-17 11Z',mid);
          L('M-17 -6L3 -10L17 -6',light,2.6);
          if(id!=='doton')P('M-12 -10L-25 -23L-21 -7L-12 -1ZM11 -12L19 -24L19 -12L15 -7Z',light);
          gem(4,-8,5);break;
        case 'ronin': case 'adjudicator':
          if(id==='ronin'){
            P('M-29 -4L-5 -24L30 -7L6 -3Z','#b2743c');
            L('M-22 -6L-5 -21L21 -8M-13 -6L-5 -21L9 -6',light);
            L('M-27 -4L3 -3L28 -7',ink,3);
            L('M-19 -4V17',light);
          }else{
            P('M-16 1L-19 -10L-12 -20L4 -23L17 -12L13 -5L1 -11L-10 -5L-9 6L-17 10Z',hair);
            P('M-18 -5L-20 -22L-7 -13L2 -26L9 -13L18 -22L15 -7L1 -5Z',light);
            gem(2,-12,5,mid);
          }
          break;
        case 'ranger': case 'rei': case 'kage': case 'puppeteer':
          P('M-18 12L-23 -15L-11 -19L-5 -26L11 -18L21 -5L4 -10L-9 -6L-11 8L-16 16Z',mid);
          P('M-19 7L-20 -12L-7 -19L-12 -10Z',dark,null);
          L('M-12 6L-10 -7L4 -12L17 -7',light,2);
          if(id==='ranger')P('M-13 -9Q-32 -12 -29 -26L-17 -16L-17 -24Z',hair);
          if(id==='puppeteer')P('M-14 -9L0 -14L3 4L-8 11L-14 2ZM-10 -5L-2 0L-9 0Z',hair);
          if(id==='rei')P('M-6 -13L0 -29L10 -12L2 -6Z',hair);
          gem(3,-12,4);break;
        case 'shamisen':
          D(-12,-14,11,hair);
          P('M-16 7L-20 -5Q-15 -27 8 -17L19 -7L8 -9L13 -3L-2 -9L-11 2L-11 14Z',hair);
          L('M-25 -17L-10 -8M-24 -8L-8 -11',light,2);
          D(-14,-7,6,mid);D(-14,-7,2,light,null);break;
        case 'warlock': case 'beastmaster': case 'scorpion':
          P('M-15 5L-23 -21L-11 -14L2 -19L13 -14L21 -22L17 -5L4 -7L-8 -5Z',hair);
          P('M-16 -14L1 -11L16 -14L4 -6L-10 -4Z',mid);
          P('M-10 3L-4 6L-5 15ZM14 3L11 6L12 13Z',silver);
          gem(3,-10,4);break;
        default:
          P('M-15 3L-25 -9L-16 -8L-27 -20L-10 -16L-14 -27L0 -19L6 -25L10 -17L19 -14L13 -9L19 -6L3 -7L-8 -6Z',hair);
          P('M-20 -17L-3 -11L-9 -19L6 -13L11 -18L8 -8L-13 -7Z',mid,null);
          P('M-18 -9L0 -11L17 -8L15 -5L-1 -6L-17 -3Z',dark);
          L('M-16 -7L1 -9L14 -7',light,2);
          if(id==='raijin'||id==='azure_disciple')P('M-17 -4L-29 -13L-25 -5L-29 -6L-17 5Z',light);
          else gem(3,-8,3.5);
      }
      end();
    }
    function weapon(k){
      if(k<0&&!['exileblade','fujin','kage','gladiator','puppeteer'].includes(id))return;
      tilt(0,0,k<0?2.72:0);
      switch(id){
        case 'fujin':case 'exileblade':case 'kage':case 'katon':case 'ronin':case 'forgefire':
          c.rotate(id==='ronin' ? .82 : .57);
          L('M0 9V-11',ink,6);L('M0 9V-11',mid,3);
          if(id==='forgefire'){
            P('M-9 -8L-13 -51L-4 -48L-2 -67L11 -51L9 -11Z',dark);
            P('M-6 -11L-10 -45L0 -39L-1 -57L8 -49L5 -12Z',mid,null);
            L('M-5 -12L-5 -31L0 -25L4 -48L7 -51',light,3);
          }else if(id==='katon'||id==='ronin'){
            P('M-3 -8Q-2 -43 7 -62L4 -11L1 -7Z',silver);
            L('M0 -11L4 -49',id==='katon'?'#ff5126':mid,2.3);
          }else{
            P('M-3 -9L-6 -25L3 -39L9 -46L5 -26L3 -12Z',light);
            P('M-3 -13L-3 -25L6 -40L0 -19Z',mid,null);
            if(id==='exileblade')P('M6 -42L13 -54L9 -39Z',silver);
          }
          L('M-8 -9H8',ink,6);L('M-7 -9H7',light,3);break;
        case 'suijin':
          c.rotate(.29);
          L('M0 37V-39',ink,6);L('M0 36V-39',hair,2.8);
          P('M-5 -32Q-20 -42 -5 -56Q-12 -37 1 -38Q10 -38 10 -54Q19 -36 3 -32Z',mid);
          D(0,-46,6,light);D(-2,-48,2,silver,null);break;
        case 'ranger':
          L('M-6 -40L-15 0L-6 40',silver,1.2);
          P('M-9 -44Q18 -24 6 0Q18 22 -9 44L0 22L1 1L-1 -22Z',light);
          L('M-7 -38Q5 -26 4 -18M-7 39Q4 26 5 16',mid,2);
          gem(5,0,4);break;
        case 'adjudicator':case 'doton':
          c.rotate(.6);
          L('M0 9V-31',ink,8);L('M0 8V-30',mid,4);
          if(id==='doton')c.scale(1.35,1.4);
          P('M-16 -38L-10 -42L13 -41L17 -35V-22L12 -19H-13L-16 -23Z',dark);
          P('M-15 -36L10 -36L14 -40H-11Z',hair,null);
          L('M-10 -38V-21M11 -38V-21',light,3);gem(0,-29,5);break;
        case 'yomi':
          c.rotate(.37);
          L('M0 10V-42',ink,6);L('M0 9V-43',mid,3);
          P('M-9 -37L-7 -49L8 -42Q44 -38 40 -5Q28 -29 -9 -30Z',hair);
          P('M-7 -45L10 -39L27 -28L15 -31L-7 -34Z',mid,null);
          gem(0,-36,6);
          for(let i=0;i<4;i++)D(-i*2,11+i*6,3,ink,light,1);
          if(form?.soulUntil>now){
            tilt(0,-34+3*flutter);P('M-10 4Q-16 -7 -6 -13L-6 -6Q3 -13 1 -29Q23 -9 10 4Z','#ff4424',light);
            D(0,-4,6,silver,null);end();
          }
          break;
        case 'frost':
          c.rotate(.62);
          P('M-3 11L-3 -9L-14 -12L-6 -16L0 -47L8 -22L6 -16L15 -11L4 -9L3 10Z',mid);
          P('M0 -43L5 -19L1 -10L-4 -17Z',light,null);
          L('M0 -39L0 -14',silver,2);
          gem(0,-11,5);break;
        case 'chaos':
          Chaos.held(c,form,now);break;
        case 'geisha':
          Geisha.fan(c,form,now);break;
        case 'relic':
          L('M0 0L9 -21',ink,8);L('M0 0L9 -21',light,4);P('M7 -17L3 -31L14 -40L11 -30L21 -25L30 -32L25 -19Z',light);break;
        case 'hour':
          P('M-10 -14L5 -18L15 -8L13 7L0 11L-12 5Z',mid);gem(3,-5,8);break;
        case 'hive':
          P('M-4 0L3 -17L28 -27L11 -11L5 3Z',light);break;
        case 'mask':
          Masks.face(c,0,-10,.64,now);break;
        case 'rei':case 'warlock':
          c.translate(7,-14+3*sway);
          D(0,0,10,mid);D(-1,-1,7,light,null);D(-3,-3,3,silver,null);
          c.rotate(now*.002);L('M-12 4Q-13 -15 6 -12M12 -4Q13 15 -6 12',light,2);break;
        case 'dokusei':
          c.rotate(-.22);L('M-3 0H38',ink,7);L('M-3 0H38',mid,4);L('M12 -2V2M33 -3V3',light,3);break;
        case 'scorpion':
          c.rotate(.1*flutter);L('M0 0C24 -24 47 -2 28 16Q9 32 46 28',ink,5);L('M0 0C24 -24 47 -2 28 16Q9 32 46 28',mid,2.5);P('M40 26L55 20L46 32Z',light);break;
        case 'puppeteer':
          c.rotate(.15*flutter);
          L('M-9 -3H10M0 -11V4',ink,5);L('M-9 -3H10M0 -11V4',light,2);
          L('M-8 -3L-6 23M8 -3L14 27M2 0L3 16',hair,1);
          gem(14,27,3);break;
        case 'shamisen':
          c.rotate(.48);L('M0 12V-55',ink,7);L('M0 12V-55',mid,4);
          P('M-11 4L7 2L13 7L11 26L-10 27L-15 19Z',hair);
          D(0,15,7,mid);D(0,15,4,ink);
          L('M-2 -50V21M2 -50V21',light,1);L('M-6 -53H6M-5 -47H5',light,3);break;
        case 'gladiator':
          for(let i=0;i<5;i++){tilt(i*3,i*6,.4*flutter);P('M-3 0Q-3 -5 2 -4L3 2Q3 6 -2 4Z',dark,light,1.5);end()}break;
        case 'stephen':
          if(form==='smoke'){L('M1 0L15 -7',silver,3);D(15,-7,2,'#ff5516');L('M16 -12Q24 -18 14 -24','#fff9',2)}
          else {L('M0 0L12 -16',silver,5);P('M3 -22Q3 -39 20 -31T24 -14Q17 -8 3 -22Z','#bc4524');L('M9 -25L19 -17M15 -27L22 -22',dark,2)}
          break;
        case 'yanghong':
          P('M-4 -17H14L11 1H0Z',hair);L('M-5 -16H15',dark,5);D(5,-8,4,mid);L('M5 -20Q0 -25 7 -30','#fffc',2);break;
        case 'fanxiangyu':
          c.rotate(.24);P('M-5 -19H13V5H-5Z',mid);L('M-2 -16H11M-2 -12H8',silver);gem(4,-5,4);break;
      }
      end();
    }
    function arm(k,pose={}){
      const u=pose.upperRotation||0,v=pose.lowerRotation||0;
      const tease=id==='geisha'&&k===1&&(idle||now-form?.kissAt<380);
      const rest=idle?1:1-(f.swingWeight??1);
      const upper=tease?-.54:leap?-2.31+k*.29:rest*(k===1?-.41:.6)-.76*u*rad-.27*k*(1-rest);
      const fore=tease?-1.99:leap?-.26:rest*(k===1?(fist?-1.87:-1.05):-.41)-.83*v*rad-.65*k*(1-rest);
      tilt(k*12,-36,upper);
      P('M-5 -3L4 -5L7 11L4 21H-4L-7 9Z',civilian?hair:dark);
      if(id==='doton'){
        P('M-14 -3L-6 -11L7 -8L13 0L10 13L-4 16L-13 9Z',hair);
        P('M-12 -2L-5 -8L6 -6L-2 0Z',mid,null);
        L('M-7 0L1 3L-2 8L5 11',light,2);
      }else if(heavy){
        P('M-10 6L-8 -5L-2 -9L7 -6L11 5L6 10L-5 9Z',mid);
        L('M-8 3L-4 -5L6 -4M-6 7H7',light,2);
      }else{
        P('M-7 10L-7 -2Q-1 -9 6 -3L8 11Z',mid);
        L('M-6 7L6 8',light,2);
      }
      if(id==='geisha'){
        P('M-7 3L6 3L12 29L-7 38L-13 29Z',mid);
        L('M-10 28L-6 33L10 26',light,2);
        Geisha.flower(c,-4,23,5);
      }
      tilt(0,19,fore);
      L('M0 -1V19',ink,9);L('M0 0V18',dark,6);
      P('M-5 2L6 1L5 14L-4 15Z',fist||heavy?mid:dark);
      L('M-4 5L5 3M-4 13L4 11',light,2.1);
      if(fist)L('M-4 8L4 7',silver,2);
      tilt(0,18,-upper-fore+(idle?0:-u*.005));
      if(!idle && k===1 && (id==='doton'||id==='forgefire') && upper+fore>0)c.rotate(.6);
      weapon(k);
      D(0,0,fist?8:5,civilian?'#efab78':fist?mid:dark);
      if(fist){
        L('M-4 -3L2 -5L6 0',light,2.3);
        if(wolf){
          P('M1 -6L12 -11L21 -6L11 -5L24 0L10 2L19 9L3 6Z',hair);
          L('M4 -4L13 -7M5 0L15 0M4 3L11 6',light);
        }
        if(id==='beastmaster')P('M4 -4L17 -7L8 0L19 2L4 6Z',hair);
        if(id==='azure_disciple'||id==='raijin')P('M0 6L-6 -3L-2 -2L-4 -14L6 0L2 -1Z',light,null);
      }else L('M-2 -2H2',light,1.4);
      end();end();end();
    }
    tilt(x,y);c.scale(face*scale,scale);if(stride>=0)c.translate(0,2);
    if(leap)c.translate(-23,-34*Math.sin(Math.PI*(now-leap.start)/leap.s.travel));
    c.lineJoin=c.lineCap='round';
    tilt(0,idle?sway*1.3:0,lean);cloth();end();
    leg(-1,f.leftLeg);leg(1,f.rightLeg);
    tilt(0,idle?sway*1.3:0,lean);
    arm(-1,f.leftArm);
    torso();
    P('M-15 -46L-6 -50L14 -46L12 -39L1 -36L-14 -40Z',civilian?hair:mid);
    L('M-11 -43L0 -40L10 -42',light,2);
    head();arm(1,f.rightArm);
    end();end();
  }
  return {draw,has:id=>Object.hasOwn(palettes,id)};
})();
