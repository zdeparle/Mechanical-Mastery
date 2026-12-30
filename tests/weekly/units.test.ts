import {test} from 'node:test'
import assert from 'node:assert/strict'
import {evaluate,printedResult,studyNumber} from '../../src/degree/mark'
import {extended} from '../../src/degree/extended'
import {investigations} from '../../src/degree/investigations'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'
import type {Exercise} from '../../src/degree/types'
import {convertQuantity,parseQuantity,unitChoices} from '../../src/bank/units'

// Exercise the same marker used after a student changes units, including
// alternative symbols pasted from lecture notes and common mistaken answers.
function inspect(name:string,q:Exercise,significant=10){
  if(q.kind!=='number')return
  assert.equal(evaluate(q,String(q.value)).state,'correct',name)
  for(const copy of [studyNumber(q.value,significant),printedResult(q,significant)])
    assert.equal(evaluate(q,copy).state,'correct',name+' rounded answer '+copy)
  for(const input of ['1e999','2??','0 '+(unitChoices(q.unit).includes('mm')?'kJ':'mm')])
    assert.equal(evaluate(q,input).state,'invalid',name+' '+input)
  // An integer field accepts only exact equivalents, and repeating minute
  // values cannot be rounded back to a whole tick. Exercise these separately.
  const units=q.discrete?(q.discrete==='seconds'?['s','ms','μs','ns']:q.discrete==='ratio'?['','%']:[q.unit]):unitChoices(q.unit)
  for(const u of units){
    const symbol=u==='coulomb'?'C':u==='farad'?'F':u.replace('μ','µ')
    const render=(x:number):string=>convertQuantity(x,q.unit,u).toExponential(13).replaceAll('-','−')+' '+symbol
    const input:string=render(q.value)
    assert.equal(evaluate(q,input).state,'correct',name+' '+input)
    for(const s of q.slips||[]){
      const check=evaluate(q,render(s.value))
      assert.equal(check.state,'miss',name+' '+render(s.value))
      assert.equal(check.note,s.feedback,name+' '+render(s.value))
    }
  }
}
test('weekly problems accept equivalent units and diagnose the same mistakes after conversion',async()=>{
  for(const row of weeks){
    const w=await row.read()
    for(const [i,q] of w.practice.entries())inspect(row.course+'/'+w.id+'/'+(i+1),q)
  }
})
test('investigation calculations and misconceptions survive unit conversions',async()=>{
  for(const row of investigations){
    const lab=await row.read()
    for(const [i,q] of lab.tasks.entries())inspect(row.course+'/lab-'+row.week+'/'+(i+1),q)
  }
})
test('extended practice uses the same units and slip checks in both parts',async()=>{
  for(const row of extended){
    const p=await row.read()
    for(const [i,q] of [...p.main.tasks,...p.transfer.tasks].entries())inspect(row.course+'/case-'+row.week+'/'+(i+1),q)
  }
})
test('exam questions preserve signed values and give consistent feedback in every offered unit',async()=>{
  for(const paper of papers){
    const p=await paper.read()
    for(const [i,row] of p.questions.entries())inspect(paper.course+'/'+paper.id+'/'+(i+1),row.task,8)
  }
})
test('symbol meanings respect the requested physical quantity',()=>{
  for(const [text,unit,x] of [
    ['2.8 kN·m²','N·mm²',2.8e9],['1000 kN mm²','N·m²',1],['3600 MJ','MW·h',1],['0.025 kg/kg','g/kg',25],['1.5 MWh','kWh',1500],
    ['1.25e−9 C','nC',1.25],['0.0000125 F','μF',12.5],['1.6e−19 coulomb','coulomb',1.6e-19],
    ['1.6e−19 J','eV',1.6/1.602176634],['32 F','°C',0],['0 C','K',273.15],
    ['2.5 kJ/mol','J/mol',2500],['100 mmol/L','mol/m³',100],['0.025 M/s','mmol/(L·s)',25],
    ['0.00030 Ω·m','μΩ·cm',3e4],['1 mH','H',.001],['1 V·s','Wb',1],
    ['2.1 mA','A',.0021],['2 N/C','V/m',2],['2 kJ/(mol·K)','J/(mol·K)',2000]
  ]as const){
    const p=parseQuantity(text,unit)
    assert.ok('value'in p&&Math.abs(p.value-x)<=1e-12*Math.max(Number.MIN_VALUE,Math.abs(x)),text)
  }
  for(const [text,u] of [['5 N·m','N·m²'],['5 N·m²','J'],['5 F','coulomb'],['1 C','farad'],['0 °C','nC'],['1 °F','μF'],['1 mol/kg','mol/L'],['20 W','J'],['9 C','A']])
    assert.ok('error'in parseQuantity(text,u),text)
})
