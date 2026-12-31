import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-2': drawing("Two convex profiles in normal contact",
    "Cross section through the line contact. The two profiles are tangent, with radii 20 and 30 mm. The 1500 N load is normal to the contact and distributed over a 25 mm length into the page. Deformation is omitted.", 236, <>
    {circle(145,107,54,wash)}{circle(280,107,81,paper)}
    {axis(37,107,394,107)}
    {arrow(25,107,90,107,red)}{arrow(405,107,362,107,red)}
    {circle(145,107,2.6,ink,ink)}{circle(280,107,2.6,ink,ink)}
    {arrow(145,107,118,60.23,ink,true,1.35)}
    {arrow(280,107,337.28,49.72,ink,true,1.35)}
    {circle(199,107,4,red,red)}
    {label(106,39,'R 20 mm')}{label(360,37,'R 30 mm')}
    {label(56,89,'1500 N',red)}
    {label(210,218,'25 mm into page')}
  </>),
  'example-3': drawing("A clearance in the second contact",
    "A vertical guide keeps the plate parallel to its base. The plate approaches both unilateral springs by the same distance d. A touches initially and has stiffness 100 N/μm. B has 6 μm clearance and stiffness 200 N/μm. The total normal force to be applied is 1800 N. The gap is enlarged.", 237, <>
    {hatch(13,187,325,13)}{rect(22,17,14,170,paper,ink)}
    {rect(43,56,295,19,wash,ink)}
    {rect(14,39,30,53,wash,ink,2)}{path('M22 39V92 M36 39V92',1,gray)}
    {path('M45 47L62 30H75',1,gray)}{label(81,35,'Guide',ink,'start')}
    {arrow(63,84,63,111,motion)}{label(80,104,'d',motion)}
    {arrow(193,13,193,56,red)}{label(210,32,'Apply 1800 N',red,'start')}
    <g transform="translate(116 75) rotate(90)">{coil(0,0,112,5,12)}</g>
    <g transform="translate(270 103) rotate(90)">{coil(0,0,84,5,12)}</g>
    {path('M104 75H128 M258 103H282',2.4)}
    {label(76,128,'A')}{label(232,141,'B')}
    {path('M283 75H340M283 103H340M335 75V103',1,gray)}
    {path('M335 75l-3 9h6ZM335 103l-3 -9h6Z',1,gray,gray)}
    {label(344,94,'6 μm',ink,'start',15)}
    {label(116,223,'100 N/μm')}{label(270,223,'200 N/μm')}
    {label(382,176,'NTS',gray)}
  </>),
} satisfies Figures
