import {drawing,arrow,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Extraction between turbine stages",
    "The first turbine stage receives 10 kg/s and has a 300 kJ/kg enthalpy drop. Steam can leave between stages. The second stage has a 500 kJ/kg drop. Total shaft output is 6.5 MW.",227,<>
    {path('M96 77L170 52V138L96 113Z M254 77L328 52V138L254 113Z',1.7,ink,wash)}
    {arrow(15,95,95,95,ink,false,1.55)}
    {arrow(171,95,253,95,ink,false,1.55)}
    {arrow(329,95,402,95,ink,false,1.55)}
    {circle(211,95,3.5,ink)}{arrow(211,98,211,166,ink,false,1.55)}
    {label(53,80,'10 kg/s')}{label(133,33,'300 kJ/kg')}{label(291,33,'500 kJ/kg')}
    {label(211,192,'Extraction')}{label(210,218,'Total shaft output 6.5 MW',gray)}
  </>)
} satisfies PairDrawings
