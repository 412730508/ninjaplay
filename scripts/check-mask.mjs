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
function setup(dist=50,id='katon'){
 clock+=30000;start=clock;
 g=new NinjaGame();g.selectCharacters('mask',id);
 for(const method of ['addCombatLog','triggerCameraShake','addVisualEffect','updateCooldownUI','addDamageNumber'])g[method]=()=>{};
 p=g.players.player1;v=g.players.player2;
 p.position.x=450;v.position.x=450+dist;hp=v.hp;
}
function step(ms){clock+=ms;g.update(ms);}
const ult=()=>g.useSkill('player1','ultimate');

const roster=vm.runInContext('Object.keys(characters)',vmGame);
for(const id of roster){
 setup(100,id);p.hp-=12;
 const base=p.hp;
 ult();assert.equal(p.maskForm?.id,id,id);assert.equal(p.hp,base+5);
 const cd=g.cooldowns.player1.ultimate;
 step(550);ult();assert.ok(p.maskForm.spent,id);
 assert.equal(g.cooldowns.player1.normal,0,id);
 assert.equal(g.cooldowns.player1.ultimate,cd,id);
 for(let n=0;n<66;n++)step(100);
 assert.ok(!p.maskForm,id);assert.equal(p.id,'mask');
}
setup(271);ult();assert.ok(!p.maskForm);
setup(50);
for(let i=0;i<3;i++){g.attack('player1');step(810)}
assert.equal(p.wisps,2);
hp=v.hp;g.useSkill('player1','normal');step(220);
assert.equal(hp-v.hp,15);assert.equal(p.wisps,0);assert.ok(!v.charm);
setup(160,'geisha');ult();step(600);ult();ult();
assert.equal(g.gameState.projectiles.length,1);step(400);assert.ok(v.charm);
console.log('Mask tests passed:',roster.length);
