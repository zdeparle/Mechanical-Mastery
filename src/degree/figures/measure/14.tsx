import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two sections across a pump",
    "At the lower inlet water flows to the right at 2 m/s. The outlet center is 0.50 m higher, with speed 3 m/s and pressure 100 kPa above inlet. Arrow lengths follow speed. Elevation and diameter have independent scales.", 231, <>
    {path('M20 138H147 M147 182H20 M236 50H394M236 85.926H394',1.8)}
    {path('M147 138L236 50 M147 182L236 85.926',1.8)}
    {circle(190,117,38,paper,ink,2)}

    {arrow(165,143,215,91,ink,true,1.9)}
    {arrow(43,160,103,160,motion)}{arrow(284,67.963,374,67.963,motion)}
    {label(74,125,'2 m/s',motion)}
    {label(328,32,'3 m/s',motion)}
    {label(328,111,'+100 kPa',red)}
    {path('M236 67.963H105M147 160H105M118 67.963V160M118 67.963l-3 9h6ZM118 160l-3 -9h6Z',1,gray,gray)}
    {label(68,95,'0.50 m')}
    {label(190,210,'Pump')}
    {label(357,210,'NTS',gray)}
  </>),
  'example-2': drawing("Drive, shaft and pump boundaries",
    "In plan view the drive receives 450 W electrically and turns the pump shaft at 1200 rpm with 3 N·m torque. The liquid crosses the pump at 2.5 L/s with pressure rise 120 kPa. The two measurement sections have equal elevation and equal speed.", 202, <>
    {rect(92,83,86,73,wash,ink,8)}
    {rect(178,112,100,15,paper,ink)}
    {arrow(20,119,92,119,red)}
    {label(49,99,'450 W',red)}
    {label(135,125,'Drive')}
    {label(226,71,'1200 rpm')}
    {label(226,94,'3 N·m')}
    {circle(316,119,38,wash,ink,2)}
    {path('M288 95L316 81L344 95',1.4)}
    {label(316,124,'Pump')}
    {arrow(316,191,316,157,green,true)}
    {arrow(316,81,316,46,green,true)}
    {label(316,30,'+120 kPa',green)}
    {label(261,186,'2.5 L/s',green)}
  </>),
} satisfies Figures
