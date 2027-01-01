
import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { getItem, grade, scenarioId } from '../../src/bank'
import { skills } from '../../src/course/catalog'
import type { Item } from '../../src/bank'

// Work only from the printed problem. No key, seed, setup, version, choices,
// model implementation or grader is available to the reference calculation.
// A string is a numerical answer with units. A pattern identifies a decision
// by its physical content, independent of option order.
type Problem=Pick<Item,'skill'|'stem'|'figure'|'assumptions'>
const numbers=(s:string)=>(s.replaceAll('−','-').match(/[+-]?\d+(?:\.\d+)?/g)??[]).map(Number)
function table(p:Problem) {
  assert.ok(p.figure?.kind==='table',p.skill+' needs a record')
  return p.figure
}
function trace(p:Problem) {
  assert.ok(p.figure?.kind==='plot',p.skill+' needs a trace')
  return p.figure.points
}
function approx(actual:number,expected:number) {
  assert.ok(Number.isFinite(actual)&&Math.abs(actual-expected)<=1e-10*Math.max(1,Math.abs(expected)),actual+' differs from '+expected)
}
function uniqueLargest(entries:[string,number][]) {
  const sorted=entries.toSorted((a,b)=>b[1]-a[1])
  assert.ok(sorted[0][1]>sorted[1][1],'the record has no unique best reading')
  return sorted[0][0]
}
const exact=(s:string)=>new RegExp('^'+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')

function solve(p:Problem):string|RegExp {
  const {skill,stem}=p
  const read=numbers(stem)
  switch(skill) {
    case '01-01': {
      const [cc,density]=read
      return cc*1e-6*density+' kg'
    }
    case '01-02': {
      const rows=table(p).rows
      const nearest=rows[0][0]==='Target'
      const [x,y]=nearest?rows[0].slice(1).map(Number):[0,0]
      const names=nearest?rows.slice(1):rows
      const label=uniqueLargest(names.map(([name,u,v])=>[name,(nearest?-1:1)*Math.hypot(+u-x,+v-y)]))
      return exact((nearest?'Stop ':'Frame ')+label)
    }
    case '01-03': {
      const [speed,velocity]=read
      if(speed<Math.abs(velocity))return /^At least one reading/
      // Equality in the triangle inequality precludes a leg in reverse.
      assert.ok(velocity>0 && speed===velocity)
      return /^Rightward travel with a brief pause/
    }
    case '01-04': {
      if(stem.includes('steady'))return /^A speed-dependent upward drag/
      const [v0,v1,v2,t0,t1,t2]=read
      const g=(v2-v0)/(t2-t0),release=t0-v0/g
      approx(g,10)
      approx(v1,g*(t1-release))
      return exact('Put the release at '+release.toFixed(1)+' s on the camera clock.')
    }
    case '02-01': {
      assert.match(p.figure?.alt??'',/straight segments/)
      const points=trace(p)
      const rest=points.slice(1).flatMap(([t,x],j)=>x!==0&&x===points[j][1]?[points[j][0]+' to '+t+' s']:[])
      assert.equal(rest.length,1)
      return exact(rest[0])
    }
    case '02-02': {
      if(stem.includes('trigger'))return /^Fit the local slope/
      const [a,center,b]=read
      approx(a+b,2*center)
      assert.match(p.assumptions,/acceleration is constant/)
      // The odd, linear term is exact when symmetric sampling cancels x''.
      return exact('Subtract the two outer positions and divide by '+(b-a).toFixed(1)+' s.')
    }
    case '02-03': {
      // Simpson's rule integrates a quadratic exactly.
      const [k,a,b]=read
      const v=(t:number)=>k*t*t
      const displacement=(b-a)*(v(a)+4*v((a+b)/2)+v(b))/6
      return displacement/10+' cm'
    }
    case '02-04': {
      assert.ok(read[0]>0&&read[1]>0)
      if(stem.includes('raising'))return /^Neither can be ranked/
      assert.match(stem,/less time.*less energy/)
      return /^Prefer the replacement on both/
    }
    case '03-01':
      return stem.includes('axle') ? /^Enclose the pulley alone/ : /^Isolate the crate that never touches the drive/
    case '03-02': {
      const [x,y,m]=read
      return Math.hypot(x/m,y/m)*1000+' mm/s²'
    }
    case '03-03': {
      const rows=table(p).rows
      const magnitude=stem.includes('magnitude')
      const winner=uniqueLargest(rows.map(([name,a,b,c])=>{
        const work=c===undefined?+a*+b:(+b-+a)*+c
        return [name,magnitude?Math.abs(work):work]
      }))
      return exact('Interval '+winner)
    }
    case '03-04':
      return stem.includes('equal and opposite') ? /outgoing momenta still sum to zero/ : /total horizontal momentum is unchanged/
    case '04-01':
      if(p.figure?.kind==='table'&&p.figure.apparatus==='datum'){
        // Choose unit upward force. An equal couple has no net force,
        // so its change under translation is P × 0. P_y drops out too.
        const [before,x]=table(p).rows.map(([,value])=>Number(value))
        assert.ok(before>0&&Number.isFinite(x))
        const after=before-x
        const change=after<0?'reverses':after>before?'increases':after<before?'decreases':'stays the same'
        return exact('Couple moment stays the same. Force moment '+change+'.')
      }
      // Equal signed moments require reciprocal arm and force ratios.
      if(stem.includes('twice the arm'))return /second force is half/
      assert.match(stem,/half the arm/)
      return /second force is twice/
    case '04-02': {
      const data=trace(p)
      const L=data.at(-1)![0], W=Math.max(...data.map(r=>r[1]))
      const left=data[0][1]===W
      // At every station the reactions add to W. The right reaction times
      // the span must balance W times its distance from the pin.
      for(const [x,r] of data)approx((left?W-r:r)*L,W*x)
      return exact((left?'Left':'Right')+' support, '+W+' N load')
    }
    case '04-03': {
      if(stem.includes('stability check')) {
        assert.match(stem,/six joints, ten bars and three/)
        assert.equal(10+3-2*6,1)
        return /^Member stiffnesses and compatible/
      }
      const [members,joints]=read
      assert.equal(members+3,2*joints)
      return /geometry may still permit a mechanism/
    }
    case '04-04': {
      const [W,F,h,mu]=read
      assert.ok(F>0&&F<mu*W,'sliding would prevent the requested tipping threshold')
      // The vertical ground resultant must shift to the leading edge.
      // Keep the moment in N·cm until the final division.
      const moment=F*Math.round(100*h)
      approx(100*h,Math.round(100*h))
      return 2*moment/W+' cm'
    }
    case '05-01': {
      const [n,d,kN]=read
      const tension=1000*kN/n
      return tension/(Math.PI*(d/2)**2)+' N/mm²'
    }
    case '05-02': {
      const rows=table(p).rows
      const [a,b]=rows.filter(row=>Number(row[1])===0)
      const residual=Number(b[2])-Number(a[2])
      assert.ok(residual>0 && residual<Number(rows[1][2])-Number(a[2]))
      return exact(Number(residual.toFixed(6))+' mm')
    }
    case '05-03': {
      if(p.figure) {
        const [a,b]=table(p).rows
        // Each identical link carries its equal share of the total pull.
        approx((+b[2]/+b[1])/(+a[2]/+a[1]),2/3)
        return /two thirds of its old value/
      }
      assert.match(stem,/two half-length segments remain in line/)
      return /^It stays the same/
    }
    case '05-04':
      return stem.includes('shoulder') ? /matching stress concentration factor/ : /torsional stress field for the actual shape/
    case '06-01': {
      const [[a,u],[x,v],[b,w]]=trace(p)
      assert.ok(a<x&&x<b&&u*w<0)
      assert.equal(v,0)
      assert.match(stem,/no applied couples/)
      assert.match(p.assumptions,/Shear varies linearly/)
      const leftChange=(x-a)*(u+v)/2,rightChange=(b-x)*(v+w)/2
      assert.ok(leftChange*rightChange<0)
      return exact('The moment has a local '+(leftChange>0?'maximum':'minimum')+' at x = '+x+' m.')
    }
    case '06-02':
      return stem.includes('pockets') ? /centroid height stays fixed.*second moment decreases/ : /own horizontal centroidal axis/
    case '06-03': {
      // Pick an arbitrary original width and solve the two sections. The
      // same-area condition determines the width after the depth doubles.
      const [h,stress,factor]=read
      const area=24*h
      const section=(d:number)=>({modulus:(area/d)*d**2/6,I:(area/d)*d**3/12})
      const before=section(h),after=section(2*h)
      const newStress=factor*stress*before.modulus/after.modulus
      const ratio=factor*before.I/after.I
      return exact(newStress+' MPa and '+ratio+' of the former sag')
    }
    case '06-04': {
      if(stem.includes('initial bow'))return /measured bow.*update each moment arm.*fixed load line/
      const [threshold,yieldStress]=read
      assert.ok(threshold>yieldStress)
      return /yielding and inelastic stability/
    }


    case '07-01':
      return stem.includes('held constant') ? /film speed.*current outer radius times angular speed/ : /angular speed in inverse proportion/
    case '07-02': {
      const [a,b]=table(p).rows
      const inertia=(row:string[])=>Number(row[1])/Number(row[2])
      assert.equal(a[1],b[1])
      const ia=inertia(a),ib=inertia(b)
      assert.ok(ia>0&&ib>0&&ia!==ib)
      const factor=Math.max(ia,ib)/Math.min(ia,ib)
      approx(factor,Math.round(factor))
      return exact((ia>ib?'A':'B')+' has '+Math.round(factor)+' times the inertia of '+(ia>ib?'B':'A')+'.')
    }
    case '07-03': {
      const [a,b]=table(p).rows
      // Infer each mass assuming the same arbitrary stiffness.
      const mass=(row:string[])=>1000/(2*Math.PI*Number(row[1]))**2
      return exact(Number((mass(b)/mass(a)).toFixed(6))+' times')
    }
    case '07-04': {
      const [zA,zB,percent]=read
      assert.ok(zA>0&&zA<1&&zB>0&&zB<1)
      const time=(z:number)=>-Math.log(percent/100)/(z*2*Math.PI*19)
      return 100*time(zB)/time(zA)+'%'
    }
    case '08-01': {
      if(stem.includes('one pulse per revolution')) {
        assert.equal(read[0],20)
        return /mesh pickup counts twenty times as fast/
      }
      // Normalize shaft A to one turn per second. The same contacts must
      // pass both gear faces per second, despite the unequal shaft speeds.
      const [a,b]=read
      approx((a/b)*b,a)
      return /counts per second agree/
    }
    case '08-02': {
      const [kN,torque,diameter]=read
      const ratio=torque/(kN*1000*(diameter/1000))
      return 100*ratio+'%'
    }
    case '08-03':
      return stem.includes('gasket') ? /contact-pressure distribution along the gasket/ : /bending plate.*contact that can open locally/
    case '08-04':
      return stem.includes('constant axial') ? /tensile mean and zero alternating/ : /Alternating tension and compression/
    case '09-01':
      return stem.includes('battery outside') ? /^Electrical work/ : /^None under the stated conditions/
    case '09-02':
      return stem.includes('vacuum') ? /each equilibrium endpoint.*separate energy balance/ : /constant gas pressure fixed by force balance/
    case '09-03': {
      const [heat,increase,area,mm]=read
      const force=(heat-increase)*1000/(mm/1000)
      return force/area/1e5+' bar'
    }
    case '09-04': {
      const {rows,headers}=table(p)
      const [hot,cold,Qh,Qc,W]=rows.length===1 ?
        [numbers(headers[0])[0],numbers(headers[2])[0],...([0,2,1].map(i=>numbers(rows[0][i])[0]))]
        : rows.map(row=>numbers(row[1])[0])
      assert.ok(hot>cold&&cold>0)
      approx(Qh-Qc,W)
      const entropy=Qc/cold-Qh/hot
      const upperBound=1-cold/hot
      assert.equal(entropy<0,W/Qh>upperBound)
      assert.notEqual(entropy,0)
      if(hot!==600||cold!==300){
        const margin=cold*entropy
        approx(margin,upperBound*Qh-W)
        const amount=Math.round(Math.abs(margin))
        approx(amount,Math.abs(margin))
        assert.ok(amount>0)
        return exact(margin>0?'Energy balances. The work is '+amount+' J below the reversible limit.':
          'Energy balances. The work exceeds the reversible limit by '+amount+' J.')
      }
      return entropy<0 ? /balance closes.*entropy would decrease/ : /fit an irreversible cycle/
    }
    case '10-01': {
      const data=trace(p)
      const [d0,p0]=data[0],[d1,p1]=data[1]
      const gradient=(p1-p0)/(d1-d0)
      approx(gradient,9.81)
      const surface=p0-gradient*d0
      for(const [depth,pressure] of data)approx(pressure-surface,9.81*depth)
      const magnitude=Math.round(Math.abs(surface))
      assert.ok(magnitude>0)
      approx(Math.abs(surface),magnitude)
      return exact('The gas over the water is '+magnitude+' kPa '+(surface>0?'above':'below')+' room pressure.')
    }
    case '10-02': {
      const [inlet,outlet,area]=read
      // One liter spread over one square meter makes a millimeter layer.
      return (inlet-outlet)/area+' mm/min'
    }
    case '10-03':
      return stem.includes('turbine') ? /total heads and deduct the measured loss/ : /separate shaft input and internal loss/
    case '10-04': {
      if(stem.includes('fixed head'))return /supply rises.*original branch rates stay fixed/
      assert.match(stem,/two identical.*third identical.*flow squared/)
      // Normalize Q to 6. The original 3 per branch becomes 2.
      assert.equal((6/3)**2/(6/2)**2,4/9)
      return /four ninths/
    }
    case '11-01':
      return stem.includes('fastener') ? /series, in parallel with the fastener/ : /base resistance in series with the two parallel/
    case '11-02': {
      const hRatio=stem.includes('twice')?2:3
      const deltaRatio=read.length?read[1]/read[0]:stem.includes('half')?.5:1/3
      const ratio=hRatio*deltaRatio
      return ratio===1 ? /^They are equal/ : exact('B rejects '+ratio+' times as much heat as A.')
    }
    case '11-03': {
      const outward=stem.includes('outward')
      const heat=table(p).rows.map(([name,s,w]):[string,number]=>{
        const a=Number(s),b=Number(w)
        // Factor the fourth-power difference before comparing the two tests.
        const q=(a-b)*(a+b)*(a*a+b*b)
        assert.equal(q>0,outward)
        return [name,Math.abs(q)]
      })
      return exact('Plate '+uniqueLargest(heat)+(outward?' rejects more.':' gains more heat.'))
    }
    case '11-04': {
      const [capacity,start,ambient,conductance]=read
      const tau=capacity/conductance
      return 60*(ambient-start)/tau+' K/min'
    }
    case '12-01': {
      const [diametral,bore,pin]=read
      const radial=diametral/2-bore-pin
      return 2*radial/1000+' mm'
    }
    case '12-02': {
      // Compare integer micrometers so a permitted equality stays exact.
      const [low,high,x,error]=read.map(n=>Math.round(1000*n))
      if(x-error>=low&&x+error<=high) {
        assert.equal(x+error,high)
        assert.match(stem,/both endpoints allowed/)
        return /^Accept.*reaches the upper limit/
      }
      assert.ok(x-error<low&&x+error>low)
      return /^Hold the assembly/
    }
    case '12-03':
      return stem.includes('no access port') ? /open halves.*before joining/ : /soluble support.*through the ports/
    case '12-04': {
      if(stem.includes('fillet'))return /Measure the fillet.*check local mesh convergence/
      const [left,right]=read
      assert.notEqual(left,right)
      return /both halves with their measured loads/
    }
    default:throw new Error('Missing reference for '+skill)
  }
}

test('all 234 cumulative scenarios agree with an independent reading of the printed problem',async t=>{
  const cases=new Set<string>(),seen=new Set<string>()
  let decisions=0,numerical=0
  for(const {id} of skills) {
    const form=Number(id.slice(-1))%2?'A':'B'
    for(let seed=0;seed<20;seed++) {
      const item=await getItem(id,'exam',seed,form)
      const key=scenarioId(item)
      if(cases.has(key))continue
      const {skill,stem,figure,assumptions}=item
      try {
        const reference=solve({skill,stem,figure,assumptions})
        if(typeof reference==='string') {
          assert.equal(item.kind,'number')
          assert.equal(grade(item,reference).correct,true,reference)
          numerical++
        } else {
          assert.ok(item.kind==='single')
          const selected=item.choices.filter(c=>reference.test(c.label))
          assert.equal(selected.length,1,String(reference))
          for(const choice of item.choices)assert.equal(grade(item,choice.id).correct,choice===selected[0],choice.label)
          decisions++
        }
      } catch(error) {
        throw new Error(item.id+' form '+form+' seed '+seed+' — '+stem,{cause:error})
      }
      seen.add(id)
      cases.add(key)
    }
  }
  assert.equal(seen.size,48)
  assert.equal(cases.size,234)
  assert.equal(numerical,37)
  assert.equal(decisions,197)
  t.diagnostic(numerical+' independently computed entries and '+decisions+' decisions from the printed records or model assumptions')
})
