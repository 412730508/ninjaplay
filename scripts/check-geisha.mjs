import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','geisha','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('geisha',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const kiss=()=>g.useSkill('player1','normal');
setup(300);kiss();step(615);assert.equal(hp-v.hp,4);assert.ok(v.charm);
const prev=v.position.x;
g.movePlayer('player2',1);g.startDefend('player2');g.useSkill('player2','normal');
assert.equal(v.position.x,prev);assert.equal(g.cooldowns.player2.normal,0);
assert.equal(g.attack('player2'),false);assert.equal(g.isPlayerDefending('player2'),false);
step(1000);assert.equal(v.position.x,prev-135);step(900);assert.equal(v.position.x,508);assert.equal(v.facing,-1);
assert.equal(p.hp,92);g.attack('player1');assert.equal(hp-v.hp,13);ult();
assert.equal(hp-v.hp,35);assert.ok(!v.charm);step(260);assert.equal(p.position.x,330);
kiss();ult();assert.ok(!p.farewell);assert.equal(g.gameState.projectiles.length,0);
setup(340);kiss();step(700);step(2200);assert.ok(!v.charm);assert.equal(v.position.x,508);assert.ok(g.attack('player2')!==false);
setup(341);kiss();step(900);assert.ok(!v.charm);assert.equal(hp,v.hp);
setup(-60);kiss();step(500);assert.equal(hp,v.hp);ult();assert.equal(hp,v.hp);
setup(220);kiss();step(460);p.position.x=800;step(200);assert.equal(v.facing,1);assert.equal(v.position.x,697);
setup(120);v.effects.superArmor=clock+3000;kiss();step(250);assert.ok(!v.charm);
setup(100);kiss();step(220);v.effects.superArmor=clock+2000;step(16);assert.ok(!v.charm);
setup(60);g.attack('player1');step(750);g.attack('player1');assert.equal(hp-v.hp,15);
step(2000);g.attack('player1');assert.equal(hp-v.hp,24);
setup(60);p.position.x=100;v.position.x=160;ult();step(300);assert.equal(hp-v.hp,16);assert.equal(p.position.x,80);
setup(200,'rei');g.useSkill('player2','ultimate');kiss();step(450);assert.ok(!v.spiritChargeStart);
g.fireJudgment('player2');assert.equal(p.hp,92);
setup(200,'geisha');g.useSkill('player2','normal');step(420);step(1200);assert.ok(p.charm);assert.equal(p.position.x,592);
g.resetGame();assert.ok(!p.charm&&!v.charm);
console.log('Charm: single hit, forced walk, input lock, expiry, reversal, armor, interruption, farewell, walls and P2 passed');
setup(50);
g.gameState.minions=[{x:470,hp:20,ownerSide:'player2'},{x:471,hp:20,ownerSide:'player2'}];
g.attack('player1');assert.equal(hp-v.hp,9);assert.deepEqual(g.gameState.minions.map(m=>m.hp),[20,20]);
v.position.x=850;clock+=750;g.attack('player1');assert.deepEqual(g.gameState.minions.map(m=>m.hp),[14,20]);
setup(300);g.gameState.minions=[{x:551,y:p.position.y,hp:10,ownerSide:'player2'}];
g.updateMinions=()=>{};kiss();step(750);assert.equal(v.hp,hp);assert.ok(!v.charm);
const handlers={},events={addEventListener(type,fn){handlers[type]=fn}};
vmGame.document=vmGame.window=events;
const key=(type,key,code,repeat=false)=>handlers[type]({key,code,repeat,preventDefault(){}});
for(const mode of ['a','b']){
 setup(100);g.canvas=events;g.setupEventListeners();g.setControlMode(mode);
 kiss();step(210);
 const keys=[['ArrowUp','ArrowUp'],['ArrowDown','ArrowDown'],mode==='a'?['4','Numpad4']:[',','Comma']];
 step(2150);
 for(const pair of keys)key('keydown',...pair);
 g.handleInput();step(60);
 for(const pair of keys)key('keydown',...pair,true);
 g.handleInput();assert.equal(g.cooldowns.player2.attack,0);assert.equal(g.cooldowns.player2.normal,0);
 assert.ok(!g.isPlayerDefending('player2'));
 for(const pair of keys)key('keyup',...pair);
 key('keydown','ArrowUp','ArrowUp');g.handleInput();assert.equal(g.cooldowns.player2.attack,clock);
}
vm.runInContext(readFileSync(new URL('../aiController.js',import.meta.url),'utf8'),vmGame);
const AI=vm.runInContext('AIController',vmGame);
setup(240);kiss();step(500);g.setAIController(new AI(g));
for(let i=0;i<120;i++)step(16);
assert.equal(v.position.x,508);assert.equal(p.hp,92);assert.equal(g.cooldowns.player2.attack,0);
console.log('Single-target attacks, projectile interception, buffered controls and CPU charm passed');
