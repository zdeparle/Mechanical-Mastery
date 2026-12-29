import {Axis,Center,Pin,Hatch,series,trace,paper,line,spot,glint} from './marks'

export function Feedback(){
  return <>
    <g strokeWidth="1.6">
      <path d="M344 163V218H79V180" stroke={glint}/>
      <circle cx="79" cy="163" r="15"/>
      <path d="M60 151h8m-4 -4v8M67 188h7" stroke={spot}/>
      <Axis x={23} y={163} length={41} color={glint}/>
      <Axis x={94} y={163} length={32} color={glint}/>
      <Axis x={192} y={163} length={43} color={glint}/>
      <Axis x={301} y={163} length={74} color={glint}/>
      <Axis x={79} y={218} length={40} angle={-90} color={glint}/>
      <circle cx="344" cy="163" r="3.5" fill={glint}/>
      <path d="M126 140h66v46h-66ZM235 140h66v46h-66Z"/>
      <path d="M138 174l10 -23h18l13 23M247 174l6-14 5 12 5-21 6 23 7-20 12 20" stroke={spot}/>
    </g>
    <path d="M38 106H362M60 113V29M60 106V57H362" strokeWidth=".9" opacity=".85" strokeDasharray="7 3"/>
    <path d={trace(160,t=>[60+300*t,57+49*Math.exp(-4.3*t)*(Math.cos(18*t)+4.3/18*Math.sin(18*t))])} stroke={spot} strokeWidth="2.5"/>
  </>
}

export function Positioner(){
  return <>
    <path d="M32 176H365V195H32ZM39 144h51v32H39ZM322 144h34v32h-34Z"/>
    <path d="M90 150H322v10H90ZM92 116H319M92 127H319" fill={glint} fillOpacity=".35"/>
    <path d="M33 84h66v62H33ZM99 111h11v21H99ZM319 111h35v37h-35Z" fill={paper}/>
    {series(9,i=><path d={`M${39+i*6.6} 89v29`} strokeWidth=".9"/>)}
    {series(24,i=><path d={`M${111+8.5*i} 117l5 9`} stroke={glint} strokeWidth="1"/>)}
    <path d="M160 109h76v40h-76ZM148 96h100v13H148Z" fill={paper}/>
    <path d="M170 109v40M226 109v40M190 128h16v21M162 117h6M228 117h5"/>
    <path d="M59 83V45H198V87" stroke={spot} strokeDasharray="7 4"/>
    <path d="M141 27h85v38h-85Z" fill={paper} stroke={spot}/>
    <path d="M150 49h10V37h14v12h15V37h14v12h12" stroke={spot}/>
    <Axis x={251} y={77} length={66} color={glint}/>
    {series(35,i=><path d={`M${50+i*8.6} 177v${i%5?5:11}`} strokeWidth="1"/>)}
    <path d="M198 152v32M193 159l5-7 5 7" stroke={spot} strokeWidth="2"/>
    <Hatch x={48} y={195} w={9} n={9}/><Hatch x={302} y={195} w={9} n={9}/>
  </>
}
export function Arm(){
  return <>
    <path d="M41 224h130M60 224v-16h90v16M73 207v-16q32-42 64 0v16Z"/>
    <Hatch x={61} y={224} w={9} n={16}/>
    <path d="M104 181L156 66L297 100" stroke={line} strokeWidth="25" strokeLinejoin="round"/>
    <path d="M104 181L156 66L297 100" stroke={paper} strokeWidth="21" strokeLinejoin="round"/>
    <path d="M104 181L156 66L297 100" stroke={spot} strokeWidth="1.2" strokeDasharray="17 3 2 3"/>
    <path d="M77 181H326M104 181V32M156 66H355" strokeDasharray="5 5" strokeWidth=".8"/>
    <g transform="rotate(14 297 100)">
      <path d="M297 92h30v16h-30ZM319 92V79h32l9 9h-13v-3h-17v7M319 108v13h32l9-9h-13v3h-17v-7" fill={paper}/>
      <Center x={355} y={100} r={19}/>
    </g>
    <g strokeWidth="1.6"><Pin x={104} y={181} r={18}/><Pin x={156} y={66} r={22}/><Pin x={297} y={100} r={14}/></g>
    <path d="M151 181A47 47 0 0 0 123.4 138.2M206 66A50 50 0 0 1 204.62 77.73" stroke={spot} strokeWidth="2.4"/>
    <path d="M367 48Q368 95 339 167T268 217" stroke={spot} strokeDasharray="3 5" strokeWidth="1.3"/>
    <circle cx="353" cy="114" r="3" fill={spot}/>
  </>
}
