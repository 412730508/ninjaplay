import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','werewolf','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('werewolf',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const bite=()=>g.useSkill('player1','normal');
setup(260);bite();step(120);
assert.equal(p.position.x,580);assert.equal(g.attack('player1'),false);
step(120);assert.equal(hp-v.hp,10);assert.equal(p.scentUntil,clock+4000);
p.hp=80;g.attack('player1');assert.equal(p.hp,84);assert.equal(hp-v.hp,17);
step(700);g.attack('player1');assert.equal(p.hp,84);
step(3400);g.attack('player1');assert.equal(p.hp,84);
step(700);v.hp=42;p.effects.healReduction=clock+500;p.effects.healReductionPercent=.5;
g.attack('player1');assert.equal(p.hp,86);
setup(261);bite();step(320);assert.equal(hp,v.hp);assert.equal(p.position.x,710);
bite();assert.ok(!p.wolfLeap);
setup(-100);p.facing=-1;bite();step(250);assert.equal(hp-v.hp,10);
setup(-50);p.position.x=90;p.facing=-1;v.position.x=200;bite();step(100);assert.equal(p.position.x,80);
setup(240);p.effects.rooted=clock+500;bite();assert.equal(g.cooldowns.player1.normal,0);
step(501);bite();step(60);p.effects.stunned=clock+500;step(100);assert.ok(!p.wolfLeap);assert.equal(p.effects.casting,0);
setup(310);v.hp=40;g.movePlayer('player1',1);assert.ok(Math.abs(p.position.x-455.568)<1e-6);
g.movePlayer('player1',-1);assert.ok(Math.abs(p.position.x-450.928)<1e-6);
for(const d of [-21,-20,165,350,351]){
 setup(d);ult();step(649);assert.equal(v.hp,hp);
 step(2001);const inside=d>=-20&&d<=350;
 assert.equal(hp-v.hp,inside?24:0);if(inside)assert.equal(v.effects.rooted-clock,650);
 step(500);ult();assert.ok(!p.wolfPack);
}
setup(120);ult();step(650);assert.equal(hp-v.hp,7);v.position.x=900;step(1000);
assert.equal(hp-v.hp,7);v.position.x=700;v.effects.superArmor=clock+1500;step(1000);
assert.equal(hp-v.hp,15);assert.ok(!(v.effects.rooted>clock));
setup(160);ult();bite();g.resetGame();step(1500);assert.ok(!p.wolfLeap&&!p.wolfPack);
g.selectCharacters('werewolf','werewolf',{player1:{primary:'wolf_scent',secondary:'wolf_trap'},player2:{primary:'wolf_stride',secondary:'wolf_territory'}});
p=g.players.player1;v=g.players.player2;p.position.x=400;v.position.x=690;
assert.equal(p.skills.normal.mark,6000);assert.equal(p.skills.ultimate.root,900);
assert.equal(v.skills.normal.range,300);assert.equal(v.skills.ultimate.radius,210);
g.useSkill('player2','normal');step(250);assert.equal(p.hp,90);assert.ok(v.scentUntil>clock&&!p.scentUntil);
console.log('Werewolf pounce, tracking, healing, walls, control, pack timing, escape, reset and P2 talents passed');
