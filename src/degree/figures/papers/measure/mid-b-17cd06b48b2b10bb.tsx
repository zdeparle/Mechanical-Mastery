import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, axis, arrow, type Drawing} from '../../Ink'

const amp=(x:number,y:number,minusOnTop=true)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -43L78 0L0 43Z',1.7,ink,wash)}{path('M8 -19H19M8 19H19'+(minusOnTop?' M13.5 13.5V24.5':' M13.5 -24.5V-13.5'),1.7)}</g>

export default {
  1:drawing("Reference and test cell",
    "The reference indicates 501.0 N with a certificate correction of −0.60 N. The test cell indicates 502.4 N. Its correction is unknown. Both observe the same applied load.", 174, <>
    {rect(23,33,175,117,paper)}{rect(222,33,175,117,paper)}
    {label(111,60,'Reference')}{label(310,60,'Test cell')}
    {label(111,87,'501.0 N')}{label(310,87,'502.4 N')}
    {path('M23 101H198 M222 101H397',1,gray)}
    {label(111,130,'Add −0.60 N',inside)}{label(310,130,'Add ?',inside)}
  </>),
  4:drawing("Input step and delayed response",
    "The imposed step at 0 s is from 20 to 80 °C. The channel waits 0.20 s before responding and reads 65 °C at 1.40 s. Only known input and response marks are drawn.", 226, <>
    {path('M71 20V163H392',1.2)}
    {path('M71 152V32H386',2,red)}{path('M71 152H113',3,inside)}
    {path('M71 62H365V167M113 152V177',1,gray,'none','4 5')}{circle(365,62,5,paper,inside,2)}
    {label(36,38,'80 °C',red)}{label(36,68,'65 °C',inside)}{label(36,158,'20 °C',inside)}
    {label(210,24,'Input',red)}{label(316,94,'Reading',inside)}
    {label(65,183,'0')}{label(113,202,'0.20 s')}{label(365,189,'1.40 s')}
  </>),
  5:drawing("One disturbance on both leads",
    "The same 0.400 V RMS disturbance reaches both amplifier inputs. The differential gain is 40 V/V and the allowed output contribution of this disturbance is 0.800 mV RMS.", 190, <>
    {amp(187,88,false)}{path('M51 69H187 M51 107H187 M265 88H383')}
    {arrow(107,30,107,68,inside,true)}{arrow(107,145,107,108,inside,true)}
    {label(106,21,'0.400 V RMS',inside)}{label(107,169,'0.400 V RMS',inside)}
    {label(286,33,'40 V/V')}{label(337,116,'Output limit')}{label(337,140,'0.800 mV RMS',red)}
  </>),
  6:drawing("Lower edges included",
    "An enlarged schematic shows three consecutive bins, including code 1638. Filled circles mark included edges, open circles excluded edges. Voltage increases to the right. Heights separate codes only.", 222, <>
    {[0,1,2].map(i=><g key={i}>{path('M'+(49+108*i)+' '+(137-42*i)+'h108',2,inside)}{circle(49+108*i,137-42*i,4,inside,inside)}{circle(157+108*i,137-42*i,4,paper,inside)}{label(103+108*i,123-42*i,['1637','1638','1639'][i])}</g>)}
    {path('M157 104V128M265 62V86',1,gray,'none','4 4')}
    {arrow(47,169,376,169,ink,true)}{label(75,47,'Bins',inside)}{label(203,200,'Voltage')}
  </>),
  9:drawing("Bidirectional check at a fixed load",
    "The two readings at the same force are 11.75 mV on loading and 11.51 mV on unloading. The local slopes are both 0.040 mV/N. No midpoint curve is shown.", 199, <>
    {axis(176,23,176,161)}
    {path('M64 77L288 21 M64 149L288 93',1.9,inside)}
    {circle(176,49,4,paper,inside,2)}{circle(176,121,4,paper,inside,2)}
    {label(346,38,'11.75 mV')}{label(346,61,'Loading',inside)}
    {label(346,112,'11.51 mV')}{label(346,135,'Unloading',inside)}
    {label(176,183,'Same force',gray)}{label(65,108,'0.040 mV/N',inside)}
  </>),
  12:drawing("Filter upstream of sampling",
    "A 1.5 V peak disturbance at 1800 Hz reaches the analog low-pass before sampling at 2000 Hz. The allowable aliased peak in the record is 0.030 V. No corner frequency is given.", 170, <>
    {rect(117,51,103,65,paper)}{rect(262,51,120,65,wash)}
    {arrow(17,84,117,84,inside,true)}{arrow(220,84,262,84,ink,true)}
    {label(60,50,'1800 Hz',inside)}{label(60,112,'1.5 V peak',inside)}
    {label(168,76,'Low-pass')}{label(168,99,'Corner ?')}
    {label(321,76,'Sampler')}{label(321,99,'2000 Hz')}
    {label(251,151,'Recorded limit 0.030 V',gray)}
  </>),
} satisfies Record<number,Drawing>
