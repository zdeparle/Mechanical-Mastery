import {red,green,drawing,label,path,rect,circle,span,axis,arrow,hatch,ink,gray,wash,motion,inside,type Figures} from '../Ink'

function interferometer(withSample:boolean){
  return <>
    {rect(26,112,56,34,wash,ink,3)}
    {hatch(125,17,91,10)}{hatch(334,84,11,91)}
    {path('M82 129H334M170 27V198',1.8,red)}
    {path('M144 155L196 103',3,ink)}
    {path('M105 124L115 129L105 134M249 124L259 129L249 134M285 124L275 129L285 134M165 74L170 64L175 74M165 77L170 87L175 77',1.5,red)}
    {rect(141,198,58,17,wash,ink,2)}
    {label(170,237,'readout')}{label(54,101,'source')}
    {label(238,26,'fixed arm',ink,'start')}
    {label(363,192,'mirror')}
    {arrow(334,61,391,61,motion)}{label(356,48,'+x',motion)}
    {path('M160 139L110 174H71',1.2,gray)}{label(80,196,'splitter')}
    {withSample?<>{rect(211,99,25,59,'none',green)}{label(219,86,'sample',green)}
      {span(211,236,182,160,'d')}</>:
      <>{label(251,106,'n = 1.00027',green)}{label(259,157,'632.8 nm')}</>}
  </>
}

export const model={edition:'7e615abd9db7', ...drawing('A sample in the measurement arm',
  'Light splits into a fixed upper reference path and a right-hand arm with a translating mirror. In the measurement arm the ray crosses a sample of thickness d on the way out and back. Positive mirror travel is to the right.',248,<>
  {interferometer(true)}
</>)}

export default {
  assignment:drawing('A measurement arm in a uniform medium',
    'A beam of vacuum wavelength 632.8 nm divides at the splitter. The reference arm is fixed. The measurement arm, of index 1.00027, extends to the mirror at right. The detected phase is followed continuously while that mirror moves outward.',248,<>
    {interferometer(false)}
  </>),
  'example-1':drawing('Transmission axes in order',
    'Front views of three ideal polarizers. The first axis is vertical, the second is turned 45° clockwise and the third is horizontal. The input is unpolarized light with intensity 80 W/m².',227,<>
    {label(210,30,'Unpolarized input 80 W/m²')}
    {[79,210,341].map((x,i)=><g key={x}>
      {circle(x,115,50,wash)}
      <g transform={'translate('+x+' 115) rotate('+45*i+')'}>
        {[-25,-12.5,12.5,25].map(dx=><g key={dx}>
          {path('M'+dx+' -38V38',1,gray)}
        </g>)}
        {path('M0 -46V46',3,inside)}
      </g>
      {label(x,195,(45*i)+'°',inside)}
    </g>)}
  </>),
  'example-2':drawing('One point on a distant screen',
    'The two narrow in-phase slits are 0.20 mm apart. Dotted lines connect them to the same arbitrary point P on a screen 1.5 m away. Aperture spacing and viewing angle are exaggerated. The illumination wavelength is 600 nm.',261,<>
    {hatch(105,23,12,70)}{hatch(105,103,12,57)}{hatch(105,170,12,43)}
    {path('M368 23V213',3)}
    {axis(20,131.5,378,131.5)}
    {path('M112 98L368 50L112 165',1.3,inside,'none','6 4')}
    {circle(368,50,4,inside,inside)}
    {label(383,55,'P',inside,'start')}
    {label(355,159,'Screen',ink,'end')}
    {path('M103 98H21M103 165H21M31 98V165M28 107L31 98L34 107M28 156L31 165L34 156',1,gray)}
    {label(68,122,'0.20 mm',ink,'middle',15)}
    {label(229,34,'λ = 600 nm')}
    {span(111,368,243,219,'1.5 m')}
    {label(58,230,'NTS',gray)}
  </>),
  'example-3':drawing('The first two reflections',
    'Section of a film of unknown thickness t. The first return is at the air to film boundary. The next travels inside the film to the substrate and returns. All rays are normal to the boundaries, offset sideways only for visibility.',286,<>
    {rect(21,106,378,91,wash,'none')}
    {path('M21 106H399M21 197H399',1.6)}
    {label(42,64,'Air',ink,'start')}
    {label(42,156,'Film 1.40',ink,'start')}
    {label(42,226,'Substrate 1.70',ink,'start')}
    {arrow(196,29,196,106,inside)}
    {path('M196 106H234',2,inside)}
    {arrow(234,106,234,29,inside,true)}
    {arrow(196,106,196,197,inside)}
    {path('M196 197H290',2,inside)}
    {arrow(290,197,290,29,inside,true)}
    {path('M353 106V197M350 116L353 106L356 116M350 187L353 197L356 187',1.15,gray)}
    {label(368,157,'t')}
    {label(210,265,'Normal rays offset for clarity',gray)}
  </>),
  'problem-4':drawing('A moving interferometer mirror',
    'A beam approaches a diagonal splitter from the left. The fixed mirror lies above it and the moving mirror to the right. The moving mirror travels away from the splitter. The detector lies below. Dashed lines show the mirror axis.',308,<>
    {hatch(154,22,76,12)}
    {hatch(335,132,12,76)}
    {path('M154 34H230M335 132V208',3)}
    {label(241,36,'Fixed',ink,'start')}
    {label(334,238,'Moving')}
    {axis(302,170,404,170)}
    {arrow(334,112,396,112,motion)}
    {rect(22,153,52,34,wash,ink,3)}
    {label(72,131,'600 nm',inside)}
    {arrow(74,170,160,170,inside)}
    {path('M160 170H334M192 34V263',1.8,inside)}
    {path('M155 207L229 133',4)}
    {path('M154 205L107 227H56',1,gray)}{label(83,250,'Splitter')}
    {rect(162,263,60,17,wash,ink)}
    {label(235,278,'Detector',ink,'start')}
  </>)
} satisfies Figures
