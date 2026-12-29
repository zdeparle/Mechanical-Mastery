import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadRig} from '../../src/rigs'
import {readingFor} from '../../src/course/reading'

/** A second calculation of every reading in the text-edition comparisons.
 * These short cases use the quantities in the brief, never the rig helpers.
 * Display rounding does not enter an expected value or a tolerance. */
const {PI,sqrt,sin,cos,exp,log,pow,hypot}=Math
async function check(id:string,keys:string,expected:number[][]){
  const {rows}=readingFor(await loadRig(id))
  assert.equal(rows.length,expected.length,id)
  rows.forEach(({readings,label},i)=>{
    assert.deepEqual(readings.map(m=>m.key),keys.split(' '),id)
    assert.equal(readings.length,expected[i].length,id)
    readings.forEach(({value,key},j)=>{
      const target=expected[i][j]
      assert.ok(Math.abs(value-target)<=1e-8*Math.max(1,Math.abs(target)),
        [id,label,key,value,'expected',target].join(' '))
    })
  })
}
test('01 · position, signed velocity and sensor calibration',async()=>{
  await check('01-01','x raw display',[[1.8,1800,1800],[1.8,1800,1800],[1.8,1800,1.8]])
  await check('01-02','vx vy x',[[.6*sqrt(3),.6,1.2*sqrt(3)],[0,1.2,0],[-.6,.6*sqrt(3),-1.2]])
  await check('01-03','x distance velocity',[[1.9,1.9,1],[2,2,-.5],[1.95,2.05,-.5],[0,4,-.5]])
  const flight=sqrt(2*1.22625/9.81)
  await check('01-04','arrival x reading',[[2.25+flight,2.75,2.75],[3+flight,2.75,3.25],[3+flight,2.75,2.75]])
})
test('02 · one-sided slopes, velocity area and reachable knots',async()=>{
  await check('02-01','first last average',[[0,2,.5],[.4,1.8,.7],[3.4,4.8,.7]])
  await check('02-02','before local after',[.20,.05,.01].map(h=>[.8-.4*h,.8,.8-.2*h]))
  await check('02-03','positive negative displacement distance',[[.8,0,.8,.8],[.8,.4,.4,1.2],[.8,.8,0,1.6],
    [.75,0,.75,.75],[.75,.25,.5,1],[.75,.5,.25,1.25],[1,.5,.5,1.5]])
  await check('02-04','stop acceleration capacity',[[2.1,.7,3*.7],[2.1,.7,2*.55+.7],[2.1,.7,2*.55+.9]])
})
test('03 · common acceleration, braking work and first moments of force pulses',async()=>{
  await check('03-01','bodyMass sumX acceleration',[2,10,12].map(m=>[m,-8*m/12,-8/12]))
  await check('03-02','stop speed a x',[[2/3,.5,-3,1-3/8],[2/3,0,0,2/3],[4/3,0,0,4/3]])
  await check('03-03','absorbed brake peak',[.8,1.6].map(x=>[24,24/x,48/x]))
  // Final stroke equals initial velocity times the centroid time of the normalized braking impulse.
  await check('03-04','peak impulse stroke',[[96,-24/2,2*(.5/2)],[96,-24*.75,2*(.5/3)]])
})
test('04 · force lines, anchors, triangular frame equilibrium and first onset',async()=>{
  await check('04-01','parallel arm M',[[50*sqrt(3),.15,15],[-50*sqrt(3),.15,15],[50*sqrt(3),.15,-15]])
  await check('04-02','left right moment',[[150,450,-1800],[0,600,-2400],[-150,750,-3000]])
  await check('04-03','rafter chord support',[2,1].map(rise=>[-hypot(600/rise,300),600/rise,300]))
  const lift=(200*2+600*.2)/2
  await check('04-04','slide tip force',[[360,lift,lift],[200,lift,200]])
})
test('05 · coupon channels, permanent set, gap closure and circular shafts',async()=>{
  await check('05-01','stress strain microstrain',[[120,.06,600],[120,.12,1200],[60,.12,1200]])
  await check('05-02','stress strain plastic',[[250,.125,0],[0,0,0],[250,.25,.125],[0,.125,.125]])
  const ties=(load:number,gap:number)=>{
    const B=Math.max(0,(load-32*gap)/(1+32/22.4))
    return [load-B,B,(load-B)/32]
  }
  await check('05-03','A B extension',[...[1,1.6,2,6].map(load=>ties(load,.05)),ties(6,0)])
  await check('05-04','stress twist mass',[[10,0,400],[10,0,800],[14,10.5,800]].map(([ro,ri,L])=>{
    const A=PI*(ro*ro-ri*ri),J=A*(ro*ro+ri*ri)/2
    return [1e5*ro/J,1e5*L*180/(8e4*J*PI),7.8e-6*A*L]
  }))
})
test('06 · signed cuts, T-section integrals, beam and Euler load comparisons',async()=>{
  await check('06-01','V M',[[60,60*.39],[-40,24],[-40,40*.59]])
  // Integrate b(y−yc)² directly over each rectangle's actual boundaries.
  await check('06-02','y If Iw',[20,40,60].map(w=>{
    const y=(200*25+5*w*52.5)/(200+5*w)
    return [y,w*((55-y)**3-(50-y)**3)/3,4*((50-y)**3+y**3)/3]
  }))
  await check('06-03','sag stress left right',[[3.125,37.5,50,50],[3.125/16,37.5/4,50,50]])
  await check('06-04','I effective critical',[[10,2],[20,2],[10,2],[10,4]].map(([h,L])=>{
    const I=400*h*h/12
    return [I,L,PI*PI*200*I/(L*1000)**2]
  }))
})
test('07 · drive reversal, tied radii, fitted ring-down and split-command phase cancellation',async()=>{
  await check('07-01','omega speed travel',[[2*PI,.024*PI,.4*24*PI],[0,0,.45*24*PI],[-2*PI,-.024*PI,.4*24*PI]])
  await check('07-02','load alpha a',[6,12,12.5,24].map(r=>{
    const a=90/(24/r+.16*r)
    return [.16*r*r,a*1000/r,a]
  }))
  // Write the release as one phase-shifted cosine. Its initial slope is zero.
  const mode=(k:number,z:number)=>{
    const wn=sqrt(k*1000/.2),wd=wn*sqrt(1-z*z),decay=z*wn
    const x=(t:number)=>.4*wn/wd*exp(-decay*t)*cos(wd*t-Math.asin(z))
    return {wd,decay,x}
  }
  const ref=mode(80,.02)
  await check('07-03','period decay fit',[[60,.04],[80,.04],[80,.03]].map(([k,z])=>{
    const trial=mode(k,z)
    let total=0
    for(let i=0;i<=480;i++)total+=(trial.x(i/4000)-ref.x(i/4000))**2
    return [2000*PI/trial.wd,trial.decay,sqrt(total/481)]
  }))
  // Use the law of cosines for the remaining free response and a half-angle identity in steady state.
  const wn=sqrt(72000/.32),z=.035,wd=wn*sqrt(1-z*z),w=2*PI*75,d=.00663
  const single=1500/hypot(72000-.32*w*w,2*z*wn*.32*w)
  await check('07-04','first residual steady',[1,.5,1/(1+exp(-z*wn*d))].map(a=>{
    const b=1-a,p=a===1?a:a*exp(-z*wn*d)
    return [a*100,.4*wn/wd*sqrt(p*p+b*b+2*p*b*cos(wd*d)),single*sqrt(1-4*a*b*sin(w*d/2)**2)]
  }))
})
test('08 · gear direction, preload bounds, face opening and stress excursions',async()=>{
  const input=4*1200*2*PI/60
  await check('08-01','speed efficiency power',[[-400,100,input],[400,100,input],[-400,90,.9*input],[400,81,.81*input]])
  const stretch=12000*40*1000/(200000*58)
  await check('08-02','low high extension',[[12,12,stretch],[9.6,16,stretch],[9.6,16,2*stretch]])
  await check('08-03','bolt clamp',[[11,6],[12.3,.8],[12.5,0],[13.5,0],[15,0]])
  await check('08-04','current weak strong',[[2,9250/58,13625/58],[14,14000/58,16625/58]])
})
test('09 · inventory, path-dependent work, heat and reservoir entropy',async()=>{
  const nR=.05*8.31446261815324,p=nR*300/1.2
  await check('09-01','n p gauge',[[.05,p/2,p/2-100],[.1,p,p-100],[.1,p,p-110]])
  const iso=nR*300*log(2),adiabatic=(ratio:number)=>{
    const T=300*pow(ratio,-.4)
    return [T,nR*2.5*(300-T),0]
  }
  await check('09-02','temperature work heat',[[300,iso,iso],[600,nR*300,3.5*nR*300],adiabatic(2),adiabatic(.7)])
  const U=nR*2.5*150
  const hot=nR*450*log(1.5),cool=nR*300*log(1.5)
  await check('09-03','work heat stored',[[0,U,U],[hot,U+hot,U],[cool,U+cool,U],[cool,cool,0]])
  await check('09-04','cycle heatIn efficiency entropy',[1,.2,0].map(lost=>{
    const unrecovered=lost*nR*2.5*300,Q=2*iso+unrecovered
    return [iso,Q,100*iso/Q,unrecovered/600]
  }))
})
test('10 · hydrostatics, continuity, pipe losses and common-loop pressure',async()=>{
  const column=930*9.81*1.65/1000
  await check('10-01','column gauge head',[-5.5,0].map(P=>[column,column+P,(column+P)/column*1.65]))
  const velocity=(Q:number,Dmm:number)=>Q/60000/(PI*(Dmm/2000)**2)
  await check('10-02','A a b',[.37,.31,.3].map(a=>[15.5*a,velocity(15.5*a,12),velocity(15.5*(1-a),18)]))
  await check('10-03','Re major minor head',[0,1.5,12].map(Q=>{
    if(!Q)return [0,0,0,.8]
    const v=velocity(Q,18),Re=18000*v,vh=v*v/(2*9.81)
    let inv=7
    for(let i=0;i<30;i++)inv=-2*Math.log10(35/(18000*3.7)+2.51*inv/Re)
    const f=Q===1.5?64/Re:1/(inv*inv)
    return [Re,500*f*vh,5*vh,.8+(500*f+5)*vh]
  }))
  await check('10-04','flow head A B',[0,.25,1].map(b=>{
    const G=1/.4+1/.6+b/sqrt(.18)
    const dH=12*.9**2/(1+.05*G**2),Q=G*sqrt(dH)
    return [Q,dH+.015*Q*Q,sqrt(dH)/.4,sqrt(dH)/.6]
  }))
})
test('11 · drops, convection, signed radiation and independent analytical decay',async()=>{
  await check('11-01','pad joint source',[[4.2,9.8,53],[2.1,9.8,50.9],[4.2,5.6,48.8]])
  await check('11-02','effective conductance rise',[[622.5,28],[200,28],[622.5,21]].map(([A,h])=>[A,A*h/1e4,26e4/(A*h)]))
  await check('11-03','Tw emit absorb net',[[.75,92],[.3,92],[.3,25],[.3,45]].map(([e,Tw])=>{
    const p=e*5.670374419e-8*.035,Ts=318.15
    const emit=p*Ts**4,absorb=p*(Tw+273.15)**4
    return [Tw+273.15,emit,absorb,emit-absorb]
  }))
  await check('11-04','T net tau',[32,24].flatMap(target=>(target===32?[0,1,2]:[1,2,3]).map(n=>{
    const excess=(72-target)*exp(-n)
    return [target+excess,-1.5*excess,40]
  })))
})
test('12 · dimensional extreme pairs, uncertainty intervals and separate fixture residuals',async()=>{
  await check('12-01','min nominal max',[[39.95,0],[39.95,40],[39.7,40]].map(([w,dT])=>
    [-1,0,1].map(s=>(40+s*.02)*(1+23e-6*dT)-(w-s*.08)*(1+80e-6*dT))))
  await check('12-02','lower upper min max',[[.09,.13,.1,.42],[.105,.115,.1,.42],[.09,.13,0,.52],[.105,.115,0,.52]])
  await check('12-03','margin min max',[[39.9,.45],[39.9,.4],[40.2,.45]].map(([w,b])=>{
    const printed=.995*w
    return [(printed-.08-36.2)/2-4*b,40-printed-.1,40-printed+.1]
  }))
  await check('12-04','error min max',[[23,39.95],[80,39.95],[80,39.9]].map(([a,body])=>{
    const residual=Math.max(...[-.023,-.046,-.069,-.091].map((gap,i)=>Math.abs((40*23-39.74*a)*(i+1)*1e-5-gap)))
    const widths=[39.98-(.995*body+.08),40.02-(.995*body-.08)]
    const endpoints=[...widths,39.98*1.00092-(.995*body+.08)*(1+40e-6*(a===23?a:83)),40.02*1.00092-(.995*body-.08)*(1+40e-6*(a===23?a:77))]
    return [residual,Math.min(...endpoints),Math.max(...endpoints)]
  }))
})
