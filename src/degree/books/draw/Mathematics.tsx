import {Axis,trace,series,PI,paper,line,spot,glint} from './marks'

function Plot({ticks=20}:{ticks?:number}){
  return <>
    <Axis x={35} y={216} length={335}/>
    <Axis x={54} y={230} length={207} angle={-90}/>
    {series(Math.floor(300/ticks),i=><path d={`M${54+ticks*(i+1)} 213v6`} strokeWidth=".85"/>)}
    {series(8,i=><path d={`M51 ${196-20*i}h6`} strokeWidth=".85"/>)}
  </>
}

// A positive, decreasing force. Each right-end rectangle lies inside the area.
export function Accumulation(){
  const f=(x:number)=>176*Math.exp(-x/147)+9
  return <>
    <g opacity=".26" strokeWidth=".66">{series(9,i=><path d={`M54 ${36+i*20}H354`}/>)}</g>
    {series(12,i=>{
      const h=f(24*(i+1))
      return <rect x={54+24*i} y={216-h} width={24} height={h} stroke={glint} fill={glint} fillOpacity={.38-i*.022} strokeWidth=".9"/>
    })}
    <Plot ticks={24}/>
    <path d={trace(80,u=>[54+310*u,216-f(310*u)])} stroke={line} strokeWidth="3.4"/>
    {series(12,i=><circle cx={54+24*(i+1)} cy={216-f(24*(i+1))} r="2.65" fill={spot} stroke={paper} strokeWidth=".75"/>)}
    <path d="M126 226v6h24v-6" stroke={spot} strokeWidth=".9"/>
    <text x="138" y="248" fill={spot} stroke="none" textAnchor="middle" fontFamily="var(--serif)" fontSize="13" fontStyle="italic">Δx</text>
  </>
}

// A saddle in an oblique projection with both families of parameter curves.
export function Saddle(){
  const point=(a:number,b:number):[number,number]=>[202+92*a+77*b,126+39*(a-b)-63*(a*a-b*b)]
  return <>
    <g opacity=".7" strokeWidth="1"><Axis x={200} y={194} length={171} angle={-90}/>
      <Axis x={87} y={77} length={261} angle={23}/><Axis x={81} y={187} length={270} angle={-27}/></g>
    {series(21,i=><path d={trace(34,t=>point(2*t-1,(i-10)/10))} stroke={i===10?spot:line} strokeWidth={i===10?2.7:1.05}/>)}
    {series(21,i=><path d={trace(34,t=>point((i-10)/10,2*t-1))} stroke={i===10?spot:glint} strokeWidth={i===10?2.7:.88}/>)}
    <circle cx="202" cy="126" r="3.5" fill={spot}/>
  </>
}

export function Combination(){
  return <>
    <g opacity=".29" stroke={spot} strokeWidth=".88">
      {series(8,i=><path d={`M${34+i*36} 218l82 -180M${43+i*12} ${230-i*24}l251 -48`}/>)}
    </g>
    <path d="M103 182l144 -28 36 -78 -144 28Z" strokeDasharray="6 5" stroke={spot} fill={spot} fillOpacity=".09"/>
    <g strokeWidth="1.95"><Axis x={103} y={182} angle={-11} length={147}/><Axis x={103} y={182} angle={-65.2} length={86}/></g>
    <g strokeWidth="2.25"><Axis x={103} y={182} angle={-30.5} length={209} color={spot}/></g>
    <circle cx="103" cy="182" r="3" fill={line}/>
  </>
}

export function DifferenceField(){
  const map=(x:number)=>-Math.sin((x-45)/56)
  return <>
    {series(19,i=><g transform={`translate(${40+18*i} 0)`}>
      {series(11,j=><path d="M-6 0h12" transform={`translate(0 ${30+20*j}) rotate(${Math.atan(map(40+18*i))*180/PI})`} strokeWidth="1" opacity=".7"/>)}
    </g>)}
    {series(3,j=><path d={trace(80,u=>[37+329*u,83+j*44+56*Math.cos((329*u-8)/56)])} stroke={j===1?spot:glint} strokeWidth={j===1?3:1.3}/>)}
    <circle cx={45+56*PI} cy="71" r="4.2" fill={spot} stroke={paper}/>
  </>
}

export function Root(){
  const f=(u:number)=>175-u*u/500
  let x=289
  return <>
    <path d="M37 138H370M60 32V236" strokeWidth=".95"/>
    <path d={trace(64,t=>[60+t*291,138+f(t*291)-120])} strokeWidth="2.65"/>
    {series(3,i=>{
      const y=f(x)-120
      const next=x+250*y/x
      const path=<g stroke={spot}><path d={`M${60+x} 138v${y}`} strokeWidth="1" strokeDasharray="3 4"/>
        <path d={`M${60+x} ${138+y}L${60+next} 138`} strokeWidth={i===0?2.3:1.7}/>
        <circle cx={60+x} cy={138+y} r={3.4} fill={spot} stroke={paper}/>
        <circle cx={60+next} cy={138} r="3" fill={paper}/></g>
      x=next
      return path
    })}
    {series(15,i=><path d={`M${70+20*i} 135v6`} strokeWidth=".8"/>)}
  </>
}

export function Distribution(){
  const density=(x:number)=>152*Math.exp(-.5*((x-200)/56)**2)
  return <>
    {series(24,i=><rect x={43+13*i} y={216-density(49+13*i)} height={density(49+13*i)} width={12} fill={i>=17?spot:glint} fillOpacity={i>=17?.65:.2} strokeWidth=".8"/>)}
    <path d={trace(110,u=>[28+344*u,216-density(28+344*u)])} strokeWidth="2.8"/>
    <path d="M28 216H373M200 216V34" strokeWidth="1.3"/>
    {series(5,i=><path d={`M${88+56*i} 214v7`}/>)}
    <path d="M264 216V77h63" stroke={spot} strokeDasharray="4 3"/>
  </>
}

export function RingDown(){
  const a=(u:number)=>96*Math.exp(-2.42*u)
  return <>
    {series(2,i=><path d={trace(60,t=>[35+t*330,130+(i===0?1:-1)*a(t)])} stroke={spot} strokeDasharray="6 4"/>)}
    <path strokeWidth="1" d="M35 25V235M29 130H374"/>
    <path d={trace(220,t=>[35+t*330,130-a(t)*Math.cos(13*PI*t)])} strokeWidth="2.55"/>
    {series(7,i=><g><path d={`M${35+330*i/6.5} 130V${130-a(i/6.5)}`} strokeWidth="1" opacity=".6"/>
      <circle cx={35+330*i/6.5} cy={130-a(i/6.5)} r="3.1" fill={spot} stroke={paper}/></g>)}
  </>
}

export function Samples(){
  const signal=(t:number)=>134-58*Math.cos(9.3*t)+21*Math.sin(22*t)
  return <>
    <Plot/>
    <path d={trace(96,t=>[54+299*t,signal(t)])} strokeDasharray="4 4" strokeWidth="1.15" opacity=".9"/>
    {series(21,i=><g><path d={`M${54+14.7*i} 215V${signal(14.7*i/299)}`} stroke={glint}/>
      <circle cx={54+14.7*i} cy={signal(14.7*i/299)} r={i===9?5:3} fill={spot} stroke={paper}/></g>)}
    <path d="M186.3 34V214" strokeDasharray="2 5" stroke={spot}/>
  </>
}

export function CashFlow(){
  return <>
    <Axis x={26} y={166} length={348}/>
    {series(9,i=><g><path d={`M${55+i*35} 161v11`}/>
      <Axis x={55+i*35} y={166} angle={i!==0?-90:90} length={i===0?65:i===8?118:79} color={i===0?line:spot}/>
      {i>0&&<circle cx={55+i*35} cy={166-(i===8?118:79)/1.08**i} r="3" stroke={paper} fill={line}/>}</g>)}
    <path strokeWidth="1" strokeDasharray="6 4" d={trace(40,u=>[90+210*u,166-79/1.08**(1+6*u)])}/>
  </>
}
