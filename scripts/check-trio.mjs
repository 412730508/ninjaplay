import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let clock=100000;
const vmGame=vm.createContext({console,Date: class extends Date {static now(){return clock;}},
 requestAnimationFrame(){},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){}});
for(const name of ['characters','balance','talents','particleSystem','geisha','chaos','yomi','frost','venomScale','monk','werewolf','trio','mask','gameEngine']){
 vm.runInContext(readFileSync(new URL('../'+name+'.js',import.meta.url),'utf8'),vmGame);
}
const {NinjaGame}=vm.runInContext('({NinjaGame})',vmGame);
let g,p,v,start,hp;
function setup(id,dist=50){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters(id,'katon');
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const normal=()=>g.useSkill('player1','normal');
setup('relic',240);normal();step(420);assert.equal(hp-v.hp,8);assert.equal(v.position.x,510);
for(let i=0;i<3;i++){g.attack('player1');step(800)}
assert.equal(p.trio.coins,3);p.hp-=15;hp=v.hp;ult();step(900);
assert.equal(hp-v.hp,24);assert.equal(p.hp,p.maxHp-6);assert.equal(p.trio.coins,0);
setup('relic',230);v.effects.superArmor=clock+3000;normal();step(450);assert.equal(v.position.x,680);
setup('hour',200);normal();step(540);assert.equal(v.hp,hp);step(12);assert.equal(hp-v.hp,10);
assert.ok(v.effects.stunned>clock);step(1300);assert.ok(!(v.effects.stunned>clock));
setup('hour',230);normal();v.position.x+=80;step(600);assert.equal(v.hp,hp);
setup('hour',300);step(10);p.position.x=670;p.hp-=30;
for(let i=0;i<30;i++)step(100);
ult();assert.equal(p.position.x,450);assert.equal(p.hp,p.maxHp-12);assert.equal(hp-v.hp,12);
setup('hive');g.attack('player1');step(800);normal();step(150);
assert.equal(p.trio.eggs,3);hp=v.hp;ult();assert.equal(hp-v.hp,12);
for(let i=1;i<=3;i++){step(350);assert.equal(hp-v.hp,12+4*i)}
assert.equal(p.trio.eggs,0);
setup('hive',290);normal();step(510);assert.equal(p.trio.eggs,2);step(6100);assert.equal(p.trio.eggs,0);
setup('hour');normal();g.resetGame();assert.ok(!p.trio);
setup('katon',190);g.selectCharacters('katon','relic');
p=g.players.player1;v=g.players.player2;p.position.x=400;v.position.x=600;v.facing=-1;
g.useSkill('player2','normal');step(420);assert.equal(p.position.x,540);
console.log('Hook, armor, combo, coin heal, delayed stun, dodge, rewind, hatching, expiry and reset OK');
