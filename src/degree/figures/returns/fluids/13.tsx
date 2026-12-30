import {drawing,type PairDrawings,ink,paper,gray,green,path,circle,label,arrow} from '../../Ink'

export default {
  a:drawing('Reservoir, exit and pressure gauge',
    'The converging nozzle discharges from a large reservoir at 200 kPa absolute. The downstream gauge compares back pressure with the atmosphere at 96 kPa. There is no pressure reading on its dial.',209,<>
      {path('M24 34 H121 Q173 34 211 85 H248 M24 176 H121 Q173 176 211 125 H248 M24 34 V176',1.9)}
      {path('M254 69 H287 V133 H254',1.2,gray,'none','5 4')}
      {arrow(164,105,235,105,green,true,1.9)}
      {label(90,81,'reservoir',ink,'middle',17)}
      {label(80,109,'200 kPa',ink,'middle',18)}
      {label(80,136,'absolute',ink,'middle',17)}
      {path('M274 105 H326 V77.65 M383 55 H401',1.8)}
      {circle(350,55,33,paper,ink,1.7)}
      {path('M327 55 A23 23 0 0 1 373 55 M350 32 V39 M335 38 L339 44 M365 38 L361 44',1.3)}
      {circle(350,59,3)}{circle(274,105,2.5,ink)}
      {label(351,119,'gauge',ink,'middle',16)}
      {path('M401 55 V155 H369',1.15,gray)}
      {label(302,161,'atmosphere',gray,'middle',16)}
      {label(302,186,'96 kPa',ink,'middle',18)}
    </>)
} satisfies PairDrawings
