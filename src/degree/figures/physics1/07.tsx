import {drawing,label,path,span,arrow,hub,ink,gray,wash,red,motion,type Figures} from '../Ink'

export default {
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
