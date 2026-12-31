import { stackCuts } from '../art/film-tolerance'
import { ask, detail, diagram, machine, pair, say, type Episode } from '../storyboard'

const gauge={reading:.12,bias:.01,uncertainty:.02,frame:.04,strip:.02,width:39.74,tolerance:.08}
const better={...gauge,uncertainty:.01}
const wide={...gauge,strip:.03}
const inside={...wide,reading:.2}
const conflict={...gauge,reading:.02}
const episode:Episode={
  illustrations:stackCuts,
  id:'12-02',title:'One reading and a drawing',poster:[0,.54],
  checks:[
    {set:gauge,t:0,expect:{min:.10,max:.42,sample:.10,corrected:.11,lower:.09,upper:.13}},
    {set:better,expect:{lower:.10,upper:.12}},
    {set:wide,expect:{min:.08,max:.44}},
    {set:inside,expect:{min:.08,max:.44,lower:.17,upper:.21}},
    {set:conflict,expect:{lower:-.01,upper:.03,min:.10}},
  ],
  scenes:[
    {
      title:'One reading near the limit',
      description:'A gauge indicates 0.12 mm of total clearance on one slide at 20 °C. The permitted interval is 0.10 to 0.45 mm inclusive. Both the measurement and the dimensions have stated bounds.',
      shots:[machine(0,gauge),machine(3,gauge,.5,.5)],
      lines:[
        say('A simulated gauge says this slide has 0.12 mm of clearance.', 'A simulated gauge says this slide has zero point one two millimeters of clearance.'),
        say('The lower limit is 0.10 mm.', 'The lower limit is zero point one millimeters.'),
        'Would you accept the slide?',
        'Would you accept every slide built to this drawing?',
      ],decision:ask('predict','What information would you need for the measured slide? What else would you need for every allowed assembly?',gauge),
    },
    {
      title:'Follow the stack from left to right',
      description:'The frame datums are 52.00 mm apart. Each guide strip extends inward by 6.00 mm. Subtracting both strips and a 39.74 mm tongue leaves nominal clearance of 0.26 mm.',
      shots:[detail(0,'components',gauge),machine(7,gauge,.5,.5)],
      lines:[
        'Start with the drawing. Follow a line across the assembly.',
        say('The frame sets a span of 52 mm.', 'The frame sets a span of fifty two millimeters.'),
        'Two guide strips each take six millimeters from the opening.',
        'Subtract both strips and the printed tongue from the frame span.',
        say('At nominal dimensions we have 0.26 mm of clearance.', 'At nominal dimensions we have zero point two six millimeters of clearance.'),
        say('The printed tongue is 39.74 mm wide. Its bound is ±0.08 mm.', 'The printed tongue is thirty nine point seven four millimeters wide. Its bound is plus or minus zero point zero eight millimeters.'),
        say('Allow ±0.04 mm on the frame and ±0.02 mm on each strip.', 'Allow plus or minus zero point zero four millimeters on the frame and plus or minus zero point zero two millimeters on each strip.'),
        say('Our allowed range is 0.10 to 0.45 mm, including both endpoints.', 'Our allowed range is zero point one to zero point four five millimeters, including both endpoints.'),
      ],
    },
    {
      title:'Every term can take away room',
      description:'Frame, strip and tongue bounds are ±0.04, ±0.02 each and ±0.08 mm. All unfavorable deviations may occur together. Their sum is 0.16 mm.',
      shots:[machine(0,gauge,.5,0),detail(1,'consumed',gauge)],
      lines:[
        'For the tightest fit, shrink the frame and enlarge everything inside it.',
        'This time each of the two strips has its own tolerance.',
        'Add their two bounds to the frame and tongue bounds.',
        say('Together they could consume 0.16 mm.', 'Together they could consume zero point one six millimeters.'),
        say('The drawing allows gaps from 0.10 to 0.42 mm.', 'The drawing allows gaps from zero point one to zero point four two millimeters.'),
        'Those limits fit inside the requirement.',
      ],
    },
    {
      title:'Which way does the bias go?',
      description:'The simulated gauge reads 0.01 mm high. After that known bias is removed, a residual error of up to 0.02 mm in either direction remains possible.',
      shots:[machine(0,gauge,.5,.5),detail(1,'bias',gauge),diagram(4,gauge,.5,.5)],
      lines:[
        'Now look at the particular slide on the bench.',
        say('Our gauge reads 0.01 mm high.', 'Our gauge reads zero point zero one millimeters high.'),
        'Subtract that known bias from the reading.',
        'Then allow for the remaining error in either direction.',
        'What range of true gaps would explain this reading alone?',
      ],decision:ask('calculate','Correct the 0.12 mm reading for a +0.01 mm bias and apply a ±0.02 mm residual error bound.',gauge,'diagram'),
    },
    {
      title:'What the instrument can establish',
      description:'The corrected estimate is 0.11 mm with a possible range of 0.09 to 0.13 mm. The measurement alone cannot establish compliance. A verified tighter error bound of ±0.01 mm would give 0.10 to 0.12 mm.',
      shots:[detail(0,'interval',gauge),pair(3,'lower','Original gauge',gauge,'Tighter bound',better,'diagram')],
      lines:[
        say('Our corrected estimate is 0.11 mm.', 'Our corrected estimate is zero point one one millimeters.'),
        say('The interval runs from 0.09 to 0.13 mm.', 'The interval runs from zero point zero nine to zero point one three millimeters.'),
        'That range overlaps the drawing limits. The gauge alone leaves the decision open.',
        'A better gauge with half the error bound could resolve this case.',
        'We would need evidence for that smaller bound.',
        say('With the smaller bound, the interval becomes 0.10 to 0.12 mm.', 'With the smaller bound, the interval becomes zero point one to zero point one two millimeters.'),
      ],
    },
    {
      title:'The reverse can happen',
      description:'Use the original ±0.02 mm gauge bound. With strip bounds of ±0.03 mm, a 0.20 mm reading gives 0.17 to 0.21 mm, even though some assemblies can reach 0.08 mm. The final trial restores ±0.02 mm strips and a new 0.02 mm reading. Its interval, −0.01 to 0.03 mm, misses the whole drawing range of 0.10 to 0.42 mm.',
      shots:[diagram(0,wide,0,1),detail(2,'comparison',inside),detail(3,'comparison',conflict)],
      lines:[
        'Relax the bound on each strip by ten micrometers.',
        'The drawing now allows some gaps below the limit.',
        'One slide can still measure comfortably inside the requirement.',
        say('Restore the original strip tolerance and try a reading of 0.02 mm.', 'Restore the original strip tolerance and try a reading of zero point zero two millimeters.'),
        'The intervals no longer overlap. Recheck the gauge, the datums and the actual part sizes.',
      ],
    },
  ],
}
export default episode
