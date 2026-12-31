import type {Bridge} from './author'
import {decide} from '../teaching'

const solids='https://mechanics.ju.se/SolidMechanics/'

export default [
  {
    id:'05-01',
    title:'Can a long gauge hide excessive strain in a short section?',
    scene:'A straight link has two sections joined end to end without slip. The 84 mm link stretches by 0.1008 mm. A gauge spanning the 63 mm first section reads 900 microstrain. The test limits the mean strain in each section to 1,900 microstrain. Does the remaining section pass?',
    estimate:'The whole link averages 0.1008/84 = 0.0012, or 1,200 microstrain. The shorter section must stretch more per millimeter to bring the average up.',
    steps:[
      'One microstrain is one part per million. The first section extends by 63 mm × 900/1,000,000 = 0.0567 mm.',
      'The stretches add because the sections meet without slip. The last 84 − 63 = 21 mm gains 0.1008 − 0.0567 = 0.0441 mm.',
      'Its mean strain is 0.0441/21 = 0.0021, or 2,100 microstrain. It exceeds the limit.',
    ],
    check:'Weight the two strains by their original lengths. Three quarters at 900 and one quarter at 2,100 recover 1,200 microstrain.',
    pivot:decide(
      'Double the length of the first section, keeping both section strains unchanged. What happens to the whole-link reading?',
      'It drops to about 1,071 microstrain.',
      'It stays at 1,200 microstrain.',
      'The first section now supplies six sevenths of the gauge length. The new average is (6 × 900 + 2,100)/7. Doubling both lengths in proportion would have preserved the old average.',
      'How much of the longer gauge now samples the lower strain?',
    ),
    source:{label:'OpenStax University Physics I §12.3, tensile strain and original length',url:'https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus'},
    connection:'01-01',
  },
  {
    id:'05-02',
    title:'Will the second pull leave a longer strip?',
    scene:'A strip reaches 0.42% tensile strain, unloads fully, then reaches 0.35%. Both readings use the original length and zero. Assume linear elasticity with E = 120 GPa, a flat yield plateau at 264 MPa and elastic unloading. Will the second pull add permanent stretch?',
    estimate:'The second pull ends short of the first peak. Part of its indicated strain is already present before reloading.',
    steps:[
      'The first pull reaches yield at 264 MPa ÷ 120,000 MPa = 0.22% strain. Unloading recovers that much and leaves 0.20%.',
      'Reloading to 0.35% adds 0.35 − 0.20 = 0.15 percentage points of strain. The stress is 120,000 MPa × 0.0015 = 180 MPa, below yield.',
    ],
    check:'Yield resumes at 0.20% + 0.22% = 0.42%. Unloading from 0.35% therefore returns to the same 0.20% permanent strain.',
    pivot:decide(
      'An operator resets the display to zero after the first unload. It still divides extra extension by the original length. A second pull reads 0.35%. What remains after release?',
      '0.33% permanent strain in total.',
      '0.20% permanent strain in total.',
      'The reset makes 0.35% an increment. The strip reaches 0.20% + 0.35% = 0.55% total strain and recovers 0.22%. The earlier answer would hold if the display still measured from the original zero.',
      'Before subtracting elastic recovery, express the second peak relative to the original marks.',
    ),
    source:{label:'Jönköping University, Applied Mechanics §9.18, plastic strain and reloading',url:solids+'Plasticity.html'},
    connection:'05-01',
  },
  {
    id:'05-03',
    title:'Why can two rods carry force with no outside pull?',
    scene:'Two parallel, linearly elastic rods attach a rigid plate to a wall. Both start stress free and carry tension or compression. A frictionless guide prevents tilt. Ignore buckling. Heating would lengthen A by 0.153 mm and B by 0.045 mm if free. Axial stiffness is 11 kN/mm for A and 22 kN/mm for B. Where does the unloaded plate settle?',
    estimate:'A wants to grow farther. The stiffer rod B should hold the plate closer to its own free position.',
    steps:[
      'The two ends at the plate advance together by x millimeters. Subtract each free growth from x to find elastic stretch. A negative difference means compression.',
      'Use tension as positive. Force balance gives 11(x − 0.153) + 22(x − 0.045) = 0 in kN. The plate advances 0.081 mm.',
    ],
    check:'A shortens 0.072 mm relative to its free length. It pushes with 0.792 kN. B stretches 0.036 mm beyond its free length and pulls equally hard.',
    pivot:decide(
      'Repeat the heating with B resting against the plate, free to separate. A stays attached. How far does the plate advance at equilibrium?',
      '0.153 mm',
      '0.081 mm',
      'B would have to pull to enforce the earlier position. At the final temperature B can reach only 0.045 mm past its starting point. A alone sets the position by reaching its own free length. The gap at B is 0.108 mm.',
      'Which rod was in tension? Can a rod with a loose end supply that force?',
    ),
    source:{label:'Jönköping University, Applied Mechanics §9.11, compatibility and thermal strain',url:solids+'GoldenQuad.html'},
    connection:'04-02',
  },
  {
    id:'05-04',
    title:'Can both shaft ends agree and still miss the drive timing?',
    scene:'Two cams share a uniform round shaft. A motor between them drives both. The left cam takes 72 N·m at 0.40 m from the motor. The right takes 48 N·m at 0.60 m. Each cam may lag the motor by at most 0.70° at steady speed. Use elastic torsion with GJ = 2,000 N·m².',
    estimate:'The shorter length carries more torque. An instrument comparing the cams could miss a lag common to both.',
    steps:[
      'Cut each side separately and neglect losses. At steady speed each segment carries the torque of its own cam. Measure both lags from the motor.',
      'Left lag is TL/(GJ) = 72 × 0.40/2,000 = 0.0144 rad. Right lag is 48 × 0.60/2,000 = 0.0144 rad.',
      'Each lags by 0.0144 × 180/π ≈ 0.825°. Both exceed the timing limit.',
    ],
    check:'Travel from left to right. The angle rises to the motor and falls by the same amount. The end readings agree.',
    pivot:decide(
      'Move 12 N·m of demand from the right cam to the left. The motor still delivers 120 N·m. Which cam falls behind the other?',
      'The left cam, by 0.006 rad.',
      'The right cam because its segment is longer.',
      'The left lag grows to 84 × 0.40/2,000 = 0.0168 rad. The right falls to 36 × 0.60/2,000 = 0.0108 rad. With equal torques the longer segment would twist farther.',
      'Compare the two products of torque and distance from the motor.',
    ),
    source:{label:'Jönköping University, Applied Mechanics §9.13, angle of twist',url:solids+'Torsion.html'},
    connection:'04-01',
  },
] satisfies Bridge[]
