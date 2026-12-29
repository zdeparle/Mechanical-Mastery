import {drawing, ink, paper, wash, red, gray, motion, path, circle, label, axis, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("Compound train in two axial planes",
    "The first plane contains a 20-tooth input and a 60-tooth gear. In the second plane, a 16-tooth pinion shares the intermediate shaft and drives an 80-tooth output. Both meshes are external. The pitch circles are schematic.", 258, <>
    {path('M194 21V233',1.1,gray,'none','8 4')}
    {circle(114,74,20,wash,ink,1.65)}{hub(114,74,7.4)}{circle(194,74,60,wash,ink,1.65)}{hub(194,74,16)}
    {circle(194,192,12,wash,ink,1.65)}{hub(194,192,4.4399999999999995)}{circle(266,192,60,wash,ink,1.65)}{hub(266,192,16)}
    {path('M194 75V191',1.2,gray,'none','8 4')}
    {label(101,36,'20')}{label(194,47,'60')}{label(175,179,'16')}{label(290,174,'80')}
    {label(66,123,'+1500 rpm',motion)}
    {label(66,147,'4 N·m')}
    {path('M207 150L265 100H291',1.1,gray)}
    {label(302,80,'Shared',gray,'start')}{label(302,103,'shaft',gray,'start')}
    {label(87,222,'Teeth · NTS',gray)}
  </>),
  'example-2': drawing("Sun, planet and restrained ring",
    "A 20-tooth sun at +1200 rpm turns inside a fixed 60-tooth ring. One planet is shown between them. An arm connects the center of the sun to the planet pin. Circles represent pitch, without tooth profiles.", 274, <>
    {circle(184,130,116,wash,ink,2)}
    {circle(184,130,105,paper,ink,1.6)}
    {path('M70 108L58 102M68 118L56 112M68 128L56 122M68 138L56 132M70 148L58 142',1,gray)}
    {circle(184,130,35,wash,ink,1.65)}{hub(184,130,12.95)}{circle(254,130,35,wash,ink,1.65)}{hub(254,130,12.95)}
    {path('M184 130L254 130',11,ink)}{path('M184 130L254 130',8,paper)}
    {circle(184,130,5,paper,red,1.9)}{circle(254,130,5,paper,ink,1.9)}
    {path('M158 103L119 40H66 M260 138L304 205H325 M279 84L310 51H389',1,gray)}
    {label(66,31,'Sun 20')}{label(346,40,'Ring 60')}
    {label(327,77,'Fixed',gray)}
    {label(340,211,'Pin',ink,'start')}
    {label(147,192,'+1200 rpm',motion)}{label(166,215,'+5 N·m')}
    {label(335,254,'Pitch circles',gray)}
  </>),
  'example-3': drawing("Paint index on the orbiting planet",
    "A 24-tooth sun turns at +1400 rpm within a 60-tooth ring. One standard planet touches both pitch circles. A line painted on its face is compared with a fixed room reference. The drawing shows one instant.", 264, <>
    {circle(163,126,114,wash,ink,1.8)}
    {circle(163,126,105,paper,ink,1.7)}
    {circle(163,126,42,wash,ink,1.65)}{hub(163,126,15.54)}{circle(236.5,126,31.5,wash,ink,1.65)}{hub(236.5,126,11.655)}
    {axis(41,126,298,126)}
    {path('M236.5 99V153',3,red)}
    {circle(236.5,126,2.9,paper,ink)}
    {path('M245 104L298 65H355',1,gray)}
    {label(332,54,'Paint index',red)}
    {path('M327 85V165',2,gray,'none','6 4')}
    {label(327,186,'Room axis',gray)}
    {label(163,66,'Ring 60')}
    {label(152,194,'Sun 24')}{label(147,216,'+1400 rpm',motion)}
    {label(339,242,'Pitch circles',gray)}
  </>),
} satisfies Figures
