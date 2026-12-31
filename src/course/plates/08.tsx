import {Plate, Label, Line, Arrow, Dim, paper, wash, ink, oxide, pencil, type PlateChapter} from './pen'

/** External spur gears on one module. Each flank follows a 20° involute
 * above the base circle. Phase is measured in tooth pitches. */
function Gear({x,y,z,p,phase=0,front=false}:{x:number,y:number,z:number,p:number,phase?:number,front?:boolean}) {
  const pitch=p*z,base=pitch*Math.cos(Math.PI/9),root=pitch-2.5*p,tip=pitch+2*p
  const point=(r:number,a:number)=>(r*Math.cos(a)).toFixed(2)+' '+(r*Math.sin(a)).toFixed(2)
  const involute=(r:number)=>{
    const v=Math.acos(Math.min(1,base/r))
    return Math.tan(v)-v
  }
  const flank=(r:number)=>Math.PI/(2*z)+involute(pitch)-involute(r)
  const radii=[root,Math.max(base,root),(Math.max(base,root)+pitch)/2,pitch,pitch+p,tip]
  let d=''
  for(let i=0;i<z;i++){
    const a=2*Math.PI*(i+phase)/z
    for(const r of radii)d+=(d?'L':'M')+point(r,a-flank(r))
    for(const r of [...radii].reverse())d+='L'+point(r,a+flank(r))
  }
  return <g transform={'translate('+x+' '+y+')'} stroke={front?oxide:ink}>
    <path d={d+'Z'} strokeWidth={1.05} fill={front?paper:wash}/>
    <circle r={pitch} stroke={pencil} strokeDasharray="4 3" strokeWidth={.55}/>
    <circle r={root-3} strokeWidth={1.1} fill={paper}/>
    {z>=50&&Array.from({length:6},(_,i)=><g key={i} transform={'rotate('+(30+60*i)+')'}>
      <circle cx={pitch*.63} r={pitch*.13} strokeWidth={1.1} fill={wash}/>
    </g>)}
    <circle r={pitch*.22+2} fill={wash}/><circle r={pitch*.12+1} fill={paper}/>
    <path d="M-5 0H5M0 -5V5" strokeWidth={.85}/>
  </g>
}
function Cut({x,y,w,h,reverse=false}:{x:number,y:number,w:number,h:number,reverse?:boolean}) {
  return <g transform={'translate('+(reverse?x+w:x)+' '+y+') scale('+(reverse?-1:1)+' 1)'}>
    <rect width={w} height={h} fill={paper}/>
    {Array.from({length:Math.floor((w+h)/6)},(_,i)=>{
      const n=i*6+3
      return <Line key={i} x1={Math.max(0,n-h)} y1={Math.min(n,h)} x2={Math.min(w,n)} y2={Math.max(0,n-w)} stroke={pencil} strokeWidth={.75}/>
    })}
  </g>
}
function Thread({x,y,n,h}:{x:number,y:number,n:number,h:number}) {
  return <g transform={'translate('+x+' '+y+')'} stroke={pencil} strokeWidth={.95}>
    {Array.from({length:n},(_,i)=><path key={i} d={'M'+i*4+' 0l3 '+h}/>)}
    <path d={'M0 3h'+(n*4)+'M0 '+(h-3)+'h'+(n*4)}/>
  </g>
}
function Pulse({sine,base}:{sine:boolean,base:number}) {
  const positions=Array.from({length:121},(_,n)=>{
    const phase=2*Math.PI*n/120
    const value=sine?40*Math.sin(phase):30*Math.cos(phase)
    return (n?'L':'M')+(112+1.84*n).toFixed(2)+' '+(base-.72*value).toFixed(2)
  })
  return <g>
    <Line x1={112} y1={base} x2={333} y2={base} stroke={pencil} strokeWidth={1}/>
    <path d={positions.join('')} stroke={sine?oxide:ink} strokeWidth={2.1}/>
    <Label x={54} y={base+5} fill={sine?oxide:ink}>{sine?'40 sin θ':'30 cos θ'}</Label>
  </g>
}

export default {
  '08-01': {
    example: () => <Plate
      caption="A 20-tooth pinion drives a 60-tooth wheel from +1,200 rpm at 3.0 N·m. The alternative inserts a free idler I between them. Its pitch circle stands in for an unspecified tooth count. Each mesh passes 90% of the arriving power. The roller needs positive rotation and at least 7.50 N·m.">
      <Label x={98} y={23}>direct mesh</Label>
      <Label x={269} y={23}>with idler</Label>
      <Gear x={41} y={97} z={20} p={1}/>
      <Gear x={121} y={97} z={60} p={1} phase={.5}/>
      <path d="M41 124V154M121 161V163" stroke={pencil} strokeWidth={1}/>
      <Label x={41} y={177}>20</Label>
      <Label x={121} y={177}>60</Label>
      <path d="M190 39V166" stroke={pencil} strokeDasharray="4 5" strokeWidth={.8}/>
      <path d="M196 97H346" stroke={pencil} strokeDasharray="8 4 2 4" strokeWidth={.95}/>
      <circle cx="214" cy="97" r="12" fill={wash}/>
      <circle cx="248" cy="97" r="22" fill={paper} stroke={oxide} strokeWidth={1.8}/>
      <circle cx="306" cy="97" r="36" fill={wash}/>
      <circle cx="214" cy="97" r="3.5" fill={paper}/>
      <circle cx="306" cy="97" r="7" fill={paper}/>
      <Label x={248} y={103} fill={oxide} fontWeight={700}>I</Label>
      <path d="M214 114V155M306 138V155" stroke={pencil} strokeWidth={1}/>
      <Label x={214} y={177}>20</Label>
      <Label x={306} y={177}>60</Label>
    </Plate>,
    comparison: () => <Plate height={200}
      caption="The 20-tooth motor pinion engages the 60-tooth wheel behind the front pair. The 25-tooth pinion shares the wheel’s shaft and drives the 50-tooth mixer gear. The motor supplies 1.00 N·m at +900 rpm. Each mesh transmits 90%. Check for at least 4.5 N·m in the positive direction.">
      <Gear x={62} y={97} z={20} p={1.12}/>
      <Gear x={151.6} y={97} z={60} p={1.12} phase={.5}/>
      <Gear x={151.6} y={97} z={25} p={1.12} front/>
      <Gear x={235.6} y={97} z={50} p={1.12} phase={.5} front/>
      <path d="M22 47H38L52 74" stroke={pencil} strokeWidth={1.1}/>
      <Label x={44} y={39}>20 teeth</Label>
      <Label x={151.6} y={21}>60 teeth</Label>
      <path d="M163 71L211 15H232M286 116L309 133H329" stroke={oxide} strokeWidth={1.1}/>
      <Label x={276} y={20} fill={oxide}>25 teeth</Label>
      <Label x={315} y={154} fill={oxide}>50 teeth</Label>
      <path d="M145 105L89 169H38" stroke={pencil} strokeWidth={1.1}/>
      <Label x={94} y={187}>common shaft</Label>
    </Plate>,
  },
  '08-02': {
    example: () => <Plate
      caption="The active length runs 50 mm from head to nut. Use a nominal diameter of 10 mm in the torque relation and a tensile area of 58 mm² in the stretch calculation. The classroom fixture uses 29 N·m, K = 0.20 with ±25% spread and E = 200 GPa.">
      <Cut x={67} y={51} w={84} h={22}/><Cut x={151} y={51} w={96} h={22} reverse/>
      <Cut x={67} y={117} w={84} h={22}/><Cut x={151} y={117} w={96} h={22} reverse/>
      <path d="M67 77H315L320 82V108L315 113H67Z" fill={paper} strokeWidth={1.8}/>
      <Thread x={192} y={77} n={31} h={36}/>
      <path d="M67 61H40L34 68V122L40 129H67Z" fill={wash} strokeWidth={1.75}/>
      <path d="M34 78H67M34 112H67" stroke={pencil} strokeWidth={1}/>
      <path d="M247 61H280L286 68V122L280 129H247Z" fill={wash} strokeWidth={1.75}/>
      <path d="M247 78H286M247 112H286M279 78V112" stroke={pencil} strokeWidth={1}/>
      <path d="M19 95H331" stroke={pencil} strokeWidth={.95} strokeDasharray="12 4 2 4"/>
      <path d="M67 48V19M247 48V19" stroke={pencil} strokeWidth={1}/>
      <Dim x1={67} y1={25} x2={247} y2={25}>50 mm</Dim>
      <path d="M296 36H278L266 61" stroke={oxide} strokeWidth={1.1}/>
      <Label x={306} y={26} fill={oxide}>29 N·m</Label>
      <path d="M311 114L302 152H264" stroke={pencil} strokeWidth={1}/>
      <Label x={290} y={175}>10 mm</Label>
      <Label x={120} y={175}>K = 0.20 ± 25%</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The same axial pull acts through both sections. The gauge spans 40 mm of the 80 mm² section and 20 mm of the 40 mm² section. Together they extend 60 µm at constant temperature. Use E = 200,000 N/mm² to check the 11–14 kN band.">
      <path d="M62 61H220V70.37H299V115.63H220V125H62Z" fill={wash} strokeWidth={1.8}/>
      <path d="M62 69H217M62 117H217M221 78H299M221 108H299M220 70V116" stroke={pencil} strokeWidth={.9}/>
      <Label x={141} y={99} halo>80 mm²</Label>
      <Label x={260} y={99} halo>40 mm²</Label>
      <Arrow x1={62} y1={93} x2={12} y2={93} stroke={oxide} strokeWidth={2}/>
      <Arrow x1={299} y1={93} x2={348} y2={93} stroke={oxide} strokeWidth={2}/>
      <Label x={30} y={80} fill={oxide}>F</Label><Label x={329} y={80} fill={oxide}>F</Label>
      <path d="M62 55V19M220 55V19M299 64V19" stroke={pencil} strokeWidth={1}/>
      <Dim x1={62} y1={26} x2={220} y2={26}>40 mm</Dim>
      <Dim x1={220} y1={26} x2={299} y2={26}>20 mm</Dim>
      <path d="M62 132V157H299V123M68 132V150H293V123" stroke={pencil} strokeWidth={1.05}/>
      <Label x={181} y={179}>gauge extension 60 µm</Label>
    </Plate>,
  },
  '08-03': {
    example: () => <Plate
      caption="The joint starts with 10 kN of preload. The bolt has stiffness 100 kN/mm and the compressed members together have stiffness 400 kN/mm. Increase the concentric pull P from zero to 5 kN, then to 15 kN. Follow bolt tension and face compression separately.">
      <Cut x={42} y={62} w={44} h={33}/><Cut x={113} y={62} w={44} h={33}/>
      <Cut x={42} y={95} w={44} h={33} reverse/><Cut x={113} y={95} w={44} h={33} reverse/>
      <path d="M90 61V147H109V61" fill={paper}/>
      <path d="M76 62V47L81 43H118L123 47V62ZM76 128V143L81 147H118L123 143V128Z" fill={wash}/>
      <path d="M88 43V62M111 43V62M88 128V147M111 128V147" stroke={pencil} strokeWidth={1}/>
      <path d="M54 62V36H145V62M54 128V154H145V128" strokeWidth={1.6}/>
      <Arrow x1={99.5} y1={36} x2={99.5} y2={8} stroke={oxide} strokeWidth={2}/>
      <Arrow x1={99.5} y1={154} x2={99.5} y2={182} stroke={oxide} strokeWidth={2}/>
      <Label x={118} y={23} fill={oxide}>P</Label><Label x={119} y={179} fill={oxide}>P</Label>
      <path d="M42 95H86M113 95H157" strokeWidth={2.3}/>
      <path d="M118 50L172 27H193M153 109L175 93H193" stroke={pencil} strokeWidth={1.1}/>
      <Label x={202} y={29} textAnchor="start">bolt</Label>
      <Label x={202} y={50} textAnchor="start">100 kN/mm</Label>
      <Label x={202} y={97} textAnchor="start">members</Label>
      <Label x={202} y={118} textAnchor="start">400 kN/mm</Label>
      <Label x={260} y={166} fill={oxide}>P = 0, 5, 15 kN</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Compare the free thermal growths before enforcing contact. The bolt would grow 0.030 mm more than the grip. Their stiffnesses are 80 and 240 kN/mm respectively. The cold preload is 5.0 kN. The concentric pull is 4.5 kN. Growth is exaggerated.">
      <Dim x1={35} y1={32} x2={214} y2={32}>cold length</Dim>
      <path d="M35 27V172M214 27V57" stroke={pencil} strokeWidth={1.1} strokeDasharray="6 4"/>
      <path d="M35 60H302V86H35Z" fill={wash}/>
      <path d="M35 49H23L18 54V92L23 97H35Z" fill={paper}/>
      <Thread x={158} y={60} n={36} h={26}/>
      <Label x={113} y={79}>bolt</Label>
      <Cut x={35} y={132} w={122} h={29}/><Cut x={157} y={132} w={92} h={29} reverse/>
      <Label x={102} y={152} halo>grip</Label>
      <path d="M249 129V107M302 92V107" stroke={pencil} strokeWidth={1}/>
      <Arrow x1={249} y1={106} x2={302} y2={106} stroke={oxide} double size={7}/>
      <path d="M249 50V34H302V50" stroke={oxide} strokeWidth={1.05}/>
      <Label x={273} y={23} fill={oxide}>0.030 mm</Label>
      <path d="M214 54V174" stroke={paper} strokeWidth={3.7}/>
      <path d="M214 54V174" stroke={pencil} strokeWidth={1.3} strokeDasharray="6 4"/>
    </Plate>,
  },
  '08-04': {
    example: () => <Plate
      caption="The 10 mm bolt has a tensile area of 58 mm². Tightening at 21 N·m allows K from 0.16 to 0.24. At each installation check the entire 2 to 14 kN external pull range with C = 0.25. Use Sₑ = 100 MPa and Sᵤ = 800 MPa for the Goodman screen.">
      <path d="M35 24L66 24L82 51L66 78H35L19 51Z" fill={wash} strokeWidth={1.8}/>
      <circle cx="50.5" cy="51" r="20" fill={paper}/>
      <circle cx="50.5" cy="51" r="15" stroke={pencil} strokeDasharray="5 3" strokeWidth={1}/>
      <path d="M37 51H64M50.5 38V64" stroke={pencil} strokeWidth={1}/>
      <Label x={51} y={103}>21 N·m</Label>
      <path d="M23 132H78M23 164H78M42 132V164M59 132V164M37 126H64V132H37ZM37 164H64V170H37Z" fill={wash}/>
      <Arrow x1={50.5} y1={126} x2={50.5} y2={111} stroke={oxide} size={6}/>
      <Arrow x1={50.5} y1={170} x2={50.5} y2={185} stroke={oxide} size={6}/>
      <Label x={224} y={32}>nut factor K</Label>
      <Label x={224} y={122}>external pull</Label>
      {[52,143].map((y,i)=><g key={y} stroke={i?oxide:ink}>
        <Line x1={125} x2={323} y1={y} y2={y} strokeWidth={2}/>
        {[125,323].map(x=><g key={x}>
          <Line x1={x} x2={x} y1={y-8} y2={y+8}/>
          <Label x={x} y={y+30} fill={i?oxide:ink}>{i?(x===125?'2 kN':'14 kN'):(x===125?'0.16':'0.24')}</Label>
        </g>)}
      </g>)}
    </Plate>,
    comparison: () => <Plate
      caption="At one point on the tie, 40 sin θ and 30 cos θ MPa act along the same axis as a steady tensile stress of 90 MPa. The plots share one phase axis. Use 100 MPa endurance strength and 400 MPa ultimate strength to check the 0.80 limit.">
      <Label x={195} y={19}>added stress (MPa)</Label>
      {[112,167.2,222.4,277.6,332.8].map(x=><Line key={x} x1={x} x2={x} y1={30} y2={164} stroke={pencil} strokeWidth={.9} strokeDasharray="5 4"/>)}
      <Pulse sine base={61}/>
      <Pulse sine={false} base={133}/>
      <Label x={112} y={182}>0</Label><Label x={167.2} y={182}>π/2</Label>
      <Label x={222.4} y={182}>π</Label><Label x={277.6} y={182}>3π/2</Label>
      <Label x={332.8} y={182}>2π</Label>
    </Plate>,
  },
} satisfies PlateChapter
