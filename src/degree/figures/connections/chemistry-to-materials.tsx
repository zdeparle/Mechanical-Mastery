import {drawing,label,path,rect,circle,ink,wash,paper,red,gray,type PairDrawings} from '../Ink'

export default {
  b:drawing('Two faces of the sensor window','The 625 K membrane has a chamber face at 18 mol/m³ and a sensor face at 8 mol/m³. The side view spans the 0.80 mm thickness. Face area is 2.40 cm².',211,<>
    {rect(162,42,96,115,wash)}
    {[162,258].map(x=><g key={x}>
      {path('M'+x+' 42V157',2.5,red)}
      {circle(x,103,3.5,paper,red)}
    </g>)}
    {label(210,25,'625 K')}
    {path('M16 42H154 M266 42H404 M16 157H154 M266 157H404',1,gray)}
    {label(80,80,'chamber')}
    {label(340,80,'sensor')}
    {label(80,109,'18 mol/m³',red)}
    {label(340,109,'8 mol/m³',red)}
    {path('M129 103H158 M262 103H291',1,red)}
    {label(210,78,'face',ink)}
    {label(210,107,'area',ink)}
    {label(210,135,'2.40 cm²',ink)}
    {path('M162 163V201 M258 163V201 M162 195H258 M170 192l-8 3 8 3Z M250 192l8 3 -8 3Z',1,gray)}
    {label(210,186,'0.80 mm')}
  </>)
} satisfies PairDrawings
