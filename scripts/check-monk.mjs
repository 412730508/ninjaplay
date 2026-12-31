import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','monk','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('monk',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const fist=()=>g.useSkill('player1','normal');
for(const [dist,expected] of [[0,50],[100,43],[200,36],[300,29],[400,22],[500,15],[501,0],[-10,0]]) {
 for(const dt of [17,205]) {
  setup(dist);ult();step(499);
  assert.equal(v.hp,hp);
  g.movePlayer('player1',1);assert.equal(p.position.x,450);
  assert.equal(g.attack('player1'),false);
  fist();assert.equal(g.cooldowns.player1.normal,0);
  for(let elapsed=0;elapsed<3400;elapsed+=dt)step(dt);
  assert.equal(hp-v.hp,expected,'wave '+dist);
  assert.equal(p.templeCast,undefined);
  if(dist===100)assert.ok(v.position.x>550);
  ult();assert.equal(p.templeCast,undefined);
 }
}
setup(150);fist();step(140);assert.equal(hp-v.hp,12);
assert.equal(v.effects.stunned-clock,1750);assert.equal(v._knockupAnim.duration,1750);
step(1800);fist();assert.equal(p.templeCast,undefined);
setup(151);fist();step(150);assert.equal(v.hp,hp);
setup(60);p.hp=32;g.attack('player1');assert.equal(hp-v.hp,7);
step(700);p.hp=31;g.attack('player1');assert.equal(hp-v.hp,15);
setup(400);ult();step(100);g.dealDamage(p,7,'player2');assert.equal(p.hp,98);
step(1500);
g.createProjectile(v,v.skills.normal,'fireball');
g.createProjectile(p,p.skills.normal,'fireball');
g.gameState.projectiles[0].x=575;
step(16);assert.equal(g.gameState.projectiles.length,1);
assert.equal(g.gameState.projectiles[0].owner,p);
setup(200);p.position.x=700;p.facing=-1;v.position.x=500;ult();step(3900);
assert.equal(hp-v.hp,36);assert.ok(v.position.x<500);
console.log('Monk wave distances, push, blocking, cooldowns, lock, knockup and passive passed');

setup(350,'ranger');ult();step(1450);
const pending=[];
vmGame.setTimeout=fn=>pending.push(fn);
v.effects.snowballBuff=clock+1000;v.effects.snowballCharges=1;
g.dealDamage(p,4,'player2');
const snow=g.gameState.effects.find(f=>f.type==='snowball_fly');
step(190);assert.ok(snow.blocked);
pending.forEach(fn=>fn());assert.equal(p.hp,101);
g.selectCharacters('monk','monk',{
 player1:{primary:'monk_reach',secondary:'monk_focus'},player2:{primary:'monk_force',secondary:'monk_flow'}
});
assert.equal(g.players.player1.skills.normal.range,175);
assert.equal(g.players.player1.skills.ultimate.charge,350);
assert.equal(g.players.player2.skills.normal.damage,14);
assert.equal(g.players.player2.skills.ultimate.cooldown,20000);
console.log('Monk snowball interception and talent choices passed');
