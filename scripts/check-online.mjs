import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
let now=100000;
const box=vm.createContext({console,Date:class extends Date{static now(){return now}},
 setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){}});
for(const file of ['venomScale','trio','mask','geisha','chaos','frost','yomi','werewolf','monk','characters','balance','talents','particleSystem','gameEngine','onlineBattle']){
 vm.runInContext(readFileSync(new URL('../'+file+'.js',import.meta.url),'utf8'),box);
}
const Round=vm.runInContext('OnlineBattle',box);
const round=(ids,host)=>new Round({getContext(){return {}}},ids,host);
const ids=['fujin','katon','suijin','raijin'];
for(const a of ids)for(const b of ids){
 const host=round([a,b],true),guest=round([a,b],false);
 const p=host.players.player1,v=host.players.player2;
 const sync=()=>guest.receive(JSON.parse(JSON.stringify(host.pack())),22);
 const step=()=>{now+=17;host.tick();sync()};
 host.input(0,2);step();assert.equal(p.position.x,150);
 now+=3100;host.input(0,2);host.input(1,1);step();
 assert.ok(p.position.x>150&&v.position.x<1250);
 host.input(0,0);host.input(1,0);step();
 const x=v.position.x;step();assert.equal(v.position.x,x);
 p.position.x=600;v.position.x=650;
 const hp=p.hp;
 host.input(1,8);host.input(1,0);step();
 assert.ok(p.hp<hp);assert.equal(guest.players.player1.hp,p.hp);
 assert.equal(guest.players.player2.animation.basic.step,0);
 host.input(0,4);step();assert.equal(guest.isPlayerDefending('player1'),true);
 host.input(0,0);step();assert.equal(guest.isPlayerDefending('player1'),false);
 host.input(1,16);host.input(1,0);step();
 assert.ok(guest.cooldowns.player2.normal>0);
 const prev=guest.players.player1.hp;
 guest.receive({...host.pack(),actors:[['idle',[Number.NaN]]]},0);
 assert.equal(guest.players.player1.hp,prev);
 host.gameState.winner='player2';sync();assert.equal(guest.gameState.winner,'player2');
}
console.log('Online: 16 matchups, countdown, both directions, tap, guard, cooldowns, invalid snapshot and winner passed.');

box.window=box;
const fighters=vm.runInContext('Object.keys(characters)',box);
assert.equal(fighters.length,35);
for(const id of fighters){
 const g=round([id,'katon'],true);
 assert.equal(g.players.player1.id,id);
}
const battle=round(['stephen','adjudicator'],true);
const originalNow=box.Date.now,originalTimeout=box.setTimeout;
let fires=0;
battle.simulate(100,()=>box.setTimeout(()=>fires++,200));
now+=20000; // Lost connection. Wall-clock time must not advance the match.
battle.simulate(199,()=>{});
assert.equal(fires,0);
assert.ok(battle.isCountdownBeforeGo());
battle.simulate(2702,()=>{});
assert.equal(fires,1);
assert.ok(!battle.isCountdownBeforeGo());
assert.throws(()=>battle.simulate(1,()=>{throw Error('abort')}),/abort/);
assert.equal(box.Date.now,originalNow);
assert.equal(box.setTimeout,originalTimeout);
const releases=[];
battle.handleInput=battle.update=()=>{};
battle.releaseStephenCharge=s=>releases.push(s);
battle._tryReleaseJudgment=s=>releases.push(s);
battle.input(0,16);battle.input(0,0);battle.input(1,32);
battle.tick();battle.tick();battle.input(1,0);battle.tick();battle.tick();
assert.deepEqual(releases,['player1','player2']);
console.log('Online: full roster, suspended clock, timer cleanup and charge releases passed.');

let paints=0,blits=0,overrides=0;
box.document={createElement:()=>({getContext:()=>({scale(){}})})};
box.mapSystem={currentMap:'grassland',prairie:{naturalWidth:0},renderBackground(){paints++}};
box.particleSystem={setCurrentMap(){}};
battle.canvas.width=1024;battle.canvas.height=512;
battle.ctx={drawImage(){blits++},fillRect(){overrides++}};
battle.renderBackground();
box.mapSystem.prairie.naturalWidth=1400;
for(let i=0;i<60;i++)battle.renderBackground();
assert.equal(paints,2);
assert.equal(blits,61);
battle.gameState.azureUlt.player1={active:true};
battle.renderBackground();
assert.equal(overrides,1);
console.log('Online: scenery reuse, delayed image and ultimate background passed.');
