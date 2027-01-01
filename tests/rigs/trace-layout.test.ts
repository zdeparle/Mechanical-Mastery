import test from 'node:test'
import assert from 'node:assert/strict'
import { skills } from '../../src/course/catalog'
import { loadRig } from '../../src/rigs'
import type { Plot,Values } from '../../src/rigs/types'
import { endMarks,layoutFor,nearestSample,sampleSpan,stationName,traceKind } from '../../src/ui/trace'

async function plots(id:string,settings:Values={},t=1){
  const rig=await loadRig(id)
  return rig.solve({...rig.defaults,...settings},t).plots
}
const marks=(p:Plot,i=0)=>endMarks(traceKind(p),p.series[i],i).map(m=>[m.row,m.open])
const select=(p:Plot,i:number,row:number)=>{
  const layout=layoutFor(p,260)
  const [x,y]=p.series[i].points[row]
  return nearestSample(p,layout,[layout.X(x),layout.Y(y)])
}

test('All 80 plots fit their data and distinguish samples from the current horizontal coordinate',async t=>{
  const ids=new Set<string>()
  const splits=new Set<string>()
  let count=0,points=0,offGrid=0,defaults=0,cursors=0
  for(const {id} of skills){
    const r=await loadRig(id)
    const settings=[r.defaults,...r.presets.map(p=>({...r.defaults,...p.values})),
      ...r.controls.flatMap(c=>[c.min,c.max].map(value=>({...r.defaults,[c.key]:value})))]
    for(const [i,values] of settings.entries())for(const time of [0,.713,1]){
      for(const p of r.solve(values,time).plots){
        const tag=id+' · '+p.title
        ids.add(tag)
        if(!i&&time===1){
          defaults++
          if(p.cursor!=null)cursors++
        }
        if(p.series.some((_,j)=>marks(p,j).length))splits.add(id)
        if(p.cursor!=null&&p.series.every(s=>!s.points.some(a=>a[0]===p.cursor)))offGrid++
        const ranges=p.series.map(sampleSpan)
        for(const w of [260,868]){
          count++
          const {x,y,X,Y,left,top,right,bottom}=layoutFor(p,w)
          for(const axis of [x,y]){
            assert.ok(Number.isFinite(axis.low)&&Number.isFinite(axis.high)&&axis.high>axis.low,tag)
            assert.ok(axis.ticks.length>0&&axis.ticks.length<=9,tag)
            assert.equal(new Set(axis.ticks.map(t=>t.text)).size,axis.ticks.length,tag)
          }
          const inside=(v:number,a:number,b:number)=>v>=a-1e-8&&v<=b+1e-8
          if(p.cursor!=null)assert.ok(inside(p.cursor,x.low,x.high),tag)
          for(const [j,s] of p.series.entries()){
            const {min,max}=ranges[j]
            for(const [u,v] of s.points){
              points++
              assert.ok(inside(u,x.low,x.high)&&inside(v,y.low,y.high),tag)
              assert.ok(inside(X(u),left,right)&&inside(Y(v),top,bottom),tag)
              assert.ok(v>=s.points[min][1]&&v<=s.points[max][1],tag)
            }
          }
        }
      }
    }
  }
  assert.equal(defaults,80)
  assert.equal(cursors,76)
  assert.equal(ids.size,80)
  assert.deepEqual([...splits].sort(),['01-03','02-01','02-02','02-04','06-01','11-01'])
  assert.ok(offGrid>500)
  t.diagnostic([count+' graph layouts',points+' sample positions',offGrid+' off-grid run positions'].join(', '))
})

test('Switches, cut forces and contact resistance have different endpoint conventions',async()=>{
  const reverse=(await plots('01-03',{seconds:4,reverse:4}))[1]
  assert.deepEqual(marks(reverse),[[1,true],[2,false]])
  assert.deepEqual(select(reverse,0,2),{trace:0,row:2})
  assert.equal(stationName('reversal',reverse.series[0],0,1),'Just before reversal')
  for(const id of ['02-01','02-02','02-04']){
    const acceleration=(await plots(id,{v1:.8,v2:.8,v3:.4}))[2]
    assert.deepEqual(marks(acceleration),[[1,true],[2,true],[3,true],[4,true]])
    if(id==='02-04')assert.deepEqual(marks(acceleration,1),[])
    assert.deepEqual(marks((await plots(id,{v1:0,v2:0,v3:0}))[2]),[])
  }
  const [shear,moment]=await plots('06-01',{cut:.7,position:.28},.4)
  assert.deepEqual(marks(shear),[[1,true],[2,true]])
  assert.deepEqual(marks(moment),[])
  for(const j of [1,2]){
    assert.equal(select(shear,0,j).row,j)
    assert.match(stationName('shear',shear.series[0],0,j)!,j===1?/left/:/right/)
  }
  assert.deepEqual(marks((await plots('06-01',{load:0}))[0]),[])
  const [contact]=await plots('11-01')
  assert.deepEqual(marks(contact),[[1,false],[2,false]])
  assert.equal(stationName('seam',contact.series[0],0,2),'Sink face')
  const [flush]=await plots('11-01',{k:.6,sink:35,area:55,power:29,thickness:4.5,contact:0})
  assert.deepEqual(marks(flush),[])
})

test('Each point keeps its own coordinates in a loop, on a vertical leg or on a short independent time window',async()=>{
  const [cycle]=await plots('09-04')
  assert.equal(traceKind(cycle),'cycle')
  assert.deepEqual(marks(cycle),[])
  for(const row of [7,23,42,75,91,116])assert.equal(select(cycle,0,row).row,row)
  const [compare]=await plots('09-03',{},.5)
  assert.notEqual(compare.series[0].points[40][0],compare.series[1].points[40][0])
  assert.equal(select(compare,1,40).row,40)
  const [frames]=await plots('02-02',{interval:1})
  assert.deepEqual(select(frames,1,0),{trace:1,row:0})
  assert.deepEqual(select(frames,1,2),{trace:1,row:2})
  const [unload]=await plots('05-02')
  assert.equal(traceKind(unload),'return')
  const release=unload.series[1].points
  assert.ok(release[0][0]>release.at(-1)![0])
  const [observations]=await plots('12-04')
  assert.equal(traceKind(observations),'observations')
  assert.equal(traceKind((await plots('12-02'))[0]),'intervals')
})

test('Force directions survive phone and desktop layouts. A stationary reading stays visible without amplifying roundoff.',async()=>{
  for(const boundary of [0,1,2])for(const pull of [0,60])for(const drag of [0,25]){
    const [p]=await plots('03-01',{boundary,pull,drag,angle:-30})
    for(const w of [260,768]){
      const {kind,X,Y}=layoutFor(p,w)
      assert.equal(kind,'vector')
      assert.ok(Math.abs(X(1)-X(0)+Y(1)-Y(0))<1e-9)
    }
  }
  const [zero]=await plots('10-04',{},0)
  assert.equal(zero.cursor,0)
  const {X,Y,left,right,bottom,top}=layoutFor(zero,340)
  assert.equal(X(0),(left+right)/2)
  assert.equal(Y(0),(bottom+top)/2)
  const flat=(await plots('07-04',{profile:1,delay:5,frequency:100}))[2]
  const g=layoutFor(flat,840)
  assert.ok(flat.series[0].points.every(([,y])=>Math.abs(g.Y(y)-g.Y(0))<.01))
  const [constant]=await plots('09-01',{volume:2.4,temperature:600,valve:1})
  const projected=layoutFor(constant,330)
  const heights=constant.series[0].points.map(([,y])=>projected.Y(y))
  assert.ok(Math.max(...heights)-Math.min(...heights)<.01)
})
