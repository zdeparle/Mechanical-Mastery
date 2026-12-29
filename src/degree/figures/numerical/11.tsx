import {drawing, ink, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'assignment': drawing("Two candidate time grids",
    "Both runs start at the same instant and extend through 0.10 s. The upper row advances in steps of 0.020 s. The lower row uses 0.010 s steps. Each dot is a grid time, independent of the two decay rates.", 178, <>
    {path('M50 54H370 M50 121H370',1.5)}
    {label(210,32,'0.020 s steps')}
    {label(210,101,'0.010 s steps',red)}
    {[5,10].map((m,j)=><g key={m}>
     {Array.from({length:m+1},(_,i)=><g key={i}>{circle(50+320*i/m,j?121:54,4,j?red:ink,j?red:ink)}</g>)}
    </g>)}
    {path('M50 61V113 M370 61V113',1,gray,'none','5 5')}
    {label(50,156,'0')}{label(370,156,'0.10 s')}
  </>),
} satisfies Figures
