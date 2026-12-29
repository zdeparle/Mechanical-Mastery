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
      near(x,a)
      assert.equal(answer.startsWith('A receives zero.'),q.stem.includes('In B '))
      break
    case '09-01-mixed':{
      const uniform=data.every(([,l,r])=>l===r)
      const change=data[0][1]!==data[1][1]
      assert.equal(answer.includes('warming'),change)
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
      const fluxA=c*(b-a),fluxB=e*(d-a)
      assert.ok(fluxA>0&&fluxB>0)
      near(fluxB/fluxA,answer.includes('/')?x/y:x)
      break
    }
    case '12-03-mixed':assert.equal(answer.includes('soluble support'),q.stem.includes('Joining separate pieces is forbidden'));break
    case '12-04-concept':assert.equal(answer.includes('physical comparison is still missing'),q.stem.includes('No physical strip'));break
    case '12-04-debug':near(Math.abs((b-a)/(c-b)),3);assert.equal(answer.includes('change direction'),(c-b)*(b-a)<0);break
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
        assert.equal(setupId(q)===key,[6,11].includes(seed%12),id)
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
