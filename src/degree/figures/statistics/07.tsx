import {drawing, ink, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'assignment': drawing("Current at a fixed operating point",
    "One dot per compressor. The ten readings in amperes are 8.4, 8.2, 8.0, 8.3, 7.9, 8.1, 8.2, 8.5, 8.0 and 8.4. Identical readings appear above one another. No reference distribution is fitted.", 168, <>
    {path('M26 93H394',1.3)}
    {[1,2,1,2,1,2,1].map((n,i)=><g key={i} transform={'translate('+(45+55*i)+' 0)'}>
     {path('M0 87V98',1.1)}
     {circle(0,66,5,ink,ink)}
     {n===2&&circle(0,44,5,ink,ink)}
     {label(0,120,(7.9+.1*i).toFixed(1))}
    </g>)}
    {label(210,152,'Current in A',gray)}
  </>),
} satisfies Figures
