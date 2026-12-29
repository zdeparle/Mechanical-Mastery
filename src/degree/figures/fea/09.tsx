import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("A corner shape in two coordinate systems",
    "A square in ξ and η maps to a rectangle from x equal to 0 to 8 mm and y equal to 0 to 4 mm. The same lower-left corner and element center are marked on both views.",205,<>
    {rect(26,39,124,124)}{rect(213,54,184,92)}
    {axis(16,101,163,101)}{axis(88,26,88,175)}
    {axis(213,100,397,100)}{axis(305,54,305,146)}
    {[[26,163],[213,146]].map(([x,y],i)=><g key={i}>{circle(x,y,5,inside,inside)}</g>)}
    {circle(88,101,3.5,paper,inside)}{circle(305,100,3.5,paper,inside)}
    {label(104,25,'η')}{label(168,91,'ξ')}
    {label(88,194,'Reference',gray)}
    {span(213,397,181,152,'8 mm')}
    {label(305,35,'4 mm high',gray)}
    {arrow(171,100,201,100,gray,true,1.45)}
  </>),
  'example-3':drawing("A tapered element and four interior points",
    "The element extends from y equal to −10 to +10 mm. Its top edge is three times the width of the bottom edge. Four marked points are the images of the two-by-two Gauss locations. The grid shows constant ξ and η lines.",259,<>
    {path('M42 42H378L266 154H154Z',1.7,ink,wash)}
    {[-.5,0,.5].map(s=><g key={s}>
      {path(`M${210+168*s} 42L${210+56*s} 154 M${98-56*s} ${98-56*s}H${322+56*s}`,.92,gray,'none','4 4')}
    </g>)}
    {[-1,1].flatMap(j=>[-1,1].map(i=>{
      const xi=i/Math.sqrt(3),eta=j/Math.sqrt(3)
      return <g key={`${i}/${j}`}>{circle(210+112*xi*(1+eta/2),98-56*eta,4.5,inside,inside)}</g>
    }))}
    {label(42,28,'−30')}{label(378,28,'+30')}
    {label(210,28,'y = +10')}
    {label(141,175,'−10')}{label(279,175,'+10')}
    {label(210,202,'y = −10')}
    {circle(65,233,4,inside,inside)}{label(82,238,'Gauss points · x, y in mm',inside,'start',15)}
  </>),
} satisfies Figures
