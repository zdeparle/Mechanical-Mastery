import {drawing,label,path,rect,circle,axis,hatch,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-2':drawing('Two diameter bands on one scale',
    'The upper interval represents the possible bore diameter from 25.000 to 25.021 mm. Directly below is the pin diameter interval from 25.010 to 25.023 mm. Both use the same horizontal scale.',211,<>
    {path('M56 70V170M186 70V170M329 70V170M355 70V170',1,gray,'none','4 4')}
    {rect(56,57,273,22,paper,ink)}
    {hatch(186,133,169,22,10)}
    {label(190,74,'Bore')}
    {label(265,150,'Pin')}
    {label(56,40,'25.000')}{label(329,40,'25.021')}
    {label(186,190,'25.010')}{label(355,190,'25.023')}
    {label(46,188,'mm',gray)}
  </>),
  'problem-3':drawing('A pin off the center of the bore',
    'End view. The pin has shifted 7 micrometers horizontally to the right of the bore center. Initial diametral clearance is 38 micrometers. The center separation and radial gaps share the same enlarged scale.',285,<>
    {circle(212,145,115,wash)}
    {circle(212,145,99,paper)}
    {circle(226,145,61,wash)}
    {axis(64,145,366,145)}
    {axis(212,78,212,223)}
    {circle(212,145,2,ink)}
    {circle(226,145,2,red,red)}
    {path('M212 145V104H158L99 65H34',1.1,gray)}
    {path('M226 145V181H253L319 234H385',1.1,red)}
    {label(76,47,'Bore axis')}
    {label(346,260,'Pin axis',red)}
    {label(342,61,'7 μm right',red)}
    {label(82,261,'Gaps enlarged',gray)}
  </>)
} satisfies Figures
