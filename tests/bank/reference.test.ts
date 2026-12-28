import { strict as a } from 'node:assert'
import { test } from 'node:test'
import { getItem, grade, simulate } from '../../src/bank'
import type { Answer, Slot } from '../../src/bank'

// A second path for arithmetic checks. Hand derivations at seed zero use
// rounded engineer-facing values, independent of computed item keys and models.
const check = async (skill: string, slot: Slot, expected: Answer) => {
  const item=await getItem(skill,slot)
  const graded=grade(item,expected)
  a.ok(graded.correct,skill+' '+slot+' '+JSON.stringify(expected)+' '+graded.feedback)
}
test('01 • camera base units, vector reversal, folded track and dropped parcel',async()=>{
  await check('01-01','apply','2.4 m/s')          // 600 mm in a quarter second
  await check('01-01','exit','3.6 cm')           // 300 mm/s for 120 ms
  await check('01-02','exit',['−1.5 cm','0.011 m'])
  await check('01-02','test1','3 m/s')           // 3–4–5
  await check('01-03','apply',['8 m','400 cm'])  // +6, −2
  await check('01-03','test1',['2','6','6','4'])
  await check('01-04','apply','800 mm')          // 2 m/s average for 400 ms
  await check('01-04','transfer','1.2 m')
})
test('04 • perpendicular arms, rigid reactions, truss and tipping thresholds',async()=>{
  await check('04-01','apply','0.015 kN·m')       // 100 N through a 150 mm arm
  await check('04-01','test2',['−150 N','−37500 N·mm'])
  await check('04-02','apply',['180 N','60 N']) // load one quarter along span
  await check('04-02','test2','3125 mm')
  await check('04-03','apply','0.6 kN')          // vertical share 300 N per rod at 30°
  await check('04-03','exit','−400 N')          // brace compression with 3:4 slope
  await check('04-04','transfer','1000 mm')     // .4 m half base at μ=.4
  await check('04-04','exam','60 cm')
})
test('06 • internal forces, section units, central load and one-mode elastic limit',async()=>{
  await check('06-01','apply',['−60 N','0.18 kN·m']) // right half is 3 m × 60 N
  await check('06-01','transfer','−31.5 N·m')
  await check('06-02','apply','11.390625 cm^4') // rectangle 1.5 by 4.5 cm
  await check('06-02','transfer','41.68%')      // 1 − .8 × .9³
  await check('06-03','apply','156.25 μm')      // 2.5 mm / 16
  await check('06-03','exit','24 N/mm²')        // 72 N·m, section modulus 3000 mm³
  await check('06-04','apply','2221 N')          // π² × 900 / 4
  await check('06-04','debug','1 kN')
  const item=await getItem('06-03','test2')
  a.ok(grade(item,['25']).correct)
  a.ok(grade(item,['32']).correct)
  a.ok(!grade(item,['24']).correct)
  a.ok(Math.abs(simulate(item,['24'])[1].value-0.542535)<0.000001)
})
test('11 • conduction, fin efficiency, radiative exchange and exponential decay',async()=>{
  await check('11-01','apply','12 K')            // pad R=1 K/W
  await check('11-01','transfer','9 W')         // 6 W + 3 W
  await check('11-02','apply','48 W')           // conductance 1.2 W/K
  await check('11-02','debug','108 W')          // effective area .18 m²
  await check('11-03','apply','31.33 W')        // .08 × 5.67e−8 × 6.90625e9
  await check('11-03','test2','400 cm²')
  await check('11-04','apply','42.07 °C')       // 20 + 60/e
  await check('11-04','exam','−15 K/min')       // −100 W and 400 J/K
})


test('02 • rate signs, tangent projection, area and binding speed limit',async()=>{
  await check('02-01','apply','−0.006 m/s') // fall of 18 mm in three seconds
  await check('02-01','test1','23 mm')
  await check('02-02','apply','8 mm/s')      // symmetric slope at t = 2
  await check('02-02','test1','21.5 mm')    // advance 1.5 mm in 0.1 s
  await check('02-03','apply','16 m')        // 2 + 12 + 2
  await check('02-03','test1',['−2 m','10 m'])
  await check('02-04','apply',['4'])         // 4 m under a triangle of peak 2 m/s
  await check('02-04','transfer','60 mm')   // 12 cm base, two 6 cm flanges
})
test('03 • transferred contact, braking, cable work and rebound impulse',async()=>{
  await check('03-01','test2','80 N')     // 140 N weight less 60 N strap
  await check('03-02','apply','3 m/s²')   // 36 N net and 12 kg
  await check('03-02','test2','14 N')     // 7 kg crate at 2 m/s²
  await check('03-03','apply','150 J')    // half the 100 N pull over 3 m
  await check('03-03','test2','20 J')
  await check('03-04','apply','−0.2 kN')  // remove 24 N·s over 120 ms
  await check('03-04','debug','−14 kg m/s')
})


test('05 • stress reference, elastic recovery, compatibility and shaft selection',async()=>{
  await check('05-01','apply',['120 N/mm²','1200 με']) // .12 mm over 100 mm
  await check('05-01','exit','−0.05%')
  await check('05-02','apply','200000 MPa')          // 120 MPa at 600 microstrain
  await check('05-02','debug','0.45%')                 // .60 less .15 percentage points
  await check('05-03','apply','250 μm')               // 500 με over 500 mm
  await check('05-03','debug',['2 kN','4 kN'])       // 6 kN split 1:2
  await check('05-03','transfer','−72 MPa')
  await check('05-04','apply','25.465 MPa')           // 40 N·m / 1571 mm³
  await check('05-04','debug','0.015279 rad')
  const item=await getItem('05-04','exit')
  a.ok(grade(item,['20']).correct)
  a.equal(grade(item,['19']).status,'partial')
  a.equal(grade(item,['21']).status,'partial')
  a.ok(Math.abs(simulate(item,['20'])[0].value-.91189)<.0001)
})

test('exposure follows the actual prompt across re-shuffles and new seeds',async()=>{
  const {scenarioId}=await import('../../src/bank/scenario')
  const repeated=await getItem('06-03','concept',0)
  a.equal(scenarioId(repeated),scenarioId(await getItem('06-03','concept',2)))
  a.notEqual(scenarioId(repeated),scenarioId(await getItem('06-03','concept',1)))
  const plot=await getItem('02-01','apply',0)
  a.notEqual(scenarioId(plot),scenarioId(await getItem('02-01','apply',1)))
  a.equal(scenarioId(plot),scenarioId(await getItem('02-01','apply',4)))
})

test('07 • spindle signs, equivalent inertia, resonance and ring-down',async()=>{
  await check('07-01','apply','10 rev/s')        // 600 rpm
  await check('07-01','test2',['.4 m/s²','16 m/s²']) // 4 cm radius, 10 rad/s² and 20 rad/s
  await check('07-02','apply','40 rad/s²')      // 1.6 N·m acting on .04 kg·m²
  await check('07-02','transfer','5000 kg·mm²') // 2 kg at 50 mm
  await check('07-03','apply','31.831 Hz')       // 200 rad/s
  await check('07-03','debug','40 Hz')          // four periods in .1 s
  await check('07-04','apply','40 Hz')          // .8 of 50 Hz
  await check('07-04','test1','10 kg/s')        // a tenth of critical damping
  await check('07-04','test2','201.18 ms')      // ln(5)/8
})

test('08 • fixed gear ratio, robust torque interval, load path and bolt amplitude',async()=>{
  await check('08-01','apply',['−30 rad/s','10.8 N·m']) // 324 W delivered
  await check('08-01','transfer','1600 N·mm')           // 7.2 N·m at pinion
  await check('08-02','debug',['13333 N','20 kN'])    // T = 32 N·m and 10 mm
  await check('08-02','test2',['26.4 N·m','32 N·m']) // .22 × 12 × 10 and .16 × 20 × 10
  await check('08-03','apply',['14 kN','6000 N'])    // 12 ± parts of 8
  await check('08-03','exit','16 kN')                 // only 3/4 of load relieves compression
  await check('08-04','apply','70%')                 // 90/200 and 150/600
  await check('08-04','exit','25 MPa')               // ±1 kN over 40 mm², stays closed
  await check('08-04','test2','100 MPa')             // ±5 kN over 50 mm², opens
  for(const form of ['A','B'] as const){
    const mount=await getItem('08-03','test2',0,form)
    const valid=[]
    for(let p=8;p<=24;p++) if(grade(mount,[String(p)]).correct) valid.push(p)
    a.deepEqual(valid,form==='A'?[13,14,15,16]:[16,17,18])
  }
})

test('09 • state reference, leak, signed cycle area and reservoir entropy',async()=>{
  await check('09-01','apply','0.275 L')             // 35 cm³ pocket and 240 cm³ swept
  await check('09-01','debug','0.78 bar')          // 98 kPa less 20 kPa
  await check('09-01','exit','625 L/kg')           // 5 L over .008 kg
  await check('09-02','apply','124717 Pa')         // 50 mol/m³ at 300 K
  await check('09-02','transfer','16.6667%')       // (3/4)/(9/10) remains
  await check('09-03','debug','630 kPa·L')         // 210 kPa mean over 3 L
  await check('09-03','test1','300 J')             // clockwise, width 2 L by 150 kPa
  await check('09-03','test2',['−330 J','−.33 kJ'])
  await check('09-04','exit','.8 J/K')             // 2.8 J/K gained, 2 J/K lost
  await check('09-04','transfer','100 J')          // refrigeration COP 9
  await check('09-04','mixed','11.526 J/K')        // 2 mol at R ln 2 per mole
  const reverse=await getItem('09-03','test1',0,'B')
  a.ok(grade(reverse,'−450 J').correct)            // width 3 L and reversed traversal
})

test('10 • manometer sign, volume conversion, head loss and pump operating envelope',async()=>{
  await check('10-01','exit','5.4936 kPa')              // .56 m effective water
  await check('10-01','mixed','−.5886 kPa')             // chamber side 60 mm higher
  await check('10-02','apply','2.54648 m/s')           // 200 cm³/s and π/4 cm²
  await check('10-02','test1',['.24 L/s','240 g/s'])
  await check('10-02','exam','15 mm/min')
  await check('10-03','apply','134570 Pa')              // 180 kPa minus 16 and 29.43
  await check('10-03','debug','2.03874 m')             // ten velocity heads at 2 m/s
  await check('10-03','test2','392.4 W')               // 2 kg/s and 12 m at 60%
  await check('10-04','apply',['10 L/min','8 m'])     // 12 − .04(100) = 2 + .06(100)
  await check('10-04','test1','337500000 s²/m⁵')      // .09375 m/(L/min)²
  for(const form of ['A','B'] as const){
    const pump=await getItem('10-04','test2',0,form)
    const valid=[]
    for(let pct=50;pct<=100;pct++) if(grade(pump,[String(pct)]).correct) valid.push(pct)
    a.deepEqual(valid,form==='A'?[73,74,75,76,77,78,79,80]:[84,85,86,87,88,89,90])
  }
})

test('12 • hot fit, worst-case stack, compensation and validation uncertainty',async()=>{
  await check('12-01','apply',['−.02 mm','180 μm'])    // 80 ± 100 μm
  await check('12-01','exit','19.87 mm')
  await check('12-01','transfer','−3.625 μm')          // 40.046 vs 40.049625
  await check('12-02','debug',['145 μm','165 μm'])     // corrected center .155 mm
  await check('12-02','test2','5 μm')                  // standard deviations 3 and 4
  await check('12-03','debug','51.0204 mm')           // .98 × 51.0204 = 49.999992
  await check('12-03','transfer','12180 μm')           // tab plus two half cuts
  await check('12-04','transfer','60 μm')              // .6 mm / 30 N over 3 N
  await check('12-04','test1','1.78885')              // 4 / √5
  const n=await getItem('12-03','debug')
  a.equal(grade(n,'51 mm').pattern,'base')           // 2% of the wrong reference
  a.ok(!grade(n,'51.021 mm').correct)                // tight dimensional tolerance
})

test('chapter forms independently checked for changed readings and requirements',async()=>{
  // 15 kN initially, permissible losses 3 and 5 kN on a 150 N/μm bolt.
  const cases:[string,Slot,string,string][]=[
    ['01-04','test2','1.8 m','4.05 m'],['02-02','test2','2 s','3 s'],['02-03','test2','4 m/s','5 m/s'],
    ['03-01','test2','80 N','180 N'],['07-02','test2','0.05 kg m²','0.08 kg m²'],
    ['08-02','test1','0.020 mm','33.333 μm'],['08-04','test1','135 MPa','126 MPa'],
    ['09-04','test2','150 J','180 J'],['10-01','test1','1.5 m','2 m'],['10-01','test2','780 kg/m³','820 kg/m³'],
    ['11-03','test2','400 cm²','600 cm²'],['11-04','test1','43.281 s','57.708 s'],
  ]
  for(const [skill,slot,x,y] of cases) {
    const formA=await getItem(skill,slot), formB=await getItem(skill,slot,0,'B')
    a.ok(grade(formA,x).correct && grade(formB,y).correct,skill+' '+slot)
    a.ok(!grade(formA,y).correct && !grade(formB,x).correct)
  }
})
