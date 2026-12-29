import {drawing, ink, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Measured loads before fitting",
    "At displacements from 1 through 5 mm in steps of 1 mm, measured loads are 4, 5, 9, 9 and 13 N. The marks locate observations only.", 214, <>
    {path('M62 23V157H384',1.4)}
    {[0,5,10,15].map(y=><g key={y}>
     {y!==0&&path('M62 '+(157-9*y)+'H384',1,gray,'none','5 5')}
     {label(47,162-9*y,String(y),ink,'end')}
    </g>)}
    {[4,5,9,9,13].map((y,i)=><g key={i}>
     {circle(121+59*i,157-9*y,4.7,ink,ink)}
     {label(121+59*i,180,String(i+1))}
    </g>)}
    {label(21,95,'N',gray)}
    {label(226,204,'Displacement in mm',gray)}
  </>),
} satisfies Figures
