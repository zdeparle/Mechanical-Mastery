import {drawing,arrow,axis,circle,hatch,hub,label,path,rect,gray,ink,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Working radii and both contact faces",
    "The face view shows an annular friction track with radii 30 and 60 mm. A schematic axial section marks its two active interfaces on opposite sides of the center disk. The normal force through each interface is 1200 N.",221,<>
    {circle(92,97,72,wash)}{circle(92,97,36,paper)}
    {axis(11,97,173,97)}{axis(92,17,92,178)}
    {path('M92 97L143 46 M133 50L143 46L139 56 M92 97L66.54 122.46 M76 119L66.54 122.46L70 113',1.35)}
    {path('M143 46L151 29H178 M67 123L38 154H17',1,gray)}
    {label(179,22,'60 mm')}{label(38,176,'30 mm')}
    {[30,132].map(y=><g key={y}>
      {hatch(265,y,17,34)}{rect(282,y,28,34)}{hatch(310,y,17,34)}
      {path(`M282 ${y}v34 M310 ${y}v34`,3,inside)}
    </g>)}
    {rect(257,26,8,144)}{rect(327,26,8,144)}
    {axis(215,98,381,98)}
    {arrow(205,98,255,98)}{arrow(387,98,337,98)}
    {label(296,90,'1200 N',red)}
    {label(91,207,'Face')}{label(297,207,'Axial section')}
  </>),
  'example-2':drawing("Coaxial rotors before engagement",
    "Both disks are shown from the same end with counterclockwise positive. The left view is the 0.20 kg·m² rotor at +100 rad/s. The right view is the 0.30 kg·m² rotor at −20 rad/s. They are still free.",246,<>
    {[107,313].map((x,j)=><g key={x} transform={`translate(${x} 109)`}>
      {hub(0,0,55)}
      {Array.from({length:6},(_,i)=><g key={i} transform={`rotate(${60*i})`}>{circle(0,30,5,wash)}</g>)}
      <g transform={j?'scale(-1 1)':undefined}>
        {path('M56 43A71 71 0 1 0 -56 43',2,motion,'none','5 4')}
        {arrow(-62,34,-56,43,motion)}
      </g>
      {label(0,-82,j?'−20 rad/s':'+100 rad/s',motion)}
      {label(0,85,j?'0.30 kg·m²':'0.20 kg·m²')}
    </g>)}
    {label(210,230,'Same viewing end · counterclockwise +',gray,'middle',14)}
  </>),
  'problem-1':drawing("Load through a friction stack",
    "In axial section the stack has four disks under one compressive load. Each adjacent pair makes one annular interface. Three interface planes are marked, extending from 20 to 60 mm radius above and below the shaft centerline.",224,<>
    {[27,131].map(y=><g key={y}>
      {[0,1,2,3].map(i=><g key={i}>
        {i%2===0?hatch(113+i*40,y,40,52):rect(113+i*40,y,40,52,wash)}
      </g>)}
      {[153,193,233].map(x=><g key={x}>{path(`M${x} ${y}v52`,3,inside)}</g>)}
    </g>)}
    {rect(104,24,9,162)}{rect(273,24,9,162)}
    {axis(24,105,373,105)}
    {arrow(59,105,102,105)}{arrow(323,105,284,105)}
    {label(80,95,'F',red)}{label(302,95,'F',red)}
    {path('M284 27H347 M37 79H99 M43 79V105 M40 85L43 79L46 85 M40 99L43 105L46 99 M340 27V105 M337 34L340 27L343 34 M337 98L340 105L343 98',1,gray)}
    {label(350,70,'60 mm',ink,'start')}{label(28,59,'20 mm',ink,'middle',15)}
    {label(193,211,'Three interface planes',inside)}
  </>),
  'problem-2':drawing("Brake and drive on one rotor",
    "A rotor begins at 100 rad/s in the positive clockwise direction chosen here. Drive torque 4 N·m acts clockwise and brake torque 16 N·m counterclockwise. The diagram shows directions with schematic arcs.",239,<>
    {hub(209,113,70)}
    {[0,60,120,180,240,300].map(a=><g key={a} transform={`rotate(${a} 209 113)`}>{circle(209,75,7,wash)}</g>)}
    {path('M145 45A94 94 0 0 1 273 45',2,motion,'none','5 4')}
    {arrow(265,38,273,45,motion)}
    {label(287,36,'100 rad/s',motion,'start')}
    {path('M141 59A87 87 0 0 0 152 181 M280 60A88 88 0 0 1 267 181',2,red)}
    {arrow(144,174,152,181)}{arrow(275,174,267,181)}
    {label(64,99,'Brake',red)}{label(64,122,'16 N·m',red)}
    {label(354,99,'Drive',red)}{label(354,122,'4 N·m',red)}
    {label(209,214,'J = 0.12 kg·m²')}
  </>),
} satisfies Figures
