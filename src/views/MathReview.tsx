import {useState} from 'react'
import {Search} from 'lucide-react'
import {Link,useRoute} from '../core/route'
import {chapters,chapterFor,skillFor} from '../course/catalog'
import {hits} from '../course/handbook'
import {mathTitles} from '../refresh/catalog'
import {Back,Fold,Loader,Tag} from '../ui/base'
import {useAsync} from '../ui/controls'
import './learn.css'

// Search terms stay in the index. Import the calculation and the chapter
// only after a learner asks to use a refresher.
const related:Record<string,string>={
  '01-01':'ruler marks spacing pitch',
  '01-02':'Pythagorean theorem right triangle hypotenuse legs',
  '01-03':'translation negative coordinates zero offset',
  '01-04':'quadratic powers positive root',
  '02-01':'linear interpolation straight line',
  '02-02':'finite difference centered slope gradient time window',
  '02-03':'zero crossing change direction sign reversal',
  '02-04':'inequality overlap feasible interval constraints',
  '03-01':'unit vector direction cosine similar triangles projection',
  '03-02':'calibration solve linear equations rearrange offset',
  '03-03':'quadratic scaling percentage kinetic energy',
  '03-04':'weighted average plateaus time intervals',
  '04-01':'trigonometry lever arm perpendicular angle degrees',
  '04-02':'simultaneous linear equations elimination',
  '04-03':'trigonometry arctan atan rise run angle degrees',
  '04-04':'compare fractions limit percentages',
  '05-01':'conversion units squared area cm2 mm2',
  '05-02':'conversion strain percentage millionths decimals',
  '05-03':'max zero positive part gap piecewise functions',
  '05-04':'power laws exponents diameter fourth roots',
  '06-01':'left right limit discontinuity step sign',
  '06-02':'centroid first moment negative area cutout weighted average',
  '06-03':'unit conversion fourth powers exponents cm4 mm4 second moment night shoot',
  '06-04':'inverse square law proportions square roots',
  '07-01':'unit conversion rpm angular velocity turns pulley',
  '07-02':'unit conversion inertia rotor pulley gram squared kg mm2',
  '07-03':'period frequency hertz milliseconds',
  '07-04':'periodic functions modulo remainder angles degrees cycles',
  '08-01':'compound percentages efficiency fractions',
  '08-02':'reciprocal uncertainty interval division',
  '08-03':'percentage complement fractions load sharing',
  '08-04':'amplitude stress extrema mean peak to peak',
  '09-01':'temperature conversion celsius absolute zero',
  '09-02':'natural logarithms ln expansion compression',
  '09-03':'signs signed sums energy balance',
  '09-04':'inverse temperature difference reservoirs entropy',
  '10-01':'offset atmospheric pressure conversion',
  '10-02':'rates unit conversion liters minutes',
  '10-03':'factoring squares algebra speed',
  '10-04':'bisection root finding zero pump crossing',
  '11-01':'reciprocals resistance thermal circuits',
  '11-02':'effective area efficiency fin percentage',
  '11-03':'exponents radiation fourth powers absolute temperature',
  '11-04':'exponential decay time constant ln logarithms',
  '12-01':'center midpoint upper lower bounds limits',
  '12-02':'interval arithmetic worst case clearance endpoints',
  '12-03':'ceiling rounding whole numbers integer minimum',
  '12-04':'least squares regression slope errors residuals fixed intercept',
}
export function mathMatch(id:string,query:string){
  return hits([mathTitles[id],related[id]].join(' '),query)
}

function QuickCheck({id}:{id:string}){
  const {value,error,retry}=useAsync(id,()=>import('../refresh'))
  if(error)return <div className="stack-tight">
    <p role="status">The quick check could not load. Your other work stays available.</p>
    <button type="button" className="link" onClick={retry}>Retry quick check</button>
  </div>
  if(!value)return <Loader label="Opening the quick check…"/>
  return <value.MathRefresh id={id}/>
}

/** Mount inside the same page so an estimate never replaces a machine setup. */
export function MathPanel({id,onOpen}:{id:string,onOpen?:()=>void}){
  const [active,show]=useState('')
  if(!Object.hasOwn(mathTitles,id))return null
  return <Fold key={id} title={<span>Math refresher · {mathTitles[id]}</span>}
    whenOpened={()=>{onOpen?.();show(id)}}>
    {active===id&&<div className="stack">
      <QuickCheck id={id}/>
      <div className="actions">
        <Link href={'/math/'+id}>Open this refresher separately</Link>
        <Link href="/math">All math refreshers</Link>
      </div>
    </div>}
  </Fold>
}

function Topics(){
  const {query}=useRoute()
  const [q,search]=useState(query.get('q')??'')
  const [chapter,choose]=useState('')
  const matches=chapters.filter(c=>!chapter||chapter===c.id).map(c=>({
    ...c,lessons:c.lessons.filter(s=>hits(
      [s.id,s.title,c.machine,c.name,mathTitles[s.id],related[s.id]].join(' '),q))
  })).filter(c=>c.lessons.length)
  const total=matches.reduce((n,c)=>n+c.lessons.length,0)
  return <div className="page flow learn">
    <Back href="/learn">Course guide</Back>
    <header className="stack-tight">
      <Tag>Handbook / 48 topics</Tag><h1>Math refreshers</h1>
      <p className="lead">Find the step you need. Follow one calculation, then try another with a different set of readings.</p>
    </header>
    <div className="spread">
      <aside className="stack controls-info" aria-label="Filter math topics">
        <label className="line-search"><Search size={21} aria-hidden/>
          <input type="search" aria-label="Search math refreshers" value={q} onChange={e=>search(e.target.value)}
            placeholder="Slope, pulley or 06.03"/>
        </label>
        <label className="field">Chapter
          <select value={chapter} onChange={e=>choose(e.target.value)}>
            <option value="">All chapters</option>
            {chapters.map(c=><option key={c.id} value={c.id}>{c.id} · {c.name}</option>)}
          </select>
        </label>
        <p role="status">{total===0?'No topics match.':total===1?'1 topic':total+' topics'}</p>
        {(q||chapter)&&<button type="button" className="link" onClick={()=>{search('');choose('')}}>Clear filters</button>}
        <p className="caption">Each check is optional. Your entries follow you back to the lesson and its calculator. They leave your review dates unchanged.</p>
        <Link href="/reference">Equations & calculators</Link>
      </aside>
      <div className="flow">
        {matches.map(c=><section className="stack-tight" key={c.id}>
          <Tag>{c.id} / {c.machine}</Tag><h2>{c.name}</h2>
          <div>{c.lessons.map(s=><div className="ruled-row" key={s.id}>
            <div className="stack-tight">
              <Link className="course-link" href={'/math/'+s.id}>
                <small className="mono">{s.id.replace('-','.')}</small><span>{mathTitles[s.id]}</span>
              </Link>
              <small>Lesson · <Link href={'/lesson/'+s.id}>{s.title}</Link></small>
            </div>
          </div>)}</div>
        </section>)}
      </div>
    </div>
  </div>
}

export function MathReview({id}:{id:string}){
  const s=skillFor(id)
  if(!s)return <Topics/>
  return <div className="page flow narrow guide">
    <Back href="/math">All math refreshers</Back>
    <header className="stack-tight">
      <Tag>{id.replace('-','.')} / {chapterFor(id).machine}</Tag>
      <h1>{s.title}</h1>
      <div className="actions">
        <Link href={'/lesson/'+id}>{id==='06-03'?'Open Night shoot':'Open the lesson'}</Link>
        <Link href={'/reference/'+id}>Equation & calculator</Link>
      </div>
    </header>
    <section className="stack head-rule">
      <h2 className="subhead">Quick check</h2>
      <QuickCheck id={id}/>
    </section>
  </div>
}
