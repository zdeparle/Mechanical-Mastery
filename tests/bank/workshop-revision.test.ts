import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {getItem,grade,scenarioId,setupId,simulate,type Item,type Slot} from '../../src/bank'
import {followups} from '../../src/bank/checks'
import {rateJump,shutoffAt,splitStep} from '../../src/bank/relations'
import {practicePlate} from '../../src/ui/practicePlate'
import {Diagram} from '../../src/degree/figures/Ink'
import {previousWorkshop} from './previous-workshop'

const numbers=(s:string)=>(s.replaceAll('−','-').replaceAll('- ','-').match(/[+-]?\d+(?:\.\d+)?/g)??[]).map(Number)
const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' differs from '+b)
const motion=(p:number)=>'It moves '+(p<0?'left':'right')+' with momentum magnitude '+Math.abs(p)+' N·s.'
const plain=(n:number)=>Number(n.toFixed(8))
type Printed=Pick<Item,'id'|'stem'|'figure'>
type Reading=number|number[]|string

// Solve the printed question without its version, choices, control limits,
// model functions, grading tolerances, presets or example answers.
function reference({id,stem,figure}:Printed):Reading {
  const rows=figure?.kind==='table'?figure.rows:[]
  const data=rows.map(row=>numbers(row[1])[0])
  const [a,b,c,d,e,f,g]=numbers(stem)
  switch(id){
    case '01-04-test1':{
      if(stem.startsWith('A marker'))return a-10*b
      if(stem.startsWith('Use the released')){
        const [[speed,dir,elapsed]]=rows
        return (dir==='Down'?-1:1)*parseFloat(speed)-10*parseFloat(elapsed)
      }
      // Compare a tenth of a second into the simultaneous fall.
      const [delay,speed]=rows.length?data.slice(1):[a,b]
      const first=-10*(delay+.1),second=-speed-1
      return stem.includes('A relative to B')?first-second:second-first
    }
    case '01-04-debug':return -(a-9.8*b)
    case '02-02-transfer':{
      if(!rows.length)return b+2*c*e
      const polynomial=(expr:string)=>{
        const [p,m,k]=numbers(expr)
        return (t:number)=>p+m*t+k*t*t
      }
      const left=polynomial(rows[0][1]),right=polynomial(rows[1][1])
      close(left(a),right(0))
      // Three-point one-sided differences are exact for these quadratics.
      const before=3*left(a)-4*left(a-.5)+left(a-1)
      const after=-3*right(0)+4*right(.5)-right(1)
      return after-before
    }
    case '02-02-exit':return -a+b*c
    case '03-04-test2':{
      if(rows.length===2)return motion(-a+data[0]+data[1])
      const [m,v,pulse,correction]=rows.length?data:[a,b,c,d]
      return motion(m*v+pulse+correction)
    }
    case '03-04-apply':
      return rows.reduce((p,[,force,seconds])=>p+Number(force)*Number(seconds),a)
    case '04-01-exam':{
      if(!rows.length)return stem.includes('twice the arm')?'The second force is half as large.':'The second force is twice as large.'
      // A reference shift subtracts P × resultant from the old moment.
      const [arm,x,y]=data,up=1,newMoment=arm*up-(x*up-y*0)
      const change=newMoment<0?'reverses':newMoment>arm?'increases':newMoment<arm?'decreases':'stays the same'
      return 'Couple moment stays the same. Force moment '+change+'.'
    }
    case '04-01-mixed':{
      const shift=stem.includes('below')?-a:a
      return 'A = '+b+' N·m and B = '+plain(-c*(d-shift))+' N·m'
    }
    case '05-04-transfer':{
      if(!rows.length)return 2*Math.PI*b*(a/360)
      // Infer TL/G from the first reading. Reapply the changed torque
      // to the new polar moment and convert turns to millimetres.
      const [initial,replacement,r]=data
      const J=(diameter:number)=>Math.PI*(diameter/2)**4/2
      const invariant=J(initial)*(a/360)
      return 2*Math.PI*r*invariant*(1+b/100)/J(replacement)
    }
    case '05-04-apply':return Math.PI*c*b/a
    case '06-03-exam':{
      const area=480, inertia=(h:number)=>(area/h)*h**3/12
      const oldMoment=b*inertia(a)/(a/2)
      const stress=c*oldMoment*a/inertia(2*a)
      const sag=c*inertia(a)/inertia(2*a)
      return plain(stress)+' MPa and '+plain(sag)+' of the former sag'
    }
    case '06-03-debug':{
      const [[,i0,c0],[,i1,c1]]=rows
      const moment=a*Number(i0)/Number(c0)
      return [moment*Number(c1)/Number(i1),b*Number(i0)/Number(i1)]
    }
    case '07-04-transfer':{
      if(!rows.length)return a/b
      const [v,pitch,start,count,end]=data
      const period=pitch/v,delay=period/2
      const decayPerSecond=Math.log(start/end)/(count*period)
      const u=1/(1+Math.exp(-delay*decayPerSecond))
      close(u*Math.exp(-delay*decayPerSecond)*Math.cos(2*Math.PI*delay/period)+1-u,0)
      return [delay*1000,u]
    }
    case '07-04-apply':return (b-1)/(c/a)
    case '10-04-transfer':{
      if(!rows.length)return b
      const [original,replacement]=data
      const change=b+(replacement-original)*a*a
      const initial=parseFloat(rows[0][2]),shutoff=initial+original*a*a
      close(shutoff+change-replacement*a*a,initial+b)
      return change
    }
    case '10-04-apply':return c/d**2*a**2
    case '11-02-test2':
    case '11-02-exit':{
      // Include both early and current papers. Compute capacities at
      // successive whole settings rather than rounding a model output.
      const [load,air,limit,base,fin,efficiency]=id==='11-02-exit'
        ?[e,f,g,c,d,a/b]
        :stem.includes('whole-number')
        ?rows.length?[a,...rows[0].map(x=>parseFloat(x)).slice(0,3),0,0]:[b,c,d,a,0,0]
        :rows.length?[a,...data.slice(0,4),data[4]/100*(1-(b??0)/100)]
        :stem.includes('Fouling')?[a,b,g,c,d,e/100*(1-f/100)]:[a,b,f,c,d,e/100]
      const rejected=(h:number)=>h*(limit-air)*base+h*(limit-air)*fin*efficiency
      for(let h=1;h<=50;h++)if(rejected(h)>=load-1e-10){
        assert.ok(rejected(h-1)<load-1e-10)
        return [h]
      }
      throw Error('No workable coefficient')
    }
    default:throw Error(id)
  }
}

function verify(q:Item){
  const expected=reference({id:q.id,stem:q.stem,figure:q.figure})
  const label=q.id+' '+q.form+q.seed
  if(typeof expected==='string'){
    assert.ok(q.kind==='single')
    assert.equal(q.choices.filter(c=>c.label===expected).length,1,label+' '+expected)
    for(const option of q.choices)assert.equal(grade(q,option.id).correct,option.label===expected,label)
  }else if(typeof expected==='number'){
    assert.ok(q.kind==='number')
    assert.equal(q.values.length,1)
    close(q.values[0],expected)
    assert.ok(grade(q,expected+' '+q.field.unit).correct,label)
  }else if(q.kind==='vector'){
    assert.equal(expected.length,q.fields.length)
    expected.forEach((x,i)=>close(x,q.values[i]))
    assert.ok(grade(q,expected.map((x,i)=>(x+' '+q.fields[i].unit).trim())).correct,label)
  }else{
    assert.ok(q.kind==='design')
    const control=q.controls[0]
    assert.ok(expected[0]>=control.min&&expected[0]<=control.max)
    for(let x=control.min;x<=control.max;x+=control.step){
      assert.equal(grade(q,[x+' W/(m²·K)']).correct,x===expected[0],label+' at '+x)
    }
  }
  for(const problem of q.errors){
    const g=grade(q,problem.answer)
    assert.ok(!g.correct,label)
    assert.equal(g.feedback,problem.clue,label)
    assert.equal(g.pattern,problem.pattern,label)
  }
}

const revised=[...new Set(previousWorkshop.map(({q})=>q.id))]
async function deliveries(id:string) {
  const unique=new Map<string,Item>()
  const card=followups[id]
  for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++){
    const q=await getItem(id.slice(0,5),id.slice(6) as Slot,seed,form)
    if(card?q.setup!==card[0]:q.setup==='alternate')continue
    assert.equal(q.revision,card?.[1]==='transfer'?undefined:2,id)
    const key=scenarioId(q)
    if(!unique.has(key))unique.set(key,q)
  }
  return [...unique.values()]
}

test('independent balances recover all earlier and current workshop answers and their practice checks',async t=>{
  assert.equal(previousWorkshop.length,42)
  for(const {q} of previousWorkshop)verify(q)
  const totals=[8,3,8,4,3,8,3,3,6]
  let count=0,rules=0
  assert.equal(revised.length,totals.length)
  assert.equal(Object.keys(followups).length,9)
  for(const [i,id] of [...revised,...Object.keys(followups)].entries()){
    const items=await deliveries(id)
    assert.equal(items.length,totals[i]??2,id)
    for(const q of items){
      try{verify(q)}catch(cause){throw Error(id+' '+q.form+q.seed,{cause})}
      count++
      rules+=q.errors.length
    }
  }
  assert.equal(count,64)
  assert.equal(rules,201)
  t.diagnostic('Independent results on 42 earlier questions, '+count+' new scenarios and '+rules+' new mistake checks')
})

const parts:Record<string,(line:string)=>[string,string]>={
  '03-04-test2':s=>[s.includes('right')?'right':'left',String(numbers(s)[0])],
  '04-01-exam':s=>s.split('. Force moment ') as [string,string],
  '04-01-mixed':s=>s.split(' and B = ') as [string,string],
  '06-03-exam':s=>s.split(' MPa and ') as [string,string],
}
test('the cued component cannot be recovered from its frequency in a list of paired choices',async()=>{
  const stress=new Map<string,number>(),coils=new Map<string,number>(),moments=new Set<string>()
  for(const id of Object.keys(parts))for(const q of await deliveries(id)){
    assert.ok(q.kind==='single')
    const choices=q.choices.map(c=>parts[id](c.label))
    assert.equal(choices.length,4)
    assert.equal(new Set(choices.map(pair=>JSON.stringify(pair))).size,4)
    const selected=q.choices.find(c=>c.id===q.key)!.label
    const correct=parts[id](selected)
    const quadrant=correct.map((value,i)=>{
      const options=choices.map(pair=>pair[i])
      assert.equal(new Set(options).size,2,q.id)
      assert.equal(options.filter(x=>x===value).length,2)
      return options.some(x=>Number(x)<Number(value))?'high':'low'
    })
    if(id==='03-04-test2'){
      const key=q.form+' '+correct[0]+' '+quadrant[1]
      coils.set(key,(coils.get(key)??0)+1)
    }
    if(id==='06-03-exam'){
      const key=quadrant[0]+' '+(numbers(selected)[1]>Math.min(...q.choices.map(c=>numbers(c.label)[1]))?'high':'low')
      stress.set(key,(stress.get(key)??0)+1)
    }
    if(id==='04-01-exam')moments.add(correct[1])
  }
  assert.equal(stress.size,4)
  assert.deepEqual([...stress.values()],[2,2,2,2])
  assert.equal(coils.size,8)
  assert.deepEqual([...coils.values()],Array(8).fill(1))
  assert.equal(moments.size,4)
})

test('the dimensioned assessment drawings use only printed data, keep a text equivalent and print without controls',async()=>{
  const diagrams:Record<string,number>={}
  for(const id of revised)for(const q of await deliveries(id)){
    const f=q.figure
    if(f?.kind!=='table'||!f.apparatus)continue
    const clean={kind:f.kind,apparatus:f.apparatus,rows:f.rows,headers:f.headers,alt:f.alt}
    const plate=practicePlate(new Proxy({...clean},{
      get(source,key,receiver){
        assert.ok(Object.hasOwn(source,key),String(key))
        return Reflect.get(source,key,receiver)
      }
    }))
    assert.ok(plate,setupId(q))
    for(const [what,value] of f.rows)assert.ok(plate.description.includes(what+' = '+value+'.'))
    for(const print of [false,true]){
      const text=renderToStaticMarkup(createElement(Diagram,{item:plate,folio:'Figure',print}))
      assert.match(text,/<svg [^>]*role="img"[^>]*aria-label=/)
      assert.equal(text.includes('Enlarge diagram'),!print)
      assert.doesNotMatch(text,/NaN|Infinity|<script|<image|hints|solution/i)
      if(q.kind==='single')for(const option of q.choices)assert.ok(!text.includes(option.label))
      else for(const value of [q.key].flat())assert.ok(!text.includes('>'+value+'<'))
    }
    assert.equal(practicePlate({...f,rows:f.rows.slice(1)}),undefined)
    assert.equal(practicePlate({...f,rows:f.rows.map(([caption])=>[caption,''])}),undefined)
    assert.equal(practicePlate({...f,rows:f.rows.map(([,v])=>['Missing datum',v])}),undefined)
    diagrams[f.apparatus]=(diagrams[f.apparatus]??0)+1
  }
  assert.deepEqual(diagrams,{drop:4,datum:4,drum:3,ripple:3,radiator:3})
})

test('the fin meters keep the efficiency decision open and older thermometers still give the issued readings',async()=>{
  let earlier=0,now=0
  for(const {q} of previousWorkshop){
    if(q.id!=='11-02-test2')continue
    assert.ok(q.kind==='design'&&!q.revision)
    const [power,air,,area]=q.params
    for(let h=1;h<=20;h++){
      const [wall,conductance]=simulate(q,[String(h)])
      assert.deepEqual([wall.label,wall.unit,conductance.label,conductance.unit],['Surface','°C','Conductance','W/K'])
      close(wall.value,air+power/(area*h))
      close(conductance.value,area*h)
      earlier++
    }
  }
  for(const q of [...await deliveries('11-02-test2'),...await deliveries('11-02-exit')]){
    assert.ok(q.kind==='design'&&q.revision===2)
    const [a,b,c,d,e,f,g]=numbers(q.stem)
    const [power,base,fins,dt,eta,uncorrected]=q.slot==='exit'?[e,c,d,g-f,a/b,1]
      :q.form==='A'&&q.seed===1?[a,c,d,g-b,.80*.75,.80]
      :q.form==='A'?[a,c,d,f-b,e/100,1]
      :q.seed===0?[a,.03,.20,60-35,.6,1]
      :q.seed===1?[a,.045,.20,57-32,.75*.70,.75]
      :[a,.025,.20,57-27,.5,1]
    const available=new Set<number>(),unadjusted=new Set<number>()
    for(let h=1;h<=q.controls[0].max;h++){
      const meters=simulate(q,[String(h)])
      assert.deepEqual(meters.map(m=>[m.label,m.unit]),[['Exposed base at the limit','W'],['Ideal fins at the limit','W']])
      const [bare,full]=meters.map(m=>m.value)
      close(bare,base*h*dt)
      close(full,fins*h*dt)
      if(bare+eta*full>=power-1e-10)available.add(h)
      if(bare+uncorrected*full>=power-1e-10)unadjusted.add(h)
      now++
    }
    const minimum=Math.min(...available),before=Math.min(...unadjusted)
    assert.ok(before<minimum)
    assert.equal(grade(q,[String(before)]).pattern,'fin-credit')
    assert.equal(grade(q,[String(minimum-1)]).pattern,'film-limit')
    assert.ok(grade(q,[String(minimum)]).correct)
    assert.equal(grade(q,[String(q.controls[0].max)]).pattern,'film-minimum')
  }
  assert.equal(earlier,120)
  assert.equal(now,216)
})

test('the new relations also handle level slopes, no decay and zero-flow limits',()=>{
  assert.deepEqual(rateJump(-5,1,2,-1),{before:-1,after:-1,jump:0})
  assert.deepEqual(rateJump(-5,1,0,2),{before:-5,after:2,jump:7})
  assert.deepEqual(splitStep(10,2,4,4,12),{delay:.1,residual:1,initial:.5})
  assert.equal(shutoffAt(7,0,2),7)
  assert.equal(shutoffAt(0,5,.1),2.5)
  for(const outside of [
    ()=>rateJump(-3,2,-1,4),()=>rateJump(1,NaN,3,4),
    ()=>splitStep(0,2,3,2,1),()=>splitStep(10,0,4,2,1),()=>splitStep(10,2,2,3,1),
    ()=>splitStep(10,2,2,1,.5),()=>splitStep(10,2,2,1,0),()=>splitStep(10,2,3,0,1),
    ()=>shutoffAt(5,2,-.2),()=>shutoffAt(4,-1,.1)
  ])assert.throws(outside,RangeError)
})
