import type {Application} from '../check'

export default [
  {
    "course": "fluids",
    "week": "03",
    "title": "Separate two equal floats",
    "prompt": "Two rigid rectangular floats with vertical sides and identical lengths form one level platform. They initially touch side by side. A massless spacer opens a clear gap s between their inner faces, symmetrically about the longitudinal roll axis. Draft d and overall mass-center height stay fixed. In still liquid of uniform density, find the change in initial transverse metacentric height.",
    "variables": [
      {
        "name": "b",
        "unit": "m",
        "meaning": "Width of each float, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Common draft, positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Final clear gap, positive"
      }
    ],
    "quantity": "Increase in metacentric height",
    "unit": "m",
    "expected": "s*(2*b+s)/(4*d)",
    "derivation": [
      "The height of the buoyancy center and the height of the mass center are unchanged. Only the waterplane second moment divided by displaced volume changes.",
      "Call the common length L. Each rectangle keeps its central waterplane moment, but its center moves from distance b/2 to (b + s)/2 from the roll axis.",
      "Multiply the increase in squared offset by total waterplane area 2bL. Divide by the two floats’ combined displaced volume 2bLd."
    ],
    "check": "Closing the gap removes this gain. Doubling the draft while holding the widths and gap fixed halves the gain because the same waterplane change acts over twice the displacement.",
    "positive": "bds",
    "hint": "For each waterplane rectangle, which part of the parallel-axis expression changes when its center moves sideways?",
    "errors": [
      {
        "expression": "s^2/(4*d)",
        "why": "This squares only the extra offset. Both float centers were already away from the roll axis when the inner walls touched. Subtract the old squared distance from the new one."
      },
      {
        "expression": "s*(2*b+s)/(2*d)",
        "why": "Both waterplane areas contribute to the moment, and both submerged hulls contribute to the displacement. Using the volume of one float doubles the result."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 0.45,
          "d": 0.22,
          "s": 0.24
        },
        "result": 0.3109090909090909
      },
      {
        "values": {
          "b": 1.1,
          "d": 0.65,
          "s": 0.075
        },
        "result": 0.065625
      }
    ],
    "edition": "03dde0d62bf6"
  },
  {
    "course": "fluids",
    "week": "06",
    "title": "Infer a flow split from the support force",
    "prompt": "A fixed horizontal manifold receives a steady incompressible flow Q along +x. It discharges uniform jets along +y and −y through equal areas A at ambient pressure. The support exerts signed force F along y on the manifold. There are no other external y forces on the manifold plus fluid. What fraction of Q exits along +y?",
    "variables": [
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "Total volume rate, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Area of each outlet, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Uniform fluid density, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Support force on the manifold, positive toward +y, with magnitude below rQ²/A"
      }
    ],
    "quantity": "Fraction exiting along +y",
    "unit": "1",
    "expected": "(1+F*A/(r*Q^2))/2",
    "derivation": [
      "Let the positive-side fraction be x. The two outward mass flow rates are rQx and rQ(1 − x). Their y velocities are Qx/A and −Q(1 − x)/A.",
      "The inlet carries no y momentum. The support balances the outgoing signed momentum rate, so F = (rQ²/A)[x² − (1 − x)²].",
      "The squares reduce to 2x − 1. The stated force bound places the inferred split strictly between zero and one."
    ],
    "check": "Equal outlet rates need no lateral support force. Reversing the sign of the measured force exchanges the two outlet shares.",
    "positive": "QAr",
    "hint": "Write the signed momentum rate at each outlet using that outlet’s own volume rate. Does the quadratic term survive subtraction?",
    "errors": [
      {
        "expression": "(1-F*A/(r*Q^2))/2",
        "why": "This treats F as the force exerted by the manifold on its support. The specified F acts on the manifold, so a positive reading supplies positive outgoing momentum."
      },
      {
        "expression": "(1+2*F*A/(r*Q^2))/2",
        "why": "Using the same speed Q/(2A) for both jets misses the change of exit speed as the flow split changes. Each outlet momentum rate is quadratic in its own flow."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 0.012,
          "A": 0.001,
          "r": 1000,
          "F": 38
        },
        "result": 0.6319444444444444
      },
      {
        "values": {
          "Q": 0.008,
          "A": 0.002,
          "r": 850,
          "F": -13
        },
        "result": 0.26102941176470584
      }
    ],
    "edition": "e33d2c28c0ad"
  },
  {
    "course": "fluids",
    "week": "10",
    "title": "Core speed between unlike boundary layers",
    "prompt": "At a channel section, a uniform core of thickness c and speed U separates two boundary layers of thickness a and b. The respective velocity ratios to U are 2x − x² and (3x − x³)/2, where x runs from 0 at each wall to 1 at the core, linearly in distance. The measured bulk mean speed is v. Find U for this two-dimensional section.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "First boundary layer thickness, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Second boundary layer thickness, positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Uniform core thickness, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive mean speed over the full height"
      }
    ],
    "quantity": "Core speed",
    "unit": "m/s",
    "expected": "v*(a+b+c)/(2*a/3+5*b/8+c)",
    "derivation": [
      "The full volume rate per unit span equals v(a + b + c). Integrate the actual profile over the same height.",
      "The first normalized profile averages 1 − 1/3 = 2/3. The second averages 3/4 − 1/8 = 5/8.",
      "The effective flowing height at speed U is 2a/3 + 5b/8 + c. It stays positive, so divide the measured rate per span by that height."
    ],
    "check": "The missing height is a/3 + 3b/8. The core must run faster than the bulk average, with the difference shrinking as c grows.",
    "positive": "abcv",
    "hint": "For unit span, replace each boundary layer with a narrower strip moving at U. How wide would each strip need to be?",
    "errors": [
      {
        "expression": "v*(a+b+c)/c",
        "why": "This treats both layers as stagnant. Each carries a nonzero volume rate even though the no-slip speed at its wall is zero."
      },
      {
        "expression": "v*(a+b+c)/(a/3+3*b/8+c)",
        "why": "These two fractions count the missing flow relative to a uniform profile. The denominator requires the part of each layer that actually carries flow."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.008,
          "b": 0.006,
          "c": 0.045,
          "v": 3.4
        },
        "result": 3.709090909090909
      },
      {
        "values": {
          "a": 0.02,
          "b": 0.005,
          "c": 0.01,
          "v": 0.7
        },
        "result": 0.925984251968504
      }
    ],
    "edition": "03d6959767f1"
  },
  {
    "course": "fluids",
    "week": "12",
    "title": "How does throttling alter available suction head?",
    "prompt": "A fixed-speed pump has head equal to shutoff head minus aQ² at volume rate Q. The combined static head demand is fixed, leaving excess shutoff head H. Suction and discharge losses are bQ² and cQ². Add dQ² only on discharge. With the inlet elevation, reservoir conditions, liquid density and vapor pressure fixed, find the change in available net positive suction head at the new steady flow, new minus old.",
    "variables": [
      {
        "name": "H",
        "unit": "m",
        "meaning": "Shutoff head minus static demand, positive"
      },
      {
        "name": "a",
        "unit": "s^2/m^5",
        "meaning": "Pump curve coefficient, positive"
      },
      {
        "name": "b",
        "unit": "s^2/m^5",
        "meaning": "Suction loss coefficient, positive"
      },
      {
        "name": "c",
        "unit": "s^2/m^5",
        "meaning": "Original discharge loss coefficient, positive"
      },
      {
        "name": "d",
        "unit": "s^2/m^5",
        "meaning": "Added discharge loss coefficient, positive"
      }
    ],
    "quantity": "Change in available suction head",
    "unit": "m",
    "expected": "H*b*d/((a+b+c)*(a+b+c+d))",
    "derivation": [
      "Operating flow follows from the intersection. The old squared flow is H/(a + b + c) and the new one is H/(a + b + c + d). Both denominators are positive.",
      "Available suction head equals a fixed upstream total head above the vapor reference minus suction loss. Only bQ² changes on that side.",
      "Subtract the new suction loss from the old one. The added resistance enters the result through the changed operating flow."
    ],
    "check": "If suction resistance tends to zero, this benefit disappears. The calculation says how available head changes. Required head can also depend on flow and would need a separate curve.",
    "positive": "Habcd",
    "hint": "Compare the two operating points in terms of squared flow. Which of the resistance coefficients actually belongs in the suction-side balance?",
    "errors": [
      {
        "expression": "H*b/(a+b+c+d)-H*b/(a+b+c)",
        "why": "This is the change in suction loss. A smaller loss leaves more total head available at the flange."
      },
      {
        "expression": "H*d/(a+b+c+d)",
        "why": "This is the new loss across the added discharge element. Upstream available head changes only through the losses between reservoir and suction flange."
      }
    ],
    "samples": [
      {
        "values": {
          "H": 9,
          "a": 25000,
          "b": 9000,
          "c": 16000,
          "d": 5000
        },
        "result": 0.14727272727272728
      },
      {
        "values": {
          "H": 22,
          "a": 40000,
          "b": 28000,
          "c": 52000,
          "d": 63000
        },
        "result": 1.7672131147540984
      }
    ],
    "edition": "5a4d112b9e78"
  }
] satisfies Application[]
