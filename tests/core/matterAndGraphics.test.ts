import assert from 'node:assert/strict'
import {test} from 'node:test'
import {weeks} from '../../src/degree/editions'
import {evaluate} from '../../src/degree/mark'
import {physicalReference} from '../weekly/physicalReference'

// Reference solutions in the requested units, separate from the course modules.
// Each line covers the numerical work of one week, in problem order.
const geometry=[
  [32*55/1000,.025+150*.0003,14/2+1.5],
  [39,38-16/2,Math.hypot(24,10)],
  [15-8.2,5.2+.6-6.1,Math.PI*(26**2-14**2)/4],
  [24.12-23.97,61.92-60.06-1.83,12.05+30.08],
  [6-3,250*.02/100,.012*150/.03],
  [30010-30005,38/2-7,.022/(11e-6*40)],
  [18-(4+10)/2,9-(-6),2+(9-2)+(6-2)],
  [2*Math.hypot(.05,.12),.07+(8.032-8),12.015-.045],
  [2*3-2-1,(76-48-8)/2,55+2*(6/2+4)],
  [14-9,25*Math.PI/4*(20**2-12**2),18000-4200-(3000-900)],
  [6-5,12+60*Math.cos(Math.PI/3)+4,70-(65*Math.cos(0)+6)],
  [4*26+6-17,22.15-.03-22.08,160*.95/2],
  [9.970+.008,11/Math.sqrt(16),2*Math.hypot(3,4)],
  [(8.10-8.02)/2-.028,2*(.065-.025),.140-.045-.035]
]
const chemistry=[
  [3.60/18*2,24.3+2*(16+1),.8*50*.4],
  [64-.25*2,6.626e-34*3e8/530e-9,6.626e-34*(650-500)*1e12],
  [4+3*6+2,6-6-2/2,2*Math.cos(Math.PI/4)],
  [(2*2+3-1)/2,Math.min(.8/2,1.05/3),20.4/102/.25*100],
  [12.471*100/8.314/300,96-15,(105-5)*.08],
  [640*1.5,-2.60/.04,-95+2*30+10],
  [180*.3,90/150/2*100,250*200/.4/1e3],
  [15/250,.4/(.52-.4*.05),1.5*1.86*.2],
  [-Math.log(.5)/.02,.025/.25**2,Math.exp(4800*(1/300-1/320))],
  [.03/.2/.5,3*.8/4,1/.25],
  [4-Math.log10(2.5),Math.log10(4e5),Math.sqrt(9e-10)],
  [10500/350,15-.05*400,Math.exp(2494.2/(8.314*300))],
  [5e-3*40*60,-.20+.65,192.97/96485/2*60000],
  [8/8+6/2,111.7/6.022e23/Math.pow(.2866e-7,3),2700*.012*2]
]
for(const [course,expected] of Object.entries({chemistry,graphics:geometry})){
  test(course+' weekly numerical work agrees with independent arithmetic and unit parsing',async()=>{
    const rows=weeks.filter(w=>w.course===course)
    assert.equal(rows.length,expected.length)
    for(const [i,row] of rows.entries()){
      const u=await row.read()
      const numbers=u.practice.filter(t=>t.kind==='number')
      assert.equal(numbers.length,expected[i].length)
      for(const [j,task] of numbers.entries()){
        const answer=expected[i][j]
        assert(Math.abs(task.value/answer-1)<1e-9,task.prompt)
        assert.equal(evaluate(task,physicalReference(task,answer)+' '+task.unit).state,'correct',task.prompt)
        assert.equal(evaluate(task,'0').state,'miss',task.prompt)
      }
    }
  })
}

test('the edited fixture preserves the floor and both through holes',async()=>{
  const unit=await weeks.find(w=>w.course==='graphics'&&w.id==='10')!.read()
  const review=unit.assignment.review.map(t=>t.text).join(' ')
  for(const thickness of [8,12]){
    const floor=(80*40-2*Math.PI*4**2)*3
    const walls=(80*40-2*Math.PI*4**2-20*20)*(thickness-3)
    const volume=floor+walls
    assert(review.includes(volume.toFixed(2)+' mm³'))
    assert(review.includes((volume*2.7e-3).toFixed(2)+' g'))
  }
})
