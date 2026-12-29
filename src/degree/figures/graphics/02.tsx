import {drawing,label,path,rect,circle,span,axis,arrow,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'section-2':drawing('One bore in three aligned views',
    'Third-angle projection of an 80 by 40 by 20 mm block. Plan above front shows the 12 mm bore at x = 30 and y = 25 mm. Front and right show the two hidden bore walls projected down and across. The right view is to the right of the front.',306,<>
    {path('M44 125H385M44 21H385M252 125V264M44 125V264M286 125V264M390 125V264',.85,gray,'none','3 5')}
    {rect(44,21,208,104,paper)}
    {rect(44,212,208,52,paper)}
    {rect(286,212,104,52,paper)}
    {circle(122,60,15.6)}
    {path('M106.4 60V264M137.6 60V264M122 44.4H366.6V212M122 75.6H335.4V212',.85,gray,'none','3 5')}
    {path('M286 125L390 21',1.2,gray)}
    {path('M106.4 212V264M137.6 212V264M335.4 212V264M366.6 212V264',1.65,ink,'none','7 4')}
    {axis(122,13,122,275)}{axis(93,60,351,60)}{axis(351,60,351,275)}
    {label(168,153,'Plan')}{label(147,293,'Front')}{label(339,293,'Right')}
    {label(190,103,'Ø12 mm')}
    {path('M136 68L163 85H182',1,gray)}
    {label(268,105,'45°',gray)}
  </>),
  'example-1':drawing('Transfer the mark into the right view',
    'Front and plan at one scale share x = 32 mm. The front mark has height 18 mm and the plan mark depth 45 mm. The unmarked right view is ready for depth along y to the right and height along z upward.',359,<>
    {path('M53 27V168H214M53 215V312H214M251 215V312H392',1.55)}
    {axis(133,40,133,318)}
    {path('M53 55.5H133M53 267H133',1,gray,'none','4 3')}
    {circle(133,55.5,4,red,red)}{circle(133,267,4,red,red)}
    {label(37,25,'y')}{label(228,173,'x')}
    {label(37,217,'z')}{label(228,317,'x')}
    {label(235,217,'z')}{label(405,317,'y')}
    {label(143,42,'(32, 45)',red,'start')}
    {label(143,254,'(32, 18)',red,'start')}
    {label(176,198,'Plan')}
    {label(132,342,'Front')}{label(319,342,'Right')}
    {label(317,147,'Millimeters',gray)}
  </>),
  'example-3':drawing('A single view of a feature',
    'The only supplied view is a rectangular outline with a visible circle on the face and centerlines through it. Neither a section nor a depth callout appears.',204,<>
    {rect(61,19,298,151,paper)}
    {circle(177,95,45)}
    {axis(119,95,235,95)}{axis(177,37,177,153)}
    {label(210,194,'Plan',gray)}
  </>),
  assignment:drawing('Base, rear step and vertical hole',
    'An isometric view of a 70 by 40 mm base, 10 mm thick, with the last 15 mm of depth raised an additional 12 mm across the full width. The diameter 10 mm vertical through hole is at (20, 12) mm from the lower front left origin. The three orthographic views remain to be drawn.',387,<>
    <g transform="matrix(3.32554 1.92 3.32554 -1.92 26 149.6)">
      <rect x="0" y="0" width="70" height="25" fill={paper} stroke={ink} strokeWidth=".45"/>
    </g>
    {path('M26 149.6L258.788 284V322.4L26 188Z',1.7,ink,wash)}
    {path('M258.788 284L341.93 236V189.92L391.81 161.12V245.6L258.788 322.4Z',1.7,ink,wash)}
    {path('M109.139 101.6V55.52L341.93 189.92V236Z',1.7,ink,wash)}
    {path('M109.139 55.52L159.022 26.72L391.81 161.12L341.93 189.92Z',1.7,ink,paper)}
    <ellipse cx={132.417} cy={164.96} rx={23.515} ry={13.576} fill={wash} stroke={ink} strokeWidth={1.7}/>
    {axis(102,147.4,163,182.6)}{axis(102,182.6,163,147.4)}
    {circle(26,188,3,ink)}{label(53,226,'O')}
    {path('M117 154L69 108H29',1,gray)}
    {label(52,90,'Ø10 mm',ink)}
    <g transform="translate(26 188) rotate(30)">{span(0,268.8,41,10,'70 mm')}</g>
    <g transform="translate(258.788 322.4) rotate(-30)">{span(0,153.6,28,10,'40 mm')}</g>
    <g transform="translate(242 -229)">
    {arrow(91,313,143,343,gray,true,1.2)}{arrow(91,313,143,283,gray,true,1.2)}{arrow(91,313,91,264,gray,true,1.2)}
    {label(157,352,'x',gray)}{label(157,280,'y',gray)}{label(74,268,'z',gray)}
    </g>
  </>)
} satisfies Figures
