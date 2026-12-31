import {arrow,axis,circle,drawing,gray,ink,label,path,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Depth of the edge crack',
    'A flat coupon is loaded in tension vertically. A single edge crack runs inward perpendicular to the tensile direction. Depth a is measured from the left free edge to its tip. The crack opening and depth are exaggerated. No width is specified. The two load histories are not plotted.',264,<>
    {path('M125 59H294V207H125V137L204 132L125 127Z',1.65,ink,wash)}
    {[140,175,210,245,280].map(x=><g key={x}>
      {arrow(x,58,x,15,red,false,1.7)}{arrow(x,208,x,251,red,false,1.7)}
    </g>)}
    {label(309,44,'Tension',red,'start')}
    {axis(77,132,340,132)}
    {circle(204,132,2.3,ink)}
    {path('M209 129L253 96H311',1.1,gray)}
    {label(320,101,'Tip',ink,'start')}
    {path('M125 142V185 M204 139V185 M125 179H204 M133 176l-8 3 8 3 M196 176l8 3-8 3',1,gray)}
    {label(165,171,'a')}
    {label(108,116,'Free edge',gray,'end')}
    {path('M116 111H125',1,gray)}
    {label(310,156,'Y = 1.12',ink,'start')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
