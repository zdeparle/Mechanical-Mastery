import {drawing,arrow,circle,hatch,label,path,rect,span,gray,green,ink,inside,paper,wash,type Drawing} from '../../Ink'
const strip=<>
  {rect(50,100,320,20,wash,ink)}
  {hatch(26,80,24,60)}
  {hatch(370,80,24,60)}
  {label(38,68,'20 °C')}
  {label(382,68,'20 °C')}
  {span(50,370,184,147,'120 mm')}
  {arrow(163,142,249,142,ink,true,1.2)}
  {label(263,147,'x')}
</>
export default {
  main:drawing("Clamped strip at 105 s",
    "A strip 120 mm long rests between two 20 °C clamps. The center probe reads 30 °C at 105 s. The quarter station on the left carries the process requirement. No temperature distribution is shown.",214,<>
    {strip}
    {label(64,37,'Limit at L/4',ink,'start')}
    {path('M130 47 V94',1.2,gray)}
    {circle(130,100,4,paper,ink)}
    {label(230,37,'Center 30 °C',inside,'start')}
    {path('M210 96 V33 H220',1.3,inside)}
    {label(230,62,'at 105 s',inside,'start')}
    {circle(210,100,5,inside,inside)}
  </>),
  transfer:drawing("Coated strip at 105 s",
    "Both clamps remain at 20 °C. At 105 s the center is at 30 °C. The left quarter station reads 2.40 K above the right quarter station. The outlined sides carry the coating.",235,<>
    {strip}
    {path('M50 95 H370 M50 125 H370',2,green)}
    {label(210,23,'Left reads 2.40 K above right',inside)}
    {path('M130 33 V97 M290 33 V97',1.4,inside)}
    {circle(130,100,4.5,paper,inside)}
    {circle(290,100,4.5,paper,inside)}
    {circle(210,100,5,inside,inside)}
    {label(210,67,'30 °C',inside)}
    {path('M210 74 V93',1.3,inside)}
    {label(210,220,'Coated sides',green)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
