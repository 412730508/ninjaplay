import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','chaos','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('chaos',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const cast=()=>g.useSkill('player1','normal');
const cards=['blade','heart','wing'];
for(const enemy of ['adjudicator','katon']){
 setup(60,enemy);p.hp=80;
 assert.deepEqual([...p.chaosHand].sort(),cards);
 for(let k=0;k<3;k++){g.attack('player1');step(720)}
 assert.equal(hp-v.hp,21);assert.equal(p.hp,83);assert.deepEqual([...p.chaosHand].sort(),cards);
 setup(200,enemy);const next=p.chaosHand[0];g.attack('player1');assert.equal(next,p.chaosHand[0]);
 cast();step(300);assert.equal(hp-v.hp,7);step(300);assert.equal(hp-v.hp,7);
 step(600);assert.equal(hp-v.hp,12);assert.equal(g.gameState.projectiles.length,0);
 cast();assert.equal(g.gameState.projectiles.length,0);
 setup(100,enemy);p.hp=80;const hand=[...p.chaosHand];ult();step(649);assert.equal(hp,v.hp);
 step(2351);assert.equal(hp-v.hp,24);assert.equal(p.hp,83);assert.deepEqual([...p.chaosHand],hand);
 assert.ok(!p.trinity);ult();assert.ok(!p.trinity);
}
setup(60);p.chaosHand=['wing','heart','blade'];g.attack('player1');
const x=p.position.x;g.movePlayer('player1',1);assert.ok(Math.abs(p.position.x-x-5.6)<.001);
step(1501);const xx=p.position.x;g.movePlayer('player1',1);assert.ok(Math.abs(p.position.x-xx-4.48)<.001);
setup(130);cast();step(520);p.position.x=650;step(800);assert.equal(hp-v.hp,7);
setup(-200);p.facing=-1;cast();step(1600);assert.equal(hp-v.hp,12);
setup(321);cast();step(1500);assert.equal(hp-v.hp,0);
setup(100);cast();ult();g.resetGame();assert.ok(!p.trinity);assert.equal(g.gameState.projectiles.length,0);
setup(60,'adjudicator');g.useSkill('player2','normal');g.attack('player1');assert.equal(hp,v.hp);assert.ok(p.hp<p.maxHp);
setup(120,'chaos');g.useSkill('player2','ultimate');step(3000);assert.equal(p.maxHp-p.hp,24);
setup(120);ult();const f=p.trinity.phase;p.position.x=1100;step(650);assert.equal(hp-v.hp,f.card==='blade'?10:7);
console.log('Chaos deck, heal, speed, whiff, return, dodge, mirror, equal matchup damage, parry, reset and cooldowns passed');
