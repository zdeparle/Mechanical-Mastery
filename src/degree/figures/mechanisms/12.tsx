import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, hatch, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("A locator and a floating seat",
    "One bearing locates the shaft on the left. The right seat permits axial travel. At the starting temperature the spacing is 500 mm. The shaft warms by 40 K and the housing by 15 K.", 213, <>
    {hatch(38,47,344,13)}{hatch(38,118,344,13)}
    <g transform="translate(79 89)">
      {rect(-15,-29,30,58,paper,ink,2)}
      {path('M-12 -16H12 M-12 16H12',1,gray)}
      {circle(0,-17,7,wash,ink)}{circle(0,17,7,wash,ink)}
      {path('M-15 -26H15 M-15 26H15',1)}

    </g><g transform="translate(341 89)">
      {rect(-15,-29,30,58,paper,ink,2)}
      {path('M-12 -16H12 M-12 16H12',1,gray)}
      {circle(0,-17,7,wash,ink)}{circle(0,17,7,wash,ink)}
      {path('M-15 -26H15 M-15 26H15',1)}

    </g>
    {rect(33,81,354,16,wash,ink)}
    {axis(17,89,401,89)}
    {path('M56 60V74H64M94 74H102V60M56 118V104H64 M94 104H102V118',2.4)}
    {label(207,32,'Housing  +15 K')}
    {label(208,95,'Shaft  +40 K')}
    {span(79,341,192,152,'500 mm')}
    {label(79,156,'Locating')}{label(341,156,'Floating')}
  </>),
  'example-3': drawing("Axial force applied above the shaft",
    "The locating bearing A is at x = 0 and the floating bearing B at 0.30 m. At (0.12, 0.050) m the downward gear load is 3.00 kN. The two opposite axial arrows show alternative values of +1.20 and −1.20 kN.", 262, <>
    <g transform="translate(54 134)">
      {rect(-15,-29,30,58,paper,ink,2)}
      {path('M-12 -16H12 M-12 16H12',1,gray)}
      {circle(0,-17,7,wash,ink)}{circle(0,17,7,wash,ink)}
      {path('M-15 -26H15 M-15 26H15',1)}
      {label(0,51,'A')}
    </g><g transform="translate(354 134)">
      {rect(-15,-29,30,58,paper,ink,2)}
      {path('M-12 -16H12 M-12 16H12',1,gray)}
      {circle(0,-17,7,wash,ink)}{circle(0,17,7,wash,ink)}
      {path('M-15 -26H15 M-15 26H15',1)}
      {label(0,51,'B')}
    </g>
    {rect(24,126,360,16,wash,ink)}
    {rect(160,84,28,100,paper,ink,3)}
    {axis(18,134,400,134)}
    {arrow(174,84,93,84,red)}{arrow(174,84,255,84,red)}
    {arrow(174,84,174,159,red)}
    {circle(174,84,4,red,red)}
    {label(110,63,'−1.20 kN',red)}{label(241,63,'+1.20 kN',red)}
    {label(185,32,'Alternative thrust loads',gray)}
    {label(201,159,'3.00 kN',red,'start')}
    {span(54,354,243,195,'0.30 m')}
    {label(199,208,'(0.12, 0.050) m',gray)}
  </>),
  'assignment': drawing("Two transverse load stations",
    "A locates the shaft at zero. B floats at 360 mm. The gear at 120 mm carries a centered +900 N thrust and transverse components (−1800, +900) N. The overhung pulley at 450 mm has (+400, −600) N. Component order is y then z.", 220, <>
    {support(40,105)}{support(310,105,true)}
    {rect(21,98,375,14,wash,ink)}
    {rect(116,73,28,64,paper,ink)}
    {rect(368,65,19,80,wash,ink,3)}
    {path('M368 73H387M368 137H387',1.2)}
    {axis(14,105,405,105)}
    {arrow(130,105,235,105,red)}
    {label(192,92,'+900 N',red)}
    {label(130,51,'(−1800,+900)',red)}{label(331,51,'(+400,−600)',red)}
    {path('M130 58V73 M329 58L368 76',1.2,gray)}
    {label(205,25,'(Fy,Fz) in N',gray)}
    {label(40,160,'A 0')}{label(130,160,'120')}{label(300,160,'B 360')}{label(379,160,'450')}
    {arrow(31,192,343,192,gray,true,1.5)}{label(378,198,'x mm',gray)}
  </>),
} satisfies Figures
