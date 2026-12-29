import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

let now = 100000;
const context = vm.createContext({
  console, Date: class extends Date { static now() { return now; } },
  setInterval: () => 1, clearInterval() {}, setTimeout: () => 1, clearTimeout() {}
});
for (const file of ['characters', 'balance', 'talents', 'particleSystem', 'sustainedEffects', 'gameEngine']) {
  vm.runInContext(readFileSync(new URL('../' + file + '.js', import.meta.url), 'utf8'), context);
}
const { NinjaGame, SustainedEffects, particleSystem } = vm.runInContext('({ NinjaGame, SustainedEffects, particleSystem })', context);
let calls, depth;
const ctx = new Proxy({}, {
  get(target, key) {
    if (key in target) return target[key];
    return (...args) => {
      if (key === 'save') depth++;
      if (key === 'restore') depth--;
      if (key === 'arc' || key === 'ellipse') assert.ok(args[2] >= 0);
      assert.ok(args.every(v => typeof v !== 'number' || Number.isFinite(v)), String(key));
      if (key !== 'save' && key !== 'restore' && key !== 'translate') calls.push([key,...args]);
      if (key === 'createRadialGradient') return { addColorStop() {} };
    };
  }
});
function setup(id) {
  const game = new NinjaGame();
  game.selectCharacters(id, 'katon');
  for (const key of ['addCombatLog','addDamageNumber','addVisualEffect','triggerCameraShake','spawnCombatFlourish']) game[key] = () => {};
  game.ctx = ctx;
  game.players.player1.position.x = 360;
  game.players.player2.position.x = 490;
  return game;
}
function draw(game, time, detail = true) {
  calls = []; depth = 0;
  const count = particleSystem.particles.length;
  SustainedEffects.render(game, time, detail);
  assert.equal(depth, 0);
  assert.equal(particleSystem.particles.length, count);
  return calls;
}
for (const [id, slot, duration] of [
  ['suijin','normal',3000], ['doton','normal',2000], ['adjudicator','normal',1500],
  ['adjudicator','ultimate',6000], ['shamisen','ultimate',3000],
  ['azure_disciple','ultimate',3000], ['yanghong','normal',2000], ['gladiator','normal',3000],
  ['stephen','ultimate',5000], ['scorpion','ultimate',3000], ['warlock','ultimate',3000]
]) {
  const game = setup(id);
  game.useSkill('player1',slot);
  const mid = draw(game, now + 840);
  assert.ok(mid.length, id + ' needs an effect after the opening');
  assert.notDeepEqual(mid, draw(game, now + 1090), id + ' effect must animate');
  assert.ok(draw(game, now + duration - 100, false).length, id + ' missing in reduced detail');
  assert.equal(draw(game, now + duration + 1).length, 0, id + ' did not expire');
  game.resetGame();
  assert.equal(draw(game, now + 300).length, 0, id + ' persisted across rounds');
}
const song = setup('shamisen');
song.useSkill('player1','ultimate');
song.players.player1.effects.stunned = now + 500;
song.updateShamisenSystems(16);
assert.equal(draw(song, now + 150).length, 0);
const shield = setup('suijin');
shield.useSkill('player1','normal');
const before = draw(shield,now + 90);
shield.dealDamage(shield.players.player1,10,'player2');
assert.notDeepEqual(before,draw(shield,now + 90));
shield.players.player1.yangSwallowedBy = 'player2';
assert.equal(draw(shield,now + 100).length,0);
shield.resetGame();
assert.equal(draw(shield,now + 130).length,0);
console.log('Sustained effects: motion, reduced detail, expiry, interruption, shield impact, capture and reset OK');
