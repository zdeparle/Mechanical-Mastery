import {drawing,label,path,ink,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two cycles with a common maximum',
    'Stress ranges are placed side by side on the same linear scale. Cycle A goes from 20 to 140 MPa and cycle B from 80 to 140 MPa. They share a maximum. No waveform, mean or amplitude is assumed.',255,<>
    {path('M91 22V212H390',1.5)}
    {[0,20,80,140].map(s=><g key={s}>
      {path('M91 '+(212-s*1.2)+'H390',1,gray,'none','5 5')}
      {label(67,217-1.2*s,s.toString())}
    </g>)}
    {label(54,22,'MPa')}
    {path('M174 44V188M158 44H190M158 188H190',3,inside)}
    {path('M303 44V116M287 44H319M287 116H319',3,red)}
    {label(174,240,'A',inside)}{label(303,240,'B',red)}
  </>),
  assignment:drawing('One tensile cycle and two separate screens',
    'The cycle range is 20 to 100 MPa. The growth fit covers a range of stress-intensity ranges ΔK from 4 to 10 MPa times square root meter. The separate maximum K screen is 18 in the same units. Neither value has been assigned to the crack.',283,<>
    {label(92,34,'Stress cycle')}
    {path('M88 77V199M75 77H101M75 199H101',2.4,ink)}
    {label(62,82,'100',ink,'end')}{label(62,204,'20',ink,'end')}{label(88,239,'MPa')}
    {path('M157 19V258',1,gray)}
    {label(287,34,'K (MPa·√m)')}
    {path('M211 64V244M205 244H218M205 82H218M205 154H218M205 208H218',1.25,gray)}
    {label(193,249,'0')}{label(190,213,'4')}{label(190,159,'10')}{label(190,87,'18')}
    {path('M222 154H255V208H222',2,inside)}
    {label(278,179,'ΔK fit',inside,'start')}
    {label(278,200,'range',inside,'start')}
    {path('M221 82H391',1.6,red,'none','6 4')}
    {label(309,69,'Peak K screen',red)}
  </>)
} satisfies Figures
