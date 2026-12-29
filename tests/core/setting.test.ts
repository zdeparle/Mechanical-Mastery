import {test} from 'node:test'
import assert from 'node:assert/strict'
import {unitChoices,convertQuantity} from '../../src/bank/units'
import {skills} from '../../src/course/catalog'
import {readSetting,magnitude} from '../../src/core/measurement'
import {loadRig} from '../../src/rigs'

test('A displayed stop can be copied with its unit to every compatible menu and to the inverse estimate',async t=>{
  let n=0
  for(const {id} of skills){
    const r=await loadRig(id)
    for(const c of r.controls.filter(c=>!c.options)){
      const options=unitChoices(c.unit)
      for(const from of options) for(const x of [c.min,c.max]){
        const text=magnitude(convertQuantity(x,c.unit,from),12)+' '+(from||'ratio')
        for(const selected of options){
          const parsed=readSetting(c,text,selected)
          assert.equal(parsed.value,x,id+' '+c.key+' '+text+' entered with '+selected)
          n++
        }
        assert.equal(readSetting(c,text).value,x)
      }
    }
  }
  t.diagnostic(n+' copied endpoint and menu combinations')
})

test('An explicit model value keeps all digits even if rounding another scale would select the stop',async()=>{
  const r=await loadRig('01-01')
  const c=r.controls.find(x=>x.key==='speed')!
  assert.equal(readSetting(c,'0.328083989501 ft/s').value,0.1)
  assert.equal(readSetting(c,'3.93700787402 ft/s','in/s').value,1.2)
  assert.equal(readSetting(c,'0.10000000000010799 m/s','in/s').value,0.10000000000010799)
  assert.equal(readSetting(c,'0.0999999999999048 m/s','ft/s').value,undefined)
  assert.equal(readSetting(c,'1.200000000001296 m/s','ft/s').value,undefined)
  assert.equal(readSetting(c,'0.3280839895009 ft/s').value,undefined)
  assert.equal(readSetting(c,'0.328083989502 ft/s').value,0.328083989502*0.3048)
  assert.equal(readSetting(c,'0.328083989501 kg','ft/s').value,undefined)
})

// Advance the IEEE 754 encoding by one representable number in a specified direction.
function adjacent(x:number,direction:number){
  if(x===0)return direction*Number.MIN_VALUE
  const value=new Float64Array([x])
  const bits=new BigUint64Array(value.buffer)
  bits[0]+=Math.sign(x)===direction?1n:-1n
  return value[0]
}

test('Unconverted decimal settings preserve the adjacent interior number and reject the exterior one',async t=>{
  let n=0
  for(const {id} of skills){
    const r=await loadRig(id)
    for(const c of r.controls.filter(c=>!c.options&&!c.integer)){
      for(const selected of unitChoices(c.unit))for(const dir of [-1,1]){
        const edge=dir===1?c.max:c.min
        const inside=adjacent(edge,-dir),outside=adjacent(edge,dir)
        const suffix=' '+(c.unit||'ratio')
        assert.equal(readSetting(c,String(inside)+suffix,selected).value,inside,id+' '+c.key+' inside')
        assert.equal(readSetting(c,String(outside)+suffix,selected).value,undefined,id+' '+c.key+' outside')
        assert.equal(readSetting(c,String(inside)).value,inside)
        assert.equal(readSetting(c,String(outside)).value,undefined)
        n+=4
      }
    }
  }
  t.diagnostic(n+' explicit and bare observations immediately inside and outside the stops')
})

test('Aliases use the matching scale and hand-entered positions need not land on a slider tick',async()=>{
  const rail=await loadRig('06-03')
  const c=rail.controls.find(c=>c.key==='position')!
  assert.equal(readSetting(c,'3.28083989501 feet','in').value,1)
  assert.equal(readSetting(c,'1000.000000001 mm','ft').value,undefined)
  const x=readSetting(c,'17.314159 cm','ft').value
  assert.equal(x,0.17314159)
  assert.notEqual(x,Math.round(x/c.step)*c.step)
  const run=rail.solve({...rail.defaults,position:x},1)
  const left=run.metrics.find(m=>m.label==='Pin reaction')!
  assert.ok(Math.abs(left.value-100*(1-x))<1e-12)
})
