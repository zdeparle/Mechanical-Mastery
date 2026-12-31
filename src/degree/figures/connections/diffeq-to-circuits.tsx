import {drawing,label,path,circle,arrow,paper,red,gray,type PairDrawings} from '../Ink'

export default {
  b:drawing('Bidirectional drive and series resistor','The voltage reference spans the entire series circuit. Outside the winding is an added 8.00 Ω resistor. The winding contains its own 8.00 Ω resistance and 0.400 H inductance.',205,<>
    {path('M198 52H402V136H198Z',1.2,gray,'none','6 4')}
    {label(299,41,'winding')}
    {path('M41 84H96L102 73L114 95L126 73L138 95L150 73L162 95L168 84H220')}
    {path('M220 84l5 -10 10 20 10 -20 10 20 10 -20 10 20 5 -10h25')}
    {path('M305 84a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0H391V174H41V150 M41 106V84',1.8)}
    {label(132,121,'8.00 Ω')}
    {label(132,151,'added',gray)}
    {label(250,121,'8.00 Ω')}
    {label(346,121,'0.400 H')}
    {circle(41,128,22,paper)}
    {path('M35 119H47 M41 113V125 M35 138H47',1.3)}
    {label(41,195,'drive')}
    {arrow(41,53,159,53,red,true,1.9)}
    {label(101,36,'initial +0.500 A',red)}
  </>)
} satisfies PairDrawings
