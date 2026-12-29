import {drawing,arrow,circle,hatch,label,path,rect,gray,ink,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("One stroke on a level guide",
    "A ten kilogram carriage travels 0.40 m right against 15 N. Its speed rises linearly over 0.10 s, stays steady until 0.50 s and returns to zero at 0.60 s. The vertical speed scale is unspecified.",264,<>
    {path('M23 85H396V95H23Z',1.5,ink,wash)}
    {hatch(35,95,40,9)}{hatch(344,95,40,9)}
    {path('M129 36H215L229 65V74H115V65Z',1.7,ink,wash)}
    {[136,208].map(x=><g key={x}>{circle(x,76,9)}{circle(x,76,3,wash)}</g>)}
    {label(172,60,'10 kg')}
    {arrow(120,55,34,55)}{label(75,40,'15 N',red)}
    {path('M260 36H346L360 65V74H246V65Z',1.2,gray,'none','4 5')}
    {path('M258 76a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M330 76a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',1,gray,paper,'4 3')}
    {arrow(172,22,303,22,motion)}{label(365,27,'0.40 m',motion)}
    {path('M58 121V216H395',1.3)}
    {path('M111 151V216 M323 151V216',1,gray,'none','4 4')}
    {path('M58 216L111 151H323L376 216',2.6,motion)}
    {label(27,138,'v(t)',motion)}{label(217,184,'Area = 0.40 m',gray)}
    {[58,111,323,376].map((x,i)=><g key={x}>
      {path(`M${x} 216v5`,1)}
      {label(x,242,['0','0.10','0.50','0.60'][i])}
    </g>)}
    {label(217,244,'Time, s')}
  </>),
  'problem-3':drawing("Slider and horizontal resistance",
    "The 12 kg slider moves to the right and accelerates at +4.5 m/s². The horizontal resistance of 13 N acts to the left. A dashed arrow identifies the direction of acceleration.",171,<>
    {hatch(44,132,332,10)}{rect(30,117,360,15)}
    {path('M147 57H254L267 70V103H134V70Z',1.7,ink,wash)}
    {[156,245].map(x=><g key={x}>{rect(x-14,103,28,14,paper)}{path(`M${x-10} 110h20`,1,gray)}</g>)}
    {label(200,87,'12 kg')}{arrow(134,81,44,81)}{label(85,67,'13 N',red)}
    {arrow(200,39,345,39,motion)}{label(273,25,'+4.5 m/s²',motion)}
    {path('M293 89H354l-8-4 M354 89l-8 4',1,gray)}{label(377,94,'+x',gray)}
  </>),
} satisfies Figures
