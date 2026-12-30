import {drawing,label,path,span,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Rectangular grains sharing a face",
    "A pair of neighboring blocks illustrates the repeating structure. One block has three labeled edge lengths. No exposed outer surface is implied.",241,<>
    {path('M80 87L112 63H272V163L240 187H80Z',1.7,ink,wash)}
    {path('M80 87H240L272 63 M240 87V187 M112 63V163L80 187 M144 143H272',1,gray,'none','5 5')}
    {path('M80 87H240L272 63 M240 87V187',1.7)}
    {path('M160 87L192 63V163L160 187Z',1.8,red,'none','5 3')}
    {span(80,160,219,194,'40 μm')}
    {path('M78 82L109 58 M58 87V187 M52 87H74 M52 187H74',1,gray)}
    {label(72,51,'20 μm')}{label(54,141,'50 μm',ink,'end')}
    {label(312,195,'shared face',red)}{path('M179 119L273 176',1,red)}
  </>)
} satisfies PairDrawings
