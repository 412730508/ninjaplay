import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

let now = 100000;
const context = vm.createContext({
  console, Path2D: class {}, Date: class extends Date { static now() { return now; } },
  setInterval: () => 1, clearInterval() {}, setTimeout: () => 1, clearTimeout() {}
});
for (const file of ['characters', 'balance', 'talents', 'particleSystem', 'signatureSkills', 'sustainedEffects', 'gameEngine']) {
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

function ground(game,time,detail=true) {
  calls=[]; depth=0;
  const count=particleSystem.particles.length;
  vm.runInContext('SignatureSkills',context).ground(game,time,detail);
  assert.equal(depth,0);
  assert.equal(particleSystem.particles.length,count);
  return calls;
}
const rock=setup('doton');
rock.useSkill('player1','normal');
assert.ok(rock.dealDamage(rock.players.player1,10,'player2').blocked);
assert.equal(draw(rock,now+45).length,0);
assert.ok(ground(rock,now+45).length);
assert.equal(ground(rock,now+420).length,0);
rock.useSkill('player1','ultimate');
assert.ok(ground(rock,now+540,false).length);
rock.resetGame();
assert.equal(ground(rock,now+45).length,0);

const cook=setup('stephen');
const chef=cook.players.player1;
chef.stephenForm='smoke'; chef.skills=chef.forms.smoke;
cook.useSkill('player1','normal');
assert.equal(ground(cook,now+400).length+draw(cook,now+400).length,0);
assert.ok(ground(cook,now+2500).length);
chef.effects.stunned=now+200;
cook.updateStephenSystems();
assert.equal(ground(cook,now+2500).length,0);

const capture=setup('yanghong');
const caster=capture.players.player1;
caster.yangWallet=80;
caster.facing=-1;
capture.useSkill('player1','ultimate');
assert.ok(draw(capture,now+200).length);
now+=320; capture.updateYangHongSystems();
assert.equal(caster.yangUltimate.pullX,130);
assert.ok(draw(capture,now+50,false).length);
caster.effects.stunned=now+100;
capture.updateYangHongSystems();
assert.ok(!caster.yangUltimate);
assert.ok(ground(capture,now+65).length);
assert.equal(ground(capture,now+280).length,0);
console.log('Jade block, quake reset, smoke visibility, reverse capture and release OK');
