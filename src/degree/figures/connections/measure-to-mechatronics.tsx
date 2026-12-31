import {drawing,circle,label,path,rect,ink,inside,motion,paper,type PairDrawings} from '../Ink'

export default {
  a:drawing("Spindle recorder in alternating mode",
    "The accelerometer and drive monitor share the recorder. The switch visits each input in turn. The conversion rate printed under the recorder belongs to the instrument.",200,<>
    {label(16,32,'Accelerometer',ink,'start')}{label(16,57,'2550 Hz',inside,'start')}
    {label(16,144,'Drive monitor',ink,'start')}
    {path('M115 52H156 M141 139H156 M223 96H287',1.8)}
    {circle(156,52,4)}{circle(156,139,4)}
    {path('M156 52L223 96',2,inside)}
    {circle(223,96,4,paper,inside)}
    {path('M184 116Q175 96 184 80',1.5,motion,'none','5 4')}
    {path('M184 107L184 116L176 112 M184 89L184 80L176 84',1.5,motion)}
    {rect(287,69,116,54)}
    {label(345,101,'Recorder')}
    {label(286,176,'3600 conversions per second')}
  </>),
  b:drawing("The diagnostic connection",
    "The recorder holds its switch on the accelerometer for two reads. The drive monitor is disconnected. It previously left the sampling capacitor at one of the two listed voltages.",212,<>
    {label(16,27,'Accelerometer',ink,'start')}{label(16,61,'1.20 V',inside,'start')}
    {label(16,135,'Drive monitor',ink,'start')}
    {path('M86 56H155 M139 130H155 M215 93H386',1.7)}
    {circle(155,56,4)}{circle(155,130,4)}
    {path('M155 56L215 93',2,inside)}{circle(215,93,4,paper,inside)}
    {circle(302,93,3,ink)}
    {path('M302 93V123 M281 123H323 M281 132H323 M302 132V153 M286 153H318 M292 159H312 M298 165H306',2)}
    {circle(390,93,4)}{label(390,76,'Read twice',inside,'end')}
    {label(16,174,'Sampling capacitor',ink,'start')}
    {label(16,197,'starts at 3.40 V or 0.20 V',ink,'start')}
  </>)
} satisfies PairDrawings
