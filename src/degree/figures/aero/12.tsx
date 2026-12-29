import {drawing,arrow,circle,label,path,span,gray,ink,motion,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("A straight glide through still air",
    "The model moves down and to the right along a steady glide. The altitude decrease is 15 m and the path speed is 10 m/s. The unknown horizontal distance is marked beneath the path. The descent angle is exaggerated.",229,<>
    {path('M45 43H367V158 M45 43V158',1.05,gray,'none','4 4')}
    {path('M45 43L367 158',1.5,gray)}
    {arrow(68,51.21,159,83.71,motion)}
    {label(122,103,'10 m/s',motion)}
    <g transform="translate(215 103.714) rotate(19.654)">
     {path('M32 0C32 -8 4 -10 -32 0C4 4 32 4 32 0Z',1.6,ink,wash)}
    </g>
    {path('M370 43H394 M370 158H394 M388 43V158 M385 51L388 43L391 51 M385 150L388 158L391 150',1,gray)}
    <g transform="translate(342 100.5) rotate(-90)">{label(0,0,'15 m')}</g>
    {span(45,367,185,162,'Distance ?')}
    {label(210,217,'Descent angle exaggerated',gray,'middle',14)}
  </>),
  'problem-4':drawing("Horizontal travel and height loss",
    "A straight path descends from left to right over 96 m horizontally. The final point is 12 m lower than the initial point. The vertical and horizontal drawing scales are identical.",147,<>
    {path('M38 34H358V74',1.2,gray,'none','4 4')}
    {arrow(38,34,358,74,motion,false)}
    {circle(38,34,4,ink,ink)}{circle(358,74,4,ink,ink)}
    {path('M361 34H377 M361 74H377 M372 34V74 M369 42L372 34L375 42 M369 66L372 74L375 66',1,gray)}
    <g transform="translate(397 54) rotate(-90)">{label(0,0,'12 m')}</g>
    {span(38,358,119,83,'96 m')}
  </>),
} satisfies Figures
