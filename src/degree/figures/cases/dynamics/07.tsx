import {arrow,axis,circle,drawing,gray,ink,label,motion,paper,path,red,wash,type Drawing} from '../../Ink'

// Particle centre follows R = 96 drawing units. Guide face is one marker radius farther out.
const edge=(r:number,a:number)=>[170+r*Math.sin(a),124+r*Math.cos(a)].join(' ')
const rail=<>
  {path('M170 226 A102 102 0 0 0 170 22 V12 A112 112 0 0 1 170 236 Z',1.55,ink,wash)}
  {path(Array.from({length:34},(_,k)=>'M'+edge(102,(k+.1)*Math.PI/34)+' L'+edge(112,(k+.8)*Math.PI/34)).join(' '),.85,gray)}
  {axis(170,15,170,225)}
  {path('M164 124h12 M170 118v12',1.4)}
  {label(150,129,'O')}
  {label(152,27,'Crest',ink,'end')}
  {arrow(50,38,50,89,ink)}
  {label(69,70,'g')}
  {path('M250 52 L292 36 H310',1,gray)}
  {label(319,41,'Guide',ink,'start')}
</>
export default {
  main:drawing('Inside the circular guide',
    'In side view the marker starts directly below O and moves right at 4.60 m/s. Its centre follows a 0.650 m radius while in contact. Measure θ from the downward radius toward the right. The guide ends above O. Gravity points down.',252,<>
      {rail}
      {path('M170 124 L'+edge(102,Math.PI/3),1.2,gray)}
      {path('M170 161 A37 37 0 0 0 '+edge(37,Math.PI/3),1.5)}
      {label(199,177,'θ')}
      {path('M125 180H170',1,gray)}
      {label(120,185,'R = 0.650 m',ink,'end')}
      {circle(170,220,6,red,red)}
      {arrow(54,220,161,220,motion)}
      {label(60,211,'4.60 m/s',motion,'start')}
    </>),
  transfer:drawing('Tangential impulse at the side',
    'An upward impulse J acts at the rightmost point of the guide. The radius from O to the marker is horizontal and the impulse is vertical. The launch and guide remain unchanged.',252,<>
      {rail}
      {axis(162,124,269,124)}
      {path('M170 140H186V124',1.3)}
      {label(213,150,'90°')}
      {circle(266,124,6,red,red)}
      {path('M266 115V56',8,paper)}
      {arrow(266,114,266,56,red)}
      {label(249,95,'J',red)}
      {arrow(54,220,161,220,motion)}
      {label(54,206,'Launch',ink,'start')}
    </>)
} satisfies {main:Drawing,transfer:Drawing}
