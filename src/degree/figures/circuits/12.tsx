import {drawing, ink, paper, wash, red, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Tensile gauge in the upper left arm",
    "The 5 V excitation spans the upper and lower rails. R₁ on the upper left starts at 350 Ω and sees 500 με in tension. All three other arms remain at 350 Ω. The reader takes right midpoint minus left.", 257, <>
    {path('M130 50H295V220H130ZM130 135H168M295 135H257',1.6,ink)}
    {circle(130,135,3.1,ink,ink)}{circle(295,135,3.1,ink,ink)}{circle(168,135,4,paper,ink)}{circle(257,135,4,paper,ink)}
    {label(183,141,'−',red)}{label(242,141,'+',red)}
    {label(212,117,'Sense',red)}
    {path('M212 220v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}{circle(212,220,3.1,ink,ink)}{circle(212,50,3.1,ink,ink)}
    {path('M212 50V30',1.6,ink)}{circle(212,30,4,paper,ink)}
    {label(240,34,'5 V',ink,'start')}
    {rect(121,70,18,42,wash,red)}
    {path('M125 105V76h5v29h5V76',1.5,red)}
    {label(110,82,'R₁',red,'end')}{label(110,105,'+500 με',red,'end')}
    {rect(286,71,18,42)}
    {label(315,97,"350 Ω",ink,'start')}
    {rect(121,156,18,42)}
    {label(110,182,"350 Ω",ink,'end')}{rect(286,156,18,42)}
    {label(315,182,"350 Ω",ink,'start')}
  </>),
  'example-2': drawing("Opposite strains on one side of the bridge",
    "A 4 V supply spans the bridge. Gauge R₁ above the left midpoint is in tension while R₂ below it is in equal compression. Both have G = 2.1. The right pair is balanced. The high side of the 3.36 mV reading is at right.", 257, <>
    {path('M130 50H295V220H130ZM130 135H168M295 135H257',1.6,ink)}
    {circle(130,135,3.1,ink,ink)}{circle(295,135,3.1,ink,ink)}{circle(168,135,4,paper,ink)}{circle(257,135,4,paper,ink)}
    {label(183,141,'−',red)}{label(242,141,'+',red)}
    {label(212,117,'Sense',red)}
    {path('M212 220v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}{circle(212,220,3.1,ink,ink)}{circle(212,50,3.1,ink,ink)}
    {path('M212 50V30',1.6,ink)}{circle(212,30,4,paper,ink)}
    {label(240,34,'4 V',ink,'start')}
    {[70,157].map(y=><g key={y} transform={'translate(130 '+y+')'}>
      {rect(-9,0,18,42,wash,red)}{path('M-5 35V6h5v29h5V6',1.5,red)}
    </g>)}
    {label(110,97,'R₁  +ε',red,'end')}{label(110,183,'R₂  −ε',red,'end')}
    {label(212,171,'3.36 mV')}
    {rect(286,71,18,42)}
    {label(315,97,"R",ink,'start')}{rect(286,156,18,42)}
    {label(315,182,"R",ink,'start')}
  </>),
  'problem-3': drawing("The four arms before deactivation",
    "An ideal voltage source is still connected across the upper and lower rails. Four equal 220 Ω resistors form two vertical dividers. The two midpoint terminals face each other across an open gap.", 215, <>
    {path('M54 31H297V182H54Z M180 31V182 M180 106H214M297 106H263',1.6,ink)}
    {circle(54,106,22)}{path('M49 98h10m-5 -5v10m-5 12h10',2,red)}
    {circle(180,106,3.1,ink,ink)}{circle(297,106,3.1,ink,ink)}{circle(180,31,3.1,ink,ink)}{circle(180,182,3.1,ink,ink)}{circle(214,106,4,paper,ink)}{circle(263,106,4,paper,ink)}
    {rect(171,49.5,18,39)}
    {label(160,74,"220 Ω",ink,'end')}{rect(171,124.5,18,39)}
    {label(160,149,"220 Ω",ink,'end')}{rect(288,49.5,18,39)}
    {label(317,74,"220 Ω",ink,'start')}{rect(288,124.5,18,39)}
    {label(317,149,"220 Ω",ink,'start')}
    {label(238,89,'Sense',red)}
  </>),
} satisfies Figures
