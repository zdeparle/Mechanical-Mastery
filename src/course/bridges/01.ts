import type {Bridge} from './author'
import {decide} from '../teaching'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'

export default [
  {
    id:'01-01',
    title:'How fast can the fabric feed without leaving long stitches?',
    scene:'A sewing head makes 1,440 strokes per minute. Each stroke leaves one stitch in a straight seam. The fabric advances equally between strokes, averaging 66 mm/s. The shop drawing allows at most 2.60 mm between needle holes. Can the line keep this feed?',
    estimate:'At roughly 20 strokes each second, 66 mm of fabric should advance about 3 mm per stroke.',
    steps:[
      'Put both rates on the same clock. Divide 1,440 strokes/min by 60 s/min to get 24 strokes/s.',
      'Divide 66 mm/s by 24 strokes/s. Each stroke advances the seam 2.75 mm, leaving the holes too far apart.',
      'With equal advances, the fastest acceptable feed is 24 strokes/s × 2.60 mm/stroke = 62.4 mm/s.',
    ],
    check:'One minute at that setting puts 3,744 mm of fabric through the head. Dividing by 1,440 recovers the spacing on the drawing.',
    pivot:decide(
      'Two needles now pierce the fabric side by side on every stroke. At 66 mm/s, what spacing does each row get?',
      '2.75 mm along each row.',
      '1.375 mm along each row.',
      'Each row still gets 24 holes per second. Halving the pitch would require a second hole halfway between successive holes in the same row.',
      'Follow just the left needle for one second. How many times does it enter the fabric?',
    ),
    source:{label:'OpenStax University Physics I §1.3, unit conversion',url:physics+'1-3-unit-conversion'},
  },
  {
    id:'01-02',
    title:'Will the cutter cross the diagonal fence?',
    scene:'A point cutter starts 3.6 mm from a straight fence. The shortest line toward the fence points four parts east and three north. The cutter moves in a straight line 9 mm east and 8 mm south. Does it clear the fence?',
    estimate:'Eastward travel closes the gap. Southward travel opens it. The full diagonal travel overstates the approach.',
    steps:[
      'Only motion along the normal changes clearance. Divide its direction (4, 3) by its length 5. Each millimeter east closes 4/5 mm of gap. Each millimeter south opens 3/5 mm.',
      'The approach is 9 × 4/5 − 8 × 3/5 = 2.4 mm. The final clearance is 3.6 − 2.4 = 1.2 mm.',
    ],
    check:'The clearance changes linearly along this straight cut. Its smallest value occurs at the finish, so the tool stays clear throughout.',
    pivot:decide(
      'The controller now commands the eastward move first and the southward move second. Is the whole path clear?',
      'No. The first leg reaches the fence.',
      'Yes. The endpoint still has 1.2 mm clearance.',
      'The east leg alone closes 7.2 mm. The tip reaches the fence after 3.6 ÷ (4/5) = 4.5 mm of eastward travel. Moving south first would open the gap before the approach.',
      'Pause at the corner between commands. Which component has acted so far?',
    ),
    source:{label:'OpenStax University Physics I §2.4, scalar projection',url:physics+'2-4-products-of-vectors'},
  },
  {
    id:'01-03',
    title:'Can three position readings prove a speed violation?',
    scene:'A gripper must stay at or below 800 mm/s. Its position along a straight guide reads −12 mm at startup, +39 mm at 60 ms and +16 mm at 160 ms. Treat the samples as exact. Did the gripper exceed the limit?',
    estimate:'The endpoint is only 28 mm ahead of the start. That small change hides a return stroke.',
    steps:[
      'Using just the endpoints gives a mean velocity of 28 mm ÷ 0.160 s = +175 mm/s.',
      'Inspect the first interval. At the limit, the gripper could cover at most 800 mm/s × 0.060 s = 48 mm.',
      'Its position changed by 39 − (−12) = 51 mm. The mean velocity was +850 mm/s. The peak speed must be at least that high.',
    ],
    check:'Even a hidden reversal in those first 60 ms would only add to the distance required.',
    pivot:decide(
      'After retuning, the middle reading is +30 mm. The other samples stay fixed. Can these three readings certify the speed limit?',
      'No. A short fast burst could fit between samples.',
      'Yes. Both interval averages are within the limit.',
      'The two mean velocities are +700 and −140 mm/s. They would describe every moving instant if velocity were constant on each interval. A pause followed by a sprint can produce the same readings.',
      'Could the gripper cover the first 42 mm in less than the full 60 ms?',
    ),
    source:{label:'OpenStax University Physics I §3.2, instantaneous velocity and speed',url:physics+'3-2-instantaneous-velocity-and-speed'},
  },
  {
    id:'01-04',
    title:'When does a bead reach a descending sensor?',
    scene:'A test sled descends with a bead and a sensor mounted 0.54 m below it. The bead releases without a push. The sled keeps accelerating downward at 3.06 m/s². With negligible drag and gravity of 9.81 m/s², will the bead arrive within 0.36 s?',
    estimate:'Dropping a bead from rest above a fixed sensor takes about a third of a second here. Downward sensor acceleration should lengthen the wait.',
    steps:[
      'Take down as positive. The initial velocity contributes the same distance to each object. It cancels when we subtract their motions.',
      'The bead gains on the sensor at a relative acceleration of 9.81 − 3.06 = 6.75 m/s².',
      'Closing the gap takes √(2 × 0.54 m ÷ 6.75 m/s²) = 0.40 s. The 0.36 s window ends too early.',
    ],
    check:'At 0.36 s the bead has closed only ½ × 6.75 × 0.36² ≈ 0.437 m. The remaining gap is about 0.103 m.',
    pivot:decide(
      'The sled now descends at constant speed throughout the drop. Does the same recording catch the arrival?',
      'Yes. Contact occurs after about 0.332 s.',
      'No. The sensor still moves downward.',
      'The common downward velocity cancels again. This time the sensor has zero acceleration, so the bead closes the gap under the full 9.81 m/s². If both fell freely together, the gap would stay fixed.',
      'Subtract the two accelerations. What has changed about the sensor’s velocity?',
    ),
    source:{label:'OpenStax University Physics I §3.4, motion with constant acceleration',url:physics+'3-4-motion-with-constant-acceleration'},
    connection:'01-03',
  },
] satisfies Bridge[]
