import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {getItem,slots,variationWindow,type Figure} from '../../src/bank'
import {skills} from '../../src/course/catalog'
import {ObservationPlot} from '../../src/ui/observationPlot'

type Trace=Extract<Figure,{kind:'plot'}>
const render=(figure:Trace)=>renderToStaticMarkup(createElement(ObservationPlot,{figure}))
const near=(got:number,want:number)=>assert.ok(Math.abs(got-want)<1e-8,got+' ≠ '+want)

test('all supplied traces plot their own observations, with linear scales and no solution geometry',async t=>{
  const families=new Set<string>()
  let total=0
  for(const {id} of skills)for(const slot of slots)for(const form of ['A','B'] as const)
  for(let seed=0;seed<variationWindow;seed++){
    const q=await getItem(id,slot,seed,form),f=q.figure
    if(f?.kind!=='plot')continue
    total++
    families.add(q.id)
    const html=render(f)
    assert.ok(html.includes(f.x)&&html.includes(f.y),q.id)
    assert.doesNotMatch(html,/NaN|Infinity|Worked answer|<polygon|<marker|data-sample/)
    assert.match(html,/aria-hidden="true"/)
    const drawn=[...html.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)].map(m=>[Number(m[1]),Number(m[2])])
    const scale=[...html.matchAll(/text-anchor="(end|middle)">([^<]+)</g)].map(m=>[m[1],Number(m[2].replace('−','-'))])
    assert.equal(drawn.length,f.points.length)
    assert.deepEqual(scale.filter(([a])=>a==='middle').map(([,v])=>v),f.points.map(p=>p[0]))
    assert.equal(html.includes('<polyline'),!['02-01-test2','04-02-exam'].includes(q.id))
    const [first,last]=[0,drawn.length-1]
    const top=f.points.reduce((a,p,i)=>p[1]>f.points[a][1]?i:a,0)
    const bottom=f.points.reduce((a,p,i)=>p[1]<f.points[a][1]?i:a,0)
    if(top!==bottom)assert.ok(drawn[top][1]<drawn[bottom][1])
    assert.ok(drawn[last][0]>drawn[first][0])
    for(const [i,[x,y]] of f.points.entries()){
      const [u,v]=drawn[i]
      assert.ok(scale.some(([a,t])=>a==='end'&&t===y),q.id)
      near((u-drawn[first][0])/(drawn[last][0]-drawn[first][0]),(x-f.points[first][0])/(f.points[last][0]-f.points[first][0]))
      if(top===bottom)near(v,drawn[0][1])
      else near((v-drawn[top][1])/(drawn[bottom][1]-drawn[top][1]),(y-f.points[top][1])/(f.points[bottom][1]-f.points[top][1]))
    }
  }
  assert.equal(families.size,24)
  assert.equal(total,620)
  t.diagnostic(total+' traces in '+families.size+' families')
})

test('unusable archived scales keep the table without drawing a misleading line',()=>{
  for(const points of [[[1,1],[1,2]],[[3,12],[2,1]],[[1e-12,2],[1e-11,3],[1000,10]],
    [[-1e308,1],[1e308,1]],[[1,1e308],[2,-1e308]]] as [number,number][][]){
    assert.equal(render({kind:'plot',points,x:'Input',y:'Reading',alt:'Earlier trace'}),'')
  }
})
