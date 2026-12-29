import {drawing, ink, paper, red, gray, path, rect, circle, label, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("One recorder with two input paths",
    "An ideal source drives the 10 kΩ series resistance of the sensor. The recorder connects 90 kΩ and 10 nF in parallel across the two output terminals. The lower terminal is the voltage reference.", 214, <>
    {path('M50 55H311V173H50ZM228 55V173',1.6,ink)}
    {circle(50,114,22)}
    {path('M45 106h10m-5 -5v10m-5 12h10',2,red)}
    {label(82,119,"Source",ink,'start')}
    {rect(104,46,50,18)}
    {label(129,37,"10 kΩ",ink,'middle')}
    {path('M184 24H394V194H184V24',1,gray,'none','6 4')}
    {circle(228,55,3.1,ink,ink)}{circle(228,173,3.1,ink,ink)}{rect(219,89,18,50)}
    {label(248,94,"90 kΩ",ink,'start')}
    {rect(295,110,32,8,paper,paper)}
    {path('M293 110h36m-36 8h36',2.4,ink)}

    {label(358,120,'10 nF')}
    {circle(184,55,4,paper,ink)}{circle(184,173,4,paper,ink)}
    {label(167,81,'+',red)}{label(167,160,'−',red)}
    {label(288,44,'Recorder')}
    {path('M50 173v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
  </>),
  'problem-5': drawing("Timestamp and acquisition instant",
    "The assigned timestamp is at the left tick. The actual sampling instant lies 0.50 ms later. The upper line represents a full cycle of the same 100 Hz tone for scale, with no prescribed starting phase.", 181, <>
    {span(49,369,40,69,'One cycle at 100 Hz')}
    {path('M49 69H369',1.6)}
    {path('M49 86H369 M49 80V111',1.3,gray)}
    {path('M65 78V117L80 137H124',1.8,red)}
    {path('M49 107V160H124',1.1,gray)}
    {label(135,143,'0.50 ms later',red,'start')}
    {label(135,166,'Timestamp',ink,'start')}
  </>),
  'assignment': drawing("Two channels sharing a timestamp",
    "At a common recorded time, the torque channel is sampled first. The speed channel is acquired 1/480 s later, although it carries the same label. One full period of the 40 Hz component sets the horizontal scale. Waveform phase is separate from this timing offset.", 208, <>
    {span(103,367,36,59,'One cycle at 40 Hz')}
    {path('M103 77H367 M103 132H367',1.25,ink)}
    {path('M103 56V160 M125 113V162',1.4,gray,'none','5 4')}
    {circle(103,77,4.2,ink,ink)}{circle(125,132,4.2,red,red)}
    {label(90,83,'Torque',ink,'end')}{label(90,138,'Speed',ink,'end')}
    {path('M103 163H125 M103 158V168M125 158V168 M114 164V181H156',1.25,red)}
    {label(168,187,'1/480 s',red,'start')}
    {label(226,103,'Same timestamp',gray)}
  </>),
} satisfies Figures
