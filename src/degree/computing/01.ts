import figures from '../figures/computing/01'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'01', title:'Quantities, units and expressions',
  question:'A drum turns at 960 rpm. The program predicts a cable speed faster than a commuter train. Which line would you check first?',
  goals:['Translate a physical relationship into named quantities and one consistent set of units.','Trace Python arithmetic through a calculation, including powers and division.','Predict an order of magnitude and test a program with a change that has a known effect.'],
  needs:['Ratios, powers and the circumference of a circle','No prior programming'],workshop:'01-01',
  sections:[
    s('Count one revolution first',
      t('Paint a mark on a drum and stand beside the cable. One complete turn pays out one circumference if the cable does not slip and its effective winding radius stays fixed. Use the radius at the center of the cable. The bare drum can be smaller.'),
      t('At 960 revolutions per minute the drum turns 16 times each second. A 35 mm winding radius gives a circumference a little over 0.2 m. Multiplying gives a useful target for the computation, about 3.5 m each second.',String.raw`v=2\pi r n,\qquad n=\frac{960}{60}\,\mathrm{s}^{-1}`),
      t('A fixed setting can work across a range only if it survives the most restrictive limit at each end. Suppose a dispenser delivers between 2 and 3 mL per stroke and must deliver 12 to 21 mL/s. For a steady positive stroke rate f, the smallest stroke sets the minimum rate and the largest sets the maximum.',String.raw`2f\ge12,\qquad 3f\le21 \quad\Longrightarrow\quad 6\le f\le7\quad\text{(strokes per second)}`),
      t('If the limits cross in the opposite order, the acceptable rates have no overlap. This endpoint test depends on the output changing monotonically with stroke volume at fixed rate.'),
      t('You can use the angular speed in radians per second instead. The factor of two pi then belongs in the conversion to angular speed. Including it again in the speed calculation would send the cable more than six times too fast.')),
    s('Read a program from top to bottom',
      t('A Python script is a sequence of instructions. An assignment evaluates the expression on the right and binds the result to the name on the left. A later line can reuse that name. In these exercises the last line prints one result. You can reason through it here, then copy the example into Python 3 to change the data.'),
      py('The math module supplies π. The suffixes on the variable names tell you what the next line expects. The code uses a dot before a function or value inside a module.',
`import math
radius_mm = 35
rpm = 960
radius_m = radius_mm / 1000
turns_s = rpm / 60
speed = 2 * math.pi * radius_m * turns_s
print(round(speed, 3))`,'3.519','The final line rounds the speed in m/s to three decimal places. The name speed still holds the unrounded value.'),
      t('Python treats the number 35 as a number. It cannot tell whether you meant a radius in millimeters or a diameter in inches. Put unit conversions near the input and document what each input measures.')),
    s('Choose the arithmetic deliberately',
      t('Use * for multiplication, / for division, and ** for a power. The operator // rounds a quotient down to an integer value. It answers a question about complete groups. A physical rate usually needs the fractional part. For integer counts use % to get the remainder. A tray with 43 screws and five screws per fixture leaves 43 % 5 = 3. The check 5 × 8 + 3 = 43 recovers the stock. For decimal stock lengths, first choose an exact integer unit if a rounded quotient could lose a complete part.'),
      py('A 12 mm pin carries a direct axial load of 2700 N through one solid circular cross section. With lengths in millimeters the average stress comes out in N/mm², numerically equal to MPa.',
`from math import pi
diameter_mm = 12
area_mm2 = pi * (diameter_mm / 2)**2
stress_mpa = 2700 / area_mm2
print(round(stress_mpa, 2))`,'23.87','Squaring the radius gives 36 mm² before multiplying by π. Squaring the diameter instead would quadruple the area and divide the calculated stress by four.'),
      t('Check a tank calculation the same way. A rectangular tank with constant horizontal area 0.24 m² gains 72 L/min with no outflow. One liter is 0.001 m³. Each second adds 0.0012 m³. That volume forms a layer of thickness equal to volume divided by area.',String.raw`A\Delta z=Q\Delta t,\qquad \frac{\Delta z}{\Delta t}=\frac{0.0012}{0.24}=0.005\ \mathrm{m/s}`),
      t('The same volume calculation gives the mean normal speed through a full flow section. To get mass per second, multiply volume per second by density. At 900 kg/m³ this tank gains 1.08 kg/s. Check the units by canceling the cubic meters.'),
      t('Repeat the calculation with a diameter of 24 mm. The stress must fall to a quarter of its old value at fixed load. This test can expose an incorrect exponent. An independent calculation at one size is still needed to expose a constant factor error.'))
  ],
  worked:[
    ex('A motor nameplate and a tachometer','A shaft delivers 7.8 N·m at a steady 1420 rpm. Estimate its mechanical power before considering losses.',[
      t('Twenty-four turns per second is about 150 rad/s. Multiplying by roughly 8 N·m suggests 1.2 kW.'),
      t('One turn delivers torque times one revolution in radians. Multiply that work by the number of turns each second.',String.raw`P=(7.8)(2\pi)\frac{1420}{60}=1159.88\ \mathrm W\quad\text{(approximately)}`),
      t('The expression 7.8 * 1420 would treat rpm as rad/s. A calculation can return many significant digits and still use the wrong quantity.')],
      'At the same torque, halving speed must halve the measured shaft power.'),
    ex('Three complete spools','A job needs 7.5 m of wire for each spool and the roll has 26 m remaining. Assume no cut loss. How many complete spools and how much spare wire?',[
      t('The physical ratio is 26 / 7.5, about 3.47. A partial spool does not meet the brief. Take the integer number of complete lengths.'),
      t('Compute the balance from the actual cuts, 26 − 3 × 7.5 = 3.5 m. In Python, divmod(26, 7.5) returns the quotient and remainder together.')],
      'The spare length must be nonnegative and shorter than one spool. For dimensions close to a cut limit, use an explicit tolerance policy.'),
    ex('An assignment freezes a value','A calibration script sets radius = 0.020, then area = 3.14159 * radius**2, then radius = 0.030. Which area does the program retain?',[
      t('The expression for area ran once, when radius was 0.020. Reassigning radius leaves the stored area at 0.001256636 in squared length units. If the radius is in meters, the area is in m².'),
      t('Recompute area for every radius. One way to enforce that relationship is to put the calculation in a function and call it with each input.')],
      'After a fresh evaluation the area must grow by (30/20)² = 2.25.')
  ],
  practice:[
    num('A winding drum has an effective diameter of 80 mm and turns at 450 rpm without slip. Find the cable speed.','Cable speed','m/s',Math.PI*.08*450/60,.002,'How far does one turn move the cable?',[
      t('One turn pays out π × 0.080 m. The drum completes 7.5 turns each second.'),t('Multiply to obtain 1.885 m/s.')],'Each turn pays out about a quarter meter.',[[Math.PI*.16*450/60,'The listed 80 mm is a diameter. Check the circumference used for one turn.']]),
    decide('A pressure transducer exports force in N and loaded area in mm². Which expression returns the pressure in Pa?',[
      ['force / area_mm2','This reports a value in N/mm².'],['force / (area_mm2 * 1e-6)','Each of the two length factors converts by 0.001.'],['force / (area_mm2 * 1e-3)','One length conversion leaves a mixed area unit.']],1,
      'Convert the whole denominator into square meters.',[t('One square millimeter is one millionth of a square meter. Divide the force by that converted area.')],'A 1 N force on 1 mm² produces one million Pa.'),
    num('A one-hour process uses a steady 175 W for the first 12 minutes. How much energy is used during those 12 minutes?','Energy','kJ',126,.01,'A watt is a joule each second.',[t('Only the first 12 × 60 = 720 s matter. A watt is a joule per second, so the input is 175 × 720 = 126000 J, or 126 kJ.')],'A 1 kW input for two minutes delivers 120 kJ, close to this result.'),
    discrete(num('The starting packet holds 103 washers. Each complete joint uses 6. With no partial joints allowed, how many washers remain after making as many joints as possible?','Spare washers','',1,0,'Find the integer quotient before subtracting the washers used.',[t('Seventeen complete joints consume 102 washers. Python returns 1 for 103 % 6.')],'A quantity of six or more washers would permit another joint.'),{count:['washer','washers']})
  ],
  assignment:assignment('Check the cable take-up calculation','A cable drive needs 2.50 to 2.90 m/s at a fixed 600 rpm. Its effective winding radius grows from 40 to 47 mm. Assume perfect tracking and no slip.',[
    'Write a Python script that prints both endpoint speeds with units. Keep the input dimensions in millimeters.',
    'Determine whether one fixed speed of rotation can meet the band over the full radius range.',
    'Identify one measurement that would test a model assumption. Include an estimate independent of the script.'
  ],[
    t('Ten turns per second and a circumference near 0.25 m give a first estimate. At the two radii, the speeds are 2.513 and 2.953 m/s. The upper bound is exceeded.'),
    t('Divide the minimum cable speed by the smaller circumference and the maximum by the larger. Multiply both limits by 60. Rotation must be at least 596.83 rpm and at most 589.21 rpm. The intervals do not overlap.'),
    t('A changing speed command is one option. Compare a tachometer with independent cable travel over a timed interval to check slip or an incorrect effective radius.'),
    py('One script uses a separate name for each speed. Check whether the smaller radius gives the smaller value before tracing the arithmetic.',
`from math import pi
rpm = 600
inner_mm = 40
outer_mm = 47
inner_m_s = 2*pi*(inner_mm/1000)*(rpm/60)
outer_m_s = 2*pi*(outer_mm/1000)*(rpm/60)
print(round(inner_m_s, 3), round(outer_m_s, 3), "m/s")`,'2.513 2.953 m/s','Both numbers are speeds, one for each winding radius. A radius ratio of 47/40 should also equal the ratio of unrounded speeds.')
  ]),
  readings:[
    pythonDoc('Numbers and first programs','introduction','Find the meanings of /, //, % and **. Predict a quotient and remainder for a cut list.'),
    reading('NIST guide to SI units and prefixes','https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes','Follow one length prefix through an area calculation.')
  ]
} satisfies Week
