import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,Check,Maximize2,Pause,Play,RotateCcw} from 'lucide-react'
import {Link,digits,readable,useRoute} from '../core/route'
import {useReduced,useSaved,vault} from '../core/vault'
import {see,useJourney} from '../core/shelf'
import {choose,diagnosis,lens,original,passes,shoot,type Setup,type Idea,type Prediction} from '../core/take'
import {drawCamera,type CameraOptions} from '../rigs/camera'
import {Canvas,Fold,Journal,Mark,Modal,Slider,Tag,saveRun} from '../ui/base'
import {ConfidenceSelect,Select,useTransport} from '../ui/controls'
import {Roof,Studio} from './Studio'
import {gaugeLink,stopPath} from '../rail/transfer'
import {MathPanel} from './MathReview'
import {CrossSection,Why} from './RailAnalysis'
import './rail.css'

const name='Why does the shot drift?'
const constraints='Keep the 100 N camera at the center mark. Use this same one-meter span and the same bar.'
const ideas: [Idea,string][]=[['turn','Rotate the rail'],['flip','Flip it end for end'],['move','Move the camera'],['own','Try my own idea']]
const answers:[Prediction,string][]=[['support','Near a support'],['middle','At the center']]
const details=['','Compare two positions before the shot.','Follow the roofline through the camera.','Keep the shot steady without adding steel.','Compare the two takes and explain the change.']
function shotClues(s:Setup){
  switch(s.stage){
    case 1:return [s.prediction?'What do the supports prevent the bar from doing at either end?':'Set the carriage anywhere on the rail. Pick your prediction or use “I don’t know yet” to see the shot.']
    case 2:return [
      'Start at the left support. As the camera rolls toward the middle, watch where the near roof crosses the guide.',
      'The lens stays level. If the lens moves down, a fixed point on the roof appears higher in the frame.',
      'Stop at 500 mm and compare the drop with 0.50 mm. Which change could keep the camera at this mark without adding steel?'
    ]
    case 3:return [
      'Look straight at the cut end. Which dimension points up toward the camera?',
      'What happens to the vertical depth when the broad face becomes the side?',
      'Choose Rotate the rail and run the shot at 500 mm. Compare the heights of the two sections.'
    ]
    case 4:
      if(s.last&&passes(s.last))return [
        'At the center mark, compare the two support forces before and after the turn. Does either one change?',
        'Read the section. How far is the top face from the neutral axis in each orientation?',
        'Every strip is now four times as far from the neutral axis. Its area stays the same. What happens when you square that distance?'
      ]
      return [
        s.last?diagnosis(s.last):'Check the position and the vertical depth of the bar.',
        'Keep the camera halfway between A and B. Can you make the rail taller without changing the amount of steel?',
        'Try another fix. Rotate the rail about its long axis and leave the carriage at 500 mm.'
      ]
  }
}
export function Rail(){
  const [s,set]=useSaved<Setup>("rail-v2",{...original,position:vault.get<number>("first-position")??original.position})
  const patch=(v:Partial<Setup>)=>set(p=>({...p,...v}))
  const {query}=useRoute()
  const [hint,showHint]=useState(false),[enlarge,zoom]=useState(false),[reset,confirm]=useState(false)
  const [saved,report]=useState('')
  const [motion,animate]=useState<{lift:number,rotation:number}>()
  const tr=useTransport(s.position,12,x=>patch({position:x}),'rail-v2')
  const reduced=useReduced()
  const frame=useRef(0)
  const top=useRef<HTMLDivElement>(null)
  const initial=s.stage===1,change=s.stage===3,after=s.stage===4
  const success=after&&s.last&&passes(s.last)
  const film=s.view==='film'
  const x=tr.t
  const showResult=s.stage===2||after
  const model=lens(s.edge,x)
  const compare=after&&s.comparison
  const currentTake={...s,position:x}
  const textLabel=initial?'A camera rolls between two supports. Set the position with the slider.':'The camera is '+readable(x*1000,1)+' mm from A. The '+(s.edge?'upright':'flat')+' rail deflects '+digits(model.sag,3)+' mm.'
  const options:CameraOptions={edge:s.edge,flip:s.flip,position:x,explode:s.exploded,probe:s.probe,magnification:initial?0:s.mag,
    loupe:initial,leaders:!initial&&s.exploded>0,section:s.section?x:undefined,ghost:!!compare,...motion}
  const session=query.get('from')==='film'
  const labQuery='/lab/06-03?from=rail'
  const savePlace=useRef({id:'06-03',route:'/lesson/06-03',name:'Night shoot'})
  useJourney({...savePlace.current,minutes:Math.max(3,13-s.stage*2),detail:success?'You held the shot. Explain why the rail moved less.':details[s.stage]})
  useEffect(()=>{see('06-03','entered');return()=>cancelAnimationFrame(frame.current)},[])
  const destination=useRef<'section'|'start'|null>(null)
  useLayoutEffect(()=>{
    // Move once, after the requested view exists. A queued scroll can
    // otherwise pull a control out from under the learner’s next click.
    if(!destination.current)return
    const section=destination.current==='section'&&top.current?.querySelector<HTMLElement>('#analysis > section')
    destination.current=null
    if(section){
      section.focus({preventScroll:true})
      section.scrollIntoView({block:'start',behavior:'instant'})
    }else{
      window.scrollTo(0,0)
      top.current?.focus({preventScroll:true})
    }
  })
  function transition(next:Partial<Setup>,target:'section'|'start'='start'){
    destination.current=target
    tr.pause()
    const moving=next.stage!==undefined&&next.stage!==s.stage
    if(moving)showHint(false)
    patch({position:x,...next,...(moving?{hint:0}:{})});report('')
  }
  const view=(value:Setup['view'])=>{
    if(value===s.view)return
    transition({view:value,exploded:0,section:false})
  }
  function observe(prediction=s.prediction||'unsure'){
    see('06-03','investigated')
    transition({prediction,stage:2,view:'film',section:false,exploded:0,position:.5})
  }
  const adjust=()=>transition({stage:3,view:'drawing',section:false,exploded:0})
  function modify(idea:Idea,manual?:Partial<Setup>){
    tr.pause();report('')
    const result={...choose(currentTake,idea),...manual}
    if(s.edge!==result.edge&&!reduced){
      cancelAnimationFrame(frame.current)
      const time=performance.now()
      const start=s.edge?1:0
      const move=(now:number)=>{
        const t=Math.min(1,(now-time)/1050)
        if(t>=1){animate(undefined);return}
        const lift=Math.max(0,Math.min(1,t*4,(1-t)*4))
        const turn=Math.min(1,Math.max(0,(t-.25)*2))
        const turnEased=.5-.5*Math.cos(turn*Math.PI)
        animate({lift,rotation:(start+(1-2*start)*turnEased)*Math.PI/2})
        frame.current=requestAnimationFrame(move)
      }
      animate({lift:.001,rotation:start*Math.PI/2});frame.current=requestAnimationFrame(move)
    }
    set(result)
  }
  function test(){
    const result=shoot(currentTake)
    transition(result)
    const t=result.last!
    const pass=passes(t)
    saveRun('06-03',(t.edge?'On edge':t.flip?'Ends reversed':'Flat')+' · '+digits(t.position*1000,0)+' mm from A',
      {edge:Number(t.edge),position:t.position,magnification:s.mag,flip:Number(t.flip)},
      {time:1,success:pass,failed:pass?'':diagnosis(t),route:'/lesson/06-03'})
  }
  function restart(){
    destination.current='start'
    tr.pause();set(original);confirm(false);showHint(false);report('')
  }
  const caption=s.stage===2?'First take':s.stage===3?'Adjust the rail':success?'Second take':'Check the shot'
  const leftTitle=initial?<>Where will the camera dip <em>the most?</em></>:change?<>How would you <em>steady it?</em></>:after?(success?<>The roof holds <em>its mark.</em></>:<>What else could <em>you change?</em></>):<>The biggest dip is <em>at the center.</em></>
  const resultText=after&&s.last?diagnosis(s.last):'The rail bends '+digits(lens(false,.5).sag)+' mm at the center. The shot allows just 0.50 mm.'
  const action=change?<button className="primary" disabled={!!motion} onClick={test}>Run the shot <ArrowRight/></button>:success?
    <button className="primary" onClick={()=>transition({section:true,view:'drawing',exploded:0},'section')}>Read the section <ArrowRight/></button>:
    <button className="primary" onClick={adjust}>{after?'Try another fix':'Adjust the rail'} <ArrowRight/></button>
  const steps=shotClues(s)
  const level=Math.max(1,Math.min(steps.length,s.hint||1))
  const guidance=steps[level-1]
  const handleHint=()=>{
    if(!hint&&s.hint!==level)patch({hint:level})
    showHint(!hint)
  }
  const dial=<Slider compact hideValue label="Camera position" min={0} max={1} value={x} step={.01} disabled={!!motion} format={v=>digits(v*1000,0)+' mm from A'} set={v=>tr.seek(v)}/>
  const timeLabel=tr.playing?'0:'+String(Math.floor(tr.t*12)).padStart(2,'0'):'0:12'
  const drawing=<Canvas label={textLabel} draw={(c,w,h)=>drawCamera(c,w,h,options)}/>
  return <article className="night-shoot" ref={top} tabIndex={-1} aria-label={name}>
    <div className="folio">
      <Link href={session?'/watch/06-03':'/today'} className="back-link" aria-label={'06.03 / Night shoot · '+(session?'Back to film':'Back to Today')}><ArrowLeft size={22}/> <span>06.03 <span className="folio-divider">/</span> Night shoot</span></Link>
      <nav aria-label="Lesson view"><button aria-pressed={!film} onClick={()=>view('drawing')}>Drawing</button><button disabled={!!motion} aria-pressed={film} onClick={()=>view('film')}>Film</button></nav>
    </div>
    {film?<div className="take-screen">
      <Studio s={s} playback={tr} compare={!!compare}/>
      <div className="result-bar">
        <div className="stack-tight"><h1>{initial?<>Watch the <em>roofline.</em></>:change?<>Check the <em>new setup.</em></>:leftTitle}</h1>
          <p>{initial?'A nearby roof is level with the guide before the camera arrives. Which way does it move?':change?constraints:resultText}</p>
        </div>
        {initial?<button className="primary" onClick={()=>view('drawing')}>Make a prediction <ArrowRight/></button>:action}
      </div>
    </div>:<div className={'experiment-grid'+(!initial?' deeper':'')}>
      <div className="experiment-head"><Tag>{initial?'Prediction':caption}</Tag><h1>{leftTitle}</h1></div>
      <div className="apparatus">
        <button className="plate surface" onClick={()=>zoom(true)} aria-label="Enlarge camera and rail drawing" aria-describedby="description-rail">{drawing}<span className="enlarge"><Maximize2 size={18}/></span></button>
        <span className="sr" id="description-rail">{textLabel}</span><div className="camera-travel">{dial}</div>
      </div>
      <div className="experiment-question">
        {initial?<><button className="roof-inset" aria-label={(tr.playing?'Pause the shot':'Play the 12-second shot')+' · '+timeLabel} onClick={()=>tr.playing?tr.pause():tr.play(true)}>
          <Roof x={x}/><span className="inset-caption" aria-hidden="true">{tr.playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}<span>{timeLabel}</span></span>
        </button>
        <fieldset className="prediction-options"><legend className="sr">Where is the largest drop?</legend>
          {answers.map(([id,text])=><label key={id}><input type="radio" name="predict" checked={s.prediction===id} onChange={()=>patch({prediction:id})}/><span>{text}</span></label>)}
        </fieldset>
        <button className="primary test-prediction" onClick={()=>observe()}>Test prediction <ArrowRight size={25}/></button>
        </>:change?<div className="stack">
          <p>{constraints}</p>
          <fieldset className="choices" disabled={!!motion}><legend className="sr">What should change?</legend>
            {ideas.map(([id,label])=><label key={id}><input type="radio" name="idea" value={id} checked={s.idea===id} onChange={()=>modify(id)}/>{label}</label>)}
          </fieldset>
          {s.idea==='own'&&<div className="stack-tight">
            <Select label="Rail orientation" options={[[0,'Flat'],[1,'On edge']]} value={Number(s.edge)} set={v=>modify('own',{edge:!!v})}/>
            <label className="choice"><input type="checkbox" checked={s.flip} onChange={e=>modify('own',{flip:e.target.checked})}/>Swap ends</label>
          </div>}
          {s.idea==='move'&&<button className="link" onClick={()=>tr.seek(.5)}>Return to the center mark</button>}
          <p className="mini" role="status">{motion?'Carriage lifted. Rotating the unloaded rail…':(s.edge?'10 × 40 mm':'40 × 10 mm')+' · '+(s.flip?'B to A':'A to B')+' · x = '+digits(x*1000,0)+' mm'}</p>
          {action}
        </div>:<div className="stack">
          <p className="lead">{resultText}</p><p className="mono">{digits(model.sag)} mm at {digits(x*1000,0)} mm</p>{action}
        </div>}
      </div>
    </div>}
    <div className="page-end">
      <span>Step {s.stage} of 4</span>
      <div className="step-track"><i style={{width:s.stage*25+'%'}}/></div>
      <button className="link" onClick={handleHint} aria-expanded={hint}>Hint</button>
    </div>
    <div className="rail-foot flow">
      {hint&&<div role="status" className="inkline stack-tight"><p>{guidance}</p>{level<steps.length&&<button className="link" onClick={()=>patch({hint:level+1})}>Next clue</button>}</div>}
      {initial&&<div className="row between"><button className="link" onClick={()=>observe('unsure')}>I don’t know yet</button><ConfidenceSelect value={s.confidence} set={v=>patch({confidence:v})}/></div>}
      {showResult&&<section className="stack">
        <div className="between">
          <p className="mono">{digits(x*1000,0)} mm from A · {digits(model.sag,3)} mm sag</p>
          <div className="row"><button className="subtle" onClick={()=>tr.play(true)}><RotateCcw size={17}/> Replay travel</button>
          <Select label="Deflection scale" options={[[1,'True scale'],[10,'Sag ×10']]} value={s.mag} set={mag=>patch({mag})}/></div>
        </div>
        {s.stage===2&&<p className="inkline">{s.prediction==='support'?'You chose a support. At the support itself, the load has no lever arm about that foot. Walk the camera toward the middle and compare the readings.':s.prediction==='middle'?'You picked the middle. Scrub to either side of the center mark. At equal distances from the two ends the camera drops by the same amount.':'Scrub from one support to the other and look for the largest change. At either end, the camera rests directly over a support.'}</p>}
        {after&&s.last&&<><h2>{digits(lens(s.last.edge,s.last.position).sag)} mm <em>at the mark you tested.</em></h2>
          <p>{s.last.edge?'The camera cleared the bar while it turned. The leveling head then lowered 15 mm to restore the original unloaded lens height.':'The carriage used the same 100 N load. The rail still has 10 mm of vertical depth.'}</p>
          <label className="choice"><input type="checkbox" checked={s.comparison} onChange={e=>patch({comparison:e.target.checked})}/>Overlay the original alignment</label>
          <div className="take-pair">{[false,s.edge].map((edge,i)=><figure key={i}><div><Roof x={x} edge={edge}/></div><figcaption>{i===0?'First take':'Your take'} · {digits(lens(edge,x).sag,3)} mm</figcaption></figure>)}</div>
          <p>The near roof rises as the level camera drops. The model roof is 300 mm away and the field is 100 mm wide. At 30 m, the distant skyline shifts only one hundredth as far. Use the two stills to compare the same point without motion.</p>
          {!film&&dial}
        </>}
        <Fold title="Compare sag across the shot">
          <table><thead><tr><th>Position, mm</th><th>First, mm</th><th>Current, mm</th></tr></thead>
            <tbody>{[0,.125,.25,.375,.5,.625,.75,.875,1].map(a=><tr key={a}><td>{a*1000}</td><td>{digits(lens(false,a).sag,4)}</td><td>{digits(lens(s.edge,a).sag,4)}</td></tr>)}</tbody>
          </table>
        </Fold>
      </section>}
      {!initial&&!film&&<div className="split head-rule">
        <div className="stack-tight"><h2 className="subhead">Follow the load</h2><p>The camera bolts to a leveling head above the carriage. The wheels bear on the steel rail. In this calculation the two contacts act as one force under the camera.</p>
          {s.exploded>0&&<p className="mono">1 Camera · 2 Carriage · 3 Rail</p>}
          <Slider label="Separate the assembly" min={0} max={1} step={.01} value={s.exploded} format={v=>v===0?'Assembled':v===1?'Exploded':digits(v*100,0)+'%'} set={exploded=>patch({exploded,section:false})}/>
        </div><div className="stack-tight">
          <h2 className="subhead">Read the bar</h2><p>Cut the rail beneath the camera to trace the stress from one face to the other.</p>
          <button className="secondary" aria-pressed={s.section} onClick={()=>patch({section:!s.section,exploded:0})}>{s.section?'Hide section':'Show section'}</button>
        </div>
      </div>}
      <div id="analysis">{s.section&&!film&&<CrossSection s={currentTake} patch={patch}/>}</div>
      {success&&<Why s={s} patch={patch}/>}
      <section className="stack head-rule">
        <div className="between"><h2>{name}</h2><div className="row"><Mark id="06-03" title={name}/><Journal id="06-03" title={name}/></div></div>
        <p className="lead">A camera rides along a steel rail over a miniature city. At the center, the camera must stay within 0.50 mm of its unloaded height. The bar is the only one on set.</p>
        <Fold title="What does this model leave out?"><p>A pin and a roller support a uniform rail 1.000 m apart. A downward load of 100 N moves slowly between them. The steel has an elastic modulus of 200 GPa. We calculate a sequence of static positions. We neglect self-weight, torsion, shear deformation, friction and inertia. Two unloaded extensions keep the wheels on the track. A real carriage spreads its load, and driving it hard could start an oscillation.</p></Fold>
        <MathPanel id="06-03" onOpen={()=>{if(tr.playing)tr.pause()}}/>
        <div className="actions">
          <Link href="/lesson/06-03/text">Read the worked lesson</Link>
          {!session&&<Link href="/watch/06-03" onClick={()=>tr.pause()}>Watch the film · 2:12</Link>}
          <Link href={labQuery} onClick={()=>{tr.pause();vault.put('take:06-03',{values:{edge:+s.edge,flip:+s.flip,position:x,magnification:s.mag},
            t:1,view:'machine',baseline:null,baselineTitle:'',explode:s.exploded,azimuth:24})}}>Open full workshop</Link>
          <Link href="/quiz/06-03">Take the quiz</Link>
          <Link href={gaugeLink(s.edge,x,'lesson')} onClick={()=>tr.pause()}>Compare the camera with a scanner</Link>
          <Link href={stopPath} onClick={()=>tr.pause()}>Try a third support</Link>
          {session&&<Link href="/watch/06-03">Return to the film</Link>}
        </div>
        {!initial&&<div className="between">
          <button className="subtle" onClick={()=>confirm(true)}><RotateCcw size={17}/>Start another take</button>
          <button className="subtle" onClick={()=>{const id=saveRun('06-03','Night shoot · '+digits(x*1000,0)+' mm',{position:x,edge:+s.edge,magnification:s.mag,flip:+s.flip},{route:'/lesson/06-03'});report(id?'Saved to Workshop':'')}}>{saved?<><Check size={18}/>{saved}</>:'Save this setup'}</button>
        </div>}
      </section>
    </div>
    {reset&&<Modal title="Start another take?" close={()=>confirm(false)}><div className="stack"><p>You’ll return to the prediction. Your saved runs, evidence and notes will stay in the workshop.</p><div className="actions"><button className="primary" onClick={restart}>Start again</button><button className="link" onClick={()=>confirm(false)}>Keep this take</button></div></div></Modal>}
    {enlarge&&<Modal title="Camera and carriage" wide close={()=>zoom(false)}><div className="large-camera surface">{drawing}</div>{dial}<p>{textLabel}</p>{!initial&&<Slider label="Assembly" min={0} max={1} step={.01} value={s.exploded} set={exploded=>patch({exploded,section:false})}/>}</Modal>}
  </article>
}
