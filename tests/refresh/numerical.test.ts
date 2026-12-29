import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {loadMath, mathTitles} from '../../src/refresh/catalog'
import {checkMath} from '../../src/refresh/check'

/** Read the quantities that are actually printed. Signs on a number belong to
 * the quantity. A spaced minus is an arithmetic operation. Superscript unit
 * powers are deliberately outside this ASCII number grammar. */
function quantities(text: string): number[] {
  const plain = text.replaceAll('−','-').replace(/(?<=\d)[ \u202f](?=\d{3}\b)/gu,'')
  return Array.from(plain.matchAll(/[+-]?\d+(?:\.\d+)?/gu),m=>Number(m[0]))
}

type Proof = {
  sample: (values: number[]) => number[]
  trial: (values: number[]) => number
  alternatives: (values: number[]) => number[]
}
const rad = Math.PI/180
const fourthRoot = (x:number) => Math.sqrt(Math.sqrt(x))
const rise = (y0:number,t0:number,y1:number,t1:number,t:number) =>
  (y0*(t1-t) + y1*(t-t0))/(t1-t0)
const amplitude = (low:number,high:number) => high - (high+low)/2
const fit = (x1:number,y1:number,x2:number,y2:number) => {
  // A weighted mean of the slopes of the two rays, independent of the
  // sum-of-products expression shown in the lesson. Check stationarity.
  const w = x1*x1/(x1*x1+x2*x2)
  const slope = w*(y1/x1) + (1-w)*(y2/x2)
  assert.ok(Math.abs(x1*(y1-slope*x1)+x2*(y2-slope*x2))<1e-8)
  return slope
}
const bisect = ([a,x,b,y,c,z]:number[]) => {
  assert.ok(a>b && b>c && x<y && y<z && a*c<0)
  return a*b<0 ? (x+y)/2 : (y+z)/2
}
const available = ([cap,lower,upper,travel]:number[]) => {
  const maximum = Math.min(cap-travel,upper)
  assert.ok(maximum>=lower)
  return maximum
}
const rotorSI = (grams:number) => grams/1000 * .01**2 / .001**2
const pieces = (width:number,required:number) => {
  let count=0
  while (count*width<required && count<1000) count++
  assert.ok((count-1)*width<required && count*width>=required)
  return count
}
const proofs: Record<string,Proof> = {
  '01-01': {
    sample: ([length]) => [length/(9-1)],
    trial: ([marks,length]) => length/(marks-1),
    alternatives: ([marks,length]) => [length/marks,marks-1],
  },
  '01-02': {
    sample: ([length,y]) => [length*Math.cos(Math.asin(y/length))],
    trial: ([length,y]) => -length*Math.cos(Math.asin(y/length)),
    alternatives: ([length,y]) => [Math.sqrt(length*length-y*y),y-length],
  },
  '01-03': {
    sample: ([p,origin]) => [p-origin],
    trial: ([p,origin]) => p-origin,
    alternatives: ([p,origin]) => [origin-p,p+origin],
  },
  '01-04': {
    sample: ([a,s]) => [Math.sqrt(s/a)],
    trial: ([a,s]) => Math.sqrt(s)/Math.sqrt(a),
    alternatives: ([a,s]) => [s/a,-Math.sqrt(s/a),Math.sqrt(2*s/a)],
  },
  '02-01': {
    sample: ([a,t,b,u,m]) => [rise(a,t,b,u,m)],
    trial: ([a,t,b,u,m]) => rise(a,t,b,u,m),
    alternatives: ([a,t,b,u,m]) => [rise(a,0,b,u,m),rise(a,t,b,u,m)-a],
  },
  '02-02': {
    sample: ([a,t,b,u]) => [(b-a)/(t+u)],
    trial: ([a,t,b,u]) => (b-a)*1000/(t+u),
    alternatives: ([a,t,b,u]) => [(b-a)*1000/t,(b-a)/(t+u),(a-b)*1000/(t+u)],
  },
  '02-03': {
    sample: ([a,b,t]) => [rise(0,a,t,b,0)],
    trial: ([a,t,b,u]) => rise(t,a,u,b,0),
    alternatives: ([a,t,b,u]) => [rise(0,a,u-t,b,0),(t+u)/2],
  },
  '02-04': {
    sample: ([cap,lower,travel]) => [lower,cap-travel],
    trial: v => available(v),
    alternatives: ([,lower,upper,travel]) => [upper,lower,travel],
  },
  '03-01': {
    sample: ([f,x,y]) => [f*Math.sin(Math.atan2(y,x))],
    trial: ([f,x,y]) => f*Math.cos(Math.atan2(y,-x)),
    alternatives: ([f,x,y]) => [f*y/Math.hypot(x,y),f*x/Math.hypot(x,y),-f*x/y],
  },
  '03-02': {
    sample: ([zero,k,y]) => [(y-zero)/k],
    trial: ([zero,k,y]) => y/k - zero/k,
    alternatives: ([zero,k,y]) => [y/k,(y+zero)/k,y-zero],
  },
  '03-03': {
    sample: ([a,b]) => [b*b/(a*a)],
    trial: ([r]) => r*r/100,
    alternatives: ([r]) => [r,100-r*r/100,r*r/10000],
  },
  '03-04': {
    sample: ([a,t,b,u]) => [a+(b-a)*u/(t+u)],
    trial: ([a,t,b,u]) => b+(a-b)*t/(t+u),
    alternatives: ([a,t,b,u]) => [(a+b)/2,a*t+b*u,(Math.abs(a)*t+Math.abs(b)*u)/(t+u)],
  },
  '04-01': {
    sample: ([r,a]) => [r*Math.sin(a*rad)],
    trial: ([r,a]) => Math.sqrt(r*r-(r*Math.sin(a*rad))**2),
    alternatives: ([r,a]) => [r*Math.sin(a*rad),r],
  },
  '04-02': {
    sample: ([sum,difference]) => [(sum+difference)/2],
    trial: ([sum,difference]) => sum-(sum+difference)/2,
    alternatives: ([sum,difference]) => [(sum+difference)/2,sum-difference],
  },
  '04-03': {
    sample: ([h,w]) => [Math.asin(h/Math.hypot(h,w))/rad],
    trial: ([w,h]) => Math.asin(h/Math.hypot(h,w/2))/rad,
    alternatives: ([w,h]) => [Math.atan2(h,w)/rad,Math.atan2(w/2,h)/rad,Math.atan2(h,w/2)],
  },
  '04-04': {
    sample: ([f,F,m,M]) => [100*f/F,100*m/M],
    trial: ([f,F,m,M]) => 100*Math.max(f*M,F*m)/(F*M),
    alternatives: ([f,F,m,M]) => [100*f/F,100*(M-m)/M],
  },
  '05-01': {
    sample: ([cm]) => [cm*.01**2/.001**2],
    trial: ([cm]) => cm*.01**2/.001**2,
    alternatives: ([cm]) => [cm*10,cm/100],
  },
  '05-02': {
    sample: ([micro]) => [micro/1e4],
    trial: ([micro]) => micro/1e4,
    alternatives: ([micro]) => [micro/1e6,Math.abs(micro/1e4)],
  },
  '05-03': {
    sample: ([motion,gap]) => [Math.max(0,motion-gap)],
    trial: ([gap,travel,back]) => Math.max(0,travel-gap-back),
    alternatives: ([gap,travel,back]) => [travel-gap,travel-back],
  },
  '05-04': {
    sample: ([d,r]) => [d*fourthRoot(r)],
    trial: ([d]) => fourthRoot(3*d**4),
    alternatives: ([d]) => [d*Math.sqrt(3),3*d],
  },
  '06-01': {
    sample: ([before,after]) => [after-before],
    trial: ([before,after]) => after-before,
    alternatives: ([before,after]) => [Math.abs(after-before),before+after],
  },
  '06-02': {
    sample: ([a,y,h,z]) => [y+h*(y-z)/(a-h)],
    trial: ([a,y,h,z]) => y+h*(y-z)/(a-h),
    alternatives: ([a,y,h,z]) => [(a*y-h*z)/a,(a*y+h*z)/(a+h)],
  },
  '06-03': {
    sample: ([cm]) => [cm*.01**4/.001**4],
    trial: ([mm]) => mm*.001**4/.01**4,
    alternatives: ([mm]) => [mm/100,mm*1e4,mm/10],
  },
  '06-04': {
    sample: ([length]) => [Math.sqrt(length**2/4)],
    trial: ([length,percent]) => Math.sqrt(length**2*100/percent),
    alternatives: ([length,percent]) => [length*Math.sqrt(percent/100),length*100/percent],
  },
  '07-01': {
    sample: ([revs]) => [revs*360*rad/60],
    trial: ([revs]) => -revs*360*rad/60,
    alternatives: ([revs]) => [-revs/60,revs*Math.PI/30,-revs*2*Math.PI],
  },
  '07-02': {
    sample: ([grams]) => [rotorSI(grams)],
    trial: ([grams,kg,mm]) => {
      assert.equal(kg,1000)
      assert.equal(mm,10)
      return rotorSI(grams)
    },
    alternatives: ([grams,kg,mm]) => [grams/kg*mm,grams*mm*mm],
  },
  '07-03': {
    sample: ([ms]) => [1000*(5-1)/ms],
    trial: ([count,t,u]) => 1000/((u-t)/(count-1)),
    alternatives: ([count,t,u]) => [1000*count/(u-t),(count-1)/(u-t)],
  },
  '07-04': {
    sample: ([period,delay]) => [360*((delay/period)%1)],
    trial: ([period,delay,start,end]) => start+(end-start)*((delay/period)%1),
    alternatives: ([period,delay,,turn]) => {
      const phase=delay/period*turn
      return [phase,phase-turn*Math.ceil(delay/period),turn-phase%turn]
    },
  },
  '08-01': {
    sample: ([percent,power]) => [power*(percent/100)**2],
    trial: ([a,b]) => a-a*(100-b)/100,
    alternatives: ([a,b]) => [a+b-100,(a+b)/2,100-a*b/100],
  },
  '08-02': {
    sample: ([f,a,b]) => [f/a,f/b],
    trial: ([f,k,p]) => f/(k+k*p/100),
    alternatives: ([f,k,p]) => [f/(k-k*p/100),f/k*(1-p/100),f/(k+p/100)],
  },
  '08-03': {
    sample: ([load,p]) => [load-load*p/100],
    trial: ([load,p]) => load*p/100-load,
    alternatives: ([load,p]) => [load*(1-p/100),load*p/100,-load*p/100],
  },
  '08-04': {
    sample: ([a,b]) => [(a+b)/2,amplitude(a,b)],
    trial: ([a,b]) => amplitude(a,b),
    alternatives: ([a,b]) => [(a+b)/2,b-a],
  },
  '09-01': {
    sample: ([a,b]) => [1+(b-a)/(a+273.15)],
    trial: ([a,b,k]) => 1+(b-a)/(a+k),
    alternatives: ([a,b,k]) => [b/a,(b-a)/(a+k),(a+k)/(b+k)],
  },
  '09-02': {
    sample: ([a,b]) => [Math.log(b)-Math.log(a)],
    trial: ([a,b,k]) => Math.log(b)-Math.log(k)-Math.log(a),
    alternatives: ([a,b,k]) => [Math.log(a*k/b),Math.log10(b/a/k),b/a/k,Math.log(b)-Math.log(a)],
  },
  '09-03': {
    sample: ([a,b]) => [-a-b],
    trial: ([a,b,c,k]) => -(b+c)-k*a,
    alternatives: ([a,b,c,k]) => [k*a+b+c,0,-(a+b+c)],
  },
  '09-04': {
    sample: ([h,q,c]) => [q*(h-c)/(h*c)],
    trial: ([q,h,c]) => q*(h-c)/(h*c),
    alternatives: ([q,h,c]) => [q/(h-c),q/c+q/h,q/c],
  },
  '10-01': {
    sample: ([ambient,gauge]) => [ambient+gauge],
    trial: ([ambient,gauge,k]) => (ambient*k+gauge)/k,
    alternatives: ([ambient,gauge,k]) => [ambient-gauge/k,gauge/k],
  },
  '10-02': {
    sample: ([flow]) => [flow*1000/60],
    trial: ([flow,k,minutes]) => flow/(k/minutes),
    alternatives: ([flow,k,minutes]) => [flow/k,flow*minutes],
  },
  '10-03': {
    sample: ([a,b]) => [a**2-b**2],
    trial: ([a,b,g]) => b*b/(2*g)-a*a/(2*g),
    alternatives: ([a,b,g]) => [(b-a)**2/(2*g),(b*b-a*a)/g],
  },
  '10-04': {
    sample: v => [bisect(v)],
    trial: v => bisect(v),
    alternatives: ([a,x,b,y,,z]) => [(x+z)/2,rise(x,a,y,b,0),(y+z)/2],
  },
  '11-01': {
    sample: ([a,b]) => [a*b/(a+b)],
    trial: ([a,b]) => a*b/(a+b),
    alternatives: ([a,b]) => [a+b,1/a+1/b],
  },
  '11-02': {
    sample: ([area,p]) => [area*p/100],
    trial: ([base,fins,p]) => base+fins-fins*(100-p)/100,
    alternatives: ([base,fins,p]) => [(base+fins)*p/100,base+fins,fins*p/100],
  },
  '11-03': {
    sample: ([hot,cold]) => [100*(hot**4-cold**4)/hot**4],
    trial: ([h,c]) => 100*(h-c)*(h+c)*(h*h+c*c)/h**4,
    alternatives: ([h,c]) => [100*c**4/h**4,100*(h-c)**4/h**4,100*(h-c)/h,100*(1-(c/h)**2)],
  },
  '11-04': {
    sample: ([start,room,end]) => [Math.log(start-room)-Math.log(end-room)],
    trial: ([start,room,tau,end]) => tau*(Math.log(start-room)-Math.log(end-room)),
    alternatives: ([start,room,tau,end]) => [tau*Math.log(start/end),tau*Math.log((end-room)/(start-room)),tau*Math.log10((start-room)/(end-room)),2*tau],
  },
  '12-01': {
    sample: ([base,a,b]) => [base+(a+b)/2,(a-b)/2],
    trial: ([base,a,b]) => (base+a+base+b)/2,
    alternatives: ([base,a,b]) => [base,(a-b)/2,base+a+b],
  },
  '12-02': {
    sample: ([a,b,c,d]) => [Math.min(a-c,a-d,b-c,b-d)],
    trial: ([a,b,c,d]) => Math.max(a-c,a-d,b-c,b-d),
    alternatives: ([a,b,c,d]) => [b-d,a-d,(b-c)/2],
  },
  '12-03': {
    sample: ([w,min]) => [w*pieces(w,min),w*(pieces(w,min)-1)],
    trial: ([w,min]) => pieces(w,min),
    alternatives: ([w,min]) => [Math.round(min/w),min/w,pieces(w,min)+1],
  },
  '12-04': {
    sample: ([a,b,x,y]) => [fit(x,a,y,b)],
    trial: ([a,x,b,y]) => fit(x,a,y,b),
    alternatives: ([a,x,b,y]) => [(a/x+b/y)/2,(b-a)/(y-x),b/y],
  },
}

const near=(x:number,y:number)=>Math.abs(x-y)<1e-10*Math.max(1,Math.abs(y))

test('Every printed example and practice problem has an independent calculation',()=>{
  assert.deepEqual(Object.keys(proofs).sort(),Object.keys(mathTitles).sort())
})

for (const [id,proof] of Object.entries(proofs)) {
  test(id+' uses the displayed givens for the example, follow-up and common detours',async()=>{
    const m = await loadMath(id)
    const sample = proof.sample(quantities(m.example))
    const written = quantities(m.steps.join(' '))
    for(const v of sample) {
      assert.ok(written.some(n=>Math.abs(n-v)<=0.005001), 'Worked example is missing '+v)
    }
    const givens = quantities(m.prompt)
    const x = proof.trial(givens)
    assert.ok(near(m.answer,x),'Expected '+x+' but found '+m.answer)
    const last = quantities(m.solution).at(-1)
    assert.ok(last!==undefined)
    assert.equal(checkMath(m,'answer',last+' '+m.unit).kind,'fits',m.solution)
    assert.ok(x>m.range[0] && x<m.range[1], 'Expected result outside estimate interval')
    assert.notEqual(m.answer,sample[0],'Example and exercise give the same numerical answer')
    const alternatives = proof.alternatives(givens)
    assert.equal(alternatives.length,m.mistakes.length)
    for (const [index,v] of alternatives.entries()) {
      const [target,message] = m.mistakes[index]
      assert.ok(near(v,target),'Expected alternative '+v+' but found '+target)
      const check = checkMath(m,'answer',v+' '+m.unit)
      assert.ok(['likely','domain'].includes(check.kind))
      assert.equal(check.message,message)
    }
  })
}

// Where the final check quotes a number, reconstruct it using the solved
// value. These tests exercise both directions of the conversion or balance.
type Recheck = (input: number[], answer: number) => number[]
const recheck: Record<string,Recheck> = {
  '01-01': ([marks],pitch) => [2*pitch,(marks-1)*pitch],
  '01-02': ([d,y]) => [Math.sqrt(d*d-y*y)],
  '01-03': ([,origin],x) => [origin,-x,origin+x],
  '01-04': ([k],t) => [t/2,k*(t/2)**2],
  '02-01': ([a,,b],position) => [a-b,position-b,b],
  '02-03': ([a,t,,u],zero) => [-a/(zero-t),u-zero,-a*(u-zero)/(zero-t)],
  '02-04': ([total],pause) => [total-pause],
  '03-01': ([f,width,height],horizontal) => {
    const vertical=Math.sqrt(f*f-horizontal*horizontal)
    assert.ok(near(vertical/height, -horizontal/width))
    return [vertical,Math.hypot(vertical,horizontal)]
  },
  '03-02': ([zero,k],force) => [force,k*force,zero,zero+k*force],
  '03-04': ([a,t,b,u]) => [(a*t+b*u)/(t+u),t+u],
  '04-02': ([sum],right) => [sum-right,sum-2*right],
  '04-03': ([w],angle) => [w/2,(w/2)*Math.tan(angle*rad)],
  '04-04': ([,,moment,limit],fraction) => [limit-moment,100-fraction],
  '05-01': (v,area) => [1,area,1/10,area/10],
  '05-02': ([micro]) => [100,100*micro*1e-6],
  '05-03': ([gap,travel,back]) => [travel-back-gap],
  '05-04': ([original],diameter) => [Math.round(diameter*100)/100,original],
  '06-01': ([before],jump) => [before,before+jump],
  '06-02': ([a,,h,z],center) => [a-h,center,h,z,((a-h)*center+h*z)/a],
  '06-03': (v,cm) => [cm*10**4],
  '06-04': ([old],length) => [old,length,(old/length)**2],
  '07-01': (v,w) => [2*w/Math.PI],
  '07-02': ([,kg,mm],rotor) => [rotor*kg/mm**2],
  '07-03': ([n,t],frequency) => [1000/frequency,t+(n-1)*1000/frequency],
  '07-04': ([period,delay,,turn],phase) => {
    assert.ok(near(((delay+period)%period)*turn/period,phase))
    return [period]
  },
  '08-01': ([first],fraction) => [100,100-first,first-fraction,fraction],
  '08-02': ([,k,p],force) => {
    const high=k*(1+p/100)
    return [force,high,force*high]
  },
  '08-03': ([load],change) => [load+change,-change,load],
  '08-04': ([lo],amplitude) => [lo+amplitude,amplitude],
  '09-01': ([initial,,k],ratio) => [(initial+k)*(ratio-1)],
  '09-02': (v,log) => [Number(log.toFixed(3))],
  '10-02': ([flow,k]) => [flow*10,6*flow*10/k],
  '10-03': ([a,b,g]) => [b**2/(2*g),a**2/(2*g)],
  '11-01': ([a,b],resistance) => [12,12/a,12/b,12/resistance,12,12/a+12/b,12/(12/a+12/b)],
  '11-02': ([base,fins]) => [base+fins,base],
  '11-03': ([h,c],remaining) => [remaining+100*(c/h)**4],
  '11-04': ([start,room,tau],time) => {
    const excess=start-room
    return [excess,excess/2,excess/4,room+excess*Math.exp(-time/tau)]
  },
  '12-01': ([,a,b],center) => [(a-b)/2,center],
  '12-03': ([width],count) => [(count-1)*width,count*width],
  '12-04': ([y1,x1,y2,x2],m) => [y1-x1*m,y2-x2*m],
}
test('Numerical claims in optional reverse checks agree with the prompt and verified answer',async t=>{
  let n=0
  for(const id of Object.keys(proofs)){
    const m=await loadMath(id)
    const stated=quantities(m.verify)
    const expected=recheck[id]?.(quantities(m.prompt),m.answer)??[]
    assert.equal(stated.length,expected.length,id)
    for(const [i,x] of expected.entries()){
      assert.ok(near(stated[i],x),id+' reverse check expected '+x+' but printed '+stated[i])
      n++
    }
  }
  t.diagnostic(n+' numerical values in reverse checks')
})
