import {drawing, ink, paper, wash, gray, green, inside, path, rect, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

export default {
  1:drawing("Meter indications at two reference loads",
    "Both meters indicate 22 N·m at a load of 20 N·m. At a load of 80 N·m the readings are 82 N·m for A and 88 N·m for B. The ordinate shows indications on a cropped scale.", 254, <>
    {path('M63 37V182H382',1.3)}
    {path('M123 170V182 M303 38V182',1,gray,'none','4 4')}
    {circle(123,170,5,ink,ink)}{circle(303,50,4,inside,inside)}{rect(299,34,8,8,paper,green)}
    {label(147,162,'Both 22',ink,'start')}
    {path('M310 38L335 26 M310 50L335 62',1,gray)}
    {label(362,30,'B 88',green)}{label(362,71,'A 82',inside)}
    {label(140,36,'Indication (N·m)')}
    {label(123,208,'20')}{label(303,208,'80')}{label(211,238,'Reference load (N·m)',gray)}
  </>),
  2:drawing("Two routes to a detector flag",
    "Excitation occurs in 4 percent of the records. The conditional flag probability is 0.95 for those records and 0.06 for the others. Each arrow denotes detection in a group. No unflagged branches or combined rates are shown.", 184, <>
    {rect(21,19,158,54,wash)}{rect(21,110,158,54,paper)}
    {label(100,52,'Excited · 4%')}{label(100,142,'No excitation')}
    {rect(296,65,108,54,wash,inside)}{label(350,98,'Flagged',inside)}
    {arrow(179,46,296,79,ink,true)}{arrow(179,137,296,104,ink,true)}
    {label(239,42,'0.95')}{label(239,151,'0.06')}
  </>),
  3:drawing("Installed set and spare tray",
    "Six installed modules can each generate at most one request. The separate tray contains two replacements. No installed module is shown as failed.", 179, <>
    {rect(23,56,225,103,paper,ink,4)}{rect(294,56,103,103,wash,inside,4)}
    {Array.from({length:6},(_,i)=><g key={i}>{rect(40+68*(i%3),69+44*Math.floor(i/3),53,34,wash,ink,3)}</g>)}
    {rect(319,69,53,34,paper,inside,3)}{rect(319,113,53,34,paper,inside,3)}
    {label(135,35,'Six installed')}{label(343,35,'Two in tray',inside)}
  </>),
  4:drawing("A later drift window",
    "All instruments in the question are still in tolerance at 250 h. The count of interest begins at 400 h and ends at 500 h. The positions are drawn on one age scale.", 155, <>
    {path('M30 78H385',1.2)}
    {path('M30 78H207.5',3,green)}{path('M314 78H385',3,inside)}
    {[30,207.5,314,385].map(x=><g key={x}>{path('M'+x+' 68V88',1.1)}</g>)}
    {label(117,56,'In tolerance',green)}{label(348,56,'Count',inside)}
    {label(30,111,'0')}{label(207.5,111,'250 h')}{label(314,111,'400 h')}{label(385,111,'500 h')}
    {label(214,141,'Instrument age',gray)}
  </>),
  6:drawing("Observations grouped by run",
    "Six independent runs each contain five force readings. Within a run, each pair has correlation 0.40. The symbols represent observations and carry no information about their values.", 207, <>
    {Array.from({length:6},(_,i)=><g key={i} transform={'translate('+(31+61*i)+' 39)'}>{rect(0,0,47,109,wash,ink,4)}{Array.from({length:5},(_,j)=><g key={j}>{circle(23.5,15+j*20,4,paper,inside)}</g>)}{label(23.5,131,String(i+1))}</g>)}
    {label(210,25,'Six independent runs')}{label(210,196,'Five readings each · ρ = 0.40',inside)}
  </>),
  8:drawing("Four deviations from a reference",
    "The four signed readings in micrometers are −3, +1, +1 and +5. Stacking indicates two separate readings at +1. The true reference is the origin.", 149, <>
    {path('M28 78H392',1.3)}{axis(170,16,170,93)}
    {[50,210,370].map(x=><g key={x}>{circle(x,61,6,wash,inside,1.7)}</g>)}{circle(210,40,6,wash,inside,1.7)}
    {label(50,103,'−3')}{label(170,103,'0')}{label(210,103,'+1')}{label(370,103,'+5')}
    {label(210,136,'Signed deviation (μm)',gray)}
  </>),
  10:drawing("Transverse position of a spot",
    "The line of sight has length 2.00 m and angle 30° above the horizontal. The perpendicular y extends from the baseline to the spot. Errors are omitted.", 223, <>
    {path('M45 173H384',1.4)}{path('M45 173L294.415 29',2,inside)}
    {circle(294.415,29,5,inside,inside)}
    {path('M294.415 35V173 M279 173V158H294.415 M294.415 29H356V173',1,gray)}
    {label(356,108,'y')}{label(142,90,'2.00 m',inside)}
    {path('M126 173A81 81 0 0 0 115.148 132.5',1,gray)}{label(150,150,'30°')}
    {label(214,204,'Nominal geometry',gray)}
  </>),
  12:drawing("Fixed bias in repeated readings",
    "The mean indication lies 0.60 mm above the true position. Four independent observations have the same individual standard deviation of 0.80 mm. Their locations are not shown.", 179, <>
    {path('M23 73H397',1.2)}{path('M94 62V88 M291 62V88',2,ink)}
    {span(94,291,42,57,'+0.60 mm')}
    {label(94,114,'True position')}{label(291,114,'Reading mean')}
    {label(211,154,'Four readings · SD 0.80 mm each',gray)}
  </>),
} satisfies Record<number,Drawing>
