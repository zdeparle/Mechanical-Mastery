import figures from '../figures/circuits/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Capacitors, inductors and initial conditions',
  question:'When a switch changes position, which measurements can jump immediately and which must carry information from the previous circuit?',
  goals:['Relate capacitor current and inductor voltage to rates of change.','Derive stored energies and identify the continuous state variables for finite excitation.','Use pre-switch steady conditions to initialize a new circuit.'],
  needs:['Passive voltage and current references.','Derivatives, integrals and stored mechanical energy.'],workshop:'02-03',
  sections:[
    s('Keep the stored charge in the model',
      t('In an ideal linear capacitor the charge on the marked positive plate is proportional to the terminal voltage. Differentiating this relation gives current entering that plate. A constant voltage therefore implies zero current, even though energy may remain stored.',String.raw`q=Cv,\qquad i=C\frac{dv}{dt},\qquad v(t)=v(0)+\frac{1}{C}\int_0^t i(\xi)\,d\xi`),
      t('With bounded current a zero-duration interval transfers zero charge. Capacitor voltage is continuous at an ordinary switching instant. The current can change abruptly because the voltage slope can change.'),
      t('Use the passive power product vi to find the energy stored while charging. Substitute C dv/dt for i and integrate from zero voltage. For constant C, the result depends only on the final voltage.',String.raw`E_C=\int_0^v C u\,du=\frac12 Cv^2`)),
    s('Keep the winding current in the model',
      t('For a constant inductance L, magnetic flux linkage is proportional to current. A changing current produces a voltage. Under passive references, positive voltage drives the referenced current upward.',String.raw`v=L\frac{di}{dt},\qquad i(t)=i(0)+\frac{1}{L}\int_0^t v(\xi)\,d\xi,\qquad E_L=\tfrac12 Li^2`),
      t('With bounded voltage the current in the inductor cannot jump. Voltage across it can reverse quickly as a driving circuit changes. This is why a winding can deliver energy back to a circuit even as its current continues in the same direction.'),
      t('Inductor current plays the role of velocity in an inertial system. Integrating v i = Li di/dt from zero current gives ½Li², just as integrating force times velocity gives ½mv² for a mass accelerated from rest. An ideal inductor with steady current has zero terminal voltage. Real windings have resistance, and real magnetic structures can exhibit saturation, hysteresis and position-dependent inductance.')),
    s('Draw the circuit twice',
      t('Before a switch changes, use the stated history. For a settled DC circuit treat an ideal capacitor as an open branch and an ideal inductor as a short when finding terminal voltage and branch current. Record those two state variables with their reference signs.'),
      t('Immediately afterward carry those values into the new connections. At that instant represent the capacitor by its known voltage and the inductor by its known current. Solve for the other quantities and the initial slopes before considering the long-time behavior.'),
      t('An ideal switch that forces unequal ideal capacitor voltages together, or interrupts inductor current with no path, can demand an impulse. Include appropriate resistance, stray capacitance or another physical mechanism before claiming a finite peak.')),
    {title:'What is conserved when the lower plates sit at different voltages?',steps:[
      {text:'In a circuit model the upper plates of two ideal capacitors connect through a positive resistor and nowhere else. Initially the 3 μF upper node is at 8 V and the 6 μF upper node at 1 V. An ideal supply holds their lower plates at +2 V and ground respectively. Let the circuit settle.'},
      {text:'The two upper plates together retain their charge. Their final potentials agree, but their capacitor voltages differ. Use microfarads and volts.',
        math:'3(8-2)+6(1)=3(V-2)+6V,\\qquad V=10/3\\ \\mathrm V'},
      {text:'The first upper plate falls from 18 to 4 μC. Its lower plate gains 14 μC from the 2 V supply. The supply therefore delivers 28 μJ.',
        math:'E_{\\rm field,i}=57\\ \\mathrm{\\mu J},\\qquad E_{\\rm field,f}=\\tfrac32(4/3)^2+3(10/3)^2=36\\ \\mathrm{\\mu J}'},
      {text:'The resistor dissipates 57 + 28 − 36 = 49 μJ. Counting only the decrease in field energy would miss the work of keeping one lower plate above ground.'}
    ]}
  ],
  worked:[
    ex('Charge a sensor input','A 10 μF ideal capacitor starts at 1 V. A constant 3 mA enters the positive plate for 5 ms. Find the final voltage and increase in stored energy.',[
      t('The added charge is 15 μC. Dividing by 10 μF gives a 1.5 V rise, so the final voltage is 2.5 V.'),
      t('The energy change is ½ × 10 μF × (2.5² − 1²) = 26.25 μJ.')],
      'The average voltage during the linear rise is 1.75 V. Its product with added charge gives the same energy.'),
    ex('Decode a decaying current','A 50 mH ideal inductor has 2 A initially. Its current falls linearly to 0.5 A in 10 ms. Find voltage under passive references and energy released.',[
      t('The slope is −150 A/s. Voltage is 0.050 × (−150) = −7.5 V.'),
      t('The energy decrease is ½ × 0.050 × (2² − 0.5²) = 0.09375 J.')],
      'Current stays positive as voltage becomes negative, so the winding delivers power.'),
    ex('Find the instant after switching','A 20 μF capacitor has settled across a 6 V source. At t = 0 the source is disconnected and a 2 kΩ resistor is connected across the capacitor. Find the initial resistor current and the capacitor voltage slope.',[
      t('Voltage stays at 6 V at the first instant. Resistor current from the positive plate is 6/2000 = 3 mA.'),
      t('Current entering the capacitor positive terminal is −3 mA. The slope is −0.003/(20 × 10⁻⁶) = −150 V/s.')],
      'The negative voltage slope agrees with a discharge.')
  ],
  practice:[
    num('A 100 μF capacitor is held at 20 V. Find its stored energy.','Stored energy','mJ',20,.005,'Square the voltage and include the factor one half.',[
      t('The energy is 0.5 × 100 × 10⁻⁶ × 400 = 0.020 J, or 20 mJ.')],
      'Doubling voltage would quadruple stored energy.',[[40,'During charging the voltage rises from zero. Integrating gives the factor one half.']]),
    num('The referenced current entering the positive terminal of a 20 mH linear inductor rises by 0.80 A in 4.0 ms at constant slope. Find the ideal inductor voltage.','Voltage','V',4,.001,'Use L times the current slope in A/s.',[
      t('The slope is 200 A/s. Multiplying by 0.020 H gives 4.00 V.')],
      'A positive slope gives a positive passive voltage.'),
    decide('An ordinary change of switch position leaves all voltages and currents bounded. Which pair of values must carry across the instant for ideal constant C and L?',[
      ['Capacitor current and inductor voltage.','These are proportional to slopes, which may change abruptly.'],['Capacitor voltage and inductor current.','Bounded current and voltage cannot transfer finite charge or flux linkage in zero time.'],['Both voltages only.','Inductor voltage can change when the current slope changes.']],1,'Integrate each constitutive relation across a shrinking time interval.',[
      t('The finite current integral and finite voltage integral approach zero with the duration. The changes in capacitor voltage and inductor current therefore approach zero.')],
      'The bounded-excitation condition excludes ideal impulses.'),
    num('Two capacitors of 2 μF at 3 V and 3 μF at 8 V are joined with like polarities through a finite resistance, with no external charge path. Find their common final voltage.','Settled voltage','V',6,.002,'Conserve total charge on the connected positive plates.',[
      t('Initial charge is 6 + 24 = 30 μC. The final parallel capacitance is 5 μF. Their quotient gives 6 V.')],
      'The final value lies between the two initial voltages.',[[5.5,'Weight each voltage by its capacitance.']])
  ],
  assignment:assignment('Locate the missing field energy','A 4 μF capacitor starts at 12 V. A second 8 μF capacitor is initially discharged. Negative plates share a reference. Positive plates are linked through a 2 kΩ resistor with no other source or path. Model ideal capacitors and let the system settle.',
    ['Find the initial resistor current and each initial voltage slope with a stated sign.','Determine the final voltage by charge conservation.','Compare initial and final field energies and account for the difference. Would a smaller positive resistance change the final voltage?'],
    [t('The initial current from the small capacitor to the large one is 12/2000 = 6 mA. The two slopes are −1500 V/s and +750 V/s.'),
     t('Charge on the linked plates totals 48 μC. At equilibrium it is shared across 12 μF, giving 4 V.'),
     t('Initial energy is 288 μJ. Final energy is 96 μJ. The 192 μJ difference dissipates in the resistor. To see the destination directly, let i flow from plate 1 to plate 2. The rate of change of total field energy is v₁(−i) + v₂i = −(v₁ − v₂)i = −Ri². Integrating until both voltages agree accounts for the full deficit. A smaller positive resistance gives a faster, higher-current transient with the same final voltage and total dissipation under this ideal model.')]),
  readings:[reading("MIT 6.002 · Capacitors and first-order systems","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l12/",'Use the current integral to predict a change in capacitor voltage.'),reading("MIT 6.002 · State and memory","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l14/",'Identify the variables needed to continue a simulation after a switch changes.'),reading("MIT 6.002 · Energy and power","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l22/",'Trace energy between a field and an external resistor.')]
} satisfies Week
