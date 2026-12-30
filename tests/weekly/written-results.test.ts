import assert from 'node:assert/strict'
import {test} from 'node:test'
import {weeks} from '../../src/degree/editions'
import {evaluate,printedResult} from '../../src/degree/mark'
import values from './written-results.json' with {type:'json'}
const entries:Record<string,string>=values

// Some project problems give the final number in display math. Interpret
// the terminal TeX unit, relation and space. Never replace digits, signs or separators.
function unitText(m:string){
 return m.replace(/\\ \\mu\{\\rm m\}/g,' μm')
  .replace(/\\ \{\\rm ([A-Za-z/]*(?:\^2)?)\}/g,(_,u:string)=>' '+u.replace('^2','²'))
  .replace(/\\(?:approx|le|ge|to)(?=[-+\d])/g,'=')
  .replace(/\\[, ]\\mathrm(?:\{([A-Za-z/^23,\\ ]+)\}| ([A-Za-z]))(\^[23])?/g,(_,long:string,one:string,exp:string)=>
   ' '+((long||one)+(exp||'')).replace(/\\cdot\s?/g,'·').replace(/\\,/g,' ').replace(/\^2/g,'²').replace(/\^3/g,'³'))
  .replace(/\^\\circ\b/g,'°')
}
function hasResult(text:string,literal:string){
  const escaped=literal.replace(/[.*+?^{}()|[\]\\]/gu,'\\$&')
  return new RegExp('(?<![.\\d,−+\\-/])'+escaped+'(?![\\d\\p{L}%/]|\\.\\d)','u').test(text)
}
test('a rate, signed result or grouped numeral cannot satisfy a smaller fragment',()=>{
  for(const wrong of ['−12 mm','1.12 mm','1,012 mm','0/12 mm','12 mm/s'])assert(!hasResult(wrong,'12 mm'))
  assert(!hasResult('The retained mass is 0.5%.','0.5'))
  assert(hasResult('The normalized output is 0.5.','0.5'))
})
test('an unsigned fragment of a signed quantity cannot satisfy a solution check',()=>{
 for(const fragment of ['−12 mm/s','-12 mm/s','+12 mm/s','1.12 mm/s','312 mm/s','9,012 mm/s'])
  assert.equal(hasResult(fragment,'12 mm/s'),false)
 assert.equal(hasResult('Velocity is −12 mm/s.','−12 mm/s'),true)
})
test('numerical readings shown in weekly solutions are accepted in their written units',async()=>{
 const seen=new Set<string>()
 for(const row of weeks){
  const w=await row.read()
  for(const [i,q] of w.practice.entries()){
   if(q.kind!=='number')continue
   const label=[row.course,row.id,i+1].join('/')
   const answer=entries[label]
   assert(answer&&!seen.has(label),label)
   seen.add(label)
   assert(q.solution.some(s=>hasResult(s.text,answer)||s.math&&hasResult(unitText(s.math),answer)),
     label+' should contain the answer '+answer)
   assert.equal(evaluate(q,answer).state,'correct',label+' '+answer)
   assert.equal(evaluate(q,printedResult(q)).state,'correct',label+' generated answer')
  }
 }
 assert.equal(seen.size,1461)
 assert.deepEqual(seen,new Set(Object.keys(entries)))
})
test('the clamp throughput uses the whole-millisecond setting',async()=>{
 const w=await weeks.find(r=>r.course==='machine'&&r.id==='01')!.read()
 const duty=160**2*.40+80**2*.60+30**2
 const required=Math.ceil(1000*duty/(75*75))
 const parts=(60000/required).toFixed(2),continuous=(60*75**2/duty).toFixed(2)
 assert.equal(required,2664)
 assert.notEqual(parts,continuous)
 const explanation=w.worked[2].steps.map(s=>s.text).join(' ')
 assert(explanation.includes((required-2000)+' ms'))
 assert(explanation.includes(parts+' parts/min'))
})
test('the plane shear cut admits a rigid rotation after vertical translation has been fixed',async()=>{
 const w=await weeks.find(r=>r.course==='fea'&&r.id==='07')!.read()
 const read=w.onPaper!.steps.map(t=>t.text).join(' ')
 const shear=.001,theta=.0004
 const translated=(x:number,y:number)=>[(shear-theta)*y,(shear+theta)*x]
 const [u0,v0]=translated(0,0),[u50,v50]=translated(50,0)
 assert.deepEqual([u0,v0,u50],[0,0,0])
 assert.notEqual(v50,shear*50)
 assert.equal(translated(0,1)[0]+translated(1,0)[1],2*shear)
 assert.match(read,/rigid rotation/i)
 assert(read.includes((shear*50).toFixed(3)+' mm'))
})

test('equal damping ratios can occur at different natural frequencies',async()=>{
  const w=await weeks.find(w=>w.course==='vibrations'&&w.id==='10')!.read()
  const q=w.practice[2]
  assert(q.kind==='number')
  for(const omega of [15,20]){
    const ratio=.5*(.60/omega+.002*omega)
    assert(Math.abs(ratio-.035)<1e-14)
    assert.equal(evaluate(q,String(ratio)).state,'correct')
  }
  assert(q.check.includes('15 rad/s')&&q.check.includes('0.035'))
})
test('the 19th observation still misses the specified one-sided power threshold',async()=>{
  const w=await weeks.find(w=>w.course==='statistics'&&w.id==='08')!.read()
  const q=w.practice[4]
  const shifted=(n:number)=>4*Math.sqrt(n)/6-1.645
  assert(shifted(19)<1.282&&shifted(20)>=1.282)
  assert.equal(evaluate(q,'20').state,'correct')
  assert.equal(evaluate(q,'19').state,'miss')
  assert(q.check.includes('2.906')&&q.check.includes('2.981'))
})
