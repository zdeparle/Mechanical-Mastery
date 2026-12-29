import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-3': drawing("Upper limit on a reported deviation",
    "A reported center of 9.8 μm has expanded uncertainty of 0.4 μm in either direction. A separate vertical line denotes the upper allowable deviation, 10.0 μm. The entire interval must be compared against this line.", 175, <>
    {path('M29 90H390',1,gray)}
    {path('M246 39V138',1.85,red,'none','5 3')}
    {path('M66 90H306M66 79V101M306 79V101',2.2,ink)}
    {circle(186,90,5,ink,ink)}
    {label(246,26,'Upper limit 10.0 μm',red)}
    {label(114,68,'±0.4 μm',gray)}
    {label(181,127,'9.8 μm')}
    {label(333,158,'Deviation',gray)}
  </>),
  'assignment': drawing("Two pressure channels, one reference",
    "The same additive reference offset with standard uncertainty 0.60 kPa affects both pressure channels. Four independent repeats per channel give outlet mean 151.8 kPa and inlet mean 49.7 kPa. Each mean is rounded separately for export.", 231, <>
    {rect(82,14,256,42,wash,ink,3)}
    {label(210,41,'Shared u = 0.60 kPa')}
    {path('M210 56V73H102 M210 73H318',1.6,red)}
    {arrow(102,73,102,103,red,true)}
    {arrow(318,73,318,103,red,true)}
    {[102,318].map((x,i)=><g key={x}>
     {rect(x-83,103,166,65,paper,ink,3)}
     {label(x,130,i?'Outlet mean':'Inlet mean')}
     {label(x,153,i?'151.8 kPa':'49.7 kPa')}
     {arrow(x,168,x,197,ink,true,1.4)}
     {label(x,218,'Round to 0.1 kPa',gray)}
    </g>)}
  </>),
} satisfies Figures
