import {useId} from 'react'
import type {Answer,Item} from '../bank'
import {readQuantity} from '../bank/readings'

type Force={index:number,label:string,dx:number,dy:number}
type Sample={x:number,y:number}

const ink='currentColor',paper='var(--paper)',load='var(--oxide)',rule='var(--rule)'

/** Small silhouettes identify the isolated body. Don't draw the environment
 * or infer which contacts, if any, the learner intended to include. */
function Body({name}:{name:string}){
  const hatch=useId(),shade='url(#'+hatch+')'
  return <g stroke={ink} strokeWidth={1.5} strokeLinejoin="round" fill={paper}>
    <defs>
      <pattern id={hatch} width={6} height={6} patternUnits="userSpaceOnUse">
        <path d="M-1 1L1 -1 M0 6L6 0 M5 7L7 5" strokeWidth={.9} stroke={ink} opacity={.4}/>
      </pattern>
    </defs>
    {name==='beam'?<>
      <path d="M-133 -12H133V12H-133Z" fill={shade}/>
      <path d="M-133 -7H133V7H-133Z"/>
      <path d="M-137 0H137" strokeWidth={1} strokeDasharray="13 3 2 3" opacity={.6}/>
    </>:name==='sled'?<>
      <path d="M-56 17Q-53 31 -34 31H34Q53 31 56 17L51 15Q47 25 34 25H-34Q-47 25 -51 15Z" fill={shade}/>
      <path d="M-34 25L-27 13H-18L-24 25ZM34 25L27 13H18L24 25Z"/>
      <path d="M-46 9H46V15H-46Z" fill={shade}/>
      <path d="M-38 9L-30 -22H30L38 9Z"/>
      <path d="M-28 -22H-19L-24 9H-34ZM28 -22H19L24 9H34Z" fill={shade}/>
      <path d="M-30 -17H30M-35 3H35" strokeWidth={1}/>
    </>:name==='puck'?<>
      <path d="M-45 -10A45 12 0 0 0 45 -10V12A45 12 0 0 1 -45 12Z" fill={shade}/>
      <path d="M-45 -10A45 12 0 1 1 45 -10A45 12 0 1 1 -45 -10Z"/>
      <ellipse rx={34} ry={8} cy={-10} fill={shade}/>
      <ellipse rx={12} ry={4} cy={-10}/>
      <path d="M-45 -4A45 12 0 0 0 45 -4M-45 8A45 12 0 0 0 45 8" strokeWidth={1} fill="none"/>
    </>:name==='parcel'?<>
      <path d="M-40 -31H40V31H-40Z"/>
      <path d="M-40 -31H40V-24H-40ZM-40 25H40V31H-40Z" fill={shade}/>
      <path d="M-20 -31H-12V31H-20ZM12 -31H20V31H12Z" fill={shade}/>
      <path d="M-37 -20H-24M-37 -16H-29M25 17H36M25 20H32" strokeWidth={1}/>
    </>:<>
      <path d="M-46 -23L-41 -28H41L46 -23V28H-46Z" fill={shade}/>
      <path d="M-41 -23H41V20H-41Z"/>
      <path d="M-38 -20H38M-38 16H38" strokeWidth={.8}/>
      {[-34,34].map(x=><g key={x}>{[-13,9].map(y=><circle key={y} cx={x} cy={y} r={3} fill={shade}/>)}</g>)}
    </>}
  </g>
}

/** Positive y points up in the question and down on the page. All arrows
 * encode direction only. A beam also needs the point of application. */
function ForcePlate({body,selected}:{body:string,selected:Force[]}){
  const beam=body==='beam'
  return <figure className="answer-plate" aria-label="Your force diagram">
    <figcaption className="between">
      <strong>Forces on the {body}</strong>
      <small role="status">{selected.length} {selected.length===1?'arrow':'arrows'}</small>
    </figcaption>
    <svg viewBox={beam?'-200 -100 400 200':'-170 -146 340 292'} aria-hidden="true" focusable="false">
      <Body name={body}/>
      {selected.map(({index,label,dx,dy})=>{
        const length=Math.hypot(dx,dy)
        if(!length||!Number.isFinite(length))return null
        const ux=dx/length,uy=-dy/length
        const station=!beam?0:label.startsWith('Pin ')?-124:/^(Roller |Force exerted on floor)/.test(label)?124:0
        // Keep parallel choices distinct, including distractors. Never
        // rotate an arrow to clear its neighbour.
        const same=beam?[]:selected.filter(f=>f.dx===dx&&f.dy===dy)
        const offset=same.length>1?(same.findIndex(f=>f.index===index)-(same.length-1)/2)*30:0
        const x=station-uy*offset,y=ux*offset
        const radius=!beam?120:dy?78:48
        const tip=radius-17,tx=x+radius*ux,ty=y+radius*uy
        return <g key={index} data-force={index}>
          <g transform={'translate('+x+' '+y+') rotate('+(Math.atan2(uy,ux)*180/Math.PI)+')'}>
            <path d={'M0 0H'+tip} stroke={paper} strokeWidth={7}/>
            <path d={'M0 0H'+(tip-8)} stroke={load} strokeWidth={3}/>
            <path d={'M'+tip+' 0l-13 -5 2 5 -2 5Z'} fill={load}/>
            <circle r={3} fill={ink}/>
          </g>
          <circle cx={tx} cy={ty} r={13} fill={paper} stroke={ink} strokeWidth={1.5}/>
          <text x={tx} y={ty+5.7} textAnchor="middle" fontSize={17} fill={ink}>{index}</text>
        </g>
      })}
    </svg>
    <small>Arrows show direction only.{selected.some((a,i)=>!beam&&selected.slice(i+1).some(b=>a.dx===b.dx&&a.dy===b.dy))?' Parallel arrows are offset so you can see both.':''}</small>
    <ol className="force-key">{selected.map(f=><li value={f.index} key={f.index}>{f.label}</li>)}</ol>
  </figure>
}

function mark(value:number){
  const simple=String(value).length<=7?String(value):String(Number(value.toPrecision(4)))
  return (simple.length>7?value.toExponential(1).replace('.0e','e').replace('e+','e'):simple).replaceAll('-','−')
}

function SamplePlate({xs,points,label,unit,xLabel}:{xs:number[],points:(Sample|null)[],label:string,unit:string,xLabel:string}){
  const entered=points.filter((p):p is Sample=>!!p)
  if(!entered.length)return null
  const xmin=Math.min(...xs),xmax=Math.max(...xs)
  // Normalize by entries alone. Avoid subtracting two extremely large
  // opposite values while a learner is still editing the exponent.
  const low=Math.min(0,...entered.map(p=>p.y)),high=Math.max(0,...entered.map(p=>p.y))
  const size=Math.max(-low,high)||1,span=high/size-low/size
  const y=(v:number)=>span?20+156*(high/size-v/size)/span:98
  // Label actual samples when space permits. Reserve the zero line and
  // range endpoints first, then skip near-duplicates on a phone.
  const levels=[0]
  for(const v of [low,high,...entered.map(p=>p.y)]){
    if(levels.every(t=>Math.abs(y(t)-y(v))>=23))levels.push(v)
  }
  // Include extra tracking for readers who increase letter spacing.
  const left=Math.max(38,...levels.map(v=>13+mark(v).length*12))
  const x=(v:number)=>left+(358-left)*(v-xmin)/(xmax-xmin||1)
  // These exercise types specify straight segments. A pressure record
  // supplies readings at individual volumes, not a linear gas law.
  const joined=['Position','Stage position','Moment','Bolt tension'].includes(label)
  return <figure className="answer-plate" aria-label="Your plotted samples">
    <figcaption className="between">
      <strong>{label}{unit?' ('+unit+')':''}</strong>
      <small role="status">{entered.length} of {xs.length} plotted</small>
    </figcaption>
    <svg viewBox="0 0 384 240" aria-hidden="true" focusable="false">
      {xs.map((v,i)=><g key={i}>
        <path d={'M'+x(v)+' 12V182'} stroke={rule} strokeDasharray="3 4" fill="none"/>
        <text x={x(v)} y={201} fontSize={16} textAnchor="middle" fill={ink}>{mark(v)}</text>
      </g>)}
      <text x={(left+358)/2} y={228} fontSize={17} textAnchor="middle" fill={ink}>{xLabel}</text>
      {levels.map(v=><g key={v}>
        <path d={'M'+(left-5)+' '+y(v)+'H368'} stroke={v===0?ink:rule} strokeWidth={v===0?1.5:1} fill="none"/>
        <text x={left-10} y={y(v)+5.5} fontSize={16} textAnchor="end" fill={ink}>{mark(v)}</text>
      </g>)}
      <path d={'M'+left+' 12V182'} stroke={ink} strokeWidth={1.5} fill="none"/>
      {joined&&points.map((p,i)=>{
        const prev=points[i-1]
        return p&&prev?<line key={i} x1={x(prev.x)} y1={y(prev.y)} x2={x(p.x)} y2={y(p.y)} stroke={load} strokeWidth={3}/>:null
      })}
      {points.map((p,i)=>p&&<circle key={i} data-sample={i} cx={x(p.x)} cy={y(p.y)} r={5.5} fill={paper} stroke={load} strokeWidth={3}/>)}
    </svg>
    <small>{joined?'Lines join adjacent entries only.':'Each point represents one reading.'} The scale follows your entries.</small>
    <ol className="sr">{entered.map(({x,y},i)=><li key={i}>{xLabel} = {x}, {label} = {y} {unit}</li>)}</ol>
  </figure>
}

/** Available on sealed papers too. Use only the selected options, typed
 * values and public field metadata. Never infer a missing force or sample. */
export function AnswerFigure({item,value}:{item:Item,value:Answer}){
  if(!Array.isArray(value)||!value.length)return null
  if(item.kind==='fbd'){
    const selected=item.choices.flatMap((force,i)=>value.includes(force.id)?[{...force,index:i+1}]:[])
    return selected.length?<ForcePlate body={item.body} selected={selected}/>:null
  }
  if(item.kind==='sketch'){
    const points=item.xs.map((x,i)=>{
      const raw=value[i]
      if(typeof raw!=='string'||!raw.trim())return null
      const parsed=readQuantity(item,i,raw,item.field.unit)
      return 'value' in parsed&&Number.isFinite(parsed.value)?{x,y:parsed.value}:null
    })
    return <SamplePlate xs={item.xs} points={points} label={item.field.label} unit={item.field.unit} xLabel={item.xLabel}/>
  }
  return null
}
