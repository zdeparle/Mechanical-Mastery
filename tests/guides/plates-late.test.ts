import {test} from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup as html} from 'react-dom/server'
import {getLesson} from '../../src/course/book'

// Recover the displayed values and geometry from the published figure. The
// checks constrain ratios, phases and counts, not positions, sizes or colors.
function tags(markup:string,name:string){
  return [...markup.matchAll(new RegExp('<'+name+'\\b([^>]*)>','g'))].map(m=>
    Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(([,key,val])=>[key,val])))
}
function words(markup:string){
  return markup.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
}
function vertices(d:string){
  return [...d.matchAll(/[ML]([0-9.-]+) ([0-9.-]+)/g)].map(([,x,y])=>({x:+x,y:+y}))
}
function close(a:number,b:number,tol=1e-8){
  assert.ok(Math.abs(a-b)<tol,a+' vs '+b)
}
async function pair(id:string){
  const {guide,comparison,plates}=await getLesson(id)
  assert(guide&&comparison&&plates,id)
  const e=guide.example
  return {
    example:html(plates.example()),comparison:html(plates.comparison()),
    givens:[e.brief+' '+e.model,comparison.scene],
    solution:[e.estimate,...e.steps,e.result,e.check].join(' '),
    other:[comparison.estimate,...comparison.steps,comparison.check].join(' '),
  }
}

test('07–12 · the 48 worked figures use only supplied measurements and fractions',async t=>{
  let checked=0
  for(const chapter of ['07','08','09','10','11','12'])for(let n=1;n<=4;n++){
    const id=chapter+'-0'+n,{example,comparison,givens}=await pair(id)
    for(const [side,markup] of [example,comparison].entries()){
      const normalize=(s:string)=>s.replaceAll(',','').replaceAll('−','-')
      const source=normalize(givens[side])
      const values=new Set<number>()
      for(const [,raw,pct] of source.matchAll(/(-?\d+(?:\.\d+)?)(%?)/g)){
        values.add(+raw)
        if(pct)values.add(+raw/100)
      }
      // Check caption and visible labels. Ignore position indices, phase
      // ticks and zero marks. A range separator is an en dash, not a sign.
      const printed=normalize(words(markup))
      const quantities=[...printed.matchAll(/(-?\d+(?:\.\d+)?)(?:\s*((?:°C|rpm|kg|g|µm|mm|cm|m|kN|N|ms|s|rad|Hz|kPa|MPa|GPa|W|J|K|mol|L|%)(?![A-Za-z])))?/g)]
      let count=0
      for(const [,raw,unit] of quantities){
        if(+raw===0||(!unit&&!raw.includes('.')))continue
        assert(values.has(+raw),id+' '+(side?'comparison':'example')+' introduced '+raw+' '+(unit??''))
        count++
      }
      assert(count>=2,id)
      checked+=count
    }
  }
  t.diagnostic(checked+' labeled quantities and decimal values traced to the problem or model')
})

test('07 · the two logged crests share a zero and the cam has four lobes',async()=>{
  const {comparison}=await pair('07-03')
  const peaks=tags(comparison,'circle'),axis=tags(comparison,'line').find(l=>l.x1!==l.x2&&l.y1===l.y2&&+l.y1>+peaks[1].cy)
  assert.equal(peaks.length,2)
  assert(axis)
  close((+axis.y1-Number(peaks[0].cy))/(+axis.y1-Number(peaks[1].cy)),.80/.20)
  const {comparison:cam,solution}=await pair('07-04')
  const pts=tags(cam,'path').map(p=>vertices(p.d)).sort((a,b)=>b.length-a.length)[0].slice(0,-1)
  const mean=(key:'x'|'y')=>pts.reduce((s,p)=>s+p[key],0)/pts.length
  const x=mean('x'),y=mean('y'),radius=pts.map(p=>Math.hypot(p.x-x,p.y-y))
  const peaksPerTurn=radius.filter((r,i)=>r>radius[(i+1)%radius.length]&&r>radius[(i+radius.length-1)%radius.length])
  assert.equal(peaksPerTurn.length,4)
  const natural=Math.sqrt(72000/.32),z=.035,drive=2*Math.PI*75,delay=.00663
  const free=natural*Math.sqrt(1-z*z),r=drive/natural
  assert(free*delay>Math.PI&&drive*delay<Math.PI)
  assert(solution.includes((free*delay).toFixed(5)+' rad'))
  assert(solution.includes((drive*delay).toFixed(4)+' rad'))
  const amplitude=1500/72000/Math.hypot(1-r*r,2*z*r)
  assert(solution.includes(amplitude.toFixed(5)+' mm'))
})

test('08 · count actual tooth tips and check pitch contact and the common shaft',async()=>{
  const {example,comparison}=await pair('08-01')
  for(const [side,figure] of [example,comparison].entries()){
    const gears=tags(figure,'path').map(p=>vertices(p.d)).filter(pts=>pts.length>100)
    const centers=tags(figure,'g').flatMap(g=>{
      const match=g.transform?.match(/^translate\(([\d.]+) ([\d.]+)\)$/)
      return match?[{x:+match[1],y:+match[2]}]:[]
    })
    const counts=side?[20,60,25,50]:[20,60]
    assert.equal(gears.length,counts.length)
    const pitch=gears.map((pts,i)=>{
      const radii=pts.map(p=>Math.hypot(p.x,p.y)),tip=Math.max(...radii)
      const z=radii.filter((r,j)=>r>tip-.03&&radii[(j+radii.length-1)%radii.length]<tip-.03).length
      assert.equal(z,counts[i])
      return tip*z/(z+2)
    })
    for(let i=0;i<gears.length;i+=2){
      close(centers[i].y,centers[i+1].y)
      close(centers[i+1].x-centers[i].x,pitch[i]+pitch[i+1],.025)
    }
    if(side)assert.deepEqual(centers[1],centers[2])
  }
})

test('08 · the stress traces share a phase axis and one scale in MPa',async()=>{
  const {comparison}=await pair('08-04')
  const [sin,cos]=tags(comparison,'path').map(p=>vertices(p.d)).filter(p=>p.length>20)
  const n=sin.length-1
  assert(n>0&&n%4===0&&cos.length===sin.length)
  const unit=(sin[0].y-sin[n/4].y)/40
  const zero=cos[n/4].y
  assert(unit>0)
  for(let i=0;i<=n;i++){
    close(sin[i].x,cos[i].x)
    const angle=2*Math.PI*i/n
    close((sin[0].y-sin[i].y)/unit,40*Math.sin(angle),.015)
    close((zero-cos[i].y)/unit,30*Math.cos(angle),.015)
  }
})

test('09 · cylinder swept lengths track volume and the printed gas constant reproduces the last millijoule',async()=>{
  const one=await pair('09-01'),two=await pair('09-02')
  for(const [figure,end] of [[one.example,1.80],[two.comparison,1.60]] as const){
    const start=tags(figure,'line').find(l=>l.x1===l.x2&&l['stroke-dasharray'])
    assert(start)
    close(+tags(figure,'rect')[0].width/+start.x1,end/1.2)
  }
  const {givens,solution}=await pair('09-04')
  const R=Number(givens[0].match(/R = ([0-9.]+) J/)?.[1])
  const fraction=.15,capacity=.05*2.5*R,loss=fraction*capacity*(575-325)
  const hot=.05*R*575*Math.log(2.20),cold=.05*R*325*Math.log(2.20)
  for(const part of [hot,loss,hot+loss])assert(solution.includes(part.toFixed(5)))
  for(const total of [hot+loss,cold+loss])assert(solution.includes(total.toFixed(3)+' J'))
})

test('10 · actual hose areas, signed duct fractions and separate head curves',async()=>{
  const {example,comparison}=await pair('10-02')
  const radii=tags(example,'circle').map(c=>+c.r)
  assert.equal(radii.length,4)
  close((radii[1]/radii[3])**2,(12/18)**2)
  const sections=tags(comparison,'rect')
  close(+sections[2].width/+sections[1].width,.25)
  const inward=.040*+sections[2].width/+sections[1].width
  close(3*(.040-inward)-inward,.080)
  const {comparison:head}=await pair('10-04')
  // The two parabolas share a scale even though no crossing is shown.
  const curves=tags(head,'path').flatMap(p=>{
    const m=p.d.match(/^M([\d.]+) ([\d.]+)Q([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)$/)
    if(!m)return []
    close(+m[2],+m[4])
    close(+m[1]+ +m[5],2*Number(m[3]))
    return [(+m[6]- +m[2])/(+m[5]- +m[1])**2]
  })
  assert.equal(curves.length,2)
  assert(curves[0]>0&&curves[1]<0)
  close(curves[0]/curves[1],-.05/.07)
})

test('11 · mixed inlet, black window and effective cooling area use the correct reference',async()=>{
  const a=await pair('11-02'),b=await pair('11-03'),c=await pair('11-04')
  const airCapacity=.004*1000
  assert(a.other.includes((22+24/airCapacity+24/2)+' °C'))
  const quarter=tags(b.comparison,'path').map(p=>
    p.d.match(/^M([\d.]+) ([\d.]+)V([\d.]+)A([\d.]+) ([\d.]+) 0 0 1 ([\d.]+) ([\d.]+)Z$/)).find(Boolean)
  assert(quarter)
  const [x,y,top,rx,ry,right,end]=quarter.slice(1).map(Number)
  close(rx,ry)
  close(y-top,ry)
  close(right-x,rx)
  close(end,y)
  const exchange=5.67e-8*.040*(350**4-.25*450**4-.75*290**4)
  assert(b.other.includes(exchange.toFixed(2).replace('-','−')+' W'))
  const hA=25*(200+.8*500)/1e4,equilibrium=24+12/hA
  assert(c.solution.includes((equilibrium+(72-equilibrium)*Math.exp(-80*hA/60)).toFixed(2)+' °C'))
  for(const exposed of [1,2])assert(c.other.includes((60*.008/exposed/4).toFixed(3)))
})

test('12 · kerf, fixture observations, inward rounding and two true grid halvings',async()=>{
  const {comparison:cut}=await pair('12-03')
  const kerf=tags(cut,'rect')[1]
  const path=+kerf.x+(+kerf.width)/2
  const [mid,cutLine]=tags(cut,'path').flatMap(p=>{
    const m=p.d.match(/^M([\d.]+) [\d.]+V[\d.]+$/)
    return m?[+m[1]]:[]
  })
  close(cutLine,path)
  close((path-mid)/+kerf.width,.015/.20)

  const {example,comparison,solution}=await pair('12-04')
  const marks=tags(example,'circle'),bars=tags(example,'path').filter(p=>p.d.includes('m-'))
  assert.equal(marks.length,4)
  assert.equal(bars.length,4)
  const observed=[-.023,-.046,-.069,-.091]
  let lower=-Infinity,upper=Infinity
  for(const [i,gap] of observed.entries()){
    const dy=Number(bars[i].d.match(/v([\d.]+)/)?.[1])
    const mm=dy/(2*.005)
    if(i>0)close((+marks[i-1].cy- +marks[i].cy)/mm,gap-observed[i-1])
    // Larger measured clearance changes imply smaller tongue coefficients.
    const coefficient=(change:number)=>(40*23-1e6*change/(10*(i+1)))/39.74
    lower=Math.max(lower,coefficient(gap+.005))
    upper=Math.min(upper,coefficient(gap-.005))
  }
  const admissible=Math.ceil(lower*1e3)/1e3+'–'+Math.floor(upper*1e3)/1e3
  assert(solution.includes(admissible+' µm/(m·K)'))
  assert(lower>77.25&&lower<78&&upper>78)
  const grids=tags(comparison,'rect')
  assert.equal(grids.length,3)
  for(const grid of grids)close(+grid.width,+grids[0].width)
  const byPanel=tags(comparison,'path').flatMap(p=>{
    const m=p.d.match(/^M([\d.]+) [\d.]+v[\d.]+M0 [\d.]+h[\d.]+$/)
    return m?[+m[1]]:[]
  })
  // The central vertical line occurs three times. Alternate lines in each
  // refinement coincide with the previous grid. Newly inserted lines do not.
  const multiplicities=[...new Set(byPanel)].map(x=>byPanel.filter(v=>v===x).length)
  assert.deepEqual([3,2,1].map(n=>multiplicities.filter(m=>m===n).length),[3,4,8])
})
