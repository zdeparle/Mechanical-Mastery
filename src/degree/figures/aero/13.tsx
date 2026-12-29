import {drawing,axis,circle,label,path,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two moment readings at one reference",
    "At h equal to 0.22 chord the moment coefficient is positive 0.036 at normal coefficient 0.20 and negative 0.018 at 0.80. No fitted line or trim intercept has been drawn.",236,<>
    {path('M91 23V201 M91 135H402',1.3,gray)}
    {path('M91 45H151V135 M91 180H331V135',1,inside,'none','4 4')}
    {circle(151,45,4.5,inside,inside)}{circle(331,180,4.5,inside,inside)}
    {label(75,50,'+0.036',inside,'end')}{label(75,185,'−0.018',inside,'end')}
    {label(72,140,'0',gray)}
    {label(151,156,'0.20')}{label(331,123,'0.80')}
    {label(43,25,'Cm')}{label(394,158,'CN')}
    {label(212,222,'Moment about h = 0.22',gray,'middle',15)}
  </>),
  'assignment':drawing("Aft shift of the center of gravity",
    "A chord runs rightward from leading to trailing edge. The first center is at 0.23 chord. A new center is slightly farther aft, at 0.28 chord. The aerodynamic loading is held fixed between layouts.",219,<>
    {path('M42 102C44 55 184 55 382 102C170 119 46 143 42 102Z',1.7,ink,wash)}
    {axis(18,102,400,102)}
    {circle(120.2,102,4.5,paper,ink)}
    {circle(137.2,102,4.5,inside,inside)}
    {path('M120.2 96V39H92',1.15)}
    {label(82,27,'h = 0.23')}
    {path('M137.2 109V154H181',1.1,inside)}
    {label(191,159,'h = 0.28',inside,'start')}
    {label(42,139,'LE')}{label(382,124,'TE')}
    {span(42,382,207,168,'Reference chord')}
  </>),
} satisfies Figures
