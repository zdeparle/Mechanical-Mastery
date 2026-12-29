import {test} from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import {verifyReferences,expected} from './benchmarks'
import {verify as verifyDesign,visible as design} from './design'
import {verify as verifyEnergy,visible as energy} from './energy'
import {verify as verifyMath,visible as math} from './math'
import {courses,href} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'
import {findStudy} from '../../src/degree/discovery'

// Signs and units matter as much as the last displayed digit.
const visible:Record<string,string[]>={
 'physics1/09':['0.75','6\\ \\mathrm J','3.6 J'],
 'statics/10':['-3\\ \\mathrm N','-9\\ \\mathrm{N\\,m}','right of the drive'],
 'physics2/10':['12i','-12i','2.25','0.84375 W'],
 'solids/07':['0.60','6.0','300 N'],
 'dynamics/05':['24\\ \\mathrm W','16\\ \\mathrm W','8 W'],
 'numerical/12':['-h^2/4','−1/16'],
 'fluids/11':['54.1','36.1','49.74 kPa','9.82 kPa','5.0625'],
 'measure/07':['(4,8,4)','3N/8 = 6','2/3','√2 m/s²'],
 'heat/13':['40-50=-10','0.012 mol/(m²·s)'],
 'vibrations/11':['7.81','9.18','26.84','3.16','53.32 mm','81.24 mm'],
 'machine/11':['0.826','0.082','3852'],
 'practice/09':['21 + 30 = 51','61','45 credits','9 credits','15'],
 'fracture/10':['100 unit-hours','0.020 h⁻¹','40 unit-hours'],
 'capstone2/12':['20 s','4 s','12 s','8 s','86 − 74'],
 'computing/12':['0.15 m','0.90\\ \\mathrm s','1.20 s'],
 'graphics/08':['0.05','0.10 mm','0.14 mm'],
 'calc3/13':['6x^2-2','±1/√3 m','−1.54 m³/s','+1.54 m³/s'],
 'linear/14':['b = 1 mm','a = 2 mm','(2,2)','2 mm'],
 'chemistry/10':['0.309 mol/L','0.618 mol','0.059 mol','0.118 mol'],
 'diffeq/11':['-z\\sin z','π/4','forces that constant to zero'],
 'materials/04':['100 μm','−0.10','150 MPa'],
 'thermo/12':['634.8','952.2','546.9','46.69\\%','1.764'],
 'circuits/08':['5\\ \\Omega','\\pm12','20\\ \\mathrm{mH}','139 μF'],
 'statistics/11':['8/3 mV','0.06','\\tfrac43','1.3933 mV²'],
 'mechanisms/08':['0.015 m/s','18\\ \\mathrm W','37.70','47.75\\%','50\\ \\mathrm N'],
 'controls/13':['s=-3','s=+1','Δ = −1/2'],
 'fea/09':['0.0005','400 mm²','0.8 N·mm'],
 'mechatronics/10':['0.08','0.1','tick three','−0.1 A'],
 'energy/12':['66.67','46.8 kWh','1.2 kWh'],
 'robotics/10':['3.38','1.118','5.76 rad/s²'],
 'aero/13':['h < 0.30','−0.015','h = 0.35','CN = 0.30'],
 'calc2/05':['0.04\\ \\mathrm J','2.04 J','0.04 J'],
 'manufacture/13':['64.5','1.25','0.875','66.5','107.5'],
 'capstone1/06':['1.6&0.4','1.3&3.7','0.4 points']
}

test('paper calculations agree with 173 independent reference values',()=>{
  assert.equal(verifyReferences(),173)
  assert.deepEqual(Object.keys(visible).sort(),Object.keys(expected).sort())
})

test('the other three problems per course have independent numerical derivations',()=>{
  verifyDesign()
  verifyEnergy()
  verifyMath()
  assert.deepEqual([design,energy,math].map(v=>Object.keys(v).length),[33,33,36])
})

test('every subject links its four paper checks to distinct periods and keeps answers out of search',async()=>{
  const markers={...visible,...design,...energy,...math}
  const chosen=weeks.filter(r=>r.onPaper)
  assert.equal(chosen.length,courses.length*4)
  assert.deepEqual(Object.keys(markers).sort(),chosen.map(r=>r.course+'/'+r.id).sort())
  for(const course of courses){
    const rows=chosen.filter(r=>r.course===course.id)
    assert.deepEqual(rows.map(r=>[3,7,10,14].findIndex(n=>Number(r.id)<=n)),[0,1,2,3],course.id)
  }
  let count=0,equations=0
  for(const row of chosen){
    const id=row.course+'/'+row.id,unit=await row.read(),q=unit.onPaper
    assert(q&&q.title===row.onPaper,id)
    assert.equal(unit.sections.filter(r=>r.title===q.after).length,1,id)
    assert.equal(findStudy(q.title)[0]?.href,href(row.course,row.id)+'#on-paper',q.title)
    const solution=[...q.steps.flatMap(s=>[s.text,s.math]),q.verify].join(' ')
    assert(markers[id].length>=2,id)
    for(const part of markers[id]){
      assert(solution.includes(part),id+' missing '+part)
      count++
    }
    for(const s of q.steps){
      if(!s.math)continue
      const html=katex.renderToString(s.math,{strict:'error',displayMode:true,trust:false,throwOnError:true})
      assert(!html.includes('katex-error'),id)
      equations++
    }
    assert(!findStudy(q.verify).some(t=>t.href===href(row.course,row.id)+'#on-paper'),id)
  }
  assert.equal(count,Object.values(markers).flat().length)
  assert(equations>=70+102)
})
