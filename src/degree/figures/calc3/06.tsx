import {drawing,label,path,circle,axis,arrow,ink,gray,paper,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Triangle and reference point',
    'The closed triangular region has vertices (0, 0), (2, 0) and (0, 2). P marks (2, 1). The reference lines through P are dashed and share the coordinate scale. No closest or farthest point is marked.',297,<>
    {path('M76 244V54L266 244Z',1.9,ink,wash)}
    {arrow(76,244,367,244,gray,true,1.3)}{arrow(76,244,76,19,gray,true,1.3)}
    {path('M76 149H266V244',1.1,gray,'none','5 4')}
    {circle(266,149,4,red,red)}
    {label(281,141,'P (2, 1)',red,'start')}
    {label(194,97,'x + y = 2')}
    {path('M187 107L159 137',1,ink)}
    {label(54,59,'2')}{label(54,154,'1')}
    {label(266,267,'2')}{label(76,267,'0')}
    {label(95,29,'y',gray)}{label(382,249,'x',gray)}
  </>),
  'example-3':drawing('A constraint on two inputs',
    'The allowed inputs trace only the boundary x²/4 + y² = 1. The horizontal semiaxis is 2 and the vertical semiaxis is 1. The axes have equal scale. The interior is unshaded.',259,<>
    {axis(22,126,380,126)}{axis(210,9,210,242)}
    <ellipse cx="210" cy="126" rx="142" ry="71" stroke={inside} strokeWidth="2.35" fill="none"/>
    {label(49,151,'−2')}{label(364,151,'2')}{label(193,43,'1')}{label(185,221,'−1')}
    {label(391,132,'x',gray)}{label(227,24,'y',gray)}
    {circle(352,126,3,inside,inside)}{circle(210,55,3,inside,inside)}
  </>),
  assignment:drawing('Open tray before optimization',
    'Illustrative open rectangular tray with inside dimensions x and y in the base and h along the upright edges. The hidden rear corner is dashed. Volume is 8 dm³. Ratios are arbitrary.',270,<>
    {path('M43 110L186 52L368 110V192L225 250L43 192Z',1.7,ink,wash)}
    {path('M43 110L186 52L368 110L225 168Z',1.5,ink,paper)}
    {path('M43 110L225 168L368 110M225 168V250',1.6)}
    {path('M186 52V134L43 192M186 134L368 192',1.25,gray,'none','5 4')}
    {label(99,63,'y (dm)')}{label(299,70,'x (dm)')}
    {path('M375 110H404M375 192H404M394 110V192M391 120L394 110L397 120M391 182L394 192L397 182',1,gray)}
    {label(394,156,'h')}
    {label(228,112,'8 dm³',inside)}
    {label(208,25,'Open top · NTS',gray)}
  </>)
} satisfies Figures
