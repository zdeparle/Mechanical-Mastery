import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {answerGuide,evaluate,printedResult,problemKey} from '../../src/degree/mark'
import previous from '../../src/degree/earlier.json' with {type:'json'}

// Each margin is positive inside the admissible region. The last entry
// once fell within the general tolerance even though the design would fail.
type Limit=[string,(x:number)=>number,number,string,string,string]
const limits:Limit[]=[
 ['dynamics/10/2',x=>192*x-24,.125,'12.5%','0.124999999999999999','0.1246'],
 ['numerical/13/5',x=>1-4*x,.25,'250000 μs','250.000000000000001 ms','0.2504 s'],
 ['numerical/14/1',x=>x-8,8,'0.8 cm','7.99999999999999999 mm','7.999 mm'],
 ['circuits/14/2',x=>1.50-.010*x-.15,135,'135000 mV/V','135.000000000000001 V/V','135.004 V/V'],
 ['fluids/14/1',x=>4000*5*x-16000,.8,'48 L/min','799.999999999999999 mL/s','0.7995 L/s'],
 ['mechanisms/04/4',x=>30-40*x,.75,'750 g','0.75000000000000001 kg','0.751 kg'],
 ['mechanisms/08/2',x=>2.5*x-(x+120),80,'0.080 kN','79.9999999999999999 N','79.96 N'],
 ['mechanisms/11/2',x=>60*3*x-5400,30,'3 cm','29.9999999999999999 mm','29.99 mm'],
 ['measure/03/5',x=>80-(x+2*.3),79.4,'79400 Pa','79.40000000000000001 kPa','79.404 kPa'],
 ['manufacture/02/2',x=>x**2-1.44,1.2,'12 mm','1.19999999999999999 cm','1.1995 cm'],
 ['vibrations/11/4',x=>.008*50**2*x-30,1.5,'1500 g','1.49999999999999999 kg','1.499 kg'],
]
async function find(id:string){
  const [course,week,n]=id.split('/'),i=Number(n)-1
  const row=weeks.find(r=>r.course===course&&r.id===week)!
  const q=(await row.read()).practice[i]
  assert(q.kind==='number')
  return {row,q,i}
}
test('a physical constraint holds at the decimal limit and fails on the excluded side',async()=>{
  for(const [id,reserve,value,alternate,close,excluded] of limits){
    const {row,q,i}=await find(id)
    assert.equal(q.value,value,id)
    assert.equal(q.abs,0,id)
    assert(Math.abs(reserve(value))<1e-10,id)
    assert(reserve(parseFloat(excluded))<0,id)
    assert.match(answerGuide(q),/exact/)
    for(const s of [printedResult(q),alternate])assert.equal(evaluate(q,s).state,'correct',id+' '+s)
    for(const s of [close,excluded]){
      assert.equal(evaluate(q,s).state,'miss',id+' '+s)
    }
    assert(q.limitFeedback,id)
    const {below,above}=q.limitFeedback
    assert.notEqual(below,above,id)
    assert.equal(evaluate(q,String(value*.997)).note,below,id)
    assert.equal(evaluate(q,String(value*1.003)).note,above,id)
    assert.match(evaluate(q,close).note,/last digit/,id)
    assert.match(evaluate(q,'0').note,/positive/,id)
    for(const slip of q.slips??[])assert.equal(evaluate(q,String(slip.value)).note,slip.feedback,id)
    const earlier=row.former?.[i+1]
    const key=problemKey(row,i)
    assert(earlier?.some(sig=>{
      const k=key.replace(/[a-f0-9]{12}$/,sig)
      const old=previous[k as keyof typeof previous]
      return k!==key&&old?.reason==='precision'&&old.prompt===q.prompt
    }),id)
  }
})
test('converted decisions respect the stated units and the precision of repeating conversions',async()=>{
  const gravity=9.80665,inch=.0254,pound=.45359237
  const alternatives:[string,number,string][]=[
    ['numerical/13/5',.25/60,'minutes'],['numerical/13/5',.25/86400,'d'],
    ['mechanisms/04/4',.75/pound,'lbm'],['vibrations/11/4',1.5/pound*16,'oz'],
    ['vibrations/11/4',1.5*.3048/(pound*gravity),'slugs'],
    ['fluids/14/1',48/3.785411784,'US gpm'],
    ['manufacture/02/2',.012/inch,'in'],
    ['measure/03/5',79400/(pound*gravity/inch**2),'lbf/in²'],
    ['measure/03/5',79.4/(pound*gravity/inch**2),'ksi'],
    ['measure/03/5',79400*760/101325,'Torr'],
    ['measure/03/5',79400/(13595.1*gravity/1000),'mmHg'],
    ['measure/03/5',79400/(13595.1*gravity*inch),'inHg'],
    ['measure/03/5',79400/98066.5,'kgf/cm²']
  ]
  for(const [id,value,unit] of alternatives){
    const {q}=await find(id)
    assert.equal(evaluate(q,value.toPrecision(12)+' '+unit).state,'correct',unit)
    assert.equal(evaluate(q,(1.000001*value)+' '+unit).state,'miss',unit)
  }
  const {q}=await find('circuits/14/2')
  assert.equal(evaluate(q,'13500%').state,'correct')
  assert.equal(evaluate(q,'135 ratio').state,'correct')
  assert.equal(evaluate(q,'135 mV').state,'invalid')
})
