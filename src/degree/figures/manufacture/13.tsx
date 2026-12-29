import {drawing, ink, wash, red, gray, green, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("First visits and retests on a shared bench",
    "Each new unit visits once. Direct pass, retest and direct scrap account for 85, 10 and 5 percent. A unit sent back uses one further visit, with an 80 percent pass rate. Both visits consume the same bench capacity of 120 visits per hour.", 241, <>
    {label(210,26,'120 visits per hour',gray)}
    {rect(20,88,93,56,wash,ink,4)}
    {rect(193,88,90,56,wash,ink,4)}
    {label(66,121,'First')}
    {label(238,121,'Retest')}
    {arrow(113,116,193,116,ink,true,1.7)}
    {label(152,102,'10%')}
    {arrow(66,88,66,52,green,true)}
    {arrow(238,88,238,52,green,true)}
    {path('M66 52H330',1.5,green)}
    {label(340,57,'Pass',green,'start')}
    {label(103,76,'85%',green)}{label(273,76,'80%',green)}
    {arrow(66,144,66,188,red,true)}
    {arrow(238,144,238,188,red,true)}
    {path('M66 188H330',1.5,red)}
    {label(340,193,'Scrap',red,'start')}
    {label(102,174,'5%',red)}
    {label(211,226,'One bench for both visits',gray)}
  </>),
} satisfies Figures
