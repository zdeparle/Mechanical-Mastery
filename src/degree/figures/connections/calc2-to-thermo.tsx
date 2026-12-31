import {drawing,label,path,rect,hatch,coil,arrow,ink,gray,wash,motion,red,type PairDrawings} from '../Ink'

// The piston face is shown at the beginning of each stroke.
// The outline at right marks its finishing location.
function stroke(second:boolean){
  const start=second?185:125,finish=second?275:245
  return <>
    {hatch(46,64,291,9)}
    {hatch(46,153,291,9)}
    {rect(46,73,9,80)}
    {rect(55,73,start-55,80,wash)}
    {rect(start,73,12,80,wash,ink,1)}
    {path('M'+finish+' 58V81 M'+finish+' 147V169',1.2,gray,'none','4 4')}
    {hatch(355,82,11,62)}
    {coil(start+12,113,355,6,11)}
    {label((start+367)/2,98,'spring')}
    {label((start+367)/2,146,'100 kPa')}
    {label(second?119:90,123,'gas')}
    {path('M'+start+' 57V29 M'+finish+' 57V29',1,gray)}
    {arrow(start,39,finish,39,motion,true)}
    {label(start,22,second?'20 mm':'x = 0')}
    {label(finish,22,second?'50 mm':'40 mm')}
    {path('M'+start+' 163v25H'+(start+24),1,gray)}
    {label(start+32,193,'0.00300 m²',ink,'start')}
    {second&&<>
      {arrow(89,45,89,103,red)}
      {label(89,34,'60.0 J',red)}
    </>}
  </>
}

export default {
  a:drawing('First stroke of the dosing piston','The piston starts at x = 0. The dashed end position is 40 mm farther out. The spring and the air at 100 kPa are on the outer side of the piston.',211,stroke(false)),
  b:drawing('Expansion while the gas receives heat','The gas receives 60.0 J during the stroke from 20 mm to the dashed position at 50 mm. The atmosphere and spring remain on the outside.',211,stroke(true))
} satisfies PairDrawings
