import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {convertQuantity,unitChoices} from '../../src/bank/units'
import {targets} from '../../src/course/targets'
import {skills} from '../../src/course/catalog'
import {loadRig} from '../../src/rigs'
import {probeFor,seek,targetTolerance} from '../../src/core/inverse'
import {magnitude,measurement,readSetting,readingUnit} from '../../src/core/measurement'
import {surfaceFor} from '../../src/core/surfaces'
import {transferable} from '../../src/core/records'

const limits={min:0,max:1,step:.01}
const near=(a:number,b:number,tol=1e-8)=>assert(Math.abs(a-b)<=tol,'expected '+b+', got '+a)
test('the scalar search checks the value of each proposed solution and catches two roots inside one step',async()=>{
  const tangent=.3350234
  const fit=await seek(limits,x=>({x,y:(x-tangent)**2}),0)
  assert.equal(fit.matches.length,1)
  near(fit.matches[0].x,tangent,1e-6)
  const pair=await seek(limits,x=>({x,y:(x-tangent)**2}),1e-6)
  assert.equal(pair.matches.length,2)
  near(pair.matches[0].x,tangent-.001)
  near(pair.matches[1].x,tangent+.001)
  const none=await seek(limits,x=>({x,y:x<.4234?1:-1}),0)
  assert.equal(none.matches.length,0,'a jump over zero is not a root')
  assert(none.nearest)
  const gap=await seek(limits,x=>Math.abs(x-.51123)<.001?undefined:{x,y:x-.51123},0)
  assert.equal(gap.matches.length,0)
  assert(gap.rejected>0)
  const missing=await seek(limits,x=>({x,y:NaN}),1)
  assert(!missing.nearest)
  assert.equal(missing.matches.length,0)
  const all=await seek(limits,x=>({x,y:5}),5)
  assert(all.all&&all.plateau&&all.matches.length===2)
  const discrete=await seek({min:1,max:10,step:1,integer:true},x=>({x,y:x**2}),6.25)
  assert.equal(discrete.matches.length,0)
  assert.equal(discrete.evaluated,10)
  assert.equal(discrete.nearest?.x,2)
  await assert.rejects(seek(limits,x=>({x,y:x}),Infinity))
  const stop=new AbortController()
  await assert.rejects(seek(limits,x=>{stop.abort();return {x,y:x}},.28,stop.signal),{name:'AbortError'})
})

test('all handbook inverse cases recover physical settings using the forward rig and give the expected number of solutions',async()=>{
  const multiple=new Set(['01-02','01-04','02-02','04-01','06-01','06-03','06-04','07-02'])
  let total=0
  for(const {id} of skills){
    const r=await loadRig(id),g=targets[id]
    const old=JSON.stringify(r.defaults)
    const {control,point}=probeFor(r,r.defaults,1,g.input,g.metric)
    const found=await seek(control,point,g.target)
    assert(!found.limited)
    assert.equal(found.matches.length,multiple.has(id)?2:1,id)
    for(const x of found.matches){
      const actual=r.solve({...r.defaults,[g.input]:x.x},1).metrics.find(m=>m.key===g.metric)!
      near(actual.value,g.target,targetTolerance(g.target))
      if(control.integer)assert(Number.isInteger(x.x))
      total++
    }
    assert.equal(JSON.stringify(r.defaults),old)
    if(id==='06-03'){
      const [a,b]=found.matches
      near(a.x,.1);near(b.x,.9)
      const support=(position:number)=>r.solve({...r.defaults,position},1).metrics.find(m=>m.label==='Pin reaction')!.value
      near(support(a.x),90);near(support(b.x),10)
    }
  }
  assert.equal(total,56)
})

test('the decimal displayed for every converted bound can be entered again without changing the stop',async()=>{
  let checks=0
  for(const {id} of skills){
    const r=await loadRig(id)
    for(const c of r.controls.filter(c=>!c.options)){
      for(const u of unitChoices(c.unit)){
        for(const value of [c.min,c.max]){
          const input=magnitude(convertQuantity(value,c.unit,u),12)
          const desc=id+' '+c.key+' '+value+' '+c.unit+' => '+input+' '+u
          const out=readSetting(c,input,u)
          assert.equal(out.value,value,desc)
          assert.equal(readSetting(c,input+' '+u,u).value,value,desc)
          checks++
        }
      }
    }
    for(const m of r.solve(r.defaults).metrics){
      for(const u of unitChoices(readingUnit(id,m))){
        const shown=measurement(id,m,u,m)
        assert(Number.isFinite(shown.value))
        assert.equal(shown.delta,0)
      }
    }
  }
  assert(checks>=2000)
})
test('absolute temperature, temperature change and percentages retain their own reference points',async()=>{
  const rig=await loadRig('11-01'),old=rig.solve(rig.defaults),next=rig.solve({...rig.defaults,power:30})
  const reading=(key:string,u:string)=>measurement(rig.id,next.metrics.find(a=>a.key===key)!,u,old.metrics.find(a=>a.key===key))
  const source=reading('source','°F')
  near(source.before!,122)
  near(source.value,135.5)
  near(source.delta!,13.5)
  assert.equal(source.deltaUnit,'Δ°F')
  const joint=reading('joint','Δ°F')
  near(joint.before!,18)
  near(joint.value,27)
  near(joint.delta!,9)
  assert.equal(joint.deltaUnit,'Δ°F')
  const state=measurement('08-01',{label:'Efficiency',key:'efficiency',unit:'%',value:91,digits:2},'%',{label:'Efficiency',key:'efficiency',unit:'%',value:85,digits:2})
  assert.equal(state.delta,6)
  assert.equal(state.deltaUnit,'percentage points')
  const size=rig.controls.find(c=>c.key==='thickness')!
  assert.equal(readSetting(size,'1 mm','in').value,1)
  assert.equal(readSetting(size,'0.4999999').value,undefined)
  assert.equal(readSetting(size,'2 kg').value,undefined)
  assert.equal(readSetting(size,'1e308','m').value,undefined)
})
test('calculator links, choices and drafts can be restored without altering free play or the main lesson',()=>{
  const view=surfaceFor('06-03',new URLSearchParams('from=calculator'),'lab')
  assert.equal(view.key,'calculator:06-03')
  assert.equal(view.workshop,'/lab/06-03?from=calculator')
  const to=new URL(view.guided('explain'),'https://example.org')
  assert.equal(surfaceFor('06-03',to.searchParams,'lesson').key,view.key)
  assert.notEqual(view.key,surfaceFor('06-03',new URLSearchParams(),'lab').key)
  assert.notEqual(view.key,surfaceFor('06-03',new URLSearchParams(),'lesson').key)
  const ok=(key:string,value:unknown)=>transferable({key,rev:'fresh',at:100,value})
  assert(ok('units:11-01',{'i.power':'kW','o.source':'°F'}))
  assert(!ok('units:11-01',{'i.power':['kW']}))
  assert(ok('target:06-03',{version:1,custom:true,control:'position',metric:'sag',trial:'23 cm',target:'2 mm',estimate:'0.1'}))
  assert(!ok('target:06-03',{version:1,custom:true,control:'position',metric:'sag',trial:[],target:'2 mm',estimate:'0.1'}))
})
