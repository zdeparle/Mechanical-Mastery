import {drawing,label,path,arrow,axis,hatch,ink,red,gray,wash,type PairDrawings} from '../Ink'

// Axial scale 0.45 drawing unit per mm. The section widths are schematic.
function mandrel(second:boolean){
  return <>
    {hatch(17,61,19,98)}
    {path('M36 82H198V90H333V130H198V138H36Z',1.65,ink,wash)}
    {path('M198 90V130 M200 81H333 M200 139H333',1.1,gray)}
    {axis(29,110,331,110)}
    {arrow(333,110,403,110)}
    {label(373,136,second?'4.00 kN':'4.50 kN',red)}
    {[229,262,295,328].map(x=><g key={x}>{arrow(x,42,x-24,42,red,false,1.7)}</g>)}
    {label(266,25,second?'20.0 kN/m':'18.0 kN/m',red)}
    {label(43,73,'A')}
    {label(192,72,'B')}
    {label(345,95,'C')}
    {label(115,163,'180 mm²')}
    {label(266,163,'100 mm²')}
    {path('M36 167V204 M198 143V204 M333 145V204 M36 197H333',1,gray)}
    {path('M44 194l-8 3 8 3Z M190 194l8 3 -8 3Z M206 194l-8 3 8 3Z M325 194l8 3 -8 3Z',1,gray,gray)}
    {label(117,190,'360 mm')}
    {label(266,190,'300 mm')}
    {!second&&<>
      {path('M243 61V141',1.6,ink,'none','5 4')}
      {path('M243 61H257',1,ink)}
      {label(263,67,'B + 100 mm',ink,'start')}
    </>}
  </>
}

export default {
  a:drawing('Sleeve drag and the requested section','A is fixed axially. Right of the shoulder B the sleeve drags to the left. A dashed line marks the section 100 mm beyond B. The end pull points right.',216,mandrel(false)),
  b:drawing('Mandrel during the second pass','The 360 mm segment from A to B has the larger area. Only the next 300 mm under the sleeve carries distributed drag. The actuator at C pulls right.',216,mandrel(true))
} satisfies PairDrawings
