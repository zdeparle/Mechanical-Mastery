import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { answerText, getItem, grade, scenarioId, setupId } from '../../src/bank'
import { skills } from '../../src/course/catalog'
import type { Form } from '../../src/bank'

const formFor=(id:string):Form=>Number(id.slice(-1))%2?'A':'B'

test('cumulative retakes keep the chapter and purpose blueprint while changing the answer',async t=>{
  const totals=new Set<string>(),assigned=new Set<string>(),changed=new Set<string>()
  for(let seed=0;seed<20;seed++) for(const form of ['A','B'] as const) {
    const counts={concept:0,calculation:0,model:0,interpretation:0}
    const chapters=new Map<string,number>()
    for(const {id} of skills) {
      const item=await getItem(id,'exam',seed,form)
      totals.add(scenarioId(item))
      if(formFor(id)!==form)continue
      const chapter=id.slice(0,2)
      chapters.set(chapter,(chapters.get(chapter)??0)+1)
      counts[item.purpose]++
      assigned.add(scenarioId(item))
      const next=await getItem(id,'exam',seed+1,form)
      assert.equal(next.id,item.id)
      assert.equal(next.kind,item.kind)
      assert.equal(next.purpose,item.purpose)
      assert.equal(next.difficulty,item.difficulty)
      assert.notEqual(scenarioId(next),scenarioId(item))
      assert.notEqual(answerText(next,next.key),answerText(item,item.key),id+' reuses the last answer')
      if(item.kind==='number') assert.equal(grade(next,item.key).correct,false)
      if(setupId(next)!==setupId(item))changed.add(id)
    }
    assert.equal(chapters.size,12)
    assert.ok([...chapters.values()].every(n=>n===2))
    assert.deepEqual(counts,{concept:6,calculation:6,model:6,interpretation:6})
  }
  assert.equal(assigned.size,totals.size,'every cumulative case should be reachable on its assigned form')
  assert.ok(changed.size>=28)
  t.diagnostic(assigned.size+' distinct cumulative cases, '+changed.size+' families with a changed decision or application')
})

// Solve form A's odd skills and form B's even skills at their first retake.
// Match the physical decision after answer shuffling, never the answer index.
const expected:Record<string,string|RegExp>={
  '01-01':'0.342 kg',                       // 360 mL at 0.95 g/mL
  '01-02':/^Stop B$/,                        // squared errors 104, 72, 104 mm²
  '01-03':/^Rightward travel with a brief pause/,
  '01-04':/^Put the release at 0\.1 s/,     // 2 m/s after 0.2 s
  '02-01':/^0 to 1 s$/,                      // x is +20 mm at both endpoints
  '02-02':/^Subtract the two outer positions/,
  '02-03':'5.4 cm',                           // ∫6t² dt = 2t³ at 3 s
  '02-04':/^Prefer the replacement on both/,
  '03-01':/^Enclose the pulley alone/,
  '03-02':'4 m/s²',                          // 32–24–40 N with a 10 kg slide
  '03-03':/^Interval C$/,                    // +120 J, +160 J, −200 J
  '03-04':/^The two outgoing momenta still sum to zero/,
  '04-01':/^Couple moment stays the same\. Force moment stays the same\.$/,
  '04-02':/^Right support, 360 N/,
  '04-03':/^Member stiffnesses and compatible/,
  '04-04':'480 mm',                          // 192 N·m / 800 N is half the base width
  '05-01':String(1500/(Math.PI*8**2))+' MPa',
  '05-02':/^0\.45 mm$/,                      // 100.45 mm relaxed length less 100 mm
  '05-03':/^It stays the same/,
  '05-04':/^Resolve the transition/,
  '06-01':/local maximum at x = 2 m/,
  '06-02':/^The centroid height stays fixed and the second moment decreases/,
  '06-03':/^13\.5 MPa and 0\.375/,          // 1.5 times the load, twice Z, four times I
  '06-04':/^Use the measured bow/,
  '07-01':/^Compare film speed with the current outer radius/,
  '07-02':/^B has 2 times/,                  // 60/30 at equal torque
  '07-03':/^2\.25 times$/,                   // (45/30)² at equal stiffness
  '07-04':'66.6667%',                        // decay constants in ratio 0.08/0.12
  '08-01':/^The mesh pickup counts twenty times/,
  '08-02':'0.22',                            // 28.16 N·m / (16 kN × 8 mm)
  '08-03':/^Find the contact-pressure distribution/,
  '08-04':/^A tensile mean and zero alternating/,
  '09-01':/^None under the stated conditions/,
  '09-02':/^A constant gas pressure fixed by force balance/,
  '09-03':'2.1 bar',                         // 1050 J / 0.005 m³
  '09-04':/^The readings fit an irreversible cycle/, // reservoirs together gain 0.4 J/K
  '10-01':/12 kPa above room pressure/,
  '10-02':'−7.5 mm/min',                     // loss of 3 L/min over 0.4 m²
  '10-03':/^Compare total heads and deduct/,
  '10-04':/^It drops to four ninths/,        // (2/3)² at fixed total flow
  '11-01':/^A shared base resistance in series/,
  '11-02':/^B rejects 1\.5 times/,            // 3 × 15 K / 30 K
  '11-03':/^Plate A gains more/,             // equal Kelvin gap at higher absolute temperatures
  '11-04':'−30 K/min',                       // 165 W outward / 330 J per K
  '12-01':'0.084 mm',                        // 120 − 2(8 + 10) μm
  '12-02':/^Accept\. The largest possible gap/, // 264–300 μm inclusive
  '12-03':/^Use a qualified soluble support/,
  '12-04':/^Model both halves with their measured loads/,
}

test('first cumulative retakes agree with independent readings and physical decisions for all 48 skills',async()=>{
  assert.deepEqual(Object.keys(expected),skills.map(s=>s.id))
  for(const [id,reference] of Object.entries(expected)) {
    const item=await getItem(id,'exam',1,formFor(id))
    if(typeof reference==='string') {
      assert.equal(item.kind,'number')
      assert.ok(grade(item,reference).correct,id+' '+reference)
    } else {
      assert.ok(item.kind==='single')
      const matches=item.choices.filter(c=>reference.test(c.label))
      assert.equal(matches.length,1,id+' needs exactly one matching decision')
      assert.ok(grade(item,matches[0].id).correct,id+' '+matches[0].label)
    }
  }
})
