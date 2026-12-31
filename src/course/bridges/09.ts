import type {Bridge} from './author'
import {decide} from '../teaching'

const physics='https://openstax.org/books/university-physics-volume-2/pages/'

export default [
  {
    id:'09-01',
    title:'Will a gas sample fill the collection bag?',
    scene:'A sampling piston traps 0.40 L of ideal gas at 300 kPa absolute and 360 K. It sweeps the entire charge into an empty, flexible 1.10 L bag. After settling, the gas is at 100 kPa absolute and 300 K. Can the bag hold it all? Assume no leakage or condensation.',
    estimate:'The pressure falls by a factor of three. Cooling the gas partly offsets the expansion.',
    steps:[
      'Follow the trapped molecules as they move from piston to bag. Their number stays fixed, so pV/T stays constant with absolute pressures and temperatures.',
      'The bag volume is 0.40 L × (300/100) × (300/360) = 1.00 L. That leaves 0.10 L of capacity.',
    ],
    check:'Since 1 kPa·L = 1 J, both states give pV/T ≈ 0.333 J/K. Simply tripling the volume would work if the temperatures matched.',
    pivot:decide(
      'A second bag of the same size already contains 0.20 L of the same gas at the final pressure and temperature. Can it take the full charge under those conditions?',
      'No. The combined gas needs 1.20 L.',
      'Yes. The bag still ends at 1.00 L.',
      'At the same pressure and temperature, volume is proportional to the amount of ideal gas. The gas already present uses capacity too. The 1.00 L result described only the transferred charge.',
      'Draw the boundary around both parcels at the start. Which molecules will be inside at the end?',
    ),
    source:{label:'OpenStax University Physics II §2.1, fixed inventory and the ideal gas law',url:physics+'2-1-molecular-model-of-an-ideal-gas'},
    connection:'01-01',
  },
  {
    id:'09-02',
    title:'How much piston work reaches the return spring?',
    scene:'A sealed gas slowly pushes a frictionless piston from 1.20 to 1.60 L. A linear spring on the room side starts relaxed. Gas pressure rises linearly with volume from 100 to 150 kPa absolute. Room pressure stays at 100 kPa. Neglect weight and inertia. Can the spring store 15 J?',
    estimate:'The gas pushes against room pressure throughout the stroke. Only the pressure above that level loads the spring.',
    steps:[
      'Take expansion work by the gas as positive. The area under the straight pressure line is (100 + 150)/2 × 0.40 = 50 kPa·L, or 50 J.',
      'Displacing the room air takes 100 × 0.40 = 40 J. The spring receives the remaining 10 J, short of the target.',
    ],
    check:'The spring pressure rises from zero to 50 kPa. Its triangular area is ½ × 50 × 0.40 = 10 J.',
    pivot:decide(
      'The room pressure falls to 75 kPa. A preload on the spring preserves the same absolute gas pressure path. How much energy does the spring gain during the stroke?',
      '20 J, since the spring now starts under load.',
      '10 J, since the pressure rise is unchanged.',
      'The gas still does 50 J of work. The room takes only 30 J. The preload adds a 25 kPa rectangle to the original triangle. Counting only the triangle would suit a relaxed spring.',
      'What pressure must the spring balance before any motion begins?',
    ),
    source:{label:'OpenStax University Physics II §3.2, work along a pressure–volume path',url:physics+'3-2-work-heat-and-internal-energy'},
    connection:'02-03',
  },
  {
    id:'09-03',
    title:'Can an insulated gas gain energy while lifting a load?',
    scene:'A sealed, insulated cylinder contains a gas and a paddle wheel. The wheel has inertia 0.010 kg·m² and slows from 120 rad/s to rest, stirring the gas. The gas delivers 30 J through the piston. Neglect heat exchange with the wheel, height changes and bulk gas motion at both endpoints. Does the gas gain internal energy?',
    estimate:'Treat the gas and wheel as one system. Assume a disconnected drive and lossless bearings. Compare the wheel’s kinetic energy with piston work.',
    steps:[
      'The wheel loses ½ × 0.010 × 120² = 72 J of rotational energy.',
      'For gas and wheel together, heat in is zero and work out is 30 J. The total energy change is −30 J.',
      'For gas internal energy, ΔU − 72 J = −30 J. The gas gains 42 J.',
    ],
    check:'With the gas alone inside the boundary, 72 J enters as paddle work and 30 J leaves at the piston. The same 42 J remains.',
    pivot:decide(
      'Lock the piston and repeat from the same wheel speed. The wheel again stops entirely by stirring. How much internal energy does the gas gain?',
      '72 J, the full loss of rotational energy.',
      'Zero, since no energy crosses the outer boundary.',
      'The outer system conserves total energy in this run. Its rotational energy falls by 72 J, so the gas gains 72 J. Zero change would apply to the combined total.',
      'Which energy term can decrease inside the locked cylinder?',
    ),
    source:{label:'MIT Unified Engineering §2.1, internal and kinetic terms in the first law',url:'https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node15.html'},
    connection:'07-02',
  },
  {
    id:'09-04',
    title:'Can a heat pump deliver four times its electrical input?',
    scene:'A heat pump draws 200 W of electrical power and claims 800 W of heating for a bath held at 340 K. Its only heat source is a reservoir at 280 K. Take cycle averages with no heat leaks or net storage. Does the claim violate a thermodynamic limit?',
    estimate:'The bath receives both the supplied work and energy drawn from the colder reservoir.',
    steps:[
      'Conservation of energy requires 800 − 200 = 600 W from the cold side.',
      'The heating coefficient of performance is heat delivered divided by work supplied, 800/200 = 4.',
      'The reversible ceiling is 340/(340 − 280) = 5.67. The claimed value is possible under these limits. The calculation cannot establish actual performance.',
    ],
    check:'The reservoirs together gain entropy at 800/340 − 600/280 ≈ 0.21 W/K. The sign agrees with the performance check.',
    pivot:decide(
      'A hotter bath requires 400 K. Can the same three power readings hold with the cold reservoir still at 280 K?',
      'No. The new temperature lift rules them out.',
      'Yes. The heat and work rates still balance.',
      'Conservation still holds, but the reversible ceiling falls to 400/(400 − 280) = 3.33. A heating coefficient of four now exceeds it. The energy balance alone cannot test direction.',
      'Keep the temperatures absolute and recompute the largest possible heating coefficient.',
    ),
    source:{label:'OpenStax College Physics §15.5, heat pumps and the reversible limit',url:'https://openstax.org/books/college-physics/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators'},
    connection:'09-03',
  },
] satisfies Bridge[]
