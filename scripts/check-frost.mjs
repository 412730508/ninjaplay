import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','frost','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('frost',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const seal=()=>g.useSkill('player1','normal');
setup();g.attack('player1');assert.equal(hp-v.hp,4);
step(700);g.attack('player1');step(499);assert.equal(hp-v.hp,8);
step(1);assert.equal(hp-v.hp,11);step(700);assert.equal(hp-v.hp,14);
setup(300);seal();step(359);assert.equal(hp,v.hp);step(1);assert.equal(hp-v.hp,3);
assert.equal(v.effects.slowMultiplier,.65);
const x=v.position.x;g.movePlayer('player2',1);
assert.ok(Math.abs(v.position.x-x-v.moveSpeed*.016*.65)<.001);
step(1599);assert.equal(hp-v.hp,3);step(1);assert.equal(hp-v.hp,11);
assert.ok(!(v.effects.stunned>clock));assert.ok(!(v.effects.slowed>clock));
setup(301);seal();step(600);assert.equal(v.hp,hp);
setup(-200);seal();step(400);assert.equal(v.hp,hp);
setup(60);seal();step(80);g.attack('player1');step(1600);
assert.equal(hp-v.hp,18);assert.equal(v.effects.stunned-clock,800);
assert.equal(g.attack('player2'),false);step(800);assert.ok(!(v.effects.stunned>clock));
setup(250);ult();step(1399);assert.equal(v.hp,hp);step(1);assert.equal(hp-v.hp,4);
assert.equal(v.effects.stunned-clock,1150);step(1000);assert.equal(hp-v.hp,19);
step(160);assert.ok(!(v.effects.stunned>clock));assert.ok(g.gameState.frost.every(a=>a.kind==='shards'));
step(171);assert.ok(!g.gameState.frost);
setup(200);ult();v.position.x=811;step(1400);step(1000);assert.equal(v.hp,hp);
setup(360);ult();step(2600);assert.equal(hp-v.hp,19);assert.ok(!(v.effects.stunned>clock));
setup(130);v.effects.superArmor=clock+3000;seal();step(200);assert.ok(!(v.effects.slowed>clock));
ult();step(1400);assert.ok(!(v.effects.stunned>clock));
setup();seal();ult();g.attack('player1');g.resetGame();step(3000);assert.ok(!g.gameState.frost);
setup(50,'frost');g.attack('player1');g.attack('player2');step(1200);
assert.equal(p.maxHp-p.hp,7);assert.equal(hp-v.hp,7);
console.log('Frost independent hits, range, slow, combo freeze, delayed clock, escape, armor, reset and mirror passed');
