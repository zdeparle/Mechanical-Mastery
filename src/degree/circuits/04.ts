import figures from '../figures/circuits/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Superposition and equivalent sources',
  question:'Two sensors show the same open-circuit voltage. Which one can drive the input of a data logger without losing the signal?',
  goals:['Use superposition with independent and controlled sources.','Identify a linear one-port from two operating points.','Distinguish maximum power transfer from accurate voltage measurement.'],
  needs:['Node voltages and loaded dividers.','Slopes and derivatives of rational functions.'],workshop:'02-04',
  onPaper: {
    after:"Design for the quantity the load needs",
    title:"Which voltage can sustain the converter?",
    ask:"A DC port has an open-circuit voltage of 12.0 V and a Thévenin resistance of 4.00 Ω. A converter draws constant input power while its terminal voltage is at least 8.00 V. Below that voltage it shuts off. Find the steady operating voltage for a 5.00 W demand and the greatest power consistent with the voltage floor. Ignore startup and stability.",
    steps:[
      {text:"Let V be the loaded port voltage. The series resistor carries the full converter current, so the available load power is a parabola in V.",
        math:"P(V)=V\\frac{12-V}{4}"},
      {text:"Setting P to 5 W admits two intersections. At 2.00 V the converter would be off. Only 10.0 V with 0.500 A is consistent.",
        math:"V^2-12V+20=(V-2)(V-10)=0"},
      {text:"Over the allowed range from 8.00 to 12.0 V, power falls as voltage rises. At the lower endpoint 1.00 A flows, so the highest steady demand is 8.00 W.",
        math:"\\frac{dP}{dV}=\\frac{12-2V}{4}<0\\quad(8\\le V\\le 12)"},
    ],
    verify:"The unconstrained port maximum is 9.00 W at 6.00 V. A resistive load could reach that point. This converter would have shut off before getting there.",
  },
  sections:[
    s('Use one independent excitation at a time',
      t('A linear circuit maps applied source values to voltages and currents through a linear system. Hold component values and initial conditions fixed, using zero initial stored energy for the basic superposition calculation. Compute one signed response per independent source and sum.'),
      t('To set a voltage source to zero, connect its terminals with an ideal short. A zero current source is an open branch. Leave controlled sources active because their values depend on circuit variables that still respond.'),
      t('Power usually requires a final calculation. If currents i₁ and i₂ add in a resistor, the square of their sum includes a cross term. Adding the two separate powers would miss it.',String.raw`P=R(i_1+i_2)^2=Ri_1^2+Ri_2^2+2Ri_1i_2`)),
    s('Replace a linear network at one pair of terminals',
      t('A Thévenin equivalent uses a source Vth and series resistance Rth. Define positive port current going out to the load. For a linear resistive one-port with a finite voltage intercept the terminal relation is a straight line.',String.raw`V=V_{\rm th}-I R_{\rm th},\qquad R_{\rm th}=\frac{V_a-V_b}{I_b-I_a}`),
      t('The open-circuit intercept is Vth. A Norton equivalent for finite positive Rth uses a current source Vth/Rth in parallel with Rth. The two models have the same terminal behavior and may have quite different internal power distributions.'),
      t('With only independent sources, suppress them and find the resistance looking back into the port. With controlled sources, zero only the independent excitations inside the network. Keep the controls active and apply a test source at the port. The ratio Vtest/Itest gives Rth when Itest enters the positive terminal and is nonzero. Two known finite loads also give the slope if their port currents differ. If both currents are zero, the two readings cannot identify the resistance.')),
    {title:'Which current changes during a resistance test?',steps:[
      {text:'A model injects 3 mA into an output node from ground. Two series 2 kΩ resistors run from the output to ground. Their midpoint voltage u controls an additional current from output to ground of 0.50 mA per volt of u. Sensing the midpoint draws no current.'},
      {text:'Open only the independent current source. At a 2 V test voltage the midpoint sits at 1 V. Both the divider and the controlled sink draw current from the test source.',
        math:'I_{\\rm test}=2/4+0.50(1)=1.00\\ \\mathrm{mA},\\qquad R_{\\rm th}=2.00\\ \\mathrm{k\\Omega}'},
      {text:'Restore the 3 mA injection. The same combined conductance draws 3 mA at 6 V open circuit. With an external 4 kΩ load the equivalent predicts',
        math:'V_L=6\\frac{4}{2+4}=4.00\\ \\mathrm V'},
      {text:'Check the original network at 4 V. The divider, controlled sink and external load each draw 1 mA. Omitting the controlled contribution would leave a measurable imbalance.'}
    ]},
    s('Design for the quantity the load needs',
      t('Connecting a positive resistor RL gives voltage Vth RL/(Rth + RL). A voltmeter should leave this ratio close to one, so its input resistance should be much larger than the source resistance.'),
      t('Power delivered to a resistive load is maximized elsewhere. Differentiate with respect to RL at fixed Vth and positive Rth.',String.raw`P_L=\frac{V_{\rm th}^2 R_L}{(R_{\rm th}+R_L)^2},\qquad \frac{dP_L}{dR_L}=\frac{V_{\rm th}^2(R_{\rm th}-R_L)}{(R_{\rm th}+R_L)^3}`),
      t('The slope changes from positive to negative at RL = Rth for a nonzero source. Here half the open-circuit voltage reaches the load. Maximum power transfer and faithful voltage sensing therefore call for different input designs.'))
  ],
  worked:[
    ex('Add two contributions','A node connects through equal 1 kΩ resistors to +9 V, +3 V and ground. Find the node voltage by superposition.',[
      t('Set the 3 V source to zero. Its resistor and the existing ground resistor become a parallel 0.5 kΩ load. The 9 V source contributes 3 V.'),
      t('The remaining calculation with only 3 V active gives 1 V. The total is 4 V.')],
      'Direct node analysis gives (9 + 3 + 0)/3 = 4 V.'),
    ex('Identify an output resistance','An output reads 4.8 V when delivering 1 mA and 4.2 V at 4 mA. Fit a Thévenin model and predict voltage at 2 mA.',[
      t('The negative slope has magnitude (4.8 − 4.2)/(0.004 − 0.001) = 200 Ω. The intercept is 4.8 + 0.001 × 200 = 5 V.'),
      t('At 2 mA the model gives 5 − 0.002 × 200 = 4.6 V.')],
      'A third operating point checks linearity over the measured range.'),
    ex('Compare a matched resistor with a logger','An output is modeled as 6 V in series with 3 kΩ. Compare a 3 kΩ load and a 297 kΩ input.',[
      t('The equal load sees 3 V and absorbs 9/3000 = 3 mW.'),
      t('The logger sees 6 × 297/300 = 5.94 V, a 1% loss. Its power is about 0.119 mW.')],
      'The nearly open input preserves more voltage while drawing less power.')
  ],
  practice:[
    num('A sensor reads 4 V open circuit. With a 4 kΩ instrument attached it reads 3 V. Assume linear behavior. Find the source resistance.','Source resistance','kΩ',4/3,.002,'The instrument draws 3 V divided by 4 kΩ. Use the resulting source drop.',[
      t('Current is 0.75 mA. A drop of 1 V inside the source implies 1/0.75 = 1.333 kΩ.')],
      'The measured voltage is three quarters of the open reading.'),
    num('An idealized Norton source injects 8 mA into a positive output node in parallel with 600 Ω to ground. Find the open-circuit Thévenin voltage.','Open-circuit voltage','V',4.8,.001,'At open output, all source current flows through the internal resistor.',[
      t('The output rises by 0.008 × 600 = 4.8 V relative to ground.')],
      'The equivalent series resistance remains 600 Ω.'),
    decide('A sensing amplifier model includes a voltage-controlled current source. For a port resistance calculation, independent sources are zeroed and a test excitation applied. How should the controlled source be treated?',[
      ['Open it as for an independent current source.','It can still respond to a test signal.'],['Retain its dependence on the control voltage.','The test excites feedback paths that affect the slope.'],['Freeze its input at the unloaded voltage.','Loading can change that variable.']],1,'Ask which terms of the linear equations remain when the independent excitation vanishes.',[
      t('A dependent source is part of the equations relating unknown voltages and currents. Suppressing it may change the very resistance being measured.')],
      'Define the test current as entering the port for Vtest/Itest.'),
    num('An ideal 10 V Thévenin source with 50 Ω series resistance feeds an adjustable positive resistance. Find the maximum load power.','Maximum power','mW',500,.1,'At the maximum the load sees half the source voltage.',[
      t('Set RL = 50 Ω. Then 5²/50 = 0.50 W = 500 mW.')],
      'At the other extremes of open circuit and short circuit the load power tends to zero.',[[2000,'The load does not see the full open-circuit voltage at the matched point.']])
  ],
  assignment:assignment('Decide whether the sensor needs a buffer','Two devices each read 5.00 V on an ideal open-circuit measurement. Model any buffer as a unity-gain voltage follower with zero output resistance and no offset. With a 10.0 kΩ test load, A reads 4.90 V and B reads 4.00 V. The proposed controller has 50 kΩ input resistance and tolerates at most 1% voltage loss. Assume positive linear source resistances and exact observations.',
    ['Identify a Thévenin model for each sensor.','Predict the controller readings and decide which source meets the limit directly.','Specify the minimum buffer input resistance for the other source and a finite-load cross-check of the model.'],
    [t('For each source use Rth = RL(Voc/VL − 1). A gives 204.08 Ω and B gives 2.50 kΩ.'),
     t('A gives 5 × 50/(50 + 0.20408) = 4.9797 V. B gives 5 × 50/52.5 = 4.7619 V. A meets the 4.95 V minimum and B falls short.'),
     t('For B the follower reproduces its input at the controller. Solving Rin/(Rin + 2.50) ≥ 0.99 with resistances in kΩ gives 0.01Rin ≥ 0.99 × 2.50 and Rin ≥ 247.5 kΩ. With a spare 20 kΩ test load B should give 4.444 V. A substantial residual could indicate current limiting or other nonlinearity.')]),
  readings:[reading("MIT 6.002 · Superposition, Thévenin and Norton","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l3/",'Compare source suppression and port equivalence on the same circuit.'),reading("All About Circuits · Thévenin’s theorem","https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/thevenins-theorem/",'Identify the two terminals used to define the source.'),reading("All About Circuits · Norton’s theorem","https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/nortons-theorem/",'Check how an external load sees the parallel source.')]
} satisfies Week
