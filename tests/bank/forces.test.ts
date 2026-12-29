import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {getItem, grade, answerText, scenarioId} from '../../src/bank'
import type {Item} from '../../src/bank'

type Diagram=Extract<Item,{kind:'fbd'}>
type Arrow=Diagram['choices'][number]

const plans=[['03-01','apply'],['03-01','exit'],['03-01','test1'],['04-02','mixed']] as const

// Determine the needed interactions entirely from the readable brief. No
// vector coordinates, hidden key or option position enters this selection.
function namedActions(item:Diagram) {
  switch(item.body){
    case 'block':return [
      'Weight (down)','Track normal (up)',
      item.stem.includes('slides left')?'Sliding friction (right)':'Sliding friction (left)',
    ]
    case 'parcel':return [
      'Weight (down)','Normal from bed (up)',
      item.stem.includes('accelerates left')?'Static friction from bed (left)':'Static friction from bed (right)',
    ]
    case 'puck':{
      const groups=item.stem.match(/(\d+) cm to the (left|right) and (\d+) cm (above|below)/)
      assert.ok(groups)
      const [,run,side,rise,sense]=groups
      const angle=Number((Math.atan2(Number(rise),Number(run))*180/Math.PI).toPrecision(5))
      return ['Weight (down)','Table reaction (up)','Cord tension ('+angle+'° '+sense+' the '+side+'ward horizontal)']
    }
    case 'sled':{
      let direction:string
      if(item.figure?.kind==='table') {
        const row=item.figure.rows.find(([label])=>label.startsWith('Taut rope'))!
        assert.ok(row)
        // Recover the angle from a reported rise and run in a 3-4-5 triangle.
        const [run,rise]=row[1].match(/\d+/g)!.map(Number)
        const angle=(Math.atan2(rise,run)*180/Math.PI).toFixed(2)
        direction=angle+'° '+(row[1].includes('up')?'above':'below')+' the leftward horizontal'
      } else {
        const [,angle,sense]=item.stem.match(/(\d+)° (above|below) horizontal/)!
        direction=angle+'° '+sense+' the rightward horizontal'
      }
      return ['Weight (down)','Floor normal (up)','Rope tension ('+direction+')']
    }
    case 'beam':{
      const left=item.stem.includes('20 N left')
      return ['Center load (down)','Pin vertical (up)','Roller reaction (up)',
        left?'Axial pull (left)':'Axial pull (right)',
        left?'Pin horizontal (right)':'Pin horizontal (left)']
    }
    default:throw Error('Unexpected body '+item.body)
  }
}

function byName(item:Diagram) {
  return namedActions(item).map(name=>{
    const matching=item.choices.filter(c=>c.label===name)
    assert.equal(matching.length,1,name)
    return matching[0]
  })
}

const close=(a:number,b:number,eps=1e-10)=>assert.ok(Math.abs(a-b)<eps,a+' vs '+b)

function direction(c:Arrow) {
  close(Math.hypot(c.dx,c.dy),1)
  if(c.dx===0)assert.ok(c.label.endsWith(c.dy>0?'(up)':'(down)'))
  else if(c.dy===0)assert.ok(c.label.endsWith(c.dx>0?'(right)':'(left)'))
  else{
    assert.ok(c.label.endsWith(c.dx>0?'rightward horizontal)':'leftward horizontal)'))
    assert.ok(c.label.includes(c.dy>0?'° above':'° below'))
    close(parseFloat(c.label.split('(')[1]),180*Math.acos(Math.abs(c.dx))/Math.PI,.005)
  }
}

test('readable forces determine one valid diagram despite option shuffling and selection order',async t=>{
  const cases=new Map<string,Diagram>()
  for(const [skill,slot] of plans) for(const form of ['A','B'] as const) for(let seed=0;seed<20;seed++){
    const item=await getItem(skill,slot,seed,form)
    if(skill==='03-01'&&slot==='exit'&&item.setup==='alternate'){
      assert.equal(item.kind,'number')
      continue
    }
    assert.ok(item.kind==='fbd')
    cases.set(scenarioId(item),item)
    item.choices.forEach(direction)
    const answer=byName(item).map(c=>c.id)
    assert.ok(grade(item,answer.toReversed()).correct)
    assert.equal(answerText(item,answer),namedActions(item).join(' · '))
    assert.equal(grade(item,answer.concat(answer[0])).status,'invalid')
    assert.equal(grade(item,item.choices.map(c=>c.id)).score,0)
    assert.deepEqual(Object.keys(item.omissions!).sort(),answer.toSorted())
    const clues=new Set<string>()
    for(const omit of answer) {
      const subset=answer.filter(id=>id!==omit)
      const result=grade(JSON.parse(JSON.stringify(item)),subset)
      assert.equal(result.status,'partial')
      assert.equal(result.pattern,undefined)
      assert.equal(result.feedback,item.omissions![omit])
      assert.match(result.feedback,/\?$/)
      clues.add(result.feedback)
    }
    assert.equal(clues.size,answer.length)
    const legacy={...item}
    delete legacy.omissions
    assert.ok(grade(legacy,answer).correct)
    assert.equal(grade(legacy,answer.slice(1)).status,'partial')
  }
  assert.equal(cases.size,12)
  let subsets=0
  for(const diagram of cases.values()){
    let passing=0
    const n=diagram.choices.length
    for(let mask=0;mask<2**n;mask++){
      const ids=diagram.choices.filter((_,j)=>mask&(1<<j)).map(c=>c.id)
      const g=grade(diagram,ids)
      close(g.score,grade(diagram,ids.toReversed()).score)
      if(g.correct)passing++
      subsets++
    }
    assert.equal(passing,1)
  }
  t.diagnostic(`${cases.size} force-diagram scenarios, ${subsets} complete or partial selections tested`)
})

test('each sled has positive floor contact and each supported beam balances force and moment',async()=>{
  for(const form of ['A','B'] as const)for(const seed of [0,1]){
    const sled=await getItem('03-01','test1',seed,form)
    assert.ok(sled.kind==='fbd')
    const [weight,normal,tow]=byName(sled)
    const W=100,T=40
    assert.match(sled.assumptions,/100 N.*40 N/)
    const reaction=W-T*tow.dy
    assert.ok(reaction>0)
    close(weight.dy*W+normal.dy*reaction+tow.dy*T,0)
    const expected=seed===0?(form==='A'?80:76):(form==='A'?100+20*Math.sqrt(3):132)
    close(reaction,expected)
    assert.ok(sled.solution.includes(String(+expected.toFixed(2))+' N'))
    const beam=await getItem('04-02','mixed',seed,form)
    assert.ok(beam.kind==='fbd')
    const [load,pinY,roller,pull,pinX]=byName(beam)
    // Normalize the support spacing to one. Vertical loads act at x=1/2,
    // x=0 and x=1 respectively. Horizontal components share y=0.
    close(100*load.dy+50*pinY.dy+50*roller.dy,0)
    close(20*pull.dx+20*pinX.dx,0)
    close(100*load.dy/2+50*roller.dy,0)
    assert.match(beam.stem,/pin at its left end.*smooth floor roller at its right end/)
    assert.match(beam.assumptions,/negligible weight/)
  }
})



test('three supporting springs need deformation data even under a symmetric central load',async()=>{
  for(const [form,seed,load] of [['A',0,90],['B',1,120]] as const){
    const item=await getItem('04-02','concept',seed,form)
    assert.ok(item.kind==='single')
    assert.match(item.stem,new RegExp(load+' N force acts downward'))
    const unknown=item.choices.find(c=>c.label.startsWith('No. The end reactions are equal'))!
    assert.ok(grade(item,unknown.id).correct)
    // Two admissible examples with a rigid rail. Use k = 10 N/mm at the
    // ends and vary the center spring. All three springs shorten equally.
    for(const [center,share] of [[5,.2],[20,.5]]) {
      const shortening=load/(20+center)
      const reactions=[10*shortening,center*shortening,10*shortening]
      assert.ok(reactions.every(f=>f>0))
      close(reactions.reduce((a,b)=>a+b),load)
      close(-reactions[0]+reactions[2],0)
      close(reactions[1]/load,share)
    }
  }
  const fixed=await getItem('04-02','concept',0,'B')
  assert.ok(fixed.kind==='single')
  assert.match(fixed.stem,/rigid horizontal rail.*identical vertical springs/)
  assert.ok(grade(fixed,fixed.choices.find(c=>c.label==='30 N')!.id).correct)
})

test('unanchored pads cannot sustain tension while a floor anchor can',async()=>{
  const truss=await getItem('04-02','apply')
  // A pin can hold down. A smooth floor roller can only push upward.
  assert.equal(grade(truss,['180 N','−60 N']).status,'invalid')
  assert.equal(grade(truss,['−180 N','60 N']).status,'partial')
  for(const form of ['A','B'] as const)for(let seed=0;seed<12;seed++){
    const item=await getItem('04-02','test1',seed,form)
    assert.ok(item.kind==='single')
    const [span,x]=item.figure?.kind==='table'
      ? [Number(item.figure.rows[1][1]),Number(item.figure.rows[2][1])]
      : [...item.stem.matchAll(/([\d.]+) m(?:\b|\.)/g)].map(m=>Number(m[1]))
    assert.ok(span>0 && Number.isFinite(x))
    // Unit downward load. Trial forces assuming two active contacts.
    const left=(span-x)/span, right=x/span
    close(left+right,1)
    close(right*span-x,0)
    const decision=left<0?/^The left pad unloads/:right<0?/^The right pad unloads/:
      right===0?/^Only the left pad carries load/:/^Both reactions are positive and the left one is larger/
    if(left>0&&right>0)assert.ok(left>right)
    const option=item.choices.find(c=>decision.test(c.label))!
    assert.ok(grade(item,option.id).correct)
  }
  for(const [seed,span,overhang,load,right] of [
    [0,1.2,.3,240,300],[1,1.5,.5,300,400],[2,2,.4,500,600],
  ]){
    const item=await getItem('04-02','transfer',seed,seed%2?'A':'B')
    assert.match(item.stem,/anchor pin at A and a smooth roller/)
    close(right*span,load*(span+overhang))
    const anchor=load-right
    assert.ok(anchor<0)
    assert.ok(grade(item,String(anchor)).correct)
    assert.equal(grade(item,String(-anchor)).pattern,'sign')
  }
})

test('guided load sharing, beam cuts and fixed wall moments respect the support models',async()=>{
  for(const [seed,k1,k2,p] of [[0,8,16,6],[1,12,24,9],[8,20,40,12]]){
    const item=await getItem('05-03','debug',seed)
    const travel=p/(k1+k2)
    assert.ok(grade(item,[String(travel*k1),String(travel*k2)]).correct)
    assert.equal(grade(item,[String(p/2),String(p/2)]).pattern,'compatibility')
  }
  // Use the left segment for both readings. The worked solution calculates
  // bending moment from the other end, which must give the same result.
  for(const [seed,L,load] of [[0,6,180],[1,4,240],[8,8,360]]){
    const cut=await getItem('06-01','apply',seed)
    const left=2*load/3, shear=left-load
    const moment=left*L/2-load*(L/2-L/3)
    assert.ok(grade(cut,[String(shear),String(moment)]).correct)
    assert.equal(grade(cut,[String(-shear),String(moment)]).pattern,'sign')
  }
  for(const [seed,arm,head,bar] of [[0,.3,90,30],[1,.45,80,60],[2,.25,120,40],[3,.4,60,50]]){
    const wall=await getItem('06-01','transfer',seed,seed%2?'B':'A')
    assert.match(wall.stem,/fixed into a wall/)
    // Integrate the uniformly distributed arm weight by midpoint samples.
    let moment=arm*head
    for(let j=0;j<100;j++)moment+=arm*(j+.5)/100*bar/100
    assert.ok(grade(wall,String(-moment)).correct)
    assert.equal(grade(wall,String(moment)).pattern,'sign')
    assert.equal(grade(wall,String(-arm*head)).pattern,'load-center')
  }
})
