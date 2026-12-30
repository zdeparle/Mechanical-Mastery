import {drawing,arrow,circle,label,path,rect,gray,ink,inside,motion,paper,wash,type Drawing} from '../../Ink'

export default {
  4:drawing("Route marks and packet contents",
    "Consecutive position records are spaced by 0.25 mm along the plotter route. A packet contains six records of 18 bytes each plus 12 extra bytes. The fields are grouped schematically without a wire ordering.",193,<>
    {arrow(18,62,399,62,motion,true)}
    {[43,96,149,202,255,308,361].map(x=><g key={x}>
      {path(`M${x} 53v18`,1.5)}
      {circle(x,62,3,ink)}
    </g>)}
    {label(92,39,'90 mm/s',motion)}
    {label(303,39,'0.25 mm per record',motion)}
    {Array.from({length:6},(_,i)=><g key={i}>
      {rect(26+i*47,111,47,35)}
      {label(49.5+i*47,134,String(i+1))}
    </g>)}
    {rect(325,111,70,35,paper,inside)}
    {label(360,134,'+12 B',inside)}
    {label(166,166,'18 bytes each',gray,'middle',15)}
    {label(360,166,'Extra',inside,'middle',15)}
    {label(214,99,'One packet')}
  </>),
  7:drawing("Mark-to-ready timing boundary",
    "The 12.0 s limit spans the automatic interval. A 560 mm line is drawn at 55 to 60 mm/s. Other serial actions can take 1.4 s and completion logging can add 0.18 s. The bars are schematic.",184,<>
    {label(210,30,'Automatic interval ≤12.0 s',ink)}
    {rect(22,54,169,43,wash,ink)}
    {rect(200,54,100,43,paper,ink)}{rect(309,54,88,43,wash,ink)}
    {label(110,81,'560 mm line')}{label(254,81,'Other')}{label(353,81,'Log')}
    {label(110,124,'55–60 mm/s',motion)}
    {label(254,124,'≤1.4 s',inside)}
    {label(353,124,'≤0.18 s',inside)}
    {label(210,163,'Serial contributions · NTS',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
