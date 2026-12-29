import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
