import {drawing,circle,label,path,span,gray,inside,motion,red,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two time stamps on one clock",
    "The displacement change is recorded at 170 ms. The current alarm is recorded at 180 ms. Their channels have different delay bounds. Only the two recorded times are plotted.",207,<>
    {path('M36 57H391 M36 121H391 M36 163H391',1.2,gray)}
    {[150,160,170,180,190].map((v,i)=><g key={v}>
      {path(`M${46+i*82} 40V169`,.95,gray,'none','4 5')}
      {label(46+i*82,192,String(v))}
    </g>)}
    {circle(210,57,4.5,inside,inside)}{circle(292,121,4.5,inside,inside)}
    {label(111,27,'Displacement',inside)}{label(300,27,'Delay 2–6 ms',gray,'middle',15)}
    {label(94,92,'Current',inside)}{label(300,92,'Delay 10–16 ms',gray,'middle',15)}
    {label(215,148,'Recorder time in ms',gray,'middle',14)}
  </>),
  'example-2':drawing("Rotation through a loaded hold",
    "The speed record contains 20 minutes forward at 900 rpm, 10 minutes stopped and 15 minutes in reverse at 600 rpm. The transverse load stays fixed in direction in all intervals.",208,<>
    {path('M72 20V171 M72 103H401',1.25,gray)}
    {path('M72 40H212V103H282V145H387',2.1,motion)}
    {path('M212 105V170 M282 147V170 M387 147V170',1,gray,'none','4 4')}
    {label(58,45,'+900',motion,'end')}{label(58,108,'0',gray,'end')}{label(58,150,'−600',motion,'end')}
    {label(42,20,'rpm',gray)}
    {label(143,70,'Forward',motion)}{label(247,84,'Hold',motion)}{label(334,126,'Reverse',motion)}
    {[0,20,30,45].map(n=><g key={n}>{label(72+n*7,188,String(n))}</g>)}
    {label(139,188,'min',gray)}
  </>),
  'example-3':drawing("Sampling a repeating fixture",
    "A 20 ms cycle repeats twice. The observed recorder samples at 0, 10, 20, 30 and 40 ms. A separate 2 ms width marker has no assigned phase. No overload is placed on the record.",200,<>
    {span(42,210,37,58,'20 ms')}{span(210,378,37,58,'20 ms')}
    {path('M32 100H397',1.2,gray)}
    {[0,10,20,30,40].map(n=><g key={n}>
      {path(`M${42+n*8.4} 100V74`,1.6,inside)}
      {circle(42+n*8.4,74,3.5,inside,inside)}
      {label(42+n*8.4,123,String(n))}
    </g>)}
    {label(210,146,'Sample times in ms',gray,'middle',14)}
    {path('M45 186H78V161H94.8V186H126',1.9,red)}
    {label(138,180,'2 ms · phase unspecified',red,'start',15)}
  </>),
} satisfies Figures
