import {drawing,arrow,circle,label,path,gray,ink,inside,motion,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Space and body origins",
    "The body origin lies at (0.4,0.2) m in space axes. Body x points up and body y left. A separate curved arrow about the fixed space origin shows rotation in the positive z sense.",239,<>
    {arrow(71,169,388,169,ink,true,1.5)}{arrow(71,169,71,21,ink,true,1.5)}
    {label(385,190,'x')}{label(56,26,'y')}
    {path('M71 169L255 77 M71 77H255V169',1.1,gray,'none','5 4')}
    {arrow(255,77,255,13,inside,true,1.7)}{arrow(255,77,191,77,inside,true,1.7)}
    {label(300,26,'Body x',inside)}{label(141,65,'Body y',inside)}
    {circle(255,77,4.5,inside,inside)}
    {label(269,82,'(0.4, 0.2) m',inside,'start')}
    {circle(71,169,6)}{circle(71,169,2.5,ink,ink)}
    {path('M105 191A40.5 40.5 0 1 0 35 150',2,motion,'none','5 4')}
    {arrow(42,141,35,150,motion)}
    {label(159,211,'+3 rad/s',motion)}
    {label(52,192,'O')}
  </>),
  'example-2':drawing("Positive turn around a displaced axis",
    "Looking down from positive z, the pivot q is 0.3 m to the right of the base origin. The initial point p is at (0.5, 0.1) m. A counterclockwise arrow indicates the prescribed turn without showing the endpoint.",234,<>
    {arrow(44,151,400,151,gray,true,1.3)}{arrow(44,151,44,24,gray,true,1.3)}
    {label(396,172,'x',gray)}{label(27,29,'y',gray)}
    {path('M224 151L344 91 M44 91H344V151',1.15,gray,'none','5 4')}
    {circle(224,151,8,wash)}{circle(224,151,2.5,ink,ink)}{circle(344,91,5,inside,inside)}
    {label(224,188,'q (0.3, 0)')}
    {label(332,71,'p (0.5, 0.1)',inside)}
    {path('M249 107A50.5 50.5 0 0 0 180 126',1.8,motion,'none','5 4')}
    {arrow(186,117,180,126,motion)}
    {label(189,77,'+90°',motion)}
    {label(210,220,'Plan view · coordinates in m',gray,'middle',14)}
  </>),
} satisfies Figures
