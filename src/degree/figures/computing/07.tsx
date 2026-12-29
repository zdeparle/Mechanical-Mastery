import {drawing,label,path,rect,circle,hatch,paper,ink,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A force record ends before the test does',
    'The known force rises from zero to 80 N in 20 ms. The next 15 ms are missing. A hatched rectangle covers all forces between 0 and 100 N in the missing interval. Hatching shows admissible values, with no proposed trace.',285,<>
    {path('M73 35V200H384')}
    {hatch(245,40,129,160,10)}
    {path('M73 40H244M73 72H245',1,gray,'none','3 5')}
    {path('M73 200L245 72',2.15,inside)}
    {circle(245,72,4,inside,inside)}
    {label(57,45,'100',ink,'end')}{label(57,77,'80',ink,'end')}{label(57,205,'0',ink,'end')}
    {label(73,225,'0')}{label(245,225,'20')}{label(374,225,'35')}
    {label(98,24,'F (N)')}{label(308,26,'Missing')}
    {label(210,260,'Time (ms)')}
  </>),
  'example-2':drawing('A common clock for two instruments',
    'Both rows use the same time scale. Force has samples at 0, 10 and 20 ms. Speed is available at 6 and 18 ms, with values of 1.2 and 1.8 m/s respectively. A vertical guide locates the force trigger at 10 ms.',269,<>
    {label(76,25,'Force')}{label(299,25,'Speed needed',red)}
    {path('M58 60H358M58 148H358M58 198H358',1.3)}
    {path('M208 36V202',1.35,red,'none','4 4')}
    {[58,208,358].map(x=><g key={x}>{circle(x,60,5,x===208?red:inside,x===208?red:inside)}</g>)}
    {label(76,135,'Speed')}
    {path('M148 151V198M328 151V198',1,gray,'none','4 4')}
    {rect(143,143,10,10,paper,inside)}{rect(323,143,10,10,paper,inside)}
    {label(148,113,'1.2 m/s',inside)}{label(328,113,'1.8 m/s',inside)}
    {[0,6,10,18,20].map(t=><g key={t}>
      {path('M'+(58+15*t)+' 193v10',1)}
      {label(58+15*t,224,String(t),t===10?red:ink)}
    </g>)}
    {label(212,251,'Time (ms)')}
  </>),
  assignment:drawing('A blank in the brake record',
    'The measured force goes through 0, 20 and 30 N at 0, 10 and 20 ms. The reading at 30 ms is missing. Measured values at 40 and 50 ms are 10 and 0 N. Hatching between 20 and 40 ms marks the 0 to 50 N range. No interpolated bridge is drawn.',269,<>
    {path('M64 35V193H381')}
    {hatch(184,43,120,150,11)}
    {path('M64 43H183M64 103H184M64 133H124V193M64 163H184',1,gray,'none','3 4')}
    {path('M64 193L124 133L184 103M304 163L364 193',2,inside)}
    {[0,20,30,null,10,0].map((v,i)=><g key={i}>
      {v!==null&&circle(64+i*60,193-v*3,4,inside,inside)}
      {label(64+i*60,218,String(i*10),v===null?red:ink)}
    </g>)}
    {[0,10,20,30,50].map(v=><g key={v}>{label(47,198-v*3,String(v),ink,'end')}</g>)}
    {label(89,26,'F (N)')}{label(244,26,'Missing at 30 ms',red)}{label(215,250,'Time (ms)')}
  </>)
} satisfies Figures
