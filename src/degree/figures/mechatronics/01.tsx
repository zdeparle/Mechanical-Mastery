import {drawing,arrow,axis,circle,label,path,rect,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("One screw turn and two motor turns",
    "The encoder is on the motor side of a two-to-one reduction. The screw advances its nut by 5 mm per turn. At 10 mm on the tray the stored count is 8400, and a rightward move decreases that count. The hardware is schematic.",241,<>
    {axis(12,121,405,121)}
    {rect(25,96,25,50,paper)}
    {rect(50,85,78,72,wash)}
    {rect(128,114,32,14)}
    {rect(160,76,56,90)}
    {rect(216,113,171,16,paper)}
    {Array.from({length:14},(_,i)=><g key={i}>{path(`M${219+i*12} 129l9 -16`,1,gray)}</g>)}
    {rect(274,97,49,48,wash)}
    {rect(248,73,101,24,paper)}
    {rect(387,101,10,40)}
    {label(90,126,'Motor')}
    {label(188,126,'2∶1',ink,'middle',15)}
    {label(298,90,'Tray',ink,'middle',15)}
    {arrow(241,53,380,53,motion,true)}
    {label(311,31,'Count falls',motion)}
    {path('M38 91V46H66',1,gray)}
    {label(78,50,'Encoder',ink,'start')}
    {label(106,190,'2000 counts/turn',inside,'middle',15)}
    {label(307,190,'Lead 5 mm',inside,'middle',15)}
    {label(211,222,'At 10 mm the count is 8400',gray)}
  </>),
  'example-3':drawing("Transverse offsets of the two probes and tool",
    "The transverse axis shows probes at −40 and +40 mm and the tool at +80 mm. Forward is upward. The two indicated displacements are −10 and +20 micrometres. No tool displacement or table tilt is drawn.",256,<>
    {rect(25,111,369,35,wash)}
    {axis(179,31,179,183)}
    {[91,267,355].map((x,i)=><g key={x}>
     {circle(x,128,5,paper,i===2?ink:inside)}
     {path(`M${x} 151V186`,1,gray)}
     {label(x,209,['−40','+40','+80'][i])}
    </g>)}
    {path('M32 178H387',1.1,gray)}
    {label(179,209,'0')}
    {arrow(42,98,42,36,motion,true,1.6)}
    {label(57,35,'Forward',motion,'start')}
    {label(91,92,'−10 μm',inside)}
    {label(267,92,'+20 μm',inside)}
    {label(355,92,'Tool')}
    {label(210,241,'Transverse position, mm',gray)}
  </>),
} satisfies Figures
