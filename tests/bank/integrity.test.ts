import { strict as a } from 'node:assert'
import { test } from 'node:test'
import { readdirSync } from 'node:fs'
import { skills, prerequisites } from '../../src/course/catalog'
import { slots, getItem, grade, answerText, parseQuantity, simulate } from '../../src/bank'
import type { Item } from '../../src/bank'

const found = new Set<string>()
for (const file of readdirSync(new URL('../../src/bank/',import.meta.url)).filter(f=>/^ch\d\d\.ts$/.test(f))) {
  const module = await import('../../src/bank/'+file)
  for (const id of Object.keys(module.default)) {
    a.ok(!found.has(id), 'duplicate skill '+id)
    found.add(id)
  }
}
const all = skills.map(s=>s.id)
test('every skill has a chapter book with the ten required slots',()=>{
  a.deepEqual([...found].sort(),all)
  a.equal(all.length,48)
  a.equal(slots.length,10)
})

function checkFields(item: Item) {
  const text = [item.stem,item.assumptions,item.solution,...item.hints,
    ...item.errors.map(e=>e.clue),item.figure?.alt??'',
    ...('choices' in item?item.choices.map(c=>c.label):[])]
  // These articles precede decimal values read aloud in the lessons. Prefer
  // "a pocket of area X" where a seed can change the initial sound.
  for (const line of text) for (const [,article,n] of line.matchAll(/\b(an?) (\d+)/ig)) {
    a.equal(article.toLowerCase(),/^(?:8|11$|18$)/.test(n)?'an':'a',line)
  }
  const fields='field' in item?[item.field]:'fields' in item?item.fields:[]
  for(const f of fields) {
    a.ok(f.abs>=0 && f.rel>=0 && f.rel<=.02)
    a.ok('value' in parseQuantity('0',f.unit))
  }
  if ('choices' in item) {
    const ids = item.choices.map(o=>o.id)
    const labels = item.choices.map(o=>o.label.trim().toLowerCase())
    a.equal(new Set(ids).size,ids.length)
    a.equal(new Set(labels).size,labels.length,labels.join(' / '))
    a.ok(ids.length>=3)
    a.ok(labels.every(Boolean))
    if (item.kind==='single' || item.kind==='multi' || item.kind==='fbd') {
      const correct=Array.isArray(item.key)?item.key:[item.key]
      const mistakes=ids.filter(id=>!correct.includes(id))
      a.deepEqual(mistakes.sort(),item.errors.map(e=>String(e.answer)).sort(),'each wrong choice has a specific correction')
      a.equal(new Set(item.errors.map(e=>e.clue)).size,mistakes.length,'each alternative receives distinct feedback')
    }
    if (item.kind==='fbd') for(const {dx,dy} of item.choices) {
      a.ok(Number.isFinite(dx) && Number.isFinite(dy) && Math.hypot(dx,dy)>0)
    }
    if (item.kind==='match') {
      a.equal(item.left.length,item.choices.length)
      a.equal(new Set(item.left).size,item.left.length)
    }
    if (item.kind==='multi' || item.kind==='fbd') {
      a.ok(item.key.length>=2)
      a.equal(grade(item,ids).score,0,'selecting all cannot pass')
      a.ok(!grade(item,[ids[0],ids[0]]).correct)
    }
  }
  if ('values' in item) {
    a.ok(item.values.every(Number.isFinite))
    if (item.kind==='number') for (const value of item.values) a.ok(grade(item,String(value)).correct)
    if (item.kind==='sketch') a.equal(item.xs.length,item.values.length)
    if (item.kind==='vector') a.equal(item.fields.length,item.values.length)
  }
  if (item.kind==='design') {
    const meters=simulate(item,item.key)
    a.ok(meters.length>0 && meters.every(m=>Number.isFinite(m.value)))
    a.ok(!grade(item,item.controls.map(c=>String(c.initial))).correct,'initial design already passes')
  }
  if (item.figure) {
    const f=item.figure
    a.ok(f.alt.length>8)
    if(f.kind==='plot') a.ok(f.points.length>1 && f.points.flat().every(Number.isFinite))
    if(f.kind==='table') a.ok(f.rows.every(row=>row.length===f.headers.length))
  }
}

const instances = new Set<string>()
const families = new Map<string,string>()
const examCounts = [new Map<string,number>(),new Map<string,number>()]
const seeds = Array.from({length:20},(_,i)=>i).concat([101,259,12762,811631,2147483647])
for (const skill of [...found].sort()) test('bank '+skill,async()=>{
  a.ok(all.includes(skill))
  const practiceLevels = new Set<number>()
  for(const slot of slots) {
    const defaultA = await getItem(skill,slot)
    if (['concept','apply','debug','mixed','exit'].includes(slot)) practiceLevels.add(defaultA.difficulty)
    a.equal(defaultA.skill,skill)
    a.equal(defaultA.slot,slot)
    a.equal(defaultA.id,skill+'-'+slot)
    a.deepEqual(defaultA.prerequisites,prerequisites(skill))
    a.ok(!instances.has(defaultA.id))
    instances.add(defaultA.id)
    if (slot==='exam') {
      const counts=examCounts[Number(skill.slice(-1))%2]
      counts.set(defaultA.purpose,(counts.get(defaultA.purpose)??0)+1)
    }
    const stems = new Set<string>()
    for(const seed of seeds) for(const form of ['A','B'] as const) {
      const item = await getItem(skill,slot,seed,form)
      try {
        a.equal(item.id,defaultA.id)
        a.equal(item.seed,seed)
        a.equal(item.form,form)
        a.ok(item.version>0)
        a.ok(item.seconds>0 && item.tools.length>0)
        a.match(item.source,/^https:\/\//)
        a.ok(item.assumptions.length>=10)
        a.ok(item.hints.length===2 && item.hints[0]!==item.hints[1])
        a.ok(item.errors.length>0)
        a.equal(new Set(item.errors.map(e=>JSON.stringify(e.answer))).size,item.errors.length,'ambiguous feedback for one distractor')
        a.doesNotMatch(JSON.stringify(item),/\b(Infinity|undefined|NaN)\b/)
        a.ok(item.solution.trim().length>25)
        a.ok(item.stem.trim().length>20)
        a.ok(!families.has(item.stem) || families.get(item.stem)===item.id,'duplicate stem with '+families.get(item.stem))
        families.set(item.stem,item.id)
        stems.add(item.stem+JSON.stringify(item.figure))
        const result=grade(item,item.key)
        a.equal(result.score,1,JSON.stringify(result))
        a.equal(result.status,'correct')
        a.ok(grade(JSON.parse(JSON.stringify(item)),item.key).correct)
        a.ok(answerText(item,item.key).length)
        a.equal(grade(item,'').status,'unanswered')
        a.equal(grade(item,[]).status,'unanswered')
        for(const error of item.errors) {
          a.ok(error.clue.length>12)
          const wrong=grade(item,error.answer)
          a.ok(!wrong.correct,'distractor accepted '+JSON.stringify(error))
          a.ok(wrong.status==='incorrect'||wrong.status==='partial','implausible distractor '+JSON.stringify(error))
          a.equal(wrong.feedback,error.clue,'distractor selects wrong feedback branch')
        }
        checkFields(item)
        if(seed===0) {
          a.deepEqual(item,await getItem(skill,slot,seed,form),'seed replay')
          if ((slot==='test1'||slot==='test2') && form==='B') {
            a.equal(item.difficulty,defaultA.difficulty)
            a.notEqual(item.stem,defaultA.stem,'alternate test stem')
          }
        }
      } catch(error) {
        throw new Error(item.id+' '+form+' seed '+seed+' • '+item.stem+' • '+String(error),{cause:error})
      }
    }
    a.ok(stems.size>1,defaultA.id+' needs an alternate scenario')
  }
  a.deepEqual([...practiceLevels].sort(),[1,2,3])
})

test('A/B exams cover every purpose equally',()=>{
  for(const counts of examCounts) a.deepEqual(Object.fromEntries(counts),{calculation:6,concept:6,interpretation:6,model:6})
})

test('numeric grammar is closed, dimension-aware and supports equivalent SI units',()=>{
  for (const [x,u,v] of [['+0.015 kN·m','N·m',15],['−1e3 N','kN',-1],['.5 mm','m',.0005],['1 MPa','N/mm²',1],['0.3 m^2','mm²',300000],['3.6 km/h','m/s',1],['20 °C','K',293.15],['20 °C','ΔK',20],['35%','',.35],['10 rad/s','rpm',300/Math.PI],['20 N mm','N·m',.02]] as const) {
    const parsed=parseQuantity(x,u)
    a.ok('value' in parsed && Math.abs(parsed.value-v)<1e-8,x+' to '+u)
  }
  for (const x of ['undefined','NaN','Infinity','1e999','1..2','1+1','1,000','0.5;alert(1)','2 min','20 N','2mN','1/0','1 kg','()']) {
    a.ok('error' in parseQuantity(x,'N·m'),x)
  }
})

test('wrench feedback, grading tolerance and inverse solutions',async()=>{
  const item=await getItem('04-01','apply')
  for (const answer of ['15','+15.00 N m','0.015 kNm','15000 N mm','14.99']) a.ok(grade(item,answer).correct)
  for (const [answer,pattern] of [['30','projection'],['0.15','distance'],['−15','sign'],['15 m','unit'],['25.98','angle']]) a.equal(grade(item,answer).pattern,pattern)
  const inverse=await getItem('04-01','debug')
  for (const answer of ['30°','150','0.5236 rad']) a.ok(grade(inverse,answer).correct)
  a.equal(grade(inverse,'210').status,'invalid')
})

test('unit products preserve operators, prefixes, energy and torque conventions', async()=>{
  const equivalent: [string,string,number][] = [
    ['20 m·N','N·m',20],['20 m N','N·m',20],['20 mN','N',.02],
    ['15 N × m','N·m',15],['15000 N-mm','N·m',15],['10 mm N','N·m',.01],
    ['15 N m','J',15],['1 kN mm','J',1],['3.6 kW h','J',12_960_000],
    ['2 kg m^2 / s^2','N·m',2],['2 s⁻¹','Hz',2],['3 W/(m² K)','W/(m²·K)',3],
    ['0.001 kg/s','N·s/m',.001],['18 °F','ΔK',10],['32 °F','K',273.15],
  ]
  for (const [input,unit,wanted] of equivalent) {
    const result=parseQuantity(input,unit)
    a.ok('value' in result && Math.abs(result.value-wanted)<1e-8,input+' → '+unit)
  }
  for(const [input,unit] of [['2 N**m','N·m'],['2 m^^2','m²'],['2 k g','kg'],['1 m)(','m'],
      ['1 e--3 m','m'],['1e-400','mm'],['3 N⋅','N'],['3.0 ()','ratio'],['5 W/(m²·K','W/(m²·K)']]){
    a.ok('error' in parseQuantity(input,unit),input)
  }
  const moment=await getItem('04-01','apply')
  for (const input of ['15 J','0.015 kJ','15 W·s']) {
    const result=grade(moment,input)
    a.equal(result.pattern,'unit')
    a.equal(result.status,'invalid')
  }
})

test('mixed evidence and incomplete answers do not count as correct',async()=>{
  const vector = await getItem('04-02','apply')
  a.equal(grade(vector,['180 N','']).status,'invalid')
  a.equal(grade(vector,['180 N','75 N']).score,.5)
  a.equal(grade(vector,['180 N','75 N']).status,'partial')
  const multi=await getItem('04-01','mixed')
  a.ok(multi.kind==='multi' && Array.isArray(multi.key))
  a.equal(grade(multi,multi.key.slice().reverse()).correct,true)
  a.equal(grade(multi,multi.key.slice(0,1)).status,'partial')
  a.equal(grade(multi,[...multi.key,multi.key[0]]).status,'invalid')
  const design=await getItem('06-03','test2')
  a.ok(design.kind==='design')
  a.ok(simulate(design,['12']).every(m=>!('pass' in m) && !('correct' in m)))
  a.deepEqual(simulate(design,['12.5']),[])
  a.equal(grade(design,['12.5']).status,'invalid')
  a.equal(grade(design,['-10']).status,'invalid')
  a.ok(grade(design,['32']).correct)
})
