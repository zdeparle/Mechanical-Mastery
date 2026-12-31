import { trialCuts } from '../art/film-tolerance'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const simple={model:0,alpha:80,cad:39.95,tolerance:.08,hot:60}
const separate={...simple,model:1}
const trial={...separate,cad:39.92,tolerance:.06,hot:55}
const extrapolate={...trial,hot:70}
const wider={...trial,cad:39.98}
const episode:Episode={
  illustrations:trialCuts,
  id:'12-04',title:'A model that gets the direction wrong',poster:[0,.6],
  checks:[
    {set:simple,expect:{error:.0912392,min:.14975,max:.35007177},tolerance:1e-7},
    {set:separate,expect:{error:.001224,min:.05429517,max:.34975},tolerance:1e-7},
    {set:{...separate,alpha:77},expect:{error:.0054008},tolerance:1e-7},
    {set:trial,expect:{min:.116221838,max:.3596,wall:1.7302},tolerance:1e-7},
    {set:extrapolate,expect:{min:.08048834,max:.3596}},
    {set:wider,expect:{min:.0563484095,max:.2999}},
  ],
  scenes:[
    {
      title:'The gap goes the other way',
      description:'Four simulated observations on a reference fixture show gap changes of −0.023, −0.046, −0.069 and −0.091 mm at 30, 40, 50 and 60 °C. One model predicts a slight increase.',
      shots:[machine(0,simple),diagram(3,simple,1,1)],
      lines:[
        'The simulation predicts more room as our slide warms up.',
        'A second set of simulated results says the gap closes.',
        'Both start with exactly the same dimensions at room temperature.',
        'Which assumption would you investigate before changing the drawing?',
      ],decision:ask('predict','If the slot and tongue expand by equal fractions, which way should their small starting gap change?',simple,'diagram'),
    },
    {
      title:'Check a case with a known answer',
      description:'The fixture starts with a 40.00 mm slot and a 39.74 mm tongue at 20 °C. If both expand at 23 µm/(m·K), the 0.26 mm gap grows by only 0.000239 mm over 40 K.',
      shots:[detail(0,'equal',simple),trace(4,0,simple)],
      lines:[
        'At the starting temperature, the predicted change must be zero.',
        'Next give both materials the same expansion coefficient.',
        'Every length scales by the same fraction, including the gap.',
        say('It starts at 0.26 mm and grows by less than a micrometer.', 'It starts at zero point two six millimeters and grows by less than a micrometer.'),
        'The program passes that check. The simulated observations still disagree.',
      ],
    },
    {
      title:'Compare a residual with its bound',
      description:'Residual is predicted change minus observed change. The simulated change at 60 °C is −0.091 mm. The stated error bound is ±0.005 mm at each of four temperatures.',
      shots:[diagram(0,simple,1,1),detail(1,'difference',simple)],
      lines:[
        'Subtract each simulated observation from the corresponding prediction.',
        'That difference is the residual.',
        say('At 60 degrees Celsius the observed gap shrank by 91 micrometers.', 'At sixty degrees Celsius the observed gap shrank by ninety one micrometers.'),
        say('Our prediction was +0.239 micrometers.', 'Our prediction was plus zero point two three nine micrometers.'),
        'Could a five micrometer error explain the discrepancy?',
      ],decision:ask('calculate','Use predicted change minus simulated change at 60 °C. Check the sign and compare with the ±0.005 mm bound.',simple,'diagram'),
    },
    {
      title:'Different materials, different rates',
      description:'At 60 °C the common-rate model gives a residual of +0.091239 mm. Using separate rates of 23 and 80 µm/(m·K) for frame and tongue yields a largest absolute residual of 0.001224 mm over the four simulated points.',
      shots:[detail(0,'residuals',simple),machine(2,separate),detail(3,'residuals',separate)],
      lines:[
        'The positive residual is more than eighteen times the allowed error.',
        'The common expansion rate fails this comparison.',
        'Let the printed material expand faster than the frame.',
        'Now even the largest residual is below two micrometers in magnitude.',
        'That shows consistency with these four simulated points.',
        'We still owe the design a test with real parts.',
        say('We used 80 parts per million per kelvin for the print and 23 for its frame.', 'We used eighty parts per million per kelvin for the print and twenty three for its frame.'),
      ],
    },
    {
      title:'A separate production drawing',
      description:'The new part uses 39.92 mm design width, 0.50% shrinkage and a ±0.06 mm print bound. The printed expansion rate can vary by ±3 µm/(m·K). From 20 to 55 °C the limiting gaps are 0.116 and 0.360 mm.',
      shots:[machine(0,trial),detail(2,'production',trial),pair(4,'min','Original width',trial,'Wider body',wider,'diagram')],
      lines:[
        'Move from the reference fixture to a different production drawing.',
        'Allow for shrinkage, variation in printed width and uncertainty in expansion rate.',
        'Combine the largest tongue with the fastest growth and the smallest slot.',
        say('At 55 degrees Celsius we keep about 0.116 mm of clearance.', 'At fifty five degrees Celsius we keep about zero point one one six millimeters of clearance.'),
        'A slightly wider body would consume much of that margin.',
      ],
    },
    {
      title:'Beyond the comparison data',
      description:'Extending the same model to 70 °C gives a minimum gap near 0.0805 mm. The highest comparison temperature was 60 °C. This is extrapolation, and the gap estimate falls below the 0.10 mm criterion.',
      shots:[pair(0,'min','Within range',trial,'Beyond range',extrapolate),detail(2,'production',extrapolate),diagram(5,extrapolate,1,1)],
      lines:[
        say('Now ask for operation at 70 degrees Celsius.', 'Now ask for operation at seventy degrees Celsius.'),
        'The predicted minimum falls below our requirement.',
        'We’ve also gone beyond every comparison temperature.',
        'Set aside fresh parts and record the prediction before testing them.',
        'Which result would make you abandon this model?',
        'A repeatable result outside the combined bounds would demand investigation.',
        'Check the measuring setup and the material assumptions before tuning again.',
      ],
    },
  ],
}
export default episode
