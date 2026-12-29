import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("A raised side locator",
    "The unaffected locator acts as the pivot. The other locator, 120 mm away, rises by 12 μm. The feature is 300 mm from the pivot along the original reference line. The short offset is exaggerated. The new feature location is unknown.", 223, <>
    {axis(28,111,394,111)}

    {path('M58 111L178 78',2.4,ink)}
    {path('M178 111V78',2.4,red)}
    {circle(58,111,6,paper,ink,2)}
    {circle(178,78,5,paper,red,2)}
    {circle(358,111,6,paper,ink,2)}
    {path('M172 111H184M178 105V117 M351 111H365M358 104V118',1.4)}
    {label(58,89,'Pivot')}
    {label(358,88,'Feature')}
    {label(178,60,'Locator',red)}
    {path('M190 78H220M190 111H220 M210 78V111M210 78l-3 8h6ZM210 111l-3 -8h6Z',1,gray,gray)}
    {label(219,98,'12 μm',red,'start')}
    {span(58,178,154,124,'120 mm')}
    {span(58,358,201,162,'300 mm')}
    {path('M358 127V162',1,gray)}
    {label(336,35,'NTS',gray)}
  </>),
  'example-3': drawing("End-for-end reversal",
    "The same 80 mm bar is read first from end A to B and then from B to A. The instrument defines positive rise in the same left-to-right direction in both arrangements. The two indicated rises are +12 μm and −4 μm. Slope is intentionally omitted.", 206, <>
    {arrow(63,25,228,25,gray,true,1.5)}
    {label(244,31,'Read left to right',gray,'start',15)}
    {[0,1].map(i=><g key={i} transform={'translate(0 '+(i*72)+')'}>
     {rect(45,54,210,30,wash,ink,3)}
     {circle(i?232:68,69,5,red,red)}
     {circle(i?68:232,69,5,paper,ink)}
     {label(98,75,i?'B':'A')}
     {label(202,75,i?'A':'B')}
     {label(334,75,i?'−4 μm':'+12 μm',red)}
    </g>)}
    {span(45,255,193,158,'80 mm')}
  </>),
} satisfies Figures
