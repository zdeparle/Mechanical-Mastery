import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Terminal readings in counterflow",
    "Oil enters at 100 °C on the left and leaves at 40 °C on the right. Water enters at 20 °C on the right and leaves at 80 °C on the left. Both streams have heat capacity rate 2 kW/K.", 188, <>
    {rect(123,27,174,113,wash,ink,5)}
    {path('M123 83.5H297',2.5)}
    {arrow(20,56,123,56,red,true)}{arrow(297,56,400,56,red,true)}
    {arrow(400,111,297,111,green,true)}{arrow(123,111,20,111,green,true)}
    {label(72,40,'100 °C')}{label(350,40,'40 °C')}
    {label(72,137,'80 °C')}{label(350,137,'20 °C')}
    {label(210,62,'Oil',red)}{label(210,117,'Water',green)}
    {label(210,171,'Both at 2 kW/K',gray)}
  </>),
  'example-2': drawing("Water against a condensing stream",
    "Vapor stays at 90 °C along the exchanger. The water with a heat capacity rate of 3 kW/K enters at 30 °C on the left. Its target outlet at the right is 70 °C. Only terminal water temperatures are marked.", 188, <>
    {path('M67 49H351',2.4,red)}
    {path('M67 49V145 M351 49V81',1,gray,'none','5 4')}
    {label(210,34,'Condensing vapor 90 °C',red)}
    {circle(67,145,4.5,green,green)}{circle(351,81,4.5,paper,green,2)}
    {label(67,171,'30 °C')}{label(351,108,'70 °C')}
    {arrow(117,133,300,133,motion)}
    {label(207,116,'Water 3 kW/K')}{label(344,155,'Target',green)}
  </>),
} satisfies Figures
