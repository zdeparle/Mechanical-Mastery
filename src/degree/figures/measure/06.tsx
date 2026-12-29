import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Filtering before sampling",
    "An analog tone of 800 Hz at 200 mV peak enters an order-two Butterworth filter with a cutoff of 100 Hz. Only the filtered signal reaches the recorder at 900 samples per second. The arrows indicate signal order.", 172, <>
    {path('M15 78Q26 45 37 78T59 78T81 78T103 78',1.9,red)}
    {label(64,34,'800 Hz',red)}
    {label(64,123,'200 mV peak')}
    {arrow(104,78,144,78,ink,true,1.5)}
    {rect(144,41,121,77,wash,ink,3)}
    {label(205,67,'Order 2')}{label(205,96,'100 Hz')}
    {arrow(265,78,310,78,ink,true,1.5)}

    {rect(310,43,97,71,paper,ink,3)}
    {label(358,66,'Sample')}{label(358,93,'900 Hz')}
    {label(205,152,'Butterworth')}
  </>),
  'example-3': drawing("Limits of a midpoint converter",
    "The analog range starts at −2 V, included, and stops just short of +2 V. The input marker is at −0.60 V. The converter uses 3-bit midpoint reconstruction.", 147, <>
    {path('M42 79H378',2)}
    {circle(42,79,5.2,ink,ink)}{circle(378,79,5.2,paper,ink,2)}
    {path('M210 71V87',1.3,gray)}
    {arrow(159.6,41,159.6,75,red)}
    {label(159.6,27,'−0.60 V',red)}
    {label(42,108,'−2 V')}{label(210,108,'0 V')}{label(378,108,'+2 V')}
    {label(54,133,'Included',gray)}{label(361,133,'Excluded',gray)}
  </>),
  'assignment': drawing("A spur beyond the passband",
    "The desired input band extends from DC to 120 Hz. An independent 500 mV peak spur lies at 950 Hz. The nominal cutoff is 200 Hz. The sample rate is 1000 samples per second. Only analog frequencies are shown.", 208, <>
    {arrow(45,114,396,114,gray,true,1.5)}
    {rect(45,79,40.8,35,wash,green)}
    {path('M113 54V126',1.4,gray,'none','5 4')}
    {path('M368 114V52',2.4,red)}{circle(368,52,3.8,red,red)}
    {label(47,68,'Band',green)}
    {label(41,136,'DC')}{label(84,158,'120 Hz',green)}
    {label(107,33,'200 Hz nominal')}
    {label(326,31,'500 mV peak',red)}{label(361,140,'950 Hz',red)}
    {label(207,191,'Analog frequency',gray)}
  </>),
} satisfies Figures
