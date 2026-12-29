import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, hatch, support, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("A drum coupled to a carriage",
    "A no-slip line runs from the top tangent of a fixed-axis drum of radius 0.10 m to a horizontal 6 kg carriage. A 500 N/m spring joins its opposite end to a fixed wall. The angle is measured from the unloaded position.", 227, <>
    {circle(96,125,63,wash)}{circle(96,125,53,paper)}
    {axis(17,125,175,125)}{axis(96,43,96,197)}
    {support(96,125)}{circle(96,125,7,paper,ink,1.8)}
    {path('M33 125A63 63 0 0 1 96 62H209',2.1,red)}
    {rect(209,42,75,40,wash,ink,4)}{label(246.5,68,'6 kg')}
    {path('M195 100H371',1.9)}{circle(224,91,9)}{circle(269,91,9)}
    {coil(284,62,391,6,10)}{hatch(391,25,12,93)}
    {label(337,34,'500 N/m',ink,'middle',15)}
    {path('M96 62H28V125H31 M25 71L28 62L31 71 M25 116L28 125L31 116',1,gray)}
    {label(66,32,'0.10 m',gray)}{path('M28 62V39H66',1,gray)}
    {label(267,168,'Fixed drum axis',gray)}{path('M107 137L173 163H186',1,gray)}
    {label(210,214,'Drum inertia 0.040 kg·m²')}
  </>),
  'example-3': drawing("A bead on a rotating hoop",
    "A vertical circular hoop of radius 0.50 m turns at 5 rad/s around its vertical diameter. A bead slides on the hoop. The illustrated positive angle θ is measured toward the right from the lowest point. The position drawn is arbitrary.", 253, <>
    {circle(194,134,99,paper,ink,2)}{circle(194,134,93,paper,gray,1)}
    {path('M194 8V36 M194 232V246',3)}
    {axis(194,13,194,243)}{circle(194,134,2.5,ink)}
    {path('M194 134L127 65M131 75L127 65L137 70',1.3,gray)}{label(139,117,'0.50 m',gray,'middle',15)}
    {path('M194 134L270.8 191.6',1.5,red)}{circle(270.8,191.6,10,red,ink,1.6)}
    {path('M194 178A44 44 0 0 0 229.2 160.4',1.5,gray)}
    {path('M221 165L229.2 160.4L227 170Z',1,gray,gray)}{label(220,200,'θ')}
    {path('M168 25C141 5 248 5 226 23C219 30 190 30 172 25',2,motion,'none','6 4')}
    {path('M183 24L172 25L179 32Z',1,motion,motion)}{label(286,25,'5 rad/s',motion)}
    {arrow(345,73,345,138)}{label(353,164,'10 m/s²',red)}
    {label(313,221,'Bead',red)}{path('M281 195L302 206',1,gray)}
  </>),
} satisfies Figures
