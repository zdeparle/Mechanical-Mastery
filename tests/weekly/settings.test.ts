import test from 'node:test'
import assert from 'node:assert/strict'
import {specifiedLimit} from '../../src/degree/discrete'
import {evaluate,answerGuide,convertedReading} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import type {Exercise} from '../../src/degree/types'

type Numeric=Extract<Exercise,{kind:'number'}>
function boundary(value:number,unit:string):Numeric{
  return {kind:'number',unit,value,abs:0,context:'specified limit',label:'Selection',
    hint:'Check the setting on each side.',check:'The next increment fails.',prompt:'Specify the limit.',solution:[]}
}
const cases:[number,string,string[],string[],string][]=[
  [46.71,'L/min',['4671e-2','0.7785 L/s','778.5 mL/s','2.8026 m³/h','46710 mL/min'],
    ['46.705','46.710000000000001 LPM','778.499999999999999 mL/s'],'46.71 L'],
  [36,'N',['3.60e1','3.6e-2 kN','36 kg m/s²','36000000 μN','36000000000 nN'],
    ['36.04','36.0000000000000001 N','0.03600000000000000001 kN'],'36 N·m'],
  [15,'kN',['15000000 mN','15000 N','15e-3 MN'],['15.01','15000.00000000000000001 N'],'15 kg'],
  [1.2,'m/s',['1200 mm/s','72 m/min','7200 cm/min','4.32 km/h','1.2 m·s⁻¹'],
    ['1.201','1.2000000000000001','4.3200000000000001 km/h'],'1.2 m/s²'],
  [75,'mm²',['.75 cm²','75e-6 m²','75000000 μm²','7.5e-11 km²','7.5e-9 ha'],
    ['74.9','74.999999999999999','0.0000749999999999999999 m²'],'75 m'],
  [103.3,'°C',['376.45 K','217.94 °F','677.61 °R','103.30 Celsius'],
    ['103.4','217.94000000000000007 °F','376.450000000000001 K'],'103.3 ΔK'],
  [.375,'mm/s',['375 μm/s','375 µm·s⁻¹','375 um / s'],['375.000000000000001 µm/s','374.999999999999999 μm/s'],'375 μm/s²'],
  [.75,'N·m·s',['750 mJ·s','750000 kg·mm²/s','0.00075 kN·m·s','750 N·m·ms'],
    ['750.0000000000000001 mJ·s','0.7499999999999999999 N·m·s'],'0.75 Nms'],
  [.025,'mol',['25 mmol','25000000 nmol','25000 μmol','0.000025 kmol'],
    ['25000.000000000000001 μmol','24.999999999999999999 mmol'],'25 mmol/L'],
  [5,'kHz',['5e-9 THz','5e-6 GHz','0.005 MHz','5000000 mHz','300000 1/min','18000000 1/h'],
    ['5000.0000000000000001 Hz','299999.99999999999999 1/min'],'5 rad/s'],
  [1500,'mg',['1.5 g','0.0015 kg','0.0000015 t'],
    ['1.499999999999999999 g','1500.00000000000001 mg'],'1.5 mg/L'],
  [.375,'kN·m',['375 N·m','375000 N·mm'],['375.0000000000000001 N·m'],'375 N'],
  [170,'N/m',['.17 kN/m','0.17 N/mm','0.00017 MN/m','0.00017 N/μm'],
    ['0.169999999999999999 kN/m','170.0000000000000001 N/m'],'170 N·m'],
  [2253.125,'cost units',['2253.125 cost unit'],['2253.1250000000000001 cost units'],'2253.125 USD'],
  [12.5,'mF',['0.0125 F','0.0125 farad','12.5e-3 C/V'],['0.0125000000000000001 F'],'0.0125 °F'],
  [.12,'mF',['120 μF'],['120.0000000000000001 μF'],'0.12 K'],
  [2.1,'mA',['0.0021 A'],['2099.99999999999999999 μA'],'2.1 K'],
  [200,'USD',['$200','USD 200'],['USD 200.00000000000000001'],'200 USD/yr'],
  [.3,'ΔK',['0.54 Δ°F','0.3 K','0.3 °C','0.54 °F','0.54 F','0.54 °R'],['0.540000000000000001 Δ°F'],'0.3 K/s'],
  [.25,'MB',['250000 bytes'],['249999.99999999999999 bytes'],'0.25 Mb/s'],
  [.0003,'rad',['300 μrad','0.0171887338539247°'],['0.300000000000000001 mrad','0.01718873384°'],'0.3 rad/s'],
  [.015811,'',['1.5811%','15811 ppm','0.015811 ratio'],
    ['.015813','1.58110000000000001%','15811.000000000000001 ppm'],'0.015811 m'],
]
test('a finite setting must be exact, including in alternative units',()=>{
  for(const [value,unit,right,wrong,dimension] of cases){
    const q=boundary(value,unit)
    assert.match(answerGuide(q),/exact value/)
    for(const raw of right){
      assert.equal(syntax(q,raw),'',raw)
      assert.equal(evaluate(q,raw).state,'correct',raw)
    }
    for(const raw of wrong){
      assert.equal(syntax(q,raw),'',raw+' is well-formed')
      assert.equal(evaluate(q,raw).state,'miss',raw)
      assert.equal(convertedReading(q,raw)?.reading,undefined,raw)
    }
    assert.equal(evaluate(q,dimension).state,'invalid',dimension)
  }
  const q={...boundary(103.3,'°C'),unitWords:'v1'} as const
  assert.equal(evaluate(q,'103.30 degrees Celsius').state,'correct')
  assert.equal(evaluate(q,'103.3000000000000001 degrees Celsius').state,'miss')
  assert.equal(evaluate(boundary(0,'°C'),'0e9999999').state,'correct')
  assert.equal(evaluate(boundary(-40,'°C'),'−40 °F').state,'correct')
  assert.equal(evaluate(boundary(-273.15,'°C'),'0 K').state,'correct')
})
test('earlier speed questions keep their accepted unit spellings',()=>{
  const saved={...boundary(.375,'mm/s'),context:undefined}
  assert.equal(evaluate(saved,'375 μm/s').state,'invalid')
  assert.equal(evaluate(boundary(1.2,'m/s'),'1200000 μm/s').state,'invalid')
  assert.equal(evaluate(boundary(.375,'mm/s'),'375 μs⁻¹').state,'invalid')
})
test('a clearance expressed in micrometres can resolve a fraction of a nanometre',()=>{
  const q={...boundary(7.5092,'μm'),context:'length limit'} as const
  assert.equal(evaluate(q,'7509.2 nm').state,'correct')
  assert.equal(evaluate(q,'7509.199999999999999 nm').state,'miss')
  assert.equal(evaluate(q,'7.5092 μm²').state,'invalid')
})
test('only repeating conversions have room for the final digit',()=>{
  const pound=.45359237*9.80665
  const trials:[number,string,number,string][]=[
    [170,'N/m',170*.3048/pound,'lbf/ft'],[170,'N/m',170*.0254/pound,'lbf/in'],
    [36,'N',36/pound,'lbf'],[36,'N',36*16/pound,'ozf'],[15,'kN',15/pound,'kip'],
    [560,'N',560/9.80665,'kgf'],[75,'mm²',75/25.4**2,'in²'],[75,'mm²',75/304.8**2,'ft²'],
    [75,'mm²',75/914.4**2,'yd²'],[1.2,'m/s',1.2/.3048,'ft/s'],[1.2,'m/s',72/.0254,'in/min'],
    [1.2,'m/s',1.2*3600/1609.344,'mph'],[1.2,'m/s',1.2*3600/1852,'knots'],
    [46.71,'L/min',46.71/3.785411784,'US gal/min'],[46.71,'L/min',46.71/4.54609,'UK gpm'],
    [46.71,'L/min',.04671/.3048**3,'cfm']
  ]
  for(const [key,unit,reading,alternative] of trials){
    const q=boundary(key,unit)
    const text=reading.toPrecision(12)+' '+alternative
    assert.equal(evaluate(q,text).state,'correct',text)
    assert.equal(evaluate(q,(reading*1.00000001)+' '+alternative).state,'miss',text)
  }
  assert(specifiedLimit('1 lbf',4.4482216152605,'N'))
  assert(!specifiedLimit('1.000000000000001 lbf',4.4482216152605,'N'))
  assert(!specifiedLimit('59.99 Hz',60,'N'))
  assert(!specifiedLimit('3e309',30,'N'))
})
