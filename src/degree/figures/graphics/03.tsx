import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,inside,type Figures} from '../Ink'

export default {
  'problem-1':drawing('Through hole with a counterbore',
    'The section passes through the hole axis. The upper recess ends on the two flat shoulders at 8.2 mm below the top face. A smaller hole runs through the remaining thickness of the 15 mm plate.',247,<>
    {hatch(94,52,89,150)}{hatch(237,52,89,150)}
    {path('M150 50H185V134H150Z M235 50H270V134H235Z',1,paper,paper)}
    {axis(210,25,210,223)}
    {path('M94 52H150V134H183V202M326 52H270V134H237V202',2)}
    <g transform="translate(94 202) rotate(-90)">{span(0,150,-42,0,'15 mm')}</g>
    {path('M326 52H375M329 134H375M369 52V134M369 134V202M326 202H375',1,gray)}
    {path('M366 60L369 52L372 60ZM366 126L369 134L372 126ZM366 142L369 134L372 142ZM366 194L369 202L372 194Z',1,gray,gray)}
    {label(369,98,'8.2 mm')}{label(369,174,'t',inside)}
    {label(210,19,'Counterbore')}{label(210,239,'Through hole')}
  </>),
  'section-4':drawing('A conical seat through the axis',
    'A full section through a ten-millimeter plate. A diameter 6 mm passage opens through a 120 degree conical seat to an upper mouth of radius 8 mm. The inclined sides extend as construction lines to their theoretical apex.',284,<>
    {hatch(60,69,300,150,10)}
    {path('M90 68H330L255 112.301V220H165V112.301Z',2,paper,paper)}
    {path('M60 69H90L165 112.301V219H60M360 69H330L255 112.301V219H360',1.7)}
    {path('M165 112.301L210 138.282L255 112.301',1.1,gray,'none','4 3')}
    {axis(210,17,210,240)}
    {span(210,330,40,59,'8 mm')}
    {path('M158.038 108.282A60 60 0 0 1 261.962 108.282',1.25,gray)}
    {label(210,70,'120°')}
    {span(165,255,258,226,'Ø6 mm')}
    {path('M52 69H22M52 219H22M31 69V219M27 78L31 69L35 78M27 210L31 219L35 210',1,gray)}
    <g transform="translate(31 144) rotate(-90)">{label(0,5,'10 mm')}</g>
  </>),
  'example-2':drawing('A parallel cut away from the bore axis',
    'Plan looking down the axis of a circular bore of radius 5 mm. A cutting line A to A passes 3 mm above the center. It crosses the opening at two marked points.',268,<>
    {rect(51,20,303,222,paper,ink)}
    {circle(202,131,93)}
    {axis(75,131,334,131)}{axis(202,22,202,240)}
    {path('M29 75.2H378',1.8,inside,'none','13 4 2 4')}
    {arrow(29,75.2,29,42,inside,true,1.8)}{arrow(378,75.2,378,42,inside,true,1.8)}
    {label(29,30,'A',inside)}{label(378,30,'A',inside)}
    {circle(127.6,75.2,3,inside,inside)}{circle(276.4,75.2,3,inside,inside)}
    {path('M202 131L267.76 196.76M258 193L267.76 196.76L264 187',1.3,gray)}
    {label(198,189,'R 5 mm')}
    {path('M320 75.2V131M316 85L320 75.2L324 85M316 121L320 131L324 121',1,gray)}
    <g transform="translate(320 103) rotate(-90)">{label(0,5,'3 mm')}</g>
  </>),
  'example-3':drawing('Two cutting planes through a sleeve',
    'Side view with a dashed bore and circular end view. Plane A crosses the axis at a right angle. Plane B runs the length of the sleeve through the center. The outer and inner diameters are 30 and 20 mm, and the length is 40 mm.',278,<>
    {rect(37,57,176,132,paper,ink)}
    {path('M37 79H213M37 167H213',1.5,ink,'none','7 4')}
    {axis(18,123,232,123)}
    {circle(319,123,66,paper)}
    {circle(319,123,44,paper)}
    {axis(243,123,396,123)}
    {path('M125 28V215M319 28V215',1.8,inside,'none','11 4 2 4')}
    {[125,319].map((x,i)=><g key={x}>
      {arrow(x,28,x-33,28,inside,true,1.6)}
      {arrow(x,215,x-33,215,inside,true,1.6)}
      {label(x+17,33,i?'B':'A',inside)}
      {label(x+17,220,i?'B':'A',inside)}
    </g>)}
    {span(37,213,262,197,'40 mm')}
    {label(319,266,'Ø30 / Ø20 mm')}
  </>),
  'problem-3':drawing('A cutting plane with a jog',
    'The plan shows two holes at different front-to-back positions. The cutting plane passes through one axis, turns to meet the depth of the other, then passes through its axis. The corresponding section below shows both openings together.',308,<>
    {rect(52,14,316,138,paper,ink)}
    {circle(128,109,23)}{circle(286,56,23)}
    {axis(128,71,128,157)}{axis(286,18,286,100)}
    {path('M26 109H202V56H391',2,inside,'none','14 4 2 4')}
    {arrow(26,109,26,73,inside,true)}{arrow(391,56,391,20,inside,true)}
    {label(25,61,'A',inside)}{label(391,81,'A',inside)}
    {path('M52 155V205M128 155V204M286 155V204M368 155V205',.9,gray,'none','4 4')}
    {hatch(52,206,53,54,10)}{hatch(151,206,112,54,10)}{hatch(309,206,59,54,10)}
    {path('M105 206H151M105 260H151M263 206H309M263 260H309',1.25)}
    {axis(128,196,128,269)}{axis(286,196,286,269)}
    {label(211,291,'Section A–A',inside)}
  </>)
} satisfies Figures
