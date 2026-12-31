const Trio=(()=>{
  const other=s=>s==='player1'?'player2':'player1';
  const state=p=>p.trio??={coins:0,eggs:0};
  const gold='#ffcc59',lime='#ccff60',ink='#211532',cyan='#66f6ff';
  function collect(p,now,count=1){
    const a=state(p);
    if(p.id==='relic')a.coins=Math.min(3,a.coins+1);
    else {a.eggs=Math.min(3,(a.until>now?a.eggs:0)+count);a.until=now+6000}
  }
  function heal(g,p,h,now){
    if(p.effects.healReduction>now)h=Math.floor(h*(1-(p.effects.healReductionPercent||0)));
    h=Math.min(p.maxHp-p.hp,h);
    if(h>0&&p.hp>0){p.hp+=h;g.addDamageNumber(p.position.x,p.position.y-60,h,'heal')}
  }
  function hit(g,q,v,now){
    if(q.skill.code===SKILL_CODES.HIVE_NEEDLE){
      if(q.owner.id==='hive')collect(q.owner,now,2);

    }else if(!(v.effects.superArmor>now)&&!v.isExecuting){
      const x=q.owner.position.x,dx=v.position.x-x;
      if(Math.abs(dx)>60)v.position.x=x+Math.sign(dx)*60;
    }
  }
  function cast(g,side,s,now){
    const p=g.players[side],v=g.players[other(side)],a=state(p),x=p.position.x,dx=v.position.x-x;
    if(s.borrowed&&s.code===SKILL_CODES.HIVE_NEEDLE)s={...s,damage:s.damage+4};
    const front=dx*p.facing>=0&&Math.abs(dx)<=s.range;
    switch(s.code){
      case SKILL_CODES.HIVE_NEEDLE:case SKILL_CODES.RELIC_HOOK:
        g.gameState.projectiles.push({type:'trioShot',side,owner:p,sourceId:p.id,direction:p.facing,
          x,startX:x,y:p.position.y-30,startTime:now,damage:s.damage,speed:650,skill:{...s,speed:650}});break;
      case SKILL_CODES.RELIC_FLURRY:
        a.combo={dir:p.facing,start:now,next:0,s};break;
      case SKILL_CODES.HOUR_PRISON:
        a.sand={x:front&&!v.yangSwallowedBy?v.position.x:x+p.facing*s.range,start:now,s};break;
      case SKILL_CODES.HOUR_REWIND:{
        const old=a.history?.[0];
        if(old){
          heal(g,p,Math.min(18,old.hp-p.hp),now);
          if(!(p.effects.rooted>now)&&!g.isAdjudicatorMobilityLocked(side,now))
            p.position.x=Math.max(80,Math.min(g.canvasWidth-80,old.x));
        }
        a.reverse={x,to:p.position.x,start:now};
        if(Math.abs(dx)<=s.range&&!v.yangSwallowedBy)g.dealDamage(v,s.damage,side,{basicVisual:true});
        break;
      }
      case SKILL_CODES.HIVE_HATCH:
        if(Math.abs(dx)<=s.range&&!v.yangSwallowedBy){
          const r=g.dealDamage(v,s.damage,side,{basicVisual:true});
          if(r.damage&&!r.blocked&&!r.formBroken){
            a.hatch={start:now,left:a.until>now?a.eggs:0,next:now+350};
            a.eggs=0;
          }
        }break;
    }
  }
  function update(g,now){
    for(const side of ['player1','player2']){
      const p=g.players[side],v=g.players[other(side)];
      if(!p||!v)continue;
      if(p.hp<=0||v.hp<=0){delete p.trio;continue}
      if(p.id!=='hour'&&!p.trio)continue;
      const a=state(p);
      if(p.id==='hour'){
        const h=a.history??=[];
        if(!h.length||now-h[h.length-1].t>=100)h.push({x:p.position.x,hp:p.hp,t:now});
        while(h.length>1&&h[1].t<=now-3000)h.shift();
      }
      if(a.until<=now)a.eggs=0;
      if(a.reverse&&now-a.reverse.start>620)delete a.reverse;
      const f=a.combo,b=a.sand,j=a.hatch;
      if(f){
        if(p.effects.stunned>now||p.yangSwallowedBy||p.pinnedUntil>now)delete a.combo;
        else {
          while(f.next<6&&now-f.start>=f.next*145&&v.hp>0&&p.hp>0){
            f.next++;
            const dx=(v.position.x-p.position.x)*f.dir;
            if(dx<0||dx>f.s.range||v.yangSwallowedBy)continue;
            const r=g.dealDamage(v,f.s.damage,side,{basicVisual:true});
            if(r.damage&&!r.blocked&&!f.paid){
              heal(g,p,a.coins*3,now);a.coins=0;f.paid=true;
            }
            if(r.formBroken||p.effects.stunned>now){delete a.combo;break}
          }
          if(now-f.start>=900)delete a.combo;
        }
      }
      if(b&&now-b.start>=550){
        if(!b.fired&&Math.abs(v.position.x-b.x)<=64&&!v.yangSwallowedBy){
          const r=g.dealDamage(v,b.s.damage,side,{basicVisual:true});
          if(r.damage&&!r.blocked&&!r.formBroken&&v.hp>0&&!(v.effects.superArmor>now)){
            g.endDefend(other(side));g.interruptChannels(v,other(side));
            v.effects.stunned=Math.max(v.effects.stunned||0,now+1250);
          }
        }
        b.fired=true;if(now-b.start>1100)delete a.sand;
      }
      if(j){
        while(j.left&&now>=j.next&&v.hp>0){
          j.left--;j.next+=350;
          if(!v.yangSwallowedBy&&g.dealDamage(v,4,side,{basicVisual:true}).formBroken)j.left=0;
        }
        if(!j.left&&now>=j.next)delete a.hatch;
      }
    }
  }
  function oval(c,x,y,w,h,color,edge=ink){
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);
    if(color){c.fillStyle=color;c.fill()}c.strokeStyle=edge;c.lineWidth=2;c.stroke();
  }
  function line(c,x,y,X,Y,color,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function bug(c,x,y,t){
    const h=3+Math.abs(Math.sin(t/42))*9;
    for(const d of [-1,1])oval(c,x-4,y+d*h,9,4,'#fbc8ff');
    oval(c,x,y,10,6,'#833bae');oval(c,x+6,y,4,4,lime);
    line(c,x+10,y,x+19,y,lime,3);
  }
  function shot(c,q,now){
    c.save();c.translate(q.x,q.y);c.scale(q.direction,1);
    if(q.skill.code===SKILL_CODES.HIVE_NEEDLE)bug(c,0,0,now);
    else{
      for(let i=8;i<Math.abs(q.x-q.owner.position.x);i+=13)oval(c,-i,0,7,3,ink,gold);
      line(c,-10,0,10,0,ink,7);line(c,-10,0,10,0,gold,4);
      c.strokeStyle=ink;c.lineWidth=10;c.beginPath();c.arc(0,0,13,-2,2);c.stroke();
      c.strokeStyle=gold;c.lineWidth=6;c.stroke();
    }
    c.restore();
  }
  function clock(c,x,y,r,t){
    oval(c,x,y,r,r,'#10274999',gold);
    for(let i=0;i<12;i++){
      const k=i*Math.PI/6;
      line(c,x+Math.cos(k)*r,y+Math.sin(k)*r,x+Math.cos(k)*r*.76,y+Math.sin(k)*r*.76,gold);
    }
    line(c,x,y,x+r*Math.cos(t)*.75,y+r*Math.sin(t)*.75,cyan,3);
    line(c,x,y,x+r*Math.cos(t/3)*.55,y+r*Math.sin(t/3)*.55,gold,3);
  }
  function render(g,now){
    const c=g.ctx;
    for(const side of ['player1','player2']){
      const p=g.players[side],v=g.players[other(side)],a=p?.trio;
      if(!a||!v||p.yangSwallowedBy)continue;
      const x=p.position.x,y=p.position.y,b=a.sand,r=a.reverse,j=a.hatch;
      c.save();
      for(let i=0;i<a.coins;i++)oval(c,x-15+i*15,y+46,6,6,'#913853',gold);
      if(a.combo){
        const f=a.combo,t=(now-f.start)%145/145;
        c.save();c.translate(x,y-28);c.scale(f.dir,1);
        for(let i=0;i<3;i++){
          const z=(f.next-i+6)%6,dy=(z-2.5)*15,d=(1-i*.24)*(75+46*Math.sin(t*Math.PI));
          const elbow=d*.45,bend=dy*1.25;
          line(c,0,dy*.4,elbow,bend,ink,14);line(c,elbow,bend,d,dy,ink,14);
          line(c,0,dy*.4,elbow,bend,'#963c67',9);line(c,elbow,bend,d,dy,gold,8);
          oval(c,elbow,bend,7,7,ink,gold);
          oval(c,d,dy,12,10,'#963c67',gold);oval(c,d+9,dy,5,6,cyan);
        }c.restore();
      }
      if(a.history?.length){
        const X=a.history[0].x;
        clock(c,X,y+54,15,-now/430);
        line(c,X-5,y+47,X+5,y+47,gold,3);line(c,X-5,y+61,X+5,y+61,gold,3);
        line(c,X-5,y+47,X+5,y+61,gold);line(c,X+5,y+47,X-5,y+61,gold);
        if(Math.abs(X-x)>36)line(c,x,y+54,X,y+54,'#ffdf82aa');
      }
      if(b){
        const t=(now-b.start)/550;
        oval(c,b.x,y+24,64,11,'#f9a72e60',gold);
        if(t<1)clock(c,b.x,y-20,17+t*15,t*6);
        else{
          c.save();c.globalAlpha=Math.max(0,2-t);
          for(let i=-3;i<=3;i++){
            const X=b.x+i*17,h=140-Math.abs(i)*20;
            line(c,X,y+25,X+i*4,y+25-h,'#a5612c',17);
            line(c,X,y+25,X+i*4,y+25-h,gold,10);
          }
          clock(c,b.x,y-40,40,-t*5);c.restore();
        }
      }
      if(r){
        const t=(now-r.start)/620;
        c.save();c.globalAlpha=Math.max(0,1-t);
        for(let i=0;i<3;i++)line(c,r.x,y-60+28*i,r.to,y-60+28*i,cyan,4);
        clock(c,r.x,y-30,46+92*t,-t*9);clock(c,r.to,y-30,48,t*9);c.restore();
      }
      if(!v.yangSwallowedBy&&!(v.id==='venomscale'&&VenomScale.hidden(v,now))&&!(v.stephenSmokeInvisibleUntil>now)){
        if(a.eggs){
          const X=v.position.x,Y=v.position.y+49;
          line(c,X-22,Y+11,X+22,Y+11,ink,5);
          line(c,X-22,Y+11,X-22+44*(a.until-now)/6000,Y+11,lime,3);
          for(let i=0;i<3;i++){
            oval(c,X-15+i*15,Y,6,8,i<a.eggs?lime:'#37254a','#371653');
            if(i<a.eggs)oval(c,X-15+i*15,Y+1,2,3,'#5e2185');
          }
        }
        if(j){
          const t=(now-j.start)/114;
          for(let i=0;i<4;i++){
            const k=t+i*1.57,d=22+29*Math.abs(Math.cos(t));
            bug(c,v.position.x+Math.sin(k)*d,v.position.y-28+Math.cos(k)*d,now);
          }
        }
      }
      c.restore();
    }
  }
  return {collect,cast,hit,update,render,shot};
})();
