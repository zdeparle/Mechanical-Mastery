import type {Application} from '../check'

export default [
  {
    "course": "circuits",
    "week": "01",
    "title": "Energy through a drive port during current reversal",
    "prompt": "During an interval T, a drive’s terminal voltage measured from its marked positive terminal to the return rises linearly from A to B. Over the same interval, current into the marked terminal falls linearly from +I to −J. The traces share the same clock. Find the signed net energy absorbed by the drive through this port. Leave any returned energy in the balance with its sign.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration of the ramp, strictly positive"
      },
      {
        "name": "A",
        "unit": "V",
        "meaning": "Starting terminal voltage, strictly positive"
      },
      {
        "name": "B",
        "unit": "V",
        "meaning": "Final terminal voltage, strictly positive and greater than A"
      },
      {
        "name": "I",
        "unit": "A",
        "meaning": "Magnitude of initial inward current, strictly positive"
      },
      {
        "name": "J",
        "unit": "A",
        "meaning": "Magnitude of final outward current, strictly positive"
      }
    ],
    "quantity": "Net absorbed energy",
    "unit": "J",
    "expected": "T*(A*(2*I-J)+B*(I-2*J))/6",
    "derivation": [
      "Use normalized time z = t/T. The current ends at −J, so its change is −(I + J). Current entering the marked terminal gives positive absorbed power.",
      "Multiply before integrating. Late in the interval the drive sends energy back through the port at higher voltage than it saw early on.",
      "Integrate from z = 0 to 1 with dt = T dz. Collect the two endpoint voltage contributions. A negative result indicates net return through this port."
    ],
    "stepMath": [
      "v=A+(B-A)z,\\qquad i=I-(I+J)z",
      "p=AI+[(B-A)I-A(I+J)]z-(B-A)(I+J)z^2",
      "E=T\\left[AI+\\frac{(B-A)I-A(I+J)}{2}-\\frac{(B-A)(I+J)}{3}\\right]"
    ],
    "check": "If I and J are equal, the net charge transfer is zero. The higher voltage during return still makes the net absorbed energy negative. At constant voltage only the net charge matters.",
    "positive": "TABIJ",
    "hint": "What is the shape of the power trace when voltage and current each change linearly? Keep the sign of the current after the zero crossing.",
    "errors": [
      {
        "expression": "T*(A+B)*(I-J)/4",
        "why": "This multiplies two averages. The voltage and current vary together in time, so their average product contains another term."
      },
      {
        "expression": "T*(A*I-B*J)/2",
        "why": "This joins the endpoint powers with a straight line. The product of the two ramps has a quadratic term."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 0.04,
          "A": 16,
          "B": 24,
          "I": 6,
          "J": 4
        },
        "result": 0.5333333333333277
      },
      {
        "values": {
          "T": 0.1,
          "A": 12,
          "B": 18,
          "I": 2.4,
          "J": 3.2
        },
        "result": -0.8799999999999994
      }
    ],
    "edition": "24a027203f0d"
  },
  {
    "course": "circuits",
    "week": "02",
    "title": "Restore a loaded divider without moving the tap",
    "prompt": "An ideal positive DC source feeds an upper resistor R in series with a lower resistor B to ground. A recorder of input resistance L now connects the tap to ground. In this circuit model, what positive resistance in parallel with the upper resistor restores the original unloaded tap voltage?",
    "variables": [
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Original upper resistance, positive"
      },
      {
        "name": "B",
        "unit": "ohm",
        "meaning": "Lower resistance, positive"
      },
      {
        "name": "L",
        "unit": "ohm",
        "meaning": "Finite recorder input resistance, positive"
      }
    ],
    "quantity": "Upper trim resistance",
    "unit": "ohm",
    "expected": "R*L/B",
    "derivation": [
      "At the original tap voltage the current in each original resistor has its old value. The new upper path must supply exactly the added recorder current.",
      "The old drop across R divided by the tap voltage is R/B. Call the added upper resistance X.",
      "Equal added currents give the upper drop divided by X equal to the tap voltage divided by L. The nonzero tap voltage cancels."
    ],
    "check": "A recorder with very high input resistance needs a trim branch approaching an open circuit. Restoring the tap voltage still increases the source current for any finite L.",
    "positive": "RBL",
    "hint": "At the target voltage, which original currents have changed? Compare the two added branch currents using their actual voltage drops.",
    "errors": [
      {
        "expression": "B*L/R",
        "why": "This inverts the drop ratio. The larger upper voltage needs a larger trim resistance than L to pass the same current, whenever R exceeds B."
      },
      {
        "expression": "R*L/(B+L)",
        "why": "That is the required equivalent upper resistance after trimming. The upper resistor R already remains in place, so its parallel partner must have a higher resistance."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 4000,
          "B": 1500,
          "L": 6500
        },
        "result": 17333.333333333332
      },
      {
        "values": {
          "R": 820,
          "B": 2200,
          "L": 15000
        },
        "result": 5590.909090909091
      }
    ],
    "edition": "a077e4ee11b7"
  },
  {
    "course": "circuits",
    "week": "03",
    "title": "Holding a bridge at a nonzero imbalance",
    "prompt": "A DC bridge has a top rail at V above ground. On the left, two equal resistors R connect the rail to ground with midpoint a. On the right the upper resistor is R, the lower is S and their midpoint is b. A leakage resistance L connects a to b. An ideal floating source in parallel with L holds a exactly E above b. Find the signed current supplied by that source from b to a. No other branches are present. All sources can absorb or deliver power.",
    "variables": [
      {
        "name": "V",
        "unit": "V",
        "meaning": "Bridge excitation, strictly positive"
      },
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Each of the three equal resistances, strictly positive"
      },
      {
        "name": "S",
        "unit": "ohm",
        "meaning": "Lower right resistance, strictly positive"
      },
      {
        "name": "L",
        "unit": "ohm",
        "meaning": "Resistance directly between a and b, strictly positive"
      },
      {
        "name": "E",
        "unit": "V",
        "meaning": "Required voltage of a above b, strictly positive"
      }
    ],
    "quantity": "Current through the floating source from b to a",
    "unit": "A",
    "expected": "(2*E*(R+S)-V*(R-S))/(R*(R+3*S))+E/L",
    "derivation": [
      "Current through either branch joining a to b appears with opposite signs in the two node balances. The supernode therefore includes only the four external arms and the imposed voltage constraint.",
      "Substitute the voltage constraint into the external balance and solve for the left midpoint potential. Leakage changes no midpoint voltage while the ideal source holds E.",
      "At node a the source must supply both the net outgoing arm current and the leakage toward b. If the result is negative, current actually enters the source at a."
    ],
    "stepMath": [
      "\\frac{V_a-V}{R}+\\frac{V_a}{R}+\\frac{V_b-V}{R}+\\frac{V_b}{S}=0,\\qquad V_b=V_a-E",
      "V_a=\\frac{2VS+E(R+S)}{R+3S}",
      "I_{b\\to a}=\\frac{2V_a-V}{R}+\\frac{E}{L}"
    ],
    "check": "With equal lower resistances, the bridge is balanced before the floating source is connected. Maintaining E then requires E/R in the four arms combined plus E/L through the direct leakage.",
    "positive": "VRSLE",
    "hint": "Combine a and b into one supernode. Which current disappears from that balance but returns when you isolate a alone?",
    "errors": [
      {
        "expression": "(2*E*(R+S)-V*(R-S))/(R*(R+3*S))",
        "why": "The leakage branch stays inside the supernode and drops out of its voltage balance. It still draws current from the source at a."
      },
      {
        "expression": "(2*E*(R+S)-V*(R-S))/(R*(R+3*S))-E/L",
        "why": "The leakage current runs from a to b because a is higher. The source has to supply this current in addition to the outward current in the two left arms."
      }
    ],
    "samples": [
      {
        "values": {
          "V": 8,
          "R": 4000,
          "S": 2000,
          "L": 6000,
          "E": 0.5
        },
        "result": -0.00016666666666666672
      },
      {
        "values": {
          "V": 5,
          "R": 2200,
          "S": 3300,
          "L": 8200,
          "E": 0.35
        },
        "result": 0.00039392259625075585
      }
    ],
    "edition": "3fb286e67267"
  },
  {
    "course": "circuits",
    "week": "04",
    "title": "Maximum load power from an active port",
    "prompt": "A DC excitation V feeds an output terminal through a resistor R. A shunt resistor r connects the terminal to ground. A controlled current source also injects gv from ground into the terminal, where v is the terminal voltage. Connect an adjustable positive load resistance from the same terminal to ground. Assume ideal linear operation and 0 < g < 1/R + 1/r. Find the largest power delivered to the adjustable load.",
    "variables": [
      {
        "name": "V",
        "unit": "V",
        "meaning": "Independent excitation above ground, strictly positive"
      },
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Series resistance, strictly positive"
      },
      {
        "name": "r",
        "unit": "ohm",
        "meaning": "Fixed shunt resistance, strictly positive"
      },
      {
        "name": "g",
        "unit": "S",
        "meaning": "Controlled source transconductance, strictly positive"
      }
    ],
    "quantity": "Maximum power in the adjustable load",
    "unit": "W",
    "expected": "V^2/(4*R^2*(1/R+1/r-g))",
    "derivation": [
      "The feed and controlled source inject current. The fixed shunt removes some of it. Collect the voltage-dependent terms in the current available to the load.",
      "The assumed bound makes G positive. The source therefore has equivalent resistance 1/G and open-circuit voltage V/(RG). The controlled source stays active in this equivalent.",
      "The power curve is concave. Its maximum occurs at half the open-circuit voltage. The corresponding positive load resistance is 1/G, so the maximizing point is attainable."
    ],
    "stepMath": [
      "i_L=\\frac{V-v}{R}+gv-\\frac{v}{r}=\\frac VR-Gv,\\qquad G=\\frac1R+\\frac1r-g",
      "P_L=vi_L=\\frac VR v-Gv^2",
      "v_*=\\frac{V}{2RG},\\qquad i_{L,*}=\\frac{V}{2R}"
    ],
    "check": "Taking g to zero leaves the familiar passive shunted source. If the shunt resistance then grows without bound, the maximum becomes V²/(4R). A real controlled source would also have finite operating limits.",
    "positive": "VRrg",
    "hint": "Write the current available to the load as an affine function of terminal voltage. Does the controlled source increase or reduce the output conductance?",
    "errors": [
      {
        "expression": "V^2/(4*R^2*(1/R+1/r))",
        "why": "This opens the controlled source during the resistance test. A test voltage at the port still drives that source even with the independent excitation set to zero."
      },
      {
        "expression": "V^2/(4*R^2*(1/R+1/r+g))",
        "why": "The controlled source injects current into the port as its voltage rises. Treating it as another outward shunt current gives the opposite sign."
      }
    ],
    "samples": [
      {
        "values": {
          "V": 6,
          "R": 1500,
          "r": 3000,
          "g": 0.00025
        },
        "result": 0.005333333333333333
      },
      {
        "values": {
          "V": 12,
          "R": 820,
          "r": 1500,
          "g": 0.0006
        },
        "result": 0.04162683851870124
      }
    ],
    "edition": "5d79b9d76586"
  },
  {
    "course": "circuits",
    "week": "05",
    "title": "Current sharing during a finite pulse",
    "prompt": "Two ideal uncoupled inductors L and M are in parallel throughout a finite voltage pulse. Take each branch current as positive from the upper node to the lower node. A source increases their total current by d. Starting from branch currents u and v, what is the final current in L minus that in M? The common voltage stays bounded.",
    "variables": [
      {
        "name": "L",
        "unit": "H",
        "meaning": "Inductance of the first branch, positive"
      },
      {
        "name": "M",
        "unit": "H",
        "meaning": "Inductance of the second branch, positive"
      },
      {
        "name": "u",
        "unit": "A",
        "meaning": "Signed initial current in L, positive downward"
      },
      {
        "name": "v",
        "unit": "A",
        "meaning": "Signed initial current in M, positive downward"
      },
      {
        "name": "d",
        "unit": "A",
        "meaning": "Positive change in total downward current"
      }
    ],
    "quantity": "Final branch current difference",
    "unit": "A",
    "expected": "u-v+d*(M-L)/(L+M)",
    "derivation": [
      "Use the same voltage polarity and current direction for both branches. Their voltage integrals agree because the branches share both nodes.",
      "Write the current changes as x in L and y in M. The pulse gives Lx = My and the source gives x + y = d.",
      "Solving yields x = Md/(L + M) and y = Ld/(L + M). Add the initial difference to x − y."
    ],
    "check": "Equal inductances receive equal current increments, so any initial difference survives. With unequal inductances the smaller inductance takes the larger increment.",
    "positive": "LMd",
    "hint": "Call the voltage integral over the pulse a single unknown. What does each branch gain from that same integral?",
    "errors": [
      {
        "expression": "u-v+d*(L-M)/(L+M)",
        "why": "In a common voltage pulse the current increment scales inversely with inductance. The larger inductor should change its current more slowly."
      },
      {
        "expression": "(u+v+d)*(M-L)/(L+M)",
        "why": "This repartitions the full final current. Equal voltage integrals fix the changes in current. They do not erase a preexisting imbalance."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.08,
          "M": 0.12,
          "u": 0.3,
          "v": -0.15,
          "d": 0.6
        },
        "result": 0.57
      },
      {
        "values": {
          "L": 0.045,
          "M": 0.015,
          "u": -0.2,
          "v": 0.85,
          "d": 0.4
        },
        "result": -1.25
      }
    ],
    "edition": "4cb46e6c915c"
  },
  {
    "course": "circuits",
    "week": "06",
    "title": "Recover a node voltage disturbed by sampling",
    "prompt": "An isolated sensor capacitor C starts at unknown voltage U. A sampling capacitor H starts at known voltage W. Both lower plates are grounded. A switch joins their upper plates through a finite resistor, with no other current paths. At the sampling instant, a known fraction f of the initial signed voltage difference remains and the sampling capacitor reads V. Find the sensor voltage U just before connection. Use ideal capacitors and neglect switch charge injection.",
    "variables": [
      {
        "name": "C",
        "unit": "F",
        "meaning": "Sensor capacitance, strictly positive"
      },
      {
        "name": "H",
        "unit": "F",
        "meaning": "Sampling capacitance, strictly positive"
      },
      {
        "name": "W",
        "unit": "V",
        "meaning": "Signed initial sampling voltage"
      },
      {
        "name": "V",
        "unit": "V",
        "meaning": "Signed measured sampling voltage"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Remaining fraction of the initial voltage difference, strictly positive and below one"
      }
    ],
    "quantity": "Initial sensor capacitor voltage",
    "unit": "V",
    "expected": "W+(C+H)*(V-W)/(C*(1-f))",
    "derivation": [
      "A current i from sensor to sampler lowers the sensor voltage and raises the sampler voltage. Label the joining resistance R. The difference decays as one exponential, even with two capacitors.",
      "Call the sensor voltage at sampling S. The remaining difference S − V is f times the initial difference.",
      "The resistor transfers charge between the upper plates without removing it from their combined system. Balance the initial and sampled charges.",
      "Substitute for S and collect the voltage changes from W. Charge sharing and finite time both reduce the observed fraction of the initial voltage difference."
    ],
    "stepMath": [
      "\\frac{d}{dt}(v_C-v_H)=-i(1/C+1/H),\\qquad i=\\frac{v_C-v_H}{R}",
      "S=V+f(U-W)",
      "CU+HW=CS+HV",
      "C(1-f)(U-W)=(C+H)(V-W)"
    ],
    "check": "With H very small compared with C and f near zero, the reading approaches the original sensor voltage. As f approaches one, the sampler has moved very little and errors in V are strongly amplified.",
    "positive": "CHf",
    "hint": "The voltage difference decays while total charge on the connected upper plates is conserved. What does that imply about the sensor voltage at the sampling instant?",
    "errors": [
      {
        "expression": "W+(V-W)/(1-f)",
        "why": "This assumes a sensor voltage held by a stiff source. The isolated sensor capacitor loses or gains charge during the measurement."
      },
      {
        "expression": "W+(C+H)*(V-W)/C",
        "why": "This recovers the starting voltage only after full charge sharing. The nonzero difference left at the sampling instant reduces the observed change."
      }
    ],
    "samples": [
      {
        "values": {
          "C": 8e-9,
          "H": 2e-9,
          "W": 0.4,
          "V": 1.68,
          "f": 0.2
        },
        "result": 2.4000000000000417
      },
      {
        "values": {
          "C": 4.7e-9,
          "H": 1e-9,
          "W": 3.1,
          "V": 2.2,
          "f": 0.32
        },
        "result": 1.4948685857321482
      }
    ],
    "edition": "25ed781dd46f"
  },
  {
    "course": "circuits",
    "week": "07",
    "title": "Find series loss without knowing the capacitance",
    "prompt": "A series RLC loop rings freely at damped angular frequency a. A known resistance r is added in series and the second free response rings at damped angular frequency b. The inductance L and capacitance are constant, but the capacitance has not been measured. Assume ideal linear elements apart from the positive series resistances. Take a > b > 0 and 4L²(a² − b²) > r². Recover the original total series resistance.",
    "variables": [
      {
        "name": "a",
        "unit": "rad/s",
        "meaning": "First damped angular frequency, strictly positive"
      },
      {
        "name": "b",
        "unit": "rad/s",
        "meaning": "Second damped angular frequency, strictly positive"
      },
      {
        "name": "r",
        "unit": "ohm",
        "meaning": "Added series resistance, strictly positive"
      },
      {
        "name": "L",
        "unit": "H",
        "meaning": "Known inductance, strictly positive"
      }
    ],
    "quantity": "Original series resistance",
    "unit": "ohm",
    "expected": "(4*L^2*(a^2-b^2)-r^2)/(2*r)",
    "derivation": [
      "For the first loop, the decay rate is R/(2L). It subtracts in quadrature from the undamped angular frequency to give the observed oscillation rate.",
      "The added resistance changes the decay rate but leaves 1/(LC) unchanged. Subtract the squared frequencies so that common term cancels.",
      "The remaining difference of squares is linear in R. Remove the contribution of the test resistor squared before dividing by twice r."
    ],
    "stepMath": [
      "a^2=\\frac1{LC}-\\left(\\frac{R}{2L}\\right)^2",
      "4L^2(a^2-b^2)=(R+r)^2-R^2",
      "2rR=4L^2(a^2-b^2)-r^2"
    ],
    "check": "If the difference of measured squared frequencies just equals r²/(4L²), the inferred original resistance tends to zero. A smaller difference would contradict this passive fixed-L, fixed-C model.",
    "positive": "abrL",
    "hint": "Write both damped frequencies in terms of one undamped frequency. Which subtraction removes the unknown capacitance?",
    "errors": [
      {
        "expression": "2*L^2*(a^2-b^2)/r",
        "why": "This drops the square of the added resistance. That contribution remains even if the original resistance is zero."
      },
      {
        "expression": "(4*L^2*(a-b)^2-r^2)/(2*r)",
        "why": "The difference of the squared frequencies cancels the natural frequency term. Squaring the difference of the two readings changes that operation."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 4000,
          "b": 3500,
          "r": 18,
          "L": 0.01
        },
        "result": 32.66666666666667
      },
      {
        "values": {
          "a": 1200,
          "b": 1100,
          "r": 12,
          "L": 0.03
        },
        "result": 28.5
      }
    ],
    "edition": "ac554fe5d425"
  },
  {
    "course": "circuits",
    "week": "08",
    "title": "Infer inductance from two wattmeter readings",
    "prompt": "A stationary coil behaves as a constant positive resistance in series with an ideal positive inductance. Separate steady sinusoidal tests use the same RMS terminal voltage V at angular frequencies w and 2w. The wattmeter reads mean real power P at w and D at 2w, with P > D > P/4. No other losses or loads are present. Find the square of the coil inductance without a phase measurement.",
    "variables": [
      {
        "name": "V",
        "unit": "V",
        "meaning": "Terminal RMS voltage, strictly positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Lower angular frequency, strictly positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Real power at the lower frequency, strictly positive"
      },
      {
        "name": "D",
        "unit": "W",
        "meaning": "Real power at twice the frequency, strictly positive"
      }
    ],
    "quantity": "Squared inductance",
    "unit": "H^2",
    "expected": "V^4*(4/P-1/D)*(1/D-1/P)/(9*w^2)",
    "derivation": [
      "Call the resistance R and inductance L. The magnitude of the series impedance sets RMS current. Multiply the squared current by R to get the real power.",
      "Invert both readings. The resistive term stays fixed and the other term quadruples, so four times the first equation minus the second isolates R.",
      "Subtract the first inverted reading from the second to remove the common resistance term. Substitute the inferred R to obtain the square directly."
    ],
    "stepMath": [
      "P=\\frac{V^2R}{R^2+w^2L^2},\\qquad D=\\frac{V^2R}{R^2+4w^2L^2}",
      "\\frac{V^2}{P}=R+\\frac{w^2 L^2}{R},\\qquad 3R=V^2\\left(\\frac4P-\\frac1D\\right)",
      "3w^2L^2=RV^2\\left(\\frac1D-\\frac1P\\right)"
    ],
    "check": "Equal readings would imply a purely resistive coil in this model. As the higher-frequency power falls toward P/4 at fixed P, the inferred resistance approaches zero. Readings outside these limits cannot fit a passive series coil.",
    "positive": "VwPD",
    "hint": "Only the resistance consumes mean power. Try plotting reciprocal real power against squared frequency for a fixed RMS voltage.",
    "errors": [
      {
        "expression": "V^4*(4/P-1/D)*(1/D-1/P)/(36*w^2)",
        "why": "This uses V as a peak amplitude. V is already an RMS voltage, and its square enters both the resistance estimate and the final subtraction."
      },
      {
        "expression": "V^4*(4/P-1/D)*(1/D-1/P)/(3*w^2)",
        "why": "After finding R, subtract the squared angular frequencies. Their difference is three times w². Using the square of their spacing loses that factor."
      }
    ],
    "samples": [
      {
        "values": {
          "V": 12,
          "w": 1000,
          "P": 12,
          "D": 4.8
        },
        "result": 0.000036
      },
      {
        "values": {
          "V": 6,
          "w": 300,
          "P": 2.4,
          "D": 1.5
        },
        "result": 0.0004000000000000003
      }
    ],
    "edition": "15005f0ddca2"
  },
  {
    "course": "circuits",
    "week": "09",
    "title": "What an unbuffered second filter costs",
    "prompt": "An ideal sinusoidal source drives resistance R to node 1 and then resistance S to node 2. Capacitances C and D connect nodes 1 and 2 respectively to ground. There is no buffer and no other load. For nonzero input at angular frequency w, find the mean square voltage at node 2 divided by the source mean square voltage in steady state.",
    "variables": [
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "First series resistance, positive"
      },
      {
        "name": "S",
        "unit": "ohm",
        "meaning": "Second series resistance, positive"
      },
      {
        "name": "C",
        "unit": "F",
        "meaning": "First shunt capacitance, positive"
      },
      {
        "name": "D",
        "unit": "F",
        "meaning": "Second shunt capacitance, positive"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Angular frequency in radians per second, positive"
      }
    ],
    "quantity": "Mean square voltage ratio",
    "unit": "1",
    "expected": "1/((1-w^2*R*S*C*D)^2+w^2*(R*C+R*D+S*D)^2)",
    "derivation": [
      "Write A and B for the node voltage phasors and j for the imaginary unit. The current through S supplies D, giving A = (1 + jwSD)B.",
      "The current through R supplies both capacitors. Source voltage is A + jwR(CA + DB). Substitute A to find the source-to-output ratio 1 − w²RSCD + jw(RC + RD + SD).",
      "Mean square voltage scales with squared phasor magnitude. Invert the sum of the squared real and imaginary parts. The imaginary part is strictly positive."
    ],
    "check": "In the low-frequency limit both capacitors draw negligible current and the ratio tends to one. Far above both poles, multiplying frequency by ten divides this mean square ratio by about 10,000.",
    "positive": "RSCDw",
    "hint": "Start with the output phasor. Work backward to the first node, then add both capacitor currents to find the drop across the first resistor.",
    "errors": [
      {
        "expression": "1/((1+w^2*R^2*C^2)*(1+w^2*S^2*D^2))",
        "why": "This multiplies isolated stage gains. Without a buffer the current through the first resistor also supplies the second capacitor. That adds a term to the imaginary part."
      },
      {
        "expression": "1/((1+w^2*R*S*C*D)^2+w^2*(R*C+R*D+S*D)^2)",
        "why": "The two capacitor factors each introduce the imaginary unit. Their product contributes a negative real term before you square the magnitude."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 1000,
          "S": 2400,
          "C": 0.000001,
          "D": 2e-7,
          "w": 600
        },
        "result": 0.5881232600961472
      },
      {
        "values": {
          "R": 470,
          "S": 1300,
          "C": 4e-7,
          "D": 0.000002,
          "w": 8200
        },
        "result": 0.0005128203748650618
      }
    ],
    "edition": "e2b3bd20ce64"
  },
  {
    "course": "circuits",
    "week": "10",
    "title": "Break-even loss during a freewheel interval",
    "prompt": "A current controller imposes the same positive current ramp from B down to A over time T in two model paths, with B > A. A conducting diode drops U + ri. A fully enhanced switch drops Ri and dissipates an additional fixed energy E per interval. Neglect all other losses. Assume 2E < U(A + B)T. What switch resistance R gives exactly the same interval loss as the diode?",
    "variables": [
      {
        "name": "B",
        "unit": "A",
        "meaning": "Starting current, strictly positive"
      },
      {
        "name": "A",
        "unit": "A",
        "meaning": "Ending current, strictly positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Ramp duration, strictly positive"
      },
      {
        "name": "U",
        "unit": "V",
        "meaning": "Fixed part of the diode drop, strictly positive"
      },
      {
        "name": "r",
        "unit": "ohm",
        "meaning": "Slope of the diode voltage against current, strictly positive"
      },
      {
        "name": "E",
        "unit": "J",
        "meaning": "Extra switching energy per interval, strictly positive"
      }
    ],
    "quantity": "Break-even switch resistance",
    "unit": "ohm",
    "expected": "r+3*(U*(A+B)/2-E/T)/(A^2+A*B+B^2)",
    "derivation": [
      "The ramp spends equal time in equal current ranges. Integrate over current from A to B to get its first two time averages.",
      "Multiply each drop by the instantaneous current. Add the fixed energy only to the switch path, once per interval.",
      "Set the two energies equal and divide by the duration. The added switching energy leaves less power available for resistive loss."
    ],
    "stepMath": [
      "\\bar i=\\frac{A+B}{2},\\qquad \\overline{i^2}=\\frac{1}{B-A}\\int_A^B i^2\\,di=\\frac{A^2+AB+B^2}{3}",
      "E_d=T(U\\bar i+r\\overline{i^2}),\\qquad E_s=TR\\overline{i^2}+E",
      "(R-r)\\overline{i^2}=U\\bar i-E/T"
    ],
    "check": "In the limit of a flat trace at current A, the result reduces to r + U/A − E/(TA²). Multiplying by TA² and restoring E gives the diode energy for that constant current.",
    "positive": "BATUrE",
    "hint": "The diode’s constant drop and the two resistances weight the current trace differently. Which terms use the mean current, and which use its mean square?",
    "errors": [
      {
        "expression": "r+4*(U*(A+B)/2-E/T)/(A+B)^2",
        "why": "The square of the average misses the heating caused by ripple. Average the instantaneous squared current over this ramp."
      },
      {
        "expression": "r+3*U*(A+B)/(A^2+A*B+B^2)/2",
        "why": "The switch pays the fixed energy cost on each interval. Subtract that cost from the energy available for switch conduction before solving for R."
      }
    ],
    "samples": [
      {
        "values": {
          "B": 4,
          "A": 1,
          "T": 0.000025,
          "U": 0.6,
          "r": 0.018,
          "E": 0.000005
        },
        "result": 0.20371428571428568
      },
      {
        "values": {
          "B": 12,
          "A": 6,
          "T": 0.00008,
          "U": 0.48,
          "r": 0.008,
          "E": 0.00012
        },
        "result": 0.04157142857142858
      }
    ],
    "edition": "87f21495cb69"
  },
  {
    "course": "circuits",
    "week": "11",
    "title": "Residual offset after matching the input resistances",
    "prompt": "At zero signal an amplifier’s plus input connects to ground through the parallel equivalent of R and F. Its minus input connects to ground through R and to the output through F. Bias currents p and n flow into the plus and minus terminals respectively. The output equals A times the plus voltage minus A times the minus voltage. Assume linear DC operation, ideal output drive, no other input currents and no intrinsic offset voltage. Find the signed output due to the bias currents.",
    "variables": [
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Resistance from minus input to ground, strictly positive"
      },
      {
        "name": "F",
        "unit": "ohm",
        "meaning": "Feedback resistance, strictly positive"
      },
      {
        "name": "p",
        "unit": "A",
        "meaning": "Current into the plus input, strictly positive"
      },
      {
        "name": "n",
        "unit": "A",
        "meaning": "Current into the minus input, strictly positive"
      },
      {
        "name": "A",
        "unit": "1",
        "meaning": "Finite open-loop voltage gain, strictly positive"
      }
    ],
    "quantity": "Zero-signal output voltage",
    "unit": "V",
    "expected": "A*R*F*(n-p)/(R+F+A*R)",
    "derivation": [
      "Both inputs see the same resistance to ground when the output is held at zero. Current drawn into the plus terminal therefore makes its voltage negative.",
      "At the minus input the output divider contributes a fraction of the output. Current n pulls this node down by the same resistance factor.",
      "Substitute both node voltages into the finite-gain law. Matching cancels the common bias component. The remaining difference drives the closed loop."
    ],
    "stepMath": [
      "s=\\frac{RF}{R+F},\\qquad v_+=-sp",
      "\\frac{v_o-v_-}{F}=\\frac{v_-}{R}+n,\\qquad v_-=\\frac{R}{R+F}v_o-sn",
      "\\left(1+\\frac{AR}{R+F}\\right)v_o=As(n-p)"
    ],
    "check": "Equal bias currents give zero output for any positive gain. As A grows very large, the output approaches F(n − p), positive when the minus terminal draws more current.",
    "positive": "RFpnA",
    "hint": "With the output temporarily held at zero, which input drops further below ground? Then let the output move and include the fraction fed back through the divider.",
    "errors": [
      {
        "expression": "F*(n-p)",
        "why": "This assumes infinite gain and equal input voltages. The stated finite gain needs a nonzero input difference to sustain a nonzero output."
      },
      {
        "expression": "A*R*F*(n+p)/(R+F+A*R)",
        "why": "Each current pulls its own node downward. The amplifier responds to the difference of those two node voltages, so common bias cancels."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 10000,
          "F": 90000,
          "p": 8e-8,
          "n": 1.05e-7,
          "A": 8000
        },
        "result": 0.002247191011235955
      },
      {
        "values": {
          "R": 2200,
          "F": 22000,
          "p": 3.5e-7,
          "n": 3e-7,
          "A": 3200
        },
        "result": -0.001096231703519153
      }
    ],
    "edition": "a9f78476729c"
  },
  {
    "course": "circuits",
    "week": "12",
    "title": "A leakage path survives a bridge tare",
    "prompt": "Four equal arms R form two dividers across an ideal excitation E, positive at the top. A permanent leakage resistance L connects the left midpoint to the grounded lower rail. A high-impedance meter reads right midpoint minus left and subtracts its initial reading. Only the upper-left arm then rises to R(1 + x). Find the exact signed change shown.",
    "variables": [
      {
        "name": "E",
        "unit": "V",
        "meaning": "Top rail voltage above ground, positive"
      },
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Nominal resistance of each arm, positive"
      },
      {
        "name": "L",
        "unit": "ohm",
        "meaning": "Leakage resistance, finite and positive"
      },
      {
        "name": "x",
        "unit": "1",
        "meaning": "Fractional resistance increase, positive"
      }
    ],
    "quantity": "Tared differential voltage",
    "unit": "V",
    "expected": "E*L/(R+2*L)-E*L/(R*(1+x)+L*(2+x))",
    "derivation": [
      "The lower-left arm and leakage path combine to RL/(R + L). The right divider remains at E/2 and therefore cancels from the change.",
      "The initial left midpoint is EL/(R + 2L). The altered upper resistance reduces that midpoint to EL/[R(1 + x) + L(2 + x)].",
      "The meter subtracts the left midpoint from the right. Its change is the old left voltage minus the new one. Both divider denominators are positive."
    ],
    "check": "As the leakage resistance tends to zero, the left midpoint stays at ground for either upper resistance. A tare can remove a fixed offset and still leave almost no response.",
    "positive": "ERLx",
    "hint": "Which midpoint stays fixed? Evaluate the other midpoint twice, once for each value of the upper-left resistance.",
    "errors": [
      {
        "expression": "E/2-E*L/(R*(1+x)+L*(2+x))",
        "why": "This is the final differential voltage before the stored tare is removed. Leakage made the initial differential voltage nonzero."
      },
      {
        "expression": "E*x/(2*(2+x))",
        "why": "This assumes an open leakage path. Taring removes the initial offset but leaves the lower-left arm in parallel with a finite resistance."
      }
    ],
    "samples": [
      {
        "values": {
          "E": 5,
          "R": 350,
          "L": 900,
          "x": 0.012
        },
        "result": 0.014501315860143027
      },
      {
        "values": {
          "E": 3.3,
          "R": 120,
          "L": 260,
          "x": 0.001
        },
        "result": 0.0007955237515224756
      }
    ],
    "edition": "e2ffe4518f17"
  },
  {
    "course": "circuits",
    "week": "13",
    "title": "How much travel can one code conceal?",
    "prompt": "A displacement channel gives voltage ax + b at positive travel x. The unknown constant slope a can lie anywhere from g to h with h > g, and the independent offset b anywhere from −e to +e. An ideal converter spans 0 to V in N equal bins numbered from zero. Each bin includes its lower edge and excludes its upper edge. For an interior code k, with kV/N > e, find the width of the interval of possible travel, measured from its minimum to its least upper bound.",
    "variables": [
      {
        "name": "g",
        "unit": "V/m",
        "meaning": "Low slope bound, strictly positive"
      },
      {
        "name": "h",
        "unit": "V/m",
        "meaning": "High slope bound, strictly positive"
      },
      {
        "name": "e",
        "unit": "V",
        "meaning": "Offset magnitude bound, strictly positive"
      },
      {
        "name": "V",
        "unit": "V",
        "meaning": "Full-scale span, strictly positive"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Integer bin count, strictly positive and at least three"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Interior integer code, strictly positive and at most N − 2"
      }
    ],
    "quantity": "Width of the possible travel interval",
    "unit": "m",
    "expected": "((k+1)*V/N+e)/g-(k*V/N-e)/h",
    "derivation": [
      "An interior code supplies an interval for the input voltage. Its high edge can be approached from below but cannot produce this code.",
      "At the low edge the largest positive offset leaves the smallest voltage attributable to travel. The given bound keeps it positive, so the steepest slope produces the least travel.",
      "Approach the high edge with the most negative offset and the shallowest slope. Subtract the low endpoint to obtain the full spread allowed by a single reading."
    ],
    "stepMath": [
      "\\frac{kV}{N}\\le ax+b<\\frac{(k+1)V}{N}",
      "x_{\\min}=\\frac{kV/N-e}{h}",
      "\\sup x=\\frac{(k+1)V/N+e}{g},\\qquad W=\\sup x-x_{\\min}"
    ],
    "check": "If the slopes converge and offset uncertainty vanishes, the width becomes one code step divided by the common sensitivity. With unequal slopes, uncertainty grows as the code rises.",
    "positive": "gheVNk",
    "hint": "Invert the two code edges separately. With a positive numerator, which slope makes the inferred displacement smallest?",
    "errors": [
      {
        "expression": "(V/N+2*e)/g",
        "why": "The shallowest slope gives the widest interval at one fixed slope. Across possible calibrations the steepest slope lowers the minimum still further."
      },
      {
        "expression": "((k+1)*V/N+e)/g-(k*V/N+e)/h",
        "why": "This uses the same negative offset for both extremes. At the low edge a positive offset allows less travel to produce the observed voltage."
      }
    ],
    "samples": [
      {
        "values": {
          "g": 90,
          "h": 105,
          "e": 0.001,
          "V": 3.3,
          "N": 1024,
          "k": 460
        },
        "result": 0.00240949280753968
      },
      {
        "values": {
          "g": 240,
          "h": 248,
          "e": 0.003,
          "V": 5,
          "N": 4096,
          "k": 105
        },
        "result": 0.000046910702284946176
      }
    ],
    "edition": "9a7c381d51a0"
  },
  {
    "course": "circuits",
    "week": "14",
    "title": "Place the reference for an asymmetric force range",
    "prompt": "A bridge gives differential input sF + b at signed force F from −P to +Q. The unknown zero error b lies between −d and +d. A linear amplifier produces A + G(sF + b), with freely adjustable reference A and positive gain G. Its output must always stay between L + h and U − h, endpoints allowed. Take U > L + 2h and assume no other limits. Which reference A permits the largest possible gain over all these forces and errors?",
    "variables": [
      {
        "name": "s",
        "unit": "V/N",
        "meaning": "Bridge sensitivity, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Magnitude of the negative force limit, strictly positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Positive force limit, strictly positive"
      },
      {
        "name": "d",
        "unit": "V",
        "meaning": "Input zero error bound, strictly positive"
      },
      {
        "name": "L",
        "unit": "V",
        "meaning": "Signed lower output rail"
      },
      {
        "name": "U",
        "unit": "V",
        "meaning": "Signed upper output rail"
      },
      {
        "name": "h",
        "unit": "V",
        "meaning": "Required headroom at each rail, strictly positive"
      }
    ],
    "quantity": "Reference voltage for maximum gain",
    "unit": "V",
    "expected": "L+h+(s*P+d)*(U-L-2*h)/(s*(P+Q)+2*d)",
    "derivation": [
      "Positive gain preserves the order of the input extremes. A negative zero error extends the negative reach and a positive error extends the positive reach.",
      "The input span times the gain cannot exceed the usable output span. The free reference can align the lower endpoints, so this bound can actually be reached.",
      "At that gain the two spans are equal. Anchor the negative extreme at the lower allowed output and solve for the reference."
    ],
    "stepMath": [
      "v_{\\min}=-(sP+d),\\qquad v_{\\max}=sQ+d",
      "G_*=\\frac{U-L-2h}{s(P+Q)+2d}",
      "A-G_*(sP+d)=L+h"
    ],
    "check": "For equal positive and negative force limits the optimum reference is midway between the rails. Greater required negative force needs more room below the reference, shifting it upward.",
    "positive": "sPQdh",
    "hint": "Find the extreme input signals including the zero error. If one output endpoint still had room, could a shift in reference and a small gain increase use it?",
    "errors": [
      {
        "expression": "(L+U)/2",
        "why": "The rail midpoint leaves equal room for the two directions. A force range with unequal reaches requires unequal shares of the output span."
      },
      {
        "expression": "L+h+s*P*(U-L-2*h)/(s*(P+Q))",
        "why": "This fits the nominal bridge endpoints only. The input error extends both reaches and changes how much of the usable span each needs."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 0.000015,
          "P": 200,
          "Q": 700,
          "d": 0.00032,
          "L": 0,
          "U": 3.3,
          "h": 0.15
        },
        "result": 0.854384724186704
      },
      {
        "values": {
          "s": 0.000004,
          "P": 1500,
          "Q": 500,
          "d": 0.00009,
          "L": -5,
          "U": 5,
          "h": 0.25
        },
        "result": 2.3227383863080684
      }
    ],
    "edition": "685e73637712"
  }
] satisfies Application[]
