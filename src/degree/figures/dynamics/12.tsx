import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, type Figures} from '../Ink'

export default {
  'example-3': drawing("Rotor spin within carrier motion",
    "The instantaneous xz section shows a rotor with fixed center O. Its unit axis e points 0.8 along x and 0.6 along z. Spin relative to the carrier is +3 rad/s about e. The carrier turns at +10 rad/s about vertical z. Positive y points into the page.", 260, <>
    {axis(31,151,391,151)}{axis(174,15,174,243)}
    <g transform="translate(174 151) rotate(-36.8699)">
      {rect(-99,-5,197,10,paper)}
      {rect(-20,-56,40,112,wash,ink,4)}
      {rect(-12,-56,23,112,paper,gray,3)}{rect(-32,-15,64,30,wash,ink,2)}
      {axis(-108,0,110,0)}
      {circle(0,0,4,paper,red,2)}
    </g>
    {arrow(174,93,174,16,motion)}{label(158,41,'10 rad/s',motion,'end')}
    {arrow(256,89.5,347,21.25,motion)}
    {label(340,68,'3 rad/s',motion)}{label(374,26,'e',motion)}
    {label(193,24,'+z',gray)}{label(393,143,'+x',gray)}{label(121,140,'O')}
    {circle(46,177,10,paper,gray)}{path('M40 171L52 183M52 171L40 183',1.5,gray)}{label(46,207,'+y',gray)}
    {label(293,211,'e = (0.8, 0, 0.6)',ink,'middle',15)}
    {label(303,238,'Axis components',gray,'middle',15)}
  </>),
  'assignment': drawing("Rotor between two bearings",
    "The 10 kg rotor has its center midway between A and B, 0.40 m apart. In the instantaneous xz section, positive spin points toward B and positive steering points upward. Gravity points down. The bearing forces are unknown.", 253, <>
    {axis(211,13,211,212)}{rect(42,122,334,16,paper,ink,1)}
    {[78,344].map((x,i)=><g key={x}>
      {rect(x-19,92,38,30,wash,ink,2)}{rect(x-19,138,38,30,wash,ink,2)}
      {circle(x,111,8)}{circle(x,149,8)}{path('M'+(x-14)+' 111h28 M'+(x-14)+' 149h28',1,gray)}
      {label(x,190,i?'B':'A')}
    </g>)}
    {rect(178,66,66,128,wash,ink,4)}{rect(188,66,46,128,paper,gray)}
    {rect(161,112,100,36,wash,ink,2)}
    {axis(21,130,404,130)}{circle(211,130,5,paper,red,2)}
    {label(211,175,'10 kg',ink,'middle',15)}
    {arrow(211,61,211,15,motion)}{label(196,36,'2 rad/s',motion,'end')}{label(231,27,'+z',gray)}
    {arrow(269,63,383,63,motion)}{label(323,48,'300 rad/s',motion)}{label(396,69,'+x',gray)}
    {arrow(28,35,28,95)}{label(45,72,'g',red)}
    {span(78,344,236,198,'0.40 m')}
  </>),
} satisfies Figures
