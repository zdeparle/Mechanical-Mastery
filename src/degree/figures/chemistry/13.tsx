import {drawing,label,path,rect,circle,span,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two half-cells on one potential convention',
    'A model cell with the anode on the left and the cathode on the right. The external meter spans both electrodes. An ionic bridge links the solutions. The listed potentials are standard reduction potentials at both electrodes.',296,<>
    {[28,254].map(x=><g key={x}>
      {rect(x,129,138,69,wash,'none')}
      {path('M'+x+' 107V198h138V107M'+x+' 129h138',1.65)}
    </g>)}
    {path('M68 89V53H181M239 53H352V89',1.8)}
    {circle(210,53,29,paper)}
    {label(210,59,'V')}
    {rect(58,89,20,86,paper,ink)}
    {rect(342,89,20,86,paper,ink)}
    {path('M119 165V118Q119 96 141 96H279Q301 96 301 118V165',10,ink)}
    {path('M119 165V118Q119 96 141 96H279Q301 96 301 118V165',7,paper)}
    {label(210,124,'Bridge',gray)}
    {label(98,222,'Anode')}{label(324,222,'Cathode')}
    {label(98,248,'−0.76 V',inside)}{label(324,248,'+0.34 V',inside)}
    {label(210,278,'Standard reduction potentials',gray)}
  </>),
  assignment:drawing('Anodic current in two intervals',
    'On linear axes the current starts at 10.0 mA for 1930 s, then steps down to 5.00 mA and stays there for 3860 s. The two time brackets give individual durations. No charge areas have been marked.',242,<>
    {path('M70 32V166H399',1.5)}
    {path('M70 56H175V111H385',2.4,inside)}
    {path('M70 111H175V166M385 111V166',1,gray,'none','5 4')}
    {label(55,61,'10.0',ink,'end')}{label(55,116,'5.00',ink,'end')}
    {label(55,171,'0',ink,'end')}{label(71,21,'mA')}
    {span(70,175,217,172,'1930 s')}{span(175,385,217,172,'3860 s')}
  </>)
} satisfies Figures
