import {drawing, ink, wash, gray, motion, path, rect, circle, label, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Identical masses and different springs",
    "Two 2 kg masses travel horizontally. A 200 N/m spring connects each to its own fixed wall. The single spring between the masses is 300 N/m. The displacements use the same positive direction.", 149, <>
    {hatch(15,33,12,90)}{hatch(393,33,12,90)}
    {coil(27,83,89,4,9)}{coil(148,83,272,6,9)}{coil(331,83,393,4,9)}
    {rect(89,59,59,48,wash,ink,4)}{label(118.5,89,'2 kg')}
    {circle(103,113,6)}{circle(134,113,6)}{rect(272,59,59,48,wash,ink,4)}{label(301.5,89,'2 kg')}
    {circle(286,113,6)}{circle(317,113,6)}
    {path('M27 119H393',1.7)}
    {label(70,47,'200 N/m')}{label(210,58,'300 N/m')}{label(348,47,'200 N/m')}
    {arrow(102,27,151,27,motion)}{arrow(286,27,335,27,motion)}
  </>),
  'example-2': drawing("A free pair with no end springs",
    "Two carriages of 1 kg each have a single 50 N/m spring between them and no connection to fixed walls. At launch the spring is relaxed and both carriages move to the right at 0.30 m/s.", 177, <>
    {rect(56,77,65,49,wash,ink,4)}{label(88.5,107.5,'1 kg')}
    {circle(70,132,6)}{circle(107,132,6)}{rect(270,77,65,49,wash,ink,4)}{label(302.5,107.5,'1 kg')}
    {circle(284,132,6)}{circle(321,132,6)}
    {path('M21 138H390',1.7)}
    {coil(121,102,270,7)}
    {arrow(84,56,156,56,motion)}{arrow(298,56,370,56,motion)}
    {label(120,39,'0.30 m/s',motion)}{label(334,39,'0.30 m/s',motion)}
    {label(195,76,'50 N/m')}
    {label(195,163,'Relaxed at release',gray)}
  </>),
  'example-3': drawing("The measured lower mode",
    "Slide 1 is 1.00 kg and slide 2 is 2.00 kg. Two springs connect the outer sides to ground. A third spring joins them. The connecting spring is labeled c. The two movement arrows have the measured lower-mode amplitude ratio 1 to 2.", 191, <>
    {hatch(16,64,11,94)}{hatch(393,64,11,94)}
    {coil(27,116,86,4,8)}{coil(170,116,245,5,8)}{coil(329,116,393,4,8)}
    {rect(86,93,84,46,wash,ink,4)}{label(128,122,'1.00 kg')}
    {circle(100,145,6)}{circle(156,145,6)}{rect(245,93,84,46,wash,ink,4)}{label(287,122,'2.00 kg')}
    {circle(259,145,6)}{circle(315,145,6)}
    {path('M27 151H393',1.7)}
    {label(58,93,'k₁')}{label(207,93,'c')}{label(361,93,'k₂')}
    {arrow(127,59,171,59,motion)}{arrow(286,59,374,59,motion)}
    {label(208,32,'Measured lower mode',motion)}
    {label(207,178,'Frequencies 9 and 18 rad/s',gray)}
  </>),
} satisfies Figures
