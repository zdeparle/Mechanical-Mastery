import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Vibration at four coded settings",
    "A increases from minus to plus across the page. B increases from minus to plus upward. At B minus the two vibration readings are 2 and 6 mm/s. At B plus they are 7 and 3 mm/s. No main-effect or interaction contrasts are marked.", 229, <>
    {path('M117 49H316V151H117Z',1.2,gray,'none','6 4')}
    {arrow(78,163,78,28,gray,true,1.3)}{arrow(104,190,346,190,gray,true,1.3)}
    {label(47,54,'B+')}{label(47,156,'B−')}
    {label(117,215,'A−')}{label(316,215,'A+')}
    {label(218,104,'Vibration in mm/s',gray)}
    {[[117,151,2],[316,151,6],[117,49,7],[316,49,3]].map(([x,y,v])=><g key={v}>
     {circle(x,y,15,paper,ink,1.7)}{label(x,y+5,String(v),red)}
    </g>)}
  </>),
  'example-3': drawing("Which traces belong to one coupon?",
    "Each of five complete blocks contains all four treatments on separate coupons. Three marks in each box represent traces taken on that same coupon. Columns correspond to treatment identity. They do not imply run order.", 244, <>
    {label(237,26,'Treatment identity')}
    {[1,2,3,4].map(j=><g key={j}>{label(57+j*74,52,String(j))}</g>)}
    {[0,1,2,3,4].map(i=><g key={i} transform={'translate(0 '+(63+29*i)+')'}>
     {label(50,17,'Block '+(i+1))}
     {[105,179,253,327].map(x=><g key={x}>
      {rect(x,0,52,23,wash,ink,2)}
      {path('M'+(x+14)+' 6v11m12 -11v11m12 -11v11',1.95,red)}
     </g>)}
    </g>)}
    {label(210,233,'One box per coupon',gray)}
  </>),
  'assignment': drawing("Roughness across three material lots",
    "Each of the four coded feed and speed combinations has one result per lot. Markers share the same roughness scale. The values at (−,−) are 2.55, 2.75 and 2.95 μm. Those at (+,−) are 5.85, 6.55 and 6.35 μm. At (−,+) they are 3.15, 3.15 and 3.45 μm. At (+,+) they are 3.25, 3.95 and 4.05 μm. Horizontal offsets separate the three lots.", 274, <>
    {path('M57 49V204H393',1.3)}
    {[2,3,4,5,6,7].map(y=><g key={y}>
     {path('M57 '+(264-30*y)+'H393',1,gray,'none','4 5')}
     {label(44,269-30*y,String(y),ink,'end')}
    </g>)}
    {[[2.55,2.75,2.95],[5.85,6.55,6.35],[3.15,3.15,3.45],[3.25,3.95,4.05]].map((group,i)=><g key={i} transform={'translate('+(99+84*i)+' 0)'}>
     {circle(-12,264-30*group[0],3.8,ink,ink)}
     {circle(0,264-30*group[1],4,paper,red,1.9)}
     {rect(8,260-30*group[2],8,8,wash,ink)}
     {label(0,229,['(−,−)','(+,−)','(−,+)','(+,+)'][i])}
    </g>)}
    {label(28,33,'μm',gray)}
    {circle(93,26,3.8,ink,ink)}{label(134,32,'Lot 1')}
    {circle(199,26,4,paper,red,1.9)}{label(240,32,'Lot 2')}
    {rect(301,22,8,8,wash,ink)}{label(346,32,'Lot 3')}
    {label(226,258,'Coded feed and speed',gray)}
  </>),
} satisfies Figures
