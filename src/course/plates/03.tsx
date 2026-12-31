import {Arrow,Dim,Label,Line,Plate,ink,oxide,paper,pencil,wash,type PlateChapter} from './pen'

function Isolate(){
  return <Plate height={210} caption="The 14 kg assembly feels a 32 N pull at 60° above horizontal, 9 N leftward drag, weight W and floor normal N. Isolate the 2 kg instrument to show its weight and the two mount components Mₓ and Mᵧ. Assume positive components right and up. Arrow lengths are schematic.">
    <Label x={99} y={20}>Loaded sled</Label>
    <Label x={270} y={20}>Instrument</Label>
    <Line x1={193} x2={193} y1={10} y2={196} stroke={pencil} strokeWidth={.8}/>
    <path d="M90 105H178" stroke={pencil} strokeWidth="1" strokeDasharray="4 4"/>
    <Arrow x1={90} y1={105} x2={90} y2={44}/>
    <Arrow x1={90} y1={105} x2={90} y2={162}/>
    <Arrow x1={90} y1={105} x2={19} y2={105}/>
    <Arrow x1={90} y1={105} x2={125} y2={44.378} stroke={oxide} strokeWidth={2.2}/>
    <path d="M121 105A31 31 0 0 0 105.5 78.153" stroke={oxide} strokeWidth="1"/>
    <circle cx="90" cy="105" r="5" fill={paper}/>
    <Label x={74} y={54}>N</Label><Label x={73} y={157}>W</Label>
    <Label x={44} y={93}>9 N</Label>
    <Label x={152} y={47} fill={oxide}>32 N</Label><Label x={144} y={88} fill={oxide}>60°</Label>
    <Label x={90} y={192}>14 kg</Label>
    <Arrow x1={259} y1={105} x2={259} y2={48} stroke={oxide} strokeWidth={2.2}/>
    <Arrow x1={259} y1={105} x2={259} y2={162}/>
    <Arrow x1={259} y1={105} x2={332} y2={105} stroke={oxide} strokeWidth={2.2}/>
    <circle cx="259" cy="105" r="5" fill={paper}/>
    <Label x={236} y={55} fill={oxide}>Mᵧ</Label><Label x={311} y={92} fill={oxide}>Mₓ</Label>
    <Label x={235} y={157}>Wᵢ</Label>
    <Label x={259} y={192}>2 kg</Label>
  </Plate>
}

function Fixture(){
  return <Plate caption="A scale supports a 62 N fixture and a 13 N tile. The screw belongs to the fixture and presses the tile down with 225 N. The operator has let go.">
    <path d="M39 130H217V149H39Z" fill={wash}/>
    <path d="M45 149H211L223 178H33Z" fill={paper}/>
    <rect x="58" y="156" width="60" height="15" rx="2" fill={wash}/>
    <path d="M75 164H101M162 157H201M162 163H201M162 169H201" strokeWidth="1"/>
    <path d="M50 130V41Q50 31 62 31H179V51H83Q73 51 73 62V110H194V130Z" fill={wash} strokeWidth={2}/>
    <path d="M58 118V49Q58 40 68 40H116M80 120H186" strokeWidth=".9"/>
    <path d="M139 15H151V72H139Z" fill={paper}/>
    {Array.from({length:10},(_,i)=><path key={i} d={`M139 ${22+5*i}l12 -4`} strokeWidth=".85"/>)}
    <path d="M114 9H176V15H114ZM134 73H156L162 83H128Z" fill={wash}/>
    <path d="M96 83H194V110H96Z" stroke={oxide} fill={paper} strokeWidth={2}/>
    <path d="M96 104H194M96 108H194" stroke={oxide} strokeWidth=".8"/>
    <path d="M145 83H193L212 65H227" stroke={oxide} strokeWidth={1.25}/><circle cx="145" cy="83" r="2.5" fill={oxide} stroke="none"/>
    <path d="M180 36H212L226 22M195 96H228M220 141H231" strokeWidth="1"/>
    <Label x={234} y={24} textAnchor="start">Fixture 62 N</Label>
    <Label x={234} y={70} textAnchor="start" fill={oxide}>Push 225 N</Label>
    <Label x={234} y={101} textAnchor="start">Tile 13 N</Label>
    <Label x={234} y={146} textAnchor="start">Scale</Label>
  </Plate>
}

function Cart({x,y,name}:{x:number,y:number,name:string}){
  return <g transform={`translate(${x} ${y})`}>
    <path d="M-29 -45H29V-16H-29Z" fill={wash}/>
    <path d="M-35 -16H35V-10H-35Z" fill={paper}/>
    {[-21,21].map(c=><g key={c}><circle cx={c} cy={-6} r={6} fill={paper}/><circle cx={c} cy={-6} r={1.8} fill={ink}/></g>)}
    <Label x={0} y={-25}>{name}</Label>
  </g>
}
function Timeout(){
  return <Plate caption="An 18 kg sled enters at +3.0 m/s. A 45 N brake acts to the left until rest. The recording ends after 0.80 s while the brake controller follows its own stop signal.">
    <Cart x={117} y={81} name="18 kg"/>
    <path d="M15 81H338V88H15Z" fill={wash}/>
    <Arrow x1={80} y1={57} x2={17} y2={57} stroke={oxide} strokeWidth={2.4}/>
    <Label x={47} y={43} fill={oxide}>45 N</Label>
    <Arrow x1={150} y1={46} x2={286} y2={46} size={10} strokeWidth={2}/>
    <Label x={218} y={30}>+3.0 m/s</Label>
    <path d="M32 136H212V161H32Z" fill={wash}/>
    {Array.from({length:15},(_,i)=><Line key={i} x1={43.25+11.25*i} x2={43.25+11.25*i} y1={136} y2={i%2?146:142} strokeWidth="1"/>)}
    <Label x={32} y={123}>0 s</Label>
    <Label x={211} y={123}>0.80 s</Label>
    <path d="M212 130V168" stroke={oxide} strokeWidth={2}/>
    <Arrow x1={212} y1={161} x2={343} y2={161} strokeDasharray="4 5"/>
    <Label x={279} y={149}>Time</Label>
    <Label x={122} y={180}>Recorded interval</Label>
  </Plate>
}

function Pusher(){
  return <Plate caption="A pusher just touches the back of a 7.5 kg block. Both move right at 1.40 m/s. The pusher decelerates at 3.6 m/s². Drag on the block is 18 N left. Check contact over 0.20 s.">
    <Arrow x1={81} y1={40} x2={290} y2={40} strokeWidth={2.2} size={10}/>
    <Label x={186} y={25}>Both at 1.40 m/s</Label>
    <path d="M17 100H104V116H17M19 104H104M19 112H104" fill={wash}/>
    <path d="M104 68H124V145H104ZM91 94H104V121H91Z" fill={wash}/>
    <path d="M124 74H237V149H124Z" fill={paper} strokeWidth={2}/>
    <path d="M17 149H341" strokeWidth={2}/>
    {Array.from({length:26},(_,i)=><path key={i} strokeWidth=".9" d={`M${18+i*12.5} 158l9 -9`}/>)}
    <Label x={180} y={102}>7.5 kg</Label>
    <Arrow x1={104} y1={86} x2={17} y2={86} strokeWidth={2.4} stroke={oxide}/>
    <Label x={62} y={73} fill={oxide}>3.6 m/s²</Label>
    <Arrow x1={224} y1={136} x2={143} y2={136} strokeWidth={2}/>
    <Label x={287} y={129}>18 N drag</Label>
    <path d="M224 136H293" strokeWidth=".9" strokeDasharray="3 4"/>
    <Label x={69} y={179}>Pusher</Label><Label x={250} y={179}>Check at 0.20 s</Label>
  </Plate>
}

function Stroke(){
  return <Plate caption="The same 16 kg sled enters at 2.50 m/s in both tests. The short stroke is 1.25 m and the long stroke is 2.00 m, with a separate constant brake for each. The peak absorption limit is 90 W.">
    <Arrow x1={30} y1={42} x2={143} y2={42} strokeWidth={2}/>
    <Label x={86} y={28}>2.50 m/s</Label>
    <Label x={248} y={28}>90 W peak limit</Label>
    {[94,175].map((y,i)=>{
      const face=i===0?236:332
      return <g key={y}>
        <Cart x={41} y={y} name="16 kg"/>
        <path d={`M9 ${y}H${face}v-32h7v38H9Z`} fill={wash}/>
        <path d={`M76 ${y-8}V${y-41}M${face} ${y-34}v-7`} strokeWidth="1"/>
        <Dim x1={76} x2={face} y1={y-25} y2={y-25} stroke={oxide}>{i===0?'1.25 m':'2.00 m'}</Dim>
      </g>
    })}
  </Plate>
}

function Slip(){
  return <Plate caption="Both drives hold a steady speed to the right. The pad moves at 1.40 m/s and the strip at 0.55 m/s. Friction acts left on the pad and right on the strip, with magnitude 32 N on each.">
    <path d="M55 51H287V96H55ZM19 96H341V138H19Z" fill={wash}/>
    {Array.from({length:22},(_,i)=><path key={i} d={`M${56+i*10} 96l7 -6M${56+i*10} 96l-7 6`} strokeWidth=".8"/>)}
    <Label x={92} y={78}>Pad</Label><Label x={69} y={128}>Strip</Label>
    <Arrow x1={198} y1={73} x2={130} y2={73} strokeWidth={2.3} stroke={oxide}/>
    <Label x={235} y={78} fill={oxide}>32 N</Label>
    <Arrow x1={130} y1={119} x2={198} y2={119} strokeWidth={2.3} stroke={oxide}/>
    <Label x={235} y={124} fill={oxide}>32 N</Label>
    <Arrow x1={75} y1={30} x2={229} y2={30} strokeWidth={2.3}/>
    <Label x={281} y={35}>1.40 m/s</Label>
    <Arrow x1={75} y1={162} x2={135.5} y2={162} strokeWidth={2.3}/>
    <Label x={185} y={167}>0.55 m/s</Label>
  </Plate>
}

function Pulses(){
  return <Plate height={205} caption="A 16 kg cart enters at 1.80 m/s. Each brake stops it in 0.40 s. Both force traces are negative. The solid line peaks in magnitude halfway through. The dashed one starts at its peak. The buffer allows 0.30 m of travel.">
    <Arrow x1={52} x2={52} y1={149} y2={12}/>
    <Arrow x1={44} x2={344} y1={63} y2={63}/>
    <Label x={70} y={23} textAnchor="start">Force on sled (N)</Label>
    <Label x={39} y={68}>0</Label>
    <path d="M52 63L180 137L308 63" strokeWidth={2.6}/>
    <path d="M52 137L308 63" strokeDasharray="7 5" stroke={oxide} strokeWidth={2.8}/>
    <path d="M52 137H180M180 137V63" stroke={pencil} strokeWidth="1" strokeDasharray="3 5"/>
    <Label x={26} y={141}>−F</Label>
    <Label x={70} y={49}>0 s</Label><Label x={180} y={49}>0.20 s</Label><Label x={308} y={49}>0.40 s</Label>
    <Label x={180} y={169}>16 kg at 1.80 m/s</Label>
    <Label x={180} y={191}>Available stroke 0.30 m</Label>
  </Plate>
}

function Landing(){
  return <Plate height={212} caption="A 4 kg package moving down at 2.52 m/s comes to rest in 0.21 s. During contact, weight acts down and the platform force acts up. The sensor measures the latter up to 80 N.">
    <Label x={83} y={23}>Approach</Label>
    <Label x={261} y={23}>During contact</Label>
    <path d="M25 41H101V105H25ZM25 50H101" fill={wash}/>
    <path d="M54 41H72V61L63 57L54 61Z" fill={paper}/>
    <Label x={63} y={85}>4 kg</Label>
    <Arrow x1={123} x2={123} y1={41} y2={111} strokeWidth={2.8} stroke={oxide} size={11}/>
    <Label x={115} y={131} fill={oxide}>2.52 m/s</Label>
    <path d="M14 142H156V153H14ZM28 153H142V168H28Z" fill={wash}/>
    <path d="M33 158H73M33 163H73M95 158H135M95 163H135" strokeWidth="1"/>
    <Arrow x1={223} x2={223} y1={107} y2={44} strokeWidth={2.1} stroke={oxide}/>
    <Arrow x1={223} x2={223} y1={107} y2={161}/>
    <circle cx="223" cy="107" r="4" fill={paper}/>
    <Label x={239} y={65} textAnchor="start" fill={oxide}>Contact</Label>
    <Label x={239} y={152} textAnchor="start">Weight</Label>
    <Label x={84} y={193}>80 N sensor</Label><Label x={275} y={193}>Stop in 0.21 s</Label>
  </Plate>
}
export default {
  '03-01':{example:Isolate,comparison:Fixture},
  '03-02':{example:Timeout,comparison:Pusher},
  '03-03':{example:Stroke,comparison:Slip},
  '03-04':{example:Pulses,comparison:Landing},
} satisfies PlateChapter
