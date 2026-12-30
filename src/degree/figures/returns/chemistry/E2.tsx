import {drawing,circle,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Instrument calibration points",
    "The three measured pairs are shown as isolated points. The vertical scale is in divisions and the horizontal scale is in grams per liter.",224,<>
    {path('M69 27V167H375',1.5)}
    {label(78,21,'divisions')}{label(56,52,'90',ink,'end')}{label(56,127,'60',ink,'end')}{label(56,152,'50',ink,'end')}
    {path('M63 46H69 M63 121H69 M63 146H69 M109 167V174 M189 167V174 M349 167V174',1.2)}
    {circle(109,46,5,red,red)}{circle(189,121,5,red,red)}{circle(349,146,5,red,red)}
    {label(109,196,'2 g/L')}{label(189,196,'4 g/L')}{label(349,196,'8 g/L')}
  </>),
  b:drawing("Liquid table at the two temperatures",
    "Two isolated points mark the given temperature and density pairs. The requested intermediate temperature is marked on the horizontal scale only.",208,<>
    {path('M112 15V159H390 M112 39H103 M112 135H103 M143 159V166 M199 159V166 M367 159V166',1.4)}
    {label(98,45,'820 kg/m³',ink,'end')}{label(98,141,'796 kg/m³',ink,'end')}
    {circle(143,39,5,red,red)}{circle(367,135,5,red,red)}
    {label(136,189,'15 °C')}{label(202,189,'20 °C',red)}{label(367,189,'35 °C')}
  </>)
} satisfies PairDrawings
