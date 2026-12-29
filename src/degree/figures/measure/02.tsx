import {drawing, ink, paper, red, gray, motion, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Response at four reference loads",
    "Four calibration marks give response versus force. The readings at 0, 10, 20 and 30 N are 104, 298, 498 and 704 mV. A dashed horizontal line locates the later reading of 421 mV. No fitted line is shown.", 229, <>
    {arrow(65,185,391,185,gray,true,1.4)}{arrow(65,185,65,15,gray,true,1.4)}
    {[104,298,498,704].map((y,i)=><g key={i}>
     {path('M65 '+(185-.21*y)+'H'+(65+95*i)+'V185',1,gray,'none','4 5')}
     {circle(65+95*i,185-.21*y,4,ink,ink)}
     {label(52,190-.21*y,String(y),ink,'end')}
     {label(65+95*i,208,String(10*i))}
    </g>)}
    {path('M65 96.59H375',1.7,red,'none','5 5')}
    {label(301,119,'421 mV',red)}
    {label(31,21,'mV',gray)}{label(390,208,'N',gray)}
  </>),
  'example-2': drawing("A reference load approached twice",
    "Both sweeps reach 40 N. Increasing force gives 2.46 V. Decreasing force gives 2.50 V. The force axis spans 10 to 110 N. The separate arrows show direction of approach and no output away from 40 N is assumed.", 222, <>
    {label(210,24,'Reference force')}
    {path('M53 164H363 M53 157V171M363 157V171 M146 62V164',1,gray)}
    {arrow(56,120,138,120,motion)}
    {arrow(355,66,154,66,motion)}
    {circle(146,120,4,ink,ink)}{circle(146,66,4,paper,ink,2)}
    {label(157,52,'2.50 V')}
    {label(205,125,'2.46 V')}
    {label(53,191,'10 N')}{label(146,191,'40 N',red)}{label(363,191,'110 N')}
    {label(285,53,'Falling',motion)}{label(93,106,'Rising',motion)}
  </>),
  'problem-4': drawing("One indication on a symmetric curve",
    "Indication is vertical and the reference input is horizontal. The response has a single interior maximum and is symmetric about the dashed vertical line. An indicated level below that maximum cuts the response on both sides. The curve is illustrative.", 200, <>
    {arrow(44,156,392,156,gray,true,1.3)}
    {arrow(44,156,44,15,gray,true,1.3)}
    {path('M75 142Q218 -80 361 142',2.2)}
    {path('M218 19V156',1.1,gray,'none','5 4')}
    {path('M44 87H373',1.7,red)}
    {label(79,77,'Level',red)}
    {label(117,28,'Indication',gray)}
    {label(342,181,'Input',gray)}
  </>),
} satisfies Figures
