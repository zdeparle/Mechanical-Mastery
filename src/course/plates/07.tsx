import {Plate, Label, Line, Arrow, Dim, paper, wash, ink, oxide, pencil, type PlateChapter} from './pen'

/** Positive sweeps are clockwise in this view. The arrowhead follows the
 * local tangent so the drive, brake and drag have unambiguous signs. */
function Sweep({x,y,r,a,b,tone=oxide}:{x:number,y:number,r:number,a:number,b:number,tone?:string}) {
  const p=(degrees:number)=>[x+r*Math.cos(degrees*Math.PI/180),y+r*Math.sin(degrees*Math.PI/180)]
  const end=p(b)
  return <g stroke={tone}>
    <path d={'M'+p(a).join(' ')+'A'+r+' '+r+' 0 '+(Math.abs(b-a)>180?1:0)+' '+(b>a?1:0)+' '+end.join(' ')} strokeWidth={1.9}/>
    <path transform={'translate('+end.join(' ')+') rotate('+(b+(b>a?90:-90))+')'} d="M0 0L-8 -3L-8 3Z" fill={tone}/>
  </g>
}
function Shaft({x,y}:{x:number,y:number}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <circle r="11" fill={paper}/><circle r="6" fill={wash}/>
    <path d="M-16 0H16M0 -16V16" stroke={pencil} strokeWidth={.9}/>
  </g>
}
function Platen({x,y}:{x:number,y:number}) {
  return <g transform={'translate('+x+' '+y+')'}>
    <path d="M0 0V86M6 0V86" strokeWidth={1.7}/>
    {Array.from({length:7},(_,n)=><path key={n} d={'M0 '+(n*12+1)+'l-11 11'} stroke={pencil} strokeWidth={.85}/>)}
  </g>
}
// Profile symbol for four excitation cycles per revolution.
const lobes=Array.from({length:161},(_,i)=>{
  const a=2*Math.PI*i/160,r=42+6*Math.cos(4*a)
  return (i?'L':'M')+(68+r*Math.cos(a)).toFixed(2)+' '+(92+r*Math.sin(a)).toFixed(2)
}).join('')+'Z'

export default {
  '07-01': {
    example: () => <Plate
      caption="The upper belt moves right for positive shaft rotation. The pulley starts at +180 rpm with angular acceleration −600 rpm/s for 0.40 s. Use a pitch radius of 12 mm and no slip. The head starts at x = 0.">
      <path d="M336 148H70A40 40 0 0 1 70 68H336" strokeWidth={2.5}/>
      <path d="M336 143H70A35 35 0 0 1 70 73H336" stroke={pencil}/>
      <circle cx="70" cy="108" r="35" fill={wash}/>
      <circle cx="70" cy="108" r="28" fill={paper} stroke={pencil} strokeWidth={.9}/>
      {Array.from({length:18},(_,i)=><path key={i} d="M70 71v4" transform={'rotate('+(i*20)+' 70 108)'} strokeWidth={2}/>)}
      <Shaft x={70} y={108}/>
      <Sweep x={70} y={108} r={54} a={159} b={272}/>
      <Label x={71} y={28} fill={oxide}>+180 rpm</Label>
      <path d="M70 108L98 136L132 120H145" stroke={pencil} strokeWidth={1.1}/>
      <Label x={153} y={125} textAnchor="start">12 mm</Label>
      <path d="M174 68V31H246V68Z" fill={wash}/>
      <path d="M181 35V64M239 35V64M190 43H230M190 50H230M190 57H230" stroke={pencil} strokeWidth={1}/>
      <path d="M197 73H223V82L214 90V96H206V90L197 82Z" fill={paper}/>
      <path d="M210 96V107" strokeDasharray="3 4" stroke={pencil}/>
      <Arrow x1={257} y1={44} x2={337} y2={44} stroke={oxide} strokeWidth={1.9}/>
      <Label x={297} y={33} fill={oxide}>+x</Label>
      <Label x={282} y={94} fill={pencil}>x = 0</Label>
      <path d="M215 96H254" stroke={pencil} strokeWidth={1}/>
      <Label x={181} y={177}>−600 rpm/s for 0.40 s</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Look down at the horizontal table. The sample sits 80 mm from the shaft. Positive rotation is counterclockwise at 15 rad/s. The brake applies −100 rad/s². The alarm monitors the total in-plane acceleration against 20 m/s².">
      <circle cx="97" cy="94" r="73" fill={wash} strokeWidth={1.8}/>
      <circle cx="97" cy="94" r="68" stroke={pencil} strokeWidth={.9}/>
      <circle cx="97" cy="94" r="52" stroke={pencil} strokeDasharray="9 4 2 4" strokeWidth={.9}/>
      {[0,120,240].map(a=><circle key={a} cx="127" cy="94" r="3" fill={paper} transform={'rotate('+a+' 97 94)'}/>)}
      <Shaft x={97} y={94}/>
      <rect x="141" y="86" width="16" height="16" fill={paper} strokeWidth={1.7}/>
      <circle cx="149" cy="94" r="2.6" fill={ink}/>
      <path d="M97 110V138M149 106V138" stroke={pencil} strokeWidth={1}/>
      <Dim x1={97} y1={133} x2={149} y2={133} dy={-15}>80 mm</Dim>
      <Sweep x={97} y={94} r={83} a={-29} b={-132}/>
      <Sweep x={97} y={94} r={83} a={32} b={128} tone={ink}/>
      <path d="M169 52L190 34H210M167 138L194 152H209" stroke={pencil} strokeWidth={1}/>
      <Label x={218} y={39} textAnchor="start" fill={oxide}>+15 rad/s</Label>
      <Label x={218} y={157} textAnchor="start">−100 rad/s²</Label>
      <path d="M157 94H202" stroke={pencil} strokeWidth={1}/>
      <Label x={211} y={99} textAnchor="start">sample</Label>
    </Plate>,
  },
  '07-02': {
    example: () => <Plate
      caption="The pulley has a 15 mm pitch radius and drives a 0.16 kg head from rest. For 15 ms the motor supplies 0.11 N·m against 0.02 N·m of drag. The rotating assembly has inertia 24 kg·mm². The return wheel and belt add negligible inertia.">
      <path d="M84 65H283A40 40 0 0 1 283 145H84A40 40 0 0 1 84 65Z" strokeWidth={2.8}/>
      <circle cx="84" cy="105" r="36" fill={wash}/><circle cx="84" cy="105" r="29" fill={paper}/>
      <circle cx="283" cy="105" r="36" fill={paper}/><circle cx="283" cy="105" r="30" stroke={pencil} strokeWidth={1}/>
      <Shaft x={84} y={105}/><Shaft x={283} y={105}/>
      <rect x="140" y="16" width="88" height="42" rx="3" fill={wash}/>
      <path d="M134 58H234V65H134Z" fill={paper}/>
      <Label x={184} y={42}>0.16 kg</Label>
      <Sweep x={84} y={105} r={54} a={192} b={285}/>
      <Sweep x={84} y={105} r={54} a={169} b={83} tone={ink}/>
      <Label x={64} y={25} fill={oxide}>0.11 N·m</Label>
      <Label x={63} y={178}>0.02 N·m</Label>
      <path d="M84 105L116 81L145 92H162" stroke={pencil} strokeWidth={1.1}/>
      <Label x={173} y={97} textAnchor="start">15 mm</Label>
      <path d="M192 170H132L106 130" stroke={pencil} strokeWidth={1}/>
      <Label x={252} y={177} halo>J = 24 kg·mm²</Label>
      <Label x={289} y={42} fill={pencil}>15 ms</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Either wheel has a mass of 0.80 kg and an outer radius of 100 mm. The ideal rim carries all its mass at the edge. Each shaft adds 0.001 kg·m². With 0.80 N·m of net torque, the labeler must reach 10 rad/s from rest in 80 ms.">
      <Label x={92} y={21}>uniform disk</Label>
      <Label x={268} y={21}>thin rim</Label>
      <circle cx="92" cy="102" r="59" fill={wash} strokeWidth={1.8}/>
      <circle cx="268" cy="102" r="59" fill={wash} strokeWidth={1.8}/>
      <circle cx="268" cy="102" r="54" fill={paper}/>
      {[-49,-43,-37,-31,-25,-19].map(d=>{
        const h=Math.sqrt(59*59-d*d)
        return <Line key={d} x1={-h} y1={d} x2={h} y2={d} transform="translate(92 102) rotate(-45)" stroke={pencil} strokeWidth={.75}/>
      })}
      {[92,268].map(x=><g key={x}>
        <path d={'M'+(x-67)+' 102h134M'+x+' 36v132'} stroke={pencil} strokeWidth={.8} strokeDasharray="8 4 2 4"/>
        <circle cx={x} cy="102" r="3" fill={ink}/>
        <Arrow x1={x} y1={102} x2={x+41.72} y2={60.28} stroke={oxide} strokeWidth={1.6} size={7}/>
        <Label x={x+48} y={53} fill={oxide}>R</Label>
      </g>)}
      <Label x={180} y={181}>R = 100 mm</Label>
    </Plate>,
  },
  '07-03': {
    example: () => <Plate
      caption="A 0.18 kg head is held 0.60 mm to one side of center, then released without lateral speed. The guide moves forward at 96 mm/s. The lateral stiffness is 45 kN/m and the damping ratio is 0.05.">
      <Platen x={29} y={45}/>
      <path d="M35 65H47L53 54L65 76L77 54L89 76L101 54L113 76L125 54L137 76L143 65H177"/>
      <Label x={101} y={39}>45 kN/m</Label>
      <path d="M35 115H71M124 103H71V127H124M106 105V125M106 115H177"/>
      <Label x={93} y={150}>ζ = 0.05</Label>
      <rect x="177" y="45" width="88" height="94" rx="4" fill={wash} strokeWidth={1.8}/>
      <rect x="184" y="51" width="74" height="31" rx="3" fill={paper}/>
      <Label x={221} y={72}>0.18 kg</Label>
      <circle cx="221" cy="111" r="18" fill={paper}/><circle cx="221" cy="111" r="10"/><circle cx="221" cy="111" r="3" fill={ink}/>
      <path d="M156 27V178M221 130V178" stroke={pencil} strokeDasharray="7 4 2 4" strokeWidth={1.1}/>
      <Arrow x1={156} y1={165} x2={221} y2={165} double stroke={oxide}/>
      <Label x={233} y={171} fill={oxide} textAnchor="start">0.60 mm</Label>
      <Arrow x1={306} y1={137} x2={306} y2={50} stroke={ink} strokeWidth={2}/>
      <Label x={306} y={32}>96 mm/s</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Two logged crests on the same side of equilibrium stand 0.80 mm and 0.20 mm above zero. The 0.20 kg stage rings freely for four periods in the 80 ms between them. Compare the fitted damper with 6.5 N·s/m.">
      <path d="M33 51V157M317 133V157" stroke={pencil} strokeWidth={1.2}/>
      <path d="M33 36V15M317 122V15" stroke={pencil} strokeDasharray="4 4" strokeWidth={1.1}/>
      <Dim x1={33} y1={21} x2={317} y2={21}>80 ms</Dim>
      <Arrow x1={15} y1={157} x2={347} y2={157} stroke={pencil} strokeWidth={1.2}/>
      <path d="M23 47H43M307 129.5H327" stroke={oxide} strokeWidth={2.2}/>
      <circle cx="33" cy="47" r="3.4" fill={oxide} stroke={oxide}/><circle cx="317" cy="129.5" r="3.4" fill={oxide} stroke={oxide}/>
      <Label x={59} y={53} textAnchor="start" fill={oxide}>0.80 mm</Label>
      <Label x={295} y={134} textAnchor="end" fill={oxide}>0.20 mm</Label>
      <Label x={174} y={99}>four periods</Label>
      <Label x={29} y={179} textAnchor="start" fill={pencil}>equilibrium</Label>
      <Label x={334} y={179} textAnchor="end" fill={pencil}>time</Label>
    </Plate>,
  },
  '07-04': {
    example: () => <Plate
      caption="Run the filter twice, once for a 0.40 mm step and once for a 1.5 N sine at 75 Hz. Each trial combines fraction u with a delayed fraction 1 − u. Both act on a 0.32 kg head with stiffness 72 kN/m and damping ratio 0.035. The 80 ms command has an 87 ms limit.">
      <Label x={56} y={22}>0.40 mm</Label>
      <path d="M15 64H47V36H92" stroke={oxide} strokeWidth={2.2}/>
      <path d="M16 145H94" stroke={pencil} strokeWidth={.9} strokeDasharray="4 3"/>
      <path d="M16 145C22.5 126 29 126 35.5 145S48.5 164 55 145S68 126 74.5 145S87.5 164 94 145" stroke={oxide} strokeWidth={2.1}/>
      <Label x={56} y={101} fill={pencil}>or</Label>
      <Label x={56} y={180}>1.5 N · 75 Hz</Label>
      <path d="M108 44H119V146H108" stroke={pencil} strokeWidth={1.1}/>
      <path d="M119 95H149V44M149 95V146"/>
      <circle cx="149" cy="95" r="3" fill={ink}/>
      {[44,146].map(y=><g key={y}>
        <Arrow x1={149} y1={y} x2={179} y2={y}/>
        <rect x="179" y={y-20} width="91" height="40" fill={wash} rx="2"/>
      </g>)}
      <Label x={224} y={49}>u</Label>
      <Label x={224} y={151}>1 − u</Label>
      <Label x={226} y={118} fill={oxide}>delay d</Label>
      <path d="M270 44H310M270 146H310"/>
      <Arrow x1={310} y1={44} x2={310} y2={80}/>
      <Arrow x1={310} y1={146} x2={310} y2={110}/>
      <circle cx="310" cy="95" r="15" fill={paper}/>
      <path d="M303 95H317M310 88V102"/>
      <Arrow x1={325} y1={95} x2={351} y2={95}/>
    </Plate>,
    comparison: () => <Plate
      caption="The cam gives four force cycles per turn. Choose 1,200 or 1,800 rpm. Its force amplitude gives 0.020 mm of static deflection on a mount with natural frequency 100 Hz and damping ratio 0.10. The steady travel must stay below 0.048 mm in amplitude.">
      <Label x={74} y={23}>4 cycles/rev</Label>
      <path d={lobes} fill={wash} strokeWidth={1.8}/>
      <circle cx="68" cy="92" r="32" stroke={pencil} strokeWidth={1} strokeDasharray="5 4"/>
      <Shaft x={68} y={92}/>
      <Sweep x={68} y={92} r={58} a={211} b={136}/>
      <circle cx="125" cy="92" r="9" fill={paper}/>
      <circle cx="125" cy="92" r="3" fill={ink}/>
      <path d="M134 87H191V97H134Z" fill={wash}/>
      <Arrow x1={139} y1={72} x2={183} y2={72} stroke={oxide} double/>
      <Label x={160} y={61} fill={oxide}>force</Label>
      <rect x="191" y="53" width="70" height="79" rx="3" fill={wash}/>
      <path d="M201 124V61H251V124ZM207 80H245M207 87H245M207 94H245" stroke={pencil} strokeWidth={1}/>
      <path d="M261 70H271L275 61L283 79L291 61L299 79L307 61L315 79L319 70H337"/>
      <path d="M261 114H280M314 104H280V124H314M304 106V122M304 114H337"/>
      <g transform="translate(372 0) scale(-1 1)"><Platen x={29} y={49}/></g>
      <Label x={265} y={28}>100 Hz · ζ = 0.10</Label>
      <Label x={180} y={174}>1,200 or 1,800 rpm</Label>
    </Plate>,
  },
} satisfies PlateChapter
