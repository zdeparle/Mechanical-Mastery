import {useState,Fragment} from 'react'
import {Diagram,drawing,motion,gray,ink,inside,label,path,rect,red,span,arrow,circle,wash} from '../../figures/Ink'
import {description,schedule,phaseResult,strategies,type Strategy} from './exposure'

export function phasePlate(mode:Strategy){
  const {rows}=schedule(mode)
  const f=rows[0]
  const x=(u:number)=>30+(u-20)*7.5
  const X=x(f.trigger),M=x(f.center)
  const title='The first exposure at count '+f.tick
  const result=phaseResult(mode)
  return drawing(title,result.detail+' '+result.rows,300,<>
    {label(16,20,'Encoder ticks',ink,'start')}
    {label(404,20,'X in µm',gray,'end')}
    {path('M30 39 H390')}
    {Array.from({length:13},(_,i)=>20+i*4).map((v,i)=><Fragment key={v}>
      {path('M'+x(v)+' 39 v'+(i%2?8:13),v===f.trigger?3:1.4,v===f.trigger?motion:ink)}
      {i%2===0&&label(x(v),70,String(v),ink,'middle',15)}
    </Fragment>)}
    {path('M'+X+' 39 V109',1.4,motion,'none','4 4')}
    {circle(X,39,3,motion,motion)}
    {arrow(X,108,x(f.open)-1,108,motion)}
    {rect(x(f.open),94,x(f.close)-x(f.open),28,wash,inside)}
    {path('M'+M+' 87 V130',3,inside)}
    {path('M'+x(f.nominal)+' 76 V143',1.5,red,'none','5 4')}
    {span(x(f.open),x(f.close),157,122,'20 µm')}
    {label(17,92,'Trigger',motion,'start',14)}
    {label(17,188,'Center',inside,'start',15)}
    {label(87,188,f.center+' µm',inside,'start',15)}
    {label(404,188,'Target 50 µm',red,'end',15)}
    {path('M16 201H404',1,gray)}
    {label(17,223,'First three rows',ink,'start',15)}
    {label(404,223,'X in µm',gray,'end',14)}
    {path('M23 255 H397',1,gray)}
    {rows.map((row,i)=>{
      const a=47+(row.center-50)*1.6
      return <Fragment key={row.index}>
        {circle(a,255,4,inside,inside)}
        {label(a,283,String(row.center),ink,'middle',16)}
        {i>0&&label((a+47+(rows[i-1].center-50)*1.6)/2,249,String(row.center-rows[i-1].center)+' µm',gray,'middle',14)}
      </Fragment>
    })}
  </>)
}
function Trace({mode}:{mode:Strategy}){
  const answer=phaseResult(mode)
  return <div className="stack">
    <Diagram item={phasePlate(mode)} folio="Timing study"/>
    <p>{answer.detail}</p>
    <p>{answer.rows}</p>
    <p>{answer.last}</p>
  </div>
}
export function PhaseStudy({live=false}:{live?:boolean}){
  const [mode,set]=useState<Strategy>()
  return <section id="first-trigger" className="stack head-rule">
    <p className="mini">Follow-up experiment · Encoder timing</p>
    <h3>Where does the first exposure land?</h3>
    <p>Consider a proposed revision to B1. Space the triggers 25 counts apart on the 4 µm scale. Keep the original zero at the field edge. The first cell center is 50 µm from that edge.</p>
    <p>The head travels 50 µm each millisecond. It runs at constant speed through a 0.20 ms opening delay and a 0.40 ms exposure. The camera accepts up to 530 Hz. Assume exact timing and no interpolation.</p>
    <p>Predict the signed error at the first center. Then try alternating the lower and upper edges, starting with the lower one. What happens to the gaps between exposures?</p>
    {live?<div className="stack">
      <div className="actions" role="group" aria-label="Trigger strategy">
        {strategies.map(s=><button type="button" key={s} aria-pressed={s===mode} className={s===mode?'primary':'secondary'} onClick={()=>set(s)}>{description[s]}</button>)}
      </div>
      <div role="status">{mode?phaseResult(mode).detail:'Choose a strategy to see the trace.'}</div>
      {mode&&<>
        <Diagram item={phasePlate(mode)} folio="Timing study"/>
        <p>{phaseResult(mode).rows}</p><p>{phaseResult(mode).last}</p>
      </>}
    </div>:strategies.map(s=><details key={s}><summary>{description[s]}</summary><Trace mode={s}/></details>)}
    <details className="book-answer">
      <summary>Check the timing and the claim</summary>
      <p>The center of the exposure comes 0.20 + 0.40/2 = 0.40 ms after the trigger. The head travels 20 µm in that time. The ideal trigger at 50 − 20 = 30 µm falls halfway between counts 7 and 8.</p>
      <p>Keeping one phase preserves pitch. The remaining shift belongs in the registration budget. A deliberately shifted encoder zero could put an edge at 30 µm. Record that change and repeat the calibration.</p>
      <p>Verify exposure centers against independent marks. Check the stored row map and both field edges too. A predicted shift alone cannot establish full coverage or registration.</p>
      <a href="/courses/capstone1/09#assignment">Return to the original motion schedule</a>
    </details>
    <small>This timing study is ungraded. Put your decision and its assumptions in the assignment notes.</small>
  </section>
}
export default PhaseStudy
