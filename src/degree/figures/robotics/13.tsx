import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'
function chassis(x:number,y:number,dy:number){
 return <g transform={`translate(${x} ${y})`}>
   {rect(-43,-dy+9,108,2*dy-18,wash,ink,12)}
   {axis(-61,0,100,0)}{axis(0,-dy-19,0,dy+19)}
   {[-dy,dy].map(a=><g key={a}>
     {rect(-31,a-9,62,18,paper,ink,5)}
     {[-20,-10,0,10,20].map(p=><g key={p}>{path(`M${p} ${a-8}v16`,1,gray)}</g>)}
   </g>)}
   {circle(0,0,4,inside,inside)}
 </g>
}

export default {
  'example-1':drawing("Signed wheel travel viewed from above",
    "The base initially faces right along x. The left wheel is above the axle midpoint and rolls 0.25 m forward. The right wheel below rolls 0.35 m forward. Wheel centerlines are 0.50 m apart.",246,<>
    {chassis(156,120,76)}
    {arrow(190,44,266,44,motion)}{arrow(190,196,296.4,196,motion)}
    {label(316,49,'+0.25 m',motion)}{label(347,201,'+0.35 m',motion)}
    {label(157,26,'Left')}{label(156,224,'Right')}
    {arrow(259,120,344,120,gray,true,1.3)}{label(366,125,'+x',gray)}
    {path('M53 44H119 M53 196H119 M58 44V196 M55 52L58 44L61 52 M55 188L58 196L61 188',1,gray)}
    <g transform="translate(42 120) rotate(-90)">{label(0,0,'0.50 m')}</g>
  </>),
  'example-3':drawing("An offset camera on a turning base",
    "In plan the camera lies 150 mm forward and 350 mm left of the axle midpoint. The wheel centerlines are 400 mm apart. A curved arrow shows counterclockwise yaw. The base faces right.",298,<>
    {chassis(144,174,72)}
    {path('M157 141L198 48',6)}{path('M157 141L198 48',3.4,wash)}
    {circle(198,48,9,wash)}{circle(198,48,4,inside,inside)}
    {label(224,35,'Camera',inside,'start')}
    {path('M207 48H294 M213 174H294 M288 48V174 M285 56L288 48L291 56 M285 166L288 174L291 166',1,gray)}
    {label(304,116,'350',ink,'start')}
    {path('M144 94V33',1,gray)}
    {span(144,198,30,43,'150')}
    {path('M42 102H109 M42 246H109 M48 102V246 M45 110L48 102L51 110 M45 238L48 246L51 238',1,gray)}
    {label(32,179,'400',ink,'end')}
    {path('M244 174A100 100 0 0 0 220.6 109.72',1.8,motion,'none','6 4')}{arrow(227,118,220.6,109.72,motion)}
    {arrow(254,206,360,206,gray,true,1.4)}{label(309,229,'Forward',gray)}
    {label(260,280,'Plan view · mm',gray,'middle',15)}
  </>),
  'problem-3':drawing("Opposite signed wheel increments",
    "In the initial top view the base faces right. The left wheel above the axle midpoint travels 0.15 m backward and the right wheel below travels 0.15 m forward. Their centerlines are 0.50 m apart.",237,<>
    {chassis(194,111,69)}
    {arrow(160,42,103,42,motion)}{arrow(228,180,285,180,motion)}
    {label(57,31,'−0.15 m',motion)}{label(332,185,'+0.15 m',motion)}
    {label(194,22,'Left')}{label(194,209,'Right')}
    {label(350,117,'Forward +x',gray)}
    {label(50,113,'0.50 m')}
    {path('M101 42H92V180H154 M89 50L92 42L95 50 M89 172L92 180L95 172',1,gray)}
  </>),
} satisfies Figures
