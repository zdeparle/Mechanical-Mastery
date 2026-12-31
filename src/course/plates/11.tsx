import {Plate, Label, Line, Arrow, Dim, paper, wash, ink, oxide, pencil, type PlateChapter} from './pen'

/** Equal pitches along a fin or a section line are illustrative. Neither
 * the count of drawn fins nor the apparent joint thickness is input data. */
function Hatch({x,y,count,size,step=8}:{x:number,y:number,count:number,size:number,step?:number}) {
  return <g transform={'translate('+x+' '+y+')'} stroke={pencil} strokeWidth={.85}>
    {Array.from({length:count},(_,i)=><Line key={i} x1={i*step} y1={size} x2={i*step+size} y2={0}/>)}
  </g>
}
function Link({x,strap=false}:{x:number,strap?:boolean}) {
  return <g transform={'translate('+x+' 0)'}>
    <path d="M0 63V78L-9 83L9 91L-9 99L9 107L-9 115L0 120V136" stroke={strap?oxide:ink} strokeWidth={2}/>
    <Label x={17} y={104} textAnchor="start" fill={strap?oxide:ink}>{strap?'1 K/W':'2 K/W'}</Label>
  </g>
}
function Blower() {
  return <g transform="translate(49 91)">
    <rect x="-35" y="-35" width="70" height="70" rx="7" fill={wash}/>
    <circle r="31" fill={paper}/>
    {[0,72,144,216,288].map(a=><path key={a} d="M-4 -5C-4 -21 9 -30 18 -19Q22 -13 11 -14Q3 -14 5 -4Z"
      fill={wash} transform={'rotate('+a+')'}/>)}
    <circle r="7.5" fill={paper}/>
    <circle r="2.4" fill={ink}/>
  </g>
}
function AirSink({x}:{x:number}) {
  return <g transform={'translate('+x+' 0)'}>
    {[0,1,2].map(i=><rect key={i} y={80+i*13} width="88" height="4" fill={paper}/>)}
    <path d="M0 119H88V129H0Z" fill={wash}/>
    <rect x="14" y="129" width="60" height="28" rx="2" fill={paper}/>
    <Label x={44} y={148}>24 W</Label>
    <Arrow x1={44} y1={182} x2={44} y2={158} stroke={oxide} strokeWidth={1.8}/>
    <Label x={44} y={51}>2 W/K</Label>
  </g>
}
function Face({x,insulated=false}:{x:number,insulated?:boolean}) {
  return <g transform={'translate('+x+' 0)'}>
    <rect x="-16" y="58" width="32" height="83" fill={wash} strokeWidth={1.85}/>
    <path d="M-16 49V23M16 49V23" strokeWidth={1} stroke={pencil}/>
    <Dim x1={-16} y1={43} x2={16} y2={43} dy={-26}>8 mm</Dim>
    {insulated&&<>
      <rect x="16" y="58" width="23" height="83" fill={paper}/>
      <g transform="translate(39 60) rotate(90)"><Hatch x={0} y={0} count={8} size={23}/></g>
    </>}
    {[-1,1].map(s=>insulated&&s===1?null:<g key={s}>
      {[35,53].map(u=><Arrow key={u} x1={u*s} y1={134} x2={u*s} y2={65} stroke={oxide}/>)}
    </g>)}
    <Label x={0} y={167}>{insulated?'pad on right':'both faces in air'}</Label>
  </g>
}

export default {
  '11-01': {
    example: () => <Plate
      caption="A 28 W module conducts heat through a 1.8 mm pad of area 80 cm² and conductivity 1.5 W/(m·K). The pressed joint adds 0.35 K/W in series. The sink stays at 39 °C. The section exaggerates the pad thickness.">
      <path d="M27 48V21Q27 16 32 16H166Q171 16 171 21V48Z" fill={wash}/>
      <path d="M38 16V10H56V16M144 16V10H162V16" strokeWidth={1.3}/>
      <Label x={99} y={37}>28 W module</Label>
      <rect x="27" y="48" width="144" height="37" fill={paper}/>
      <Hatch x={27} y={48} count={14} size={37}/>
      <path d="M15 88H183V119H15Z" fill={wash}/>
      {Array.from({length:8},(_,i)=><path key={i} d={'M'+(20+i*21)+' 119v56h10v-56'} fill={wash}/>)}
      <path d="M27 86.5H171" stroke={oxide} strokeWidth={3.3}/>
      <Arrow x1={99} y1={50} x2={99} y2={83} stroke={paper} strokeWidth={6}/>
      <Arrow x1={99} y1={50} x2={99} y2={83} stroke={oxide} strokeWidth={2.5} size={10}/>
      <Label x={99} y={109}>sink · 39 °C</Label>
      <path d="M176 48H208M176 85H208" stroke={pencil} strokeWidth={1}/>
      <Dim x1={196} y1={48} x2={196} y2={85} dx={49}>1.8 mm</Dim>
      <Label x={267} y={25}>pad · 80 cm²</Label>
      <Label x={267} y={103}>1.5 W/(m·K)</Label>
      <path d="M167 87L218 132H247" stroke={oxide}/>
      <Label x={274} y={137} fill={oxide}>joint</Label>
      <Label x={273} y={163} fill={oxide}>0.35 K/W</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The controller dissipates 12 W. One path leads to a 30 °C plate through 2 K/W. The proposed copper strap connects the same controller to a 60 °C motor housing through 1 K/W. The controller limit is 56 °C.">
      <Arrow x1={180} y1={8} x2={180} y2={35} stroke={oxide} strokeWidth={2}/>
      <Label x={194} y={22} textAnchor="start" fill={oxide}>12 W</Label>
      <rect x="96" y="36" width="168" height="27" fill={wash} rx="2"/>
      <Label x={180} y={55}>controller</Label>
      <path d="M96 49H63V63" strokeWidth={1.7}/>
      <Link x={63}/><Link x={244} strap/>
      <Label x={169} y={86} fill={oxide}>strap</Label>
      <path d="M192 81H211L235 99" stroke={oxide} strokeWidth={1}/>
      <rect x="11" y="136" width="127" height="36" fill={wash}/>
      <Hatch x={11} y={164} count={15} size={8}/>
      <Label x={74} y={156}>plate · 30 °C</Label>
      <path d="M199 173V148Q199 136 211 136H341V173Z" fill={wash}/>
      <path d="M209 167H336M211 136V129H235V136" stroke={pencil} strokeWidth={1.1}/>
      <Label x={270} y={158}>motor · 60 °C</Label>
    </Plate>,
  },
  '11-02': {
    example: () => <Plate
      caption="A fan moves 31 °C air through the fins. The exposed base covers 200 cm². The fins add 650 cm² with efficiency 65%. The enclosure supplies 26 W, and h is 28 W/(m²·K).">
      <Blower/>
      <Label x={49} y={39}>31 °C</Label>
      <Label x={49} y={151}>air</Label>
      <rect x="140" y="42" width="185" height="99" fill={wash} rx="2"/>
      {[42,65,88,111,134].map(y=><g key={y}>
        <rect x="134" y={y} width="197" height="7" fill={paper}/>
        <path d={'M139 '+(y+4)+'h187'} stroke={pencil} strokeWidth={.85}/>
      </g>)}
      {[57,80,103,126].map(y=><Arrow key={y} x1={91} y1={y} x2={162} y2={y} stroke={oxide}/>)}
      <Label x={228} y={23}>fins · 650 cm² at 65%</Label>
      <path d="M298 29V42M280 126L302 158H290" stroke={pencil} strokeWidth={1}/>
      <circle cx="280" cy="126" r="2.8" fill={ink}/>
      <Label x={239} y={180}>base · 200 cm²</Label>
      <Label x={201} y={108} halo>26 W</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Air at 22 °C flows through the front sink and then the rear sink at 0.004 kg/s. It mixes between stages. Each module supplies 24 W through a sink rated 2 W/K relative to its own inlet. Use cₚ = 1,000 J/(kg·K) and a 38 °C base limit.">
      <Label x={109} y={23}>front</Label>
      <Label x={264} y={23}>rear</Label>
      <path d="M13 67H348M13 119H348" strokeWidth={1.8}/>
      <AirSink x={65}/><AirSink x={220}/>
      <Arrow x1={8} y1={93} x2={54} y2={93} stroke={oxide} strokeWidth={2}/>
      <Arrow x1={314} y1={93} x2={350} y2={93} stroke={oxide} strokeWidth={2}/>
      <Label x={32} y={56}>22 °C</Label>
      <path d="M158 81C179 81 187 106 211 106M158 105C181 105 187 80 211 80" stroke={oxide}/>
      <Arrow x1={199} y1={83} x2={215} y2={80} stroke={oxide}/>
      <Arrow x1={199} y1={103} x2={215} y2={106} stroke={oxide}/>
      <Label x={185} y={143}>mix</Label>
      <Label x={185} y={171}>0.004 kg/s</Label>
    </Plate>,
  },
  '11-03': {
    example: () => <Plate
      caption="A 350 cm² case at 45 °C sees the same black wall at 92 °C in every direction. Its emissivity is 0.75. The arrows mark emission and absorption separately. Their lengths do not represent rates.">
      <rect x="14" y="13" width="332" height="164" rx="27" fill={wash} strokeWidth={1.2}/>
      <rect x="22" y="21" width="316" height="148" rx="20" fill={paper} strokeWidth={2.7}/>
      <Label x={180} y={45}>black enclosure · 92 °C</Label>
      <rect x="102" y="74" width="156" height="82" rx="9" fill={wash} strokeWidth={1.8}/>
      <path d="M115 74V66H141V74M218 74V66H244V74M112 144H248" stroke={pencil} strokeWidth={1.3}/>
      <Label x={180} y={100}>case · 45 °C</Label>
      <Label x={180} y={127}>350 cm² · ε = 0.75</Label>
      <Arrow x1={23} y1={84} x2={102} y2={117} stroke={oxide} strokeWidth={2}/>
      <Arrow x1={258} y1={117} x2={337} y2={84} strokeWidth={2}/>
      <Label x={61} y={72} fill={oxide}>absorbs</Label>
      <Label x={298} y={72}>emits</Label>
    </Plate>,
    comparison: () => <Plate
      caption="One face of a black coupon at 350 K has area 0.040 m². It sees a 450 K black window and a 290 K black lining in vacuum. The shaded sector shows the window’s 25% share of the radiation leaving the face. It is a view factor, independent of the sketch’s scale.">
      <path d="M76 39H16V152H201V39H141" strokeWidth={3}/>
      <path d="M76 36H141V43H76Z" fill={wash} stroke={oxide} strokeWidth={2.1}/>
      <Label x={109} y={22} fill={oxide}>window · 450 K</Label>
      <Label x={109} y={68}>vacuum</Label>
      <rect x="66" y="127" width="85" height="10" fill={wash}/>
      <path d="M65 126H152" strokeWidth={2.9}/>
      <Label x={108} y={111}>350 K</Label>
      <path d="M66 125L32 79M151 125L191 79" stroke={pencil} strokeDasharray="4 4"/>
      <Label x={109} y={177}>lining · 290 K</Label>
      <Label x={279} y={36}>window view</Label>
      <circle cx="280" cy="95" r="43" fill={paper}/>
      <path d="M280 95V52A43 43 0 0 1 323 95Z" stroke={oxide} fill={wash} strokeWidth={2}/>
      {[4,13,22,31,40,49,58].map(k=>{
        const s=Math.sqrt(2*43**2-k**2),lo=Math.max(0,(k-s)/2),hi=k-lo
        return <Line key={k} x1={280+lo} y1={95-hi} x2={280+hi} y2={95-lo} stroke={oxide} strokeWidth={.85}/>
      })}
      <Label x={280} y={167} fill={oxide}>25%</Label>
    </Plate>,
  },
  '11-04': {
    example: () => <Plate
      caption="At time zero a 72 °C camera enters 24 °C air. The 60 J/K body still receives 12 W. Air cools 200 cm² of exposed base and 500 cm² of fins at 80% efficiency. Use h = 25 W/(m²·K), with no radiation. The record ends after 80 s.">
      <Label x={74} y={22} fill={oxide}>12 W</Label>
      <Arrow x1={104} y1={17} x2={151} y2={17} stroke={oxide} strokeWidth={1.8}/>
      <path d="M106 38H144L153 8H211L224 38H253Q262 38 262 47V134H106Z" fill={wash} strokeWidth={2}/>
      <path d="M162 16H204V30H162Z" fill={paper}/>
      <path d="M106 58H70L58 49H18V123H58L70 114H106Z" fill={wash} strokeWidth={1.9}/>
      <path d="M27 50V122M56 50V122M71 59V113M96 59V113" strokeWidth={1.2}/>
      {Array.from({length:6},(_,i)=><Line key={i} x1={31+4*i} y1={53} x2={31+4*i} y2={119} stroke={pencil} strokeWidth={.95}/>)}
      <rect x="120" y="53" width="127" height="66" rx="4" fill={paper}/>
      <Label x={183} y={79}>start · 72 °C</Label>
      <Label x={183} y={103}>60 J/K</Label>
      {[49,64,79,94,109,124].map(y=><rect key={y} x="262" y={y} width="41" height="6" fill={wash}/>)}
      <Arrow x1={327} y1={134} x2={327} y2={42} stroke={oxide} strokeWidth={1.9}/>
      <Label x={305} y={24}>24 °C air</Label>
      <path d="M26 156V176M330 156V176" strokeWidth={1.2}/>
      <Dim x1={26} y1={166} x2={330} y2={166}>80 s</Dim>
    </Plate>,
    comparison: () => <Plate
      caption="The same 8 mm plate is shown free and with an insulating pad on its right face. Each face in contact with air has h = 60 W/(m²·K). Conductivity is 4 W/(m·K). Ignore the narrow edges, radiation and internal heating.">
      <Face x={88}/><Face x={269} insulated/>
      <Line x1={180} y1={15} x2={180} y2={174} stroke={pencil} strokeDasharray="5 5" strokeWidth={.95}/>
    </Plate>,
  },
} satisfies PlateChapter
