import {Axis,Center,Pin,Cross,trace,series,PI,paper,spot,line,glint} from './marks'

/** Straight spur form generated from base tangency. The uncut root and
 * blending radius are schematic. Pitch, phase and center spacing are shared. */
function Spur({z,phase,x,y}:{z:number,phase:number,x:number,y:number}){
  const pitch=3.05*z,phi=PI/9,base=pitch*Math.cos(phi)
  const root=pitch-7.625,tip=pitch+6.1
  const t1=Math.sqrt((tip/base)**2-1),t0=Math.sqrt(Math.max(0,(root/base)**2-1))
  const mid=PI/(2*z)+Math.tan(phi)-phi
  const xy=(r:number,t:number)=>[(r*Math.cos(t)).toFixed(2),(r*Math.sin(t)).toFixed(2)].join(' ')
  const flank=(a:number,k:number,s:number)=>{
    const t=t0+(t1-t0)*s
    return xy(base*Math.sqrt(1+t*t),a+k*(mid-t+Math.atan(t)))
  }
  const outline=Array.from({length:z},(_,i)=>{
    const a=i*2*PI/z
    const pts=[xy(root,a-mid-.012),...Array.from({length:5},(_,j)=>flank(a,-1,j/4)),xy(tip,a),
      ...Array.from({length:5},(_,j)=>flank(a,1,1-j/4)),xy(root,a+mid+.012)]
    return pts.join('L')
  }).join('L')
  const bore=pitch*.27
  return <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${phase})`}>
      <path d={'M'+outline+'Z'} fill={paper} strokeWidth="1.6"/>
      <circle r={pitch} stroke={spot} strokeWidth="1" strokeDasharray="10 3 2 3"/>
      <circle r={root-6} strokeWidth=".7"/>
      <circle r={root-9} strokeWidth=".95"/>
      {z>20&&series(6,i=><circle cx={pitch*.58} cy="0" r={pitch*.13} transform={`rotate(${30+i*60})`}/>)}
      <circle r={bore+5}/>
      <path d={`M-5 ${-Math.sqrt(bore**2-25)}A${bore} ${bore} 0 1 0 5 ${-Math.sqrt(bore**2-25)}V${-bore-3}H-5Z`} stroke={glint} strokeWidth="1.7"/>
    </g>
    <Center x={0} y={0} r={pitch*.52}/>
  </g>
}
export function Mesh(){
  return <g transform="rotate(-16 205 130)">
    <Spur x={132} y={130} z={30} phase={0}/>
    <Spur x={278.4} y={130} z={18} phase={10}/>
    <path d="M16 130H361M223.5 56V204" strokeWidth=".68" strokeDasharray="20 3 2 3"/>
    <path d="M193.4 212.7L253.6 47.3" stroke={spot} strokeWidth="1.7"/>
    <circle cx="223.5" cy="130" r="3.4" fill={spot} stroke={paper}/>
    <path d="M223.5 97A33 33 0 0 1 234.79 98.99" stroke={spot}/>
  </g>
}

function Journal({x,w,r,groove}:{x:number,w:number,r:number,groove?:boolean}){
  const rx=r*.43
  return <g transform={`translate(${x} 0)`}>
    <path fill={paper} d={`M0 ${-r}h${w}a${rx} ${r} 0 0 1 0 ${2*r}H0Z`}/>
    {series(10,i=>{
      const h=[-.96,-.9,-.81,-.69,-.53,.05,.45,.7,.9,.95][i]
      const y=h*r,dx=rx*Math.sqrt(1-h*h)
      return <path strokeWidth={i===4?2.8:.64} stroke={i===4?glint:line} d={`M${dx} ${y}h${w}`} opacity={i===4?.9:.52}/>
    })}
    {groove&&series(3,i=><path stroke={i===1?spot:line} strokeWidth={i===1?3:.9} d={`M${w-14+2*i} -${r}a${rx} ${r} 0 0 1 0 ${2*r}`}/>)}
    <ellipse rx={rx} ry={r} strokeWidth="1.7" fill={paper}/>
    <ellipse rx={rx-1.6} ry={r-3} strokeWidth=".7"/>
  </g>
}

export function Shaft(){
  return <>
    <g stroke={glint} opacity=".4" strokeWidth=".8">
      <path d="M44 38h89v56h-16v18H78V94H44ZM57 38v24h32V38M56 72h65M24 82H145M99 29v94" strokeDasharray="9 2 2 2"/>
      <circle cx="310" cy="183" r="47"/><circle cx="310" cy="183" r="39"/><circle cx="310" cy="183" r="25"/>
      {series(6,i=><circle cx={310} cy={151} r="4" transform={`rotate(${60*i} 310 183)`}/>)}
      <Center x={310} y={183} r={62}/>
    </g>
    <g transform="translate(200 136) scale(.87) rotate(-28)">
      <path d="M-211 0H211" strokeDasharray="20 2 2 2" strokeWidth=".75"/>
      <Journal x={111} w={68} r={23} groove/><Journal x={34} w={82} r={37}/>
      <Journal x={13} w={26} r={63}/>
      <g transform="translate(13) scale(.43 1)" stroke={spot}>
        {series(8,i=><circle cy="-51" r="5.2" transform={`rotate(${45*i+22.5})`} strokeWidth={2}/>)}
      </g>
      <Journal x={-96} w={110} r={33} groove/>
      <Journal x={-172} w={77} r={24} groove/>
      <path d="M-158 -13h42q4 0 4 3t-4 3h-42q-4 0-4-3t4-3Z" stroke={spot} fill={paper}/>
      <ellipse cx="-172" rx="3.8" ry="8" stroke={glint}/>
      <path d="M-171 35v23M-96 42v16M-177 52h100M-171 -36v-45M179 -31v-50M-174 -76H184" strokeWidth=".72"/>
      <g stroke={spot}><Axis x={-132} y={52} length={36}/><Axis x={-132} y={52} angle={180} length={39}/></g>
    </g>
  </>
}

export function MeshPlate(){
  // Transfinite annulus-to-rectangle map around a centered hole.
  const pt=(k:number,u:number):[number,number]=>{
    const theta=2*PI*k/48,co=Math.cos(theta),si=Math.sin(theta)
    const lim=Math.min(152/Math.abs(co),85/Math.abs(si))
    const r=31+(lim-31)*u**1.55
    return [200+r*co,130+r*si]
  }
  return <g transform="rotate(-10 200 130)">
    <rect x="48" y="45" width="304" height="170" strokeWidth="1.9" />
    {series(48,i=><path d={trace(11,u=>pt(i,u))} opacity=".74" strokeWidth=".8"/>)}
    {series(10,j=><path d={trace(96,t=>pt(48*t,j/10))} stroke={j<4?spot:line} strokeWidth={j===0?2:.85}/>)}
    {series(5,i=><g><Axis x={48} y={61+i*34} angle={180} length={24} color={spot}/>
      <Axis x={352} y={61+i*34} length={24} color={spot}/></g>)}
    <Center x={200} y={130} r={46}/>
  </g>
}

export function Datum(){
  return <g transform="translate(201 132) scale(.91)">
    <g strokeWidth=".75" stroke={glint} opacity=".75" strokeDasharray="13 3 1 3">
      <path d="M-205 -25L117 136M198 -61L-130 103M-180 -5L30 -110M-14 -118L182 -20M-146 -94V46M34 -97V99"/>
    </g>
    <path d="M-146 1L-19 -62L130 12 3 75Z" fill={paper}/>
    <path d="M-146 1v25L3 101V75ZM3 75v26l127 -63V12Z" fill={glint} fillOpacity=".16"/>
    <path d="M-146 1V-62l54 27v63Z" fill={paper}/>
    <path d="M-146 -62L-19 -125 35 -98 -92 -35Z" fill={paper}/>
    <path d="M-92 -35L35 -98v63L-92 28Z" fill={paper}/>
    <g stroke={spot}>
      <ellipse cx="-57" cy="-76" rx="22" ry="11"/><ellipse cx="24" cy="29" rx="18" ry="9"/>
      <ellipse cx="71" cy="6" rx="18" ry="9"/>
    </g>
    <g stroke={glint} strokeDasharray="13 3 2 3" strokeWidth=".85">
      <path d="M-57 -116v80M24 -1v55M71 -24v60M-100 -97l85 42M-103 -53l92 -46M-24 53L118 -18" />
    </g>
    <path d="M-160 20l-32 16M-160 -56l-32 16M-182 -45v76M-6 107l-24 12M-154 31l-24 12M-19 113l-149 -75" strokeWidth=".75"/>
    <Cross x={-182} y={-45}/><Cross x={-182} y={31}/>
  </g>
}

export function Scanner({trial=false}:{trial?:boolean}){
  const c=trial?268:161
  return <>
    <g opacity=".75" strokeWidth=".86">
      <path d="M38 214H362M63 48H337M63 38V64M337 38V64M38 84h-9v110h9"/>
      <path d="M63 48l10 -2v4ZM337 48l-10 -2v4Z" fill={line}/>
    </g>
    <path d="M48 201H352V214H48ZM55 84h17v117H55ZM328 84h17v117h-17Z" fill={paper}/>
    {series(2,i=><g transform={`translate(${i===0?45:320} 0)`}>
      <path d="M0 71h35v35H0ZM-1 186h38v15H-1Z" fill={paper}/>
      <Pin x={17} y={88} r={12}/><circle cx="17" cy="193" r="3"/>
      {series(4,j=><circle cx={5+j%2*24} cy={76+Math.floor(j/2)*25} r="1.5"/>)}
    </g>)}
    <path d="M62 76h275a12 12 0 1 1 0 24H62a12 12 0 1 1 0-24Z" stroke={spot}/>
    <path d="M80 83H320v10H80Z" fill={glint} fillOpacity=".21"/>
    <g transform={`translate(${c} 0)`}>
      <path d="M-32 64h64v46H-32Z" fill={paper}/>
      {series(4,j=><Pin x={-23+j%2*46} y={72+Math.floor(j/2)*30} r={6.5}/>)}
      <path d="M-19 110v9h5v15h-3v7h34v-7h-3v-15h5v-9ZM-14 119h28M-14 134h28M-9 77H9v20H-9Z"/>
      {series(7,j=><path d={`M${-12+j*4} 124v6`} strokeWidth=".7"/>)}
      <path d="M0 37V224" strokeDasharray="15 4 1 4" strokeWidth=".68"/>
      <path d="M-12 142l-35 56h94l-35-56" fill={spot} fillOpacity=".14" stroke={spot}/>
    </g>
    <path d="M90 200v-5h220v5" fill={paper}/>
    {series(21,i=><path stroke={glint} d={`M${94+i*10.5} 201v${i%5?4:8}`} strokeWidth=".95"/>)}
    {trial?<g stroke={spot}><path d="M87 171H310" strokeDasharray="5 4"/><path d={trace(46,t=>[87+t*223,171+7*Math.sin(14*t)*Math.exp(-2*t)])}/></g>:
      <Axis x={206} y={116} length={66} color={spot}/>}
    <Center x={62} y={88} r={29}/><Center x={337} y={88} r={29}/>
  </>
}
