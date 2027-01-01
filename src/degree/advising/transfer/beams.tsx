import {arrow,axis,circle,drawing,gray,green,ink,label,path,rect,red,span,wash} from '../../figures/Ink'
import {numerical as ask,text} from '../../instruction'
import type {Application} from './types'

function normal(x:number,y:number,sign:1|-1){
  return <>
    {circle(x,y,9,'none',green)}
    {sign>0?circle(x,y,2.25,green,green):path('M'+(x-4)+' '+(y-4)+'l8 8m-8 0l8 -8',1.8,green)}
  </>
}

function selector(E:string,B:string,b:string,what:'return'|'spot'|'mass'|'gap'){
  const gap=what==='gap',spot=what==='spot',reverse=what==='mass'
  const result=spot?' The recorded impact is at y = +40 mm.':gap?' The available depth to the right of the entry plane is d.':''
  return drawing('View from +z',
    'A selected ion enters along +x at the origin. The electric field points up. The selector magnetic field points toward you. '+
    (reverse?'The bend field points away.':'The bend field also points toward you.')+result,251,<>
      {rect(23,36,155,157,wash,gray)}
      {rect(202,36,146,157,wash,gray)}
      {label(100,23,'selector')}
      {label(275,23,'bend region')}
      {axis(8,115,370,115)}
      {path('M202 25V107M202 123V206',3)}
      {arrow(34,115,195,115,red)}
      {label(89,139,spot?'negative ions':'positive ions',red)}
      {label(193,136,'O',ink,'end')}
      {arrow(48,98,48,54,green)}
      {label(61,79,'E '+E,green,'start')}
      {normal(47,166,1)}
      {label(63,172,'B '+B,green,'start')}
      {normal(237,166,reverse?-1:1)}
      {label(253,172,'b '+b,green,'start')}
      {arrow(281,88,281,55,ink,true,1.5)}
      {arrow(281,88,323,88,ink,true,1.5)}
      {label(269,60,'y')}
      {label(334,93,'x')}
      {spot&&<>
        {circle(202,53,5,red,red)}
        {label(216,58,'spot',red,'start',15)}
      </>}
      {label(191,223,'x = 0',ink,'end')}
      {gap?span(202,348,238,200,'d'):label(213,223,'detector',ink,'start')}
    </>,378)
}

const given='Ions pass undeflected along +x through a selector with E along +y and B along +z. At the origin they enter a uniform magnetic field in x > 0 with no electric field. '
const ideal=' Treat the ions as nonrelativistic. Ignore fringe fields, collisions and gravity.'

export default [
  {task:ask(
    given+'The selector uses 9.00 kV/m and 0.30 T. The bend field is 0.20 T along +z. For a positive ion with m/q = 2.00 × 10⁻⁷ kg/C, find the signed y coordinate where it first returns to x = 0.'+ideal,
    'Return coordinate','mm',-60,.05,
    'Resolve the direction of the magnetic force at entry. Then draw the full path up to the second crossing of the detector plane.',
    [
      text('Through the selector the forces balance. The bend region uses the same speed and a different magnetic field.',
        String.raw`v=9000/0.30=30\,000\ \mathrm{m/s}`),
      text('The magnetic force is toward −y at entry. The center of the circular path is one radius below the origin.',
        String.raw`r=(m/q)v/b=0.030\ \mathrm m`),
      text('The first return occurs after half a revolution, at y = −2r = −60 mm.')
    ],
    'At the return the velocity points along −x and the force points toward +y, back toward the same center.',
    [[-30,'That is the coordinate of the circle center. Continue the trajectory until it meets x = 0.'],
     [60,'For a positive charge, +x crossed with +z points down.'],
     [-40,'Use the bend field to find the radius. The selector field determines the speed.']]
  ),drawing:selector('9 kV/m','0.30 T','0.20 T','return')},
  {task:ask(
    given+'A negative ion with m/|q| = 1.50 × 10⁻⁷ kg/C lands at y = +40.0 mm on its first return to x = 0. The bend field is 0.25 T along +z and the selector field B is 0.15 T. What electric field magnitude was used in the selector?'+ideal,
    'Electric field magnitude','V/m',5000,1,
    'Start at the detector. Locate the center of the circle and determine the speed needed to bend that tightly.',
    [
      text('The return point and the entrance are opposite ends of a diameter. A negative charge curves upward at entry, consistent with the observed spot.',
        String.raw`r=0.0200\ \mathrm m,\quad v=\frac{rb}{m/|q|}=\frac{0.0200(0.25)}{1.50\times10^{-7}}`),
      text('The selector cancels electric and magnetic forces even for a negative charge. Multiplying the speed by 0.15 T gives E = 5,000 V/m.')
    ],
    'Increasing the selector field E at fixed magnetic fields would increase both the speed and the distance to the spot.',
    [[10000,'The detector displacement spans the diameter. Convert it to a radius before finding the speed.'],
     [-5000,'The charge reverses both selector forces. Their balance still gives a positive field magnitude.']]
  ),drawing:selector('?','0.15 T','0.25 T','spot')},
  {task:ask(
    given+'Two positive species have mass-to-charge ratios of 4.00 × 10⁻⁷ and 4.50 × 10⁻⁷ kg/C. Use E = 6.00 kV/m, B = 0.20 T and a bend field of 0.40 T along −z. At the first return to x = 0, find y for the larger ratio minus y for the smaller ratio.'+ideal,
    'Signed separation','mm',7.5,.01,
    'Only the bend field points into the page. Decide which side of the entrance receives the ions before subtracting spot positions.',
    [
      text('The selector passes both species at 30,000 m/s. The bend field along −z gives positive ions a force toward +y at entry. The larger mass-to-charge ratio gives the larger radius.',
        String.raw`r_1=30.00\ \mathrm{mm},\qquad r_2=33.75\ \mathrm{mm}`),
      text('Measure the two diameters from the same origin. Subtract in the requested order.',
        String.raw`y_2-y_1=2(33.75-30.00)=+7.50\ \mathrm{mm}`)
    ],
    'Changing only the sign of the bend field would mirror the spots across the x axis and reverse the signed separation.',
    [[3.75,'The radius difference describes the separation of circle centers. The detector records the other ends of the two diameters.'],
     [-7.5,'Check the direction of the bend field. Here it points along −z.']]
  ),drawing:selector('6 kV/m','0.20 T','0.40 T','mass')},
  {task:ask(
    given+'Set E = 6.00 kV/m and B = 0.20 T. Two positive species have m/q of 1.00 × 10⁻⁷ and 1.40 × 10⁻⁷ kg/C. Adjust the bend field magnitude along +z so that the first returns to x = 0 are at least 16.0 mm apart. What is the least depth d along +x that contains both paths? The available height is unrestricted and touching the depth limit is allowed.'+ideal,
    'Required depth','mm',28,.01,
    'Distinguish the greatest x coordinate of each arc from its displacement along the detector. The ratio of the two radii is fixed.',
    [
      text('At common speed and field, the larger radius is 1.40 times the smaller one. Spot spacing equals twice the radius difference.',
        String.raw`2(1.40r-r)\ge16\ \mathrm{mm}\quad\Rightarrow\quad r\ge20\ \mathrm{mm}`),
      text('The greatest x coordinate occurs halfway around each semicircle. The larger circle therefore sets a minimum depth of 1.40 × 20 mm = 28 mm.')
    ],
    'At 30,000 m/s a bend field of 0.15 T gives 20 and 28 mm radii. The spots then lie 40 and 56 mm below the entry point.',
    [[56,'That measures along the detector plane. Depth runs perpendicular to that plane.'],
     [20,'This depth fits only the smaller path.'],
     [14,'The 16 mm requirement applies to the difference between spot locations. Each spot lies a diameter from the origin.']]
  ),drawing:selector('6 kV/m','0.20 T','?','gap')}
] satisfies Application[]
