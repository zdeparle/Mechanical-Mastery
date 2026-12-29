import {Axis,PI,series,trace,paper,spot,line,glint} from './marks'

export function Flow(){
  // A smooth contraction. The transverse coordinate follows local gap.
  const wall=(x:number)=>46+42/(1+Math.exp((x-195)/25))
  return <>
    {series(15,j=><path d={trace(58,t=>{
      const x=28+344*t
      return [x,130+wall(x)*(j-7)/7]
    })} strokeWidth={!j||j===14?2.55:j===7?1.6:.95} stroke={j%3?glint:line}/>)}
    <path d="M18 130h365" stroke={spot} strokeDasharray="12 5 2 5"/>
    {series(3,i=><g>
      <Axis x={61} y={130+(i-1)*wall(63)*4/7} length={24} color={spot}/>
      <Axis x={289} y={130+(i-1)*wall(311)*4/7} length={45} color={spot}/>
    </g>)}
    <path d="M58 23v19M83 25v18M299 58v25M323 58v25" strokeWidth=".85"/>
    <path d="M58 31H83M299 66h24" stroke={spot} strokeWidth="1.7"/>
  </>
}

export function Piston(){
  return <>
    <path d="M34 44v164h120V44h-8v156H42V44ZM87 27v70h14V27Z" fill={glint} fillOpacity=".25"/>
    <path d="M42 124H146V200H42Z" fill={glint} fillOpacity=".1" strokeWidth=".7"/>
    <rect x="42" y="92" width="104" height="32" fill={paper}/>
    {series(3,i=><path d={`M42 ${99+8*i}h104`} stroke={spot} strokeWidth={i===0?2:.9}/>)}
    {series(15,i=><circle r="2.4" cx={58+17*(i%5)+3*Math.cos(i*5)} cy={141+19*Math.floor(i/5)+4*Math.sin(2*i)} stroke={line} strokeWidth=".7" fill={glint}/>)}
    <path d="M51 49h23M51 90h23" strokeWidth=".9"/>
    <Axis x={61} y={90} length={40} angle={-90} color={spot}/>
    <Axis x={200} y={208} length={171}/><Axis x={210} y={216} angle={-90} length={181}/>
    <path d={trace(60,u=>[242+104*u,208-148/((32+104*u)/32)])} stroke={spot} strokeWidth="2.4"/>
    <path d="M242 60V208H346V173.176" fill={spot} fillOpacity=".09" strokeDasharray="4 4"/>
    <circle cx="242" cy="60" r="3" fill={spot}/><circle cx="346" cy="173.176" r="3" fill={spot}/>
    <path d="M161 87h25M165 80h17" strokeDasharray="2 3"/>
  </>
}

export function Rotor(){
  return <g transform="translate(198 130)">
    <circle r="111" strokeWidth="1.5"/><circle r="104" strokeWidth=".8"/>
    {series(20,i=><g transform={`rotate(${18*i})`}>
      <path d="M-1 -43Q-1 -79 24 -99L30 -97Q9 -64 10 -43Z" fill={glint} fillOpacity=".32"/>
      <path d="M3 -44Q5 -73 24 -97" stroke={glint} strokeWidth=".8"/>
      <circle cy="-107.5" r="1.6" fill={line} strokeWidth=".5"/>
    </g>)}
    <circle r="44" fill={paper} stroke={spot}/><circle r="39" strokeWidth=".8"/>
    {series(8,i=><circle cy="-31" r="4" transform={`rotate(${45*i})`} stroke={glint}/>)}
    <circle r="21"/><circle r="13" fill={spot} fillOpacity=".2" stroke={spot}/>
    <path d="M-143 0H143M0 -124V124" opacity=".6" strokeWidth=".8" strokeDasharray="15 4 2 4"/>
    <path d="M-140 49a150 150 0 0 1 30-145M-116 -95l11 -6-3 12M140 -49a150 150 0 0 1-30 145M116 95l-11 6 3-12" stroke={spot} strokeWidth="2"/>
  </g>
}

export function Fins(){
  return <g transform="translate(-12 -4)">
    <path d="M60 187H278L366 143V164L278 208H60ZM60 187l88-44h218" fill={paper}/>
    {series(8,i=><g transform={`translate(${69+i*28} 0)`}>
      <path d="M0 187V93L88 49h8v94L8 187Z" fill={paper}/>
      <path d="M8 187V93L96 49v94Z" fill={spot} fillOpacity=".13"/>
      <path d="M0 93h8l88-44M8 93V187" stroke={glint}/>
      {series(3,k=><path d={`M8 ${104+k*30}l88 -44`} stroke={k===2?spot:glint} strokeWidth=".85" opacity=".65"/>)}
    </g>)}
    {series(5,i=><Axis x={85+43*i} y={239} angle={-90} length={29} color={spot}/>)}
    {series(5,i=><g transform={`translate(${142+48*i} 0)`} stroke={line} strokeWidth="1.4">
      <path d="M0 42c-19 -8 18 -14 0 -24M-6 18h6v6"/>
    </g>)}
  </g>
}

export function Foil(){
  const thickness=(u:number)=>300*.71*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u**3-.1036*u**4)
  const camber=(u:number)=>40*u*(1-u)
  const shape=(u:number,k:number):[number,number]=>[46+300*u,147-camber(u)-k*thickness(u)]
  return <g transform="rotate(7 196 145)">
    {series(13,i=><path d={trace(64,t=>{
      const x=18+362*t,u=(x-46)/300
      const w=Math.exp(-((i-6)**2)/8)
      return [x,147+(i-6)*14-w*(i<6?42:-20)*Math.exp(-(((u-.28)/.41)**2))]
    })} strokeWidth=".76" opacity={i===6?0:.6}/>)}
    <path d={trace(84,u=>shape(u*u,1))+trace(84,t=>shape((1-t)**2,-1)).replace('M','L')+'Z'} fill={paper} strokeWidth="2.3"/>
    <path d="M28 147H366" strokeDasharray="15 3 2 3" strokeWidth=".8"/>
    <path d={trace(40,u=>[46+300*u,147-camber(u)])} strokeWidth="1"/>
    <g strokeWidth="1.8"><Axis x={121} y={139.5} length={102} angle={-97} color={spot}/>
      <Axis x={121} y={139.5} length={42} angle={-7}/></g>
    <circle cx="121" cy="139.5" r="3.4" fill={line}/>
    <path d={trace(18,t=>[346-60*Math.cos(7*PI*t/180),147+60*Math.sin(7*PI*t/180)])}/>
    <path d="M346 147l-121.1 14.87" strokeWidth=".8"/>
  </g>
}
