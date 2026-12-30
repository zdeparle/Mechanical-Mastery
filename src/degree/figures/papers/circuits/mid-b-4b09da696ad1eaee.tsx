import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, arrow, span, type Drawing} from '../../Ink'

const ohm=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.85)}</g>
const winding=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0',1.85)}</g>
const dot=(x:number,y:number)=>circle(x,y,3.2,ink,ink,1)
const earth=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-13 9H13 M-8 14H8 M-3 19H3',1.8)}</g>
const volt=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{circle(0,0,19,paper,ink,1.8)}{path('M-13 0H-4 M-8.5 -4.5V4.5'+(a%180?' M8.5 -4.5V4.5':' M4 0H13'),1.7,red)}</g>
const current=(x:number,y:number,down=false)=><g transform={'translate('+x+' '+y+')'}>{circle(0,0,19,paper,ink,1.8)}{arrow(0,down?-11:11,0,down?11:-11,red,false,1.9)}</g>

export default {
  1:drawing("Device terminal references",
    "Terminal a is marked positive for the voltage reference, yet the measured value is −8 V. The current reference points upward through the device from b to a and reads +0.25 A.", 177, <>
    {path('M210 22V58M210 118V154')}{rect(174,58,72,60,wash,ink,5)}
    {dot(210,22)}{dot(210,154)}{label(232,27,'a')}{label(232,159,'b')}
    {label(145,64,'+',red)}{label(145,122,'−',red)}{label(108,94,'−8 V',red)}
    {arrow(278,120,278,56,green,true)}{label(297,94,'+0.25 A',green,'start')}
  </>),
  2:drawing("Two steps of a ladder",
    "A 15 V terminal feeds a through 2 kΩ. Branches run through 6 kΩ from a to ground, 1 kΩ from a to b, and 2 kΩ from b to ground.", 187, <>
    {path('M31 46H70 M126 46H212 M268 46H322V70 M322 126V151H164V126 M164 70V46')}
    {circle(31,46,4)}{label(34,31,'15 V')}
    {ohm(98,46)}{ohm(240,46)}{label(98,29,'2 kΩ')}{label(240,29,'1 kΩ')}
    {dot(164,46)}{dot(322,46)}{label(164,29,'a',red)}{label(322,29,'b',red)}
    {ohm(164,98,90)}{ohm(322,98,90)}{label(144,103,'6 kΩ',ink,'end')}{label(342,103,'2 kΩ',ink,'start')}
    {dot(243,151)}{earth(243,151)}
  </>),
  3:drawing("A current sink at b",
    "A 5 kΩ resistor feeds a from +10 V. A returns to ground via 10 kΩ and connects to b through 2 kΩ. At b the separate 4 kΩ branch and 1.0 mA sink both return to ground.", 192, <>
    {path('M28 44H60 M116 44H178 M234 44H364V80 M364 118V154H146V127 M146 71V44 M265 44V71 M265 127V154')}
    {circle(28,44,4)}{label(31,28,'+10 V')}{ohm(88,44)}{label(88,26,'5 kΩ')}
    {ohm(206,44)}{label(206,26,'2 kΩ')}{dot(146,44)}{label(146,27,'a',red)}
    {dot(265,44)}{label(265,27,'b',red)}
    {ohm(146,99,90)}{label(124,105,'10 kΩ',ink,'end')}{ohm(265,99,90)}{label(246,105,'4 kΩ',ink,'end')}
    {current(364,99,true)}{label(323,68,'1.0 mA',red)}{dot(265,154)}{earth(265,154)}
  </>),
  5:drawing("Current at the marked plate",
    "A current entering the marked capacitor plate is +3.0 mA over 0 to 4 ms. The next 2 ms have a level of −1.0 mA. Dotted guides indicate the interval limits.", 193, <>
    {path('M76 15V154 M76 115H400',1.3)}
    {path('M76 43H268V139H364V115M76 139H268',1,gray,'none','3 4')}
    {path('M76 43H268 M268 139H364',2.6,red)}
    {label(43,48,'+3.0',red)}{label(43,145,'−1.0',red)}{label(57,120,'0')}
    {label(92,24,'i (mA)',ink,'start')}{label(76,171,'0')}{label(268,171,'4.0')}{label(364,171,'6.0')}
    {label(157,171,'t (ms)')}
  </>),
  6:drawing("New loop at the switch",
    "The clockwise current reference passes upward through a source with its positive terminal below. The source has 6.0 V magnitude. A 12 Ω resistor and 60 mH inductor complete the loop.", 180, <>
    {path('M90 80V45H190 M246 45H306V71 M306 127V151H90V118')}
    {volt(90,99,-90)}{label(60,104,'6.0 V',red,'end')}
    {ohm(218,45)}{label(218,28,'12 Ω')}{winding(306,99,90)}{label(329,104,'60 mH',ink,'start')}
    {arrow(102,45,168,45,green,true)}{label(131,28,'+0.80 A',green)}
    {label(197,108,'At connection',gray)}
  </>),
  11:drawing("Two samples during relaxation",
    "The two markers show 5 and 2 V readings separated by 8.0 ms. A horizontal reference at 1.0 V marks the final level. The absolute observation times are unspecified.", 198, <>
    {path('M54 17V156H391',1.2)}
    {path('M54 34H122V166 M54 106H315V166',1,gray,'none','3 4')}
    {path('M54 130H391',1.6,green,'none','6 4')}
    {circle(122,34,5,red,red)}{circle(315,106,5,red,red)}
    {label(34,40,'5.0')}{label(34,112,'2.0')}{label(120,124,'Final 1.0 V',green)}
    {label(75,24,'V')}{span(122,315,181,161,'8.0 ms')}
  </>),
} satisfies Record<number,Drawing>
