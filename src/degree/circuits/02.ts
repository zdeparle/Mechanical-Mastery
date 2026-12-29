import figures from '../figures/circuits/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Nodes, loops and loaded dividers',
  question:'A position sensor gives the expected voltage on a bench meter. Why does the same position give a smaller voltage after the controller is connected?',
  goals:['Identify the electrical nodes of a network from connectivity.','Apply charge and energy conservation to node currents and loop voltages.','Calculate loading error in a divider and trade it against supply current.'],
  needs:['Current references and voltage differences.','Resistance, conductance and ratios.'],workshop:'01-01',
  sections:[
    s('Read connections before shapes',
      t('A node is a set of terminals joined by ideal conductors. Wire bends and drawing scale have no effect on connectivity. Two elements are in parallel if they share both nodes. Two elements carry the same series current if their shared node has no other current path.'),
      t('For an ideal circuit node, sum currents entering and leaving with a consistent sign. Charge storage inside a capacitor is represented by its branch current. You still include that branch in the current balance.',String.raw`\sum_{\rm in}i=\sum_{\rm out}i,\qquad G_{\parallel}=\sum_j\frac{1}{R_j}`),
      t('For parallel resistors add conductances G and invert once to get equivalent resistance. With two finite positive resistors, the result must be smaller than either. An open branch has zero conductance.')),
    s('Walk around the loop',
      t('Choose a traversal direction. Each voltage rise is positive and each drop negative. In a lumped circuit with induced voltages accounted for by the elements, adding the signed changes around a closed loop must return to the starting potential.'),
      t('Connect R₁ from supply Vs to a sense node and R₂ from that node to the zero reference. With no other connection at the sense node, the same current passes through both resistors.',String.raw`V_s-iR_1-iR_2=0,\qquad V_o=iR_2=V_s\frac{R_2}{R_1+R_2}`),
      t('This voltage is measured across the lower resistor. Interchanging the supply and output labels would change the physical question. Hold R₁ fixed and positive. As R₂ approaches zero the node is pulled to reference. As R₂ grows without bound, the current tends to zero and the drop across R₁ vanishes, leaving Vₒ close to Vₛ.')),
    s('Attach the instrument to the drawing',
      t('A real input can draw current. Model the receiving instrument as RL from the sense node to reference. Its terminals now coincide with those of R₂. The upper resistor carries both lower-branch currents.',String.raw`R_b=\frac{R_2R_L}{R_2+R_L},\qquad V_{\rm loaded}=V_s\frac{R_b}{R_1+R_b}`),
      t('If both divider resistances are scaled down together, the unloaded ratio is unchanged. Loading by a fixed input resistance becomes less important, while supply current and dissipation increase.'),
      t('An input capacitance also draws current while its voltage changes. A resistance-only model describes the settled result. Check the time allowed for settling separately when a controller samples rapidly.')),
    {title:'How many recorders can share a tap?',steps:[
      {text:'An ideal 15 V supply feeds a 3 kΩ upper resistor and a 6 kΩ lower resistor to ground. Each recorder adds 180 kΩ from the tap to ground. With exact values and settled readings, how many can run together while keeping the tap at or above 9.50 V?'},
      {text:'At the limiting voltage compute the current left after the lower resistor takes its share. Use volts and kilohms for milliamperes.',
        math:'I_{\\rm spare}=\\frac{15-9.50}{3}-\\frac{9.50}{6}=0.250\\ \\mathrm{mA}'},
      {text:'Each recorder would draw 9.50/180 mA there. More conductance pulls the tap lower, so the whole number of recorders must round down.',
        math:'n\\le\\frac{0.250}{9.50/180}\\approx4.74'},
      {text:'Four recorders give 9.574 V and five give 9.474 V. The margin with four is small enough that a real design should also check component tolerances.'}
    ]}
  ],
  worked:[
    ex('Trace a loaded sensor','A 10 V supply drives R₁ = 2 kΩ and R₂ = 3 kΩ. A 6 kΩ controller input connects across R₂. Find the two output voltages.',[
      t('Unloaded, the node is 10 × 3/5 = 6 V. The controller changes the lower resistance to 3 × 6/(3 + 6) = 2 kΩ.'),
      t('With two equal effective legs the node is 5 V. The signed change relative to the unloaded value is −1/6, or −16.7%.')],
      'The upper current is 2.5 mA. It splits into 5/3 mA through R₂ and 5/6 mA through the controller. Their sum checks the voltage without reducing the resistors again.'),
    ex('Locate a wiring mistake','A 12 V source drives a 1 kΩ resistor into a node at 4 V. Two branches draw 3 and 2 mA from the node. What additional current path is implied at steady state?',[
      t('The upper resistor drops 8 V, so it carries 8 mA toward the node. The two identified branches remove 5 mA.'),
      t('Another 3 mA must leave, or one of the readings or the network description is incorrect.')],
      'A residual gives the missing current and its direction without identifying a specific component.'),
    ex('Budget the divider dissipation','A 5 V divider uses two equal 10 kΩ resistors. Compare the unloaded result after replacing both by 1 kΩ parts.',[
      t('Each case gives 2.5 V at the midpoint. The initial current is 0.25 mA and the revised current is 2.50 mA.'),
      t('The total power rises from 1.25 to 12.5 mW. A finite input would perturb the lower-resistance divider less.')],
      'Reducing every resistance by ten increased the unloaded source current tenfold.')
  ],
  practice:[
    num('A 12 V supply feeds a 1 kΩ upper resistor and a 3 kΩ lower resistor to reference. Find the open-circuit midpoint voltage.','Node voltage','V',9,.001,'Use the resistor across which the voltage is measured in the numerator.',[
      t('The current is 12/4 = 3 mA. The lower resistor drops 3 × 3 = 9 V.')],
      'Only 3 V drops across the upper leg.',[[3,'You found the drop between the source and the midpoint.']]),
    num('A 9 V source feeds a 1 kΩ upper leg. The lower leg is 6 kΩ with a meter of 3 kΩ connected across it. Find the meter voltage.','Meter voltage','V',6,.001,'Reduce the two branches that share both terminals.',[
      t('Six and three kilohms in parallel give 2 kΩ. The node is 9 × 2/(1 + 2) = 6 V.')],
      'The loaded voltage is below 9 × 6/7 V.',[[54/7,'Include the current taken by the meter.']]),
    decide('Two resistors meet at one node. A third wire from that node feeds a finite-resistance input to ground. Can the original pair always be replaced by their series sum?',[
      ['Yes, because the new branch terminates at ground.','Ground is a reference node that can carry return current.'],['Yes, if both resistors are equal.','Equal component values do not force the branch current to vanish.'],['No, because some current can leave at the common node.','The network must retain that connection when determining the loaded voltage.']],2,'Identify every branch attached to the common node.',[
      t('Series addition depends on equal current. A third connection generally changes the current in one resistor relative to the other.')],
      'Connectivity determines which reduction preserves the behavior.'),
    num('A node receives 7.0 mA from a source. Two branches carry away 2.0 and 1.5 mA. A third branch is labeled positive outward. Find its signed current in steady operation.','Branch current','mA',3.5,.001,'Sum all outward currents and equate them to 7.0 mA.',[
      t('The missing outward current is 7.0 − 2.0 − 1.5 = +3.5 mA.')],
      'Reversing only the reference arrow would change the reported sign.')
  ],
  assignment:assignment('Set the input resistance requirement','A linear position potentiometer has total resistance 10 kΩ across a 5 V ideal supply. At half travel each half is 5 kΩ. The controller input connects from the wiper to the lower terminal and behaves as a positive resistance. Require the settled midpoint reading to be at least 99% of its unloaded value.',
    ['Use a node balance to express the loaded midpoint voltage in terms of input resistance.','Determine the minimum input resistance and test a 220 kΩ input.','Check the limit at both ends of travel and explain why the midpoint result alone cannot specify relative error across the entire range.'],
    [t('Use (5 − V)/5000 = V/5000 + V/RL. Solving gives V = 2.5RL/(RL + 2500) with resistances in ohms.'),
     t('The ratio must be at least 0.99, requiring RL ≥ 247.5 kΩ. At 220 kΩ the voltage is 2.472 V, below 2.475 V.'),
     t('The ideal end contacts tie the wiper directly to 0 or 5 V. Relative error is undefined at zero. For a wiper fraction x measured from the lower end, the two resistances are 10,000x and 10,000(1 − x) Ω. Apply the same node balance at 0 < x < 1 to get V/(5x) = RL/[RL + 10,000x(1 − x)]. The extra term in the denominator is the source resistance in ohms. Its maximum is at midtravel, so the midpoint is the worst nonzero fractional loading for this model. Real contact resistance and source impedance can change it.')]),
  readings:[reading("MIT 6.002 · Basic circuit analysis method","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l2/",'Write a current equation without first reducing the network.'),reading("All About Circuits · Introduction to network theorems","https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/introduction-network-theorems/",'Identify the information preserved by a series or parallel replacement.')]
} satisfies Week
