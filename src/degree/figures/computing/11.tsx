import {drawing,label,path,circle,span,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two positions with bounded error',
    'Readings 20 ms apart are 20.01 and 19.99 mm. Each closed vertical bar extends 0.02 mm to either side of its reading. No line joins the points or indicates which direction the probe moved.',266,<>
    {path('M107 31V208H392')}
    {[19.96,19.98,20,20.02,20.04].map(v=>{
      const y=Math.round(208-(v-19.96)*2000)
      return <g key={v}>
        {path('M107 '+y+'H379',1,gray,'none','3 5')}
        {label(88,y+5,v.toFixed(2),gray,'end')}
      </g>
    })}
    {path('M161 68H185M173 68V148M161 148H185M300 108H324M312 108V188M300 188H324',2,inside)}
    {circle(173,108,4,inside,inside)}{circle(312,148,4,inside,inside)}
    {label(130,24,'x (mm)')}
    {span(173,312,245,214,'20 ms')}
  </>),
  'example-2':drawing('Force changes sign during the stroke',
    'Force and positive displacement are plotted. The force falls linearly from 12 N at zero displacement to 0 N at 0.1 m, then continues on a shallower line down to −6 N at 0.3 m. The graph gives no work value.',275,<>
    {path('M67 23V233M67 162H390')}
    {path('M67 42H106M163 162V232M355 162V222H67',1,gray,'none','4 5')}
    {path('M67 42L163 162L355 222',2.5,red)}
    {circle(67,42,4,red,red)}{circle(163,162,4,red,red)}{circle(355,222,4,red,red)}
    {label(50,47,'12',gray,'end')}{label(50,167,'0',gray,'end')}{label(50,227,'−6',gray,'end')}
    {label(67,255,'0')}{label(163,255,'0.1')}{label(355,255,'0.3')}
    {label(104,28,'F (N)',red)}{label(335,148,'x (m)')}
  </>),
  'problem-3':drawing('Three samples of axial force',
    'Force is −4 N at 0 s, +6 N at 0.2 s and +10 N at 0.5 s. Adjacent samples are joined by dashed chords, showing the straight-line model for the trapezoid rule. Time is to scale.',258,<>
    {path('M70 24V211M70 148H391')}
    {path('M70 88H186V204M70 48H360V204M70 188H116',1,gray,'none','4 5')}
    {path('M70 188L186 88L360 48',1.9,red,'none','7 5')}
    {circle(70,188,4,red,red)}{circle(186,88,4,red,red)}{circle(360,48,4,red,red)}
    {label(55,193,'−4',gray,'end')}{label(55,153,'0',gray,'end')}{label(55,93,'6',gray,'end')}{label(55,53,'10',gray,'end')}
    {label(70,229,'0')}{label(186,229,'0.2')}{label(360,229,'0.5')}
    {label(102,25,'F (N)',red)}{label(277,231,'t (s)')}
  </>),
  assignment:drawing('Force samples during a trolley run',
    'At 0, 0.1, 0.3 and 0.5 seconds the recorded force is 0, 12, 8 and 0 N. All intervals use the same time scale. A single unknown force offset would shift the entire record together.',267,<>
    {path('M63 26V188H395')}
    {path('M63 44H123V188M63 92H243V188',1,gray,'none','4 5')}
    {path('M63 188L123 44L243 92L363 188',2.15,inside)}
    {circle(63,188,4,inside,inside)}{circle(123,44,4,inside,inside)}
    {circle(243,92,4,inside,inside)}{circle(363,188,4,inside,inside)}
    {label(44,49,'12',gray,'end')}{label(44,97,'8',gray,'end')}{label(44,193,'0',gray,'end')}
    {label(63,215,'0')}{label(123,215,'0.1')}{label(243,215,'0.3')}{label(363,215,'0.5')}
    {label(126,23,'Recorded F (N)',inside)}{label(210,245,'Time (s)')}
  </>)
} satisfies Figures
