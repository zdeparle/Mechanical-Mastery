import {drawing,label,path,rect,circle,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Two times at one hold temperature',
    'The time axis is logarithmic. Transformation markers lie at 4 s and 100 s, corresponding to 1% and 99% respectively. The 10 s tick is one decade before 100 s. The midpoint has no tick.',185,<>
    {path('M34 101H393M54 94V109M211 94V109M368 94V109',1.6)}
    {path('M148.523 58V112M368 58V112',2,inside)}
    {circle(148.523,101,3,inside,inside)}{circle(368,101,3,inside,inside)}
    {label(148.523,39,'1%',inside)}{label(368,39,'99%',inside)}
    {label(54,135,'1')}{label(148.523,135,'4')}{label(211,135,'10')}{label(368,135,'100')}
    {label(211,174,'Time (s)  ·  log scale',gray)}
  </>),
  'example-3':drawing('A local hardness interval',
    'Two hardness readings are 48 HRC at distance 12 mm and 40 HRC at 20 mm. They are joined by the prescribed straight segment. A horizontal dashed line marks 45 HRC. Its crossing distance is unmarked.',271,<>
    {path('M71 45V207H381',1.5)}
    {path('M71 63H115V207M71 191H355V207',1,gray,'none','5 4')}
    {path('M115 63L355 191',2.1,inside)}
    {circle(115,63,4,inside,inside)}{circle(355,191,4,inside,inside)}
    {path('M71 111H381',1.4,red,'none','6 4')}
    {label(48,68,'48')}{label(48,196,'40')}{label(48,116,'45',red)}
    {label(115,230,'12')}{label(355,230,'20')}
    {label(73,28,'HRC')}
    {label(221,256,'Distance (mm)')}
  </>),
  assignment:drawing('Hardness at three Jominy distances',
    'The three samples for A are circles at 59, 47 and 35 HRC. Those for B are squares at 56, 52 and 43 HRC. Sample distances are 5, 15 and 25 mm. A bar identifies the mapped interval of 18 ± 3 mm. No interpolation or candidate selection is drawn.',311,<>
    {path('M58 46V230H388',1.5)}
    {[35,40,45,50,55,60].map(h=><g key={h}>
      {path('M58 '+(452-6.6*h)+'H388',1,gray,'none','3 5')}
      {label(35,457-6.6*h,String(h))}
    </g>)}
    {[87,225,363].map((x,i)=><g key={x}>
      {circle(x,452-6.6*[59,47,35][i],5,paper,inside,2)}
      {rect(x-5,447-6.6*[56,52,43][i],10,10,wash,ink)}
      {label(x,253,String([5,15,25][i]))}
    </g>)}
    {label(58,26,'HRC')}{circle(141,21,5,paper,inside,2)}{label(163,26,'A',inside)}
    {rect(187,16,10,10,wash,ink)}{label(216,26,'B')}
    {label(121,289,'Distance (mm)')}
    {path('M225 268H307.8M225 261V275M307.8 261V275',1.9,red)}
    {label(272,296,'18 ± 3 mm',red)}
  </>)
} satisfies Figures
