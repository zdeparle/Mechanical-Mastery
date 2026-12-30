import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, span, hatch, type Drawing} from '../../Ink'

const ohm=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.85)}</g>
const dot=(x:number,y:number)=>circle(x,y,3.2,ink,ink,1)
const volt=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{circle(0,0,19,paper,ink,1.8)}{path('M-13 0H-4 M-8.5 -4.5V4.5'+(a%180?' M8.5 -4.5V4.5':' M4 0H13'),1.7,red)}</g>

export default {
  2:drawing("Calibration on increasing travel",
    "The increasing sweep gives 2.20 V at 8.0 mm and 3.82 V at 14.0 mm. The horizontal guide is at 3.28 V. A local window shows the measured endpoints only.", 220, <>
    {path('M81 17V166H386',1.3)}
    {path('M81 139H114V166 M81 31H348V166',1,gray,'none','4 5')}
    {circle(114,139,4,ink)}{circle(348,31,4,ink)}
    {path('M81 67H381',1.6,green,'none','5 4')}
    {label(44,37,'3.82 V')}{label(44,73,'3.28 V',green)}{label(44,145,'2.20 V')}
    {label(114,190,'8.0')}{label(348,190,'14.0')}{label(233,205,'Travel (mm)')}
  </>),
  3:drawing("Pin next to a stop",
    "A circular pin lies a positive distance from a plane stop. The perpendicular x spans center to stop. The diameter d spans the entire section of the pin. Gap size is schematic.", 221, <>
    {circle(145,107,66,wash)}{hatch(287,27,17,161)}
    {axis(33,107,286,107)}{circle(145,107,4,ink)}
    {span(145,287,27,97,'x')}{span(79,211,204,114,'d')}
    {label(124,86,'Pin')}{label(357,110,'Stop')}
  </>),
  5:drawing("Meter on a resistive source",
    "A 3.0 V ideal source and a series 2.5 kΩ resistor feed the meter input. The unknown meter resistance is connected between the two output terminals.", 176, <>
    {path('M87 74V48H158 M214 48H307V66 M307 122V146H87V112')}
    {volt(87,93,90)}{ohm(186,48)}{ohm(307,94,90)}
    {label(36,98,'3.0 V',red)}{label(186,30,'2.5 kΩ')}
    {label(364,88,'Meter',inside)}{label(364,112,'R ?',inside)}
    {dot(307,48)}{dot(307,146)}
  </>),
  6:drawing("Two sampled spectra",
    "The 1000 Hz sampler gives a line at 180 Hz. The 1600 Hz sampler gives a line at 220 Hz. The plots use the same partial frequency range. Heights do not represent amplitudes.", 212, <>
    {path('M136 77H387M136 159H387',1.3)}
    {path('M280 77V41M312 159V123',2.4,inside)}
    {label(64,66,'1000 Hz')}{label(64,148,'1600 Hz')}{label(64,27,'Clock',gray)}
    {label(280,28,'180 Hz',inside)}{label(312,110,'220 Hz',inside)}
    {label(136,182,'0')}{label(376,182,'300')}{label(242,203,'Frequency (Hz)',gray)}
  </>),
  8:drawing("Pan positions in two comparisons",
    "In the first comparison the unknown occupies the positive side and the 250.003 g reference the negative side. The pans reverse for the second comparison. The instrument offset remains fixed.", 212, <>
    {label(74,33,'Plus side')}{label(213,33,'Minus side')}{label(349,33,'Reading')}
    {[75,135].map((y,i)=><g key={y}>{rect(19,y-20,110,40,paper)}{rect(154,y-20,118,40,paper)}{label(74,y+6,i?'Ref.':'Unknown')}{label(213,y+6,i?'Unknown':'Ref.')}{label(350,y+6,i?'−8 mg':'+16 mg',inside)}</g>)}
    {label(118,191,'Ref. 250.003 g')}{label(312,191,'Offset fixed',gray)}
  </>),
  10:drawing("Sixteen readings from one run",
    "Each square stands for a distinct force reading. All sixteen share the same calibration correction and additive reference term. The repeat standard deviation is 0.80 N. A shared bound and a shared standard uncertainty use different conventions.", 214, <>
    {Array.from({length:16},(_,i)=><g key={i}>{rect(30+22.5*i,57,17,19,wash)}</g>)}
    {path('M30 86V99H385V86 M207 99V117',1.5,gray)}
    {label(210,33,'16 readings · repeat SD 0.80 N')}
    {label(210,138,'Shared by the full run',inside)}
    {label(210,165,'Correction u = 0.30 N')}{label(210,192,'Reference bounds ±0.60 N')}
  </>),
  12:drawing("One-sided band densities",
    "The four bins have densities 0.20, 0.35, 0.15 and 0.10 in squared acceleration per hertz. Each bin is 1.8 Hz wide. Only the specified band is shown.", 232, <>
    {path('M68 36V159H380',1.4)}
    {[60,105,45,30].map((h,i)=><g key={i}>{rect(84+72*i,159-h,72,h,wash,inside)}{label(120+72*i,149-h,['0.20','0.35','0.15','0.10'][i],inside)}</g>)}
    {label(185,22,'PSD in (m/s²)²/Hz')}{label(49,165,'0')}
    {span(84,156,197,163,'1.8 Hz')}{label(267,199,'Per bin',gray)}
  </>),
} satisfies Record<number,Drawing>
