import {Arrow,Dim,Label,Line,Plate,ink,oxide,paper,pencil,wash,type PlateChapter} from './pen'
import {Joint} from './supports'

function Gauge(){
  return <Plate height={204} caption="Two marks start 175 mm apart on a coupon of original area 75 mm². At 9.0 kN tension they are 175.21 mm apart. Their motion is enlarged.">
    <path d="M59 49H81Q92 49 99 60T117 71H243Q254 71 261 60T279 49H301V115H279Q268 115 261 104T243 93H117Q106 93 99 104T81 115H59Z" fill={wash} strokeWidth={1.8}/>
    <path d="M67 53V111M72 53V111M288 53V111M293 53V111" strokeWidth="1"/>
    <path d="M117 72V92M243 72V92" stroke={oxide} strokeWidth={2.6}/>
    <path d="M117 21V66M243 21V66M117 99V156M243 99V156" strokeDasharray="4 4" strokeWidth=".9"/>
    <Dim x1={117} x2={243} y1={30} y2={30}>175 mm</Dim>
    <Label x={180} y={57}>Original</Label>
    <Arrow x1={58} x2={10} y1={82} y2={82} strokeWidth={2.5}/>
    <Arrow x1={302} x2={350} y1={82} y2={82} strokeWidth={2.5}/>
    <Label x={36} y={39}>9.0 kN</Label><Label x={324} y={39}>9.0 kN</Label>
    <Label x={180} y={87}>75 mm²</Label>
    <path d="M77 132H283V154H77Z" fill={wash}/>
    <path d="M107 133V154M253 133V154" stroke={oxide} strokeWidth={2.6}/>
    <Label x={180} y={148}>Loaded</Label>
    <path d="M107 159V191M253 159V191" strokeWidth="1"/>
    <Dim x1={107} x2={253} y1={180} y2={180} stroke={oxide}>175.21 mm</Dim>
  </Plate>
}

function Sections(){
  return <Plate caption="An 84 mm link has two sections joined without slip. The first 63 mm reads 900 microstrain. The full extension is 0.1008 mm. Each section must stay within 1,900 microstrain.">
    <path d="M34 75H326V105H34Z" fill={wash} strokeWidth={1.8}/>
    <path d="M253 75H326V105H253Z" fill={paper} stroke={oxide} strokeWidth={2}/>
    {Array.from({length:6},(_,i)=><path key={i} d={`M${258+11*i} 104l11 -28`} stroke={oxide} strokeWidth=".9"/>)}
    <path d="M34 42V71M253 42V71M326 42V71M34 109V143M326 109V143" strokeWidth="1"/>
    <Dim x1={34} x2={253} y1={52} y2={52}>63 mm</Dim>
    <Dim x1={253} x2={326} y1={52} y2={52} stroke={oxide}>?</Dim>
    <Dim x1={34} x2={326} y1={133} y2={133}>84 mm</Dim>
    <Label x={144} y={96}>900 microstrain</Label>
    <Label x={180} y={23}>Limit per section 1,900 microstrain</Label>
    <Label x={180} y={173}>Total extension 0.1008 mm</Label>
  </Plate>
}

function Unload(){
  // 720 px per unit of percent strain and 0.4 px/MPa. The outgoing branch
  // is parallel to the incoming line. The intercept is left for the reader.
  return <Plate height={220} caption="A 180 mm gauge with E = 150 GPa yields at 270 MPa and reaches 0.32% strain. The load returns to zero along a line parallel to the first ramp. Read the strain where that line meets the horizontal axis.">
    <Arrow x1={57} y1={176} x2={57} y2={10}/>
    <Arrow x1={48} y1={161} x2={346} y2={161}/>
    <path d="M57 53H186.6M287.4 53V161" strokeDasharray="4 5" strokeWidth="1"/>
    <path d="M57 161L186.6 53H287.4" strokeWidth="2.5"/>
    <path d="M287.4 53L157.8 161" stroke={oxide} strokeWidth="2.5" strokeDasharray="7 4"/>
    <Arrow x1={257.4} x2={219} y1={78} y2={110} stroke={oxide} strokeWidth={1.2} size={10}/>
    <circle cx={287.4} cy={53} r={3.8} fill={paper}/>
    <Label x={47} y={58} textAnchor="end">270</Label>
    <Label x={75} y={24} textAnchor="start">Stress (MPa)</Label>
    <Label x={311} y={31}>180 mm</Label>
    <Label x={101} y={86}>150 GPa</Label>
    <Label x={247} y={136} fill={oxide}>Unload</Label>
    <Label x={47} y={184}>0</Label><Label x={158} y={181} fill={oxide}>?</Label><Label x={287} y={181}>0.32</Label>
    <Label x={225} y={207}>Strain (%)</Label>
  </Plate>
}

function Repeat(){
  return <Plate caption="The first pull reaches 0.42% tensile strain before full unloading. The second reaches 0.35% on the same original gauge. The material has E = 120 GPa and a flat 264 MPa yield plateau.">
    <Label x={180} y={21}>E = 120 GPa   ·   Yield 264 MPa</Label>
    <path d="M31 37V150M311 56V148" strokeDasharray="4 4" stroke={pencil} strokeWidth="1"/>
    <Line x1={31} x2={336} y1={140} y2={140}/>
    <path d="M31 50H311M31 103H264.333" strokeWidth="2" stroke={pencil}/>
    <circle cx={311} cy={50} r={5} fill={ink}/>
    <circle cx={264.333} cy={103} r={5} fill={paper} stroke={oxide} strokeWidth={2.5}/>
    <path d="M264.333 110V140" strokeDasharray="4 4" stroke={oxide}/>
    <Label x={117} y={72}>First peak</Label>
    <Label x={117} y={126} fill={oxide}>Second peak</Label>
    <Label x={311} y={74} halo>0.42%</Label>
    <Label x={304} y={109} fill={oxide} halo>0.35%</Label>
    <Label x={32} y={166}>0</Label>
    <Label x={190} y={167}>Strain from original marks</Label>
  </Plate>
}

function Wall(){
  return <g>
    <path d="M31 27V161" strokeWidth={2}/>
    {Array.from({length:14},(_,i)=><path key={i} d={`M31 ${30+9.5*i}l-11 9`} strokeWidth="1"/>)}
  </g>
}

function Slot(){
  return <Plate height={225} caption="Two 600 mm ties pull a guided plate. A has area 90 mm² and E = 200 GPa. B has area 180 mm² and E = 70 GPa. The plate pin travels 0.06 mm along B’s slot before contact. The applied load is 6.90 kN. Clearance is enlarged.">
    <Wall/>
    <path d="M220 26H247V160H220Z" fill={wash} strokeWidth={1.8}/>
    <path d="M208 22H259M208 165H259" strokeWidth={2}/>
    <path d="M31 49H233Q241 49 241 57T233 65H31Z" fill={paper}/>
    <path d="M31 114H271Q283 114 283 126T271 138H31Z" fill={paper}/>
    <rect x={227} y={119} width={50} height={14} rx={7} stroke={oxide} strokeWidth={2}/>
    <Joint x={234} y={57}/><Joint x={234} y={126}/>
    <Arrow x1={247} y1={92} x2={337} y2={92} strokeWidth={2.4} stroke={oxide}/>
    <Label x={293} y={78} fill={oxide}>6.90 kN</Label>
    <Label x={122} y={39}>A   90 mm², 200 GPa</Label>
    <Label x={122} y={106}>B   180 mm², 70 GPa</Label>
    <path d="M258 126L286 151H313" stroke={oxide} strokeWidth="1"/>
    <Label x={307} y={172} fill={oxide}>0.06 mm</Label>
    <path d="M31 169V205M234 171V205" strokeWidth="1"/>
    <Dim x1={31} x2={234} y1={195} y2={195}>600 mm</Dim>
  </Plate>
}

function Thermal(){
  return <Plate height={214} caption="Free heating would extend A by 0.153 mm and B by 0.045 mm. Their stiffnesses are 11 and 22 kN/mm. The actual rods remain attached to one guided plate with no external pull. Dashed ends show hypothetical free growth, enlarged.">
    <Wall/>
    <path d="M175 32H193V168H175Z" fill={wash} strokeWidth={1.8}/>
    <path d="M31 51H184V65H31ZM31 121H184V135H31Z" fill={paper}/>
    <path d="M184 51H306V65H184M184 121H219.8824V135H184" stroke={oxide} strokeDasharray="4 3" strokeWidth={2}/>
    <Label x={98} y={39}>A   11 kN/mm</Label>
    <Label x={98} y={109}>B   22 kN/mm</Label>
    <Label x={255} y={36} fill={oxide}>0.153 mm</Label>
    <Label x={277} y={133} fill={oxide}>0.045 mm</Label>
    <path d="M184 18V27M184 72V116M184 143V187" strokeDasharray="3 3" strokeWidth="1"/>
    <Arrow x1={185} x2={260} y1={95} y2={95} strokeWidth={1.6}/>
    <Label x={282} y={100}>x</Label>
    <Label x={184} y={204}>Initial plate position</Label>
  </Plate>
}

function Shaft(){
  return <Plate height={230} caption="The annular section has a 25 mm outside diameter and a 15 mm bore. The active length is 0.95 m, torque 120 N·m and shear modulus 75 GPa. Check 65 MPa peak shear and 2° angular lag separately.">
    <circle cx={80} cy={94} r={55} fill={wash} strokeWidth={2}/>
    <circle cx={80} cy={94} r={33} fill={paper} strokeWidth={1.9}/>
    <path d="M13 94H147M80 28V160" strokeDasharray="8 3 2 3" stroke={pencil} strokeWidth=".9"/>
    <path d="M25 93V22M135 93V22M47 94V170M113 94V170" stroke={pencil} strokeDasharray="3 4" strokeWidth="1"/>
    <Dim x1={25} x2={135} y1={20} y2={20}>25 mm</Dim>
    <Dim x1={47} x2={113} y1={171} y2={171}>15 mm</Dim>
    <path d="M172 71H242L232 89L244 103L236 117H172ZM257 71H311V117H251L259 103L247 89Z" fill={wash}/>
    <path d="M172 80H237M253 80H311M172 108H241M256 108H311" strokeDasharray="4 4" strokeWidth="1"/>
    <ellipse cx="311" cy="94" rx="9" ry="23" fill={paper} strokeWidth="1.8"/>
    <ellipse cx="311" cy="94" rx="5" ry="13.8"/>
    <path d="M270 80C274 36 292 50 292 94S271 150 269 107" stroke={oxide} strokeWidth={2.4}/>
    <path d="M269 103L266 115L274 114Z" fill={oxide} stroke="none"/>
    <Label x={251} y={31} fill={oxide}>120 N·m</Label>
    <Label x={238} y={159}>G = 75 GPa</Label>
    <path d="M172 121V189M311 124V189" strokeWidth="1"/>
    <Dim x1={172} x2={311} y1={182} y2={182}>0.95 m</Dim>
    <Label x={180} y={217}>Limits   ·   65 MPa shear   ·   2° lag</Label>
  </Plate>
}

function Cam({x}:{x:number}){
  return <g transform={`translate(${x} 88)`}>
    <path d="M-13 -15L-9 -40Q0 -56 9 -40L13 -15V32Q0 47 -13 32Z" fill={wash} strokeWidth={2}/>
    <path d="M-8 -13L-5 -38M-8 12V30M8 12V30" strokeWidth="1"/>
    <path d="M-14 -8H14V8H-14Z" fill={paper}/>
  </g>
}
function Cams(){
  return <Plate height={220} caption="The central motor drives a cam 0.40 m to its left at 72 N·m and another 0.60 m to its right at 48 N·m. Both segments have GJ = 2,000 N·m². Each cam may lag the motor by 0.70° at most.">
    <path d="M20 80H340V96H20Z" fill={wash}/>
    <Cam x={50}/><Cam x={310}/>
    <path d="M113 57H195V119H113ZM107 60H113V116H107ZM195 60H201V116H195Z" fill={paper} strokeWidth={2}/>
    {Array.from({length:6},(_,i)=><Line key={i} x1={121} x2={187} y1={66+9*i} y2={66+9*i} strokeWidth={1}/>)}
    <path d="M15 88H345M154 45V160" stroke={pencil} strokeDasharray="7 3 2 3" strokeWidth=".9"/>
    <Label x={51} y={23} fill={oxide}>72 N·m</Label>
    <Label x={154} y={23}>Motor</Label>
    <Label x={307} y={23} fill={oxide}>48 N·m</Label>
    <path d="M50 133V164M310 133V164" strokeWidth="1"/>
    <Dim x1={50} x2={154} y1={151} y2={151}>0.40 m</Dim>
    <Dim x1={154} x2={310} y1={151} y2={151}>0.60 m</Dim>
    <Label x={180} y={195}>GJ = 2,000 N·m²    ·    Limit 0.70°</Label>
  </Plate>
}
export default {
  '05-01':{example:Gauge,comparison:Sections},
  '05-02':{example:Unload,comparison:Repeat},
  '05-03':{example:Slot,comparison:Thermal},
  '05-04':{example:Shaft,comparison:Cams},
} satisfies PlateChapter
