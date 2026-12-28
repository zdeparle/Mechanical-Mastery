import assert from 'node:assert/strict'
import {test} from 'node:test'
import chapter from '../../src/course/guides/03'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

function near(a:number,b:number,tol=1e-9){
  assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,`${a} differs from ${b}`)
}

async function at(id:string,values:Record<string,number>,progress=1){
  const rig=await loadRig(id)
  for(const name of Object.keys(values)) assert.ok(rig.controls.some(c=>c.key===name),name)
  return Object.fromEntries(rig.solve(values,progress).metrics.map(m=>[m.key,m.value]))
}

test('03-01 • instrument and bare sled forces recombine into the same loaded body',async()=>{
  const input={mass:14,angle:60,pull:32,drag:9}
  const loaded=await at('03-01',{...input,boundary:0})
  const sensor=await at('03-01',{...input,boundary:1})
  const bare=await at('03-01',{...input,boundary:2})
  near(loaded.normal,109.63,.005)
  near(loaded.normal+16*Math.sqrt(3),14*9.81)
  near(loaded.sumX,7)
  near(loaded.sumY,0)
  near(sensor.sumX,1)
  near(sensor.bodyMass,2)
  near(sensor.sumY,0)
  near(bare.sumX,6)
  near(bare.bodyMass,12)
  near(bare.sumY,0)
  near(bare.sumX+sensor.sumX,loaded.sumX)
  near(sensor.sumX/sensor.bodyMass,loaded.acceleration)
  near(bare.sumX/bare.bodyMass,loaded.acceleration)
  const slack=await at('03-01',{...input,pull:0,boundary:1})
  assert.ok(slack.sumX<0)
})

test('03-02 • incomplete record checked against kinetic energy and impulse, brake releases at zero speed',async()=>{
  const input={mass:18,brake:45,speed:3}
  const visible=await at('03-02',{...input,record:.8})
  near(visible.stop,1.20)
  near(visible.speed,1)
  near(visible.x,1.6)
  near(visible.stroke-visible.x,.20)
  near(18*(visible.speed-3),-45*.80)
  near(45*visible.x,9*(3**2-visible.speed**2))
  const end=await at('03-02',{...input,record:1.6})
  near(end.a,0)
  near(end.x,1.8)
  near(end.speed,0)
  near(45*end.x,9*3**2)
})

test('03-03 • equal absorbed energy over two strokes with different peak power',async()=>{
  const input={mass:16,speed:2.5}
  for(const [stroke,force,peak,duration] of [[1.25,40,100,1],[2,25,62.5,1.6]]){
    const data={...input,stroke}
    const end=await at('03-03',data)
    near(end.absorbed,50)
    near(end.brake,force)
    near(end.peak,peak)
    near(end.time,duration)
    near(end.average,peak/2)
    near(end.time*end.peak/2,end.absorbed)
    near(end.brake*end.time,input.mass*input.speed)
    const half=await at('03-03',data,.5)
    near(half.kinetic,12.5)
    near(half.absorbed,37.5)
    near(half.power,-peak/2)
  }
})

test('03-04 • independent first moment of two triangular force profiles fixes stopping distance',async()=>{
  const data={mass:16,speed:1.8,duration:.4}
  for(const [profile,centroid,distance,speed] of [[1,.5,.36,.9],[3,1/3,.24,.45]]){
    const z=await at('03-04',{...data,profile})
    near(z.impulse,-28.8)
    near(z.mean,72)
    near(z.peak,144)
    near(z.velocity,0)
    near(z.stroke,distance)
    // Integration by parts with v(T)=0 gives x(T)=−∫tF(t)dt/m.
    near(z.stroke,-centroid*data.duration*z.impulse/data.mass)
    const halfway=await at('03-04',{...data,profile},.5)
    near(halfway.velocity,speed)
  }
})

test('03 • completion steps, independently reconstructed and converted',async()=>{
  const stop=await at('03-02',{mass:20,brake:40,speed:2.4,record:1.5})
  const expected=[-2*.75,stop.stroke,2*54/(2*1.20/3),(10*2.20-15)/10]
  const units=['−1500 mN','144 cm','0.135 kW','700 mm/s']
  for(const [i,{finish}] of chapter.entries()){
    near(finish.answer,expected[i])
    for(const s of [String(finish.answer)+' '+finish.unit,units[i]]){
      const parsed=parseQuantity(s,finish.unit)
      assert.ok('value' in parsed,s)
      near(parsed.value,expected[i])
    }
  }
})
test('03 • live readings distinguish mount forces, shutter time, absorbed energy and impulse timing',async()=>{
  const sled=await loadRig('03-01')
  const coasting=sled.presets.find(p=>p.name==='Coasting with drag')!.values
  const instrument=await at('03-01',coasting)
  const frame=await at('03-01',{...coasting,boundary:2})
  const whole=await at('03-01',{...coasting,boundary:0})
  near(instrument.sumX,-8/6)
  near(frame.sumX+8,-instrument.sumX)
  near(whole.sumX,-8)
  const brake=await loadRig('03-02')
  const short=brake.presets.find(p=>p.name==='Record ends early')!.values
  const heavy=brake.presets.find(p=>p.name==='Double mass')!.values
  near((await at('03-02',short)).speed,.5)
  near((await at('03-02',{...short,record:1})).a,0)
  near((await at('03-02',heavy)).stroke,4/3)
  const standard=await at('03-03',{stroke:.8})
  const long=await at('03-03',{stroke:1.6})
  near(standard.absorbed,long.absorbed)
  near(standard.peak,2*long.peak)
  near((await at('03-03',{stroke:.8},0)).power,-standard.peak)
  const symmetric=await at('03-04',{profile:1},.5)
  const front=await at('03-04',{profile:3},.5)
  near(symmetric.peak,front.peak)
  near(symmetric.impulse,-12)
  near(front.impulse,-18)
  near(front.stroke/symmetric.stroke,2/3)
})
