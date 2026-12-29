import {drawing, ink, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Strength variation by group",
    "Every marker represents one strength in MPa. Group A has 10, 11 and 12. Group B has 10, 12 and 14. Group C has 15, 16 and 17. All three rows use one horizontal scale.", 201, <>
    {path('M62 144H383',1.4)}
    {Array.from({length:8},(_,i)=><g key={i} transform={'translate('+(79+41*i)+' 0)'}>
     {path('M0 19V145',1,gray,'none','4 5')}
     {label(0,167,String(i+10))}
    </g>)}
    {[[10,11,12],[10,12,14],[15,16,17]].map((vals,i)=><g key={i} transform={'translate(0 '+(39+38*i)+')'}>
     {label(38,5,['A','B','C'][i])}
     {vals.map(x=><g key={x}>{circle(79+(x-10)*41,0,4.6,ink,ink)}</g>)}
    </g>)}
    {label(224,192,'Strength in MPa',gray)}
  </>),
  'assignment': drawing("Three readings after repositioning",
    "The three readings on each spacer share one horizontal position. Deviations in μm are −3, −1, −2 on A, 2, 0, 1 on B, 0, 1, −1 on C and 4, 6, 5 on D. One line serves as the zero reference for all four parts.", 253, <>
    {path('M56 20V199H395',1.35)}
    {[-3,0,3,6].map(v=><g key={v}>
     {path('M56 '+(135-16*v)+'H395',v===0?1.6:1,v===0?red:gray,'none',v===0?undefined:'5 4')}
     {label(43,140-16*v,String(v),ink,'end')}
    </g>)}
    {[[-3,-1,-2],[2,0,1],[0,1,-1],[4,6,5]].map((vals,i)=><g key={i} transform={'translate('+(99+84*i)+' 0)'}>
     {vals.map(y=><g key={y}>{circle(0,135-16*y,4,ink,ink)}</g>)}
     {label(0,221,['A','B','C','D'][i])}
    </g>)}
    {label(149,26,'Deviation in μm',gray)}
    {label(224,244,'Spacer',gray)}
  </>),
} satisfies Figures
