import {guide,rise} from '../Plane'
import {motion,drawing,label,path,rect,circle,arrow,hatch,hub,paper,ink,gray,wash,red,type Figures} from '../Ink'

function frame(external:boolean){
  return <>
    {rect(27,241,139,18,wash,ink,3)}{rect(58,245,77,10,paper,gray,2)}
    {path('M37 241V96H105V107H48V230H159V241Z',1.7,ink,wash)}
    {path('M48 123L66 107H48Z',1.3)}
    {hub(91,113,17)}
    {rect(65,212,84,18,wash,ink,3)}
    {rect(76,163,61,49,paper,ink,2)}
    {label(106,192,'6 kg')}
    {external?<>{hatch(132,78,48,10)}{path('M151 88H160V142H102V135H151Z',1.6,ink,wash)}{path('M107.5 142V158',1.7)}</>:path('M108 113V158',1.7)}
    {circle(107.5,161,3)}
    {label(170,180,'18 N',red)}
    {path('M115 152L157 153L163 162',1,red)}
    {label(106,283,'Bench scale',gray)}
  </>
}

export const model={edition:'28351535cb45', ...drawing('A section through the lifting cable',
  'The coordinate x increases upward from a point mass m. The cable extends from x = 0 to L. A transverse cut is marked at x = s. All points accelerate up at a. Gravity acts down at g.',246,<>
  {rect(190,28,16,160,wash,ink)}
  {Array.from({length:20},(_,i)=><g key={i}>{path(`M191 ${34+8*i}l14 -5`,1,gray)}</g>)}
  {rect(178,16,40,12,paper,ink,2)}
  {circle(198,195,9,ink)}{label(198,224,'m')}
  {path('M149 100H248',1.7,red,'none','9 4')}
  {label(262,105,'x = s',red,'start')}
  {arrow(115,195,115,16,ink,true,1.4)}
  {label(98,24,'x')}{label(94,184,'0')}{guide('M115 195H187M115 28H179')}
  {rise(64,28,195,109,'L')}
  {arrow(344,111,344,40,motion)}{label(367,77,'a',motion)}
  {arrow(344,137,344,208,ink)}{label(367,177,'g')}
</>)}

export default {
  assignment:drawing('One moving pulley, one fixed guide',
    'From an overhead anchor a single cable drops around the cradle pulley, rises over a fixed guide and drops to the counterweight. Both coordinates are positive downward. The gauge is in one span. The cradle mass is 48 kg. Available upward travel of the weight is 1.30 m. Clearances are schematic.',286,<>
    {hatch(38,16,241,12)}{path('M74 28V41M68 41H80',2)}
    {path('M169 28V64H188V28Z',1.6,ink,wash)}
    {rect(105,132,16,68,wash,ink)}
    {hub(113,132,39)}{hub(178,64,26)}
    {path('M74 41V132A39 39 0 0 0 152 132V64A26 26 0 0 1 204 64V174',2.7,red)}
    {rect(67,61,14,30,paper,ink,3)}{path('M70 72h8M70 77h8M70 82h8',1,gray)}
    {path('M39 54H52L66 69',1.2)}{label(30,44,'gauge')}
    {rect(55,200,116,39,wash,ink,3)}{label(113,225,'48 kg')}
    {rect(184,174,40,47,wash,ink,3)}{label(204,202,'m')}
    {arrow(36,170,36,230,ink,true,1.5)}{label(22,206,'y₁')}
    {arrow(250,169,250,230,ink,true,1.5)}{label(270,206,'y₂')}
    {path('M205 64H247L275 43',1,gray)}{label(285,44,'fixed guide',ink,'start')}
    {rise(290,82,174,226,'1.30 m')}
    {label(113,264,'cradle')}{label(290,258,'counterweight')}{label(290,278,'20, 21, 22 or 23 kg')}
  </>),
  'example-2':drawing('Horizontal push on an inclined block',
    'A smooth plane rises 30 degrees to the right. A horizontal actuator pushes the five-kilogram block to the right with 35 N. The force is parallel to the floor.',265,<>
    <g transform="translate(217 138) rotate(-30)">
      {hatch(-182,0,365,10,12)}
      {rect(-53,-80,106,80,wash,ink,3)}
      {path('M-51 -69H51M-30 -79V-68M30 -79V-68',1.25,gray)}
    </g>
    {label(199,110,'5.0 kg')}
    {arrow(37,104,135,104)}{label(84,86,'35 N',red)}
    {path('M60 229H370M157 229A97 97 0 0 0 144 180',1.25,gray)}
    {label(191,207,'30°')}
    {label(341,117,'Smooth',gray)}
    {path('M321 127H298L280 114',1,gray)}
  </>),
  'example-3':drawing('Cable path to the moving pulley',
    'The light cord is fixed at the ceiling on the right. It goes down around the moving pulley supporting 24 kg, up over a fixed guide and left to a three-kilogram cart on a smooth track. Both spans on the moving pulley are vertical.',320,<>
    {hatch(158,17,161,12)}
    {path('M176 29L184 82H202L211 29Z',1.4,ink,wash)}
    {hub(193,81,20)}{hub(245,177,28)}
    {path('M122 59H193A22 22 0 0 1 215 81V177A30 30 0 0 0 275 177V29',2.2)}
    {circle(275,29,4,ink)}
    {rect(37,40,85,42,wash,ink,4)}
    {label(79,66,'3 kg')}
    {hub(53,93,11)}{hub(105,93,11)}
    {hatch(21,104,147,12,10)}
    {path('M245 177V226',3)}{circle(245,177,5)}
    {rect(194,226,102,65,wash,ink,4)}{label(245,264,'24 kg')}
    {label(111,147,'Smooth',gray)}{label(328,49,'Anchor',gray)}
    {path('M204 72L242 57H260',1,gray)}{label(239,47,'Fixed',gray,'middle',15)}
    {label(341,202,'Moving',gray)}{path('M286 179H344',1,gray)}
  </>),
  'example-4':drawing('Two ways to support the cable',
    'Both frames stay on their own bench scales, and each crate rests on the inner pad. On the left the cable is held by the frame. On the right an external support holds it and all the frame equipment remains on the bench scale. Cable pull is 18 N in both cases.',307,<>
    {label(100,28,'Frame pull')}{label(312,28,'External pull')}
    {path('M205 19V292',1,gray)}
    {frame(false)}<g transform="translate(207 0)">{frame(true)}</g>
    {label(106,226,'Pad',ink,'middle',14)}
    {label(313,226,'Pad',ink,'middle',14)}
  </>),
  'problem-3':drawing('The direction of the pull',
    'A four-kilogram cart rests on a horizontal track. A cable at its right end pulls with 25 N along the hypotenuse of a triangle rising three units for four units of run.',224,<>
    {rect(57,122,118,44,wash,ink,4)}
    {hub(82,179,13)}{hub(151,179,13)}
    {hatch(31,192,339,11,10)}
    {circle(180,144,5)}
    {label(116,149,'4.0 kg')}
    {path('M192 144H340V24M329 144V133H340',1,gray)}
    {label(260,167,'4')}{label(357,91,'3')}
    {arrow(185,140.25,340,24)}
    {label(242,73,'25 N',red)}
  </>)
} satisfies Figures
