import {drawing,arrow,axis,circle,label,path,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Vortex contribution at two radii",
    "Two concentric contours lie at radii 0.15 and 0.60 m. The inner tangential component is −4 m/s when counterclockwise is positive. A dashed motion arrow shows the clockwise contribution at the inner contour only.",247,<>
    {circle(153,122,100,paper,gray)}
    {circle(153,122,25,paper,ink)}
    {axis(37,122,272,122)}
    {circle(153,122,3,ink,ink)}
    {path('M153 122L82.29 192.71 M84.5 183L82.29 192.71L92 190',1.2)}
    {label(139,202,'0.60 m')}
    {circle(153,97,3.5,inside,inside)}
    {arrow(157,97,226,97,motion)}
    {label(192,81,'−4 m/s',motion)}
    {path('M173 137L278 164H303',1,gray)}
    {label(313,169,'0.15 m',ink,'start')}
    {path('M378 104A36 36 0 1 0 313 109',1.6,inside)}
    {arrow(309,99,313,109,inside,true,1.5)}
    {label(346,93,'+',inside)}
    {label(348,135,'Positive',inside,'middle',14)}
  </>),
  'assignment':drawing("Four tangential readings on a cylinder",
    "The top probe at 90° sees rightward speed 27 m/s. The bottom at 270° sees 21 m/s rightward. The right side at 0° sees 3 m/s downward and the left side at 180° sees 3 m/s upward. The labels retain the signed readings.",275,<>
    {circle(191,126,77,wash)}
    {axis(84,126,307,126)}{axis(191,20,191,231)}
    {arrow(191,49,326,49,motion)}{arrow(191,203,296,203,motion)}
    {arrow(268,126,268,141,motion)}{arrow(114,126,114,111,motion)}
    {[[191,49],[191,203],[114,126],[268,126]].map(([x,y],i)=><g key={i}>{circle(x,y,3,inside,inside)}</g>)}
    {label(241,31,'90° · −27',motion)}{label(246,230,'270° · +21',motion)}
    {label(59,107,'180° · −3',motion)}{label(333,111,'0° · −3',motion)}
    {label(210,260,'Signed uθ in m/s · CCW positive',gray,'middle',14)}
  </>),
} satisfies Figures
