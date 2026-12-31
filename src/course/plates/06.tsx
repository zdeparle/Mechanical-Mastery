import {Arrow,Dim,Label,Line,Plate,ink,oxide,paper,pencil,wash,type PlateChapter} from './pen'
import {Foot,Joint} from './supports'

function Rail({y}:{y:number}){
  return <>
    <path d={`M40 ${y-5}H320V${y+5}H40Z`} fill={wash} strokeWidth="1.8"/>
    <Foot x={40} y={y}/><Foot x={320} y={y} roller/>
  </>
}
function Cut(){
  return <Plate height={221} caption="The 1 m weightless bridge is pinned at A and supported by a roller at B. A 120 N wheel acts downward 0.25 m from A. Take a cut 0.60 m from A and retain the left part.">
    <Rail y={99}/>
    <circle cx="110" cy="82" r="12" fill={wash} strokeWidth="2"/>
    <Joint x={110} y={82}/>
    <Arrow x1={110} x2={110} y1={9} y2={69} stroke={oxide} strokeWidth={2.6} size={11}/>
    <Label x={154} y={25} fill={oxide}>120 N</Label>
    <path d="M208 55V147" strokeDasharray="5 3 1 3" strokeWidth={2} stroke={oxide}/>
    <Label x={208} y={46} fill={oxide}>Cut</Label>
    <Label x={40} y={79}>A</Label><Label x={320} y={79}>B</Label>
    <path d="M40 126V207M110 110V153M208 150V179M320 136V207" strokeWidth="1"/>
    <Dim x1={40} x2={110} y1={143} y2={143}>0.25 m</Dim>
    <Dim x1={40} x2={208} y1={171} y2={171} stroke={oxide}>0.60 m</Dim>
    <Dim x1={40} x2={320} y1={199} y2={199}>1 m</Dim>
  </Plate>
}

function Tray(){
  return <Plate height={210} caption="The tray spans 2.40 m between a pin and a roller. The load intensity grows linearly from zero at the pin to 300 N/m at the roller. The dashed cut is at midspan.">
    <Rail y={112}/>
    <path d="M40 107L320 31" strokeWidth={1.7}/>
    {Array.from({length:11},(_,i)=><Arrow key={i} x1={40+(i+1)*280/11} x2={40+(i+1)*280/11} y1={107-76*(i+1)/11} y2={107}
      size={Math.min(6,4+i)} strokeWidth={1.3}/>)}
    <path d="M180 53V142" stroke={oxide} strokeDasharray="5 3 1 3" strokeWidth={2}/>
    <Label x={149} y={42} fill={oxide}>Midspan</Label>
    <Label x={286} y={21}>300 N/m</Label>
    <Label x={39} y={86}>0</Label>
    <path d="M40 144V189M320 150V189" strokeWidth="1"/>
    <Dim x1={40} x2={320} y1={178} y2={178}>2.40 m</Dim>
  </Plate>
}

function Section(){
  return <Plate height={240} caption="The steel cap measures 30 mm across and 4 mm deep. The 4 mm wide stem rises 30 mm from the foot to the underside of the cap. Each cross marks one part’s center. Measure all heights from the foot.">
    <path d="M110 45H230V61H110ZM162 61H178V181H162Z" fill={wash} strokeWidth={2}/>
    {Array.from({length:10},(_,i)=><path key={i} d={`M${112+i*11} 60l13 -14M163 ${76+i*11}l14 -14`} strokeWidth=".9" stroke={pencil}/>)}
    {[53,121].map(y=><g key={y}>
      <circle cx={170} cy={y} r={5} fill={paper} stroke="none"/>
      <path d={`M163 ${y}h14M170 ${y-7}v14`} stroke={oxide} strokeWidth="2"/>
    </g>)}
    <path d="M110 40V14M230 40V14M104 61H44M155 181H44M238 45H290M238 61H290M162 188V220M178 188V220" strokeWidth="1"/>
    <Dim x1={110} x2={230} y1={23} y2={23}>30 mm</Dim>
    <Dim x1={58} x2={58} y1={61} y2={181}>30 mm</Dim>
    <Arrow x1={276} x2={276} y1={45} y2={61} double size={6} strokeWidth={1}/>
    <Label x={317} y={58}>4 mm</Label>
    <Arrow x1={162} x2={178} y1={208} y2={208} double size={6} strokeWidth={1}/>
    <Label x={217} y={213}>4 mm</Label>
    <Label x={250} y={125}>Stem</Label>
    <Line x1={181} y1={121} x2={222} y2={121} strokeWidth={1}/>
    <Label x={99} y={173}>Foot</Label>
  </Plate>
}

function Duct(){
  return <Plate height={256} caption="Each 18 × 36 mm extrusion has a 12 × 18 mm passage centered between the side walls. The dashed line through the passage center rises from 18 to 24 mm above the base.">
    {[69,248].map((x,i)=>{
      const y=i===0?114:90
      return <g key={x}>
        <rect x={x-36} y="42" width="72" height="144" fill={wash} strokeWidth={2}/>
        <rect x={x-24} y={y-36} width={48} height={72} fill={paper} strokeWidth={1.8}/>
        <Line x1={x-44} x2={x+44} y1={y} y2={y} stroke={oxide} strokeDasharray="4 4"/>
        <path d={`M${x} ${y-6}v12 M${x-6} ${y}h12`} stroke={oxide} strokeWidth="2"/>
        <Label x={x} y={23}>{i===0?'Centered':'Raised'}</Label>
        <path d={`M${x-36} 192v26M${x+36} 192v26`} strokeWidth="1"/>
        <Dim x1={x-36} x2={x+36} y1={209} y2={209}>18 mm</Dim>
        <path d={`M${x+43} ${y}h42M${x+41} 186h44`} strokeWidth="1"/>
        <Dim x1={x+74} x2={x+74} y1={y} y2={186} stroke={oxide}>{i?'24 mm':'18 mm'}</Dim>
      </g>
    })}
    <Label x={180} y={244}>Height 36 mm   ·   Duct 12 × 18 mm</Label>
  </Plate>
}

function Camera(){
  return <Plate height={261} caption="A centered 100 N camera loads a simply supported 1,000 mm steel rail. The bar is 40 mm wide by 10 mm high when flat and 10 mm wide by 40 mm high on edge. Sag must stay within 0.50 mm.">
    <Rail y={105}/>
    <path d="M138 79H222V88H138ZM160 79L171 68H189L200 79Z" fill={wash}/>
    {[151,209].map(x=><circle key={x} cx={x} cy={94} r={6} fill={paper} strokeWidth={2}/>)}
    <path d="M149 68V36H158L162 29H182L187 36H197V68Z" fill={wash} strokeWidth="1.8"/>
    <path d="M197 41H205V62H197ZM205 39H218V64H205ZM218 36H224V66H218Z" fill={paper}/>
    <path d="M153 43H178V61H153ZM208 41V62M211 41V62M214 41V62" strokeWidth="1"/>
    <Arrow x1={180} x2={180} y1={5} y2={57} stroke={oxide} strokeWidth={2.7} size={10}/>
    <Label x={233} y={21} fill={oxide}>100 N</Label>
    <Line x1={180} x2={180} y1={60} y2={137} stroke={oxide} strokeDasharray="4 4"/>
    <path d="M40 134V154M320 139V154" strokeWidth="1"/>
    <Dim x1={40} x2={320} y1={148} y2={148}>1,000 mm</Dim>
    <path d="M50 193H122V211H50ZM259 166H277V238H259Z" fill={wash} strokeWidth={2}/>
    <path d="M37 202H135M239 202H297" stroke={oxide} strokeDasharray="6 3 2 3" strokeWidth="1.4"/>
    <Label x={86} y={184}>Flat</Label><Label x={86} y={234}>40 × 10 mm</Label>
    <Label x={212} y={189}>On edge</Label>
    <Label x={194} y={227}>10 × 40 mm</Label>
  </Plate>
}

function Shelf(){
  return <Plate height={267} caption="The same 1.20 m shelf carries either 192 N at its center or 192 N spread evenly over the entire span. Its flexural rigidity is 7,200 N·m². The limit for added midspan sag is 0.75 mm.">
    <Rail y={65}/>
    <Arrow x1={180} x2={180} y1={9} y2={60} stroke={oxide} strokeWidth={2.6} size={10}/>
    <Label x={226} y={24} fill={oxide}>192 N</Label>
    <Label x={178} y={110}>192 N total</Label>
    <Rail y={169}/>
    <Line x1={40} x2={320} y1={122} y2={122}/>
    {Array.from({length:11},(_,i)=><Arrow key={i} x1={40+28*i} x2={40+28*i} y1={122} y2={164} size={7}/>)}
    <path d="M40 200V228M320 204V228" strokeWidth="1"/>
    <Dim x1={40} x2={320} y1={218} y2={218}>1.20 m</Dim>
    <Label x={180} y={253}>Added sag limit 0.75 mm</Label>
  </Plate>
}

function Column({x,top,bottom}:{x:number,top:number,bottom:number}){
  return <>
    <path d={`M${x-4} ${top}h8V${bottom}h-8Z`} fill={wash}/>
    <Foot x={x} y={bottom}/>
    <path d={`M${x-12} ${top-13}v26 M${x+12} ${top-13}v26`}/>
    <rect x={x-9} y={top-8} width="18" height="16" fill={paper}/><Joint x={x} y={top}/>
    <Arrow x1={x} x2={x} y1={top-37} y2={top-9} size={9} strokeWidth={2.2}/>
  </>
}
function Mast(){
  return <Plate height={240} caption="A 2 m steel mast with E = 200 GPa has pinned ends, no lateral braces and a centered 3 kN compressive force. Compare solid 40 × 10 mm and 20 × 20 mm sections. Section views are enlarged.">
    <Column x={95} top={58} bottom={196}/>
    <Label x={134} y={28}>3 kN</Label>
    <path d="M77 58H22M74 196H22" strokeWidth="1"/>
    <Dim x1={38} x2={38} y1={58} y2={196}>2 m</Dim>
    <path d="M187 49H295V76H187Z M214 128H268V182H214Z" fill={wash} strokeWidth="1.9"/>
    <path d="M176 62.5H306M241 39V86M203 155H279M241 118V192" stroke={oxide} strokeDasharray="8 3 2 3" strokeWidth="1.1"/>
    <Label x={241} y={26}>E = 200 GPa</Label>
    <Label x={241} y={104}>40 × 10 mm</Label>
    <Label x={241} y={216}>20 × 20 mm</Label>
  </Plate>
}

function Brace(){
  return <Plate height={285} caption="A 2.40 m pinned post stays continuous through a brace at half height. The brace blocks only sideways movement. Dashed candidates show a sideways bow with a node at the brace and a front-to-back bow with a free midpoint. The respective EI values are 1.20 and 2.88 kN·m². Bow amplitudes are illustrative.">
    <Label x={79} y={20}>Sideways</Label>
    <Label x={267} y={20}>Front to back</Label>
    {[82,274].map((x,i)=><g key={x}>
      <Column x={x} top={70} bottom={220}/>
      <polyline points={Array.from({length:61},(_,k)=>{
        const u=k/60
        return (x+26*Math.sin((2-i)*Math.PI*u)).toFixed(2)+','+(70+150*u)
      }).join(' ')} stroke={oxide} strokeWidth={2.2} strokeDasharray="6 4"/>
      <Label x={x} y={274}>{i?'2.88 kN·m²':'1.20 kN·m²'}</Label>
    </g>)}
    <path d="M72 145H27M28 130V160M27 133l-7 7M27 141l-7 7M27 149l-7 7M27 157l-7 7" strokeWidth={1.6}/>
    <Label x={37} y={118}>Brace</Label>
    <Joint x={72} y={145}/>
    <path d="M117 70H239M117 220H239" strokeDasharray="4 5" strokeWidth="1"/>
    <Dim x1={179} x2={179} y1={70} y2={220}>2.40 m</Dim>
  </Plate>
}

export default {
  '06-01':{example:Cut,comparison:Tray},
  '06-02':{example:Section,comparison:Duct},
  '06-03':{example:Camera,comparison:Shelf},
  '06-04':{example:Mast,comparison:Brace},
} satisfies PlateChapter
