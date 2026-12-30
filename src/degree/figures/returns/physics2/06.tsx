import {drawing,circle,label,path,rect,gray,ink,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Meter across the lower resistor",
    "The supply feeds the 6 kΩ resistor in series with the junction. The 12 kΩ meter input spans the same two nodes as the 12 kΩ lower resistor.",224,<>
    {path('M70 88V45H116 M170 45H345V86 M345 142V182H70V140 M206 45V88 M206 140V182',1.9)}
    {rect(116,36,54,18,paper)}{rect(196,88,20,52,paper)}
    {circle(70,114,26)}{path('M62 102H78 M70 94V110 M62 126H78',1.6)}
    {label(38,121,'9 V',ink,'end')}{label(143,25,'6 kΩ')}{label(181,122,'12 kΩ',ink,'end')}
    {circle(345,114,28)}{label(345,120,'V')}{label(328,71,'+')}
    {label(335,165,'12 kΩ input',ink,'end')}
    {circle(206,45,4,ink)}{circle(206,182,4,ink)}
    {label(256,28,'junction')}{path('M206 182V193 M190 193H222 M195 199H217 M201 205H211',1.6)}{label(233,207,'ground',ink,'start')}
  </>),
  b:drawing("One probe across the output",
    "A DC source feeds a series resistor. A single probe connects across the output. The probe has a resistance and a capacitance in parallel.",220,<>
    {rect(207,47,191,135,wash,gray,5)}
    {path('M66 86V62H106 M161 62H347V104 M347 127V164H66V140 M244 62V88 M244 139V164',1.9)}
    {circle(66,113,27)}{path('M59 100H73 M66 93V107 M59 124H73',1.6)}
    {rect(106,52,55,20,paper)}{rect(234,88,20,51,paper)}
    {path('M326 104H368 M326 127H368',3)}
    {circle(244,62,3,ink)}{circle(244,164,3,ink)}
    {label(132,37,'series')}{label(304,31,'probe')}
    {label(65,207,'DC source')}{label(225,207,'resistance')}{label(348,207,'capacitance')}
  </>)
} satisfies PairDrawings
