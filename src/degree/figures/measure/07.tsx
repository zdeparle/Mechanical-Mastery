import {drawing, ink, paper, wash, red, gray, path, rect, label, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Measured and padded record lengths",
    "The first 600 entries contain the measurements. A second record retains those samples and adds zeros at the end to reach 2400 entries. Both share the same sampling rate of 2400 samples per second. Lengths are proportional to entry count.", 183, <>
    {rect(42,45,84,25,wash,ink)}
    {rect(42,109,84,25,wash,ink)}
    {hatch(126,109,252,25,9)}
    {path('M126 37V144',1.6,red,'none','6 4')}
    {label(84,31,'600')}
    {label(154,63,'Measured',ink,'start')}
    {label(259,99,'Zeros')}
    {span(42,378,173,137,'2400 entries')}
  </>),
  'example-3': drawing("Equal bins of voltage spectral density",
    "The band contains twenty adjacent bins, each 2 Hz wide and 0.002 V²/Hz high. The frequency increases to the right. The origin of the band and frequencies outside it are unspecified.", 194, <>
    {Array.from({length:20},(_,i)=><g key={i}>
     {rect(47+16*i,57,16,73,i===8?paper:wash,gray)}
    </g>)}
    {path('M47 57H367',2.1,red)}
    {arrow(30,130,395,130,ink,true,1.3)}
    {label(213,29,'0.002 V²/Hz',red)}
    {path('M175 137V145M191 137V145M175 140H191 M183 140V169H157',1.2,gray)}
    {label(144,174,'2 Hz',ink,'end')}
    {label(318,172,'Frequency',gray)}
  </>),
} satisfies Figures
