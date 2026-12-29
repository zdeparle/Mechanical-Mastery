import {drawing,label,path,rect,circle,span,arrow,hatch,ink,gray,wash,red,motion,type Figures} from '../Ink'

const ends=<>
  {rect(29,31,27,36,wash,ink,3)}
  {path('M56 40L85 20V78L56 58Z',1.6,ink,wash)}
  {path('M98 31Q107 49 98 67M113 26Q125 49 113 72',1.4,gray)}
  {rect(321,38,62,22,wash,ink,5)}
  {path('M348 38V60M353 38V60M359 38V60',1,gray)}
  {circle(321,49,14,wash)}
  {path('M316 37V61M321 35V63M326 37V61',1,gray)}
</>

export default {
  'example-3':drawing('Which end moves through the air?',
    'In the upper trial the 680 Hz source moves toward a fixed receiver at 17 m/s. In the lower trial the receiver moves toward a stationary source at 17 m/s. The air is still. The curved marks identify the emitter and do not show crest spacing.',239,<>
    {ends}
    {arrow(146,49,244,49,motion)}{label(196,32,'17 m/s',motion)}
    {label(65,99,'Source')}{label(347,99,'Fixed')}
    {path('M31 118H388',1,gray)}
    <g transform="translate(0 119)">{ends}</g>
    {arrow(294,168,196,168,motion)}{label(248,151,'17 m/s',motion)}
    {label(70,218,'Fixed')}{label(340,218,'Receiver')}
  </>),
  'example-4':drawing('Two adjacent pressure readings',
    'Inside a uniform duct a stronger wave travels right and a weaker reflected wave travels left. Two adjacent scan positions are 0.200 m apart. The maximum pressure RMS is 3.00 Pa and the minimum is 1.00 Pa. The order drawn is illustrative.',245,<>
    {hatch(26,39,367,11,10)}{hatch(26,159,367,11,10)}
    {path('M151 20V81M269 20V81',1.2,gray)}
    {[151,269].map(x=><g key={x}>{circle(x,82,5,red,red)}{path('M'+x+' 91V187',1,gray,'none','4 4')}</g>)}
    {label(135,25,'3.00 Pa',ink,'end')}{label(282,25,'1.00 Pa',ink,'start')}
    {arrow(52,85,132,85,motion)}
    {arrow(356,123,290,123,motion)}
    {label(92,112,'Incident',motion,'middle',15)}
    {label(327,104,'Return',motion,'middle',15)}
    {span(151,269,208,179,'0.200 m')}
    {label(210,235,'Pressure RMS',gray)}
  </>)
} satisfies Figures
