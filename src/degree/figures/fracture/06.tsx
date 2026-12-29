import {drawing,axis,circle,coil,label,path,rect,span,gray,ink,inside,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Turning points in one closed block",
    "A repeating stress block starts at −100 MPa, turns at +100, +20 and +60 MPa and returns to −100 MPa. Positions are ordered by turning point. No cycle pairs have been marked.",244,<>
    {path('M35 119H393',1.2,gray)}
    {path('M54 198L132 40L210 103.2L288 71.6L366 198',2.1,inside)}
    {[-100,100,20,60,-100].map((v,i)=><g key={i}>
     {circle(54+78*i,119-.79*v,4,inside,inside)}
     {label(54+78*i,119-.79*v+(i===2?37:i%2?-12:23),v>0?'+'+v:'−100')}
    </g>)}
    {label(29,103,'0',gray)}
    {label(226,184,'Stress, MPa',gray)}
  </>),
  'example-3':drawing("Gauge and fixture in series",
    "A 12 mm coupon gauge lies in the load path with a compliant fixture. The crosshead travel of 0.108 mm spans both. The axial force range is 6.00 kN. Lengths outside the gauge are schematic.",219,<>
    {rect(37,51,13,98)}{rect(370,51,13,98)}
    {coil(50,100,161,6)}
    {path('M161 78H192Q213 78 213 92H321Q321 78 342 78H370V122H342Q321 122 321 108H213Q213 122 192 122H161Z',1.7,ink,wash)}
    {axis(22,100,396,100)}
    {span(213,321,57,86,'12 mm')}
    {label(109,62,'Fixture',gray)}
    {label(119,139,'0.004 mm/kN',inside,'middle',15)}
    {path('M50 154V164H370V154',1,gray)}
    {label(210,186,'Travel range 0.108 mm')}
    {label(210,208,'Force range 6.00 kN · NTS',red,'middle',15)}
  </>),
} satisfies Figures
