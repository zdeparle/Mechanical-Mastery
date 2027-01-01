import {arrow,circle,drawing,gray,green,ink,label,path,red} from '../../figures/Ink'
import {numerical as ask,text} from '../../instruction'
import type {Application} from './types'

function sector(deg:number,inner:number,outer:number|undefined,innerCCW:boolean){
  const a=(180-deg)*Math.PI/360
  const b=Math.PI-a
  const y=159
  const point=(r:number,angle:number)=>[190+r*Math.cos(angle),y-r*Math.sin(angle)] as const
  const line=(r:number)=>path('M'+point(r,a)+'A'+r+' '+r+' 0 0 0 '+point(r,b),2.5)
  const R=133,r=outer?R*inner/outer:62
  const first=innerCCW?1:-1
  const sense=innerCCW?'counterclockwise':'clockwise'
  return drawing('Current around the sector',
    'Seen from +z, the '+deg+'° sector has a '+sense+' inner current at radius '+inner+' mm. Two radial wires join it to the outer arc'+
    (outer?' of radius '+outer+' mm.':' of unknown radius.'),225,<>
      {path('M'+point(R,a)+'L190 '+y+'L'+point(R,b),1,gray,'none','5 4')}
      {line(R)}{line(r)}
      {path('M'+point(R,a)+'L'+point(r,a)+'M'+point(R,b)+'L'+point(r,b),2.5)}
      {arrow(190+first*13,y-r,190-first*13,y-r,red)}
      {arrow(190-first*18,y-R,190+first*18,y-R,red)}
      {circle(190,y,3.2,ink,ink)}
      {label(190,181,'O')}
      {label(191,y-(r+R)/2+5,deg+'°',green)}
      {label(32,211,'r = '+inner+' mm',ink,'start')}
      {label(348,211,outer?'R = '+outer+' mm':'R = ?',ink,'end')}
      {path('M'+point(R,2.04)+'L72 44H49',1,gray)}
      {label(35,50,'R',ink)}
      {path('M'+point(r,1.2)+'L300 118H325',1,gray)}
      {label(340,123,'r',ink)}
    </>,380)
}

const plane='A thin closed wire in vacuum lies in the xy plane. '
const constants=' View the circuit from +z. Use μ₀ = 4π × 10⁻⁷ T·m/A.'

export default [
  {task:ask(
    plane+'Two semicircular arcs centered at O lie above the x axis. Radial wires connect their ends. Current of 1.80 A follows the 30 mm inner arc counterclockwise and the 90 mm outer arc clockwise. Find the signed z component of the field at O.'+constants,
    'Field along z','μT',4*Math.PI,.01,
    'Consider the direction from each short length of wire to O. Which parts have zero cross product? How does the arc contribution depend on its radius?',
    [
      text('The radial wires contribute zero at O. Along an arc each element is perpendicular to its radius. Its length element is R dθ, leaving one inverse power of R.',
        String.raw`|B|=\frac{\mu_0 I}{4\pi}\frac{\theta}{R}`),
      text('The inner current produces a positive contribution. The outer current produces a negative one. Use π radians for each.',
        String.raw`B_z=10^{-7}(1.80)\pi\left(\frac1{0.030}-\frac1{0.090}\right)=4\pi\ \mu\mathrm T`)
    ],
    'This is about +12.57 μT. If the radii were equal, the two oppositely directed arc contributions would cancel.',
    [[-4*Math.PI,'Look toward the page from +z. The smaller arc carries counterclockwise current.'],
     [8*Math.PI,'The two arc currents circulate in opposite senses. Combine the contributions with signs.'],
     [6*Math.PI,'The outer arc is farther from O but still contributes.']]
  ),drawing:sector(180,30,90,true)},
  {task:ask(
    plane+'Radial wires join two concentric arcs of radii 40 and 100 mm. Both subtend 120°. The current travels clockwise on the inner arc. A uniform background field points along +z and has magnitude 2.50π μT. What current magnitude makes the total field at the common center O vanish?'+constants,
    'Current','A',2.5,.005,
    'Find the signed field from one ampere of current. Convert the angle to radians before using the arc length.',
    [
      text('Both radial links point along lines through O, so they give zero field there. The outer arc gives positive z and the inner arc negative z.',
        String.raw`\frac{B_z}{I}=10^{-7}\frac{2\pi}{3}\left(\frac1{0.100}-\frac1{0.040}\right)=-\pi\ \mu\mathrm{T/A}`),
      text('The wire must supply −2.50π μT. Dividing by the field per ampere gives 2.50 A.')
    ],
    'With the current reversed the fields would add at O. The total would then be 5π μT.',
    [[1.5,'This would cancel the background using the inner arc alone. The return arc opposes the inner contribution.'],
     [2.5/3,'The wire covers only a third of a turn on each arc.']]
  ),drawing:sector(120,40,100,false)},
  {task:ask(
    plane+'An upper semicircle of radius 40 mm carries 2.40 A from right to left. A lower semicircle of radius 120 mm carries it back from left to right. Both are centered at O. Short straight segments along the x axis join the arcs on either side of O. Find the signed z field at O.'+constants,
    'Field along z','μT',8*Math.PI,.01,
    'Trace each semicircle around O. A return wire need not circulate in the opposite sense.',
    [
      text('Following the current from the right end of the smaller arc, its polar angle increases from 0 to π. On the larger arc the angle continues from π to 2π. The radial links give zero field at O.'),
      text('Both arcs therefore contribute along +z.',
        String.raw`B_z=10^{-7}(2.40)\pi\left(\frac1{0.040}+\frac1{0.120}\right)=8\pi\ \mu\mathrm T`)
    ],
    'The smaller semicircle gives 6π μT and the larger 2π μT. Equal radii would turn the path into one complete circular loop.',
    [[4*Math.PI,'Look at the direction around O on the lower half. The current heads right there and left on the upper half.'],
     [-8*Math.PI,'Viewed from +z, the upper arc carries current from the right side to the left. Check the corresponding right-hand rule.']]
  ),drawing:drawing('Two sides of the diameter',
    'The upper 40 mm semicircle carries current leftward at its top. The lower 120 mm semicircle carries current rightward at its bottom. Their links lie on the x axis on either side of O.',247,<>
      {path('M232 87A42 42 0 0 0 148 87H64A126 126 0 0 0 316 87H232',2.5)}
      {arrow(202,45,178,45)}
      {arrow(172,213,208,213)}
      {circle(190,87,3,ink,ink)}
      {label(190,108,'O')}
      {path('M218 56L258 27H276 M299 150H313L326 174',1,gray)}
      {label(283,32,'40 mm',ink,'start')}
      {label(326,193,'120 mm')}
      {label(50,74,'x axis')}
    </>,380)},
  {task:ask(
    plane+'The boundary of a 90° annular sector consists of two concentric arcs and two radial wires. The 40.0 mm inner arc carries 4.00 A clockwise. The outer arc carries it back. With no external field, the measured z component at the center O is −3.00π μT. Find the outer radius.'+constants,
    'Outer radius','mm',100,.05,
    'Isolate the field that the return arc must produce before solving for its radius. Check that the result exceeds 40 mm.',
    [
      text('A quarter turn subtends π/2 radians. The inner arc gives −5π μT, and the radial links give zero. The outer arc must give +2π μT.'),
      text('For equal currents and angles, field magnitudes vary inversely with radius.',
        String.raw`R=(40.0\ \mathrm{mm})\frac{5\pi}{2\pi}=100\ \mathrm{mm}`)
    ],
    'A very large outer radius would leave nearly −5π μT. The measured value lies between that limit and full cancellation.',
    [[40*5/3,'The measured value is the net field. First subtract the signed contribution of the inner arc.'],
     [16,'For a fixed angle and current, a weaker field requires a larger radius.']]
  ),drawing:sector(90,40,undefined,false)}
] satisfies Application[]
