import {drawing, ink, wash, red, gray, green, motion, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two inlets to the mixing chamber",
    "The same liquid enters through two lines, one carrying 0.25 kg/s at 90 °C and one carrying 0.75 kg/s at 30 °C. The insulated chamber has one steady outlet.", 185, <>
    {path('M145 39H220Q274 39 274 92Q274 145 220 145H145Z',1.8,ink,wash)}
    {arrow(28,56,145,56,red,true)}{arrow(28,129,145,129,green,true)}{arrow(274,92,394,92,ink,true)}
    {label(84,39,'0.25 kg/s')}{label(84,81,'90 °C',red)}
    {label(84,113,'0.75 kg/s')}{label(84,156,'30 °C',green)}
    {label(207,97,'Mixer')}{label(333,75,'Outlet')}
    {path('M129 24H227Q290 24 290 92Q290 160 227 160H129Z',1,gray,'none','6 4')}
  </>),
  'example-2': drawing("Two streams separated by a wall",
    "Oil flows at 0.50 kg/s from 120 to 70 °C. A separate water stream enters at 20 °C at 0.40 kg/s. The illustrated counterflow is one possible layout for the insulated energy balance.", 210, <>
    {rect(110,46,195,108,wash,ink,6)}
    {path('M110 100H305',3)}
    {arrow(25,72,110,72,red,true)}{arrow(305,72,395,72,red,true)}
    {arrow(395,126,305,126,green,true)}{arrow(110,126,25,126,green,true)}
    {label(64,54,'120 °C')}{label(353,54,'70 °C')}
    {label(353,152,'20 °C')}{label(64,152,'Outlet')}
    {label(208,77,'Oil  0.50 kg/s',red)}
    {label(208,132,'Water  0.40 kg/s',green)}
    {label(210,188,'One possible layout',gray)}
  </>),
  'example-3': drawing("Before and after filling a receiver",
    "The insulated vessel is rigid and shown twice at the same volume. It starts with 1 kg at 300 K. Incoming gas is at 300 K. At the end it holds 3 kg.", 201, <>
    {[83,338].map((x,i)=><g key={x}>
     {rect(x-61,65,122,113,wash,ink,23)}
     {path('M'+(x-72)+' 87q0 -33 30 -33h84q30 0 30 33v69q0 33 -30 33h-84q-30 0 -30 -33Z',1,gray,'none','4 4')}
     {label(x,115,i?'3 kg':'1 kg')}
     {label(x,143,i?'T final':'300 K',i?red:ink)}
     {label(x,34,i?'Settled':'Initially')}
    </g>)}
    {arrow(161,120,259,120,motion)}
    {label(210,90,'Fill')}{label(210,149,'300 K',motion)}
  </>),
} satisfies Figures
