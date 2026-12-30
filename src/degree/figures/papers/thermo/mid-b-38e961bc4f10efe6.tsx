import {drawing, ink, wash, red, gray, green, motion, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  4:drawing("Vehicle and motor on a climb",
    "The vehicle and its motor receive 8.0 kJ electrically and reject 1.20 kJ of heat. Over a 15 m climb the speed rises from 5 to 25 m/s. The rail angle and vehicle dimensions are schematic.", 216, <>
    {path('M31 180L334 79',3)}
    <g transform="translate(190 127) rotate(-18.435)">{rect(-45,-41,90,23,wash,ink,3)}{circle(-28,-9,9)}{circle(28,-9,9)}</g>
    {path('M31 180H373V79H334',1,gray)}
    {label(369,136,'15 m')}{label(56,156,'5 m/s')}{label(339,62,'25 m/s')}
    {arrow(45,61,149,97,red)}{label(99,46,'Lead 8.0 kJ',red)}
    {arrow(202,89,248,31,green,true)}{label(198,24,'Heat 1.20 kJ',green)}
    {label(155,205,'Rail schematic',gray)}
  </>),
  7:drawing("Turbine and generator",
    "Vapor enters at 50 m/s and exits at 250 m/s. The turbine loses 12 kW of heat and drives the generator through a shaft. The generator converts 92% of shaft power to electrical output.", 204, <>
    {path('M115 51L221 31V168L115 148Z',1.7,ink,wash)}
    {arrow(25,80,132,80,green)}{label(52,61,'50 m/s',green)}
    {arrow(183,144,183,191,green)}{label(198,187,'250 m/s',green,'start')}
    {arrow(165,59,165,12,red,true)}{label(145,25,'12 kW',red,'end')}
    {rect(221,96,51,8,wash)}{rect(272,73,92,54,wash,ink,5)}{label(318,106,'92%')}
    {label(318,55,'Generator')}{label(166,114,'Turbine')}{arrow(364,100,405,100,red)}
  </>),
  9:drawing("Side branch on a duct",
    "The 0.060 m² inlet has a speed of 14 m/s and density of 1.8 kg/m³. The branch removes 0.36 kg/s. The other outlet has area 0.040 m² and density 1.2 kg/m³. The section is schematic.", 191, <>
    {path('M32 85H181V28 M223 28V85L301 92H382M32 154H181L301 147H382',2)}
    {arrow(32,120,154,120,green)}{arrow(274,120,390,120,green)}{arrow(202,110,202,19,green)}
    {label(70,106,'14 m/s',green)}{label(98,70,'0.060 m²')}{label(332,75,'0.040 m²')}
    {label(242,40,'0.36 kg/s',green,'start')}{label(95,177,'1.8 kg/m³')}{label(329,177,'1.2 kg/m³')}{label(202,183,'NTS',gray)}
  </>),
  11:drawing("Mixer under a moving piston",
    "An ideal gas receives 4.00 kJ through the mixer shaft. The piston moves toward the gas, reducing the volume to 40% of its starting value. The piston position is schematic.", 197, <>
    {path('M96 27V159H322V27',2.1)}{rect(97,65,224,16,wash)}{rect(193,20,30,45,wash)}
    {arrow(256,16,256,54,motion)}{label(333,59,'Piston',motion,'start')}
    {path('M228 176V124 M198 114L258 134M198 134L258 114',2)}
    {label(151,124,'360 K')}{arrow(228,187,228,141,red)}
    {label(174,149,'Mixer',ink)}{label(255,186,'4.00 kJ',red,'start')}
  </>),
} satisfies Record<number,Drawing>
