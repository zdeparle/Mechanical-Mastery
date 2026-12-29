import {drawing, ink, red, gray, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("A force between two measured positions",
    "The exact endpoint values are 8 N at 2 mm and 20 N at 5 mm. A straight segment joins the two observations. The requested location of 3 mm is marked on the horizontal axis. The actual force curve is unknown.", 211, <>
    {arrow(63,165,396,165,gray,true,1.4)}
    {arrow(63,165,63,12,gray,true,1.4)}
    {path('M63 117H175V165 M63 45H343V165',1,gray,'none','5 4')}
    {path('M175 117L343 45',1.8)}
    {circle(175,117,4,ink,ink)}{circle(343,45,4,ink,ink)}
    {label(48,122,'8 N',ink,'end')}{label(48,50,'20 N',ink,'end')}
    {path('M231 152V172',2.3,red)}
    {label(175,188,'2')}{label(231,188,'3',red)}
    {label(343,188,'5 mm')}
  </>),
  'assignment': drawing("Flow knots and a ceiling",
    "At command settings 0, 1 and 2 the reported flows are 0, 4 and 4 L/min. The horizontal line marks 4.2 L/min, the specified upper bound between settings. Only the data knots and the bound are shown.", 221, <>
    {arrow(65,162,393,162,gray,true,1.4)}{arrow(65,162,65,16,gray,true,1.4)}
    {path('M65 36H385',1.75,red)}
    {path('M65 42H353V162M209 42V162',1,gray,'none','4 5')}
    {label(345,24,'4.2 L/min',red)}
    {[0,4,4].map((q,i)=><g key={i}>
     {circle(65+i*144,162-q*30,3.8,ink,ink)}
     {label(65+i*144,186,String(i))}
    </g>)}
    {label(49,47,'4',ink,'end')}{label(49,167,'0',ink,'end')}
    {label(33,99,'L/min',gray)}{label(210,210,'Command',gray)}
  </>),
} satisfies Figures
