import {Arrow,Dim,Label,Line,Plate,ink,oxide,paper,pencil,wash,type PlateChapter} from './pen'

function Drum({x}:{x:number}){
  return <g transform={`translate(${x} 101)`}>
    <circle r="16" fill={wash}/><circle r="11" strokeWidth="1"/>
    <path d="M-10 0H10M0 -10V10" strokeWidth="1"/><circle r="4" fill={paper}/>
  </g>
}

function Feed(){
  return <Plate caption="The belt runs to the right at 0.75 m/s for 4 s. A shaft encoder counts 3,000 pulses at 1 mm per pulse.">
    <rect x="18" y="82" width="324" height="38" rx="19" fill={wash} strokeWidth="2"/>
    <rect x="21" y="85" width="318" height="32" rx="16" fill={paper}/>
    {[37,94,151,208,265,323].map(x=><Drum key={x} x={x}/>)}
    <path d="M52 82V39H131V82ZM52 47H131" fill={paper} strokeWidth="2"/>
    <path d="M84 40H98V59L91 55L84 59Z" fill={wash}/>
    <path d="M58 72H76M58 76H76M115 52V65M111 56L115 52L119 56" strokeWidth="1"/>
    <Label x={228} y={35}>0.75 m/s for 4 s</Label>
    <Arrow x1={147} x2={316} y1={56} y2={56} stroke={oxide} size={11} strokeWidth={2.5}/>
    <path d="M323 101V135H274V151H251" stroke={oxide}/>
    <path d="M22 151H29V133H41V151H53V133H65V151H77V133H89V151H101V133H113V151H128" stroke={oxide} strokeWidth="2"/>
    <Label x={190} y={150} fill={oxide}>3,000 counts</Label>
    <Label x={75} y={176}>1 mm/count</Label>
  </Plate>
}

function Stitch(){
  return <Plate caption="Fabric feeds left at 66 mm/s under one needle making 1,440 strokes per minute. The drawing limits the gap between consecutive holes to 2.60 mm.">
    <path d="M184 11H221V47H184ZM180 44H225V54H180ZM197 54H208V72L202.5 94L197 72Z" fill={wash} strokeWidth="1.8"/>
    <path d="M191 13V43M195 13V43M200 54V78" strokeWidth=".9"/>
    <circle cx="203" cy="71" r="1.5"/>
    <path d="M221 29H231V50H251" strokeWidth="1"/>
    <Label x={285} y={22}>1,440</Label><Label x={288} y={43}>strokes/min</Label>
    <Arrow x1={155} y1={61} x2={31} y2={61} stroke={oxide} strokeWidth={2.5} size={10}/>
    <Label x={94} y={44} fill={oxide}>66 mm/s</Label>
    <path d="M18 85L22 95L18 105L22 118H339L335 106L339 96L335 85Z" fill={wash}/>
    <path d="M24 91H333M24 112H333" stroke={pencil} strokeDasharray="4 4" strokeWidth=".9"/>
    <Line x1={26} y1={102} x2={202} y2={102} stroke={oxide} strokeWidth={2.2}/>
    {[42,82,122,162,202].map(x=><circle key={x} cx={x} cy={102} r={3.6} fill={paper}/>)}
    <path d="M162 109V149M202 109V149" strokeWidth="1"/>
    <Dim x1={162} x2={202} y1={139} y2={139}>?</Dim>
    <Label x={182} y={175}>Maximum pitch 2.60 mm</Label>
  </Plate>
}

function Heading(){
  return <Plate caption="Viewed from above, the tray travels at 1.6 m/s for 2 s. Its heading is 120° counterclockwise from east. Dashed lines project the motion onto the two axes.">
    <Arrow x1={36} x2={340} y1={151} y2={151}/>
    <Arrow x1={178} x2={178} y1={170} y2={13}/>
    <Label x={311} y={176}>East</Label><Label x={190} y={22} textAnchor="start">North</Label>
    <path d="M112 151V36.685H178" strokeDasharray="4 5" stroke={pencil}/>
    <path d="M112 142H121V151M169 36.685V45.685H178" stroke={pencil} strokeWidth="1"/>
    <path d="M215 151A37 37 0 0 0 159.5 118.96" stroke={oxide}/>
    <Label x={223} y={109} fill={oxide}>120°</Label>
    <Arrow x1={178} y1={151} x2={112} y2={36.685} stroke={oxide} strokeWidth={3} size={12}/>
    <circle cx="178" cy="151" r="3.5" fill={paper}/>
    <Label x={62} y={52}>1.6 m/s</Label><Label x={62} y={73}>for 2 s</Label>
    <Label x={144} y={176}>Δx</Label><Label x={93} y={105}>Δy</Label>
  </Plate>
}

function Fence(){
  // At 10 units per mm, the fence normal is 36(4/5, −3/5) on the page.
  return <Plate caption="The fence lies 3.6 mm from the start along a normal pointing four parts east and three north. One straight cut moves the tip 9 mm east and 8 mm south.">
    <path d="M120 18L235.5 172L243.5 166L128 12Z" fill={wash}/>
    {Array.from({length:16},(_,i)=><path key={i} d={`M${122+i*7.2} ${20.6667+i*9.6}l11 -2`} strokeWidth=".9"/>)}
    <Label x={201} y={43}>Fence</Label><path d="M173 39H160L148 45" strokeWidth=".9"/>
    <path d="M111 66L139.8 44.4M132.6 49.8L138 57L145.2 51.6" strokeWidth="1.25"/>
    <path d="M122 58L94 22H42" strokeWidth="1"/>
    <Label x={60} y={43}>3.6 mm</Label>
    <Arrow x1={111} y1={66} x2={201} y2={146} stroke={oxide} strokeWidth={2.5} size={10}/>
    <circle cx="111" cy="66" r="4" fill={paper}/>
    <Label x={77} y={72}>Start</Label>
    <Label x={94} y={119} fill={oxide}>9 mm east</Label><Label x={94} y={140} fill={oxide}>8 mm south</Label>
    <path d="M239 82H295V40" strokeDasharray="4 4" stroke={pencil}/>
    <Arrow x1={239} y1={82} x2={295} y2={40}/>
    <Label x={267} y={103}>4 east</Label><Label x={327} y={67}>3 north</Label>
    <Label x={267} y={127}>Normal</Label>
  </Plate>
}

function Reverse(){
  return <Plate caption="The tray velocity is +1.2 m/s for the first 2 s and −0.8 m/s for the next 3 s. East is positive. The vertical jump represents an ideal reversal.">
    <path d="M67 96V45.6H167V96Z" fill={wash} stroke="none"/>
    <path d="M167 96V129.6H317V96Z" fill={wash} stroke="none"/>
    <path d="M167 45.6V129.6M317 96V129.6" strokeDasharray="4 4" stroke={pencil}/>
    <Arrow x1={54} x2={344} y1={96} y2={96}/>
    <Arrow x1={67} x2={67} y1={150} y2={14}/>
    <path d="M67 45.6H167M167 129.6H317" stroke={oxide} strokeWidth="3"/>
    <circle cx="167" cy="45.6" r="3.5" stroke={oxide} fill={paper}/>
    <circle cx="167" cy="129.6" r="3.5" stroke={oxide} fill={oxide}/>
    <Label x={86} y={24} textAnchor="start">Velocity (m/s)</Label>
    <Label x={56} y={51} textAnchor="end">+1.2</Label>
    <Label x={56} y={135} textAnchor="end">−0.8</Label>
    <Label x={53} y={89}>0</Label>
    <Label x={67} y={173}>0</Label><Label x={167} y={173}>2</Label><Label x={317} y={173}>5</Label>
    <Label x={243} y={173}>Time (s)</Label>
    <path d="M167 137V154M317 137V154" strokeWidth="1"/>
  </Plate>
}

function Samples(){
  return <Plate caption="Three samples give −12 mm at 0 ms, +39 mm at 60 ms and +16 mm at 160 ms. The speed limit is 800 mm/s. The intervening motion was not recorded.">
    <Arrow x1={55} x2={55} y1={156} y2={10}/>
    <Arrow x1={48} x2={344} y1={121} y2={121}/>
    <path d="M55 43H151V151M55 89H311V151" stroke={pencil} strokeDasharray="3 5" strokeWidth="1"/>
    <Label x={72} y={21} textAnchor="start">Position (mm)</Label>
    <Label x={42} y={48} textAnchor="end">+39</Label><Label x={42} y={94} textAnchor="end">+16</Label>
    <Label x={42} y={126} textAnchor="end">0</Label><Label x={42} y={150} textAnchor="end">−12</Label>
    <Label x={55} y={175}>0</Label><Label x={151} y={175}>60</Label><Label x={311} y={175}>160</Label>
    <Label x={230} y={175}>Time (ms)</Label>
    <Label x={264} y={51}>Limit 800 mm/s</Label>
    <g fill={oxide} stroke={paper} strokeWidth={1}>
      <circle cx="55" cy="145" r="5"/><circle cx="151" cy="43" r="5"/><circle cx="311" cy="89" r="5"/>
    </g>
  </Plate>
}

function Catch(){
  return <Plate caption="The tray travels out from zero at 1 m/s for 3 s, then back at 0.5 m/s. The parcel drops 0.7848 m from rest above the 2.75 m mark. Vertical and horizontal scales differ.">
    <path d="M244 9V39H290V9M248 9V34H286V9" fill={wash}/>
    <rect x="252" y="11" width="30" height="23" fill={paper} stroke={oxide}/>
    <path d="M264 11V19H270V11M253 30H281" stroke={oxide} strokeWidth="1"/>
    <Line x1={267} y1={43} x2={267} y2={123} stroke={oxide} strokeDasharray="4 5"/>
    <Arrow x1={267} y1={58} x2={267} y2={104} stroke={oxide} size={10} strokeWidth={2}/>
    <path d="M294 34H336M293 124H336" strokeWidth="1"/>
    <Dim x1={316} x2={316} y1={34} y2={124} dx={-1}>0.7848 m</Dim>
    <path d="M21 143H300V151H21Z" fill={wash}/>
    {Array.from({length:18},(_,i)=><path key={i} strokeWidth=".9" d={`M${25+i*15} 151l8 -8`}/>)}
    <path d="M233 115V124H301V115H305V132H229V115Z" fill={wash}/>
    {[244,290].map(x=><circle key={x} cx={x} cy="137" r="5.5" fill={paper}/>)}
    <path d="M25 124V160M267 150V160M289 150V160"/>
    <Arrow x1={26} x2={221} y1={52} y2={52}/>
    <Label x={122} y={36}>1 m/s for 3 s</Label>
    <Arrow x1={235} x2={86} y1={104} y2={104} stroke={oxide} strokeWidth={2.5}/>
    <Label x={163} y={88} fill={oxide}>0.5 m/s back</Label>
    <Label x={26} y={177}>0</Label><Label x={260} y={177} textAnchor="end">2.75 m</Label>
    <Label x={292} y={177} textAnchor="start">turn</Label>
  </Plate>
}

function Sensor(){
  return <Plate caption="The bead and sensor start with equal downward velocities, 0.54 m apart. The bead accelerates down at 9.81 m/s² and the sensor at 3.06 m/s². The recording lasts 0.36 s.">
    <path d="M84 21H139V29H92V132H173V140H84Z" fill={wash}/>
    <path d="M95 29H115L95 49ZM95 131V111L115 131Z" fill={wash}/>
    <path d="M150 46V121" stroke={pencil} strokeWidth="1" strokeDasharray="4 4"/>
    <circle cx="150" cy="32" r="9" fill={paper} stroke={oxide} strokeWidth="2.4"/>
    <path d="M143 31Q144 26 149 26" stroke={oxide} strokeWidth="1"/>
    <path d="M136 122H164V132H136Z" fill={paper}/>
    <path d="M140 125H160M140 129H160" strokeWidth=".9"/>
    <path d="M32 41H79M32 122H79M94 41H139M109 122H136" strokeWidth=".9"/>
    <Dim x1={48} x2={48} y1={41} y2={122}>0.54 m</Dim>
    <Arrow x1={192} y1={32} x2={192} y2={96} stroke={oxide} size={9} strokeWidth={2.5}/>
    <Arrow x1={192} y1={122} x2={192} y2={142} stroke={ink} size={8} strokeWidth={2.5}/>
    <Label x={211} y={33} textAnchor="start" fill={oxide}>Bead</Label>
    <Label x={211} y={55} textAnchor="start" fill={oxide}>9.81 m/s²</Label>
    <Label x={211} y={114} textAnchor="start">Sensor</Label>
    <Label x={211} y={136} textAnchor="start">3.06 m/s²</Label>
    <Label x={178} y={177}>Recording window 0.36 s</Label>
  </Plate>
}

export default {
  '01-01':{example:Feed,comparison:Stitch},
  '01-02':{example:Heading,comparison:Fence},
  '01-03':{example:Reverse,comparison:Samples},
  '01-04':{example:Catch,comparison:Sensor},
} satisfies PlateChapter
