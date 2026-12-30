import {drawing,arrow,circle,coil,label,path,rect,span,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Encoder location and table fiducial",
    "A motor encoder reports 4096 counts per motor turn. The reduction takes eight motor revolutions per table turn. A fiducial sits 120 mm from the table axis.",187,<>
    {rect(27,75,93,42,wash,ink,3)}{label(73,101,'Motor')}
    {rect(132,65,17,61)}
    {rect(177,73,65,46)}
    {path('M120 96H132M149 96H177 M242 96H266',1.7)}
    {label(209,102,'8 to 1',ink,'middle',14)}
    {path('M140 65V42',1,gray)}{label(125,31,'4096 counts/turn',inside)}
    {circle(335,96,66,wash)}
    {circle(335,96,6)}{circle(369,62,4,red,red)}
    {path('M339 92L366 65',1.5)}
    {label(350,117,'120 mm',ink,'middle',14)}
    {label(335,178,'Table',gray,'middle',14)}
    {label(125,151,'Encoder',gray)}
  </>),
  13:drawing("Capture, arrival and controller clocks",
    "P, Q and R are captured at sensor stamps 101, 105 and 108 ms. Controller arrivals are 109, 108 and 109.5 ms respectively. R fails its integrity check. The decision occurs at controller time 110 ms. Clock axes are separate.",213,<>
    {label(22,29,'Sensor capture · ms',ink,'start')}
    {arrow(21,60,397,60,ink,true,1.3)}
    {[101,105,108].map((t,i)=><g key={t}>
      {circle(49+43*(t-101),60,4,i===2?red:inside,i===2?red:inside)}
      {label(49+43*(t-101),85,['P 101','Q 105','R 108'][i])}
    </g>)}
    {path('M18 100H402',1,gray,'none','3 5')}
    {label(22,121,'Controller events · ms',ink,'start')}
    {arrow(22,155,407,155,ink,true,1.3)}
    {[108,109,109.5,110].map((t,i)=><g key={t}>
      {circle(50+160*(t-108),155,4,i===2?red:inside,i===2?red:inside)}
      {label(50+160*(t-108),i===2?143:179,['Q 108','P 109','R 109.5','Use 110'][i],i===2?red:ink)}
    </g>)}
    {label(206,205,'R failed · clocks shown separately',gray,'middle',14)}
  </>),
  15:drawing("Terminal power convention",
    "The machine is supplied at +7.6 V. The positive current reference enters the positive terminal. The armature resistance is 0.80 Ω. At positive speed the back emf has the marked reference polarity. The actual current remains unknown.",177,<>
    {path('M56 54H148 M247 54H340V72 M340 122V146H56',1.6)}
    {coil(148,54,247,4,8)}
    {label(198,34,'0.80 Ω')}
    {circle(56,54,4)}{circle(56,146,4)}
    {label(56,83,'+')}{label(56,107,'7.6 V')}{label(56,132,'−')}
    {circle(340,97,25,wash)}{label(340,103,'E')}
    {label(299,82,'+')}{label(299,120,'−')}
    {arrow(68,54,132,54,ink,true,1.55)}{label(99,35,'+i')}
    {label(184,117,'+90 rad/s',motion)}{label(184,94,'Rotation',gray,'middle',14)}
  </>),
  17:drawing("Bipolar switching period",
    "The terminal voltage is +16 V for 0.75 of a period then −16 V until the next cycle. The assumed internal drop is 8 V. Frequency is 25 kHz. The current trace is omitted.",210,<>
    {arrow(66,99,402,99,ink,true,1.4)}
    {arrow(66,165,66,11,ink,true,1.4)}
    {label(40,21,'V')}
    {path('M66 39H294V159H370',2.4,red)}
    {path('M66 69H370',1.7,inside,'none','5 3')}
    {path('M370 39V159',1,gray,'none','4 4')}
    {[39,69,99,159].map((y,i)=><g key={y}>
      {label(52,y+5,['+16','+8','0','−16'][i],[red,inside,ink,red][i],'end')}
    </g>)}
    {label(269,85,'Internal drop',inside,'end',15)}
    {label(172,29,'25 kHz',red)}
    {label(66,187,'0')}{label(294,187,'0.75T')}{label(370,187,'T')}
  </>),
  19:drawing("Rotary table velocity command",
    "Angular speed rises linearly from rest and decreases at the same rate to rest over 0.60 s. The table turns through 0.72 rad. No peak speed or torque is labeled.",177,<>
    {arrow(45,125,402,125,ink,true,1.4)}{arrow(45,125,45,13,ink,true,1.4)}
    {path('M45 125L210 25L375 125',2.4,inside)}
    {path('M210 30V123',1,gray,'none','4 4')}
    {label(27,25,'ω')}{label(400,112,'t')}
    {label(210,96,'0.72 rad')}
    {span(45,375,159,128,'0.60 s')}
  </>),
} satisfies Record<number,Drawing>
