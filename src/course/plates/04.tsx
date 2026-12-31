import {Arrow,Dim,Label,Line,Plate,ink,oxide,paper,pencil,wash,type PlateChapter} from './pen'
import {Bar,Floor,Foot,Joint} from './supports'

function Socket(){
  return <Plate height={202} caption="The tip of a 0.25 m horizontal handle takes an 80 N pull at 150° counterclockwise from the rightward axis. A separate clockwise couple is 3 N·m. The dashed normal meets the line of pull at right angles.">
    <path d="M64 108L95 117H247L254 113H272Q284 123 272 133H254L247 129H95L64 138Z" fill={wash}/>
    <path d="M98 123H242" strokeWidth="1" stroke={pencil}/>
    <circle cx="64" cy="123" r="16" fill={paper} strokeWidth="2"/>
    <path d="M59 114H69L74 123L69 132H59L54 123Z" fill={wash}/><circle cx="64" cy="123" r="2" fill={ink}/>
    <path d="M267 123H345M267 123L73 11M64 123L114.75 35.1" strokeDasharray="4 4" strokeWidth="1.1" stroke={pencil}/>
    <path d="M109.75 43.76L118.41 48.76L123.41 40.1" strokeWidth="1.2"/>
    <Arrow x1={267} y1={123} x2={141.426} y2={50.5} strokeWidth={2.8} stroke={oxide} size={12}/>
    <circle cx="267" cy="123" r="3.6" fill={paper}/>
    <Label x={167} y={32} fill={oxide}>80 N</Label>
    <path d="M309 123A42 42 0 0 0 230.627 102" stroke={oxide}/>
    <Label x={286} y={69} fill={oxide}>150°</Label>
    <path d="M37.9 144.85A34 34 0 0 1 75.63 91.05" strokeWidth="2"/>
    <path d="M77 91.7L66 92L69 84Z" fill={ink} stroke="none"/>
    <Label x={43} y={74}>3 N·m</Label>
    <path d="M64 143V185M267 136V185" strokeWidth="1"/>
    <Dim x1={64} x2={267} y1={174} y2={174}>0.25 m</Dim>
  </Plate>
}

function Latch(){
  return <Plate height={211} caption="The spring pin is 48 mm right and 36 mm above the pivot. From the pin, A lies 30 mm right and 40 mm up. B lies 40 mm right and 30 mm up. Each anchor provides a 125 N pull. Counterclockwise opens the latch.">
    <path d="M64 153H148V90H64ZM64 90H31M64 153H31M64 165V193M148 163V193" strokeDasharray="3 4" strokeWidth="1"/>
    <Bar d="M64 153L148 90"/>
    <circle cx={64} cy={153} r={11} fill={wash}/><Joint x={64} y={153}/>
    <Label x={87} y={168} textAnchor="start">Pivot</Label>
    <Dim x1={64} x2={148} y1={186} y2={186}>48 mm</Dim>
    <Dim x1={37} x2={37} y1={90} y2={153}>36 mm</Dim>
    <Arrow x1={148} y1={90} x2={200.5} y2={20} strokeWidth={2.6} size={10} stroke={oxide}/>
    <Arrow x1={148} y1={90} x2={218} y2={37.5} strokeWidth={2} size={10} strokeDasharray="5 4"/>
    <Joint x={148} y={90}/>
    <Label x={185} y={19} fill={oxide}>A</Label>
    <Label x={232} y={40}>B</Label>
    <Label x={108} y={80}>Pin</Label>
    <Label x={93} y={38}>125 N pull</Label>
    <Label x={264} y={97}>From the pin (mm)</Label>
    <Label x={264} y={122} fill={oxide}>A   30 right, 40 up</Label>
    <Label x={264} y={147}>B   40 right, 30 up</Label>
  </Plate>
}

function Overhang(){
  return <Plate caption="A weightless track has an anchored pin A at zero and roller B at 4 m. The lamp loads the track with 400 N downward at 5 m.">
    <path d="M35 75H329V89H35Z" fill={wash} strokeWidth="2"/>
    <path d="M39 79H325M39 85H325" strokeWidth=".9" stroke={pencil}/>
    <Foot x={35} y={82}/><Foot x={231} y={82} roller/>
    <Label x={35} y={59}>A</Label><Label x={231} y={59}>B</Label>
    <Arrow x1={280} x2={280} y1={13} y2={75} stroke={oxide} strokeWidth={2.7} size={11}/>
    <Label x={316} y={29} fill={oxide}>400 N</Label>
    <path d="M35 115V147M231 122V147M280 94V147" strokeWidth="1"/>
    <Label x={35} y={170}>0</Label><Label x={231} y={170}>4 m</Label><Label x={280} y={170}>5 m</Label>
    <Arrow x1={18} x2={334} y1={137} y2={137} strokeWidth={1}/>
    <Label x={338} y={127}>x</Label>
  </Plate>
}

function Rollers(){
  return <Plate height={222} caption="A 420 N drum sits on two smooth rollers. Each contact normal points up and inward at 45° to vertical. The actuator pushes 126 N right through the center. Each roller is limited to 350 N.">
    <circle cx={169} cy={84} r={61} fill={wash} strokeWidth={2}/>
    <circle cx={169} cy={84} r={55} fill={paper} strokeWidth={1}/>
    {[113.139,224.861].map(x=><g key={x}>
      <circle cx={x} cy={139.861} r={18} fill={wash} strokeWidth={2}/>
      <Joint x={x} y={139.861}/>
      <Line x1={x} y1={139.861} x2={169} y2={84} strokeDasharray="3 4" strokeWidth="1"/>
    </g>)}
    <Arrow x1={20} y1={84} x2={106} y2={84} stroke={oxide} strokeWidth={2.5}/>
    <Label x={62} y={68} fill={oxide}>126 N</Label>
    <path d="M112 84H169V26M169 43A41 41 0 0 1 198 55M169 43A41 41 0 0 0 140 55" stroke={pencil} strokeWidth="1" strokeDasharray="3 4"/>
    <Arrow x1={169} y1={84} x2={130} y2={45} strokeWidth={2}/>
    <Arrow x1={169} y1={84} x2={208} y2={45} strokeWidth={2}/>
    <Arrow x1={169} y1={84} x2={169} y2={154} strokeWidth={2.4}/>
    <circle cx={169} cy={84} r={3.3} fill={paper}/>
    <Label x={169} y={178}>420 N</Label>
    <path d="M192 44L234 28H253" strokeWidth="1"/>
    <Label x={294} y={34}>45° each</Label>
    <Label x={180} y={207}>Roller limit 350 N each</Label>
  </Plate>
}

function Roof(){
  return <Plate height={241} caption="A 3 m span supports an 800 N vertical load at the apex, centered 2 m above the tie. The base has a pin on the left and a roller on the right. The three bars meet at pins and have negligible weight.">
    <Bar d="M73 175L160 59L247 175Z"/>
    <Foot x={73} y={175}/><Foot x={247} y={175} roller/><Joint x={160} y={59}/>
    <Arrow x1={160} y1={9} x2={160} y2={52} stroke={oxide} strokeWidth={2.6} size={10}/>
    <Label x={208} y={28} fill={oxide}>800 N</Label>
    <path d="M160 69V169M167 59H315M256 175H315" stroke={pencil} strokeDasharray="4 5" strokeWidth="1"/>
    <path d="M160 161H171V172M73 201V234M247 212V234" strokeWidth="1"/>
    <path d="M110 175A37 37 0 0 0 95.2 145.4" strokeWidth="1"/>
    <Label x={117} y={156}>θ</Label>
    <Dim x1={300} x2={300} y1={59} y2={175}>2 m</Dim>
    <Dim x1={73} x2={247} y1={223} y2={223}>3 m</Dim>
    <Label x={161} y={199}>Tie</Label>
  </Plate>
}

function Rack(){
  return <Plate height={220} caption="Two pinned posts stand 0.50 m tall and 1.20 m apart. A cable rated for 400 N connects the left foot to the upper right joint. A 384 N force pushes the upper left joint to the right.">
    <Bar d="M87 139V54H291V139"/>
    <path d="M87 139L291 54" strokeWidth="2.4" stroke={oxide}/>
    <Foot x={87} y={139}/><Foot x={291} y={139}/><Joint x={87} y={54}/><Joint x={291} y={54}/>
    <Arrow x1={14} y1={54} x2={80} y2={54} strokeWidth={2.4} size={10}/>
    <Label x={47} y={36}>384 N</Label>
    <Label x={195} y={23} fill={oxide}>400 N cable limit</Label>
    <path d="M159 31L159 109" strokeWidth="1" stroke={oxide}/><circle cx="159" cy="109" r="2.4" fill={oxide} stroke="none"/>
    <path d="M87 171V202M291 171V202M306 54H340M308 139H340" strokeWidth="1"/>
    <Dim x1={87} x2={291} y1={193} y2={193}>1.20 m</Dim>
    <Dim x1={323} x2={323} y1={54} y2={139}>0.50 m</Dim>
  </Plate>
}

function Stand(){
  return <Plate height={247} caption="The 200 N frame spans 4 m. Its weight acts at midspan. A 600 N lamp sits 3.8 m from the left foot. Increase a rightward push 2 m above the floor. Both unanchored pads have a static friction coefficient of 0.45.">
    <path d="M89 167V76H285V167M89 94L155 168H219L285 94" strokeWidth="2"/>
    <path d="M84 168V82H78V70H296V82H290V168H280V82H94V168Z" fill={wash}/>
    <path d="M77 168H101V174H77ZM273 168H297V174H273Z" fill={ink}/>
    <Floor x={60} y={174} width={260}/>
    <Arrow x1={13} x2={77} y1={76} y2={76} stroke={oxide} strokeWidth={2.6} size={10}/>
    <Label x={43} y={61} fill={oxide}>Push</Label>
    <path d="M43 174H60M89 183V237M275.2 86V206M285 184V237" strokeWidth="1" strokeDasharray="4 5"/>
    <Dim x1={43} x2={43} y1={76} y2={174}>2 m</Dim>
    <Dim x1={89} x2={285} y1={228} y2={228}>4 m</Dim>
    <Dim x1={89} x2={275.2} y1={197} y2={197}>3.8 m</Dim>
    <Arrow x1={187} x2={187} y1={15} y2={69} strokeWidth={2.5}/>
    <Arrow x1={275.2} x2={275.2} y1={15} y2={69} strokeWidth={2.5}/>
    <Label x={149} y={31}>200 N</Label><Label x={312} y={31}>600 N</Label>
    <Label x={187} y={119}>μₛ = 0.45</Label>
  </Plate>
}

function Case(){
  return <Plate height={259} caption="The 660 N case is 0.90 m wide. Its weight line is 0.42 m left of the right edge. At 1 m above that edge the cable pulls 0.8T right and 0.6T up. The floor has a static friction coefficient of 0.50.">
    <path d="M92 65H209V195H92Z" fill={wash} strokeWidth={2}/>
    <path d="M98 71H203V189H98Z" strokeWidth="1"/>
    <path d="M92 65H27M92 195H27M92 206V250M209 206V250M154.4 146V224" strokeWidth="1" strokeDasharray="4 4"/>
    <Floor x={72} y={195} width={170}/>
    <Arrow x1={154.4} y1={96} x2={154.4} y2={171} strokeWidth={2.4} size={10}/>
    <Label x={152} y={88}>660 N</Label>
    <path d="M209 65H273V17" strokeDasharray="4 4" strokeWidth="1"/>
    <Arrow x1={209} y1={65} x2={273} y2={17} strokeWidth={2.7} size={10} stroke={oxide}/>
    <Label x={221} y={32} fill={oxide}>T</Label><Label x={247} y={86}>0.8T</Label><Label x={308} y={47}>0.6T</Label>
    <Joint x={209} y={65}/>
    <Dim x1={45} x2={45} y1={65} y2={195}>1 m</Dim>
    <Dim x1={92} x2={209} y1={241} y2={241}>0.90 m</Dim>
    <Arrow x1={154.4} x2={209} y1={219} y2={219} double size={6} strokeWidth={1}/>
    <path d="M209 219L226 206H245" strokeWidth="1"/>
    <Label x={282} y={211}>0.42 m</Label>
    <Label x={286} y={170}>μₛ = 0.50</Label>
  </Plate>
}

export default {
  '04-01':{example:Socket,comparison:Latch},
  '04-02':{example:Overhang,comparison:Rollers},
  '04-03':{example:Roof,comparison:Rack},
  '04-04':{example:Stand,comparison:Case},
} satisfies PlateChapter
