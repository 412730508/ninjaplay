// Shuffle independent three-card hands for basic attacks and the ultimate.
const Chaos=(()=>{
  const sides=['player1','player2'];
  const other=side=>side==='player1'?'player2':'player1';
  const colors={blade:'#ff4e85',heart:'#53ffcf',wing:'#ffd34d'};
  const clamp=t=>Math.max(0,Math.min(1,t));
  function deck(){
    const cards=['blade','heart','wing'];
    for(let i=cards.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [cards[i],cards[j]]=[cards[j],cards[i]];
    }
    return cards;
  }
  function hand(p){
    if(!p.chaosHand?.length)p.chaosHand=deck();
    return p.chaosHand;
  }
  function reset(g){
    g.gameState.projectiles=g.gameState.projectiles.filter(q=>q.type!=='chaosCard');
    for(const p of Object.values(g.players)){
      if(p?.id!=='chaos')continue;
      p.chaosHand=deck();
      delete p.wingUntil;delete p.trinity;delete p.lastCard;
    }
  }
  function play(g,p,card,now,basic){
    if(basic){hand(p).shift();hand(p)}
    p.lastCard={card,now,basic};
    if(p.hp<=0)return;
    if(card==='wing')p.wingUntil=now+p.passive.duration;
    if(card==='heart'){
      const mult=p.effects.healReduction>now?1-(p.effects.healReductionPercent||0):1;
      const n=Math.min(p.maxHp-p.hp,Math.floor(p.passive.heal*mult));
      if(n>0){p.hp+=n;g.addDamageNumber(p.position.x,p.position.y,n,'heal')}
    }
  }
  function cast(g,side,s,now){
    const p=g.players[side],x=p.position.x;
    if(s.code===SKILL_CODES.CHAOS_RETURN){
      const to=Math.max(80,Math.min(g.canvasWidth-80,x+p.facing*s.range));
      const turn=now+Math.abs(to-x)*1000/s.speed;
      g.gameState.projectiles.push({type:'chaosCard',owner:p,side,x,y:p.position.y-10,
        direction:p.facing,speed:s.speed,skill:s,damage:s.damage,start:now,from:x,to,turn,
        backAt:turn+s.linger,last:now,hit:false,returning:false});
    }else{
      p.trinity={cards:deck(),s,start:now,index:0,phase:null};
      reveal(p,p.trinity);
    }
  }
  // Sweep both legs even when a frame spans the turnaround.
  function sweep(g,q,x,now){
    const v=g.players[other(q.side)];
    const from=q.x,n=Math.max(1,Math.ceil(Math.abs(x-from)/10));
    q.direction=Math.sign(x-from)||q.direction;
    for(let i=1;i<=n;i++){
      const prev=q.x;
      q.x=from+(x-from)*i/n;
      if((g.players.player1.templeCast||g.players.player2.templeCast)&&Temple.block(g,q,now))return false;
      const wall=g.gameState.talentBarriers?.find(b=>b.owner!==q.owner&&b.hitsRemaining>0&&now<b.expiresAt&&
        Math.abs(q.x-b.x)<=b.width/2&&Math.abs(q.y-b.y)<=70);
      if(wall){wall.hitsRemaining--;return false}
      if(g.checkProjectileHitMinions(q)||g.checkProjectileHitPuppet(q))return false;
      if(!q.hit&&!v.yangSwallowedBy&&v.hp>0&&Math.abs(v.position.y-q.y)<65&&
          v.position.x>=Math.min(prev,q.x)&&v.position.x<=Math.max(prev,q.x)){
        q.hit=true;
        const hit=g.dealDamage(v,q.damage,q.side,{basicVisual:true});
        if(hit.blocked||hit.formBroken||v.hp<=0||q.owner.hp<=0)return false;
      }
    }
    return true;
  }
  function fly(g,q,now){
    if((q.owner.id!=='chaos'&&q.owner.id!=='mask')||q.owner.hp<=0||q.owner!==g.players[q.side]||now-q.start>4500)return false;
    if(!q.returning){
      const x=now>=q.turn?q.to:q.from+q.direction*q.speed*(now-q.start)/1000;
      if(!sweep(g,q,x,now))return false;
      if(now<q.backAt)return true;
      q.returning=true;q.hit=false;q.damage=q.skill.back;q.last=q.backAt;
    }
    const d=q.owner.position.x-q.x;
    const step=Math.max(0,now-q.last)*q.speed/1000;
    q.last=now;
    if(!sweep(g,q,q.x+Math.sign(d)*Math.min(Math.abs(d),step),now))return false;
    return Math.abs(d)>step;
  }
  function reveal(p,a){
    const s=a.s,x=p.position.x,dir=p.facing,card=a.cards[a.index];
    const zones=card==='blade'?[[x,x+dir*s.range]]:card==='heart'?[[x-s.heart,x+s.heart]]:
      [[x-s.wing,x-s.gap],[x+s.gap,x+s.wing]];
    const start=a.start+a.index*s.interval;
    a.phase={card,x,y:p.position.y,start,hitAt:start+s.windup,zones,spent:false};
  }
  function update(g,now){
    for(const side of sides){
      const p=g.players[side],v=g.players[other(side)],a=p.trinity;
      if(!a)continue;
      if(p.hp<=0||p.id!=='chaos'||p.yangSwallowedBy||g.gameState.winner){delete p.trinity;continue}
      while(p.trinity&&v.hp>0&&p.hp>0&&!g.gameState.winner){
        const f=a.phase;
        if(!f.spent&&now>=f.hitAt){
          f.spent=true;
          const inside=f.zones.some(([l,r])=>v.position.x>=Math.min(l,r)&&v.position.x<=Math.max(l,r));
          if(inside&&!v.yangSwallowedBy&&Math.abs(v.position.y-f.y)<=75){
            const damage=a.s.damage+(f.card==='blade'?p.passive.bonus:0);
            const result=g.dealDamage(v,damage,side,{basicVisual:true});
            if(result.damage>0)play(g,p,f.card,now,false);
          }
        }
        if(now<f.start+a.s.interval)break;
        if(++a.index>=a.cards.length){delete p.trinity;break}
        reveal(p,a);
      }
    }
  }

  const ink='#201238',white='#fffaed',tau=2*Math.PI,paths=new Map();
  function shape(c,d,fill,edge,width=2){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    const path=paths.get(d);
    if(fill){c.fillStyle=fill;c.fill(path)}
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(path)}
  }
  function card(c,id,x,y,scale,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
    shape(c,'M-9 -16H9L12 -13V13L9 16H-9L-12 13V-13Z',colors[id],ink,2.5);
    shape(c,'M-9 -13H9V13H-9Z',ink,white,1);
    const glyph=id==='blade'?'M-7 8L-4 -1L7 -10L5 -1L0 4L-1 1Z':
      id==='heart'?'M0 9Q-13 -1 -6 -6Q-3 -9 0 -5Q6 -11 8 -3Q8 2 0 9Z':
      'M-7 9L-6 -4L8 -10L4 -3L-2 0L6 -1L-2 5Z';
    shape(c,glyph,colors[id]);c.restore();
  }
  function held(c,p,now){
    const cards=p?.chaosHand||['blade','heart','wing'];
    for(let j=cards.length-1;j>=0;j--)card(c,cards[j],-j*7,-11-j*2,j===0 ? .88 : .65,-.44*j+.2);
    if(p?.lastCard?.basic&&now-p.lastCard.now<300){
      card(c,p.lastCard.card,0,-15,1,.1);
    }else if(p?.lastCard&&!p.lastCard.basic&&now-p.lastCard.now<440){
      const t=(now-p.lastCard.now)/440;
      c.save();c.globalAlpha*=1-t;card(c,p.lastCard.card,18+t*23,-19-33*t,1+t*.4,t*.9);c.restore();
    }
  }
  function projectile(c,q,now){
    c.save();c.translate(q.x,q.y);
    const t=(now-q.start)*.015;
    const hue=q.returning?colors.heart:colors.blade;
    c.scale(q.direction,1);
    shape(c,'M6 -10L-49 -6L-25 -1L-68 3L0 9Z',hue+'a0');
    c.rotate(t);
    for(let j=0;j<3;j++){
      card(c,['blade','heart','wing'][j],0,-13,.75,.38);c.rotate(tau/3);
    }
    c.restore();
  }
  function render(g,now){
    const c=g.ctx;
    for(const side of sides){
      const a=g.players[side].trinity;
      if(!a)continue;
      const f=a.phase,hue=colors[f.card],t=clamp((now-f.start)/a.s.windup);
      const burst=clamp((now-f.hitAt)/(a.s.interval-a.s.windup));
      c.save();c.lineJoin='round';c.globalAlpha*=1-burst*burst;
      for(const [l,r] of f.zones){
        const w=Math.abs(r-l);
        c.save();c.translate((l+r)/2,f.y+46);c.scale(f.card==='wing'&&r<f.x?-1:Math.sign(r-l),1);
        c.save();c.scale(w/300,.19);
        c.beginPath();c.arc(0,0,147,0,tau);c.fillStyle=hue+'35';c.fill();
        c.strokeStyle=hue;c.lineWidth=5;c.stroke();
        c.rotate(t*tau/3);
        for(let i=0;i<6;i++){
          shape(c,'M0 -141L12 -101L0 -82L-12 -101Z',hue,ink,2);
          c.rotate(tau/6);
        }
        c.restore();
        c.fillStyle=hue+'60';c.fillRect(-w/2,-12,w,19);
        c.fillStyle=ink;c.fillRect(-w/2,0,w,6);
        c.fillStyle=hue;c.fillRect(-w/2,0,w*t,4);
        for(const k of [-1,1]){
          c.save();c.translate(k*w/2,1);
          shape(c,'M0 6L-7 -9L0 -31L7 -9Z',hue,ink);c.restore();
        }
        if(!f.spent){
          c.save();c.globalAlpha*=.4+.35*t;
          for(const k of [-1,1]){
            card(c,f.card,k*w*(.41-.19*t),-16-40*t,.55+t*.17,k*(.68-.5*t));
          }
          c.restore();
        }
        if(f.spent){
          for(let j=0;j<5;j++){
            card(c,f.card,w*(j-2)*.21,-42-(88+26*(j%2))*Math.sin(burst*3.14),.85,(j-2)*burst);
          }
          c.scale(w/300,Math.sin(Math.PI*Math.sqrt(burst))+.12);
          if(f.card==='blade'){
            shape(c,'M-150 0L0 -89L-45 -43L150 -151L95 -67L147 -78L50 -5Z',hue,white,3);
            shape(c,'M-117 0L128 -129L17 -31Z',white);
          }else if(f.card==='heart'){
            shape(c,'M0 4Q-194 -77 -119 -126Q-55 -157 0 -81Q44 -157 120 -126Q198 -82 0 4Z',hue+'99',white,4);
            shape(c,'M-145 -41H-30L-14 -88L10 -19L26 -51H140',null,white,4);
          }else{
            shape(c,'M-145 0L-109 -68L150 -151L80 -86L-21 -51L134 -70L42 -17Z',hue,white,3);
            shape(c,'M-106 -15L105 -124L6 -48Z',white);
          }
        }
        c.restore();
      }
      c.translate(f.x,f.y-155);
      for(let i=a.cards.length-1;i>=a.index;i--){
        const n=i-a.index;
        c.save();c.translate(n*31,-n*4);
        if(!n)c.scale(.08+.92*clamp(t*4),1);
        card(c,a.cards[i],0,0,n ? .9 : 1.45,.24*n);c.restore();
      }
      c.restore();
    }
  }
  return {reset,hand,play,cast,update,fly,render,held,projectile};
})();
