import figures from '../figures/circuits/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Charge, voltage, power and circuit models',
  question:'A motor is still spinning after its drive stops supplying torque. What would the voltage and current probes show if it were returning energy?',
  goals:['Assign voltage polarity and a current direction independently of the eventual sign.','Separate an instantaneous power measurement from energy over a cycle.','Check an ideal circuit model against conservation of energy.'],
  needs:['Electric potential difference and current.','Integration and dimensional analysis.'],workshop:'03-03',
  sections:[
    s('Describe what the probes measure',
      t('A circuit model replaces fields in space with terminals and components. When signals propagate across a device much faster than the changes of interest, and stray coupling is small, one voltage can describe each ideal wire node. Fast edges and long cables can undermine that approximation.'),
      t('Choose a reference direction through a terminal. Current is the time rate of net charge crossing in that direction. Voltage vab is the potential of a relative to b. Interchanging the leads reverses the reading.',String.raw`i=\frac{dq}{dt},\qquad v_{ab}=V_a-V_b`),
      t('The arrows and polarities belong to the model. A negative current means net positive charge moves against the arrow. A negative vₐᵦ means a is at a lower potential than b. Retain those references throughout the calculation so that a reversal is legible.')),
    s('Use the passive sign convention',
      t('Mark one device terminal positive for the voltage reference. If the positive current arrow enters that terminal, the product vi is the power absorbed by the device. When the arrow instead enters the negative terminal, use −vi for absorbed power.',String.raw`p_{\rm abs}(t)=v(t)i(t),\qquad E_{\rm abs}=\int_{t_1}^{t_2}p_{\rm abs}(t)\,dt`),
      t('Positive absorbed power can raise stored energy, leave through a shaft or become heat. Negative absorbed power means the device is delivering electrical energy at that instant. A motor with suitable drive electronics can change roles during braking.'),
      t('A complete lumped circuit satisfies an instantaneous balance. Sum absorbed powers for every element under consistent references. Energy leaving a source must enter other elements, including any stored field energy or wire resistance explicitly represented.')),
    {title:'Can a port return energy without returning net charge?',steps:[
      {text:'A simulated drive port uses the passive sign convention. During 4 ms its voltage rises linearly from 8 to 12 V while current falls linearly from +0.30 to −0.30 A. The current triangles cancel. What would an energy meter record?'},
      {text:'Set x equal to elapsed time divided by 4 ms. Multiply simultaneous readings before integrating. A positive voltage means that power changes sign with the current, halfway through.',
        math:'p(x)=(8+4x)(0.30-0.60x)=2.4-3.6x-2.4x^2\\quad(\\mathrm W)'},
      {text:'The factor converting dx to elapsed time supplies the milliseconds. Evaluating the integral separately on each side of x = 0.5 distinguishes energy drawn from energy returned.',
        math:'E(a,b)=4[2.4x-1.8x^2-0.8x^3]_a^b\\ \\mathrm{mJ}'},
      {text:'The port draws 2.6 mJ and returns 3.4 mJ. Its net absorbed energy is −0.8 mJ. Equal amounts of charge crossed in opposite directions, with the return occurring at higher voltage.'}
    ]},
    s('Choose an element law',
      t('For an ideal resistor with resistance R greater than zero under passive references, v = Ri. Substituting into power gives two useful alternatives. The resistor can dissipate energy with either current direction.',String.raw`p_R=i^2R=\frac{v^2}{R}`),
      t('An ideal voltage source fixes voltage and leaves current to the rest of the network. An ideal current source fixes current and leaves its voltage to the circuit. Actual sources have limits, internal resistance and thermal behavior.'),
      t('Use a resistor model for a winding only when its resistance accounts for the behavior of interest. A moving motor produces a speed-dependent voltage and a changing current interacts with inductance. Ignoring either can make a valid power reading look impossible.'))
  ],
  worked:[
    ex('Follow the sign through braking','A drive port measures +24 V. The current arrow enters its positive terminal. The measured current changes from +2.5 A to −1.5 A. Find absorbed power at both readings.',[
      t('Initially the product is +60 W. The port receives power from the supply.'),
      t('During braking the product is −36 W. The port is delivering 36 W back toward the circuit.')],
      'Reverse only the current arrow for the second reading. Its value becomes +1.5 A and it enters the negative terminal, so absorbed power is still −24 × 1.5 = −36 W.'),
    ex('Integrate a short pulse','A sensor runs from 5 V. Current rises linearly from zero to 40 mA in 2 ms, then stays at 40 mA for 3 ms. Find energy drawn during these 5 ms.',[
      t('The triangular part supplies 0.5 × 0.040 × 0.002 = 40 μC. The rectangular part supplies 120 μC.'),
      t('Multiplying 160 μC by 5 V gives 800 μJ, or 0.800 mJ.')],
      'The constant voltage allows charge to be found first.'),
    ex('Balance a source and two resistors','An ideal 12 V source feeds series resistors of 4 Ω and 8 Ω. Find the power absorbed by each element.',[
      t('The common current is 12/(4 + 8) = 1 A. Resistor powers are 4 W and 8 W.'),
      t('Current leaves the positive source terminal, so the source absorbs −12 W. The three signed powers sum to zero.')],
      'The larger series resistance dissipates more power because the currents match.')
  ],
  practice:[
    num('A constant 15 mA current crosses a terminal for 8 ms. Find the charge transferred in its positive direction.','Charge','mC',.12,.0005,'Integrate current in amperes over time in seconds.',[
      t('Multiply 0.015 A by 0.008 s to get 0.00012 C, equal to 0.120 mC.')],
      'One milliampere times one millisecond is one microcoulomb.',[[120,'That number is in microcoulombs. The requested unit is millicoulombs.']]),
    num('A port is labeled +5 V. Its assigned current enters the positive terminal and is measured as −80 mA. Find signed absorbed power.','Absorbed power','mW',-400,.1,'Use vi with the signed current.',[
      t('The product 5 × (−80) is −400 mW. The device delivers 0.40 W.')],
      'The sign describes a direction across the port.',[[400,'The negative current reverses power flow under this voltage reference.']]),
    decide('A constant positive resistance is connected to a voltage that reverses polarity halfway through a test. What follows under an ideal resistor model?',[
      ['Its absorbed power changes sign whenever the voltage changes sign.','Current reverses too.'],['Its instantaneous absorbed power remains nonnegative.','The voltage squared divided by positive resistance cannot be negative.'],['Its net energy over equal positive and negative half cycles is zero.','Heating from the two halves adds.']],1,'Express the power in terms of voltage and resistance alone.',[
      t('Since i = v/R, power is v²/R for either sign. At zero voltage the power is zero.')],
      'Signed current and dissipated energy average differently.'),
    num('An ideal resistor of 18 Ω has 6 V across it. Find its dissipated power.','Power','W',2,.002,'Use voltage squared divided by resistance.',[
      t('The current is one third of an ampere. The product 6 × 1/3 gives 2 W.')],
      'Power would quadruple if voltage doubled at constant R.')
  ],
  assignment:assignment('Audit a stop and return cycle','A drive port uses the passive current reference and stays at +24 V. It draws 3 A for 2.0 s, draws 0.50 A for 1.0 s, then returns 2.0 A for 0.50 s. Model rectangular intervals without switching transients. The drive starts and ends with the same stored energy.',
    ['Construct the signed power trace and integrate each segment.','Compute average absorbed power and the fraction of gross electrical draw returned during braking.','Decide whether the data alone establish motor efficiency and name the extra mechanical measurement needed.'],
    [t('The absorbed powers are +72, +12 and −48 W. The energies are +144, +12 and −24 J.'),
     t('Net input is 132 J over 3.50 s, giving 37.71 W average. The returned share is 24/(144 + 12) = 15.38% of gross electrical draw.'),
     t('This electrical record leaves shaft work and losses combined. Measure synchronized shaft torque and angular velocity and integrate their product with a stated sign convention. Separate motoring and generating intervals before calculating direction-specific efficiencies. Equal stored energy at the start and finish closes the whole-cycle balance. Changes in stored energy inside each interval can still contribute to its apparent output.')]),
  readings:[reading("MIT 6.002 · Introduction and lumped abstraction","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l1/",'Identify the physical assumptions that let a wire become a single node.'),reading("MIT 6.002 · Energy and power","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l22/",'Compare instantaneous power and energy over a chosen interval.')]
} satisfies Week
