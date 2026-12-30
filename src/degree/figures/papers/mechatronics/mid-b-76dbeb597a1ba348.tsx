import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Two-bit capture in sample order",
    "The eight observed pairs are 00, 01, 11, 01, 00, 10, 11 and 01. The first and second bits occupy separate tracks on a common sample index. The spacing does not represent elapsed time.",196,<>
    {[0,1].map(j=><g key={j}>
      {path(`M84 ${30+76*j}H397 M84 ${65+76*j}H397`,1,gray,'none','4 4')}
      {label(72,35+76*j,'1')}{label(72,70+76*j,'0')}
      {label(34,52+76*j,'Bit '+(j+1),ink,'middle',14)}
    </g>)}
    {['00','01','11','01','00','10','11','01'].map((p,i)=><g key={i}>
      {path(`M${94+42*i} 24V151`,.8,gray,'none','2 5')}
      {[0,1].map(j=><g key={j}>{circle(94+42*i,65+76*j-35*Number(p[j]),4,inside,inside)}</g>)}
      {label(94+42*i,175,String(i+1),gray,'middle',14)}
    </g>)}
    {label(17,175,'Sample',gray,'start',14)}
  </>),
  5:drawing("One capture and one update on two clocks",
    "Capture is stamped 806.5 ms on A. The update is stamped 818.0 ms on B. At a shared instant B reads 2.0 to 3.0 ms ahead. The two time axes are schematic.",192,<>
    {[59,129].map((y,i)=><g key={y}>
      {arrow(52,y,397,y,ink,true,1.3)}
      {label(30,y+5,i?'B':'A')}
    </g>)}
    {path('M216 37V153',1,gray,'none','4 4')}
    {circle(100,59,4,inside,inside)}{circle(331,129,4,red,red)}
    {label(106,36,'Capture',inside)}{label(108,82,'806.5 ms',inside)}
    {label(334,110,'Update',red)}{label(334,154,'818.0 ms',red)}
    {label(226,75,'B ahead',gray,'start',15)}{label(226,95,'2 to 3 ms',gray,'start',15)}
    {label(209,184,'Dashed line marks one instant · NTS',gray,'middle',14)}
  </>),
  7:drawing("Motor return and load draw in two trials",
    "Each run has two 50 ms intervals. In A the motor returns 36 then 0 W and the load draws 0 then 16 W. In B the motor returns 18 W and the load draws 8 W in both. The rows show the two powers independently.",204,<>
    {label(137,28,'Run A')}{label(309,28,'Run B')}
    {[65,237].map((x,i)=><g key={x}>
      {rect(x,43,144,101,paper,gray)}
      {path(`M${x+72} 44V145`,1,gray,'none','4 4')}
      {path(i?`M${x} 95H${x+144}`:`M${x} 46h72v98h72`,2,inside)}
      {path(i?`M${x} 122.22H${x+144}`:`M${x} 144h72v-43.56h72`,2,red,'none','5 3')}
      {label(x+36,i?82:69,i?'18':'36',inside)}
      {label(x+108,i?112:89,i?'8':'16',red)}
      {label(x+36,166,'50 ms',gray,'middle',14)}{label(x+108,166,'50 ms',gray,'middle',14)}
    </g>)}
    {label(53,52,'W',ink,'end')}{label(53,149,'0',ink,'end')}
    {path('M42 189H77',2,inside)}{label(85,194,'Motor return',inside,'start',14)}
    {path('M229 189H264',2,red,'none','5 3')}{label(272,194,'Load draw',red,'start',14)}
  </>),
  8:drawing("Synchronous carriage readings",
    "Two carriages share one axis. At the sample time the left moves at +50 mm/s and the right moves at −30 mm/s. The reported separation uses the right reading minus the left reading at that same instant.",171,<>
    {hatch(32,115,356,9)}
    {[88,332].map((x,i)=><g key={x}>
      {rect(x-41,68,82,47,wash,ink,3)}
      {label(x,97,i?'R':'L')}
      {axis(x,55,x,131)}
    </g>)}
    {arrow(88,48,208,48,motion,true)}{arrow(332,48,260,48,motion,true)}
    {label(142,29,'+50 mm/s',motion)}{label(296,29,'−30 mm/s',motion)}
    {span(88,332,153,129,'R − L')}
  </>),
  11:drawing("Rotor torque directions",
    "The rotor turns and accelerates in the positive sense. Motor torque is +0.50 N·m. Friction contributes an opposing 0.04 N·m. The external load torque remains unspecified. The arrow lengths are schematic.",203,<>
    {circle(192,106,64,wash)}{circle(192,106,48,paper,gray,1)}
    {path('M255 60A78 78 0 0 0 129 60',2,red)}{arrow(135,53,129,60)}
    {path('M251 158A79 79 0 0 1 133 158',2,red)}{arrow(140,165,133,158)}
    {label(79,30,'Motor',red)}{label(67,52,'0.50 N·m',red)}
    {label(70,166,'Friction',red)}{label(70,189,'0.04 N·m',red)}
    {path('M224 104A32 32 0 0 0 160 104',1.75,motion,'none','5 4')}{arrow(162,96,160,104,motion,true)}
    {label(192,130,'+',motion)}
    {label(327,83,'+50 rad/s',motion)}{label(327,111,'+45 rad/s²',motion)}
    {label(332,165,'Load torque ?',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
