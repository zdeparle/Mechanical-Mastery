import {drawing,arrow,circle,hub,label,path,rect,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'
function brake(effort:boolean){
  return <>
    {rect(34,65,297,13,wash,ink,2)}
    {path('M88 72 l-14 21 h28 Z',1.5,ink,paper)}
    {path('M68 93 H108 M78 93l-6 7 M89 93l-6 7 M100 93l-6 7',1.4)}
    {circle(88,71.5,4,paper)}
    {label(86,25,'x = 0')}
    {path('M88 34 V62',1,gray)}
    {circle(120.2,175,69,wash,ink,1.6)}
    {path('M51.2 71.5 V175 A69 69 0 0 0 189.2 175 V71.5',3.3,inside)}
    {circle(51.2,71.5,4,inside,inside)}
    {circle(189.2,71.5,4,inside,inside)}
    {label(47,54,'−0.08 m')}
    {label(189,54,'+0.22 m')}
    {label(31,127,'L',inside)}
    {label(208,127,'R',inside)}
    {hub(120.2,175,10)}
    {path('M156 193 A40 40 0 1 0 84 193',1.9,red)}
    {path('M83 180 L84 193 L74 184 Z',1.5,red,red)}
    {label(120,215,effort?'+M':'M',red)}
    {path('M168 225 L224 225',1.1,gray)}
    {label(235,230,'Radius 0.15 m',ink,'start')}
    {label(235,201,'Axis x = 0.07 m',ink,'start')}
    {circle(295,71.5,3)}
    {effort?<>{arrow(295,63,295,12,red)}{label(309,32,'120 N',red,'start')}</>:label(294,40,'No effort',gray)}
    {label(294,100,'x = 0.45 m')}
    {label(235,161,effort?'Positive M is CCW':'M = 72 N·m CCW',red,'start')}
  </>
}
export default {
  main:drawing("Lever, band and drum",
    "Two vertical band runs meet the lever to the left and right of the pivot. The band wraps under the drum. A 120 N upward effort acts on the right. The curved arrow defines positive applied couple M.",263,<>
    {brake(true)}
  </>),
  transfer:drawing("Band without lever effort",
    "The lever keeps its left and right band connections. No effort acts at the handle. A counterclockwise applied couple of 72 N·m acts on the drum. The band still follows the lower half of the rim.",263,<>
    {brake(false)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
