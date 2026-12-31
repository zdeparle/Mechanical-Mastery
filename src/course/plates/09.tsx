import {Plate, Label, Line, Arrow, paper, wash, ink, oxide, pencil, type PlateChapter} from './pen'

/** A horizontal cylinder viewed in section. Volume starts at the fixed
 * inside face, x = 0. A dashed line marks the earlier piston face. */
function Barrel({width,height,face,earlier,rod}:{width:number,height:number,face:number,earlier?:number,rod:number}) {
  return <g>
    <rect width={face} height={height} fill={wash} stroke="none"/>
    <path d={'M'+width+' 0H0V'+height+'H'+width+'v7H-7V-7H'+width+'Z'} fill={paper}/>
    <path d={'M'+face+' '+(height/2-5)+'h'+rod+'v10h-'+rod+'Z'} fill={wash}/>
    <rect x={face} width="16" height={height} fill={paper} strokeWidth={1.8}/>
    <path d={'M'+(face+4)+' 1V'+(height-1)+'M'+(face+12)+' 1V'+(height-1)} stroke={pencil} strokeWidth={1.1}/>
    {earlier&&<Line x1={earlier} y1={0} x2={earlier} y2={height} stroke={pencil} strokeDasharray="5 4" strokeWidth={1.3}/>}
  </g>
}
function Blanket({x,y,count,angle}:{x:number,y:number,count:number,angle:number}) {
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    <path d={'M0 0h'+count*10+'v10H0Z'} fill={wash}/>
    {Array.from({length:count},(_,i)=><path d={'M'+(i*10)+' 10l10 -10'} key={i} stroke={pencil} strokeWidth={.95}/>)}
  </g>
}
function Bath({x,y,w,name}:{x:number,y:number,w:number,name:string}) {
  const h=38
  return <g transform={'translate('+x+' '+y+')'}>
    <rect width={w} height={h} rx="2" fill={wash} strokeWidth={1.7}/>
    <path d={'M6 6H'+(w-6)+'M6 32H'+(w-6)} stroke={pencil} strokeWidth={.9}/>
    <Label x={w/2} y={24}>{name}</Label>
  </g>
}

export default {
  '09-01': {
    example: () => <Plate
      caption="The valve holds 0.050 mol of ideal gas inside. The dashed face marks 1.20 L at 300 K. The piston finishes at 1.80 L and 375 K. The gauge uses the 100 kPa room as its reference.">
      <g transform="translate(76 62)"><Barrel width={232} height={68} face={204} earlier={136} rod={62}/></g>
      <path d="M15 96H69M26 85L46 107V85L26 107Z" fill={paper}/>
      <path d="M36 96V76M26 76H46" strokeWidth={1.8}/>
      <path d="M22 110L50 82" stroke={oxide} strokeWidth={1.8}/>
      <Label x={37} y={58}>closed</Label>
      <Label x={143} y={102}>0.050 mol</Label>
      <path d="M212 59V27H190M280 59V27H304" stroke={pencil} strokeWidth={1.1}/>
      <Label x={182} y={31} textAnchor="end">300 K</Label>
      <Label x={310} y={19}>375 K</Label>
      <Arrow x1={221} y1={43} x2={272} y2={43} stroke={oxide}/>
      <path d="M212 132V153H193M280 132V153H297" stroke={pencil} strokeWidth={1.1}/>
      <Label x={184} y={158} textAnchor="end">1.20 L</Label>
      <Label x={306} y={176}>1.80 L</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The piston transfers all 0.40 L of gas from 300 kPa absolute and 360 K into a flexible bag. The bag capacity is 1.10 L. The final state is 100 kPa absolute and 300 K. Its outline marks capacity, independent of the required volume.">
      <Label x={76} y={24}>sample</Label>
      <Label x={273} y={24}>capacity</Label>
      <g transform="translate(136 60) scale(-1 1)"><Barrel width={100} height={62} face={79} rod={46}/></g>
      <Label x={98} y={96}>0.40 L</Label>
      <path d="M137 87H218V95H137" fill={paper}/>
      <path d="M209 81H216Q222 81 225 67C230 45 247 42 275 42H312Q337 42 337 67V115Q337 140 312 140H268C241 140 229 138 225 115Q222 101 216 101H209Z" stroke={pencil} strokeDasharray="6 4"/>
      <path d="M235 60Q234 52 254 51M327 114Q330 132 308 132" stroke={pencil} strokeWidth={1}/>
      <Label x={281} y={97}>1.10 L</Label>
      <Arrow x1={151} y1={73} x2={201} y2={73} stroke={oxide} strokeWidth={1.8}/>
      <Label x={81} y={169}>300 kPa · 360 K</Label>
      <Label x={278} y={169}>100 kPa · 300 K</Label>
    </Plate>,
  },
  '09-02': {
    example: () => <Plate
      caption="An insulated piston compresses 0.050 mol of gas reversibly. The dashed position marks the start at 1.20 L and 300 K. The solid face marks 0.90 L. Use γ = 1.40 and count work by the gas as positive.">
      <Blanket x={42} y={25} count={14} angle={90}/>
      <Blanket x={176} y={25} count={14} angle={90}/>
      <Blanket x={32} y={165} count={14} angle={0}/>
      <path d="M42 25V165H166V25M48 25V159H160V25" strokeWidth={1.7}/>
      <rect x="48" y="84" width="112" height="75" fill={wash}/>
      <rect x="48" y="69" width="112" height="15" fill={paper}/>
      <path d="M49 73H159M49 80H159M96 69V19H112V69" fill={wash}/>
      <path d="M49 59H194" stroke={pencil} strokeWidth={1.15} strokeDasharray="5 4"/>
      <Arrow x1={69} y1={35} x2={69} y2={63} stroke={oxide} strokeWidth={1.95}/>
      <Label x={104} y={119}>0.050 mol</Label>
      <Label x={104} y={141}>γ = 1.40</Label>
      <path d="M160 84H194L212 112H230" stroke={oxide} strokeWidth={1.3}/>
      <Label x={257} y={36}>1.20 L · 300 K</Label>
      <Label x={204} y={64} textAnchor="start" fill={pencil}>start</Label>
      <Label x={239} y={117} textAnchor="start" fill={oxide}>0.90 L</Label>
      <path d="M173 149H206" stroke={pencil} strokeWidth={1}/>
      <Label x={214} y={154} textAnchor="start">insulation</Label>
    </Plate>,
    comparison: () => <Plate
      caption="At 1.20 L the spring is relaxed and gas pressure equals the room pressure of 100 kPa. A slow stroke raises gas pressure linearly to 150 kPa absolute at 1.60 L. The piston also displaces room air. Check how much of the work reaches the spring against a target of 15 J.">
      <g transform="translate(27 55)"><Barrel width={190} height={73} face={160} earlier={120} rod={50}/></g>
      <path d="M237 82V101M237 91.5H244L249 77L259 106L269 77L279 106L289 77L299 106L309 77L319 106L324 91.5H331"/>
      <path d="M331 62V123" strokeWidth={2}/>
      {[66,76,86,96,106].map(y=><path key={y} d={'M331 '+y+'l10 9'} stroke={pencil} strokeWidth={1}/>)}
      <Label x={81} y={96}>gas</Label>
      <Label x={274} y={31}>room 100 kPa</Label>
      <Arrow x1={151} y1={32} x2={187} y2={32} stroke={oxide}/>
      <path d="M147 129V146H82M187 129V146H267" stroke={pencil} strokeWidth={1.1}/>
      <Label x={85} y={174}>1.20 L · 100 kPa</Label>
      <Label x={275} y={174}>1.60 L · 150 kPa</Label>
    </Plate>,
  },
  '09-03': {
    example: () => <Plate
      caption="The same 0.050 mol charge moves from 300 K and 1.20 L to 420 K and 2.16 L. The solid path heats first. The dashed path expands first. This is a temperature–volume diagram. Horizontal legs hold temperature fixed and vertical legs hold volume fixed.">
      <Arrow x1={66} y1={157} x2={66} y2={12}/>
      <Arrow x1={66} y1={157} x2={348} y2={157}/>
      <Label x={58} y={23} textAnchor="end">T (K)</Label>
      <Label x={321} y={182}>V (L)</Label>
      <path d="M66 49H102M66 139H102M102 139V157M270 139V157" stroke={pencil} strokeWidth={1} strokeDasharray="4 4"/>
      <Label x={56} y={54} textAnchor="end">420</Label><Label x={56} y={144} textAnchor="end">300</Label>
      <Label x={102} y={179}>1.20</Label><Label x={270} y={179}>2.16</Label>
      <path d="M102 139V49H270" stroke={oxide} strokeWidth={2.2}/>
      <path d="M102 139H270V49" strokeDasharray="7 4" strokeWidth={1.9}/>
      <Arrow x1={102} y1={102} x2={102} y2={84} stroke={oxide}/>
      <Arrow x1={178} y1={49} x2={196} y2={49} stroke={oxide}/>
      <Arrow x1={178} y1={139} x2={196} y2={139}/>
      <Arrow x1={270} y1={102} x2={270} y2={84}/>
      <circle cx="102" cy="139" r="4" fill={ink}/>
      <circle cx="270" cy="49" r="4" fill={paper} strokeWidth={1.8}/>
      <Label x={123} y={127} textAnchor="start">start</Label>
      <Label x={281} y={47} textAnchor="start">end</Label>
      <Label x={185} y={29} fill={oxide}>heat first</Label>
      <Label x={185} y={95}>expand first</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The insulated boundary encloses the gas and the paddle wheel. The wheel coasts from 120 rad/s to rest with inertia 0.010 kg·m². The piston transfers 30 J out. The shaft stays entirely inside the chosen system.">
      <g transform="translate(34 53)"><Barrel width={201} height={86} face={176} rod={83}/></g>
      <Blanket x={26} y={36} count={21} angle={0}/>
      <Blanket x={26} y={146} count={21} angle={0}/>
      <Blanket x={27} y={46} count={10} angle={90}/>
      <g transform="translate(98 96)">
        {[0,60,120,180,240,300].map(a=><g key={a} transform={'rotate('+a+')'}>
          <path d="M0 -6V-27M-8 -27L7 -32L9 -27L-6 -22Z" fill={paper}/>
        </g>)}
        <circle r="8" fill={paper}/><circle r="3" fill={ink}/>
      </g>
      <path d="M40 59H204V133H40Z" stroke={oxide} strokeWidth={1.3} strokeDasharray="5 4"/>
      <Label x={165} y={101}>gas</Label>
      <Arrow x1={258} y1={76} x2={336} y2={76} stroke={oxide} strokeWidth={2}/>
      <Label x={298} y={63} fill={oxide}>30 J</Label>
      <Label x={126} y={23}>120 rad/s to rest</Label>
      <Label x={132} y={180}>J = 0.010 kg·m²</Label>
    </Plate>,
  },
  '09-04': {
    example: () => <Plate
      caption="The 0.050 mol charge cycles between 575 K and 325 K with a maximum-to-minimum volume ratio of 2.20. The regenerator is inside the engine. It returns 85% of the heat needed on the constant-volume warming leg.">
      <Bath x={12} y={73} w={70} name="575 K"/>
      <Bath x={278} y={73} w={70} name="325 K"/>
      <rect x="114" y="40" width="132" height="135" rx="10" stroke={pencil} strokeDasharray="7 4" strokeWidth={1.2}/>
      <rect x="127" y="63" width="106" height="48" rx="4" fill={wash}/>
      <Label x={180} y={92}>gas</Label>
      <Arrow x1={82} y1={88} x2={127} y2={88} stroke={oxide} strokeWidth={1.9}/>
      <Arrow x1={233} y1={88} x2={278} y2={88} stroke={oxide} strokeWidth={1.9}/>
      <Arrow x1={180} y1={62} x2={180} y2={9} strokeWidth={1.8}/>
      <Label x={196} y={23} textAnchor="start">work</Label>
      <rect x="127" y="140" width="106" height="25" rx="2" fill={wash}/>
      {[132,137,142,147,212,217,222,227].map(x=><Line key={x} x1={x} x2={x} y1={143} y2={162} stroke={pencil} strokeWidth={1}/>)}
      <Label x={180} y={158}>store</Label>
      <Arrow x1={144} y1={111} x2={144} y2={140}/>
      <Arrow x1={216} y1={140} x2={216} y2={111}/>
      <Label x={179} y={130} fill={oxide}>85%</Label>
      <Label x={47} y={56}>hot</Label><Label x={313} y={56}>cold</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The pump draws 200 W of electrical power and claims to supply 800 W to a 340 K bath. A 280 K reservoir supplies the rest of the input energy. All rates are cycle averages.">
      <Bath x={121} y={8} w={165} name="bath · 340 K"/>
      <Bath x={121} y={145} w={165} name="source · 280 K"/>
      <circle cx="203.5" cy="95" r="28" fill={wash} strokeWidth={1.85}/>
      <Label x={203.5} y={101}>pump</Label>
      <Arrow x1={39} y1={95} x2={175.5} y2={95} strokeWidth={2}/>
      <Label x={98} y={82}>200 W</Label>
      <Label x={98} y={116} fill={pencil}>electric</Label>
      <Arrow x1={203.5} y1={67} x2={203.5} y2={46} stroke={oxide} strokeWidth={2.2} size={7}/>
      <Arrow x1={203.5} y1={145} x2={203.5} y2={123} stroke={oxide} strokeWidth={2.2} size={7}/>
      <Label x={230} y={64} textAnchor="start" fill={oxide}>800 W</Label>
      <Label x={230} y={137} textAnchor="start" fill={oxide}>heat drawn</Label>
    </Plate>,
  },
} satisfies PlateChapter
