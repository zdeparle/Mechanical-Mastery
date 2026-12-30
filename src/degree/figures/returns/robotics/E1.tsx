import {drawing,arrow,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Link directions in fixed axes",
    "Both link headings use the fixed positive x direction. From the origin the 120 mm link points at +60°. From its end the 80 mm link points at +180°.",242,<>
    {arrow(53,206,381,206,ink,false,1.4)}{label(396,212,'x')}
    {path('M169 206L259 50.1154H139',12,ink)}
    {path('M169 206L259 50.1154H139',8,wash)}
    {circle(169,206,9)}{circle(259,50.1154,9)}{circle(139,50.1154,5)}
    {label(151,229,'O')}{label(199,34,'80 mm')}
    {label(67,56,'Tip')}{path('M89 50H130',1,gray)}
    {path('M275 50H371',1,gray,'none','5 4')}
    {label(317,34,'+180°')}
    {path('M219 206A50 50 0 0 0 194 162.699',1.1)}
    {label(239,181,'+60°')}
    <g transform="translate(192 121)rotate(-60)">{label(0,0,'120 mm')}</g>
  </>)
} satisfies PairDrawings
