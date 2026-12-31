import {Plate, Label, Arrow, Dim, paper, wash, ink, oxide, pencil, type PlateChapter} from './pen'

function Tank({x,y,w,h,level,lid=false}:{x:number,y:number,w:number,h:number,level:number,lid?:boolean}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <rect x="4" y={level} width={w-8} height={h-level-4} fill={wash} stroke="none"/>
    <path d={'M0 0V'+h+'H'+w+'V0h-5V'+(h-5)+'H5V0Z'} fill={paper}/>
    <path d={'M5 '+level+'H'+(w-5)} stroke={oxide} strokeWidth={1.8}/>
    <path d={'M14 '+(level+5)+'h20M19 '+(level+9)+'h10'} stroke={pencil} strokeWidth={.95}/>
    {lid&&<path d={'M-4 -5H'+(w+4)+'V2H-4Z'} fill={wash}/>}
  </g>
}
function Gauge({x,y}:{x:number,y:number}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <circle r="20" fill={paper} strokeWidth={1.8}/>
    <circle r="16.5" stroke={pencil} strokeWidth={1}/>
    {[-60,-30,0,30,60].map(a=><path key={a} d="M0 -16V-13" transform={'rotate('+a+')'} strokeWidth={1}/>)}
    <Label x={0} y={7}>p</Label>
  </g>
}
function Pump({x,y,angle=0}:{x:number,y:number,angle?:number}) {
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    <circle r="17" fill={paper} strokeWidth={1.9}/>
    <path d="M-8 -12L15 0L-8 12Z" fill={wash}/>
  </g>
}
function Probe({x,y}:{x:number,y:number}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <path d="M0 -50V-12Q0 -3 -9 -3H-27V3H-9Q6 3 6 -12V-50" fill={paper}/>
    <path d="M-26 -2V2" stroke={oxide} strokeWidth={1.6}/>
    <circle cx="-12" cy="-3" r="1.7" stroke={oxide} fill={oxide}/>
  </g>
}

export default {
  '10-01': {
    example: () => <Plate
      caption="The tap is 1.65 m below the liquid surface. Coolant density is 930 kg/m³. The gas trapped above it is at −5.5 kPa relative to a 101.325 kPa room. Use g = 9.81 m/s². The level instrument assumes a vented tank.">
      <Tank x={88} y={24} w={172} h={150} level={45} lid/>
      <Label x={174} y={53}>−5.5 kPa gauge</Label>
      <Label x={174} y={120}>930 kg/m³</Label>
      <path d="M83 69H14M83 148H14" stroke={pencil} strokeWidth={1}/>
      <Dim x1={48} y1={69} x2={48} y2={148}>1.65 m</Dim>
      <path d="M255 145H300V151H255" fill={wash}/>
      <Gauge x={320} y={148}/>
      <path d="M269 145L284 110H304" stroke={pencil} strokeWidth={1.1}/>
      <Label x={322} y={115}>tap</Label>
      <Label x={307} y={53} fill={pencil}>room</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The vented water surface is at room pressure. A full water line runs from the wall tap down another 0.75 m to a gauge reading 24.525 kPa above room pressure. The sketch leaves tap depth h to be determined. Use 1,000 kg/m³ and g = 9.81 m/s² to test the 2 m requirement.">
      <Tank x={21} y={20} w={134} h={149} level={28}/>
      <Label x={90} y={23}>vented</Label><Label x={89} y={124}>water</Label>
      <path d="M151 98H248V142H291V148H242V104H151" fill={wash}/>
      <path d="M159 48H217M159 101H214M221 145H278" stroke={pencil} strokeWidth={1} strokeDasharray="5 3"/>
      <Dim x1={190} y1={48} x2={190} y2={101}>h</Dim>
      <Arrow x1={212} y1={101} x2={212} y2={145} double size={7} stroke={pencil}/>
      <path d="M212 124H185V154" stroke={pencil} strokeWidth={1}/>
      <Label x={186} y={177}>0.75 m</Label>
      <path d="M154 101L127 78" stroke={pencil} strokeWidth={1.1}/>
      <Label x={120} y={72}>tap</Label>
      <Gauge x={311} y={145}/>
      <Label x={286} y={42}>24.525 kPa</Label>
      <path d="M312 51V124" stroke={pencil} strokeWidth={1}/>
    </Plate>,
  },
  '10-02': {
    example: () => <Plate
      caption="A controlled split sends 37% of 15.5 L/min through hose A. The circles show the 12 mm bore of A and the 18 mm bore of B to the same scale. The water fills both hoses and the junction stores no water.">
      <path d="M13 81H117V46Q117 30 133 30H248V54H145V121H248V157H128Q112 157 112 141V109H13" fill={wash} strokeWidth={1.85}/>
      <path d="M13 86H121V46Q121 35 133 35H248M13 104H117V139Q117 152 129 152H248" stroke={pencil} strokeWidth={.85}/>
      <Arrow x1={26} y1={95} x2={94} y2={95} stroke={oxide} strokeWidth={1.85}/>
      <Arrow x1={167} y1={42} x2={228} y2={42} stroke={oxide}/>
      <Arrow x1={167} y1={139} x2={228} y2={139} stroke={oxide}/>
      <Label x={60} y={69}>15.5 L/min</Label>
      <Label x={198} y={21}>A · 37%</Label><Label x={198} y={181}>B</Label>
      {[42,139].map((y,i)=><g key={y}>
        <circle cx="292" cy={y} r={i?22:16} fill={wash}/>
        <circle cx="292" cy={y} r={i?18:12} fill={paper}/>
        <path d={'M285 '+y+'h14M292 '+(y-7)+'v14'} stroke={pencil} strokeWidth={.85}/>
        <Label x={292} y={i?109:81}>{i?'18 mm':'12 mm'}</Label>
      </g>)}
    </Plate>,
    comparison: () => <Plate
      caption="Look into the 0.040 m² opening from the exhaust side. Dots mark air coming toward you at 3 m/s over three quarters of the area. The cross marks air going in at 1 m/s through the remaining quarter. The required net exhaust is 0.090 m³/s.">
      <Label x={180} y={21}>opening · 0.040 m²</Label>
      <rect x="30" y="38" width="300" height="82" fill={wash} strokeWidth={1.9}/>
      <rect x="36" y="44" width="288" height="70" fill={paper}/>
      <rect x="252" y="44" width="72" height="70" fill={wash}/>
      <path d="M108 44V114M180 44V114" stroke={pencil} strokeWidth={1.1} strokeDasharray="5 4"/>
      {[72,144,216,288].map((x,i)=><g key={x} transform={'translate('+x+' 79)'} stroke={i===3?ink:oxide}>
        <circle r="14" strokeWidth={1.9}/>
        {i===3?<path d="M-10 -10L10 10M-10 10L10 -10" strokeWidth={1.8}/>:<circle r="3.5" fill={oxide}/>}
      </g>)}
      <path d="M36 127V139H252V127M260 139H324V127" stroke={pencil} strokeWidth={1.1}/>
      <Label x={144} y={166} fill={oxide}>out · 3 m/s</Label>
      <Label x={288} y={166}>in · 1 m/s</Label>
    </Plate>,
  },
  '10-03': {
    example: () => <Plate
      caption="Both free surfaces are vented. A pump lifts water 0.8 m through 9 m of 18 mm bore pipe at 1.5 L/min. The combined fitting coefficient is 5. Use water density 1,000 kg/m³, kinematic viscosity 10⁻⁶&#160;m²/s and g = 9.81 m/s².">
      <Tank x={12} y={96} w={92} h={80} level={21}/>
      <Tank x={249} y={22} w={96} h={68} level={23}/>
      <path d="M99 145H226V69H254V79H236V155H99" fill={paper} strokeWidth={1.75}/>
      <path d="M101 150H231V74H253" stroke={pencil} strokeWidth={.8} strokeDasharray="7 4"/>
      <Pump x={148} y={150}/>
      <Arrow x1={189} y1={150} x2={214} y2={150} stroke={oxide}/>
      <Arrow x1={231} y1={121} x2={231} y2={91} stroke={oxide}/>
      <path d="M112 117H207M140 45H245" stroke={pencil} strokeDasharray="6 4" strokeWidth={1}/>
      <Dim x1={165} y1={45} x2={165} y2={117}>0.8 m</Dim>
      <Label x={84} y={27}>9 m · 18 mm bore</Label>
      <Label x={66} y={56}>ΣK = 5</Label>
      <Label x={290} y={145}>1.5 L/min</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Two probes face upstream at the same elevation. Each pair lists static then stagnation pressure, both gauge. Upstream they read 120 and 122 kPa. Downstream they read 108 and 120 kPa. The water density is 1,000 kg/m³ and the loss allowance is 3 kPa.">
      <Label x={86} y={21}>120 / 122 kPa</Label>
      <Label x={283} y={21}>108 / 120 kPa</Label>
      <path d="M12 56H126C166 56 183 74 220 74H348V126H220C183 126 166 144 126 144H12" fill={wash} strokeWidth={1.8}/>
      <path d="M12 50H126C166 50 183 68 220 68H348M12 150H126C166 150 183 132 220 132H348" strokeWidth={1.2}/>
      <path d="M20 100H340" stroke={pencil} strokeWidth={.85} strokeDasharray="11 4 2 4"/>
      <Probe x={94} y={100}/><Probe x={294} y={100}/>
      <path d="M94 50V32M100 50V32M294 50V32M300 50V32" strokeWidth={1.3}/>
      <Arrow x1={16} y1={100} x2={55} y2={100} stroke={oxide}/>
      <Arrow x1={169} y1={100} x2={212} y2={100} stroke={oxide}/>
      <Label x={180} y={177}>static / stagnation</Label>
    </Plate>,
  },
  '10-04': {
    example: () => <Plate
      caption="The pump runs at 90% speed and 65% efficiency. The common resistance is 0.015, the two coolers have 0.16 and 0.36, and the fully open bypass has 0.18, all in m/(L/min)². The valve admits 25% of full bypass conductance. All three branches share the same two junctions.">
      <path d="M29 87V19H83V139M83 139H316V19H83M316 139V174H235M107 174H29V106" strokeWidth={1.85}/>
      <path d="M83 79H316" strokeWidth={1.85}/>
      <Pump x={29} y={96} angle={-90}/>
      <Label x={40} y={55} textAnchor="start" fill={pencil}>90%</Label>
      {[19,79,139].map((y,i)=><g key={i}>
        <circle cx="83" cy={y} r="2.9" fill={ink}/><circle cx="316" cy={y} r="2.9" fill={ink}/>
        <Arrow x1={90} y1={y} x2={116} y2={y} stroke={oxide}/>
        <rect x="126" y={y-14} width="113" height="28" rx="3" fill={wash}/>
        <Label x={182.5} y={y+5}>{['A · 0.16','B · 0.36','full · 0.18'][i]}</Label>
      </g>)}
      <path d="M256 128L282 150V128L256 150ZM269 139V114M258 114H280" fill={paper} strokeWidth={1.8}/>
      <Label x={269} y={104} fill={oxide}>25%</Label>
      <Arrow x1={298} y1={174} x2={264} y2={174} stroke={oxide}/>
      <Label x={171} y={179} halo>common · 0.015</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The pump supplies 20s² − 0.05Q² meters of head at speed fraction s. The line requires 8 + 0.07Q² meters between two open tanks. The sketches show each curve separately. Check the 6 L/min target at s = 0.75.">
      <Label x={89} y={23}>pump</Label>
      <Label x={271} y={23}>line</Label>
      {[17,198].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
        <Arrow x1={12} y1={141} x2={12} y2={42}/>
        <Arrow x1={12} y1={141} x2={151} y2={141}/>
        <Label x={23} y={45}>H</Label><Label x={144} y={130}>Q</Label>
        <path d={i?'M12 93Q69 93 126 51':'M12 73.5Q69 73.5 126 103.5'} stroke={i?ink:oxide} strokeWidth={2.35}/>
        <Label x={82} y={174}>{i?'8 + 0.07Q²':'20s² − 0.05Q²'}</Label>
      </g>)}
      <Label x={103} y={60} fill={oxide}>s = 0.75</Label>
    </Plate>,
  },
} satisfies PlateChapter
