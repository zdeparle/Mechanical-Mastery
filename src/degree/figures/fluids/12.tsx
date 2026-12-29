import {drawing, ink, paper, wash, gray, green, motion, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Parallel paths under the same head drop",
    "The junctions differ by 8 m in head. With branch flows in L/s, the upper path loses 2q₁² metres and the lower path loses 8q₂² metres. The paths meet again before the outlet.", 211, <>
    {path('M24 107H98V65H320V149H98V107 M320 107H396',2.2)}
    {circle(98,107,4,ink,ink)}{circle(320,107,4,ink,ink)}
    {rect(170,48,115,34,wash,ink,4)}{rect(170,132,115,34,wash,ink,4)}
    {label(227,71,'2q₁² m')}{label(227,155,'8q₂² m')}
    {arrow(111,65,154,65,motion)}{arrow(111,149,154,149,motion)}
    {arrow(26,107,79,107,motion)}{arrow(340,107,394,107,motion)}
    {label(209,26,'Head drop 8 m')}{label(209,195,'Branch flows in L/s',gray)}
  </>),
  'example-3': drawing("Pump datum above the liquid surface",
    "The pump center lies 2 m above the reservoir surface. Surface pressure is 100 kPa absolute and vapor pressure is 4 kPa absolute. Flow from the tank to the pump loses 1.1 m of head.", 233, <>
    {rect(32,127,167,70,wash,wash)}
    {path('M32 93V197H199V93',2)}
    {path('M32 127H199',1.75,green)}{path('M50 117l7 10l7 -10Z M48 131h18m-13 4h8',1.3,green)}
    {path('M126 168H269V50H397',16,ink)}{path('M120 168H269V50H403',12,paper)}
    {circle(340,50,24,paper,ink,1.9)}{path('M340 26L364 50L340 74',1.6)}
    {arrow(269,145,269,82,motion)}
    {label(116,78,'100 kPa abs.')}{label(110,151,'Liquid')}
    {path('M199 50H250M199 127H250M245 50V127',1,gray)}
    {path('M245 50l-3 9h6ZM245 127l-3 -9h6Z',1,gray,gray)}
    {label(236,93.5,'2 m',ink,'end',15)}
    {path('M250 50H269',1,gray,'none','4 4')}
    {label(324,109,'Loss')}{label(324,133,'1.1 m')}
    {label(149,219,'Vapor pressure 4 kPa abs.')}{label(368,219,'NTS',gray)}
  </>),
} satisfies Figures
