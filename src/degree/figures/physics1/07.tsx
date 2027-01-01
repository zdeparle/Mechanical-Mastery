import {guide,tx,ty,axes} from '../Plane'
import {green,rect,circle,coil,drawing,label,path,span,arrow,hub,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'6b9b7a4e79a5', ...drawing('Pucks at first contact',
  'Puck m approaches along +x and puck n along +y. The disks touch on a line from the first center to the second whose rightward and upward components are in the ratio 3 to 4. The arrows show incoming velocities only.',244,<>
  {circle(151,167,51,wash,ink,2)}{circle(212.2,85.4,51,wash,ink,2)}
  {guide('M151 167H212.2V85.4')}{path('M151 167L212.2 85.4',1.7,ink)}
  {arrow(151,167,282,167,motion)}{arrow(212.2,85.4,212.2,11,motion)}
  {circle(151,167,3,ink)}{circle(212.2,85.4,3,ink)}
  {circle(181.6,126.2,3.7,red)}
  {label(128,156,'m')}{label(236,82,'n')}
  {label(290,159,'v',motion)}{label(232,18,'u',motion)}
  {label(182,190,'3')}{label(234,150,'4')}
  {axes(40,82,22,100)}{label(25,29,'y')}{label(101,101,'x')}
  {path('M185 127L279 115H300',1.2,red)}{label(309,120,'contact',red,'start')}
</>)}

export default {
  assignment:drawing('Impact speeds and bumper force on B',
    'Two carts approach along a rail, A from the left at 3.00 m/s and B from the right at 0.400 m/s. A separate 4.00 N pull acts leftward on A. The bumper force on B rises from zero to 325 N at 3 ms, then falls to zero at 8 ms.',251,<>
    {rect(89,43,91,28,wash,ink,3)}{rect(225,43,105,28,wash,ink,3)}
    {label(134,63,'A')}{label(277,63,'B')}
    {hub(104,79,8)}{hub(165,79,8)}{hub(241,79,8)}{hub(314,79,8)}
    {coil(180,57,225,3,6)}{path('M55 87H364',2)}
    {arrow(95,30,180,30,motion)}{arrow(319,30,264,30,motion)}
    {label(135,18,'3.00 m/s',motion)}{label(288,18,'0.400 m/s',motion)}
    {arrow(88,57,28,57,red)}{label(48,46,'4.00 N',red)}
    {axes(83,207,109,390,83,207)}
    {guide('M83 128H185V207')}{path('M83 207L185 128L355 207',2.5,green)}
    {ty(83,128,'325 N')}{tx(83,207,'0')}{tx(185,207,'3')}{tx(355,207,'8')}
    {label(390,228,'ms')}{label(303,131,'force on B',green)}
  </>),
  'example-1':drawing('Forces during bumper contact',
    'With right positive the bumper force rises from zero to 600 N and returns linearly to zero by 12.0 ms. The peak time is illustrative. A separate leftward 10.0 N force acts throughout. The second force uses an enlarged vertical scale.',295,<>
    {path('M78 41V147H371M78 175V231M78 183H371',1.5)}
    {path('M78 147L188 41L360 147',2.4,red)}
    {path('M78 41H185M360 153V249M78 235V249',1,gray,'none','4 4')}
    {path('M78 218H360',2.4,red)}
    {label(67,46,'600',red,'end')}{label(66,152,'0',gray,'end')}
    {label(67,188,'0',gray,'end')}{label(66,223,'−10',red,'end')}
    {label(87,24,'Bumper (N)',ink,'start')}
    {label(254,24,'Peak time NTS',gray,'start',15)}
    {label(197,204,'Other force (N)',ink)}
    {span(78,360,262,242,'12.0 ms')}
    {label(219,287,'Separate force scales',gray,'middle',15)}
  </>),
  'example-4':drawing('Two discharge directions',
    'In both cases the loaded hopper initially travels right at 3.00 m/s while the cable pulls left with 2.00 N. Case A discharges vertically relative to the hopper. Case B sends grains left at 4.00 m/s relative to it.',265,<>
    {[0,1].map(i=><g key={i} transform={'translate('+i*209+' 0)'}>
      {path('M50 58H172L122 128V148H100V128Z',2,ink,wash)}
      {path('M63 76Q89 70 112 76T159 76',1,gray)}
      {label(111,99,'10 kg')}
      {path('M75 93V130H100M147 93V130H122',2)}
      {hub(73,145,13)}{hub(149,145,13)}
      {path('M43 158H94M126 158H182',2)}
      {arrow(75,121,18,121)}
      {label(40,105,'2 N',red)}
      {arrow(64,43,158,43,motion)}
      {label(111,26,'3 m/s',motion)}
      {i===0?<>{arrow(111,152,111,209,motion)}{label(111,238,'Vertical')}</>:<>
        {path('M101 148V166H85V184H122V148',1.75,ink,wash)}
        {arrow(81,175,19,175,motion)}
        {label(105,209,'4 m/s',motion)}
        {label(105,235,'Relative to cart',ink,'middle',15)}
      </>}
    </g>)}
    {path('M208 14V243',1,gray)}
  </>)
} satisfies Figures
