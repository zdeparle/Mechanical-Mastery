import {green,axis,drawing,label,path,rect,circle,span,arrow,hatch,ink,gray,wash,red,motion,type Figures} from '../Ink'

const ends=<>
  {rect(29,31,27,36,wash,ink,3)}
  {path('M56 40L85 20V78L56 58Z',1.6,ink,wash)}
  {path('M98 31Q107 49 98 67M113 26Q125 49 113 72',1.4,gray)}
  {rect(321,38,62,22,wash,ink,5)}
  {path('M348 38V60M353 38V60M359 38V60',1,gray)}
  {circle(321,49,14,wash)}
  {path('M316 37V61M321 35V63M326 37V61',1,gray)}
</>

export const model={edition:'d4b63de828ee', ...drawing('The direct tone and one reflected wave',
  'In still air the microphone and source are stationary. The wall on the right moves left with speed u. The outgoing tone f and the echo travel on the same normal line, drawn slightly offset for clarity.',205,<>
  {hatch(352,31,14,144)}
  {path('M32 86H49L69 66V136L49 116H32Z',1.9,ink,wash)}
  {path('M78 83Q93 101 78 119M85 74Q109 101 85 128',1.4,gray)}
  {axis(100,101,352,101)}{rect(195,87,18,29,wash,ink,9)}
  {path('M187 103Q187 123 204 123Q221 123 221 103M204 123V143M187 143H221',1.8)}
  {arrow(114,65,350,65,green)}{arrow(350,151,224,151,red)}
  {label(180,50,'direct tone f',green)}{label(290,139,'echo',red)}
  {arrow(351,20,273,20,motion)}{label(254,26,'u',motion)}
  {label(57,184,'source')}{label(204,184,'microphone')}{label(351,192,'wall')}
</>)}

export default {
  assignment:drawing('Two candidate ducts and one moving receiver',
    'Two ducts share a right-facing opening. The upper duct, open at both ends, is 1.120 m long. The lower one has a closed left end and length 0.560 m. The receiver approaches a right outlet at 4.00 m/s. The two lengths are drawn to the same scale.',226,<>
    {[0,1].map((n)=>{const x=21+111*n,y=44+106*n;return <g key={n}>
      {rect(x,y,243-x,8,wash,ink)}{rect(x,y+36,243-x,8,wash,ink)}
      {n===1&&hatch(x,y+8,8,28)}
      {span(x,243,y-12,y,n?'0.560 m':'1.120 m')}
    </g>})}
    {label(132,113,'open at both ends')}
    {label(176,218,'closed at left')}
    {path('M257 52Q271 66 257 80M268 44Q290 66 268 88',1.3,gray)}
    {rect(355,48,25,36,wash,ink,12)}
    {arrow(367,106,294,106,motion)}{label(331,131,'4.00 m/s',motion)}
    {label(343,34,'receiver')}
  </>),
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
