import figures from '../figures/materials/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Polymers, glass transition and ceramics',
  question:'A plastic spacer loses its clamping force when warm. Would replacing it with a ceramic washer solve the joint problem?',
  goals:['Distinguish segmental mobility from crystal melting.','Use temperature and observation time to interpret a stiffness test.','Calculate thermal mismatch and identify a brittle fracture risk.'],
  needs:['Stress relaxation and elastic strain.','Linear thermal expansion.'],workshop:'05-03',
  sections:[
    s('Follow a chain through the solid',
      t('A long polymer molecule bends and winds among its neighbors. Strong covalent bonds carry load along its backbone. Rotation about permitted bonds lets segments change shape. Entanglements, crosslinks and regions of ordered packing restrict that motion in different ways.'),
      t('In a semicrystalline polymer, some chain segments pack in ordered regions while others remain disordered. A single chain can cross between regions. Melting removes crystalline order. The glass transition concerns mobility in the amorphous material, which can change markedly while crystals remain.'),
      t('Heating a crosslinked network can increase mobility between links while the links keep chains connected. A densely crosslinked part may degrade before it can be reshaped by flow. Identify the chain architecture before choosing a forming process.')),
    s('Give stiffness a clock',
      t('Near a glass transition, the timescale of segment motion crosses the observation time. Shorter tests can make the same sample appear stiffer. A quoted transition temperature depends on the method, frequency, thermal history and often the moisture content.'),
      t('A simple comparison divides a characteristic relaxation time by the duration of the observation. If this ratio is large, the associated rearrangement is slow during that test. For a single Maxwell mode held at fixed strain, the stress fraction remaining after the observation is exp(−1/De). The same ratio can change because temperature shifts τ or because a different test changes the duration. Real polymers can have a broad distribution of relaxation times.',String.raw`De=\frac{\tau}{t_{\rm obs}}`),
      t('A room-temperature impact test may say little about a year of warm clamping. For a washer held at almost constant shortening, ask for force retention over time. For a pad under a suspended weight, measure thickness drift at constant force.')),
    s('Look for tension in a hard solid',
      t('Many dense structural ceramics are stiff and resist indentation. Strong directional or ionic bonding and restricted slip can leave little scope for plastic redistribution around a flaw at ordinary service temperatures. A hard seat may still chip under an uneven edge load.'),
      t('A freely heated member lengthens. In a one-dimensional elastic model with both ends fixed, elastic strain must exactly cancel free thermal strain. Take tension as positive and coefficients as constant over the interval.',String.raw`\varepsilon_{\rm total}=\frac{\sigma}{E}+\alpha\Delta T=0,\qquad \sigma=-E\alpha\Delta T`),
      t('Uniform heating under this restraint produces compression. Cooling can create tension. With a sudden surface temperature change, neighboring material can restrain the surface even without clamps. A transient temperature field and a fracture model are needed for a thermal shock assessment.'))
  ],
  worked:[
    ex('Compare two load durations','A polymer mode has a relaxation time of 2 s at the test temperature. Compare an impact lasting 5 ms and a dwell lasting 400 s.',[
      t('For the impact, divide 2 by 0.005 to get 400. There is little time for this mode to relax.'),
      t('For the dwell, 2/400 = 0.005. This mode has ample time to respond. Other modes may remain slow.')],
      'The material and temperature stayed fixed while the observation changed.'),
    ex('Estimate joint force loss','A 3 mm spacer of loaded area 120 mm² is held at 0.015 mm shortening. Its relaxation modulus falls from 2.0 to 0.70 GPa. Estimate force in a uniform uniaxial model with free sides.',[
      t('The magnitude of strain is 0.005. The initial stress magnitude is 2000 × 0.005 = 10 MPa. The later value is 3.5 MPa.'),
      t('Using N/mm² gives 1200 N initially and 420 N later. A compliant bolt would also change extension as force fell.')],
      'The force ratio matches the modulus ratio only under prescribed strain and fixed area in this model.'),
    ex('Check a restrained insert','A ceramic strip is initially stress free. E = 250 GPa and α = 7 × 10⁻⁶/K. The supports keep its length fixed during a uniform 40 K drop. Find stress.',[
      t('The signed temperature change is −40 K. Free strain would be −280 microstrain. The supports impose +280 microstrain of elastic extension relative to the cooled free length.'),
      t('The stress is +70 MPa, tensile. Check flaws and support compliance before interpreting its significance.')],
      'Removing the end restraints would return the uniform thermal stress to zero.')
  ],
  practice:[
    num('A relaxation mode has τ = 0.60 s. Find its time ratio De for a 12 ms experiment.','Time ratio','',50,.01,'Express both times in seconds.',[
      t('Use 0.60/0.012 = 50. The test is short relative to this relaxation time.')],
      'A longer experiment reduces the ratio.',[[.02,'The relaxation time belongs in the numerator.']]),
    decide('A semicrystalline polymer shows a marked stiffness drop but still gives crystalline diffraction peaks. Which account is consistent with both observations?',[
      ['The last crystalline regions have melted.','The peaks are evidence of order remaining.'],['Amorphous regions pass their glass transition.','The ordered regions can persist across this change.'],['All chain backbones have broken into monomers.','A mobility change does not require loss of covalent connectivity.']],1,'Which fraction can soften while ordered regions persist?',[
      t('The glass transition affects segmental motion in the amorphous fraction. Further tests would be needed to identify the transition uniquely.')],
      'A consistent mechanism is a hypothesis worth testing.'),
    num('At a given dwell time a uniform pad held at 1.0% compressive strain has a relaxation modulus of 600 MPa. Find force magnitude over 80 mm² with unconstrained sides.','Force magnitude','N',480,.1,'Use the relaxation modulus for this dwell time.',[
      t('Stress magnitude is 600 × 0.010 = 6 N/mm². Multiplying by 80 mm² gives 480 N.')],
      'Report magnitude as a positive value.'),
    num('An initially stress-free prismatic rod with free lateral surfaces is held at fixed length and heated uniformly by 30 K. Assume uniaxial linear elasticity without buckling. Take E = 180 GPa and α = 8 × 10⁻⁶/K. Find signed axial stress with tension positive.','Axial stress','MPa',-43.2,.01,'The imposed total strain is zero.',[
      t('The free expansion strain is +0.000240. The elastic part is −0.000240, so stress is −43.2 MPa.')],
      'The supports push inward on the heated rod.',[[43.2,'The rod would expand if released. Its supports must compress it.']])
  ],
  assignment:assignment('Redesign a warm clamp','In a rigid displacement fixture, a pad with 100 mm² loaded area is held at 0.40% compression. Its measured relaxation modulus at 65 °C falls from 1.8 GPa to 0.50 GPa in eight hours. Force must remain above 300 N. A proposed ceramic replacement has E = 240 GPa. Assume uniform uniaxial strain, free sides and small deformation for a first comparison.',
    ['Determine how the polymer performs at both endpoints and the modulus needed at eight hours.','Predict the ceramic force under the same imposed strain and the strain needed for 500 N.','Explain which load or displacement should change in a test fixture and propose a way to detect local damage.'],
    [t('At 0.004 compression the two polymer force magnitudes are 720 N and 200 N. The endpoint fails the requirement. A modulus above 300/(100 × 0.004) = 750 MPa is required.'),
     t('The unchanged strain predicts 96,000 N for the ceramic. To produce 500 N the nominal stress would be 5 MPa and the elastic compressive strain magnitude 5/240,000 = 20.8 microstrain. The 96 kN figure assumes that all imposed displacement occurs in an intact elastic ceramic.'),
     t('In a real fixture, the frame and contacts also deform. A measured force–displacement relation for those parts would be needed before inferring the insert strain from fixture motion. For a comparison at equal initial force, set the initial shortening separately for each material. Then hold the measured insert shortening fixed during each relaxation record. Holding force constant instead would turn the comparison into a creep test. Record force, shortening and temperature through the dwell. Examine seat contact and edges before and after cycling to detect chipping and eccentric loading.')]),
  readings:[reading("DoITPoMS · The Glass Transition in Polymers","https://www.doitpoms.ac.uk/tlplib/glass-transition/index.php",'Compare how the measured transition shifts with experimental timescale.'),reading("DoITPoMS · Ceramics","https://www.doitpoms.ac.uk/tlplib/ceramics/index.php",'Connect structure and processing to the flaws that control strength.'),reading("MIT OpenCourseWare · 29. Polymers: Synthesis, Properties & Applications","https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/organic-materials/29-polymers-synthesis-properties-applications/",'Trace a chain-level design choice into a property change.')]
} satisfies Week
