import {drawing,label,path,rect,circle,span,arrow,hatch,coil,paper,ink,gray,red,inside,type Figures} from '../Ink'

function element(){
  return <g>
    {hatch(36,48,15,94)}
    {coil(51,95,188,7,15)}
    {path('M188 95H214M290 72H214V118H290M257 76V114M257 95H338',2)}
    {label(121,61,'2.0 GPa')}
    {label(252,46,'Dashpot')}
    {label(252,147,'2.4 × 10¹¹ Pa·s')}
  </g>
}

export default {
  'problem-2':drawing('A Maxwell element at fixed strain',
    'A spring of modulus 500 MPa lies in series with a dashpot of viscosity 7.50 × 10¹⁰ Pa·s. The supports hold the total length fixed after loading. The common force is free to change.',184,<>
    {hatch(27,55,13,88)}{hatch(380,55,13,88)}
    {coil(40,94,205,7,14)}
    {path('M205 94H235M314 74H235V114H314M280 79V109M280 94H380',2)}
    {span(40,380,36,56,'Held length')}
    {label(120,137,'500 MPa')}
    {label(292,137,'7.50 × 10¹⁰ Pa·s')}
    {label(120,164,'Spring',gray)}{label(292,164,'Dashpot',gray)}
  </>),
  'example-2':drawing('Hold the total extension',
    'A spring and dashpot are in series. After the strain step both ends are held at fixed positions. The initial stress of 12 MPa is a reading at the start of the hold.',234,<>
    {element()}{hatch(338,48,15,94)}
    {span(51,338,209,154,'Fixed after the step')}
    {label(194,22,'Initial stress 12 MPa',inside)}
  </>),
  'example-3':drawing('Hold the applied stress',
    'The same series spring and dashpot now have a fixed left end. The end on the right is free to move under a held tensile stress of 12 MPa. The strain before loading was zero.',215,<>
    {element()}
    {circle(338,95,4,ink)}
    {arrow(338,95,401,95,red)}
    {label(364,71,'12 MPa',red)}
    {label(206,193,'Stress held after the step',red)}
  </>),
  assignment:drawing('Clamp record and reserved point',
    'With the insert strain fixed, the force record gives 160 N at time zero and 96 N at 120 s. A separate square at 240 s and 70 N is kept for verification. No fitted curve is shown.',270,<>
    {path('M69 36V213H378',1.6)}
    {path('M69 117H208V213M69 143H347V213',1,gray,'none','5 4')}
    {circle(69,53,4,inside,inside)}
    {circle(208,117,4,inside,inside)}
    {rect(342,138,10,10,paper,red)}
    {label(50,58,'160',ink,'end')}{label(50,122,'96',ink,'end')}{label(50,148,'70',ink,'end')}
    {label(69,235,'0')}{label(208,235,'120')}{label(347,235,'240')}
    {label(70,22,'N')}{label(208,258,'Time (s)')}
    {label(302,66,'Holdout',red)}
    {path('M302 78L334 121',1,red)}
  </>)
} satisfies Figures
