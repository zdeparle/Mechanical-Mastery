import {drawing,label,path,rect,circle,axis,arrow,paper,ink,gray,red,motion,type Figures} from '../Ink'

export default {
  'example-3':drawing('A slider with two stops',
    'Global coordinates are in millimeters. A horizontal rail begins at (2, 5), extends 4 mm in positive x and ends at a stop. A separate point marks the target at (8, 4). Both axes use the same scale.',304,<>
    {arrow(43,240,382,240,gray,true,1.35)}
    {arrow(43,240,43,18,gray,true,1.35)}
    {path('M43 65H113V240M43 100H323V240',1,gray,'none','5 4')}
    {path('M113 65H253M113 53V77M253 53V77',3)}
    {circle(113,65,5,ink,ink)}
    {label(113,43,'Start')}{label(252,43,'Stop')}
    {circle(323,100,5,paper,red,2)}
    {label(323,133,'Target',red)}
    {arrow(140,146,212,146,motion)}
    {label(177,127,'Travel',motion)}
    {label(25,70,'5')}{label(25,105,'4')}
    {label(113,263,'2')}{label(323,263,'8')}
    {label(64,27,'y',gray)}{label(394,245,'x',gray)}
    {label(208,287,'Coordinates in mm',gray)}
  </>),
  'problem-1':drawing('Probe reading beside an unrestricted rail',
    'The rail passes through zero and extends in both senses along a line of slope 4/3. Positive travel points toward (3, 4). The measured point is at (4, −5) mm. Neither its closest point nor its signed travel is marked.',336,<>
    {axis(35,149,382,149)}{axis(184,14,184,306)}
    {path('M80.5 287L276.25 26',8.5,ink)}
    {path('M80.5 287L276.25 26',6,paper)}
    {arrow(184,149,256,53,motion)}
    {label(275,49,'(3, 4)',motion,'start')}
    {path('M184 269H280V149',1,gray,'none','5 4')}
    {circle(280,269,5,paper,red,2)}
    {label(291,278,'(4, −5)',red,'start')}
    {label(162,134,'O',gray)}
    {label(393,153,'x',gray)}{label(164,26,'y',gray)}
    {label(208,323,'Position in mm',gray)}
  </>),
  assignment:drawing('Plan and elevation of a limited stage',
    'The stage starts at (1, 2, 0) mm. The solid path ends at 10 mm along (2, 1, 2)/3. The separate square is the measured point at (8, 4, 6) mm. The views share an x coordinate scale. The abbreviated range is not marked.',274,<>
    {path('M209 16V249',1,gray)}
    {label(105,26,'Plan')}{label(313,26,'Elevation')}
    {[27,228].map((x,i)=><g key={x}>
      {axis(x,203,x+166,203)}{axis(x,218,x,58)}
      {path('M'+(x+18)+' '+(i?203:167)+'l120 '+(i?-120:-60),2.7)}
      {circle(x+18,i?203:167,4,ink,ink)}
      {circle(x+138,i?83:107,4,paper,ink,2)}
      {rect(x+140,i?91:127,8,8,paper,red)}
      {label(x+169,223,'x',gray)}{label(x+15,64,i?'z':'y',gray)}
    </g>)}
    {circle(48,249,4,ink,ink)}{label(62,254,'Start',ink,'start')}
    {circle(146,249,4,paper,ink,2)}{label(160,254,'Stop',ink,'start')}
    {rect(229,245,8,8,paper,red)}{label(247,254,'Measurement',red,'start')}
  </>)
} satisfies Figures
