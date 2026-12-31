import assert from 'node:assert/strict'
import type {DesignReview} from '../../src/degree/termReview/design'

type Stage=DesignReview['first']
function near(x:number,y:number,tol=2e-10){
  assert(Number.isFinite(x)&&Math.abs(x-y)<=tol, x+' differs from '+y)
}
function number(stage:Stage,i:number,unit:string,value:number,slips:number[],bound:number){
  const q=stage.tasks[i]
  assert(q.kind==='number')
  assert.equal(q.unit,unit)
  near(q.value,value)
  assert.equal(q.slips?.length,slips.length)
  slips.forEach((v,j)=>near(q.slips![j].value,v))
  assert(Math.max(q.abs,Math.abs(q.value)*(q.rel??0))<=bound)
}
function choice(stage:Stage,i:number,claims:boolean[],word:string){
  const q=stage.tasks[i]
  assert(q.kind==='choice')
  assert.equal(claims.length,q.options.length)
  assert.equal(claims.filter(Boolean).length,1)
  assert.equal(q.correct,claims.indexOf(true))
  assert(q.options[q.correct].text.includes(word),word)
}
function mentions(text:string,...anchors:string[]){
  for(const token of anchors)assert(text.includes(token),'Review no longer says '+token)
}

function sign(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'0.120 N·m','0.150 N·m','π/2','0.50 mm','50.0 mm','10 to 40 mJ')
  mentions(a.brief,'0.060 N·m')
  mentions(b.brief,'0.080 N·m')
  const mid=Math.PI/2,delta=2*.50/50,lo=mid-delta,hi=mid+delta
  // Arc distance is measured along the rim. The largest relative shift
  // must include both independent errors and must itself be achievable.
  assert(19.999*50<1000&&20.001*50>1000)
  number(a,0,'mrad',delta*1000,[.50/50*1000,2*delta*1000],.001)
  function run(drive:number,loss:number){
    // N·mm per radian and mJ. Positive travel takes the first root
    // after the maximum of K. Never treat negative work as contact.
    const work=(t:number)=>drive*Math.sin(t)-loss*t
    const peak=Math.acos(loss/drive)
    assert(peak>0&&peak<lo&&work(peak)>0&&work(Math.PI)<0)
    let left=peak,right=Math.PI
    for(let i=0;i<52;i++){
      const x=(left+right)/2
      if(work(x)>0)left=x
      else right=x
    }
    const stop=(left+right)/2
    near(work(stop),0)
    const early=work(lo),late=work(hi)
    assert(early>late)
    return {early,late,center:work(mid),peak,stop,ok:stop>=hi&&late>=10&&early<=40}
  }
  const light=run(120,60),heavy=run(150,60),newLight=run(120,80),newHeavy=run(150,80)
  number(a,1,'mJ',light.late,[light.center,light.early],.012)
  number(a,2,'mJ',heavy.early,[heavy.late,heavy.center],.012)
  choice(a,3,[heavy.ok,light.ok,!light.ok&&!heavy.ok],'light weight')
  assert(heavy.late>54&&newLight.stop+.001<lo)
  number(b,0,'rad',newLight.stop,[0,newLight.peak],.001)
  number(b,1,'mJ',newHeavy.late,[newHeavy.early,newHeavy.center],.012)
  choice(b,2,[newLight.ok,!newLight.ok&&!newHeavy.ok,newHeavy.ok],'heavy assembly')
  mentions(a.review[0].text,'light weight')
  mentions(b.review[0].text,'heavier weight')
  mentions(b.review[1].text,newLight.stop.toFixed(3))
  // Test each side of the two active inequalities on the smaller rim.
  // The absolute endpoint error in the printed estimates is <5e-8 N·m.
  mentions(p.extension,'40 mm')
  const early=mid-1/40,late=mid+1/40
  for(const drive of [.120,.150]){
    const bound=(angle:number,target:number)=>(drive*Math.sin(angle)-target)/angle
    const min=bound(early,.040),max=bound(late,.010)
    const K=(angle:number,f:number)=>drive*Math.sin(angle)-f*angle
    mentions(p.extensionNotes[2].text,min.toFixed(7),max.toFixed(7))
    assert(drive*Math.cos(early)<min&&min<max&&max<drive)
    near(K(early,min),.040)
    near(K(late,max),.010)
    assert(K(early,min-1e-8)>.040&&K(late,max+1e-8)<.010)
    assert(K(early,max)<.040&&K(late,min)>.010)
  }
}

function tray(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'1.00 m','0.50 m','4.00 mol','−0.200 N·m','0.050 N·m','Ca 40','C 12','O 16','9.81')
  mentions(a.brief,'2.25 mol')
  mentions(b.brief,'1.75 mol')
  const molar=40+12+3*16,total=4,gravity=9.81,load=total*molar*gravity/1000
  number(a,0,'g',total*molar,[total*40,(total+2.25)*molar],.01)
  // Row independence is a test of ratios. A second scale changes both
  // coefficients by the same factor even if its units are different.
  const rank=(area:number,uv:number)=>.5*uv-.125*area
  near(rank(.25,1/32),-1/64)
  choice(a,1,[!!rank(.5*molar,.125*molar),!!rank(.25,1/32),!!rank(.5,.125)],'unmarked half')
  const viable=(M:number)=>Math.abs(M)<=.050
  function fit(marked:number){
    // Two point Gaussian quadrature is exact for uv and u²v on each rectangle.
    const points=(low:number,high:number)=>[-1,1].map(s=>(low+high+s*(high-low)/Math.sqrt(3))/2)
    const slope=(marked/.25-total/.5)/(.375-.25),intercept=total/.5-slope*.25
    assert(Math.min(intercept,intercept+slope)>=0)
    function inventory(start=0,end=1,bottom=0,top=1,power=0){
      let sum=0
      for(const u of points(start,end))for(const v of points(bottom,top))
        sum+=(intercept+slope*u*v)*(u-.5)**power
      return .5*(end-start)*(top-bottom)*sum/4
    }
    near(inventory(),total)
    near(inventory(.5),marked)
    const offset=inventory(0,1,0,1,1)/total,torque=load*offset
    return {offset:1000*offset,lumped:250*(marked-(total-marked))/total,torque,
      right:torque-.200,left:-torque-.200,inventory}
  }
  const old=fit(2.25),fresh=fit(1.75)
  number(a,2,'mm',old.offset,[old.lumped,old.offset+500],.025)
  const L=viable(old.left),R=viable(old.right)
  choice(a,3,[L,L&&R,R],'Marked end right')
  mentions(a.review[1].text,old.inventory(.75).toFixed(4))
  const corner=fresh.inventory(.5,1,.5,1)
  near(corner+fresh.inventory(.5,1,0,.5),1.75)
  assert(corner!==fresh.inventory(.5,1,0,.5))
  number(b,0,'mol',corner,[1.75/2,total/4],.0006)
  number(b,1,'N·m',fresh.right,[fresh.torque,fresh.left],.00012)
  choice(b,2,[viable(fresh.left),viable(fresh.right),!viable(fresh.left)&&!viable(fresh.right)],'mark left')
  mentions(b.review[1].text,corner.toFixed(4))
  mentions(p.extension,'2.25 mol')
  // Replace the fitted model by two finite bands. Exact integrals of the
  // areal distributions preserve both records and reverse the first moment.
  function band(moles:number,x:number){
    const x1=x-.010,x2=x+.010,area=(x2-x1)*.5,density=moles/area
    assert(x1*x2>0&&x1>=-.5&&x2<=.5)
    near(density*area,moles)
    return density*.5*(x2*x2-x1*x1)/2*molar*gravity/1000
  }
  for(const [x,direction] of [[.4,1],[2/9,-1]]){
    const M=band(1.75,-.4)+band(2.25,x)
    near(M,direction*.1962)
    assert(viable(direction*M-.2)&&!viable(-direction*M-.2))
  }
  mentions(p.extensionNotes[2].text,'+0.1962','−0.1962','0.0038')
}

function tie(p:DesignReview){
  const {first:a,revision:b}=p
  mentions(p.givens.join(' '),'20 N','50.0 mm','10.0 mm²','500 MPa','0.400 mm','0.200 s','1.00 s')
  mentions(a.brief,'500 MPa·s')
  mentions(b.brief,'125 MPa·s')
  const gap=.4,E=500,eps=20/(10*E),steady=50*eps
  const travel=(R:number)=>gap*(R-1)/R
  const ratio=(x:number)=>gap/(gap-x)
  const low=travel(1.25),high=travel(1.60)
  // An asymptote may be reported with a stated precision. First threshold
  // crossing, in contrast, is an exact position under the specified gap law.
  assert(high<steady-.0001&&steady+.0001<gap)
  assert(ratio(.1499)<1.60&&ratio(.1501)>1.60)
  number(a,0,'mm',steady,[eps,0],.0001)
  number(a,1,'mm',high,[gap/1.60,.6*gap],.0001)
  function lot(viscosity:number){
    const tau=viscosity/E
    const advance=(initial:number,equilibrium:number,t:number)=>initial+(initial-equilibrium)*Math.expm1(-t/tau)
    const at=(t:number)=>advance(0,steady,t)
    const time=(x:number)=>-tau*Math.log1p(-x/steady)
    const peak=at(.2)
    const valid=(x:number)=>peak<x&&x<=at(1)
    // Equality at the longest ordinary pull causes a false trip. Equality
    // at the jam deadline is acceptable. Unloading always reduces travel.
    assert(!valid(peak)&&valid(at(1))&&advance(peak,0,.001)<peak)
    for(const x of [low,high])near(at(time(x)),x)
    return {tau,advance,peak,lo:time(low),hi:time(high),L:valid(low),H:valid(high)}
  }
  const old=lot(500),fresh=lot(125)
  number(a,2,'s',old.lo,[old.tau*low/steady,old.tau*Math.LN2],.001)
  choice(a,3,[old.L,old.H,!old.L&&!old.H],'1.25')
  number(b,0,'ratio',ratio(fresh.peak),[ratio(old.peak),1+fresh.peak/gap],.001)
  number(b,1,'s',fresh.hi,[old.hi,fresh.lo],.0006)
  choice(b,2,[fresh.L,fresh.H,!fresh.L&&!fresh.H],'1.60')
  const residual=fresh.advance(fresh.peak,0,.1),second=fresh.advance(residual,steady,.2)
  assert(low<fresh.peak&&residual<fresh.peak&&fresh.peak<second&&second<high)
  mentions(p.extension,'0.200 s','0.100 s')
  mentions(p.extensionNotes[2].text,...[fresh.peak,residual,second].map(x=>x.toFixed(5)),ratio(second).toFixed(3))
}

export function prove(p:DesignReview){
  switch(p.term){
    case 1:return sign(p)
    case 2:return tray(p)
    case 3:return tie(p)
    default:throw Error('Expected a design review in terms 1–3')
  }
}
