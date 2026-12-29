import {drawing,label,path,rect,circle,axis,arrow,hatch,coil,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

function sliders(held:boolean){
  return <>
    {path('M28 116H392M28 123H392',1.8)}
    {rect(63,64,65,52,wash,ink,3)}
    {rect(292,64,65,52,wash,ink,3)}
    {coil(128,90,292,8,12)}
    {label(95,96,'1')}{label(325,96,'2')}
    {label(210,55,'6 N/mm')}
    {held?<>{hatch(47,53,16,63)}{label(82,36,'Held',gray)}</>:arrow(71,43,121,43,motion)}
    {arrow(300,43,350,43,motion)}
  </>
}

export default {
  'example-3':drawing('Two sliders, one changed constraint',
    'Both sliders share a straight guide and one 6 N/mm spring. Rightward is positive for both. In the upper configuration both can move, while in the lower configuration the first is held at zero. The geometry shown is the relaxed reference.',308,<>
    {sliders(false)}
    {path('M34 148H386',1,gray)}
    <g transform="translate(0 161)">{sliders(true)}</g>
  </>),
  assignment:drawing('Applied force and permitted displacement',
    'Separate coordinate diagrams. The force lies in the first quadrant with components 18 N and 6 N. In displacement coordinates the allowable region is a disk of radius 3 mm. The actual displacement has not been marked.',258,<>
    {path('M211 22V237',1,gray)}
    {label(103,33,'Force')}{label(317,33,'Displacement')}
    {axis(22,165,190,165)}{axis(43,77,43,193)}
    {path('M43 121.5H173.5V165',1,gray,'none','4 4')}
    {arrow(43,165,173.5,121.5,red)}
    {label(24,127,'6')}{label(175,189,'18')}
    {circle(314,135,70,wash,inside)}
    {axis(232,135,396,135)}{axis(314,54,314,209)}
    {path('M314 135L363.497 85.503M355 90L363.497 85.503L359 94',1.25)}
    {label(334,101,'3')}
    {label(108,236,'N',gray)}{label(316,236,'mm',gray)}
  </>)
} satisfies Figures
