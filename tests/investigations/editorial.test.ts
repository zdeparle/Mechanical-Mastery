import {test} from 'node:test'
import assert from 'node:assert/strict'
import {investigations} from '../../src/degree/investigations'
import {viewAt} from '../../src/degree/labs/sequence'
import {labReport} from '../../src/degree/labs/report'

const get=(id:string)=>investigations.find(row=>row.course+'/'+row.week===id)!
async function review(id:string){
  const lab=await get(id).read()
  return lab.report.review.map(s=>s.text).join(' ')
}

test('the blank report and the download leave the calculations and decisions to the learner',async()=>{
  const cases:[string,RegExp][]=[
    ['chemistry/05',/100 mmol/],
    ['energy/03',/312 K|348 K/],
    ['fea/10',/second-order/],
    ['mechanisms/03',/28 mm/],
    ['mechanisms/06',/12 rpm/],
    ['mechatronics/03',/800 mm\/s/],
    ['mechatronics/05',/still pass/],
    ['statistics/08',/13 and 14/],
    ['vibrations/06',/on hold/],
    ['vibrations/13',/−6 N|140 ms/]
  ]
  for(const [id,leak] of cases){
    const row=get(id),lab=await row.read(),view=viewAt(row,lab,row.trials)
    const report=labReport(row,lab,view,{replies:[],answers:[],report:''})
    assert(report.includes(lab.report.brief))
    assert.doesNotMatch([lab.report.brief,...lab.report.deliverables].join(' '),leak,id)
  }
  for(const [id,n,leak] of [
    ['chemistry/05',4,/99 to 101/],['circuits/13',4,/six transitions/],['linear/10',3,/75/]
  ] as const)assert.doesNotMatch((await get(id).read()).tasks[n-1].hint,leak)
})

test('the caliper and plate reviews identify the affected features and the correct force boundary',async()=>{
  const plate=await get('graphics/08').read()
  const rejected=plate.record.rows.filter(([,,,x,y])=>4*(x*x+y*y)>100**2).map(([n])=>n)
  assert.deepEqual(rejected,[2,3,5,6])
  assert.match(await review('graphics/08'),/2, 3, 5 and 6/)
  const jet=await get('fluids/06').read()
  const setup=jet.context.map(s=>s.text).join(' ')
  assert.match(setup,/only the water/)
  assert.match(setup,/opposite force/)
})

test('a diagnostic replay uses the inferred command only where the rounding bound fails',async()=>{
  const lab=await get('vibrations/13').read(),r=lab.record.rows
  const changes:number[]=[]
  const f=r.map(([t,x,log],i)=>{
    if(!i||i===r.length-1)return log
    const accel=(r[i+1][1]+r[i-1][1]-2*x)/1000/.02**2
    const force=2*accel+500*x/1000
    if(Math.abs(force-log)<=.0975)return log
    changes.push(t)
    return Math.round(force)
  })
  assert.deepEqual(changes,[140])
  assert.equal(f[7],-6)
  assert.equal(r[7][2],0)
  const positions=[0,0]
  for(let i=1;i<r.length-1;i++){
    const a=(f[i]-500*positions[i])/2
    positions.push(2*positions[i]-positions[i-1]+.02**2*a)
  }
  assert.deepEqual(positions.map(x=>Number((x*1000).toFixed(2))),r.map(row=>row[1]))
  assert.match(await review('vibrations/13'),/−6 N/)
})

test('the common valve map agrees at the end stops and misses interior flows in opposite directions',async()=>{
  const lab=await get('computing/06').read(),r=lab.record.rows
  assert.equal(r[0][1],r[0][2])
  assert.equal(r.at(-1)![1],r.at(-1)![2])
  assert(r.slice(1,-1).every(([,opening,closing])=>closing>opening))
  assert.match(lab.predict,/interior/)
})

test('the rounded design settings printed in reviews stay on the admissible side of the boundary',async()=>{
  // Crossing each limit by one last decimal place makes the model fail.
  const velocity=(baseline:number)=>baseline*.006/.500
  assert(velocity(.4166)<.005&&velocity(.4167)>.005)
  assert.match(await review('dynamics/05'),/0\.4166 N/)
  const turn=await get('dynamics/02').read()
  const max=Math.max(...turn.record.rows.map(([length,turn,u,v])=>{
    const tangential=(v*v-u*u)/(2*length)
    const normal=Math.max(u*u,v*v)*turn/length
    return 12*Math.hypot(tangential,normal)
  }))
  assert(max*.9582**2<=45&&max*.9583**2>45)
  assert.match(await review('dynamics/02'),/0\.9582/)
  const loss=(K:number)=>13.5+4.5*K
  assert(loss(2.777)<26&&loss(2.778)>26)
  assert.match(await review('fluids/11'),/2\.777/)
  const store=await get('energy/03').read()
  const temperatures=[1,2].map(i=>{
    const group=store.record.rows.filter(([g])=>g===i)
    return group.reduce((a,[,m,t])=>a+m*t,0)/group.reduce((a,[,m])=>a+m,0)
  })
  const mixed=(m:number)=>(250*temperatures[0]+m*temperatures[1])/(250+m)
  assert(mixed(22.72)>345&&mixed(22.73)<345)
  assert.match(await review('energy/03'),/22\.72 kg/)
  const rise=(current:number)=>3*current**2*8/16
  assert(rise(4.0824)<25&&rise(4.0825)>25)
  assert.match(await review('mechatronics/08'),/4\.0824 A/)
  const cold=await get('thermo/13').read()
  const cop=(column:number,load:number)=>{
    const [a,b,c,,,f]=cold.record.rows.map(r=>r[column])
    return .03*(a-f)/(.03*(c-b)/.9+load)
  }
  assert(cop(2,.02888)>cop(1,.020)&&cop(2,.02889)<cop(1,.020))
  assert.match(await review('thermo/13'),/0\.02888 kW/)
  assert(11*1940<21350&&11*1941>21350&&15*2113<31700&&15*2114>31700)
  assert.match(await review('practice/01'),/19\.40/)
  const se=(w:number)=>Math.sqrt((53/3)/12+w/24)
  assert(se(5.226)<1.3&&se(5.227)>1.3)
  assert.match(await review('statistics/13'),/5\.226/)
})
