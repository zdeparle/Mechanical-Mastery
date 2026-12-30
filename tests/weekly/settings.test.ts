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
test('only repeating conversions have room for the final digit',()=>{
  const pound=.45359237*9.80665
  const trials:[number,string,number,string][]=[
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
