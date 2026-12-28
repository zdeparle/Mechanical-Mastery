import {test} from 'node:test'
import assert from 'node:assert/strict'
import guides from '../../src/course/guides/12'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

function near(actual:number,wanted:number,tolerance=1e-8){
  assert.ok(Number.isFinite(actual)&&Math.abs(actual-wanted)<=tolerance,actual+' vs '+wanted)
}
async function at(i:number,v:Record<string,number>,t=1) {
  const r=await loadRig(guides[i-1].id)
  return Object.fromEntries(r.solve(v,t).metrics.map(m=>[m.key,m.value]))
}

test('Free expansions • calculate the gap change separately from the cold fit',async()=>{
  const v={slot:40.05,slotTol:.025,width:39.86,tolerance:.09,temperature:55}
  const a=await at(1,v,0),z=await at(1,v)
  near(a.min,.075);near(z.min,-.004639875)
  near(z.min-a.min,(40.025*23-39.950*80)*35/1e6)
  assert.ok(z.min<0&&z.max>0)
})
test('Inspection • the stack can pass while the indication straddles the limit',async()=>{
  const z=await at(2,{frame:.03,strip:.015,width:39.77,tolerance:.07,reading:.115,bias:.005,uncertainty:.015})
  near(z.min,51.970-2*6.015-39.840);near(z.max,52.030-2*5.985-39.7)
  near(z.corrected,.110);near(z.lower,.095);near(z.upper,.125)
  assert.ok(z.min>=.10-1e-10&&z.lower<.10)
})
test('Path budget • reconstruct the smallest print and clearance interval',async()=>{
  const z=await at(3,{cad:39.94,shrink:.60,tolerance:.06,pocket:36.10,paths:4,bead:.44})
  near(z.width,39.70036);near(z.wall,1.77018);near(z.margin,.01018)
  near(2*(.44*4+z.margin)+36.10+.06,z.width)
  near(z.min,.21964);near(z.max,.37964);near(z.max-z.min,.16)
})
test('Model check • predicted change passes while production clearance fails',async()=>{
  const z=await at(4,{model:1,alpha:78,cad:39.91,tolerance:.08,hot:60})
  const ref=[-.023,-.046,-.069,-.091].map((reading,i)=>{
    const dT=10*(i+1)
    return Math.abs(40*(1+23e-6*dT)-39.74*(1+78e-6*dT)-.26-reading)
  })
  near(z.error,Math.max(...ref));near(z.error,.0038112)
  near(z.min,.097410542)
  near(.1-z.min,.00259,.000001)
  assert.ok(z.error<.005&&z.min<.1)
})

test('Chapter 12 • completion steps and accepted units',()=>{
  const expected=[.16+.035-.092,.147-.007-.012,(39.62-36.18)/8,-.083-(-.090)]
  assert.equal(guides.length,4)
  guides.forEach(({finish:f,id},i)=>{
    assert.equal(id,'12-0'+(i+1))
    near(f.answer,expected[i],f.tolerance)
    const value=parseQuantity(String(f.answer)+' '+f.unit,f.unit)
    assert.ok('value' in value)
    near(value.value,expected[i],f.tolerance)
  })
})
