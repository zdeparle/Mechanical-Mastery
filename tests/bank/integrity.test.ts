import { strict as a } from 'node:assert'
import { test } from 'node:test'
import { readdirSync } from 'node:fs'
import { skills, prerequisites } from '../../src/course/catalog'
import { slots, getItem, grade, answerText, parseQuantity, scenarioId, simulate } from '../../src/bank'
import type { Item } from '../../src/bank'
import type { Chapter } from '../../src/bank/author'
import { close } from '../../src/bank/units'

const found = new Set<string>()
const books: Chapter={}
for (const file of readdirSync(new URL('../../src/bank/',import.meta.url)).filter(f=>/^ch\d\d\.ts$/.test(f))) {
  const module = await import('../../src/bank/'+file)
  for (const id of Object.keys(module.default)) {
    a.ok(!found.has(id), 'duplicate skill '+id)
    found.add(id)
    books[id]=module.default[id]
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
    if (item.kind==='fbd') for(const {label,dx,dy} of item.choices) {
      a.ok(Number.isFinite(dx) && Number.isFinite(dy) && Math.hypot(dx,dy)>0)
      if (dx!==0) a.match(label,dx>0?/right/:/left/)
      if (dy!==0) a.match(label,dy>0?/up|above/:/down|below/)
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
    // A prose rounding check only. An incidental number can also match, so
    // the separate reference suite still checks the underlying calculation.
    const numbers=Array.from(item.solution.replaceAll('−','-').matchAll(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/gi),m=>Number(m[0]))
    item.values.forEach((value,k)=>{
      const field=item.kind==='vector'?item.fields[k]:item.field
      a.ok(numbers.some(n=>close(n,value,field)),'solution text omits a result within tolerance for '+value)
    })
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
const scenarios = new Set<string>()
const regular = new Set(['concept','apply','debug','mixed','exit'])
const exposure = {regular:new Set<string>(),diagnostic:new Set<string>(),transfer:new Set<string>()}
let errorCount=0
const representations={table:0,plot:0,wrench:0}
const examCounts = [new Map<string,number>(),new Map<string,number>()]
const consecutive=20
// Include the wrap from 19 to 20 before probing larger saved-session seeds.
const seeds = Array.from({length:consecutive+1},(_,i)=>i).concat([259,12762,811631,2147483647])
test('consecutive seeds cover all authored data combinations in both branches',()=>{
  // pick() indexes its list by seed modulo length. Coupled lists repeat at
  // their least common multiple. Testing both forms visits both b branches
  // at every seed, including families that alternate branch on odd seeds.
  function gcd(x:number,y:number):number {return y?gcd(y,x%y):x}
  for(const skill of all) for(const slot of slots) for(const b of [false,true]) {
    let period=1
    for (let index=0; index<period; index++) {
      books[skill].families[slot]({b,pick:<T>(...entries:T[])=>{
        a.ok(entries.length)
        period=period*entries.length/gcd(period,entries.length)
        a.ok(period<=consecutive,skill+' '+slot+' requires '+period+' consecutive seeds')
        return entries[index%entries.length]
      }})
    }
  }
})
for (const skill of [...found].sort()) test('bank '+skill,async()=>{
  a.ok(all.includes(skill))
  const practiceLevels = new Set<number>()
  for(const slot of slots) {
    const defaultA = await getItem(skill,slot)
    if (regular.has(slot)) practiceLevels.add(defaultA.difficulty)
    a.equal(defaultA.skill,skill)
    a.equal(defaultA.slot,slot)
    a.equal(defaultA.id,skill+'-'+slot)
    a.deepEqual(defaultA.prerequisites,prerequisites(skill))
    a.ok(!instances.has(defaultA.id))
    instances.add(defaultA.id)
    errorCount+=defaultA.errors.length
    if (slot==='exam') {
      const counts=examCounts[Number(skill.slice(-1))%2]
      counts.set(defaultA.purpose,(counts.get(defaultA.purpose)??0)+1)
    }
    const stems = new Set<string>()
    const distinctAnswers=new Set<string>()
    const contexts=new Set<string>()
    const mode=regular.has(slot)?'regular':slot==='diagnostic'||slot==='transfer'?slot:undefined
    const last=new Map<string,Item>()
    let pairedA = defaultA
    for(const seed of seeds) for(const form of ['A','B'] as const) {
      const item = await getItem(skill,slot,seed,form)
      try {
        a.equal(item.id,defaultA.id)
        a.equal(item.seed,seed)
        a.equal(item.form,form)
        a.equal(item.purpose,defaultA.purpose)
        a.equal(item.difficulty,defaultA.difficulty)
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
        distinctAnswers.add(answerText(item,item.key))
        contexts.add(item.stem.replace(/[0-9]+(?:\.[0-9]+)?/g,'#'))
        scenarios.add(scenarioId(item))
        if (mode) exposure[mode].add(scenarioId(item))
        const previous=last.get(form)
        // Compare adjacent prompts on each delivery form. Require a new
        // worked response even when units change and only digits are entered.
        // A design can admit multiple valid settings under the new limits.
        if (previous && seed===previous.seed+1) {
          a.notEqual(scenarioId(item),scenarioId(previous),'repeated adjacent prompt')
          a.notEqual(answerText(item,item.key),answerText(previous,previous.key),'same adjacent answer')
          if ('values' in item && previous.kind===item.kind) {
            a.ok(!grade(item,previous.key).correct,'previous numerical key passes retake')
          }
        }
        last.set(form,item)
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
        if(seed===0) a.deepEqual(item,await getItem(skill,slot,seed,form),'seed replay')
        if (slot==='test1'||slot==='test2') {
          if (form==='A') pairedA=item
          else {
            a.equal(item.seed,pairedA.seed)
            a.equal(item.difficulty,pairedA.difficulty)
            a.equal(item.purpose,pairedA.purpose)
            a.equal(item.kind,pairedA.kind)
            a.notEqual(item.stem,pairedA.stem,'alternate test stem')
            a.notEqual(Boolean(item.figure),Boolean(pairedA.figure),'one narrative and one data representation')
            const data=item.figure??pairedA.figure
            if (seed===0 && data) representations[data.kind]++
            a.notEqual(answerText(item,item.key),answerText(pairedA,pairedA.key),'do not repeat the worked answer')
            if ('values' in item) {
              a.ok(!grade(item,pairedA.key).correct,'A answer passes B')
              a.ok(!grade(pairedA,item.key).correct,'B answer passes A')
            }
          }
        }
      } catch(error) {
        throw new Error(item.id+' '+form+' seed '+seed+' • '+item.stem+' • '+String(error),{cause:error})
      }
    }
    a.ok(stems.size>1,defaultA.id+' needs an alternate scenario')
    a.ok(distinctAnswers.size>=2, defaultA.id+' needs two different worked answers')
    if(slot==='transfer'){
      a.ok(stems.size>=6,defaultA.id+' needs six data settings')
      a.ok(contexts.size>=2,defaultA.id+' needs two different applications')
      a.ok(distinctAnswers.size>=4,defaultA.id+' needs at least four solutions across retakes')
    }
  }
  a.deepEqual([...practiceLevels].sort(),[1,2,3])
})

test('A/B exams cover every purpose equally',(t)=>{
  for(const counts of examCounts) a.deepEqual(Object.fromEntries(counts),{calculation:6,concept:6,interpretation:6,model:6})
  a.equal(Object.values(representations).reduce((a,b)=>a+b),96)
  t.diagnostic(`${exposure.regular.size} practice scenarios, ${exposure.diagnostic.size} diagnostic scenarios and ${exposure.transfer.size} transfer scenarios.`)
  t.diagnostic(`${instances.size} authored families, ${scenarios.size} delivered scenarios, ${errorCount} specified errors on A at seed zero. The paired forms use ${representations.table} data tables, ${representations.plot} traces and ${representations.wrench} wrench diagrams.`)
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
      ['1 e--3 m','m'],['1e-400','mm'],['1e-323 cm','m'],['3 N⋅','N'],['3.0 ()','ratio'],['5 W/(m²·K','W/(m²·K)']]){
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
  a.equal(grade(design,['32']).status,'partial')
})

test('shop units convert at the boundary and preserve force, mass and moment',async()=>{
  // Independent decimal values from NIST SP 811 Appendix B.8, with the
  // precision of the published table. Additional exact identity checks below.
  const rows:[string,string,number][]=[
    ['1 lb','kg',.4535924],['1 lbf','N',4.448222],['1 kip','kN',4.448222],
    ['1 ft-lbf','N·m',1.355818],['1 lbf·in','N·m',.1129848],
    ['1 psi','Pa',6894.757],['1 lbf/in','N/m',175.1268],['1 ft⁴','m⁴',.008630975],
    ['1 hp','W',745.6999],['1 US gal','L',3.785412],['1 US gal/min','L/s',.0630902],
  ]
  for (const [input,unit,wanted] of rows) {
    const result=parseQuantity(input,unit)
    a.ok('value' in result && Math.abs(result.value/wanted-1)<5e-7,input+' to '+unit)
  }
  const identities:[string,string,number][]=[
    ['1 US gal','in³',231],['1 ft','in',12],['1 in^4','mm⁴',416231.4256],
    ['540 °R','K',300],['1 ksi','psi',1000],['1 lbm','oz',16],['1 hp','ft·lbf/s',550],
    ['1 cfm','ft³/s',1/60],['1 kgf','N',9.80665],['1 atm','kPa',101.325],
    ['1 mN m','N mm',1],['1 N μm','N mm',.001],['1 ft lbf','J',1.3558179483314],
  ]
  for(const [input,unit,wanted] of identities) {
    const result=parseQuantity(input,unit)
    a.ok('value' in result && Math.abs(result.value/wanted-1)<1e-12,input+' to '+unit)
  }
  for(const [input,unit] of [['1 lb','N'],['1 lbf','kg'],['1 ft-lb','N·m'],['1 gal','L'],['1 gpm','L/s']]){
    const result=parseQuantity(input,unit)
    a.ok('error' in result && result.pattern==='unit',input)
  }
  const wrench=await getItem('04-01','apply')
  a.equal(grade(wrench,'11.0634 ft·lbf').status,'correct')
  a.equal(grade(wrench,'11.0634 ft·lb').status,'invalid')
})


test('mechanical counts have whole readings and identify the counted quantity',async()=>{
  const screws=await getItem('08-03','transfer',0,'B')
  const encoder=await getItem('08-01','transfer',0,'B')
  a.ok(screws.kind==='number'&&encoder.kind==='number')
  for(const answer of ['4','4 bolts','4 fasteners','4 count'])a.ok(grade(screws,answer).correct)
  for(const answer of ['-450','−450 counts','−450 encoder counts','-450 ticks'])a.ok(grade(encoder,answer).correct)
  for(const [item,answer] of [[screws,'3.8 bolts'],[screws,'4 teeth'],[screws,'4 ticks'],[encoder,'−449.9'],[encoder,'−450 bolts']] as const){
    a.equal(grade(item,answer).status,'invalid')
  }
  a.equal(grade(screws,'3 bolts').pattern,'rounding')
  a.equal(grade(encoder,'450 counts').pattern,'sign')
  // Previously issued generic-count questions retain their answer rule.
  const original={...encoder,field:{...encoder.field,unit:'count'}}
  a.ok(grade(original,'-450 count').correct)
})

test('inverse powers in SI products preserve prefixes, dimensions and temperature differences',()=>{
  const pairs:[string,string,number][]=[
    ['3 m s⁻¹','mm/s',3000],['3 mm s^-1','m/s',.003],['36 km h^-1','m/s',10],
    ['1 kg m s^-2','N',1],['2 kg·m²·s⁻²','J',2],['2 kg·m·s⁻¹','N·s',2],
    ['1 kg m² s^-3','W',1],['6 N mm⁻²','MPa',6],['1 kg m^-1 s^-2','Pa',1],
    ['2 N s m^-1','N·s/m',2],['60 rev min^-1','rad/s',2*Math.PI],
    ['2 g cm⁻³','kg/m³',2000],['60 L min⁻¹','m³/s',.001],['600 g s^-1','kg/s',.6],
    ['120 W m^-2 K^-1','W/(m²·K)',120],['1 kW m⁻² K⁻¹','W/(m²·K)',1000],
    ['180 Δ°F','ΔK',100],['−18 °F min^-1','K/s',-1/6],['1000 W K^-1','kW/K',1],
    ['0.8 kJ K^-1','J/K',800],['2 W m^-1 K^-1','W/(m·K)',2],
  ]
  for(const [x,u,y] of pairs){
    const v=parseQuantity(x,u)
    a.ok('value'in v&&Math.abs(v.value-y)<1e-10,x+' → '+u)
  }
  for(const [x,u] of [['10 ms⁻¹','m/s'],['3 kg m⁻²','kg/m³'],['45 Δ°F','°C'],['5 W m⁻²K⁻¹/s','W/(m²·K)']]){
    a.ok('error' in parseQuantity(x,u),x)
  }
})
