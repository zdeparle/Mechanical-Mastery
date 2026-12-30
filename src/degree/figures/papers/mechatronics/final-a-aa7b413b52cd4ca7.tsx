import {drawing,arrow,circle,hatch,hub,label,path,rect,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Drive between motor and camera slide",
    "A motor with inertia 0.000060 kg·m² drives a drum of radius 20 mm through a 4 to 1 reduction. A taut line pulls the 3 kg slide on a horizontal guide at the specified 2 m/s² acceleration.",215,<>
    {rect(60,60,116,47,wash,ink,5)}
    {hatch(39,107,160,9)}{label(118,89,'3 kg')}
    {arrow(74,37,168,37,motion,true)}
    {label(185,42,'2 m/s²',motion,'start')}
    {hub(313,123,43)}{path('M176 80H313A43 43 0 0 1 356 123',2.2)}
    {path('M320 80L357 45H377',1,gray)}
    {label(370,34,'R20 mm')}
    {rect(23,145,100,35,wash,ink,3)}{label(73,168,'Motor')}
    {rect(162,145,67,35)}{label(195,168,'4 to 1',ink,'middle',14)}
    {path('M124 162H161M229 162H255V123H300',1.6,inside,'none','6 3')}
    {label(126,204,'J = 0.000060 kg·m²',inside,'middle',15)}
    {label(334,194,'Drum')}
  </>),
  6:drawing("Motion after the detector latches",
    "At x = −2.00 mm the carriage still moves at +80 mm/s. It continues for 6 ms at that speed before a constant deceleration of 2000 mm/s² brings it to rest. Time is schematic.",185,<>
    {arrow(62,129,398,129,ink,true,1.4)}{arrow(62,129,62,10,ink,true,1.4)}
    {label(75,22,'mm/s',ink,'start',14)}{label(397,151,'t')}
    {path('M62 47H152L365 129',2.4,inside)}
    {label(50,53,'+80',ink,'end')}
    {path('M152 52V136',1,gray,'none','4 4')}
    {label(278,68,'−2000 mm/s²',inside)}
    {label(62,152,'Latch')}{label(152,152,'6 ms')}
    {label(365,111,'Rest')}
    {label(215,178,'Schematic time axis',gray,'middle',14)}
  </>),
  9:drawing("Four captured edge times",
    "The four consecutive positive encoder edges lie at 5, 8, 12 and 17 ms on the same clock. Each mark represents one edge. There are 900 decoded edges per output turn.",147,<>
    {arrow(21,88,402,88,ink,true,1.4)}
    {[5,8,12,17].map(t=><g key={t}>
      {arrow(50+26*(t-5),88,50+26*(t-5),37,inside,true,1.7)}
      {label(50+26*(t-5),112,String(t))}
    </g>)}
    {label(210,21,'Positive edges',inside)}
    {label(210,138,'Capture time in ms',gray,'middle',15)}
  </>),
  13:drawing("Sampling and consumer timing",
    "Samples are taken every millisecond, starting at zero. The consumer resumes at 7.5 ms and use occurs at 8.2 ms. The marks give timing only, without distinguishing retained samples.",182,<>
    {arrow(32,95,401,95,ink,true,1.4)}
    {Array.from({length:9},(_,i)=><g key={i}>
      {path(`M${38+40*i} 88V102`,1,gray)}{circle(38+40*i,95,3,inside,inside)}
      {label(38+40*i,124,String(i),ink,'middle',15)}
    </g>)}
    {path('M338 95V44H260M366 95V28H358',1.7,red)}
    {label(251,49,'Resume 7.5 ms',red,'end')}
    {label(348,29,'Use 8.2 ms',red,'end',15)}
    {label(201,161,'Sample clock in ms',gray)}
  </>),
  19:drawing("Two position readings at different times",
    "The payload reading is 45.00 mm at 208 ms. The motor-side estimate is 45.30 mm at 210 ms. During the interval the payload travels at +110 mm/s. Each marker represents one original observation.",180,<>
    {arrow(25,101,401,101,ink,true,1.3)}
    {[93,327].map((x,i)=><g key={x}>
      {path(`M${x} 96V61`,1,gray)}
      {circle(x,101,4,inside,inside)}
      {label(x,32,i?'Motor estimate':'Payload',gray,'middle',15)}
      {label(x,53,i?'45.30 mm':'45.00 mm',inside)}
      {label(x,127,i?'210 ms':'208 ms')}
    </g>)}
    {arrow(151,80,280,80,motion,true)}{label(209,67,'+110 mm/s',motion,'middle',15)}
    {label(208,163,'Observation times',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
