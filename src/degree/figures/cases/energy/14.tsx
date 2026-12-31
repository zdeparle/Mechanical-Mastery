import {arrow,circle,drawing,gray,ink,label,paper,path,rect,red,type Drawing} from '../../Ink'

export default {
  transfer:drawing('Cold-period electrical service',
    'The site meter sees both the heat pump and the resistance heater. Each supplies heat to the shop. The store supplies a third thermal path. The 36 kW cap is on electrical input at the common meter. This drawing represents only the cold period.',244,<>
    {label(13,22,'Site limit 36 kW',ink,'start')}
    {label(352,22,'Shop heat',red)}
    {circle(40,103,21,paper)}
    {label(40,109,'W')}
    {arrow(6,103,18,103,ink,false,1.6)}
    {path('M61 103H92 M92 60V145',1.6)}{circle(92,103,2.5,ink)}
    {arrow(92,60,146,60,ink)}{arrow(92,145,146,145,ink)}
    {rect(147,37,132,46)}{rect(147,122,132,46)}
    {label(213,66,'Heat pump')}{label(213,151,'Resistance')}
    {rect(147,191,132,38)}{label(213,216,'Store')}
    {path('M351 60V210',1.7,red)}
    {[60,145,210].map(y=><g key={y}>
      {arrow(279,y,348,y,red)}{circle(351,y,2,red,red)}
    </g>)}
    {arrow(351,145,402,145,red)}
    {label(40,149,'Meter',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
