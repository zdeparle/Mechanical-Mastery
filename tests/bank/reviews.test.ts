import {reviewExpected} from './review-cycle'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {answerText,getItem,grade,isPracticeSlot,scenarioId,setupId,setupIds,setupLabel,type Item,type Slot} from '../../src/bank'
import {practiceProfile} from '../../src/bank/blueprint'
import {reviews} from '../../src/bank/checks/reviews'
import {checkIndex} from '../../src/bank/checks'
import {sameResponse} from '../../src/core/exposure'

const forms=['A','B'] as const
const digits=(text:string)=>Array.from(text.replaceAll('−','-').matchAll(/-?\d+(?:\.\d+)?/g),x=>Number(x[0]))
const near=(x:number,y:number,epsilon=1e-9)=>assert.ok(Math.abs(x-y)<=epsilon,x+' ≠ '+y)

// A free-standing check of the observations in these practice questions.
// Use the stated values or the displayed data first, then inspect the key.
function check(q:Item) {
  const [a,b,c,d,e,f]=digits(q.stem)
  const answer=answerText(q,q.key)
  const [x,y,z,w]=digits(answer)
  const data=q.figure?.kind==='table'?q.figure.rows:[]
  switch(q.id){
    case '01-01-concept':assert.match(answer,/\d+ (mm\/s|cm\/min)$/);break
    case '01-04-concept':near(x,0);near(y,q.stem.includes('down as positive')?a:-a);break
    case '01-04-mixed':{
      assert.ok(b>a&&c>b&&d>c)
      const increasing=d-c>b-a
      assert.equal(answer.includes('gains grow'),increasing)
      assert.equal(answer.includes('shrink'),!increasing)
      break
    }
    case '02-01-debug':{
      const gain=answer.includes('Halve')?0.5:-2
      near(a*gain+8,d);near(b*gain+8,e);near(c*gain+8,f)
      break
    }
    case '02-02-debug':near(e-d,f-e);near(w*(f-d),c-a);break
    case '02-04-concept':assert.equal(answer.includes('or longer'),q.stem.includes('at least'));break
    case '02-04-debug':{
      const sorted=data.filter(([,_,i,u])=>Number(i)<=a&&Number(u)<=b).sort((r,s)=>Number(r[1])-Number(s[1]))
      assert.equal(sorted.length,2)
      assert.equal(answer,'Setting '+sorted[0][0])
      break
    }
    case '04-03-concept':assert.match(answer,q.stem.includes('tension')?/Down and left/:/Up and right/);break
    case '04-03-debug':
      assert.match(answer,/moments about H/)
      assert.match(answer,q.stem.includes('and vertical')?/horizontal forces/:/vertical forces/)
      break
    case '04-03-mixed':assert.match(answer,q.stem.includes('all vertical')?/horizontal restraint/:/moment about O/);break
    case '05-01-concept':{
      const ratio=(a/c)/(a/b)
      if(ratio>1){near(ratio,5);assert.match(answer,/^B carries five/)}
      else{near(1/ratio,4);assert.match(answer,/^A carries four/)}
      break
    }
    case '05-02-concept':
      near(b*2,d)
      assert.equal(answer.includes('constant elastic'),c===2*a&&e===0)
      assert.equal(answer.includes('extension remains'),c>2*a&&e>0)
      break
    case '05-02-debug':{
      const first=data.findIndex((row,i)=>i>0&&row[1]===data[i-1][1])
      assert.ok(first>0)
      near(x,Number(data[first-1][1]))
      assert.ok(x<Number(data.at(-1)![1]))
      break
    }
    case '05-04-concept':near(x/c,b/a);break
    case '05-04-mixed':
      assert.match(answer,q.stem.includes('triangular')?/solution for the triangular/:/tube’s own polar/)
      break
    case '06-04-concept':assert.match(answer,a<b?/about x/:/about y/);break
    case '07-01-concept':near(x/y,(q.stem.includes('counterclockwise')?1:-1)*(2+.25)*2);break
    case '07-01-mixed':near(z*c/1000,a,.004);break
    case '07-02-debug':
      if(a>b){near(a/b,5);assert.match(answer,/^B has five/)}
      else{near(b/a,4);assert.match(answer,/^A has four/)}
      break
    case '07-03-concept':near(x*a,b);near(y*b,a,.005);break
    case '08-01-apply':{
      assert.ok(q.kind==='single')
      const options=q.choices.map(o=>digits(o.label)[0])
      const acceptable=options.filter(n=>c*n/a*d/100>=e&&b*a/n>=f)
      assert.deepEqual(acceptable,[x])
      break
    }
    case '08-01-debug':near(x,b);near(y,b/2*(a*2));break
    case '08-03-debug':assert.equal(answer.includes('pressures pass'),Math.min(a,b,c)>d);break
    case '08-04-debug':near(x,(a-(-a))/2);near(y,(b-b)/2);break
    case '09-01-exit':
      near(x+b,a)
      near(y,c)
      assert.match(answer,/shaft work and .*electrical work/)
      break
    case '09-01-mixed':{
      const uniform=data.every(([,l,r])=>l===r)
      const change=data[0][1]!==data[1][1]
      assert.equal(answer.includes('higher at the second sample'),change)
      assert.equal(answer.includes('same reading at both sample times'),!change)
      assert.equal(answer.includes('differ by'),!uniform)
      break
    }
    case '09-02-mixed':near(x*(b+c),a*b);break
    case '09-04-concept':near(x*c,a);near((x-y)*b,a);break
    case '09-04-debug':
      near(a,c+d)
      assert.equal(answer.includes('impossible'),d/a>1-e/b)
      assert.equal(answer.includes('positive entropy'),c/e>a/b)
      break
    case '10-01-concept':near(b/a,answer.startsWith('Six')?6:5);break
    case '10-03-concept':near(x*1000,(q.stem.includes('above')?-1:1)*1000*9.81*a);break
    case '10-03-debug':near(x-a,b);near(y+a,c);break
    case '10-04-concept':near(x*(answer.includes('short')?-1:1),b-c);break
    case '10-04-mixed':{
      const count=q.stem.includes('three')?3:2
      const labels=answer.match(/(\d+)(?:\/(\d+))?/g)!.map(text=>{
        const [n,d=1]=text.split('/').map(Number)
        return n/d
      })
      near(labels[0]*count,4)
      near(Math.sqrt(labels[1])*4,count)
      break
    }
    case '11-01-concept':{
      const lengths=q.stem.includes('halves the wall')?[.5,3]:[3,.5]
      const newL=1/lengths[0]
      const newA=lengths[1]
      assert.equal(answer.includes('L doubles'),newL===2)
      assert.equal(answer.includes('A halves'),newA===.5)
      break
    }
    case '11-02-mixed':{
      const hB=digits(q.stem)[6]
      const first=c*e*(d-b),second=x*hB*(f-b)
      assert.ok(first>0&&second>0)
      near(first+second,a)
      assert.match(answer,/rejecting heat/)
      break
    }
    case '12-03-mixed':{
      assert.ok(a<b&&x>=b)
      const seal=q.stem.match(/The (upper|rear) face must remain/)![1]
      assert.ok(!answer.includes(seal+' face'))
      assert.match(answer,/flush port on the (upper|rear) face into the elbow/)
      assert.match(answer,/after inspection/)
      break
    }
    case '12-04-concept':assert.equal(answer.includes('physical comparison is still missing'),q.stem.includes('No physical strip'));break
    case '12-04-debug':near(Math.abs((b-a)/(c-b)),3);assert.equal(answer.includes('change direction'),(c-b)*(b-a)<0);break
    case '01-02-mixed':{
      const [,u,v]=data[0]
      const sorted=data.slice(1).map(([id,p,r])=>({id,d:Math.hypot(Number(p)-Number(u),Number(r)-Number(v))})).sort((l,r)=>l.d-r.d)
      assert.ok(sorted[0].d<sorted[1].d&&sorted[2].d<sorted[3].d)
      near(sorted[1].d,sorted[2].d)
      assert.equal(answer,sorted[0].id+' nearest, '+sorted[3].id+' farthest')
      break
    }
    case '01-03-concept':{
      near(x,b+c)
      near(y,2*a)
      break
    }
    case '01-03-debug':{
      near(x,Math.abs(b-a)+Math.abs(c-b))
      near(y,c-a)
      break
    }
    case '01-03-mixed':{
      near(x+y,a*b)
      near(c,(answer.includes('left')?-1:1)*b)
      assert.equal(answer.match(c<0?/left/g:/right/g)?.length,2)
      break
    }
    case '01-04-apply':{
      near(x,(q.stem.includes('before')?1:-1)*9.8*a)
      break
    }
    case '01-04-exit':{
      for(const [time,speed] of data)near((Number(time)-x)*10,Number(speed))
      break
    }
    case '02-01-concept':{
      assert.equal(answer,q.stem.includes('pressure')?'kPa/min':'K/s')
      break
    }
    case '02-01-mixed':{
      const stationary=data.slice(1).flatMap(([at,p],i)=>p===data[i][1]&&Number(p)!==0?[[Number(data[i][0]),Number(at)]]:[])
      assert.deepEqual(stationary,[[x,y]])
      break
    }
    case '02-03-concept':{
      near(x,a*b)
      assert.match(answer,/^A displacement/)
      break
    }
    case '02-03-debug':{
      near(x,a*(c-b))
      break
    }
    case '02-04-mixed':{
      const [r,s]=data
      const faster=Number(r[1])<Number(s[1])?r:s
      const lower=Number(r[2])<Number(s[2])?r:s
      assert.equal(answer.startsWith(faster[0]),true)
      assert.equal(answer.includes('needs a priority'),faster!==lower)
      assert.ok(answer.includes(faster===lower?'Prefer '+lower[0]:lower[0]+' uses less energy'))
      break
    }
    case '03-01-concept':{
      const upper=q.stem.includes('from the upper')
      assert.equal(answer,'The '+(upper?'upper':'lower')+' cable pulling '+(upper?'up':'down')+' on the connector.')
      break
    }
    case '03-01-mixed':{
      assert.ok(q.stem.includes('attach directly to the '+answer.split(' ')[2].slice(0,-1)+','))
      break
    }
    case '03-02-concept':{
      assert.equal(answer,q.stem.includes('moves left')?'Zero, then rightward.':'Zero, then leftward.')
      break
    }
    case '03-03-concept':{
      near(x,a*b*(q.stem.includes('rises')?1:-1))
      break
    }
    case '03-03-debug':{
      const energies=data.map(([,p,t])=>Number(p)*Number(t))
      assert.ok(answer.startsWith(data[energies.indexOf(Math.max(...energies))][0]))
      assert.equal(new Set(energies).size,2)
      break
    }
    case '03-03-mixed':{
      const energy=data.map(([,p,t])=>Number(p)*Number(t))
      near(Math.max(...energy.map(Math.abs)),x)
      near(energy.find((_,i)=>answer.startsWith(data[i][0]))!,answer.includes('adds')?x:-x)
      break
    }
    case '03-04-apply':{
      near(x,a*b+c+d)
      assert.notEqual(Math.sign(x),Math.sign(b))
      break
    }
    case '03-04-debug':{
      near((a+c)*x,a*b)
      assert.ok((a+c)*x*x<a*b*b)
      assert.match(answer,/less kinetic/)
      break
    }
    case '03-04-mixed':{
      near(a*b+c*d,0)
      near(a*x+c*y,0)
      near(a*b*b+c*d*d,a*x*x+c*y*y)
      assert.ok(y>x)
      break
    }
    case '04-01-concept':{
      assert.equal(answer.startsWith('Positive'),q.stem.includes('below'))
      break
    }
    case '04-02-debug':{
      const suspect=data.filter(([,l,r])=>Number(l)+Number(r)!==a)
      assert.equal(suspect.length,1)
      const change=answer.includes('raise')?y:-y
      const left=Number(suspect[0][1])+(answer.includes('left')?change:0)
      const right=Number(suspect[0][2])+(answer.includes('right')?change:0)
      near(Number(suspect[0][0]),x)
      near(right*b,a*x)
      near(left+right,a)
      break
    }
    case '04-03-exit':{
      const k=q.stem.includes('stiffness 2k')?2:1
      const projection=Math.cos(a*Math.PI/180)
      near(x+2*x/k*projection**2,digits(q.stem).at(-1)!)
      assert.match(answer,/compatible pin motion/)
      break
    }
    case '05-03-concept':{
      near(x*c,a*b)
      assert.match(answer,/kN\/mm$/)
      break
    }
    case '05-03-exit':{
      near(a*b,c*x)
      break
    }
    case '05-03-mixed':{
      near(x,c)
      near(y*b,a*c)
      assert.ok(d<y/2)
      break
    }
    case '05-04-debug':{
      const selected=data.find(([,radius])=>Number(radius)===b)
      assert.ok(selected)
      near(x/a,Number(selected[2]))
      assert.ok(answer.includes('profile '+selected[0]))
      assert.ok(x>a)
      break
    }
    case '06-01-debug':{
      const first=Number(data[0][1]),last=Number(data[2][1])
      assert.ok(first*last<0)
      assert.equal(answer.includes('maximum'),first>0)
      near(x,b+(c-a)*first/2)
      break
    }
    case '06-02-concept':{
      near(x*a*a,b*b)
      break
    }
    case '06-02-debug':{
      near(d,a*c**3/12)
      near(x,b*c**3/12)
      break
    }
    case '06-02-mixed':{
      near(x+2*(d+b*c*c),a)
      assert.match(answer,/Centroid still on the midline/)
      break
    }
    case '06-04-debug':{
      near(x,Math.min(a*b/1000,c))
      assert.equal(answer.startsWith('Yield'),a*b/1000<c)
      break
    }
    case '06-04-mixed':{
      near(x,a*b)
      assert.match(answer,/update the arm/)
      assert.ok(q.solution.includes(q.stem.includes('to the right')?'to the right':'to the left'))
      break
    }
    case '07-02-concept':{
      near((b/a)**2,answer.includes('falls')?1/9:16)
      break
    }
    case '07-04-concept':{
      near(Math.min(b/a,d/c),.5)
      assert.equal(answer.startsWith('L'),b/a<d/c)
      break
    }
    case '07-04-mixed':{
      near(b/a,c/b)
      assert.equal(answer.startsWith('Undamped'),a===b)
      assert.ok(a>=b&&b>=c&&c>0)
      break
    }
    case '08-01-mixed':{
      near(x*c,a*b)
      assert.equal(answer.includes('counterclockwise'),!q.stem.includes('counterclockwise'))
      break
    }
    case '08-03-concept':{
      near(x,a)
      assert.match(answer,/compression/)
      break
    }
    case '09-01-apply':{
      near(x*(answer.includes('loss')?-1:1),(a-b)*c)
      assert.match(answer,/open system/)
      break
    }
    case '09-01-concept':{
      assert.ok(answer.startsWith('Mass stays fixed'))
      assert.match(answer,q.stem.includes('cools')?/heat leaves and the volume shrinks/:/heat enters and the volume grows/)
      break
    }
    case '09-02-apply':{
      near((x-b)*1000*c,a)
      assert.equal(answer.includes('decreases'),q.stem.includes('cooled'))
      break
    }
    case '09-02-concept':{
      near(x*(a+273.15),b+273.15)
      break
    }
    case '10-01-debug':{
      const pressure=data.map(row=>Number(row[1]))
      near(pressure[2]-pressure[1],pressure[1]-pressure[0])
      near(x*(answer.includes('below')?-1:1),2*pressure[0]-pressure[1])
      assert.match(answer,/Uniform density/)
      break
    }
    case '10-02-concept':{
      near(c*x,a*b)
      assert.notEqual(x,b)
      break
    }
    case '10-03-mixed':{
      near(b+a*a/2,x+c*c/2)
      assert.ok(x>0)
      break
    }
    case '11-01-debug':{
      const dropAcrossWebs=x-a
      near(dropAcrossWebs/b+dropAcrossWebs/c,1)
      assert.ok(x>a&&x<a+Math.min(b,c))
      assert.match(answer,/common layer/)
      break
    }
    case '11-03-apply':{
      const gains=data.map(([,s,t])=>{
        const S=Number(s),T=Number(t)
        return (T-S)*(T+S)*(T*T+S*S)
      })
      near(Number(data[0][2])-Number(data[0][1]),Number(data[1][2])-Number(data[1][1]))
      assert.ok(gains.every(g=>g>0))
      assert.equal(answer.startsWith('North'),gains[0]>gains[1])
      near(x,Math.max(...gains)/Math.min(...gains),.005)
      break
    }
    case '11-03-concept':{
      near(x-273.15,a)
      assert.notEqual(x,Math.abs(a-b))
      break
    }
    case '11-04-concept':{
      near(x,b)
      assert.notEqual(a,b)
      break
    }
    case '12-01-mixed':{
      const differences=[a-c,b-c,a-d,b-d]
      near(x,Math.min(...differences))
      near(y,Math.max(...differences))
      break
    }
    case '12-02-mixed':{
      for(const [name,center,bound] of data){
        const lo=Number(center)-Number(bound),hi=Number(center)+Number(bound)
        assert.ok(lo<b&&hi>a)
        if(lo>=a&&hi<=b){
          assert.ok(lo===a||hi===b)
          assert.ok(answer.includes('Accept '+name+'. Its interval reaches the '+(lo===a?'lower':'upper')+' limit'))
        }else assert.ok(answer.includes('Hold '+name))
      }
      break
    }
    case '12-04-apply':{
      assert.ok(b<c&&c<d)
      near(c*(1+x/100),d)
      assert.match(answer,q.stem.includes('pad')?/measured contact width/:/measured bend radius/)
      assert.match(answer,/Check local convergence/)
      break
    }
    case '12-04-mixed':{
      const side=b>c?'left':'right'
      assert.ok(answer.includes(side+' reaction'))
      near(x,(b+c)/2)
      assert.ok(q.solution.includes(a*Math.abs(b-c)+' N·m'))
      break
    }

    default:throw Error('Missing second check for '+q.id)
  }
}

test('each practice follow-up has two independent conditions, a reviewed solution and plausible recorded errors',async t=>{
  let versions=0,choices=0
  const held=new Map<string,Set<string>>()
  for(const [id,[setup,source,title,comparison,also]] of Object.entries(reviews)){
    assert.ok(!Object.hasOwn(checkIndex,id))
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    if((await getItem(skill,slot,6)).kind==='number')continue // See review-numbers.test.ts
    assert.ok(isPracticeSlot(slot))
    assert.ok(comparison.length>=35&&comparison.length<=160,id)
    const profile=practiceProfile(skill,slot)
    const key=id+':'+setup
    const pair=new Map<string,Item>()
    const whole=new Set<string>()
    for(const form of forms){
      const seen=new Set<string>()
      for(let seed=0;seed<20;seed++){
        const q=await getItem(skill,slot,seed,form)
        whole.add(setupId(q))
        assert.equal(setupId(q)===key,reviewExpected(id,seed,form),id)
        if(q.setup!==setup)continue
        assert.equal(q.version,setup==='workshop'?3:2)
        assert.equal(setupLabel(q),title)
        assert.equal(q.difficulty,profile.difficulty)
        assert.equal(q.purpose,profile.purpose)
        assert.equal(q.seconds,profile.seconds)
        assert.equal(q.application,slot!=='concept')
        assert.ok(q.kind==='single')
        assert.equal(q.errors.length,q.choices.length-1)
        assert.equal(q.choices.filter(c=>grade(q,c.id).correct).length,1)
        for(const r of q.errors){
          const miss=grade(q,r.answer)
          assert.ok(!miss.correct&&miss.pattern===r.pattern&&miss.feedback===r.clue,id)
        }
        try{check(q)}catch(error){throw Error(id+' '+form+' '+seed+' '+q.stem+' '+answerText(q,q.key),{cause:error})}
        seen.add(scenarioId(q))
        pair.set(scenarioId(q),q)
        versions++
      }
      assert.equal(seen.size,2,id)
    }
    assert.deepEqual(whole,new Set(setupIds(skill,slot)))
    assert.equal(pair.size,2)
    const [first,second]=[...pair.values()]
    assert.ok(!sameResponse(first,second),id)
    assert.notEqual(first.solution,second.solution,id)
    for(const reserved of [source,...also??[]]){
      const group=skill+'-'+reserved
      if(!held.has(group)){
        const restricted=new Set<string>()
        for(const form of forms)for(let seed=0;seed<20;seed++){
          const old=await getItem(skill,reserved,seed,form)
          restricted.add(old.stem)
          restricted.add(old.solution)
          if('choices'in old)for(const option of old.choices)restricted.add(option.label)
        }
        held.set(group,restricted)
      }
      const restricted=held.get(group)!
      for(const q of pair.values()){
        assert.ok(!restricted.has(q.stem)&&!restricted.has(q.solution),id)
        assert.ok('choices'in q)
        for(const c of q.choices){
          assert.ok(!restricted.has(c.label),id+' '+c.label)
          choices++
        }
      }
    }
  }
  t.diagnostic(versions+' deliveries and '+choices+' visible answer choices checked for independence')
})

test('the ordinary search still reaches every condition on both forms from a shifted first seed',async()=>{
  for(const id of Object.keys(reviews)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    for(const form of forms){
      const sequence:string[]=[]
      for(let index=0;index<79;index++){
        sequence.push(scenarioId(await getItem(skill,slot,index,form)))
      }
      const all=new Set(sequence.slice(0,60))
      for(let start=0;start<60;start++){
        assert.deepEqual(new Set(sequence.slice(start,start+20)),all,id+' '+form+' '+start)
      }
    }
  }
})
