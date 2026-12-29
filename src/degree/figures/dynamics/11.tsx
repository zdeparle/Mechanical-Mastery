import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, support, type Figures} from '../Ink'

export default {
  'example-2': drawing("An impulse above the mass center",
    "In plan view a 5 kg plate rests on a frictionless table. A horizontal impulse of 2.0 N·s acts toward positive x along a line 0.15 m above its center G. No outgoing motion is shown.", 214, <>
    {rect(159,21,194,172,wash,ink,9)}
    {path('M173 34H339V180H173Z',1,gray,'none','6 4')}
    {axis(29,52,392,52)}{axis(146,107,385,107)}{axis(256,11,256,201)}
    {circle(256,107,5,paper,ink,1.9)}{label(271,103,'G')}
    {label(256,155,'5 kg')}{arrow(35,52,159,52)}{label(93,36,'2.0 N·s',red)}
    {label(388,36,'+x',gray)}
    {path('M145 52H106V107H142 M103 60L106 52L109 60 M103 99L106 107L109 99',1,gray)}
    {label(98,85,'0.15 m',gray)}
  </>),
  'problem-4': drawing("Normal impact on a hinged paddle",
    "A 1.0 kg particle traveling right at 3.0 m/s strikes a paddle at rest. The impact line is normal to the 0.30 m radius from the fixed hinge O to contact point P. Restitution is zero.", 245, <>
    <g transform="translate(248 48) rotate(180)">{support(0,0)}</g>
    {path('M248 48V182',15)}{path('M248 48V182',11,wash)}
    {path('M248 146H264V221H248Z',1.8,ink,wash)}
    {circle(248,48,5)}{label(222,53,'O')}
    {axis(119,185,383,185)}{circle(248,185,3.6,red,red)}{label(230,210,'P',red)}
    {circle(73,185,22,wash,ink,1.8)}{circle(73,185,2,ink,ink)}{label(73,143,'1.0 kg')}
    {arrow(101,185,203,185,motion)}{label(151,169,'3.0 m/s',motion)}
    {path('M256 48H326V185M323 57L326 48L329 57 M323 176L326 185L329 176',1,gray)}
    {label(325,122,'0.30 m',gray)}{label(329,220,'e = 0')}
    {path('M233 185V170H240',1,gray)}
  </>),
} satisfies Figures
