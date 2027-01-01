import {logarithm} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/06'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[logarithm],
  id: '06',
  title: 'Loop balances, meter loading and RC transients',

  question:
    'A probe reads low just after a switch closes. Will waiting longer remove the error, or has the meter changed the voltage it is supposed to measure?',
  goals: [
    'Use charge conservation and signed potential changes to solve a resistive circuit.',
    'Predict loading by a finite-resistance meter and obtain a terminal equivalent.',
    'Compute a capacitor’s transient from its initial voltage, final voltage and resistance seen at its terminals.',
  ],
  needs: [
    'Apply the signed current convention and Ohm’s law.',
    'Recognize parallel and series connections from their shared nodes.',
    'Differentiate a decaying exponential and solve an exponential equation using a logarithm.',
  ],
  sections: [
    {
      title: 'Write balances after naming the nodes',
      steps: [
        {
          text: 'Choose one node as zero potential. Assign trial branch current directions. In an ideal lumped circuit, charge does not accumulate at a junction, so the sum of currents entering equals the sum leaving. Capacitor current is a branch current and belongs in this balance.',
        },
        {
          text: 'For a resistor between a and b define positive current from a to b. Its current is (Vₐ − Vᵦ)/R. A negative result means the actual flow is opposite the chosen direction. Retain that sign in all other equations.',
        },
        {
          text: 'Consecutive resistors in an unbranched path carry one current, so their voltage drops add. Resistors connected across the same pair of nodes share voltage, so their currents add. Apply the test at both ends before combining two symbols on a drawing.',
          math: String.raw`R_{\rm series}=R_1+R_2,\qquad \frac{1}{R_{\rm parallel}}=\frac{1}{R_1}+\frac{1}{R_2}`,
        },
        {
          text: 'For two unknown nodes, write one outward-current balance at each. Connect A through separate 2 kΩ resistors to +8 V and ground. Connect B through separate 3 kΩ resistors to +1 V and ground. Join A to B through 1 kΩ. Using node voltages in volts and currents in milliamperes makes the shared branch appear with opposite signs.',
          math: String.raw`\frac{A-8}{2}+\frac{A}{2}+(A-B)=0,\qquad\frac{B-1}{3}+\frac{B}{3}+(B-A)=0`,
        },
        {
          text: 'The two balances reduce to 2A − B = 4 and 5B − 3A = 1. Substitute B = 2A − 4 into the second to obtain 7A = 21. Thus A is at 3 V and B at 2 V. The joining branch delivers 1 mA to B, which sends 1/3 mA to the 1 V node and 2/3 mA to ground.',
        },
        {
          text: 'Around a closed path in the usual lumped model, include all source rises and element drops. Their signed sum is zero. This assumes any externally induced emf has been accounted for. A loop linking changing magnetic flux requires care.',
        },
        {
          text: 'A source with emf ℰ and series resistance r supplies terminal voltage ℰ − Ir when delivering positive current I. The ideal source contribution can differ from the measured terminal voltage under load.',
        },
      ],
    },
    {
      title: 'Model the instrument as another branch',
      steps: [
        {
          text: 'A voltmeter spans two nodes. A real input resistance draws current in parallel with the branch under observation. An ammeter goes in series in the model, where its own small resistance can alter current.',
        },
        {
          text: 'A linear network of independent sources and resistors with a well-defined open-circuit voltage Vₒ and finite output resistance Rₜ has a Thévenin equivalent at its port. A current I drawn from the port lowers the voltage to Vₒ − IRₜ. Find Rₜ by turning independent voltage sources into shorts and independent current sources into opens, then looking into that port.',
        },
        {
          text: 'With a meter resistance Rₘ as the only external load, voltage division gives the loaded reading. The difference from Vₒ remains even after the system settles.',
          math: String.raw`V_{\rm read}=V_o\frac{R_m}{R_t+R_m},\qquad \frac{V_o-V_{\rm read}}{V_o}=\frac{R_t}{R_t+R_m}\quad(V_o\ne0)`,
        },
        {
          text: 'For a divider with upper resistor R₁ and lower resistor R₂, the open output is across R₂. With the ideal supply set to zero, both resistors connect from output to ground, so Rₜ is their parallel combination.',
        },
      ],
    },
    {
      title: 'Distinguish a final-value error from a settling error',
      steps: [
        {
          text: 'A capacitor with fixed capacitance C obeys i = C dv/dt, taking positive current into the terminal marked positive. Finite current keeps its voltage continuous at switching. Its initial voltage follows from the preceding circuit.',
        },
        {
          text: 'After switching, use the final resistive network to find the open-terminal voltage V∞ with the capacitor removed. Include the meter resistance. Find the equivalent resistance R seen by the capacitor in this post-switch circuit.',
        },
        {
          text: 'Current through the equivalent resistor charges the capacitor. A constant source and positive R and C give an exponential approach.',
          math: String.raw`C\frac{dv}{dt}=\frac{V_\infty-v}{R},\qquad v(t)=V_\infty+[v(0)-V_\infty]e^{-t/(RC)}`,
        },
        {
          text: 'Check the response directly. Write u = v − V∞ for the difference from the fixed final voltage. Its slope is −u/(RC). The exponential below has that slope and the correct initial value. At a second switch take the voltage just reached as the starting voltage, then find the new target and time constant.',
          math: String.raw`u(t)=u(0)e^{-t/(RC)},\qquad \frac{du}{dt}=-\frac{u(0)}{RC}e^{-t/(RC)}=-\frac{u(t)}{RC}`,
        },
        {
          text: 'Subtract V∞ from both sides of the voltage solution. Dividing the remaining difference by the initial nonzero difference v(0) − V∞ gives exp(−t/RC). Reaching a fraction δ between zero and one takes RC ln(1/δ). This is convergence to the loaded final voltage.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A junction driven from both sides',
      prompt:
        'An unknown node connects through 2 kΩ to a 6 V node, through 3 kΩ to a 1 V node and through 6 kΩ to ground. Find its voltage and branch directions.',
      steps: [
        {
          text: 'Assign all currents outward. Using volts and kilohms gives milliamperes.',
          math: String.raw`\frac{v-6}{2}+\frac{v-1}{3}+\frac v6=0`,
        },
        {
          text: 'Multiplying by 6 gives 6v = 20, so v = 10/3 V. The outward currents are −4/3, 7/9 and 5/9 mA respectively.',
        },
        {
          text: 'Only the 6 V branch supplies current into this node. The 1 V branch receives current despite its own positive potential.',
        },
      ],
      check:
        'The two positive currents sum to 12/9 = 4/3 mA, exactly the magnitude delivered by the high branch.',
    },
    {
      title: 'A meter changes the divider',
      prompt:
        'An ideal 9 V source drives a 20 kΩ upper and 10 kΩ lower resistor. A 20 kΩ voltmeter spans the lower resistor. Find the indicated value and the error from the unloaded divider.',
      steps: [
        {
          text: 'The unloaded divider gives 3 V. The lower resistor in parallel with the meter is 20/3 kΩ. The loaded divider output is 9·(20/3)/(20 + 20/3) = 2.25 V.',
        },
        {
          text: 'The difference is −0.75 V, or −25% of the original reading. The voltage remains low for as long as that meter stays connected.',
        },
      ],
      check:
        'The open-circuit voltage 3 V with series resistance 20/3 kΩ driving a 20 kΩ meter predicts the same 2.25 V.',
    },
    {
      title: 'A capacitor begins above its new target',
      prompt:
        'A 2 μF capacitor starts at 5 V. At t = 0 it is connected through 10 kΩ to a 1 V ideal source with a shared reference node. Find v after 20 ms and the initial current into its positive terminal.',
      steps: [
        {
          text: 'The time constant is 10000·2 × 10⁻⁶ s = 20 ms. Voltage approaches 1 V from above. At one time constant it is 1 + 4/e ≈ 2.472 V.',
        },
        { text: 'Initially i = (1 − 5)/10000 A = −0.4 mA. Charge leaves the capacitor’s positive terminal.' },
      ],
      check:
        'The initial derivative −0.4 mA/(2 μF) is −200 V/s. The exponential has exactly this starting slope.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed outward current',
      unit: 'mA',
      value: -3,
      abs: 0.0005,
      slips: [
        {
          value: 3,
          feedback:
            'All currents were defined outward. The third branch must carry the net imbalance into the node.',
        },
      ],
      prompt:
        'At a junction all three branch currents are defined outward. The first two are +5 and −2 mA. Find the signed third current with no charge accumulation.',
      hint: 'The sum of the three signed currents is zero.',
      solution: [{ text: 'The third current is −(5 − 2) = −3 mA, meaning 3 mA actually enters the node.' }],
      check: 'The two real inflows 2 and 3 mA balance the 5 mA outflow.',
    },
    {
      kind: 'choice',
      prompt:
        'An uncharged ideal capacitor in series with a finite positive resistance receives a positive voltage step. What are its voltage and the series current just after switching?',
      hint: 'Use current as the time derivative of stored charge.',
      options: [
        {
          text: 'Full source voltage and zero current.',
          feedback:
            'That finite voltage jump would require an impulse of charge through a branch with bounded current.',
        },
        {
          text: 'Zero voltage and finite nonzero current.',
          feedback: 'The voltage is continuous while the slope changes with the resistor current.',
        },
        {
          text: 'Zero voltage and zero current.',
          feedback: 'A zero value does not imply a zero rate of change.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Finite current integrated across a vanishing interval transfers zero charge. The capacitor voltage is initially unchanged. The initial source voltage appears across the resistor.',
        },
      ],
      check: 'For a step to V, the starting current is V/R and the final current is zero.',
    },
    {
      kind: 'number',
      label: 'Equivalent resistance',
      unit: 'kΩ',
      value: 6,
      abs: 0.0005,
      slips: [
        { value: 25, feedback: 'With the ideal supply set to zero the two resistors share both nodes.' },
      ],
      prompt:
        'A divider has a 10 kΩ upper resistor and 15 kΩ lower resistor across an ideal voltage source. What resistance does a capacitor across the lower resistor see when finding the circuit time constant?',
      hint: 'Replace the independent voltage source by a short and inspect both resistor endpoints.',
      solution: [{ text: 'To find the resistance seen by the capacitor, set the ideal source voltage to zero. The two ends of the divider now share a node, placing both resistors across the capacitor terminals. Their parallel resistance is 10·15/(10 + 15) = 6 kΩ.' }],
      check: 'A parallel resistance must be smaller than the smaller individual value.',
    },
    {
      kind: 'choice',
      prompt:
        'Two voltage probes have the same input resistance. One has a larger parallel capacitance. In an ideal resistive source network with positive finite output resistance, what changes when the larger capacitance is used for the same step?',
      hint: 'Separate the DC equivalent from the first-order time constant.',
      options: [
        {
          text: 'It raises the final DC reading and speeds settling.',
          feedback: 'A capacitor carries no steady current under constant voltage.',
        },
        {
          text: 'It lowers the final DC reading permanently.',
          feedback: 'The common input resistance determines the DC loading in the stated model.',
        },
        {
          text: 'It preserves the final reading and slows settling.',
          feedback: 'With the same resistance seen by both capacitors, τ scales directly with capacitance.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Set dv/dt = 0 to obtain the final resistive network. Capacitance does not enter that balance. During the transient a larger C requires more charge for the same voltage change.',
        },
      ],
      check: 'Doubling only C doubles the time required to reach the same fraction of the final step.',
    },
    {
      kind: 'number',
      label: 'Settling time',
      unit: 'ms',
      value: 2 * Math.log(100),
      abs: 0.00055,
      slips: [{ value: 2, feedback: 'One time constant leaves about 36.8% of the initial difference.' }],
      prompt:
        'A first-order sensor circuit has τ = 2 ms. When does its remaining error first reach 1% of the initial difference to its final reading? Round to three decimals.',
      hint: 'Solve exp(−t/τ) = 0.01.',
      solution: [{ text: 'For a nonzero starting error the remaining fraction is exp(−t/τ). At 1% the exponent equals ln(0.01), so t = 2 ln(100) ms ≈ 9.210 ms to three decimals. The exact time is slightly later than that rounded reading.' }],
      check: 'At five time constants the remaining fraction is about 0.00674, already below 1%.',
    },
  ],
  assignment: {
    clarification: 'An earlier prompt could mean the first 1% of the rise. Here the meter has 1% left to go. Keep any earlier timing and label which threshold it describes.',
    title: 'Choose a sampling delay and audit the target',
    brief:
      'A 5 V step drives a 60 kΩ upper and 40 kΩ lower resistor. A meter connected across the lower resistor has 120 kΩ input resistance in parallel with 10 nF initially at zero volts. A report requests a value within 1% of the unloaded final voltage. Treat all sources and elements as ideal except the specified meter loading.',
    deliverables: [
      'With the meter disconnected, find the steady output for a 5 V input. Then set the ideal voltage source to zero and find the resistance seen from the output.',
      'Include the meter and find the final voltage, time constant and indicated voltage after 0.50 ms.',
      'How long until the meter first reads 99% of its loaded final voltage? Can waiting achieve the unloaded target? Find the minimum input resistance for at most 1% DC loading error.',
    ],
    review: [
      {
        text: 'The unloaded value is 5·40/100 = 2 V. The output resistance is 60 kΩ in parallel with 40 kΩ, giving 24 kΩ.',
      },
      {
        text: 'With the meter present the final voltage is 2·120/144 = 5/3 V. Resistance seen by the capacitor is 24 kΩ in parallel with 120 kΩ, or 20 kΩ. Thus τ = 0.20 ms. Starting from zero, v(t) = (5/3)[1 − exp(−t/0.20)] V with t measured in milliseconds. At 0.50 ms the reading is about 1.530 V.',
      },
      {
        text: 'The 1% settling delay relative to the loaded step is 0.20 ln(100) ≈ 0.921 ms. The loaded final value itself is about 16.7% low. Waiting cannot satisfy the requested specification.',
      },
      {
        text: 'For 1% DC loading alone, solve Rₜ/(Rₜ + Rₘ) ≤ 0.01. This requires Rₘ ≥ 99Rₜ = 99·24 kΩ = 2.376 MΩ. At that equality the DC error consumes the entire tolerance. A finite-time measurement needs additional margin.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 10.3 Kirchhoff’s Rules',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/kirchhoffs-rules/',
      lookFor: 'Follow signed voltage changes and branch currents around a network.',
    },
    {
      title: 'OpenStax University Physics 2 · 10.4 Electrical Measuring Instruments',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electrical-measuring-instruments/',
      lookFor: 'Compare the placements and ideal input resistances of voltage and current instruments.',
    },
    {
      title: 'OpenStax University Physics 2 · 10.5 RC Circuits',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/rc-circuits/',
      lookFor: 'Recover the time constant and initial conditions in a charging or discharging circuit.',
    },
  ],
} satisfies Week
