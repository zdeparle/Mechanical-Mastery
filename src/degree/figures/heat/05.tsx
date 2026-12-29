import {drawing, ink, red, gray, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("A probe enters a hotter stream",
    "The probe starts at 20 °C. It enters an 80 °C stream and reads 65 °C at 4 s. Only the two supplied sensor readings and the stream temperature are shown.", 197, <>
    {arrow(75,159,394,159,gray,true,1.5)}{arrow(75,159,75,13,gray,true,1.5)}
    {path('M75 39H382',1.7,red,'none','6 4')}
    {path('M75 61.5H317V159',1,gray,'none','5 4')}
    {circle(75,129,4,ink,ink)}{circle(317,61.5,4,ink,ink)}
    {label(53,44,'80',red,'end')}{label(53,67,'65',ink,'end')}{label(53,134,'20',ink,'end')}
    {label(25,22,'°C',gray)}{label(75,184,'0')}{label(317,184,'4 s')}
    {label(221,28,'Stream',red)}{label(215,106,'Probe readings',gray)}
  </>),
} satisfies Figures
