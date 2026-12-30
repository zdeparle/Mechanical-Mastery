import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  3:drawing("Unequal bond dipoles",
    "Both dipole arrows start at the central atom and point outward. The shorter dipole has magnitude 2.0, the longer 3.0. The angle between them is 120 degrees.", 224, <>
    {arrow(187,155,334,155,inside)}{arrow(187,155,138,70.13,inside)}{circle(187,155,7)}
    {path('M230 155A43 43 0 0 0 165.5 117.761',1.2,gray)}
    {label(123,51,'2.0',inside)}{label(341,133,'3.0',inside)}{label(223,95,'120°')}{label(189,194,'Central atom')}
  </>),
  6:drawing("Calorimeter compartments",
    "The vessel and liquid together warm by 2.00 K. A separate source adds 110 J to the surroundings. The reaction has extent 0.0250 mol. The direction of energy transfer across the reaction boundary is unspecified.", 224, <>
    {rect(33,22,237,174,wash,ink,10)}{rect(45,63,213,122,paper,ink,6)}
    {label(150,49,'Vessel 95 J/K')}{label(151,88,'Liquid 120 g')}
    {rect(66,104,171,68,wash,inside,3)}{label(151,131,'Reaction',inside)}{label(151,155,'0.0250 mol',inside)}
    {arrow(387,76,263,76,inside,true)}{label(332,57,'+110 J',inside)}{label(340,127,'Vessel +')}{label(340,150,'liquid')}{label(340,177,'+2.00 K')}
  </>),
  9:drawing("Bound electron transition",
    "The upper level is −1.40 eV and the lower is −4.50 eV. The downward arrow follows the electron between those levels. The zero of energy is marked separately.", 204, <>
    {path('M132 24H353',1.2,gray,'none','4 4')}{path('M132 68.8H353 M132 168H353',1.9)}
    {label(79,30,'0 eV',gray)}{label(74,74,'−1.40 eV')}{label(74,174,'−4.50 eV')}{arrow(239,71,239,166,inside,true)}
  </>),
  12:drawing("Thermal store states",
    "A 1.50 kg mixture at the melting temperature becomes fully solid 12 K below melting. A total of 96 kJ leaves during that change. No initial phase fractions are indicated.", 165, <>
    {rect(16,59,132,66,wash,ink,4)}{rect(269,59,135,66,wash,ink,4)}
    {label(82,84,'Mixed phase')}{label(82,110,'At melting')}{label(337,84,'Solid')}{label(337,110,'12 K below')}
    {arrow(148,92,268,92,gray,true)}{label(208,68,'96 kJ out',inside)}{label(210,27,'Store · 1.50 kg')}
  </>),
} satisfies Record<number,Drawing>
