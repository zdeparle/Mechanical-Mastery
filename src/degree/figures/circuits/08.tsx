import {drawing, ink, paper, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("A winding in the impedance plane",
    "The winding has resistance 6 Ω on the horizontal real axis and positive reactance 8 Ω on the vertical imaginary axis. A voltage of 20 V RMS sets the phase reference.", 228, <>
    {arrow(61,184,390,184,gray,true,1.5)}{arrow(61,184,61,13,gray,true,1.5)}
    {path('M61 44H166V184',1.1,gray,'none','4 4')}
    {path('M61 184L166 44',2,ink)}
    {circle(166,44,4.8,red,red)}
    {label(45,49,'8 Ω',ink,'end')}{label(166,207,'6 Ω')}
    {label(83,27,'Im',gray)}{label(378,207,'Re',gray)}
    {label(187,50,'Z',red,'start')}
    {label(290,105,'Reference',gray)}
    {label(290,130,'20 V RMS at 0°')}
  </>),
  'assignment': drawing("The stationary actuator at 100 Hz",
    "The 12.0 V RMS source feeds a series R and L. A reference arrow carries the measured 0.60 A RMS. The test records 4.32 W of average input power.", 185, <>
    {path('M140 48H360V147H140Z',1.6,ink)}{circle(140,98,22)}
    {path('M126 98q7 -22 14 0t14 0',2,red)}
    {label(108,103,"12.0 V RMS",ink,'end')}
    {rect(351,73,18,50)}
    {label(380,103,"R",ink,'start')}{rect(250,42,52,12,paper,paper)}
    {path('M248 48a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0',1.9,ink)}
    {label(276,25,"L",ink,'middle')}
    {arrow(155,48,226,48,red)}{label(191,31,'0.60 A RMS',red)}
    {label(250,104,'4.32 W average')}{label(65,128,'100 Hz',gray)}
  </>),
} satisfies Figures
