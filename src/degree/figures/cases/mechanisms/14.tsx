import {arrow,axis,circle,drawing,gray,hatch,ink,label,paper,path,rect,red,wash,type Drawing} from '../../Ink'

function bearing(x:number){
  return <g transform={'translate('+x+' 107)'}>
    {rect(-11,-27,22,54,wash,ink,2)}
    {rect(-11,-12,22,24,paper)}
    {circle(0,-19,5.2)}{circle(0,19,5.2)}
    {hatch(-17,27,34,9,7)}
  </g>
}
function shaft(a:number){
  // Scale 0.8 units/mm. Both projections retain a common x origin at 139.
  return <>
    {bearing(a)}{bearing(331)}
    {rect(20,99,361,16)}
    {rect(73,81,36,52,paper,ink,5)}
    {path('M78 82V132 M104 82V132',1,gray)}
    {rect(243,69,32,76,paper,ink,2)}
    {path('M248 70V144 M270 70V144',1.4,gray)}
    {axis(13,107,403,107)}
    {axis(91,71,91,147)}
    {axis(259,54,259,154)}
    {arrow(91,29,91,78,red)}
    {label(103,24,'2.40 kN',red)}
    {label(101,50,'−y',red,'start')}
    {circle(259,107,10,paper,red,2)}
    {circle(259,107,3.2,red,red)}
    {path('M268 99L288 62V51',1,red)}
    {label(288,21,'Belt, 1.60 kN',red)}
    {label(288,46,'+z out',red)}
    {label(a,69,'A')}
    {label(331,69,'B')}
    {path('M25 179H390 M'+a+' 148V186 M91 146V186 M259 150V186 M331 148V186',1,gray)}
    {arrow(373,179,397,179,ink)}
    {label(392,167,'x')}
    {label(a,204,a===139?'0':'−120')}
    {label(91,204,'−60')}
    {label(259,204,'150')}
    {label(331,204,'240')}
    {label(210,229,'Positions in mm')}
  </>
}
export default {
  main:drawing('Overhung roller loads',
    'The shaft runs rightward along x. The roller at −60 mm carries 2.40 kN downward during printing. Bearing A is at 0 and B at 240 mm. The belt force of 1.60 kN at 150 mm points out of the page in both operating intervals. Bearing reactions are omitted.',245,shaft(139)),
  transfer:drawing('Relocated left bearing',
    'A is now at −120 mm, with the roller at −60 mm, belt at 150 mm and B at 240 mm. During printing the roller force points down. The belt force points out of the page during printing and cleaning. The roller force vanishes during cleaning.',245,shaft(43))
} satisfies {main:Drawing,transfer:Drawing}
