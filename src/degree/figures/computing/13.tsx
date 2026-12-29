import {drawing,label,path,rect,circle,paper,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Three readings before fitting',
    'Measured forces are 1 N at zero displacement, 4 N at 2 mm and 9 N at 4 mm. No fitted line or constraint on its intercept is drawn.',257,<>
    {path('M67 26V204H389')}
    {path('M67 187H102M67 136H215V204M67 51H363V204',1,gray,'none','3 5')}
    {circle(67,187,4.5,inside,inside)}{circle(215,136,4.5,inside,inside)}{circle(363,51,4.5,inside,inside)}
    {label(50,56,'9',gray,'end')}{label(50,141,'4',gray,'end')}{label(50,192,'1',gray,'end')}
    {label(67,230,'0')}{label(215,230,'2')}{label(363,230,'4')}
    {label(116,23,'Force (N)')}{label(309,23,'x (mm)')}
  </>),
  assignment:drawing('An independent calibration run',
    'Five solid circles mark the original run, at displacements of 0 through 4 mm. Open squares mark the separate readings 3, 6.6 and 9.4 N at 0.5, 2.5 and 3.5 mm. No line or residuals have been fitted.',303,<>
    {path('M66 46V243H389')}
    {[0,3,6,9,12].map(v=><g key={v}>
      {v>0&&path('M66 '+(243-15*v)+'H373',1,gray,'none','3 5')}
      {label(49,248-15*v,String(v),gray,'end')}
    </g>)}
    {[2,4,5,8,11].map((f,i)=><g key={f}>
      {circle(66+76*i,243-f*15,4.5,inside,inside)}
      {label(66+76*i,266,String(i))}
    </g>)}
    {[.5,2.5,3.5].map((x,i)=><g key={x}>
      {rect(61+76*x,238-15*[3,6.6,9.4][i],10,10,paper,red)}
    </g>)}
    {circle(76,23,4.5,inside,inside)}{label(92,29,'Fit',inside,'start')}
    {rect(188,18,10,10,paper,red)}{label(208,29,'Reserved',red,'start')}
    {label(41,35,'N')}{label(217,292,'Displacement (mm)')}
  </>)
} satisfies Figures
