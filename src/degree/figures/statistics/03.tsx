import {drawing, ink, wash, red, gray, path, rect, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Belt demand on a visit",
    "The numbers of belts requested are 0, 1 and 2, with corresponding probabilities 0.6, 0.3 and 0.1. The bars display demand probabilities and the vertical line after one belt denotes the one-spare policy.", 220, <>
    {path('M35 28V154H390',1.35,gray)}
    {[.6,.3,.1].map((p,i)=><g key={i}>
     {rect(75+112*i,154-180*p,42,180*p,wash,ink)}
     {label(96+112*i,144-180*p,String(p))}
     {label(96+112*i,178,String(i))}
    </g>)}
    {path('M264 39V161',1.5,red,'none','5 4')}
    {label(264,26,'One spare',red)}
    {label(210,208,'Belts requested',gray)}
  </>),
} satisfies Figures
