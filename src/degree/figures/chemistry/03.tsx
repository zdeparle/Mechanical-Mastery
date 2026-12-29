import {drawing,label,path,circle,arrow,ink,gray,inside,type Figures} from '../Ink'

export default {
  'example-3':drawing('Two equal bond dipoles',
    'Two arrows with the same magnitude μ start at the central site. Their directions are 120 degrees apart. Only the given bond dipoles are shown. There is no resultant arrow.',198,<>
    {arrow(210,151,69.704,70,inside)}
    {arrow(210,151,350.296,70,inside)}
    {path('M149.378 116A70 70 0 0 1 270.622 116',1.2,gray)}
    {circle(210,151,6,ink,ink)}
    {label(210,67,'120°')}
    {label(94,66,'μ',inside)}{label(326,66,'μ',inside)}
  </>),
  'problem-4':drawing('Perpendicular dipoles',
    'A pair of arrows of identical length starts at one site. One points upward and the other to the right. A small square denotes their 90° included angle.',230,<>
    {arrow(125,189,125,31,inside)}
    {arrow(125,189,283,189,inside)}
    {path('M125 166H148V189',1.5,gray)}
    {circle(125,189,4,ink,ink)}
    {label(102,114,'μ',inside)}{label(205,213,'μ',inside)}
    {label(169,153,'90°')}
  </>)
} satisfies Figures
