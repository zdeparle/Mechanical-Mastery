import {drawing, ink, wash, red, gray, motion, path, rect, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Trolley on a circular crest",
    "A 12 kg trolley crosses the top of a convex circular track at 6 m/s. The center C lies 5 m directly below the crest. Gravity points down. The drawing shows the track profile, not a force solution.", 250, <>
    {path('M68 181.668A150 150 0 0 1 352 181.668',2.2)}
    {path('M61 177.436A158 158 0 0 1 359 177.436',1,gray)}
    {axis(210,80,210,237)}{path('M201 230H219',1,gray)}{circle(210,230,2.5,ink)}
    {path('M210 230L120 110',1.1,gray)}{path('M123 120L120 110L129 116Z',1,gray,gray)}
    {label(159,178,'5 m',gray)}{label(232,237,'C',gray)}
    {circle(178,73.2,10)}{circle(242,73.2,10)}{circle(178,73.2,3,wash)}{circle(242,73.2,3,wash)}
    {rect(160,24,100,41,wash,ink,4)}{path('M160 56H260',1.7,red)}
    {label(210,46,'12 kg')}{arrow(267,43,380,43,motion)}{label(322,31,'6 m/s',motion)}
    {arrow(91,30,91,88)}{label(73,65,'g',red)}
  </>),
  'problem-4': drawing("A sled in a smooth valley",
    "A 10 kg sled passes the lowest point of a circular valley at 4 m/s. The radius is 4 m, measured from center C above the sled. The sketch omits the unknown reaction.", 195, <>
    {axis(210,10,210,178)}{path('M199 26H221',1,gray)}{circle(210,26,2.4,ink)}{label(229,31,'C',gray)}
    {path('M60 26A150 150 0 0 0 360 26',2.2)}{path('M52 26A158 158 0 0 0 368 26',1,gray)}
    {path('M210 26L90 116',1,gray)}{path('M95 108L90 116L100 113Z',1,gray,gray)}{label(133,81,'4 m',gray)}
    {path('M162 159L169 169Q210 181 251 169L258 159',2.7,red)}
    {path('M183 160V171M237 160V171',2)}
    {rect(172,128,76,32,wash,ink,3)}{label(210,150,'10 kg')}
    {arrow(223,103,319,103,motion)}{label(271,92,'4 m/s',motion)}
  </>),
} satisfies Figures
