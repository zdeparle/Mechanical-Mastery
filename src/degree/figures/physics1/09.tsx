import {paper,drawing,label,path,rect,circle,axis,arrow,hatch,hub,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'f97648ac6799', ...drawing('Positive directions at the belt',
  'The upright wheel has radius R. Rightward translation of the center and belt and counterclockwise rotation are the positive conventions for v, u and w. The axes do not fix the signs of the initial velocities.',234,<>
  {circle(199,99,74,wash,ink,2.2)}{hub(199,99,15)}
  {rect(43,173,312,22,wash,ink,11)}{hub(54,184,8)}{hub(344,184,8)}
  {arrow(199,99,323,99,motion)}{label(331,91,'+v',motion)}
  {arrow(139,212,272,212,motion)}{label(296,218,'+u',motion)}
  {path('M146 25A91 91 0 0 0 108 99',2,motion)}{path('M102 88L108 99L115 89',2,motion)}
  {label(102,34,'+w',motion)}
  {arrow(199,99,146.67,151.33,ink,false,1.3)}{label(159,121,'R')}
  {circle(199,173,3.5,red)}
</>)}

export default {
  assignment:drawing('Three routes for the same 10.0 N pull',
    'Three separate trials use the same outer rolling radius 0.150 m and inner hub radius 0.090 m. The arrows are horizontal and point right. The cord touches the top or bottom of the hub. In the middle trial a bearing transfers force through the axis. No friction direction is assumed.',221,<>
    {[74,210,346].map((x,i)=><g key={i} transform={`translate(${x} 104)`}>
      {label(0,-74,['upper cord','bearing','lower cord'][i])}
      {hatch(-59,50,118,9)}
      {circle(0,0,50,wash,ink,2)}
      {circle(0,0,30,paper,ink,1.8)}{hub(0,0,9)}
      {axis(-57,0,56,0)}{axis(0,-56,0,49)}
      {arrow(0,30*(i-1),66,30*(i-1),red)}
      {circle(0,30*(i-1),2.7,red)}
      {label(0,90,['+0.090 m','0','−0.090 m'][i])}
    </g>)}
  </>),
  'example-1':drawing('A thin hoop on a fixed incline',
    'The plane rises 22.5 degrees toward the right. A thin hoop of radius R starts from rest on it. The radius drawn to the point of contact is perpendicular to the incline.',265,<>
    <g transform="translate(200 161) rotate(-22.5)">
      {hatch(-168,0,191+168,10,12)}
      {circle(0,-69,69,wash)}{circle(0,-69,64)}
      {circle(0,-69,2.8,ink)}
      {path('M0 -69V0M12 0V-12H0',1.1,gray)}
    </g>
    {label(209,126,'R')}
    {path('M44.79 225.29H381M145 225.29A100.21 100.21 0 0 0 137.37 186.94',1.15,gray)}
    {label(198,211,'22.5°')}
    {label(321,60,'Thin hoop')}{path('M327 72L310 83H244',1,gray)}
  </>),
  'example-3':drawing('A lump arriving at the free tip',
    'A 1.50 kg uniform bar hangs vertically at rest. Its lower tip is 0.800 m below a fixed frictionless pivot. A 0.250 kg lump approaches that tip horizontally from the left at 4.00 m/s and sticks.',302,<>
    {hatch(202,16,106,12)}
    {path('M224 28L245 62H265L286 28Z',1.6,ink,wash)}
    {rect(245,46,20,229,wash,ink,9)}
    {circle(255,55,6)}{circle(255,265,5)}
    {label(196,62,'Pivot',ink,'end')}
    {label(134,145,'1.50 kg bar')}{path('M162 155H240',1,gray)}
    {circle(54,265,16,wash)}
    {arrow(76,265,216,265,motion)}
    {label(64,229,'0.250 kg')}{label(167,250,'4.00 m/s',motion)}
    {path('M272 55H355M272 265H355M348 55V265M343 65L348 55L353 65M343 255L348 265L353 255',1,gray)}
    <g transform="translate(348 161) rotate(-90)">{label(0,5,'0.800 m')}</g>
  </>),
  'example-4':drawing('A stationary disk meets a running belt',
    'At this instant a 2.00 kg solid disk has no translation or spin. Its rim rests on the upper run of a belt moving right at 3.00 m/s. Radius is 0.100 m. The kinetic coefficient at contact is 0.250.',276,<>
    {rect(29,176,362,55,wash,ink,27.5)}
    {hub(57,203.5,24)}{hub(363,203.5,24)}
    {path('M57 182H363M57 225H363',1,gray)}
    {circle(195,97,79,wash)}
    {circle(195,97,3,ink)}
    {path('M195 97L250.86 41.14M241 44L250.86 41.14L248 51',1,gray)}
    {label(314,31,'0.100 m',ink,'start')}
    {path('M255 39L282 25H305',1,gray)}
    {label(195,134,'2.00 kg')}
    {circle(195,176,3,red,red)}
    {path('M201 176L285 172L316 143H394',1,red)}{label(336,130,'μₖ = 0.250',red)}
    {arrow(117,203,300,203,motion)}
    {label(209,259,'3.00 m/s',motion)}
  </>),
  'problem-3':drawing('The point touching the stationary floor',
    'The center of a wheel moves right at steady speed V, rolling without slip. The marked material point P on the rim is at the bottom, touching a floor fixed in the observer’s frame.',263,<>
    {hatch(31,211,367,14,11)}
    {circle(173,117,94,wash)}{circle(173,117,83)}
    {circle(173,117,8,wash)}
    {axis(173,28,173,212)}
    {arrow(183,117,333,117,motion)}
    {label(299,96,'V',motion)}
    {label(149,167,'R')}
    {circle(173,211,5,red,red)}
    {label(280,197,'P',red)}
    {path('M180 209L254 192H265',1,red)}
    {label(211,250,'Floor frame',gray)}
  </>)
} satisfies Figures
