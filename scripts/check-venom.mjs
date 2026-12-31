import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','venomScale','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame,VenomScale:V}=vm.runInContext('({NinjaGame,VenomScale})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('venomscale',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');
const acid=()=>g.useSkill('player1','normal');
setup(125); acid(); step(250);
assert.equal(hp-v.hp,6);assert.equal(g.gameState.acidPools.length,1);
for(let i=1;i<=5;i++){step(1000);assert.equal(hp-v.hp,6+i);}
assert.equal(v.effects.corrosion,undefined);assert.equal(g.gameState.acidPools.length,0);
setup(440);acid();step(500);assert.equal(g.gameState.acidPools[0].x,700);
v.position.x=759;step(3000);assert.equal(hp-v.hp,3);
setup(200);p.facing=-1;p.position.x=100;acid();step(100);
assert.equal(g.gameState.acidPools[0].x,80);
setup(65);acid();step(160);assert.equal(g.dealDamage(v,7,'player1').damage,8);
step(1000);g.cooldowns.player1.normal=0;acid();step(160);step(5000);
assert.equal(hp-v.hp,6+8+1+7+5);
setup();step(2999);assert.ok(!V.hidden(p,clock));
g.movePlayer('player1',1);step(1);assert.ok(V.hidden(p,clock));
step(1000);assert.ok(!V.hidden(p,clock));assert.ok(V.cold(p,clock));
step(150);assert.ok(V.hidden(p,clock));
g.attack('player1');assert.equal(hp-v.hp,14);assert.ok(!V.cold(p,clock));
step(3000);v.position.x=900;g.attack('player1');v.position.x=500;
step(650);g.attack('player1');assert.equal(hp-v.hp,21);
step(3000);g.dealDamage(p,3,'player2',{isDamageOverTime:true});assert.ok(!V.cold(p,clock));
step(2999);assert.ok(!V.cold(p,clock));step(1);acid();assert.ok(!V.cold(p,clock));
setup(170);p.hp=51;ult();assert.equal(p.hp,51);
assert.deepEqual([p.attackDamage,p.attackSpeed,p.moveSpeed,g.getCollisionScale(p)],[9,550,364,1.4]);
assert.equal(g.dealDamage(p,7,'player2').damage,7);
p.effects.stunned=clock+2000;step(30);assert.equal(p.effects.stunned,0);
ult();step(135);assert.equal(hp-v.hp,8);assert.ok(v.pinnedUntil>clock);
assert.equal(g.attack('player2'),false);
for(let i=1;i<=3;i++){step(250);assert.equal(hp-v.hp,8+3*i);}
step(250);assert.ok(!v.pinnedUntil&&p.predator&&!p.hunt);
ult();assert.ok(!p.hunt);assert.equal(g.cooldowns.player1.ultimate,start);
step(start+6000-clock);assert.deepEqual([p.attackDamage,p.attackSpeed,p.moveSpeed,g.getCollisionScale(p)],[7,650,280,1]);
assert.ok(!V.cold(p,clock));step(3000);assert.ok(V.cold(p,clock));ult();assert.ok(!p.predator);
setup(500);ult();ult();step(300);assert.equal(p.position.x,750);ult();assert.ok(!p.hunt);
setup(200);p.position.x=100;p.facing=-1;ult();ult();step(300);assert.equal(p.position.x,80);
g.resetGame();assert.ok(!p.predator&&!p.hunt);assert.equal(p.attackDamage,7);
setup(120,'venomscale');g.useSkill('player2','ultimate');g.useSkill('player2','ultimate');step(100);
assert.equal(p.hp,77);step(1000);assert.equal(p.hp,68);
console.log('Venom Scale: damage, pools, walls, refresh, invisibility, attacks, armor, suppression, cooldown and mirror OK');
setup(50);g.startCountdown(3000);step(3200);assert.ok(!V.cold(p,clock));
step(2800);assert.ok(V.cold(p,clock));g.applyDirectHpLoss(p,1);
assert.equal(p.coldSince,clock);
step(3000);ult();step(5900);assert.ok(!V.cold(p,clock));
ult();step(90);step(1000);assert.equal(hp-v.hp,17);assert.ok(!p.predator&&!p.hunt);
setup(120);g.gameState.talentBarriers=[{owner:v,x:510,y:550,width:40,hitsRemaining:1,expiresAt:clock+1000}];
acid();step(400);assert.equal(v.hp,hp);assert.ok(!v.effects.corrosion);
assert.equal(g.gameState.talentBarriers[0].hitsRemaining,0);
setup(200);acid();g.resetGame();step(2000);assert.equal(g.gameState.acidPools.length,0);
assert.equal(g.gameState.projectiles.length,0);
setup(120);g.selectCharacters('venomscale','venomscale',{
 player1:{primary:'acid_reach',secondary:'scale_stride'},player2:{primary:'acid_basin',secondary:'scale_armor'}
});
assert.equal(g.players.player1.skills.normal.range,280);
assert.equal(g.players.player1.skills.ultimate.range,330);
assert.equal(g.players.player2.skills.normal.radius,75);
assert.equal(g.players.player2.skills.ultimate.armor,1750);
console.log('Countdown, end-of-form leap, barriers, reset, and tournament choices OK');
