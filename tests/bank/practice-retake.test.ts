import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupId,setupIds,simulate,type Item} from '../../src/bank'
import {comparable,practiceProfile} from '../../src/bank/blueprint'

const forms=['A','B'] as const
const hosts=[
  ['06-03','exit',['24','28','20','12.5']],
  ['09-01','debug',['78','65','83']],
  ['09-02','debug',['116','141.6','199.5']],
  ['09-03','exit',['207.944','329.584','145.967']],
] as const
type Skill=(typeof hosts)[number][0]
const distinct=async(skill:Skill)=>{
  const slot=hosts.find(row=>row[0]===skill)![1]
  const tasks=new Map<string,Item>()
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem(skill,slot,seed,form)
    if(q.setup==='alternate')tasks.set(scenarioId(q),q)
  }
  return [...tasks.values()]
}
function close(got:number,expected:number){
  assert.ok(Math.abs(got-expected)<1e-9,[got,expected].join(' ≠ '))
}
const values=(text:string)=>Array.from(text.matchAll(/\d+(?:\.\d+)?/g),m=>Number(m[0]))

test('four practice retakes preserve all thirteen original calculations and the opening pair on both forms',async()=>{
  for(const [skill,slot,original] of hosts){
    const opening=await getItem(skill,slot)
    const profile=practiceProfile(skill,slot)
    assert.equal(setupIds(skill,slot).length,2)
    for(const form of forms){
      const remaining=new Set<string>(original)
      let changed=0
      for(let seed=0;seed<20;seed++){
        const q=await getItem(skill,slot,seed,form)
        assert.equal(q.id,opening.id)
        assert.equal(q.application,true)
        assert.equal(q.seconds,profile.seconds)
        assert.deepEqual(q.prerequisites,opening.prerequisites)
        assert.equal(q.purpose,profile.purpose)
        assert.equal(q.difficulty,profile.difficulty)
        if(seed%5===2||seed%5===4){
          assert.equal(q.version,2)
          assert.equal(q.setup,'alternate')
          assert.equal(comparable(opening,q),false,'changed response demand is not a matched comparison')
          changed++
        }else{
          assert.equal(q.kind,'number')
          assert.equal(q.version,1)
          assert.equal(q.setup,'primary')
          assert.equal(q.key,original[seed%original.length])
          assert.equal(comparable(opening,q),true)
          remaining.delete(String(q.key))
        }
        const legacy=JSON.parse(JSON.stringify(q))
        delete legacy.setup
        assert.equal(setupId(legacy),setupId(q))
        assert.equal(grade(legacy,q.key).correct,true)
      }
      assert.equal(changed,8)
      assert.equal(remaining.size,0)
    }
  }
})

test('a crossbar can be limited by sag or stress, with an upper bound from the guide seat in either case',async()=>{
  const cases=await distinct('06-03')
  assert.equal(cases.length,2)
  const result=new Set<string>()
  // Extract the printed values. Integrating M times the moment from a
  // unit central force over both half-spans provides the deflection check.
  for(const q of cases){
    assert.ok(q.kind==='design')
    const [load,length,seat,area,GPa,sagLimit,stressLimit]=values(q.stem)
    assert.equal(GPa,200)
    const [control]=q.controls
    assert.deepEqual([control.min,control.max,control.step],[10,24,1])
    const pass:number[]=[]
    const readings=new Map<number,boolean[]>()
    for(let h=control.min;h<=control.max;h++){
      const w=area/h,I=w*h**3/12,R=load/2,half=length/2
      const stress=R*half*(h/2)/I
      const sag:number=2*(R*.5*half**3/3)/(GPa*1000*I)
      const checks:boolean[]=[sag<=sagLimit,stress<=stressLimit,w>=seat]
      readings.set(h,checks)
      const response=[h+' mm']
      const meters=simulate(q,response)
      assert.deepEqual(meters.map(m=>m.unit),['mm','mm','MPa'])
      const expected=[w,sag,stress]
      meters.forEach((m,i)=>close(m.value,expected[i]))
      const graded=grade(q,response)
      close(graded.score,checks.filter(Boolean).length/3)
      assert.equal(graded.correct,checks.every(Boolean))
      if(graded.correct)pass.push(h)
    }
    result.add(pass.join(','))
    const lo=pass[0],hi=pass.at(-1)!
    assert.equal(Number(q.key[0]),lo)
    assert.deepEqual(readings.get(lo-1),load===60?[false,true,true]:[true,false,true])
    assert.deepEqual(readings.get(hi+1),[true,true,false])
    assert.equal(grade(q,[String(lo-1)]).pattern,'stress-sag')
    assert.equal(grade(q,[String(hi+1)]).pattern,'constraint')
    assert.equal(grade(q,['16.5 mm']).status,'invalid')
    assert.equal(grade(q,['1.6 kPa']).status,'invalid')
    assert.ok(q.solution.includes('from '+lo+' through '+hi+' mm'))
    for(const form of forms)for(let seed=0;seed<20;seed++){
      const reserved=await getItem(q.skill,'test2',seed,form)
      assert.ok(pass.every(h=>!grade(reserved,[String(h)]).correct))
    }
  }
  assert.deepEqual(result,new Set(['15,16,17','18,19']))
})

test('uniform air and neon records distinguish a local reading from a total at every checkbox combination',async()=>{
  const cases=await distinct('09-01')
  assert.equal(cases.length,4)
  const inventory=new Set(['Air mass in the sample','Sample volume','Mean molecule count in the sample',
    'Amount of gas in moles','Neon mass inside the box','Volume enclosed by the box'])
  const local=new Set(['Air temperature','Absolute pressure','Air mass per unit volume',
    'Neon mole fraction','Volume per kilogram of air'])
  const ratios=new Set<number>()
  for(const q of cases){
    assert.ok(q.kind==='multi')
    const factor=q.stem.includes('doubles')?2**3:q.stem.includes('halves')?.5**3:
      q.stem.includes('8 L to 2 L')?2/8:1.5/.5
    ratios.add(factor)
    const requested=q.stem.includes('quarter')?.25:q.stem.includes('eightfold')?8:1
    assert.equal(q.choices.length,6)
    const expected=q.choices.filter(c=>{
      assert.notEqual(inventory.has(c.label),local.has(c.label),c.label)
      return (inventory.has(c.label)?factor:1)===requested
    })
    assert.equal(expected.length,3)
    const key=expected.map(c=>c.id)
    assert.ok(grade(q,key.toReversed()).correct)
    for(let mask=0;mask<64;mask++){
      const selected:string[]=q.choices.filter((_,i)=>mask&(1<<i)).map(c=>c.id)
      const verified:number=selected.filter(id=>key.includes(id)).length
      const wrong:number=selected.length-verified
      const result=grade(q,selected)
      assert.equal(result.correct,verified===3&&wrong===0)
      close(result.score,Math.max(0,(verified-wrong)/3))
      if(wrong)assert.equal(result.pattern,requested===1?'extensive':'intensive')
    }
  }
  assert.deepEqual(ratios,new Set([.125,.25,3,8]))
})

test('bellows pressures use a closed charge and the equilibrium temperature at each mark',async()=>{
  const cases=await distinct('09-02')
  assert.equal(cases.length,2)
  for(const q of cases){
    assert.ok(q.kind==='sketch')
    const [p0,V0]=values(q.stem)
    assert.equal(q.xLabel,'Volume (mL)')
    assert.equal(q.field.unit,'kPa')
    assert.deepEqual(q.xs,[V0,V0*.75,V0*.5,V0/3])
    // Any common absolute temperature gives the same observed curve.
    for(const temp of [288.15,299.15]){
      const gas=8.31446261815324
      const n=p0*1000*(V0*1e-6)/(gas*temp)
      const p=q.xs.map(V=>n*gas*temp/(V*1e-6))
      q.values.forEach((v,i)=>close(v,p[i]/1000))
      assert.ok(grade(q,p.map(v=>String(v)+' Pa')).correct)
    }
    const flat=grade(q,q.xs.map(()=>String(p0)))
    const chord=grade(q,q.xs.map(V=>String(p0+2*p0*(V0-V)/(V0-V0/3))))
    assert.equal(flat.pattern,'process')
    assert.equal(flat.score,.25)
    assert.equal(chord.pattern,'shape')
    assert.equal(chord.score,.5)
    assert.ok(Array.isArray(q.key))
    assert.equal(grade(q,q.key.toReversed()).correct,false)
  }
})

test('the mixer returns to its original state through heating in one cycle and cooling in the other',async()=>{
  const cases=await distinct('09-03')
  assert.equal(cases.length,2)
  const answers=new Set<number>()
  for(const q of cases){
    assert.ok(q.kind==='vector')
    const [watts,seconds,lost,pulse]=values(q.stem)
    const netWork=-watts*seconds
    const priorHeat=-lost+(q.stem.includes('adds')?pulse:-pulse)
    // Across the complete cycle Q = W. In the locked last step Q = ΔU.
    const last=netWork-priorHeat
    answers.add(last)
    assert.deepEqual(q.values,[last,last])
    assert.ok(grade(q,[last/1000+' kJ',last+' J']).correct)
    const cycle=grade(q,[String(-last),String(-last)])
    assert.equal(cycle.pattern,'cycle')
    const zero=grade(q,[String(last),'0'])
    assert.equal(zero.pattern,'work')
    assert.equal(zero.score,.5)
    const reversed=-netWork-priorHeat
    assert.equal(grade(q,[String(reversed),String(reversed)]).pattern,'sign')
    assert.equal(grade(q,[last+' J',last+' W']).status,'invalid')
  }
  assert.deepEqual(answers,new Set([-550,170]))
})
