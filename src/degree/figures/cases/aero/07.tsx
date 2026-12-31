import {arrow,axis,circle,drawing,gray,ink,label,paper,path,span,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Chord coordinates at one span station',
    'Schematic wing section at an interior station y. The local leading edge is the origin of x. A vertical marker pairs the upper and lower pressures at the same chord coordinate. The full local chord is c(y). No pressure magnitudes or planform are drawn.',235,<>
    {path('M44 112C44 70 150 57 371 112C155 148 44 150 44 112Z',1.65,ink,wash)}
    {axis(21,112,397,112)}
    {path('M173 44V167',1,gray,'none','5 4')}
    {path('M44 102V37 M44 42H173 M52 39l-8 3 8 3 M165 39l8 3-8 3',1.15,gray)}
    {label(108,31,'x')}
    {label(188,60,'Upper pressure',ink,'start')}
    {label(188,164,'Lower pressure',ink,'start')}
    {circle(173,76.94148,3,paper)}{circle(173,137.81239,3,paper)}
    {label(26,151,'x = 0',gray,'start')}
    {arrow(335,59,391,59,gray,true,1.1)}
    {label(362,46,'Aft',gray)}
    {path('M371 119V169',1,gray)}
    {span(44,371,212,169,'Local chord c(y)')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
