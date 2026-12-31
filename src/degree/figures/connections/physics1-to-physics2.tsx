import {drawing,label,path,circle,arrow,ink,paper,red,gray,green,wash,type PairDrawings} from '../Ink'

function view(){
  return <>
    {arrow(40,63,40,24,ink,true,1.5)}
    {arrow(40,63,83,63,ink,true,1.5)}
    {label(19,26,'+y')}
    {label(99,69,'+x')}
    {circle(40,63,7,paper)}
    {circle(40,63,2,ink)}
    {label(40,88,'+z')}
  </>
}

export default {
  a:drawing('Mirror calibration viewed from +z','View from positive z. The pivot lies halfway between the two parallel force lines. The load on the right points up and the one on the left points down.',220,<>
    {view()}
    {path('M116 102L350 102L350 120H116Z',1.6,ink,wash)}
    {circle(233,111,10,paper)}
    {circle(233,111,3,ink)}
    {label(233,88,'pivot')}
    {circle(131,111,3,ink)}
    {circle(335,111,3,ink)}
    {arrow(131,111,131,182)}
    {arrow(335,111,335,40)}
    {label(143,162,'12 mN',red,'start')}
    {label(323,61,'12 mN',red,'end')}
    {label(131,95,'x = −12 mm')}
    {label(335,144,'x = +12 mm')}
    {label(233,209,'spring  −48 μN·m',gray)}
  </>),
  b:drawing('Coil moment and field at switch-on','Viewed from positive z, the magnetic moment points along positive x and the uniform field along negative y. Both directions are shown at the initial orientation.',220,<>
    {view()}
    {[130,191,304,365].map(x=><g key={x}>{arrow(x,36,x,164,green,true,1.65)}</g>)}
    {label(251,22,'0.250 T',green)}
    {path('M218 48V149',8,ink)}
    {path('M218 48V149',4,paper)}
    {circle(218,99,8,paper)}
    {circle(218,99,2.5,ink)}
    {arrow(226,99,330,99,red)}
    {label(251,85,'moment',red)}
    {label(241,201,'spring  −48 μN·m',gray)}
  </>)
} satisfies PairDrawings
