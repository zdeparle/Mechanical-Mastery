import {red,rect,arrow,hatch,coil,drawing,label,path,circle,span,axis,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export const model={edition:'29ae3e5d919e', ...drawing('A narrowing resistive trace',
  'The trace runs from the inlet at u = 0 to the outlet at u = 1. Its cross-sectional area decreases and its resistivity rises along the length L. Terminals maintain a fixed voltage magnitude v. The silhouette represents taper schematically.',198,<>
  {path('M55 61Q176 89 362 92V114Q176 117 55 145Z',2,ink,wash)}
  {rect(42,54,13,98,wash,ink,2)}{rect(362,82,13,42,wash,ink,2)}
  {axis(23,103,396,103)}{path('M48 54V30H159M368 82V30H257',1.5)}
  {circle(159,30,3)}{circle(257,30,3)}
  {label(209,35,'v')}{label(85,92,'A')}
  {label(93,126,'u = 0')}{label(309,79,'u = 1')}
  {span(55,362,178,153,'L')}
</>)}

export default {
  assignment:drawing('A resistive element in a fixed bath',
    'A current source sets one of two test currents through the sensing element. The voltage is read across the element. A separate thermal path of 1000 K/W links its temperature to the bath. The electrical and thermal connections are distinct.',208,<>
    {path('M47 74V41H186V59M47 114V149H186V131',1.8)}
    {circle(47,94,20)}{arrow(47,105,47,83,ink,false,1.4)}
    <g transform="translate(186 95) rotate(90)">{coil(-36,0,36,4,8)}</g>
    {label(116,25,'0.50 or 1.00 mA')}
    {label(137,100,'R(T)')}{label(201,55,'+')}{label(201,147,'−')}
    {path('M201 95H323',1.7,red,'none','6 4')}
    {label(260,83,'1000 K/W',red)}
    {hatch(324,39,22,116)}
    {path('M347 97H365',1.2)}{label(387,102,'bath')}
    {label(119,188,'electrical loop')}{label(296,188,'thermal path',red)}
  </>),
  'example-1':drawing('The signed current record',
    'The plot starts at zero and rises linearly to +6 mA at 2 ms. It holds to 5 ms, when it jumps to −2 mA. That value continues through 9 ms. The horizontal axis is zero current.',252,<>
    {path('M69 21V208M69 152H391',1.6)}
    {path('M69 44H137V152M69 188H375V152',1,gray,'none','5 4')}
    {path('M69 152L137 44H239M239 188H375',2.55,inside)}
    {path('M239 44V188',1.25,inside,'none','4 4')}
    {circle(69,152,3,inside,inside)}
    {label(51,49,'+6',ink,'end')}{label(51,157,'0',ink,'end')}{label(51,193,'−2',ink,'end')}
    {label(102,23,'mA')}
    {[0,2,5,9].map(n=><g key={n}>{path('M'+(69+34*n)+' 148V156',1.4)}
      {label(69+34*n,229,n.toString())}</g>)}
    {label(318,229,'ms',gray)}
  </>),
  'example-2':drawing('A tapered resistance strip',
    'Plan of a strip with a uniform thickness h. The width increases in a straight taper from w to 2w over length L. A narrow transverse slice marks one possible position. The taper is exaggerated.',241,<>
    {path('M72 85L347 52V184L72 151Z',1.7,ink,wash)}
    {path('M183 71.68L193 70.48V165.52L183 164.32Z',1.6,inside,paper)}
    {axis(60,118,365,118)}
    {path('M64 85H26M64 151H26M34 85V151M30 94L34 85L38 94M30 142L34 151L38 142M354 52H390M354 184H390M382 52V184M378 62L382 52L386 62M378 174L382 184L386 174',1.05,gray)}
    {label(34,123,'w')}{label(382,123,'2w')}
    {label(185,29,'Slice',inside)}
    {path('M188 40V66',1,inside)}
    {span(72,347,218,191,'L')}
    {path('M72 157V191',1,gray)}
    {label(285,146,'NTS',gray)}
  </>)
} satisfies Figures
