import {drawing,arrow,coil,hatch,label,path,gray,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Maxwell pair during a hold",
    "The spring and dashpot connect in series. The capped ends show the imposed fixed total strain. The view is schematic and does not show later deformation.",182,<>
    {hatch(33,51,13,69)}{hatch(374,51,13,69)}
    {coil(46,85,188,6,15)}{path('M188 85H228 M228 65V105H314 M228 65H314 M272 69V101 M272 85H374',2)}
    {label(118,42,'400 MPa')}{label(276,42,'1200 MPa·s')}
    {path('M46 124V146 M374 124V146 M46 141H374',1,gray)}{label(211,167,'fixed total strain')}
  </>),
  b:drawing("Sustained stress on a series pair",
    "A spring connects end to end with a viscous dashpot. The outward arrows represent the fixed applied tensile stress. Motion is unspecified.",167,<>
    {coil(84,83,191,5,14)}
    {path('M191 83H211 M211 63V103H284 M211 63H284 M245 67V99 M245 83H336',2)}
    {arrow(84,83,21,83)}{arrow(336,83,399,83)}
    {label(137,46,'spring')}{label(247,46,'dashpot')}
    {label(210,143,'constant tensile stress',red)}
  </>)
} satisfies PairDrawings
