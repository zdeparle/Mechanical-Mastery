import figures from '../figures/circuits/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Nodal and mesh analysis',
  question:'A sensor ground shifts when a motor starts. How can you solve the shared return path without guessing how the branch currents divide?',
  goals:['Write and solve node-voltage equations relative to an explicit reference.','Express a shared branch current as the difference of mesh currents.','Handle an ideal voltage source between nonreference nodes.'],
  needs:['Kirchhoff balances and Ohm’s law.','Two-by-two systems of linear equations.'],
  onPaper: {
    after:"Keep the source constraint separate",
    title:"Which way does power flow through a floating reference?",
    ask:"A simulated two-terminal reference holds node a exactly 2.00 V above node b and can carry current either way. Node a connects to a DC feed at 8.50 V through 1.00 kΩ and to ground through 2.00 kΩ. Node b connects to ground through 3.00 kΩ. There are no other branches. Does the reference supply or absorb power, and at what feed voltage does the direction change?",
    steps:[
      {text:"Draw a boundary around both nodes. Currents leaving through the three resistors sum to zero. Use volts and kilohms so each term is in milliamps.",
        math:"\\frac{V_a-8.50}{1.00}+\\frac{V_a}{2.00}+\\frac{V_b}{3.00}=0,\\quad V_a-V_b=2.00"},
      {text:"Solving gives 5.00 V at a and 3.00 V at b. The b resistor draws 1.00 mA, all of which must arrive through the reference. It enters the positive terminal at a.",
        math:"P_{\\rm absorbed}=(2.00\\ \\mathrm V)(1.00\\ \\mathrm{mA})=2.00\\ \\mathrm{mW}"},
      {text:"At zero reference current, b sits at ground and a at 2.00 V. The feed resistor must supply the 1.00 mA drawn by the 2.00 kΩ resistor. That puts the crossover at a 3.00 V feed. Below it the reference supplies power."},
    ],
    verify:"The ideal 8.50 V feed delivers 29.75 mW. The resistors dissipate 12.25, 12.50 and 3.00 mW, leaving exactly 2.00 mW for the reference.",
  },
  sections:[
    s('Pick coordinates for the node voltages',
      t('Choose one conductor as zero potential. Label the voltage of every remaining node relative to that one. For a resistor between nodes a and b, current leaving a is (Va − Vb)/R. Write every current at a node with the same outward convention.'),
      t('For a node connected to known potentials through resistors, equate the sum of those resistor currents to any current injected by sources. Grouping terms gives a conductance-weighted average when the source current is zero.',String.raw`\sum_j G_{aj}(V_a-V_j)=I_{\rm injected},\qquad G_{aj}=\frac{1}{R_{aj}}`),
      t('Each unknown-voltage neighbor introduces a negative off-diagonal coefficient. With resistance in kilohms and voltage in volts, every resulting current is in milliamperes. Check a solution by inserting voltages into the original current balances.')),
    s('Keep the source constraint separate',
      t('An ideal voltage source fixes a difference, leaving its current unknown. If one terminal is grounded the other voltage is known immediately. With a source between two unknown nodes, enclose both nodes and the source in a supernode.'),
      t('Sum currents crossing the outer contour. The unknown source current cancels internally. Restore the missing equation with the signed voltage constraint. Here the positive terminal is a.',String.raw`V_a-V_b=V_s`),
      t('Changing the reference shifts all node voltages by the same amount. Actual branch drops are invariant. A floating network can leave a common offset undetermined until you specify a reference.')),
    s('Alternatively, circulate currents around faces',
      t('For a planar circuit drawn without crossing branches, assign clockwise currents to the interior faces. A resistor belonging only to mesh 1 carries I₁ in that reference. In a shared resistor the two clockwise paths traverse opposite directions.'),
      t('With unique resistances R₁, R₂ and common resistance Rm, write the sum of drops in each loop equal to its signed source rise. The current in the common branch in the mesh-1 direction is I₁ − I₂.',String.raw`\begin{bmatrix}R_1+R_m&-R_m\\-R_m&R_2+R_m\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix}=\begin{bmatrix}V_1\\V_2\end{bmatrix}`),
      t('A negative mesh variable reverses that contribution in every branch around its face. In a shared branch the physical direction still follows the signed difference. For example, I₁ = −1 A and I₂ = −3 A give +2 A in the first direction. For an ideal current source shared by adjacent meshes use the known current difference and a larger loop omitting the unknown source voltage.')),
    {title:'When a mesh has no known voltage drop',steps:[
      {text:'Two adjacent meshes have clockwise currents I₁ on the left and I₂ on the right. Their common vertical branch is an ideal source driving 1.5 mA downward. The left outer path contains a 6 V clockwise rise and 2 kΩ. The right outer path contains only 4 kΩ.'},
      {text:'Follow the outer loop to avoid the unknown source voltage. The source fixes a current difference because only the left mesh runs downward through it. Use milliamperes.',
        math:'2I_1+4I_2=6,\\qquad I_1-I_2=1.5'},
      {text:'Substituting I₁ = I₂ + 1.5 gives I₂ = 0.50 mA and I₁ = 2.00 mA. Recover the shared voltage by walking just the left loop.',
        math:'V_{\\rm top}-V_{\\rm bottom}=6-2(2.00)=2.00\\ \\mathrm V'},
      {text:'The current enters the higher terminal. This current source absorbs 3 mW. The two resistors absorb another 8 and 1 mW, balancing the 12 mW supplied on the left.'}
    ]}
  ],
  worked:[
    ex('Solve two node voltages','Node a connects to 12 V through 2 kΩ and to node b through 2 kΩ. Node b connects to ground through 4 kΩ. An ideal source injects 1 mA into b from ground. Find both voltages.',[
      t('At a, (Va − 12)/2 + (Va − Vb)/2 = 0, giving 2Va − Vb = 12. At b, (Vb − Va)/2 + Vb/4 = 1, giving −2Va + 3Vb = 4.'),
      t('Add the equations to find 2Vb = 16 and Vb = 8 V. Substitution gives Va = 10 V.')],
      'One milliampere arrives from a and one from the source. Together they supply 8/4 = 2 mA to ground.'),
    ex('Float a source between two nodes','A 3 V ideal source sets Va − Vb = 3 V. Node a connects through 2 kΩ to ground and b through 1 kΩ to ground. There are no other branches. Find the two potentials.',[
      t('The exterior current balance is Va/2 + Vb/1 = 0. This allows one current to be negative with the outward sign.'),
      t('Use Va = Vb + 3 to get Vb = −1 V and Va = +2 V.')],
      'The resistor currents are +1 and −1 mA, so no net current leaves the supernode.'),
    ex('Check the common resistor','Two clockwise meshes have 3 Ω each on their unshared paths and a common 1 Ω branch. The first has a 15 V rise and the second no source. Find the common current in the first direction.',[
      t('Write 4I₁ − I₂ = 15 and −I₁ + 4I₂ = 0. The second equation gives I₁ = 4I₂.'),
      t('Substitute to obtain I₂ = 1 A and I₁ = 4 A. The shared current is 3 A.')],
      'Source power 60 W equals 3 × 4² + 3 × 1² + 1 × 3² W.')
  ],
  practice:[
    num('One node connects through 3 kΩ to 9 V, through 6 kΩ to 3 V and through 2 kΩ to zero. There are no other branches. Find its potential.','Node voltage','V',3.5,.002,'Set the sum of three outward resistor currents to zero.',[
      t('The sum of conductances is 1 mS. The known-voltage terms total 9/3 + 3/6 = 3.5 mA. The resulting voltage is 3.50 V.')],
      'The voltage lies inside the range of the three neighboring potentials.'),
    num('Two clockwise mesh equations in volts and amperes are 6I₁ − 2I₂ = 12 and −2I₁ + 6I₂ = 0. Find I₁.','First mesh current','A',2.25,.001,'Express the second mesh current as a fraction of the first.',[
      t('Use I₂ = I₁/3. Then (6 − 2/3)I₁ = 12, giving 2.25 A.')],
      'The shared current in the first direction is 1.50 A.',[[2,'The coupling term in the first equation is nonzero.']]),
    decide('An ideal 5 V source connects two unknown node voltages. Which pair of equations avoids introducing the source current as an additional unknown?',[
      ['Balance current around both nodes and impose 5 V between them.','The internal current cancels, and the signed voltage completes the system.'],['Open the source and balance the nodes separately.','That imposes zero current without justification.'],['Impose 5 V and omit the current balance.','A single difference generally leaves a common offset unknown.']],0,'Consider the contour enclosing both source terminals.',[
      t('The current through the ideal voltage source leaves one node and enters the other. Their summed current balance removes it.')],
      'If neither terminal has any connection to a reference, a common shift of both potentials still satisfies the equations. A path that fixes this offset is needed to find both node voltages.'),
    num('A 12 mA ideal current source injects into a node connected to ground by 2 kΩ and 4 kΩ branches. Find the node voltage.','Node voltage','V',16,.005,'Sum the two conductances in millisiemens.',[
      t('The total conductance is 0.75 mS. Dividing 12 mA by 0.75 mS gives 16 V.')],
      'The branches carry 8 and 4 mA, accounting for the injected current.')
  ],
  assignment:assignment('Find the ground shift','A motor drive returns 2.0 A into node a. A sensor separately returns 20 mA into node b. Nodes a and b share a 0.050 Ω connecting trace. Node a also connects to supply reference by 0.100 Ω and b by 0.200 Ω. Treat the two return currents as fixed injections. A signal held at 1.000 V above b is read relative to supply reference by an ideal high-impedance input.',
    ['Build a two-node conductance matrix and recover the return potentials.','Predict the indicated voltage with the motor running and then with only its current set to zero.','Explain how measuring a differential signal at the sensor terminals would change the result in this model.'],
    [t('In siemens the equations are 30Va − 20Vb = 2.0 and −20Va + 25Vb = 0.020. The determinant is 350. Solving gives Va = 50.4/350 = 0.1440 V and Vb = 40.6/350 = 0.1160 V.'),
     t('The indicated signal is 1.1160 V. With motor injection zero, Vb = 0.60/350 = 0.001714 V, so the reading is about 1.001714 V. Motor operation alone changes the indicated value by 114.29 mV.'),
     t('An ideal differential input sensing the signal and b subtracts the shared offset and returns 1.000 V in both states. Real inputs need adequate common-mode range and rejection. For the running case, 0.028 V across the connecting trace sends 0.56 A from a to b. At b, 0.56 A plus 0.020 A leaves through the 0.200 Ω return, giving the same 0.116 V.')]),
  readings:[reading("MIT 6.002 · Basic circuit analysis method","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l2/",'Compare a node equation with the corresponding branch-current equations.'),reading("MIT 6.002 · Superposition, Thévenin and Norton","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l3/",'Identify the linearity that permits a second solution with the motor injection set to zero.')]
} satisfies Week
