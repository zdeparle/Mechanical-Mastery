import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseQuantity,unitChoices} from '../../src/bank/units'
import {evaluate,studyNumber} from '../../src/degree/mark'
import {numerical} from '../../src/degree/instruction'

test('chemistry and electrical fields recognize equivalent dimensions and preserve prefix case',()=>{
  for(const [raw,unit,target] of [
    ['20 kg/kmol','g/mol',20],['20 g/mol','kg/mol',.02],['380 mmol/L','mol/L',.38],
    ['0.5 M','mol/m³',500],['0.4 mM','μmol/L',400],['0.2 g/mL','kg/m³',200],
    ['100.2 J/mol','kJ/mol',.1002],['2.4 kJ/(mol·K)','J/(mol·K)',2400],
    ['0.023 M/s','mol/(m³·s)',23],['1.8 μmol','mol',1.8e-6],
    ['24.5 L/mol','m³/mol',.0245],['900 nmol','mmol',.0009],['0.25 μF','nF',250],
    ['2 C','mC',2000],['2 F','μF',2e6],['1800 mAh','coulomb',6480],['20 C','K',293.15],
    ['68 F','°C',20],['5 MΩ','Ω',5e6],['5 mΩ','Ω',.005],['3 mA','A',.003],['12 μH','mH',.012],
    ['60 mV','V',.06],['30 mT','T',.03],['2 mWb','Wb',.002],['1.25 kV/m','N/C',1250],
    ['334 J/g','kJ/kg',334],['25 MJ/kg','J/kg',25000000],
    ['1 μN','nN',1000],['2.5 nN','mN',2.5e-6],['3 μW','nW',3000],['500 pJ','nJ',.5],
    ['2.3 THz','Hz',2.3e12],['1 eV','J',1.602176634e-19]
  ] as const){
    const parsed=parseQuantity(raw,unit)
    assert('value'in parsed,raw+' to '+unit)
    assert(Math.abs(parsed.value/target-1)<1e-12,raw+' to '+unit)
    for(const name of unitChoices(unit))assert('value' in parseQuantity('1 '+name,unit),name)
  }
  for(const [input,unit] of [['2 °C','mC'],['2 °F','μF'],['2 C','A'],['2 mM','mol/kg'],['2 kJ/mol','kJ'],['1 J/K','J/(mol·K)'],['1 m','mol/L'],['1 eV','V']])
    assert('error' in parseQuantity(input,unit),input+' in '+unit)
})
test('tiny values and tolerances survive display, equivalent units and grading near zero',()=>{
  const electron=1.602176634e-19
  const task=numerical('Energy','Photon','J',electron,1e-24,'',[],'')
  assert.equal(evaluate(task,'0 J').state,'miss')
  assert.equal(evaluate(task,'1 eV').state,'correct')
  assert.equal(evaluate(task,'1.60e-19 J').state,'miss')
  assert.equal(evaluate(task,studyNumber(electron)).state,'correct')
  assert.equal(studyNumber(task.abs),'1e-24')
  assert.equal(studyNumber(-3e-24),'−3e-24')
  assert.equal(studyNumber(-0),'0')
})

test('fracture, transport and design quantities respect powers of length and angle conventions',()=>{
  for(const [raw,target,value] of [
    ['8 MPa√m','MPa·√mm',8*Math.sqrt(1000)],['8 MPa sqrt(mm)','MPa·√m',8/Math.sqrt(1000)],
    ['8 kPa·√m','Pa sqrt(m)',8000],['0.42 kJ/m²','J/m²',420],['1.5 J/cm²','kJ/m²',15],
    ['2 μm/cycle','mm/cycle',.002],['25 nm/cycle','m/cycle',25e-9],
    ['1 N·m/°','N·m/rad',180/Math.PI],['10 N mm/deg','N·mm/rad',10*180/Math.PI],
    ['4 mm/kN','μm/N',4],['15 μm/kN','m/N',15e-9],['8 g·mm','kg·m',8e-6],
    ['2.3 μmol/(m²·s)','mol/(m²·s)',2.3e-6],['18 mg/(m²·s)','g/(m²·s)',.018]
  ] as const){
    const answer=parseQuantity(raw,target)
    assert('value'in answer,raw)
    assert(Math.abs(answer.value/value-1)<1e-12,raw)
    for(const u of unitChoices(target))assert('value'in parseQuantity('1 '+u,target),u)
  }
  for(const [raw,target] of [['5 MPa','MPa·√m'],['12 kg·m²','kg·m'],['2 N·m','N·m/rad'],['10 mm','m/cycle'],['1 N/mm','mm/N'],['8 J','J/m²']])
    assert('error'in parseQuantity(raw,target),raw)
})
