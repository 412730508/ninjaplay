// A borrowed face only affects rendering. Never replace the player's kit or identity.
const Masks=(()=>{
  const other=side=>side==='player1'?'player2':'player1';
  const jade='#66ffda',ink='#221936',ivory='#fff5d7';
  const echoes={
    hive:'翅針・強刺',suijin:'水幕反守',ranger:'精靈反守',gladiator:'鬥士反守',
    stephen:'魂宴',werewolf:'狼牙突',taijutsu:'鐵山靠',kage:'黑刃突',
    scorpion:'叛軍魂矢',puppeteer:'傀儡魂矢',yanghong:'咖啡魂矢',
    fanxiangyu:'據理力爭・一式',mask:'雙魄引魂燈'
  };
  function restore(g,p,n,now){
    if(p.effects.healReduction>now)n=Math.floor(n*(1-(p.effects.healReductionPercent||0)));
    n=Math.min(n,p.maxHp-p.hp);
    if(n>0&&p.hp>0){p.hp+=n;g.addDamageNumber(p.position.x,p.position.y-55,n,'heal')}
  }
  function shoot(g,side,s,now,count){
    const p=g.players[side],damage=s.damage+s.bonus*count;
    g.gameState.projectiles.push({type:'soulLamp',owner:p,side,skill:{...s,damage},direction:p.facing,
      speed:s.speed,x:p.position.x,y:p.position.y-30,startX:p.position.x,startTime:now,damage,count});
  }
  function cast(g,side,s,now){
    const p=g.players[side],v=g.players[other(side)];
    if(s.code===SKILL_CODES.SOUL_LAMP){
      shoot(g,side,s,now,p.wisps||0);p.wisps=0;return;
    }
    const dx=(v.position.x-p.position.x)*p.facing;
    if(dx<0||dx>s.range||Math.abs(v.position.y-p.position.y)>75||v.yangSwallowedBy||v.hp<=0)return;
    const id=v.fanForm?'fanxiangyu':v.id;
    const result=g.dealDamage(v,s.damage,side,{basicVisual:true});
    if(!result.damage||result.blocked||result.formBroken||p.hp<=0)return;
    restore(g,p,s.heal,now);
    const name=echoes[id]||characters[id].skills.normal.name;
    p.maskForm={start:now,end:now+s.duration,id,name,from:v.position.x,spent:false};
    g.addCombatLog('借面師奪相，獲得「'+name+'」',side,'skill');
  }
  function echo(g,side,now){
    const p=g.players[side],a=p.maskForm,id=a.id;
    if(a.spent||p.effects.casting>now)return;
    const s={...characters[id].skills.normal,borrowed:true,applyMark:false,trapCooldownReduction:0};
    if(g.isSelfDisplacementSkill(s)&&(p.effects.rooted>now||g.isAdjudicatorMobilityLocked(side,now)))return;
    a.spent=true;
    g.playAnimation(p,'attack');
    g.addCombatLog('借招・'+a.name,side,'skill');
    switch(id){
      case 'suijin':case 'ranger':case 'gladiator':
        p.effects.blocking=now+1800;return;
      case 'stephen':restore(g,p,10,now);return;
      case 'kage':case 'taijutsu':case 'werewolf':
        g.executeSkill(side,{...characters.katon.skills.normal,borrowed:true,applyMark:false,
          distance:id==='taijutsu'?120:210,damage:id==='taijutsu'?13:10});return;
      case 'mask':case 'scorpion':case 'puppeteer':case 'yanghong':
        shoot(g,side,p.skills.normal,now,id==='mask'?2:1);return;
      default:g.executeSkill(side,s);
    }
  }
  function update(g,now){
    for(const p of Object.values(g.players)){
      if(p?.maskForm&&(now>=p.maskForm.end||p.hp<=0||p.id!=='mask'))delete p.maskForm;
    }
  }
  function face(c,x,y,size,now){
    c.save();c.translate(x,y);c.scale(size,size);c.rotate(.09*Math.sin(now/124));
    c.fillStyle=jade;c.strokeStyle=ink;c.lineWidth=2;
    c.beginPath();c.moveTo(-15,5);c.quadraticCurveTo(-23,-10,-12,-24);
    c.quadraticCurveTo(-14,-12,-6,-13);c.lineTo(4+5*Math.sin(now/90),-32);
    c.quadraticCurveTo(4,-14,17,-17);c.quadraticCurveTo(26,4,0,20);c.closePath();c.fill();c.stroke();
    c.fillStyle=ivory;c.beginPath();c.moveTo(-13,-12);c.lineTo(0,-8);c.lineTo(13,-12);
    c.quadraticCurveTo(14,10,0,16);c.quadraticCurveTo(-14,10,-13,-12);c.fill();c.stroke();
    c.strokeStyle='#472366';c.lineWidth=3;c.beginPath();c.moveTo(-10,-4);c.lineTo(-3,0);
    c.moveTo(3,0);c.lineTo(10,-4);c.moveTo(-3,8);c.lineTo(3,8);c.stroke();c.restore();
  }
  function lamp(c,q,now){
    c.save();c.translate(q.x,q.y);c.scale(q.direction,1);
    for(let i=-1;i<=1;i++){
      c.strokeStyle=i?jade:ivory;c.lineWidth=i?3:6;c.beginPath();c.moveTo(0,i*10);
      c.quadraticCurveTo(-31,i*18+Math.sin(now/65)*10,-65-i*9,i*5);c.stroke();
    }
    face(c,0,0,1+q.count*.18,now);c.restore();
  }
  function render(g,now){
    const c=g.ctx;
    for(const p of Object.values(g.players)){
      if(p?.id!=='mask'||p.hp<=0||p.yangSwallowedBy)continue;
      const a=p.maskForm;
      c.save();c.translate(p.position.x,p.position.y-30);
      for(let i=0;i<p.wisps;i++)face(c,Math.sin(now/335+i*Math.PI)*47,23*Math.cos(now/335+i*Math.PI),.42,now);
      if(a){
        const t=Math.min(1,(now-a.start)/520),dx=a.from-p.position.x;
        if(t<1){
          c.save();c.globalAlpha=1-t*t;
          for(let i=-1;i<=1;i++){
            c.strokeStyle=i?jade:ivory;c.lineWidth=i?3:5;c.beginPath();c.moveTo(dx,0);
            c.quadraticCurveTo(dx/2,-48+i*64*Math.sin(t*3),0,0);c.stroke();
          }
          face(c,dx*(1-t),-96*t*(1-t),1.3,now);c.restore();
        }
        if(p.effects.blocking>now){
          c.strokeStyle=jade;c.lineWidth=3;c.beginPath();c.ellipse(0,4,43,70,0,0,Math.PI*2);c.stroke();
        }
        c.globalAlpha=Math.min(1,(a.end-now)/400);
        face(c,-p.facing*42,-36+Math.sin(now/179)*6,a.spent ? .48 : .8,now);
        c.fillStyle=ink;c.fillRect(-76,65,152,23);
        c.fillStyle=jade;c.fillRect(-76,88,152*(a.end-now)/(a.end-a.start),3);
        c.font='bold 14px system-ui';c.textAlign='center';
        c.fillText(a.spent?'借招已用':'再按大招・'+a.name,0,82,148);
      }
      c.restore();
    }
  }
  return {cast,echo,update,face,lamp,render};
})();
