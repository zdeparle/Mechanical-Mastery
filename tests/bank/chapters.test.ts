import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { answerText, getItem, grade, scenarioId } from '../../src/bank'
import type { Form, Item } from '../../src/bank'
import { skills } from '../../src/course/catalog'

type Slot='test1'|'test2'
const chapterSlots=['test1','test2'] as const
async function settings(skill:string,slot:Slot,form:Form) {
  const deliveries=new Map<string,Item>()
  for(let seed=0;seed<20;seed++){
    const item=await getItem(skill,slot,seed,form)
    deliveries.set(scenarioId(item),item)
  }
  return [...deliveries.values()]
}

function workedResponse(item:Item) {
  if(item.kind!=='multi'&&item.kind!=='fbd')return answerText(item,item.key)
  return item.choices.filter(c=>item.key.includes(c.id)).map(c=>c.label).sort().join(' | ')
}

test('changing chapter forms after any number of attempts changes the worked answer',async t=>{
  let pairs=0,deliveries=0
  for(const {id} of skills) for(const slot of chapterSlots) {
    const left=await settings(id,slot,'A'),right=await settings(id,slot,'B')
    deliveries+=left.length+right.length
    for (const a of left) for(const b of right) {
      pairs++
      const name=a.id+' A'+a.seed+' / B'+b.seed
      assert.notEqual(workedResponse(a),workedResponse(b),name)
      if('values' in a){
        assert.equal(grade(a,b.key).correct,false,name)
        assert.equal(grade(b,a.key).correct,false,name)
      }
      if(a.kind==='design'){
        // Only a change of form is tested here. A deeper section can remain
        // feasible for several loads on the same drawing, which is legitimate.
        assert.equal(a.controls.length,1)
        const c=a.controls[0]
        for(let x=c.min;x<=c.max;x+=c.step){
          const answer=[String(x)]
          if(grade(a,answer).correct)assert.equal(grade(b,answer).correct,false,name+' at '+x)
        }
      }
    }
  }
  t.diagnostic(`${deliveries} distinct chapter questions across ${pairs} combinations of A and B`)
})

// Reference worksheet for the first same-form retake. Each row contains
// test1 [A,B] and test2 [A,B]. Readings come from the delivered prose, table
// or plotted coordinates. No bank formulas, solution keys or option numbers.
type Reference=number|string|number[]|RegExp|RegExp[]|{min:number,max:number}
type Pair=[Reference,Reference]
const interval=(min:number,max:number)=>({min,max})
const pi=Math.PI

const firstRetake:Record<string,[Pair,Pair]>={
  '01-01':[[16.2,10.8],[/^About 540 kg$/,/^About 389 kg$/]], // 2160 parts per hour
  '01-02':[[4.5,-4.5],[120/Math.sqrt(3),120]], // signed 3–4–5 triangle and oblique loads
  '01-03':[[[3,7,7,5],[3,-1,-1,1]],['4 s','3 s']],
  '01-04':[[.8,-.9],[3.2,6.05]],               // −2.2 − (−3), −1.5 − (−.6) at the second release

  '02-01':[[29,44],[/^The sensor adds the same zero offset/,/^The reported position stays frozen/]],
  '02-02':[[33,27.6],[15/6,28/8]],             // first derivative vanishes at each turn
  '02-03':[[[-3,15],[-6,18]],[15/2.5,24.5/3.5]],
  '02-04':[[22.5,18],[/^10 s$/,/^12 s$/]],    // shorter runs violate one bound

  '03-01':[[[/^Weight /,/^Floor normal /,/^Rope tension \(60° below the right/],
            [/^Weight /,/^Floor normal /,/^Rope tension \(53\.13° below the left/]],['100 N','200 N']],
  '03-02':[[24,-36],[8,12]],                   // only B's 4 kg sees contact as the sole drive
  '03-03':[['120 J','−210 J'],[35,52.5]],      // mean press force 175 N
  '03-04':[[600,300],[/^It moves right with momentum magnitude 19/,/^It moves right with momentum magnitude 8/]],

  '04-01':[[30,-30],[[-120,-36],[120,36]]],
  '04-02':[[/^Both reactions are positive and the left/,/^Only the left pad carries/],[3.75,2]],
  '04-03':[[480/Math.sqrt(3),480],[/^Balance the vertical force/,/^Balance the horizontal force/]],
  '04-04':[[.35,.30],['330 mm','440 mm']],     // moments 264 N·m against 800 N and 600 N

  '05-01':[['90 MPa','−67.5 MPa'],[60,80]],
  '05-02':[[750,1500],[/^320 MPa$/,/^300 MPa$/]],
  '05-03':[[45,22.5],[16.5,19.5]],             // both second springs shorten 0.30 mm
  '05-04':[[60*256*pi/1000,45*256*pi/1000],[(5/4)**4,(7/4)**4]],

  '06-01':[[140,165],[100,150]],               // shear integrals over 2 and 3 m, then two lights
  '06-02':[[1280,2880],[21.5,18]],             // remaining 480 mm² after removing 120
  '06-03':[[1.5,3.5],[interval(27,30),interval(21,24)]],
  '06-04':[[/^Pin–fixed, K ≈ 0\.699/,/^Fixed–fixed, K = 0\.5/],[18237.8,29310.8]],

  '07-01':[[-8,4],[[.6,24],[.3,13.5]]],
  '07-02':[[.48,.16],[.1,.12]],                // incremental slope removes constant drag
  '07-03':[[.2,.8],[Math.sqrt(45000)/(2*pi),Math.sqrt(67500)/(2*pi)]],
  '07-04':[['12 kg/s','19.2 kg/s'],[Math.log(5)/10,Math.log(4)/10]],

  '08-01':[['85%','78%'],[/^60 teeth$/,/^80 teeth$/]],
  '08-02':[[3000/180,5000/180],[[31.68,38.4],[30,34.56]]], // 15 kN initially in each
  '08-03':[[.125,.4],[interval(11,12),interval(20,21)]],
  '08-04':[[120,112],[110,8000/120]],          // each separates before the peak of 20 kN

  '09-01':[[[/^Sample mass$/,/^Occupied volume$/,/^Number of molecules$/],
            [/^Mass per unit volume$/,/^Volume per unit mass$/,/^Temperature$/]],
           [/^Both probes agree at the two sample times/,/^The temperature difference between positions persists/]],
  '09-02':[[4/8.31446,6/8.31446],[[240,120,80,60],[210,105,70,52.5]]],
  '09-03':[[400,-600],[[-310,-310],[-300,-300]]],
  '09-04':[[280/.6,280/.55],[225,270]],        // work ceilings of 750 J and 900 J

  '10-01':[['2500 mm','1800 mm'],[900,870]],
  '10-02':[[[24,.4],[18,.255]],[10,40/3]],
  '10-03':[[9,10],[588.6,706.32]],            // 3 kg/s in both pump runs
  '10-04':[[.06,.07],[interval(64,69),interval(92,97)]],

  '11-01':[[43.5,37],[1.075,.9]],             // 9 W through 1.5 K/W or 1 K/W
  '11-02':[[20,40],[interval(17,17),interval(18,18)]],
  '11-03':[[68,51],['1000 cm²','1200 cm²']],
  '11-04':[[60/Math.LN2,75/Math.LN2],[45-20/Math.E,35-15/Math.E]], // one time constant

  '12-01':[[/^Every permitted pair has interference/,/^Zero clearance occurs at the tightest pair/],[80,60]],
  '12-02':[[[22,.105],[10,.11]],[Math.hypot(6,4),Math.hypot(6,12)]],
  '12-03':[[1.5,1.45],[48.5,48.65]],          // two face allowances and one width allowance
  '12-04':[[3/Math.sqrt(5),8/Math.sqrt(13)],[/^The corrections reverse direction/,/^The changes grow under refinement/]],
}

function check(item:Item,ref:Reference) {
  const name=item.id+' '+item.form
  if(typeof ref==='string'||typeof ref==='number') {
    assert.equal(item.kind,'number',name)
    assert.ok(grade(item,String(ref)).correct,name+' '+ref)
  } else if(ref instanceof RegExp || Array.isArray(ref)) {
    if(item.kind==='sketch'||item.kind==='vector'){
      assert.ok(Array.isArray(ref)&&ref.every(v=>typeof v==='number'))
      assert.ok(grade(item,ref.map(String)).correct,name)
    } else {
      assert.ok(item.kind==='single'||item.kind==='multi'||item.kind==='fbd')
      const ids=(Array.isArray(ref)?ref:[ref]).map(pattern=>{
        assert.ok(pattern instanceof RegExp)
        const found=item.choices.filter(c=>pattern.test(c.label))
        assert.equal(found.length,1,name+' '+pattern)
        return found[0].id
      })
      assert.ok(grade(item,item.kind==='single'?ids[0]:ids).correct,name)
    }
  } else {
    assert.equal(item.kind,'design',name)
    const c=item.controls[0]
    assert.ok(ref.min>=c.min&&ref.max<=c.max)
    for(let x=c.min;x<=c.max;x+=c.step) {
      assert.equal(grade(item,[String(x)]).correct,x>=ref.min&&x<=ref.max,name+' '+x)
    }
  }
}

test('first chapter retake on both forms agrees with 192 independent worksheet entries',async()=>{
  assert.deepEqual(Object.keys(firstRetake),skills.map(s=>s.id))
  for(const [skill,pairs] of Object.entries(firstRetake)){
    for(const [index,slot] of chapterSlots.entries())for(const form of ['A','B'] as const){
      check(await getItem(skill,slot,1,form),pairs[index][form==='A'?0:1])
    }
  }
})

test('the retake cable angles are measured below the designated horizontal',async()=>{
  for(const form of ['A','B'] as const){
    const sled=await getItem('03-01','test1',1,form)
    assert.ok(sled.kind==='fbd')
    const tow=sled.choices.find(c=>c.label.startsWith('Rope tension')&&c.dy<0)!
    const x=form==='A'?Math.cos(pi/3):-3/5
    const y=form==='A'?-Math.sin(pi/3):-4/5
    assert.ok(Math.abs(tow.dx-x)<1e-12 && Math.abs(tow.dy-y)<1e-12)
    assert.equal(grade(sled,[sled.choices.find(c=>c.dx===-tow.dx&&c.dy===-tow.dy)!.id]).pattern,'boundary')
  }
})

test('measured end factors identify all four ideal column support combinations',async()=>{
  // First nonzero positive root for one pin and one fixed end.
  let root=4.5
  for(let i=0;i<6;i++)root-=(Math.tan(root)-root)/Math.tan(root)**2
  assert.ok(Math.abs(Math.tan(root)-root)<1e-10)
  for(const form of ['A','B'] as const)for(let seed=0;seed<6;seed++) {
    const item=await getItem('06-04','test1',seed,form)
    const EI=[600,800,1000][seed%3]
    const length=form==='A'?1.5:2
    const load=1000*Number(item.stem.match(/near ([\d.]+) kN/)?.[1])
    const k=pi*Math.sqrt(EI/load)/length
    const factor=seed%2===0 ? (form==='A'?2:1) : (form==='A'?pi/root:.5)
    assert.ok(Math.abs(k-factor)<.0001)
  }
})
