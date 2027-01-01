import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','yomi','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('yomi',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const hook=()=>g.useSkill('player1','normal');
function enter(){ult();step(399);assert.equal(v.hp,hp);step(1);assert.ok(g.gameState.hell);step(600)}
setup(320);hook();step(320);assert.equal(v.hp,hp-9);step(273);assert.equal(v.position.x,510);
g.attack('player1');assert.equal(v.hp,hp-18);step(750);g.attack('player1');assert.equal(v.hp,hp-24);
setup(-200);p.facing=-1;hook();step(210);step(260);assert.equal(v.position.x,390);
setup(321);hook();step(350);assert.equal(v.hp,hp);hook();assert.ok(!p.soulCast);
setup(210);hook();step(220);step(260);step(3001);g.attack('player1');assert.equal(hp-v.hp,15);
setup(211);ult();step(600);assert.ok(!g.gameState.hell);assert.equal(v.hp,hp);
setup(210);enter();assert.equal(v.hp,hp-12);step(999);assert.equal(v.hp,hp-12);
step(1);assert.equal(v.hp,hp-16);step(4000);assert.equal(v.hp,hp-32);assert.ok(!g.gameState.hell);
setup(100);enter();g.dealDamage(p,19,'player2');assert.equal(g.gameState.hell.left,1);
g.dealDamage(p,1,'player2');assert.ok(!g.gameState.hell);step(5000);assert.equal(v.hp,hp-12);
setup(100);enter();g.resetGame();assert.ok(!g.gameState.hell);
setup(100);v.effects.superArmor=clock+3000;hook();step(350);assert.equal(v.position.x,550);ult();step(610);assert.ok(!g.gameState.hell);
setup(100);ult();p.effects.stunned=clock+1000;step(300);assert.ok(!p.soulCast);
for(const realm of [false,true]){
 setup(100,'rei');if(realm)enter();v.hp=40;
 g.useSkill('player2','normal');for(let i=0;i<12;i++)step(16);
 assert.equal(v.hp,44);assert.equal(g.gameState.hell?.left,realm?5:undefined);
 setup(100,'rei');if(realm)enter();v.hp=40;
 g.useSkill('player2','ultimate');clock+=2000;g.fireJudgment('player2');
 assert.equal(v.hp,55);assert.equal(g.gameState.hell?.left,realm?20-(p.maxHp-p.hp):undefined);
}
console.log('Yomi hook, attack bonus, escape, arena, reset, armor and unchanged spirit healing passed');
