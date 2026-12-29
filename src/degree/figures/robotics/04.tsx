import {drawing,arrow,axis,circle,hub,label,path,rect,span,gray,ink,inside,motion,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Joint turns and local tool offset",
    "The shoulder rotates 60° counterclockwise from its reference. At the elbow a separate local view shows the 60° clockwise relative turn. The tool extends 0.05 m along the second link and 0.02 m to its left.",251,<>
    {[0,1].map(i=><g key={i} transform={`translate(${49+209*i} ${i?44:105})`}>
      {axis(-19,0,119,0)}
      {path(`M0 0L${i?36:48} ${i?62.354:-83.138}`,8)}
      {path(`M0 0L${i?36:48} ${i?62.354:-83.138}`,4,gray)}
      {hub(0,0,9)}
      {path(`M43 0A43 43 0 0 ${i} 21.5 ${i?37.24:-37.24}`,1.5,motion,'none','4 3')}
      {label(85,i?37:-27,i?'−60°':'+60°',motion)}
    </g>)}
    {label(104,136,'Shoulder')}{label(318,136,'Elbow')}
    {path('M210 12V143 M18 154H402',1,gray,'none','3 5')}
    {rect(40,197,155,16)}{circle(195,205,6)}
    {arrow(201,205,295,205,inside,true)}{arrow(295,205,295,166,inside,true)}
    {circle(295,165,3,inside,inside)}
    {label(242,228,'0.05 m',inside)}{label(310,192,'0.02 m',inside,'start')}
    {label(116,185,'Link 2 axis',gray,'middle',15)}
  </>),
  'example-3':drawing("Yaw and pitch in separate views",
    "In plan the pitch center starts 200 mm along base x and swings with the yaw joint. A side view of the unpitched head shows its sight origin 300 mm forward and 80 mm above the pitch center, pointing along local x. Its pitch is −30° about local y.",271,<>
    {label(102,28,'Plan')}{label(311,28,'Head at home')}
    {path('M185 15V221',1,gray,'none','3 5')}
    {arrow(41,153,169,153,ink,true,1.3)}{arrow(41,153,41,43,ink,true,1.3)}
    {label(167,174,'x')}{label(23,53,'y')}
    {path('M41 153H121',6,gray)}{hub(41,153,10)}{circle(121,153,5)}
    {path('M101 153A60 60 0 0 0 41 93',1.7,motion,'none','4 4')}{arrow(52,94,41,93,motion)}
    {label(107,88,'+90°',motion)}
    {span(41,121,206,169,'200')}
    {path('M216 148H336V116',2)}
    {hub(216,148,9)}
    {circle(336,116,5,inside,inside)}{arrow(342,116,401,116,inside,true,1.8)}
    {label(348,99,'Sight',inside)}
    {path('M345 116H369 M342 148H369 M362 116V148 M359 123L362 116L365 123 M359 141L362 148L365 141',1,gray)}
    {label(380,137,'80')}
    {span(216,336,206,163,'300')}
    {label(265,63,'Pitch −30°',motion)}
    {path('M276 148A60 60 0 0 0 267.96 118',1.6,motion)}
    {arrow(272.6,127.5,267.96,118,motion,true)}
    {label(210,246,'Lengths in mm · z up in side view',gray,'middle',14)}
  </>),
  'assignment':drawing("Marker in the second link frame",
    "The two links lie along base x at zero angles. The elbow is 300 mm from the shoulder. The second link ends 200 mm farther along. The marker sits 40 mm ahead of that endpoint and 20 mm to the left.",218,<>
    {rect(31,100,165,16,wash,ink,8)}{rect(181,100,115,16,wash,ink,8)}
    {hub(39,108,12)}{hub(189,108,10)}{circle(289,108,5)}
    {axis(17,108,371,108)}
    {path('M289 108H309V98',1.5,inside,'none','3 3')}
    {circle(309,98,4,inside,inside)}
    {path('M309 94L335 62H374',1,inside)}
    {label(328,49,'(40, 20)',inside)}
    {label(139,59,'Home position',gray)}
    {span(39,189,162,127,'300 mm')}{span(189,289,162,127,'200 mm')}
    {arrow(349,158,399,158,gray,true,1.3)}{arrow(349,158,349,120,gray,true,1.3)}
    {label(374,184,'x₂',gray)}{label(369,134,'y₂',gray)}
    {label(168,199,'Marker offset in mm',inside,'middle',15)}
  </>),
} satisfies Figures
