import {Arrow,Dim,Label,Line,Plate,ink,oxide,paper,pencil,wash,type PlateChapter} from './pen'

function EditWindow(){
  return <Plate caption="In the middle two seconds of a 4 s take, the lens starts at −0.75 m, reverses once at −0.10 m and ends at −0.30 m. The tape increases to the right.">
    <Label x={29} y={26} textAnchor="start">1 s</Label>
    <Label x={285} y={26}>Turn</Label>
    <path d="M26 93H336V120H26Z" fill={wash}/>
    {Array.from({length:16},(_,i)=><Line key={i} x1={26+20*i} x2={26+20*i} y1={93} y2={i%2?103:111} strokeWidth={1}/>)}
    <path d="M46 43V134M226 70V134M306 43V134" strokeDasharray="3 4" stroke={pencil}/>
    <Arrow x1={46} y1={42} x2={306} y2={42} strokeWidth={2.4} size={10}/>
    <Arrow x1={306} y1={69} x2={226} y2={69} stroke={oxide} strokeWidth={2.4} size={10}/>
    <circle cx="46" cy="42" r="3.1" fill={paper}/>
    <Label x={199} y={74} fill={oxide}>3 s</Label>
    <Label x={46} y={152}>−0.75</Label>
    <Label x={226} y={152} fill={oxide}>−0.30</Label>
    <Label x={306} y={152}>−0.10</Label>
    <Label x={175} y={178}>Tape mark (m)</Label>
  </Plate>
}

function Insert({x,name,loss,parts,time}:{x:number,name:string,loss:number,parts:number,time:number}){
  return <g transform={`translate(${x} 0)`}>
    <path d="M-69 112L-18 41L33 112" strokeDasharray="4 4" stroke={pencil}/>
    <path d={`M-69 112L${-18-loss*3*51/71} ${41+loss*3}H${-18+loss*3*51/71}L33 112Z`} fill={wash}/>
    <path d={`M${-18-loss*3*51/71} ${41+loss*3}H${-18+loss*3*51/71}`} stroke={oxide} strokeWidth={3}/>
    <circle cx="-18" cy="94" r="11" fill={paper}/><circle cx="-18" cy="94" r="6"/>
    <path d={`M-12 41H62M13 ${41+loss*3}H62`} strokeWidth=".9"/>
    <Arrow x1={50} x2={50} y1={41} y2={41+loss*3} size={6} double strokeWidth={1}/>
    <Label x={56} y={96} fill={oxide}>{loss} µm</Label>
    <Label x={-18} y={24}>Insert {name}</Label>
    <Label x={0} y={139}>{parts} parts in {time} min</Label>
  </g>
}
function Wear(){
  return <Plate caption="The dashed tips show the original cutting edges. A lost 8.4 µm in 12 min over 168 parts. B lost 11.4 µm in 9.5 min over 285 parts. The batch allowance is 9 µm for 200 parts. Wear is enlarged.">
    <Insert x={87} name="A" loss={8.4} parts={168} time={12}/>
    <Insert x={263} name="B" loss={11.4} parts={285} time={9.5}/>
    <Line x1={29} x2={331} y1={153} y2={153} stroke={pencil} strokeWidth={.8}/>
    <Label x={180} y={177}>Allow 9 µm for 200 parts</Label>
  </Plate>
}

function Shutter(){
  return <Plate height={225} caption="Velocity ramps from rest through +0.60, −0.20 and +0.10 m/s at 1, 2 and 3 s, then back to rest at 4 s. The lens reads 0.243, 0.300 and 0.356 m at 0.9, 1.0 and 1.1 s.">
    <Arrow x1={59} x2={348} y1={87} y2={87}/>
    <Arrow x1={64} x2={64} y1={121} y2={10}/>
    <path d="M64 33H129V120M64 105H194M194 105V120M259 78V120M324 87V120" strokeDasharray="3 4" stroke={pencil} strokeWidth="1"/>
    <path d="M64 87L129 33L194 105L259 78L324 87" strokeWidth={2.5}/>
    <path d="M122.5 38.4L129 33L135.5 40.2" stroke={oxide} strokeWidth="3"/>
    <circle cx="129" cy="33" r="4" fill={paper} stroke={oxide} strokeWidth={2.2}/>
    <Label x={53} y={38} textAnchor="end">+0.60</Label>
    <Label x={53} y={91} textAnchor="end">0</Label>
    <Label x={53} y={113} textAnchor="end">−0.20</Label>
    <Label x={218} y={23}>Velocity (m/s)</Label>
    <Label x={268} y={65}>+0.10</Label>
    {[0,1,2,3,4].map(i=><Label key={i} x={64+i*65} y={139} fill={i===1?oxide:ink}>{i} s</Label>)}
    <path d="M20 151H340M125 160V213M235 160V213" strokeWidth=".9" stroke={pencil}/>
    <Label x={70} y={179}>0.9 s</Label><Label x={180} y={179} fill={oxide}>Shutter 1 s</Label>
    <Label x={290} y={179}>1.1 s</Label>
    <Label x={70} y={205}>0.243 m</Label><Label x={180} y={205} fill={oxide}>0.300 m</Label><Label x={290} y={205}>0.356 m</Label>
  </Plate>
}

function Trigger(){
  // A cubic Bézier through x(t) = 6 + 17t³. Its two end derivatives fix
  // the control points, so the secant and both sampled points match exactly.
  const X=(t:number)=>180+380*(t-1),Y=(t:number)=>163-3.1*(6+17*t**3)
  const a=.65,b=1.35,h=(b-a)/3,dy=(t:number)=>-3.1*51*t*t
  const y0=Y(.75),y1=Y(1.25)
  return <Plate caption="The press follows x = 6 + 17t³ in millimeters with t in seconds. The dashed chord joins readings at 0.75 s and 1.25 s, equally far from the 1 s trigger. The limit there is 51.5 mm/s.">
    <Arrow x1={28} y1={148} x2={347} y2={148}/><Arrow x1={34} y1={154} x2={34} y2={11}/>
    <Label x={49} y={25} textAnchor="start">Position (mm)</Label>
    <Label x={49} y={47} textAnchor="start">Limit 51.5 mm/s</Label>
    <path d={`M${X(a)} ${Y(a)} C${X(a+h)} ${Y(a)+h*dy(a)} ${X(b-h)} ${Y(b)-h*dy(b)} ${X(b)} ${Y(b)}`} strokeWidth={2.4}/>
    <path d={`M85 149V${y0}M275 149V${y1}M180 149V${Y(1)}`} strokeDasharray="3 5" strokeWidth="1"/>
    <Line x1={85} y1={y0} x2={275} y2={y1} stroke={oxide} strokeWidth={2} strokeDasharray="6 4"/>
    {[.75,1,1.25].map(t=><circle key={t} cx={X(t)} cy={Y(t)} r={3.8} fill={paper} stroke={t===1?ink:oxide} strokeWidth={2}/>)}
    <Label x={85} y={173}>0.75 s</Label><Label x={180} y={173}>1 s</Label><Label x={275} y={173}>1.25 s</Label>
  </Plate>
}

function Lobes(){
  return <Plate caption="Straight ramps join the velocity readings at 1.5 s intervals. The lens starts and ends at rest, with commands of +0.60, −0.30 and −0.30 m/s. Rightward motion is positive.">
    <path d="M64 96L130 30L196 129H262L328 96Z" fill={wash} stroke="none"/>
    <path d="M64 30H130V148M64 129H196V148M262 129V148M328 96V148" strokeDasharray="4 4" stroke={pencil} strokeWidth="1"/>
    <Arrow x1={59} y1={96} x2={349} y2={96}/><Arrow x1={64} y1={145} x2={64} y2={10}/>
    <path d="M64 96L130 30L196 129H262L328 96" strokeWidth={2.6}/>
    <path d="M130 30L196 129" stroke={oxide} strokeWidth={2.6}/>
    <Label x={54} y={35} textAnchor="end">+0.60</Label>
    <Label x={54} y={101} textAnchor="end">0</Label>
    <Label x={54} y={134} textAnchor="end">−0.30</Label>
    <Label x={254} y={25}>Velocity (m/s)</Label>
    {[0,1.5,3,4.5,6].map((v,i)=><Label key={i} x={64+66*i} y={169}>{v} s</Label>)}
  </Plate>
}

function Vent(){
  return <Plate caption="The vent extends 24 mm from its narrow end. Its full width w = 6 + x²/48 is in millimeters for x in millimeters. The narrow strip has width w and length dx. At least 260 mm² must be open.">
    <path d="M55 57Q151 57 247 9V153Q151 105 55 105Z" strokeWidth={2}/>
    <path d="M151 45Q156 43.75 161 42.37V119.63Q156 118.25 151 117Z" fill={wash} stroke={oxide}/>
    <path d="M40 81H265" strokeDasharray="9 3 2 3" strokeWidth=".9" stroke={pencil}/>
    <path d="M54 57H19M54 105H19M55 111V178M247 158V178" strokeWidth="1"/>
    <Dim x1={30} x2={30} y1={57} y2={105}>6 mm</Dim>
    <Dim x1={55} x2={247} y1={169} y2={169}>24 mm</Dim>
    <Dim x1={156} x2={156} y1={45} y2={117} stroke={oxide}>w</Dim>
    <Arrow x1={55} x2={151} y1={132} y2={132} strokeWidth={1}/>
    <Label x={101} y={137} halo>x</Label>
    <Label x={120} y={22} fill={oxide}>dx</Label>
    <path d="M134 18H156V39" stroke={oxide} strokeWidth="1"/>
    <Label x={301} y={56}>Minimum</Label><Label x={301} y={78}>260 mm²</Label>
  </Plate>
}

function Ceiling(){
  return <Plate caption="A 4 s move covers exactly 2.000 m from rest to rest. Velocity changes by at most 0.55 m/s each second, with a 0.90 m/s speed limit. Choose the three intermediate heights. The dashed lines are bounds.">
    <Arrow x1={63} y1={141} x2={347} y2={141}/><Arrow x1={63} y1={148} x2={63} y2={8}/>
    <Label x={51} y={38} textAnchor="end">0.90</Label><Label x={51} y={80} textAnchor="end">0.55</Label>
    <Label x={51} y={146} textAnchor="end">0</Label>
    <Label x={190} y={22}>Velocity (m/s)</Label>
    <path d="M63 75H128V141M193 33V141M258 75V141" stroke={pencil} strokeWidth="1" strokeDasharray="3 5"/>
    <path d="M63 33H323M63 141L169.36 33M323 141L216.64 33" stroke={oxide} strokeWidth={2} strokeDasharray="6 4"/>
    {[63,323].map(x=><circle key={x} cx={x} cy={141} r={4} fill={ink}/>)}
    {[128,193,258].map((x,i)=><Label key={x} x={x} y={i===1?71:113} halo>?</Label>)}
    {[0,1,2,3,4].map(i=><Label key={i} x={63+65*i} y={169}>{i} s</Label>)}
  </Plate>
}

function Locks(){
  return <Plate caption="A screw locks every 0.5 mm between 0 and 6 mm. Each millimeter of adjustment opens the 2.0 mm gap by 1 mm and closes the 19.2 mm gap by 3 mm. Both gaps are shown at zero.">
    <g transform="translate(0 9)">
      <path d="M20 47H36V103H20ZM310 47H326V103H310Z" fill={wash}/>
      {Array.from({length:5},(_,i)=><path key={i} d={`M20 ${58+10*i}l16 -10 M310 ${58+10*i}l16 -10`} strokeWidth=".9"/>)}
      <path d="M56 47H76V103H56Z M98 47H118V103H98Z" fill={paper} strokeWidth={2}/>
      <path d="M36 45V22M56 45V22M118 45V22M310 45V22" strokeWidth="1"/>
      <Dim x1={36} x2={56} y1={30} y2={30} dy={-17}>2.0 mm</Dim>
      <Dim x1={118} x2={310} y1={30} y2={30}>19.2 mm</Dim>
      <Arrow x1={66} x2={90} y1={67} y2={67} stroke={oxide} strokeWidth={2}/>
      <Arrow x1={108} x2={180} y1={84} y2={84} stroke={oxide} strokeWidth={2}/>
      <Label x={252} y={66}>Stop travel</Label><Label x={252} y={89}>1 mm to 3 mm</Label>
      <Line x1={42} x2={318} y1={131} y2={131} strokeWidth={1}/>
      {Array.from({length:13},(_,i)=><Line key={i} x1={42+i*23} x2={42+i*23} y1={i%2?124:118} y2={136}/>)}
      <Label x={42} y={160}>0</Label><Label x={318} y={160}>6</Label>
      <Label x={180} y={162}>Adjustment (mm)</Label>
    </g>
  </Plate>
}

export default {
  '02-01':{example:EditWindow,comparison:Wear},
  '02-02':{example:Shutter,comparison:Trigger},
  '02-03':{example:Lobes,comparison:Vent},
  '02-04':{example:Ceiling,comparison:Locks},
} satisfies PlateChapter
