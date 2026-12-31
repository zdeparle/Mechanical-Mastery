import {arrow,axis,circle,drawing,gray,hatch,ink,label,motion,paper,path,rect,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('One shaft, two observations',
    'A quadrature encoder is on the motor shaft. The motor and screw turn together. A traveling nut moves axially along the screw. The sensor reads shaft rotation. The lead gives nut travel per turn. The layout is schematic.',205,<>
    {rect(54,95,338,13,paper)}
    {rect(26,73,45,57,wash,ink,4)}
    {circle(48,101,11)}{circle(48,101,4,wash)}
    {path('M38 73V61 M47 73V61 M56 73V61',1,gray)}
    {rect(103,63,91,77,wash,ink,6)}
    {rect(97,84,6,35,paper)}{rect(194,84,6,35,paper)}
    {[114,125,136,147,158,169,180].map(x=><g key={x}>
      {path(`M${x} 71v61`,1,gray)}
    </g>)}
    {rect(220,93,165,17,paper)}
    {Array.from({length:17},(_,i)=><g key={i}>{path(`M${221+9.5*i} 109l8-15`,1.15)}</g>)}
    {hatch(281,73,42,20,8)}{hatch(281,110,42,20,8)}
    {path('M277 69H327V73H277Z M277 130H327V134H277Z',1.2,ink,wash)}
    {axis(12,101.5,404,101.5)}
    {label(51,40,'Encoder')}{label(149,43,'Motor')}
    {label(303,25,'Traveling nut')}
    {arrow(270,48,353,48,motion,true)}
    {path('M48 130V152 M306 134V152',1,gray)}
    {label(8,177,'250 cycles/rev',ink,'start')}
    {label(304,177,'8.00 mm/rev')}
  </>),
  transfer:drawing('Terminal polarity while the shaft is driven',
    'Steady armature model. The externally accessible upper terminal is positive. The reference current arrow points into it. A 2.00 Ω winding is in series with the back emf, whose positive side is at the top for the specified forward speed. The external receiver is outside this circuit detail.',212,<>
    {path('M74 53H195l6-10 10 20 10-20 10 20 10-20 10 20 6-10H317V87 M317 139V166H74',1.7)}
    {circle(74,53,4)}{circle(74,166,4)}
    {label(48,59,'+',red)}{label(48,172,'−',red)}
    {label(45,114,'V',red)}
    {arrow(103,53,162,53,red,false,1.8)}
    {label(123,28,'i ref.',red)}{label(225,24,'2.00 Ω')}
    {circle(317,113,26,paper)}
    {label(317,108,'+')}{label(317,133,'−')}
    {label(357,119,'E')}
    {label(199,197,'Motor terminals',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
