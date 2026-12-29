import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {courseInventory} from '../../src/degree/inventory'
import {evaluate} from '../../src/degree/mark'

const computing=weeks.filter(r=>r.course==='computing')
test('each computing week has a complete problem set and independently derived numeric answers',async()=>{
  // Use the dimensions of the published inputs. Keep the calculation here
  // separate from the author's keyed result and the worked explanation.
  const reference:number[][]=[
    [2*Math.PI*.04*7.5,175*720/1000,103%6],
    [400/2,4+5+2,160/40],
    [50.1-.03,1001-999+1],
    [64/4**3,Math.min(-2,4,-7,-3,-2),1-(-8/8)],
    [420/(2*Math.PI*20),4.4*5*2*Math.PI],
    [.75*95+.25*71,80-60*(2.3-1.8)/(2.3-.8),.6**2/2],
    [(32-12)/4-1,1.3-60*.008,.75*6+.25*14],
    [Math.max(.08,.002*75),Math.PI*(40.03**2-40**2),.00005*1e6],
    [360*(1-.15/.6),2*100-1.2*200,.50*225/(225+75)],
    [6-(6-4)/2,32/128,(9-4)/(.03+.02)],
    [(89-55)/100,2*6/8,(-.4+.6)+(.9+1.5)],
    [8-(8-2)*.75,.5-.3/3,80*(1-.5/2)**4],
    [14-4*3,17.9-18.6,Math.hypot(1,-1,3,-3)/2],
    [2.5*12*2*Math.PI,.5*30+2*120+1.5*60,100*(1-220/880)]
  ]
  assert.equal(computing.length,reference.length)
  for(const [i,row] of computing.entries()){
    const week=await row.read()
    assert.equal(week.practice.length,4)
    const tasks=week.practice.filter(p=>p.kind==='number')
    assert.equal(tasks.length,reference[i].length)
    for(const [index,p] of tasks.entries()){
      const expected=reference[i][index]
      assert(Math.abs(p.value-expected)<1e-8,p.prompt)
      assert.equal(evaluate(p,expected+' '+p.unit).state,'correct',p.prompt)
      assert.equal(evaluate(p,expected+' kg').state,'invalid',p.prompt)
    }
  }
})
test('a drive-study uncertainty can reverse the acceptance decision',async()=>{
  const time=[0,1,2,4,5], w=[0,Math.PI*10,Math.PI*20,Math.PI*10,0]
  const watts=[20,90,160,90,20]
  const integrate=(s:number[])=>time.slice(1).reduce((n,t,i)=>n+(s[i]+s[i+1])*(t-time[i])*.5,0)
  const ratio=(torque:number)=>100*torque*integrate(w)/integrate(watts)
  assert.equal(integrate(watts),485)
  const summary=(await computing[13].read()).assignment.review.map(v=>v.text).join(' ')
  for(const torque of [1.95,2,2.05])assert(summary.includes(ratio(torque).toFixed(2)+'%'))
  assert(ratio(1.95)<70&&ratio(2)>70)
})
test('the live course count excludes all historical papers',()=>{
  const data=courseInventory()
  assert(data.fullSequences>=5)
  assert(data.courseMidterms>=10&&data.courseFinals>=10)
  assert.equal(data.courseExamQuestions,12*data.courseMidterms+20*data.courseFinals)
  assert.equal(data.openSubjects,new Set(weeks.map(w=>w.course)).size)
})
