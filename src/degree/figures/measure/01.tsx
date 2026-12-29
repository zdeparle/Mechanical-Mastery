import {drawing, ink, wash, red, gray, path, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Four retained force samples",
    "The logger retained four equally spaced samples in time order. They read 0 N, 4 N, 8 N and 4 N. Each stem marks only a sampling instant. No continuous trace is assumed between points.", 203, <>
    {arrow(62,148,393,148,gray,true,1.4)}{arrow(62,148,62,14,gray,true,1.4)}
    {path('M62 92H368M62 36H368',1.1,gray,'none','4 5')}
    {label(21,24,'N',gray)}
    {[0,4,8].map(n=><g key={n}>{label(50,153-14*n,String(n),ink,'end')}</g>)}
    {[0,4,8,4].map((v,i)=><g key={i} transform={'translate('+(101+84*i)+' 0)'}>
     {path('M0 148V'+(148-14*v),1.7,red)}{circle(0,148-14*v,4.2,red,red)}
     {label(0,172,String(i+1))}
    </g>)}
    {label(215,194,'Sample',gray)}
  </>),
  'problem-2': drawing("A diameter tied to a section",
    "Side view of a shaft whose diameter varies along its axis. The drawing specifies the transverse section P. Axial position is measured along the horizontal centerline. The profile is schematic.", 181, <>
    {path('M39 53L147 48L208 49L303 60L378 64V116L303 120L208 131L147 132L39 127Z',1.8,ink,wash)}
    {axis(17,90,401,90)}
    {path('M244 34V148',1.8,red,'none','9 4 2 4')}
    {path('M244 53V127',2.8,red)}
    {label(244,25,'P',red)}
    {label(244,168,'P',red)}
    {label(65,160,'NTS',gray)}
  </>),
} satisfies Figures
