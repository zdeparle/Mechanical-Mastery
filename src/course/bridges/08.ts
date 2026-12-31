import type {Bridge} from './author'
import {decide} from '../teaching'

const joints='https://ncsx.pppl.gov/NCSX_Engineering/Design_Criteria/BoltedJoint/NCSX-CRIT-BOLT-00-Signed.pdf'

export default [
  {
    id:'08-01',
    title:'Can a compound gear train deliver enough mixer torque?',
    scene:'A motor supplies 1.00 N·m at +900 rpm. Its 20-tooth pinion drives a 60-tooth gear. A 25-tooth pinion locked to that gear drives the 50-tooth mixer wheel. Both external meshes transmit 90% of input power. Ignore bearing losses. Can the drive supply at least 4.5 N·m in the positive direction at steady speed?',
    estimate:'Count direction reversals at tooth contacts. The two gears locked together share one angular speed.',
    steps:[
      'The middle shaft turns at −900 × 20/60 = −300 rpm. The mixer turns at +300 × 25/50 = +150 rpm.',
      'Power equals torque times angular speed. Output torque magnitude is 1.00 × (900/150) × 0.90² = 4.86 N·m. The mixer meets both requirements.',
    ],
    check:'Output power is 81% of input power. The speed reduction supplies the torque gain.',
    pivot:decide(
      'Reposition the shafts so one simple idler replaces both middle gears. Keep the same driver, output and mesh efficiencies. What changes?',
      'The output still turns forward, now at 360 rpm.',
      'The output still turns forward at 150 rpm.',
      'Both arrangements reverse direction twice. A single idler uses the same tooth count in both ratios, so only 20/50 survives. The original 60 and 25 could never cancel.',
      'Write down the two tooth counts that belong to the middle shaft in each design.',
    ),
    source:{label:'Carnegie Mellon, Introduction to Mechanisms §7.6, ordinary gear trains',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt7.html'},
    connection:'03-03',
  },
  {
    id:'08-02',
    title:'What preload does a stepped tie bolt’s stretch indicate?',
    scene:'A gauge spans two cylindrical sections of an elastic tie bolt. Ignore local end effects. One is 40 mm long with area 80 mm². The reduced section is 20 mm long with area 40 mm². Both have E = 200,000 N/mm². A centered axial pull stretches the gauge length by 60 µm at constant temperature. Does the load fall within 11–14 kN?',
    estimate:'The thinner section carries the same force through half the area. Compare its length with the thicker section.',
    steps:[
      'Extension per newton is L/(EA). Both sections give 0.0000025 mm/N because each has the same length-to-area ratio.',
      'The extensions add. Divide 0.060 mm by 0.000005 mm/N to obtain 12,000 N. The preload is within range.',
    ],
    check:'Each section stretches 30 µm. Treating the full length as 80 mm² would give 16 kN and reject the bolt.',
    pivot:decide(
      'A second test also shows 60 µm total growth. An unloaded matching bolt grows 10 µm from the temperature change alone. With unchanged E, is the loaded bolt in range?',
      'No. Its elastic stretch indicates 10 kN.',
      'Yes. Its total growth still indicates 12 kN.',
      'Subtract the free thermal growth before using the elastic compliance. A gauge already compensated for that growth could use its displayed change directly.',
      'How much growth would the gauge see even without tension?',
    ),
    source:{label:'Princeton Plasma Physics Laboratory, Handbook for Bolted Joint Design §2.3.6, joint stiffness',url:joints+'#page=11'},
    connection:'05-01',
  },
  {
    id:'08-03',
    title:'Can a warm joint lose clamp under a previously acceptable pull?',
    scene:'One bolt preloads a cover to 5.0 kN. Bolt stiffness is 80 kN/mm and member stiffness is 240 kN/mm. During warm-up the bolt would freely grow 0.030 mm more than the grip. With fixed elastic stiffnesses and no settling, will the joint stay closed under 4.5 kN of concentric pull?',
    estimate:'The bolt grows farther than the grip. Look for a loss of initial stretch before applying the pull.',
    steps:[
      'As preload falls, the bolt loses elastic stretch and the compressed grip springs back. Together they accommodate 1/80 + 1/240 = 1/60 mm per kN lost.',
      'The mismatch removes 0.030 × 60 = 1.8 kN. Warm preload is 3.2 kN.',
      'The bolt takes 80/(80 + 240) = 0.25 of each added load while closed. Clamp reaches zero at 3.2/0.75 = 4.27 kN. The cover opens.',
    ],
    check:'Cold opening occurs at 5.0/0.75 = 6.67 kN. Beyond opening, the faces cannot carry tension.',
    pivot:decide(
      'A revised grip grows by exactly as much as the bolt. How much clamp remains under the same 4.5 kN pull?',
      '1.625 kN remains.',
      'The joint still opens.',
      'Equal free growth removes the mismatch. The original 5.0 kN preload loses only 0.75 × 4.5 = 3.375 kN to the pull. Only differential growth could consume the remaining clamp in this thermal model.',
      'Which relative displacement had to be taken up by the springs?',
    ),
    source:{label:'Princeton Plasma Physics Laboratory, Handbook for Bolted Joint Design §2.3.7.1, differential expansion',url:joints+'#page=12'},
    connection:'05-03',
  },
  {
    id:'08-04',
    title:'Do two pulsing loads reach their peaks together?',
    scene:'A tie carries a steady tensile stress of 90 MPa. Two synchronized actuators add normal stresses along the same axis at the same point, 40 sin θ and 30 cos θ in MPa. Let θ be cycle phase. Assume linear elasticity. Is the modified Goodman index at most 0.80 for endurance strength 100 MPa and ultimate strength 400 MPa?',
    estimate:'Both waves average to zero. Their positive peaks occur a quarter cycle apart.',
    steps:[
      'Combine the sine and cosine into one shifted sine. Its amplitude is √(40² + 30²) = 50 MPa. The stress ranges from 40 to 140 MPa.',
      'Divide the amplitude by endurance strength and the mean by ultimate strength. The index is 50/100 + 90/400 = 0.725. It passes this screening rule.',
    ],
    check:'When sin θ = 0.8 and cos θ = 0.6, the added stresses sum to 50 MPa. The index alone cannot predict life.',
    pivot:decide(
      'The second actuator is retimed to add 30 sin θ instead. Does the same tie still pass the screen?',
      'No. The two loads now peak together.',
      'Yes. Both amplitudes are unchanged.',
      'In phase, the amplitudes add to 70 MPa. The mean stays 90 MPa, so the index rises to 0.925. The earlier square-root combination required a quarter-cycle separation.',
      'At the first actuator’s peak, what does the second actuator contribute now?',
    ),
    source:{label:'Sandia National Laboratories, Guideline for Bolted Joint Design and Analysis §9.3, fatigue',url:'https://digital.library.unt.edu/ark:/67531/metadc899202/m1/31/'},
  },
] satisfies Bridge[]
