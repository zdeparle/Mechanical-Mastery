import { ask, detail, diagram, machine, pair, say, type Episode } from '../storyboard'

import { widerTop, splitSection, equalAreas, parallelAxes, minimumI, doubleStem, weightedStem, sameStrip } from '../art/teeDatum'

const tee={flange:40,thickness:5,depth:50,web:4}
const thick={...tee,web:8}
const thin={...tee,flange:20}
const rectangle={...tee,flange:10,web:10}
const episode:Episode={
  id:'06-02',title:'The balance line',poster:[0,.53],
  illustrations:{widerTop,splitSection,equalAreas,parallelAxes,minimumI,doubleStem,weightedStem,sameStrip},
  checks:[
    {set:tee,expect:{y:38.75,I:117708.33333,Af:200,Aw:200,If:38229.16667,Iw:79479.16667}},
    {set:thin,expect:{y:34.16666667,I:92291.66667,Af:100,Aw:200}},
    {set:thick,expect:{y:34.16666667,I:184583.3333,Af:200,Aw:400}},
    {set:rectangle,expect:{y:27.5,I:138645.833333}},
  ],
  scenes:[
    {
      title:'A line through a rectangle',
      description:'The top flange and stem initially line up to form a 10 × 55 mm solid rectangle. A horizontal line sweeps up from the foot. The section balances halfway up.',
      shots:[machine(0,rectangle,0,.5),detail(2,'widerTop',rectangle),diagram(4,rectangle,.5,.5,'Original rectangle    /    Predict the effect of a wider flange')],
      lines:[
        'Imagine balancing a thin slice of this beam on a straight edge.',
        'The metal has the same density everywhere.',
        'For a plain rectangle the balance line runs halfway up.',
        'Now widen just the strip across the top to make a capital T.',
        'Before you calculate, which way will the balance line move?',
      ],decision:ask('predict','If you widen the top flange and leave the stem alone, where does the centroid move?',rectangle,'diagram'),
    },
    {
      title:'Two rectangles, one datum',
      description:'A 40 × 5 mm flange rests above a 4 × 50 mm stem. Taking heights from the bottom of the stem puts the two part centers at 52.5 and 25 mm.',
      shots:[detail(0,'splitSection',tee),diagram(5,tee,25/55,52.5/55,'The stem ends where the flange begins.')],
      lines:[
        'The line moves up. For this example, narrow the stem as well.',
        say('The stem is 4 mm wide and 50 mm tall.', 'The stem is four millimeters wide and fifty millimeters tall.'),
        say('Above it sits a flange 40 mm wide and 5 mm thick.', 'Above it sits a flange forty millimeters wide and five millimeters thick.'),
        'Measure both centers from the bottom of the stem.',
        say('The stem center is at 25 mm. The flange center is at 52.5 mm.', 'The stem center is at twenty five millimeters. The flange center is at fifty two point five millimeters.'),
        'End the stem at the underside of the flange to avoid counting any area twice.',
      ],
    },
    {
      title:'Weight by area',
      description:'Each rectangle contains 200 mm². Their equal areas put the section centroid halfway between their own centers, at 38.75 mm above the foot. The full height is 55 mm.',
      shots:[detail(0,'equalAreas',tee),machine(4,tee,38.75/55,38.75/55)],
      lines:[
        say('Each part has 200 mm² of area.', 'Each part has two hundred square millimeters of area.'),
        'Equal areas balance at equal distances from the line.',
        'Here we can average the two center heights.',
        say('That puts the centroid at 38.75 mm.', 'That puts the centroid at thirty eight point seven five millimeters.'),
        'For a uniform elastic beam in pure bending, this is also the neutral axis.',
      ],
    },
    {
      title:'Move each contribution',
      description:'Each local second moment is about its own center. The shift to the common parallel axis adds area times the square of 13.75 mm for each part. The tall stem makes the larger local contribution.',
      shots:[detail(0,'parallelAxes',tee),detail(5,'minimumI',tee)],
      lines:[
        'In the second moment of area, distance from the axis is squared.',
        'Start with the second moment of each rectangle about its own center.',
        'Then add its area times the square of the shift to the shared axis.',
        say('Both centers are 13.75 mm from the line.', 'Both centers are thirteen point seven five millimeters from the line.'),
        'The shift terms match. The tall stem contributes more around its own center.',
        'Slide the reference line. The second moment is smallest at the centroid.',
      ],
    },
    {
      title:'Double the stem area',
      description:'The flange stays fixed while the stem is about to widen from 4 to 8 mm. The two center heights remain unchanged but the areas will no longer match.',
      shots:[machine(0,tee,38.75/55,38.75/55),detail(1,'doubleStem',tee),diagram(3,tee,38.75/55,38.75/55,'Original stem   4 mm    /    Predict the result at 8 mm')],
      lines:[
        'Suppose the stem gets twice as wide.',
        'Its center stays put. Its area doubles.',
        'Count the stem’s center height twice and the flange’s center height once.',
        'Where should the new centroid be?',
      ],decision:ask('calculate','For an 8 mm stem, find the height of the centroid above the foot. Keep the original flange.',tee,'diagram'),
    },
    {
      title:'Same line, different stiffness',
      description:'Widening the stem to 8 mm gives a centroid of 34.17 mm. Halving the original flange width instead gives the same centroid. The wider version places twice as much material at every height.',
      shots:[detail(0,'weightedStem',thick),detail(1,'sameStrip',thick),pair(6,'I','Narrow T',thin,'Wide T',thick)],
      lines:[
        say('Divide the weighted sum by 3. The result is about 34.17 mm.', 'Divide the weighted sum by three. The result is about thirty four point one seven millimeters.'),
        'Now compare a second section with half of both widths.',
        'Every horizontal strip has half the area at the same height.',
        'The balance line stays put.',
        'What happens to bending stiffness if both sections use the same metal?',
        'Each patch has half the area at the same lever arm.',
        'The narrower section has half the second moment and half the bending stiffness.',
      ],
    },
  ],
}
export default episode
