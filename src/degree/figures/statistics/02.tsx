import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two flags on the same unit",
    "The size flag occurs on 8% of units and the surface flag on 5%. The two overlapping sets share the 2% with both flags. The outside rectangle represents the full stream. Areas are schematic.", 220, <>
    {rect(23,41,374,143,paper,gray,4)}
    {circle(165,112,63,wash,ink,1.7)}
    {circle(244,112,51,'none',red,1.9)}
    {label(146,27,'Size 8%')}{label(307,27,'Surface 5%',red)}
    {path('M146 33L144 53 M290 33L264 65',1.1,gray)}
    {label(211,118,'2%')}
    {label(210,208,'NTS',gray)}
  </>),
  'example-3': drawing("An alarm from either kind of cycle",
    "A cycle has a 0.5% anomaly probability. Among affected cycles, 98% trigger the flag. Among unaffected cycles, 2% trigger the same flag. The branch labels are conditional on the preceding state. Line lengths have no probability scale.", 230, <>
    {path('M47 114L161 62 M47 114L161 166 M161 62L310 101 M161 166L310 207',1.5)}
    {path('M161 62L310 23 M161 166L310 127',2,red)}
    {circle(47,114,4,ink,ink)}{circle(161,62,4,ink,ink)}{circle(161,166,4,ink,ink)}
    {label(51,141,'Cycle')}
    {label(68,83,'0.5%')}
    {label(141,40,'Anomaly')}{label(154,195,'Unaffected')}
    {label(222,31,'98%',red)}{label(233,135,'2%',red)}
    {label(320,29,'Flag',red,'start')}{label(320,107,'No flag',ink,'start')}
    {label(320,133,'Flag',red,'start')}{label(320,213,'No flag',ink,'start')}
  </>),
} satisfies Figures
