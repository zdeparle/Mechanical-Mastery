import {test} from 'node:test'
import assert from 'node:assert/strict'
import {original,shoot,choose,passes,diagnosis,lens,restricted} from '../../src/core/take'
test('the director needs the actual center shot, even if the limit is met near a foot',()=>{
  assert.equal(original.prediction,'')
  const moved=shoot(choose(original,'move'))
  assert.ok(!passes(moved.last!));assert.match(diagnosis(moved.last!),/center mark/)
  assert.ok(!passes({...moved.last!,position:.02,edge:true}))
  const flip=shoot(choose(moved,'flip'))
  assert.match(diagnosis(flip.last!),/swapped/)
  assert.equal(lens(flip.edge,flip.position).sag,lens(false,.5).sag)
  const rotated=shoot(choose(flip,'turn'))
  assert.ok(passes(rotated.last!))
  assert.equal(rotated.firstTrial?.idea,'move')
  assert.equal(rotated.previous.length,3)
  assert.ok(rotated.showedWhy)
})
test('a height of 24 mm binds but a trial of one short section cannot prove infeasibility',()=>{
  const t=restricted(24)
  assert.equal(t.possible,false);assert.equal(t.passes,false)
  assert.ok(Math.abs(t.best.sag-3.125/5.76)<1e-9)
  assert.ok(t.minH>24&&t.minH<26)
  assert.ok(t.flange.sag<.50)
  assert.equal(t.flange.area,400)
  assert.ok(restricted(24,.55).possible)
  assert.throws(()=>restricted(25))
})
