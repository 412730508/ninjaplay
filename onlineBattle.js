// Only the host simulates a round. The guest renders bounded snapshots, never a
// second copy of the damage logic. All transmitted times are relative in ms.
const OnlineBattle=(()=>{
  const sides=['player1','player2'];
  const moves=['attack','normal','ultimate'];
  const timers=['stunned','slowed','rooted','casting','invulnerable','shielded','waterShieldActive','flameMark','wallSlowed'];
  const validAnimations=new Set(['idle','defend','attack','fujinBasicAttack','katonBasicAttack','stun',
    'suijinBasicAttack','windDash','windSlash','fireRush','fireBall','waterShield','waterDragon','thunderStep','thunderPunch']);
  const projectiles=['fireball','waterdragon'];
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const numbers=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(x=>Number.isFinite(x)&&Math.abs(x)<1000000);
  const dir=mask=>((mask>>1)&1)-(mask&1);
  class Round extends NinjaGame {
    constructor(canvas,ids,host){
      super();
      this.canvas=canvas;
      this.ctx=canvas.getContext('2d');
      this.selectCharacters(...ids);
      this.host=host;
      this.masks=[0,0];
      this.edges=[0,0];
      this.fx=[];
      this.previous=[0,0];
      this.blocked=[0,0];
      this.time=Date.now();
      this.jobs=new Map();
      this.nextJob=0;
      this.received=0;
      this.startCountdown();
    }
    // Run engine timers on match time. During reconnect no frames advance.
    // Keep the overrides synchronous and restore browser timers before any I/O.
    simulate(dt,draw){
      this.clockActive=true;this.time+=dt;
      const original={},now=Date.now;
      const schedule=(fn,ms,period=0)=>{
        const id=--this.nextJob;
        this.jobs.set(id,{fn,due:this.time+(ms||0),period});
        return id;
      };
      const cancel=id=>this.jobs.delete(id);
      const hooks={setTimeout:(fn,ms)=>schedule(fn,ms),setInterval:(fn,ms)=>schedule(fn,ms,ms||1),
        clearTimeout:cancel,clearInterval:cancel,requestAnimationFrame:fn=>schedule(()=>fn(performance.now()),1),
        cancelAnimationFrame:cancel};
      try{
        Date.now=()=>this.time;
        for(const k in hooks){original[k]=window[k];window[k]=hooks[k]}
        for(const [id,job] of this.jobs){
          if(job.due>this.time)continue;
          if(job.period)job.due+=job.period;else this.jobs.delete(id);
          job.fn();
        }
        draw();
      }finally{
        Date.now=now;
        Object.assign(window,original);
      }
    }
    // Bake scenery once. Environment particles, arena overrides and attacks
    // still run at match speed, independently of the video encoder.
    renderBackground(){
      const ult=this.gameState.azureUlt;
      if(ult.player1?.active||ult.player2?.active)return super.renderBackground();
      const prairie=mapSystem.currentMap==='grassland'&&mapSystem.prairie?.naturalWidth;
      if(!this.scenery||this.prairie!==prairie){
        this.prairie=prairie;
        const layer=this.scenery=document.createElement('canvas');
        layer.width=this.canvas.width;layer.height=this.canvas.height;
        const ctx=layer.getContext('2d');
        ctx.scale(layer.width/this.canvasWidth,layer.height/this.canvasHeight);
        mapSystem.renderBackground(ctx,this.canvasWidth,this.canvasHeight);
        particleSystem.setCurrentMap(mapSystem.currentMap);
      }
      this.ctx.drawImage(this.scenery,0,0,this.canvasWidth,this.canvasHeight);
    }
    // Online HUD and results belong to the room, not the local match.
    renderUI(){}
    renderSkillCooldowns(){}
    updateCooldownUI(){}
    executeSkill(side,skill){
      const p=this.players[side],x=p.position.x,d=p.facing;
      super.executeSkill(side,skill);
      if(this.video)return;
      const travel=p.position.x-x;
      const facing=skill.code===SKILL_CODES.THUNDER_STEP?Math.sign(travel)||d:d;
      this.fx.push([sides.indexOf(side),Number(skill.code===p.skills.ultimate.code),x,facing,travel]);
    }
    isCountdownBeforeGo(now=this.clockActive?this.time:Date.now()){
      return super.isCountdownBeforeGo(now);
    }
    input(i,mask){
      if(this.gameState.winner||this.isCountdownBeforeGo())return;
      this.edges[i]|=mask&~this.masks[i];
      this.masks[i]=mask;
    }
    tick(){
      const bind=this.getControlBindings();
      sides.forEach((s,i)=>{
        const raw=this.masks[i],pressed=this.skillPressed[s];
        this.blocked[i]&=raw;
        if(this.players[s].charm?.end>Date.now())this.blocked[i]|=(raw|this.edges[i])&60;
        const down=raw&~this.blocked[i],tap=this.edges[i]&~this.blocked[i];
        const released=this.previous[i]&(~down|tap);
        if(released&16){this.releaseStephenCharge(s);this.releaseYangCoffee(s)}
        if(released&32)this._tryReleaseJudgment(s);
        this.previous[i]=down|tap;
        const keys=i?['arrowleft','arrowright','arrowdown','arrowup']:['a','d','s','w'];
        keys.push(bind[s].normal,bind[s].ultimate);
        keys.forEach((k,j)=>{this.keys[k]=!!((down|tap)&(1<<j))});
        moves.forEach((move,j)=>{
          const bit=8<<j;
          if(!(down&bit)||tap&bit)pressed[move]=false;
        });
        if(tap&8)this.attackBufferUntil[s]=Date.now()+280;
        this.edges[i]=0;
      });
      this.handleInput();
      this.update(1000/60);
    }
    pack(){
      const now=Date.now(),g=this.gameState;
      const left=t=>Math.max(0,Math.round((t||0)-now));
      const actors=sides.map(s=>{
        const p=this.players[s],a=p.animation,b=a.basic,d=g.defending[s];
        return [a.current,[Math.round(p.position.x*10)/10,p.facing,p.hp,Math.round(a.frame*10)/10,
          b?now-b.start:-1,b?.duration||0,b?.step||0,b?.facing||p.facing,
          +d.active,d.direction||p.facing,left(d.cooldownUntil),left(p.windSlashRecastUntil),
          ...moves.map(k=>left(this.cooldowns[s][k]+(k==='attack'?p.attackSpeed:p.skills[k].cooldown))),
          ...timers.map(k=>left(p.effects[k])),p.waterShieldStoredDamage||0]];
      });
      const shots=g.projectiles.filter(q=>projectiles.includes(q.type)).slice(0,8).map(q=>[
        projectiles.indexOf(q.type),Math.round(q.x),q.y,q.direction,now-q.startTime,q.speed]);
      return {t:'state',actors,shots,fx:this.fx.splice(0,16),
        countdown:g.countdown?now-g.countdown.startedAt:-1,winner:sides.indexOf(g.winner)};
    }
    receive(msg,ping){
      const {actors,shots,fx,countdown,winner}=msg;
      if(!Array.isArray(actors)||actors.length!==2||
        !actors.every(a=>Array.isArray(a)&&typeof a[0]==='string'&&numbers(a[1],16+timers.length))||
        !Array.isArray(shots)||shots.length>8||!shots.every(q=>numbers(q,6)&&[0,1].includes(q[0]))||
        !Array.isArray(fx)||fx.length>16||!fx.every(v=>numbers(v,5)&&[0,1].includes(v[0])&&[0,1].includes(v[1]))||
        !Number.isFinite(countdown)||![-1,0,1].includes(winner))return;
      const now=Date.now(),g=this.gameState,lag=clamp(ping/2,0,100);
      this.received=now;
      g.countdown=countdown<0?null:{startedAt:now-countdown-lag,duration:3000,goDuration:700};
      g.winner=sides[winner]||null;
      sides.forEach((s,i)=>{
        const p=this.players[s],d=g.defending[s],[name,v]=actors[i];
        const [x,face,hp,frame,age,duration,step,facing,guard,guardDir,guardCd,recast]=v;
        p.netX=clamp(x,80,1320);
        if(Math.abs(p.position.x-p.netX)>55||g.winner)p.position.x=p.netX;
        p.facing=face===-1?-1:1;
        if(hp!==p.hp){
          this.addDamageNumber(p.netX,p.position.y,Math.abs(hp-p.hp),hp>p.hp?'heal':'normal');
          if(hp<p.hp)this.spawnCombatFlourish('basicHit',this.players[sides[1-i]],p);
        }
        p.hp=clamp(hp,0,p.maxHp);
        p.animation={current:validAnimations.has(name)?name:'idle',frame:clamp(frame,0,200)};
        if(age>=0&&duration>0)p.animation.basic={user:p.id,start:now-age-lag,duration,step,facing,reach:75};
        d.active=!!guard;d.direction=guardDir;d.cooldownUntil=now+guardCd;
        p.windSlashRecastUntil=recast?now+recast:0;
        p.windSlashRecastTarget=recast?this.players[sides[1-i]]:null;
        p.waterShieldStoredDamage=v[15+timers.length];
        moves.forEach((k,j)=>this.cooldowns[s][k]=v[12+j]?now+v[12+j]-(k==='attack'?p.attackSpeed:p.skills[k].cooldown):0);
        timers.forEach((k,j)=>p.effects[k]=v[15+j]?now+v[15+j]:0);
      });
      g.projectiles=shots.map(([kind,x,y,d,age,speed])=>({type:projectiles[kind],x,y,
        direction:d===-1?-1:1,startTime:now-age,speed:clamp(speed,0,2000)}));
      for(const [i,ult,x,d,travel] of fx){
        const p=this.players[sides[i]],skill=p.skills[ult?'ultimate':'normal'];
        particleSystem.createSkillEffect(skill.code,clamp(x,0,1400),550,d===-1?-1:1,
          {travel:clamp(travel*d,-1400,1400),aim:(this.players[sides[1-i]].position.x-x)*d});
      }
    }
    interpolate(dt,mask,ping){
      const age=Math.min(55,Date.now()-this.received);
      for(const s of sides){
        const p=this.players[s];
        if(p.netX===undefined)continue;
        const predict=s==='player2'&&!this.isCountdownBeforeGo()&&!this.isPlayerDefending(s)&&
          !(p.effects.stunned>Date.now()||p.effects.rooted>Date.now()||p.effects.casting>Date.now());
        const offset=predict?dir(mask)*p.moveSpeed*Math.min(90,ping+age+20)/1000:0;
        p.position.x+=(clamp(p.netX+offset,80,1320)-p.position.x)*(1-Math.exp(-dt/23));
      }
      for(const q of this.gameState.projectiles)q.x+=q.speed*q.direction*dt/1000;
      particleSystem.update(dt);
    }
  }
  return Round;
})();
