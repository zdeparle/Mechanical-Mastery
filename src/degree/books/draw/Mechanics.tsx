import {Axis,Pin,Center,series,Hatch,PI,trace,spot,paper,glint,line} from './marks'

export function Ballistics(){
  // Constant horizontal speed, equal time photographs, vertical gravity.
  const point=(u:number):[number,number]=>[37+325*u,213-151*4*u*(1-u)]
  return <>
    <path d="M23 213H383M37 228V36" strokeWidth=".9"/>
    <g strokeWidth=".72" stroke={glint} opacity=".53">
      {series(9,i=><path d={`M${point(i/8).join(' ')}V213`} strokeDasharray="5 5"/>)}
      <path d="M37 62h326" strokeDasharray="8 3 1 3"/>
    </g>
    <path d={trace(80,point)} strokeWidth="1.7"/>
    {series(9,i=>{
      const [x,y]=point(i/8),dy=2*151*(i/4-1)/162.5
      return <g>
        {i%2===0&&i!==8&&<Axis x={x} y={y} length={31*Math.hypot(1,dy)} angle={Math.atan(dy)*180/PI} color={spot}/>}
        <circle cx={x} cy={y} r={6.5} fill={i===4?spot:paper}/>
        <path d={`M${x-4} ${y}q1 -4 4 -4`} stroke={i===4?paper:glint} strokeWidth=".8"/>
      </g>
    })}
    <Axis x={199.5} y={78} length={48} angle={90} color={glint}/>
    <path d="M22 220h32m290 0h33" strokeWidth=".8"/>
    <Hatch x={29} y={220} w={7} n={5}/><Hatch x={351} y={220} w={7} n={5}/>
  </>
}

export function Lens(){
  // A converging lens at x=194, f=62, object 124 to its left.
  return <>
    <path d="M25 130H375M194 20v220" strokeDasharray="20 4 1 4" opacity=".75"/>
    <path d="M194 32Q155 130 194 228Q233 130 194 32Z" fill={glint} fillOpacity=".16" stroke={glint} strokeWidth="2"/>
    {series(4,i=><g>
      <circle cx={70+62*(i+Math.floor(i/2))} cy={130} r="3" fill={line}/>
      <path d={`M${70+62*(i+Math.floor(i/2))} 121v18`}/>
    </g>)}
    <g strokeWidth="2.4"><Axis x={70} y={130} length={61} angle={-90}/><Axis x={318} y={130} length={61} angle={90}/></g>
    <g stroke={spot}>
      <path d="M70 69H194L349 221.5M70 69L194 191H355M70 69L359 211.17"/>
      <path d="M123 65l9 4-9 4M126 91l7 9-11 -1M252 187l8 4-8 4M267 136l8 13-13-7" fill={spot} strokeWidth=".85"/>
    </g>
    <g stroke={glint} strokeWidth=".8"><path d="M194 42H256M194 34v17M256 34V51"/>
      <Axis x={231} y={42} length={25}/><Axis x={217} y={42} length={23} angle={180}/></g>
  </>
}

export function Frame(){
  return <>
    <path d="M55 182L129 76H272L346 182ZM129 76L200.5 182L272 76" strokeWidth="7.7" strokeLinejoin="round"/>
    <path d="M55 182L129 76H272L346 182ZM129 76L200.5 182L272 76" stroke={paper} strokeWidth="4.9"/>
    <path d="M55 182l-17 24h34ZM346 182l-15 20h30Z" fill={paper}/>
    <path d="M29 206h51M322 212h49" strokeWidth="2.5"/>
    <circle cx="338" cy="207" r="5"/><circle cx="354" cy="207" r="5"/>
    <Hatch x={36} y={206} w={7} n={8}/><Hatch x={330} y={212} w={7} n={7}/>
    {series(5,i=><Pin x={[55,129,200.5,272,346][i]} y={i%2?76:182} r={8}/>)}
    <g strokeWidth="2.6">
      <Axis x={129} y={21} length={43} angle={90} color={spot}/>
      <Axis x={272} y={21} length={43} angle={90} color={spot}/>
    </g>
    <path d="M31 76h83M31 182h12M37 70v119M129 93v50M272 93v50M129 127h143" opacity=".66" strokeWidth=".85"/>
    <g strokeWidth=".85"><Axis x={37} y={127} length={51} angle={-90}/><Axis x={37} y={135} length={47} angle={90}/></g>
  </>
}

export function Section(){
  return <g>
    <path d="M45 64l78 27v13l-32-11v82l32 11v13l-78-27v-13l32 11V88L45 77Z" fill={glint} fillOpacity=".23"/>
    <path d="M45 64L288 25l78 27-243 39v13l243-39V52M91 112l243-39v79l32 -5v13l-243 39v-13l243-39M91 175l243-39" fill={paper}/>
    <path d="M91 92l32 12 243-39-32-12M334 74v62M334 152l-32-11" strokeWidth=".85"/>
    <path d="M25 111l112 39M84 53v152M124 146l222-36" strokeDasharray="15 4 2 4" opacity=".7"/>
    <g strokeWidth=".72">{series(11,i=><path d={`M${47+i*6.8} ${65+i*2.35}l5 14M${47+i*6.8} ${160+i*2.35}l5 14`}/>)}
      {series(10,i=><path d={`M78 ${98+i*7}l12 -6`}/>)}</g>
    <path d="M174 83l78 -12v31M174 191l78 -13v-26" stroke={spot} strokeWidth="2.3"/>
    <path d="M170 112V85M169 163v28M179 220l125 -20" stroke={spot}/>
    <Axis x={228} y={212} length={77} angle={-9.1} color={spot}/>
    <Center x={84} y={131} r={15}/>
  </g>
}

export function Crank(){
  const radius=62,rod=175,cx=99,cy=136
  const end=(angle:number)=>[cx+radius*Math.cos(angle),cy-radius*Math.sin(angle)]
  const [x,y]=end(PI/3),x2=x+Math.sqrt(rod*rod-(y-cy)**2)
  return <>
    <path d="M21 136H379" strokeDasharray="21 3 2 3"/>
    <circle cx={cx} cy={cy} r={radius+16} fill={glint} fillOpacity=".09"/>
    <circle cx={cx} cy={cy} r={radius} stroke={glint} strokeDasharray="7 5"/>
    <path d="M183 111H372M183 161H372" strokeWidth="2.2"/>
    <path d={`M${x2-31} 113h62v46h-62ZM${x2+17} 113v46m6 0v-46`} fill={paper}/>
    <g strokeLinecap="round" strokeLinejoin="round"><path d={`M${cx} ${cy}L${x} ${y}L${x2} ${cy}`} strokeWidth="22"/>
      <path d={`M${cx} ${cy}L${x} ${y}L${x2} ${cy}`} stroke={paper} strokeWidth="18"/>
      <path d={`M${cx} ${cy}L${x} ${y}L${x2} ${cy}`} stroke={glint} strokeWidth=".9" strokeDasharray="14 4 1 4"/></g>
    <Pin x={cx} y={cy} r={15}/><Pin x={x} y={y} r={14}/><Pin x={x2} y={cy} r={10}/>
    <path d="M87 100A38 38 0 1 0 137 136" stroke={spot} strokeWidth="2"/><path d="M133 140l4-10 4 10" stroke={spot} fill={spot}/>
    <Axis x={263} y={95} length={55} color={spot} angle={180}/>
  </>
}

export function Circuit(){
  // A balanced-bridge topology with separate excitation and detector nodes.
  return <>
    {series(4,i=><g transform={`rotate(${45+90*i} 208 130)`}>
      <path d="M136 58h37l5 -11 10 22 10 -22 10 22 10 -22 10 22 10 -22 5 11h37" stroke={i===2?spot:line} strokeWidth="2.15"/>
    </g>)}
    <path d="M208 28H42V117M42 143V232H208M106 130h79M231 130H310"/>
    <path d="M19 117h46M23 126h38M19 134h46M23 143h38"/>
    <circle cx="208" cy="130" r="23" stroke={glint}/>
    <path d="M195 130q13 -19 26 0M208 145l9 -21" stroke={spot} strokeWidth="1.9"/>
    {series(4,i=><circle cx={208} cy={28} r="4.5" fill={spot} stroke={paper} transform={`rotate(${90*i} 208 130)`}/>)}
  </>
}

export function Calibration(){
  return <g transform="translate(195 130) rotate(-15)">
    <circle r="98" fill={glint} fillOpacity=".09"/>
    <circle r="91" strokeWidth=".8"/><circle r="86" strokeWidth="2.6" />
    {series(61,i=><path transform={`rotate(${-135+4.5*i})`} d={i%5?'M0 -78v7':'M0 -79v17'} strokeWidth={i%5?.9:1.7}/>)}
    {series(13,i=><circle transform={`rotate(${-135+22.5*i})`} r="1.6" cy="-56" fill={glint}/>)}
    <path d="M-52 35H52M-38 46H38M-14 63h28M-4 74h8" strokeWidth=".8"/>
    <path d="M-3 17L-3 -14 0 -74 3 -14 3 17Z" fill={spot} stroke={spot} transform="rotate(29)"/>
    <Pin x={0} y={0} r={10}/>
    <path d="M-132 -24h33v48h-33ZM99 -18h43v36H99M142 -6h40v12h-40" fill={paper}/>
    <Hatch x={-121} y={-14} w={8} n={4}/><path d="M-151 0h34M122 0h72" strokeDasharray="12 2 2 2" opacity=".56"/>
  </g>
}
