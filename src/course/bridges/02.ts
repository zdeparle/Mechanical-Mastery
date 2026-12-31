import type {Bridge} from './author'
import {decide} from '../teaching'

const calculus='https://openstax.org/books/calculus-volume-1/pages/'

export default [
  {
    id:'02-01',
    title:'Which threading insert lasts for the whole batch?',
    scene:'Insert A loses 8.4 µm of tip height while threading 168 parts in 12 min. Insert B loses 11.4 µm threading 285 identical parts in 9.5 min. Each repeats its steady production and wear rates. Which fresh insert can thread 200 parts within a 9 µm wear allowance?',
    estimate:'The allowance is 9 µm / 200 = 0.045 µm per part. A larger batch can hide a lower wear rate per part.',
    steps:[
      'Measure wear against part count. For A, 8.4 µm ÷ 168 = 0.050 µm per part. For B, 11.4 µm ÷ 285 = 0.040 µm per part.',
      'Over 200 parts, A loses 10 µm and B loses 8 µm. Choose B for this batch.',
    ],
    check:'The clock reverses the ranking. A loses 0.70 µm/min and B loses 1.20 µm/min, but B cuts 30 parts per minute against A’s 14.',
    pivot:decide(
      'A trial now requires eight uninterrupted minutes of cutting at the same rates, with the same 9 µm allowance. Which insert lasts?',
      'A lasts the full eight minutes.',
      'B lasts because it loses less material per part.',
      'A loses 5.6 µm in eight minutes. B loses 9.6 µm. The production target changed from a count to a time, so the relevant slope changed too.',
      'What would you put on the horizontal axis to read wear after eight minutes?',
    ),
    source:{label:'OpenStax Calculus I §3.4, rates of change',url:calculus+'3-4-derivatives-as-rates-of-change'},
    connection:'01-01',
  },
  {
    id:'02-02',
    title:'Did the press exceed the speed limit at the trigger?',
    scene:'A press follows x = 6 + 17t³, with position x in millimeters and time t in seconds. At the 1 s trigger the allowed speed is 51.5 mm/s. Two exact readings, 0.25 s before and after, suggest 52.06 mm/s. Should the controller flag this instant?',
    estimate:'The rising curve gets steeper. The later reading may raise the average above the speed at the trigger.',
    steps:[
      'Call the interval between the trigger and each reading h. The centered slope is [x(1 + h) − x(1 − h)] ÷ (2h). The starting offset cancels.',
      'Expand the cubes. Their difference is 6h + 2h³. Dividing gives a slope of 17(3 + h²) mm/s when h is entered in seconds.',
      'As h approaches zero, the speed approaches 51 mm/s. At the trigger the press stays under the limit.',
    ],
    check:'Putting h = 0.25 back in gives 52.0625 mm/s. This interval average cannot settle a limit at one instant.',
    pivot:decide(
      'Keep the trigger fixed and halve both sampling intervals. What happens to the excess above the true speed for this command?',
      'It falls to one quarter.',
      'It falls to one half.',
      'The excess is 17h² in mm/s. The closer readings give about 51.27 mm/s. A slope measured from the trigger to a later reading would have an error term proportional to h. Symmetric sampling cancels that term.',
      'Cross out the constant 51 in the slope formula. What power of the spacing remains?',
    ),
    source:{label:'OpenStax Calculus I §3.1, defining the derivative',url:calculus+'3-1-defining-the-derivative'},
    connection:'02-01',
  },
  {
    id:'02-03',
    title:'Does the curved vent have enough open area?',
    scene:'A drawing requires at least 260 mm² of open area. A vent runs 24 mm along a panel. At distance x from its narrow end the width is w = 6 + x²/48, with both lengths in millimeters. Does this cut meet the drawing?',
    estimate:'The end widths are 6 and 18 mm. A straight taper would average 12 mm wide and open 288 mm². The curved sides leave more metal.',
    steps:[
      'Each thin strip contributes its width times its length. Add the strips by integrating width along the vent.',
      'Find a function whose slope is 6 + x²/48. One choice is 6x + x³/144, since the derivative of x³ is 3x².',
      'Subtract its value at zero from its value at 24. The opening is 144 + 96 = 240 mm², short by 20 mm².',
    ],
    check:'The average width is 10 mm. The midpoint width is only 9 mm. Using that strip alone would underestimate the opening.',
    pivot:decide(
      'A machinist replaces the curve with two straight tapers through those same end and midpoint widths. Does the opening pass now?',
      'It still falls short at 252 mm².',
      'It passes at 288 mm².',
      'Each half is a trapezoid. The areas are 12 × (6 + 9)/2 = 90 mm² and 12 × (9 + 18)/2 = 162 mm². A single straight taper between the ends would give 288 mm² and miss the 9 mm midpoint.',
      'At the joint between tapers, which width ends the first trapezoid and starts the second?',
    ),
    source:{label:'OpenStax Calculus I §5.3, the fundamental theorem of calculus',url:calculus+'5-3-the-fundamental-theorem-of-calculus'},
    connection:'02-02',
  },
  {
    id:'02-04',
    title:'Which stop setting protects the tighter gap?',
    scene:'A linked stop opens one clearance by 1 mm for every millimeter of adjustment and closes another by 3 mm. The gaps start at 2.0 and 19.2 mm. The screw locks every 0.5 mm from 0 to 6 mm. Maximize the smaller clearance.',
    estimate:'Moving the stop initially helps. Once the closing gap becomes smaller, every extra turn hurts.',
    steps:[
      'With adjustment x in millimeters, the clearances are 2 + x and 19.2 − 3x. They meet at 4x = 17.2, or x = 4.3 mm.',
      'Try the locks on either side. At 4.0 mm the gaps are 6.0 and 7.2 mm. At 4.5 mm they are 6.5 and 5.7 mm.',
      'Lock at 4.0 mm. It leaves at least 6.0 mm, beating the nearer setting.',
    ],
    check:'Moving 0.3 mm below the crossing costs 0.3 mm of clearance. Moving 0.2 mm above it costs 0.6 mm. The two slopes matter.',
    pivot:decide(
      'A replacement screw adjusts continuously but may drift by ±0.2 mm. Which nominal setting gives more guaranteed clearance?',
      '4.2 mm',
      '4.3 mm',
      'At 4.2 mm, drift can reduce the opening gap to 6.0 mm or the closing gap to 6.0 mm. At 4.3 mm the closing gap can fall to 5.7 mm. Exact adjustment without drift would favor 4.3 mm.',
      'Check the opening gap at the smallest possible setting and the closing gap at the largest.',
    ),
    source:{label:'OpenStax Calculus I §4.7, optimization on a bounded interval',url:calculus+'4-7-applied-optimization-problems'},
    connection:'02-01',
  },
] satisfies Bridge[]
