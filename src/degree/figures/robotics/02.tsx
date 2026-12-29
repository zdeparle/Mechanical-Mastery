import {drawing,arrow,circle,label,path,rect,gray,ink,inside,motion,type Figures} from '../Ink'

export default {
  'example-1':drawing("Base axes and a camera reading",
    "In the base plane the camera is 0.60 m right and 0.20 m above the origin. Camera x points up and y points left. The separate camera view gives a local point at (0.12, −0.05) m and approach along camera x.",251,<>
    {path('M221 13V231',1,gray,'none','3 5')}
    {label(113,25,'Base view')}{label(319,25,'Camera view')}
    {arrow(33,189,204,189,ink,true,1.45)}{arrow(33,189,33,49,ink,true,1.45)}
    {label(201,210,'x')}{label(19,54,'y')}{label(21,206,'O')}
    {path('M33 141H177V189',1,gray,'none','4 3')}
    {arrow(177,141,177,69,inside,true,1.6)}{arrow(177,141,105,141,inside,true,1.6)}
    {circle(177,141,4,inside,inside)}
    {label(176,57,'xᶜ',inside)}{label(88,146,'yᶜ',inside)}
    {label(181,164,'C',inside)}{label(131,233,'C (0.60, 0.20)',inside,'middle',15)}
    {arrow(262,112,399,112,inside,true,1.6)}{arrow(262,112,262,48,inside,true,1.6)}
    {label(278,53,'yᶜ',inside)}{label(398,98,'xᶜ',inside)}{label(249,131,'C',inside)}
    {path('M346 112V147H262',1,gray,'none','4 3')}
    {circle(346,147,4,ink,ink)}{arrow(290,147,341,147,motion)}
    {label(318,182,'Approach +xᶜ',motion,'middle',15)}
    {label(318,222,'(0.12, −0.05) m',ink,'middle',15)}
  </>),
  'example-2':drawing("A labeled fiducial pair in two frames",
    "The camera sees A and B separated horizontally from (20,10) to (120,10) mm. In the base, A at (400,300) mm sits directly below B at (400,400) mm. The two coordinate views have equal scale and separate origins.",239,<>
    {path('M210 14V206',1,gray,'none','3 5')}
    {label(105,24,'Camera')}{label(316,24,'Base')}
    {path('M42 117H152 M300 177V67',1.3,gray,'none','5 4')}
    {[[42,117],[152,117],[300,177],[300,67]].map(([x,y],i)=><g key={i}>
     {i%2?rect(x-5,y-5,10,10,inside,inside):circle(x,y,5,ink,ink)}
     {label(x+13,y-11,i%2?'B':'A',i%2?inside:ink)}
    </g>)}
    {label(49,146,'(20,10)',ink,'middle',15)}{label(154,146,'(120,10)',inside,'middle',15)}
    {label(352,93,'(400,400)',inside,'middle',15)}{label(354,202,'(400,300)',ink,'middle',15)}
    {arrow(242,123,275,123,gray,true,1.3)}{arrow(242,123,242,87,gray,true,1.3)}
    {label(266,143,'x',gray)}{label(240,77,'y',gray)}
    {label(210,227,'Separate views · coordinates in mm',gray,'middle',14)}
  </>),
} satisfies Figures
