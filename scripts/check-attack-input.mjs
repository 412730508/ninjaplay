import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

let now = 100000;
const handlers = {};
const events = { addEventListener: (type, fn) => { handlers[type] = fn; } };
const context = vm.createContext({
  console, window: events, document: events, Date: class extends Date { static now() { return now; } },
  setInterval: () => 1, clearInterval() {}, setTimeout: () => 1, clearTimeout() {}
});
for (const name of ['characters', 'balance', 'talents', 'particleSystem', 'venomScale', 'monk', 'werewolf', 'frost', 'chaos', 'trio', 'mask', 'gameEngine']) {
  vm.runInContext(readFileSync(new URL('../' + name + '.js', import.meta.url), 'utf8'), context);
}
const { NinjaGame, characters } = vm.runInContext('({NinjaGame, characters})', context);
const down = (key,code,repeat=false) => handlers.keydown({key,code,repeat,preventDefault() {}});
const up = (key,code) => handlers.keyup({key,code,preventDefault() {}});
const tap = (key='w',code='KeyW') => { down(key,code); up(key,code); };
function match(a='katon',b='ranger') {
  const g = new NinjaGame();
  g.selectCharacters(a,b);
  g.canvas = events;
  g.setupEventListeners();
  for (const key of ['addCombatLog','addDamageNumber','addVisualEffect','triggerCameraShake']) g[key] = () => {};
  g.players.player1.position.x=250;
  g.players.player2.position.x=950;
  return g;
}
for (const id of Object.keys(characters)) {
  const g = match(id,id);
  g.setControlMode('b');
  tap('Process','KeyW'); tap('ArrowUp','ArrowUp');
  g.handleInput();
  const start=now;
  for (const side of ['player1','player2']) assert.equal(g.cooldowns[side].attack,start,id);
  const interval=g.attackInterval('player1',now);
  now+=interval-190;
  tap(); tap('ArrowUp','ArrowUp');
  g.handleInput();
  now+=189; g.handleInput();
  for (const side of ['player1','player2']) assert.equal(g.cooldowns[side].attack,start,id+' fired early');
  now+=10; g.handleInput();
  for (const side of ['player1','player2']) assert.equal(g.cooldowns[side].attack,now,id+' dropped tap');
  now+=interval+50; g.handleInput();
  for (const side of ['player1','player2']) assert.equal(g.cooldowns[side].attack,now-interval-50,id+' repeated tap');
}
const g=match();
tap(); now+=205; g.handleInput();
assert.equal(g.cooldowns.player1.attack,now);
const start=now;
now+=20; tap(); now+=700; g.handleInput();
assert.equal(g.cooldowns.player1.attack,start,'stale tap');
down('s','KeyS'); g.handleInput(); assert.ok(g.isPlayerDefending('player1'));
up('s','KeyS'); tap(); g.handleInput();
assert.equal(g.cooldowns.player1.attack,now,'release guard');
now+=800; tap(); handlers.blur(); g.handleInput();
assert.notEqual(g.cooldowns.player1.attack,now);
tap(); g.startCountdown(100); now+=150; g.handleInput();
assert.notEqual(g.cooldowns.player1.attack,now);
g.players.player1.effects.stunned=now+120;
tap(); g.handleInput(); assert.notEqual(g.cooldowns.player1.attack,now);
now+=120; g.handleInput(); assert.equal(g.cooldowns.player1.attack,now);
const ranger=g.players.player2;
ranger.rangerAmmo=1;
tap('ArrowUp','ArrowUp'); g.handleInput();
const ready=ranger.rangerReloadUntil;
assert.equal(g.attackInterval('player2',now),ready-now);
now=ready-180; tap('ArrowUp','ArrowUp'); g.handleInput();
assert.equal(ranger.rangerAmmo,0);
now=ready; g.handleInput();
assert.equal(ranger.rangerAmmo,ranger.ammoMax-1);
assert.equal(ranger.rangerReloadUntil,0);
assert.equal(g.cooldowns.player2.attack,ready);
console.log('Both sides, all characters, IME, dropped frames, buffer expiry, guard release, blur, countdown, stun and reload OK');
const hold=match();
down('w','KeyW'); hold.handleInput();
const first=hold.cooldowns.player1.attack;
now+=1000;
down('w','KeyW',true); hold.handleInput();
assert.equal(hold.cooldowns.player1.attack,first,'repeat should not retrigger');
up('w','KeyW');
down('w','KeyW'); hold.handleInput();
assert.equal(hold.cooldowns.player1.attack,now);
now+=1000;
down('w','KeyW'); hold.handleInput();
assert.equal(hold.cooldowns.player1.attack,now,'fresh press after lost keyup');
up('w','KeyW');
hold.aiController={enabled:true,aiPlayerId:'player2'};
tap('ArrowUp','ArrowUp'); hold.handleInput();
assert.equal(hold.cooldowns.player2.attack,0);
console.log('Single press, OS repeat, lost release and CPU input isolation OK');
