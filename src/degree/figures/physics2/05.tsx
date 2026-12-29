import {drawing,label,path,circle,span,axis,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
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
