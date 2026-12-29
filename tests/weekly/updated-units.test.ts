import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseQuantity} from '../../src/bank/units'
import {extended} from '../../src/degree/extended'
import {readiness} from '../../src/degree/readiness'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'
import {investigations} from '../../src/degree/investigations'
import {evaluate} from '../../src/degree/mark'
import type {Exercise} from '../../src/degree/types'

// Independent examples. For powers of flow the conversion factor is raised
// to the power on the denominator, not the power on the numerator.
test('uncommon instrument, thermal, motion, storage and production units preserve their scales',()=>{
  for(const [input,unit,want] of [
    ['1000 pF/m','pF/mm',1],['0.004 kg/m','g/m',4],['0.02 %','μm/mm',.2],['0.01 mm/mm','μm/mm',10],
    ['3.2 K/cm','K/m',320],['3600 W/(L/s)^2','W/(L/min)²',1],['1 V/kN','mV/N',1],
    ['500 mJ/rad²','J/rad²',.5],['4 cm^-2','m⁻²',40000],['27 m⁻¹','mm⁻¹',.027],['6 mm²/mm³','mm⁻¹',6],
    ['216000000 Pa/(L/s)³','kPa/(L/min)³',1],['2 kN²','N²',2e6],['0.000008 mm²','μm²',8],
    ['9e6 Ω/A²','Ω/mA²',9],['2 kJ/m','J/mm',2],['3 s/mm²','s/cm²',300],
    ['50 cm²·K/W','m²·K/W',.005],['2 mm/(g·mm)','μm/(g·mm)',2000],
    ['7200 min^-2','s⁻²',2],['−6 decibels','dB',-6],['1500 N mm s/rad','N·m·s/rad',1.5],
    ['1 mA/ms','A/s',1],['10 mm²/rad²','m²/rad²',1e-5],['.012 m/rad','mm/rad',12],['1 kPa/mm','Pa/m',1e6],
    ['100 ms/part','s/part',.1],['3 pieces/min','parts/h',180],['2 starts/s','starts/h',7200],['30 blocks/h','blocks/min',.5],
    ['50 Mbit/s','MB/s',6.25],['1 GB/s','bit/s',8e9],['10 bytes','bit',80],['2 MB','kB',2000],
    ['1 MiB','MB',1.048576],['10 GiB','bytes',10737418240],['1e9 bytes','GB',1],
    ['2 V/V','mV/V',2000],['2 pp','percentage points',2],['21 command·ms','command-seconds',.021],
    ['150 g CO2e','kg CO₂e',.15],['2 person-hours/day','person-minutes/day',120]
  ] as const){
    const result=parseQuantity(input,unit)
    assert(!('error' in result),input+' in '+unit)
    assert(Math.abs(result.value-want)<Math.abs(want)*5e-13,input+' in '+unit+' gave '+result.value)
  }
  for(const [text,u] of [
    ['10 N','N²'],['1 A','A/s'],['1 µm','μm²'],['.06 N·m/rad','N·m·s/rad'],['1 MHz','s⁻²'],
    ['25%','percentage points'],['2%','g/m'],['4 MB/s','MB'],['4 kb','kB'],['2 rad/s','mm/rad'],
    ['.5 kg','kg CO₂e'],['20 parts/h','starts/h'],['2 dB','V/V'],['8 m³/s','W/(L/min)²']
  ])assert('error' in parseQuantity(text,u),text+' in '+u)
})

test('the corrected weekly fields accept a bare number and an equivalent quantity but refuse a percentage',async()=>{
  for(const [course,week,n,example] of [
    ['diffeq','01',1,'-90 K/min'],['solids','09',2,'4.5e-6 m/N'],['numerical','11',3,'10.8 Δ°F'],
    ['statistics','05',5,'-600 N·mm'],['controls','03',3,'-540 min⁻¹'],['controls','06',3,'-240 min⁻¹'],
    ['controls','09',5,'12000 N/m'],['practice','11',1,'9000 kJ']
  ] as const){
    const row=weeks.find(w=>w.course===course&&w.id===week)!
    const task=(await row.read()).practice[n-1]
    assert.equal(task.kind,'number')
    assert.equal(evaluate(task,example).state,'correct',example)
    assert.equal(evaluate(task,String(task.value)).state,'correct')
    assert.equal(evaluate(task,String(task.value*100)+'%').state,'invalid')
  }
})

test('every current numerical exercise accepts its own printed unit and an incompatible unit costs no attempt',async()=>{
  let fields=0
  function check(q:Exercise){
    if(q.kind!=='number')return
    fields++
    assert.equal(evaluate(q,q.value+' '+q.unit).state,'correct',q.label+' '+q.unit)
    assert.equal(evaluate(q,q.value+' not-a-unit').state,'invalid',q.label+' '+q.unit)
  }
  for(const w of weeks)(await w.read()).practice.forEach(check)
  for(const r of investigations)(await r.read()).tasks.forEach(check)
  for(const p of papers.filter(p=>p.current))(await p.read()).questions.forEach(({task})=>check(task))
  for(const p of extended){
    const {main,transfer}=await p.read()
    main.tasks.forEach(check);transfer.tasks.forEach(check)
  }
  for(const p of readiness)for(const e of await p.read())e.checks.forEach(check)
  assert(fields>=3626)
  const r=investigations.find(r=>r.course==='physics1'&&r.week==='13')!
  const density=(await r.read()).tasks[2]
  assert.equal(evaluate(density,'4 g/m').state,'correct')
  assert.equal(evaluate(density,'400%').state,'invalid')
})

test('the geometric tail bounds a temperature difference even when the student uses Fahrenheit',async()=>{
  const row=weeks.find(w=>w.course==='numerical'&&w.id==='03')!
  const q=(await row.read()).practice[2]
  assert(q.kind==='number'&&q.unit==='ΔK')
  // Future updates sum to 0.020 × 0.75 / (1 − 0.75). Only the scale changes.
  for(const text of ['0.060','0.060 K','0.060 ΔK','0.060 °C','0.060 Δ°C','0.108 Δ°F'])
    assert.equal(evaluate(q,text).state,'correct',text)
  for(const text of ['-273.09 °C','0.08 K'])assert.equal(evaluate(q,text).state,'miss',text)
  for(const text of ['0.060 m',''])assert.equal(evaluate(q,text).state,'invalid',text)
  assert(row.former?.[3].includes('43d75fc33972'))
})
