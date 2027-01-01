import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

const amp=(x:number,y:number,minusOnTop=true)=><g transform={'translate('+x+' '+y+')'}>{path('M0 -43L78 0L0 43Z',1.7,ink,wash)}{path('M8 -19H19M8 19H19'+(minusOnTop?' M13.5 13.5V24.5':' M13.5 -24.5V-13.5'),1.7)}</g>

export default {
  1:drawing("Lever axis and surveyed force line",
    "A vertical force line lies 245 mm from the rotation axis in this schematic end view. This dimension is perpendicular to the line of action. The stated 250 mm nominal arm length is not drawn as a second lever.", 205, <>
    {rect(66,99,252,16,wash,ink,4)}{hub(66,107,17)}
    {axis(311,54,311,186)}
    {span(66,311,36,86,'245 mm')}
    {arrow(311,59,311,107)}{label(367,84,'Force',red)}
    {path('M296 107V92H311',1.2,ink)}
    {label(65,150,'Axis')}{label(191,149,'1.640 V',inside)}
    {label(184,184,'Nominal arm 250 mm',gray)}
  </>),
  4:drawing("Two static pressure channels",
    "Two pressure taps feed channels with the same offset b and the same fractional gain error k. The upstream and downstream indications are recorded separately. The indicated difference is not plotted.", 193, <>
    {path('M22 122H107V87 M117 87V122H301V87 M311 87V122H398 M22 170H398',1.7)}
    {rect(49,41,126,46,paper)}{rect(243,41,126,46,paper)}
    {label(112,68,'b and k')}{label(306,68,'b and k')}
    {label(112,27,'Upstream')}{label(306,27,'Downstream')}
    {label(112,153,'p₁')}{label(306,153,'p₂')}{arrow(166,145,250,145,green,true)}
  </>),
  5:drawing("Timing gate between saved events",
    "The encoder provides 500 counted transitions per revolution. The elapsed time from positive transition 1 to transition 26 is 0.0200 s. Intermediate transitions are omitted.", 164, <>
    {path('M19 94H159 M255 94H402',1,gray)}
    {arrow(76,95,76,58,inside,true)}{arrow(340,95,340,58,inside,true)}
    {span(76,340,35,49,'0.0200 s')}
    {label(76,117,'1')}{label(340,117,'26')}{label(208,101,'…',gray)}
    {label(208,147,'500 per rev')}
  </>),
  8:drawing("Two channels sharing a reference",
    "A single reference with standard uncertainty 0.60 K feeds both temperature channels. Its error enters each with coefficient plus one. The independent repeat standard uncertainties are 0.20 K for channel 1 and 0.15 K for channel 2.", 207, <>
    {rect(128,13,164,57,paper,inside)}{label(210,37,'One reference',inside)}{label(210,59,'0.60 K',inside)}
    {path('M210 70V88H99 M210 88H321',1.5,inside)}
    {arrow(99,88,99,115,inside,true)}{arrow(321,88,321,115,inside,true)}
    {rect(24,116,150,70,wash)}{rect(246,116,150,70,wash)}
    {label(99,141,'Channel 1')}{label(321,141,'Channel 2')}{label(99,168,'Repeat 0.20 K')}{label(321,168,'Repeat 0.15 K')}
  </>),
  11:drawing("Phase of a speed modulation",
    "Using counterclockwise positive phase, the reference points right. The output modulation lags it by 30°. Arrow lengths carry no amplitude information. Both refer to the 5 Hz modulation.", 202, <>
    {axis(26,55,385,55)}{arrow(80,55,295,55,ink,true)}{arrow(80,55,266.196,162.5,inside,true)}
    {path('M150 55A70 70 0 0 1 140.622 90',1.1,gray)}
    {label(187,97,'30°')}{label(283,39,'Reference')}{label(318,171,'Output',inside)}{label(63,128,'5 Hz')}{label(113,184,'Phase only',gray)}
  </>),
  12:drawing("An applied load between two cells",
    "An unknown vertical force acts downward between vertical reaction cells separated by 0.60 m. The dimension x begins at the left sensor. Its value is arbitrary in this sketch.", 216, <>
    {rect(33,96,353,15,wash)}{rect(54,111,36,29,paper)}{rect(330,111,36,29,paper)}{hatch(36,140,348,10)}
    {axis(72,51,72,163)}{axis(348,85,348,163)}
    {arrow(183,18,183,95)}{label(204,32,'F',red)}
    {span(72,183,55,79,'x')}{span(72,348,196,155,'0.60 m')}
    {label(104,85,'Left')}{label(303,85,'Right')}{label(322,28,'Position NTS',gray)}
  </>),
  13:drawing("Interference on a pressure channel",
    "A transducer with sensitivity 40 μV/kPa drives an amplifier on two leads. The 0.60 V RMS interference is common to both leads. The amplifier has a 90 dB common-mode rejection ratio.", 191, <>
    {rect(16,53,130,84,wash)}{label(81,87,'Pressure')}{label(81,114,'40 μV/kPa')}
    {amp(263,95,false)}{path('M146 76H263 M146 114H263 M341 95H395')}
    {arrow(204,41,204,75,inside,true)}{arrow(204,149,204,115,inside,true)}
    {label(203,28,'0.60 V RMS',inside)}{label(203,177,'0.60 V RMS',inside)}
    {label(346,47,'90 dB')}
  </>),
  14:drawing("A common density measurement",
    "The same estimated liquid density with relative standard uncertainty 1.6 percent enters both reductions. One branch uses a differential meter. The other uses a collected mass and gate time.", 181, <>
    {rect(18,54,121,68,paper,inside)}{label(78,82,'Density',inside)}{label(78,107,'1.6%',inside)}
    {path('M139 88H174 M174 42V134',1.4)}
    {arrow(174,42,221,42,ink,true)}{arrow(174,134,221,134,ink,true)}
    {rect(222,15,177,54,wash)}{rect(222,107,177,54,wash)}
    {label(310,37,'Differential')}{label(310,58,'Q₁')}{label(310,129,'Collection')}{label(310,150,'Q₂')}
  </>),
  18:drawing("Contact sensor and surroundings",
    "The sensor measures 76 °C and dissipates 0.30 W. Conductance to the surface is 0.15 W/K and conductance to surroundings at 22 °C is 0.025 W/K. No contact temperature is inferred.", 184, <>
    {rect(167,76,89,50,wash,ink,2)}{label(212,107,'76 °C')}
    {path('M38 101H167 M256 101H377',1.6)}
    {circle(38,101,4,ink)}{circle(377,101,4,ink)}
    {arrow(211,21,211,76)}{label(259,36,'0.30 W',red)}
    {label(93,80,'0.15 W/K')}{label(327,80,'0.025 W/K')}
    {label(52,130,'Surface')}{label(52,154,'T ?')}{label(212,154,'Sensor')}{label(360,130,'Ambient')}{label(360,154,'22 °C')}
  </>),
  19:drawing("An oblique measurement axis",
    "The displacement probe axis is 30° from the true motion. Its indicated stroke is 0.40 mm peak to peak. The arrows show directions only, without a length or acceleration scale.", 189, <>
    {arrow(57,135,372,135,ink,true)}{arrow(57,135,247.526,25,inside,true)}
    {path('M161 135A104 104 0 0 0 147.067 83',1.3,gray)}
    {label(188,109,'30°')}{label(313,30,'Probe',inside)}{label(316,54,'0.40 mm p–p',inside)}
    {label(336,160,'Motion')}{label(117,171,'Directions only',gray)}
  </>),
  20:drawing("Two operating plateaus",
    "For 30 s the shaft and hydraulic powers are 1.80 and 1.20 kW. For the next 90 s they are 0.90 and 0.45 kW. Both traces have the same zero. Transition energy is neglected.", 235, <>
    {path('M79 26V180H393',1.4)}{path('M157 36V180',1.1,gray,'none','4 4')}
    {path('M79 36H157 M157 108H391',2.2,inside)}{path('M79 84H157 M157 144H391',2.2,green,'none','7 3')}
    {label(46,42,'1.80',inside)}{label(46,90,'1.20',green)}{label(383,95,'0.90',inside)}{label(383,135,'0.45',green)}
    {label(274,33,'Shaft (kW)',inside)}{label(274,63,'Hydraulic (kW)',green)}
    {label(60,185,'0')}{span(79,157,218,184,'30 s')}{span(157,391,218,184,'90 s')}
  </>),
} satisfies Record<number,Drawing>
