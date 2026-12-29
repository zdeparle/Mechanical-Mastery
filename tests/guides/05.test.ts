import {test} from 'node:test'
import assert from 'node:assert/strict'
import guides from '../../src/course/guides/05'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

function near(actual:number,wanted:number,tolerance=1e-8){
  assert.ok(Number.isFinite(actual)&&Math.abs(actual-wanted)<=tolerance,actual+' vs '+wanted)
}
async function at(i:number,v:Record<string,number>,t=1) {
  const r=await loadRig(guides[i-1].id)
  return Object.fromEntries(r.solve(v,t).metrics.map(m=>[m.key,m.value]))
}

test('Original coupon dimensions recover both instrument readings',async()=>{
  const z=await at(1,{force:9,gauge:175,area:75,extension:.21})
  near(z.stress,120);near(z.stress*75,9000)
  near(z.strain,.12);near(z.microstrain,1200);near(z.length,175.21)
  near(z.strain/100*87.5,.105)
})
test('Unloading divides total extension into recoverable and permanent parts',async()=>{
  const v={peak:.32,modulus:150,yield:270,length:180}
  const top=await at(2,v,.5),end=await at(2,v)
  near(top.stress,270);near(end.stress,0)
  near(end.set,.252);near(end.set+top.stress/150000*180,.576)
  near(180+end.set,180.252)
})
test('Slot engagement balances load and differences of gauge extension',async()=>{
  const v={length:600,areaA:90,areaB:180,slack:.06,load:6.9}
  const q=await at(3,v)
  near(q.threshold,1.8);near(q.extension,.16)
  near(q.A,4.8);near(q.B,2.1);near(q.A+q.B,6.9)
  near(q.A/30-q.B/21,.06)
  near((await at(3,{...v,slack:0})).extension,6.9/51)
})
test('Coupling • integrate torque over annulus and cross-check outside strain',async()=>{
  const v={outer:25,bore:60,torque:120,length:.95,modulus:75}
  const z=await at(4,v)
  near(z.J,33379.42,.005);near(z.stress,44.94,.005);near(z.twist,2.609,.0005)
  const twist=z.twist*Math.PI/180
  near(twist,.045537,.0000005);near(z.stress/75000,12.5*twist/950)
  near(z.stress/12.5*(2*Math.PI/4)*(12.5**4-7.5**4),120000)
  const shorter=await at(4,{...v,length:.7})
  near(shorter.stress,z.stress)
  near(shorter.twist,z.twist*.70/.95)
  // The final exercise supplies a rounded starting angle. Scale that stated reading.
  near(guides[3].finish.answer,Number(z.twist.toFixed(3))*.70/.95)
})

test('Chapter 05 • completion steps and accepted units',()=>{
  const expected=[8100/120,240*(.29-.17)/100,28*.075,2.609*.70/.95]
  assert.equal(guides.length,4)
  guides.forEach(({finish:f,id},i)=>{
    assert.equal(id,'05-0'+(i+1))
    near(f.answer,expected[i],f.tolerance)
    const value=parseQuantity(String(f.answer)+' '+f.unit,f.unit)
    assert.ok('value' in value)
    near(value.value,expected[i],f.tolerance)
  })
})
