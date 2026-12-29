import {drawing, ink, wash, red, gray, green, motion, path, rect, label, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two streams through equal areas",
    "Two equal regions carry the same liquid at distinct temperatures. The upper region carries fluid at 70 °C and 2 m/s. The lower region carries fluid at 30 °C and 6 m/s. Arrow lengths are proportional to speed.", 186, <>
    {rect(75,31,262,60,wash,wash)}
    {path('M75 31H337 M75 151H337',2.2)}
    {path('M75 91H337',1,gray,'none','5 5')}
    {arrow(134,61,180,61,motion)}{arrow(134,121,272,121,motion)}
    {label(95,67,'70 °C',red)}{label(95,127,'30 °C',green)}
    {label(307,67,'2 m/s')}{label(307,127,'6 m/s')}
    {path('M337 31H351V151H337M337 91H351',1,gray)}
    {label(370,67,'A')}{label(370,127,'A')}
  </>),
  'assignment': drawing("Warm jacket around a circular tube",
    "A fluid enters at 15 °C and leaves at 45 °C. The inner wall stays at 75 °C. The tube has a 20 mm inside diameter over a 3.0 m length. Flow is 0.040 kg/s from left to right.", 206, <>
    {rect(65,48,270,21,wash,ink)}{rect(65,126,270,21,wash,ink)}
    {path('M39 69H366 M39 126H366',2.1)}
    {path('M65 69H335 M65 126H335',3,red)}
    {arrow(43,97.5,339,97.5,motion)}
    {label(85,89,'15 °C')}{label(312,89,'45 °C')}{label(210,118,'0.040 kg/s',motion)}
    {span(65,335,181,150,'3.0 m')}
    {label(207,31,'Inner wall 75 °C',red)}
    {path('M348 69H364M348 126H364M359 69V126',1,gray)}
    {path('M359 69l-3 9h6ZM359 126l-3 -9h6Z',1,gray,gray)}
    {label(368,102.5,'20 mm',ink,'start',15)}
    {label(369,184,'NTS',gray)}
  </>),
} satisfies Figures
