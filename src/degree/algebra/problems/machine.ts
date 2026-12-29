import type {Application} from '../check'

export default [
  {
    "course": "machine",
    "week": "03",
    "title": "Extra work in a stepped return spring",
    "prompt": "A guided compression spring has n active turns at mean diameter D followed in series by m turns at mean diameter 3D/2. Both sections use the same round wire of diameter d and shear modulus G. Neglect end and transition compliance, direct shear, coil contact and all losses. Use the linear close-coiled torsion model. Starting from compression x of the complete spring, how much positive work is needed to compress it a further distance y quasistatically?",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive integer turn count in the narrow section"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Positive integer turn count in the wider section"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Smaller mean diameter, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Wire diameter with 0 < d < D"
      },
      {
        "name": "G",
        "unit": "Pa",
        "meaning": "Positive shear modulus"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Positive installed compression"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Positive further compression"
      }
    ],
    "quantity": "Additional work",
    "unit": "J",
    "expected": "G*d^4*y*(2*x+y)/(2*D^3*(8*n+27*m))",
    "derivation": [
      "The same axial force passes through both sections. For a section of N active turns and mean diameter H, wire torsion gives compression per unit force 8NH³/(Gd⁴).",
      "Add the two compliances. The wider turns contribute 8m(3/2)³ = 27m to the dimensionless sum. The total compliance is D³(8n + 27m)/(Gd⁴).",
      "Divide the instantaneous total compression by this compliance to find force. Integrate that force from compression x to x + y. The initial preload supplies the term proportional to xy."
    ],
    "check": "At fixed total turn count, moving turns to the wider section increases compliance and reduces the work for a prescribed stroke.",
    "positive": "nmDdGxy",
    "hint": "Use a trial axial force to add the two compressions. What is the area under that force law between the installed and final positions?",
    "errors": [
      {
        "expression": "G*d^4*y^2/(2*D^3*(8*n+27*m))",
        "why": "This starts the integration at the unloaded length. The spring already pushes back at the start of the stroke."
      },
      {
        "expression": "G*d^4*y*(2*x+y)*(1/(8*n)+1/(27*m))/(2*D^3)",
        "why": "Adding the rates describes two parallel load paths. Here each section carries the same force while their compressions add."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 4,
          "m": 3,
          "D": 0.024,
          "d": 0.003,
          "G": 78000000000,
          "x": 0.004,
          "y": 0.008
        },
        "result": 0.2588495575221239
      },
      {
        "values": {
          "n": 7,
          "m": 2,
          "D": 0.04,
          "d": 0.004,
          "G": 81000000000,
          "x": 0.009,
          "y": 0.003
        },
        "result": 0.09278181818181819
      }
    ],
    "edition": "94d6d69d5713"
  },
  {
    "course": "machine",
    "week": "06",
    "title": "How wide can the assembly preload range be?",
    "prompt": "One centered bolt clamps a single friction interface. Retained preload can be anywhere between P − d and P + d. You may choose the target P. At service the joint carries separating force A and transverse shear S together. While closed, fraction c of A adds to bolt tension. Friction alone carries shear with coefficient u. Bolt tension may reach B. Assume linear elastic response, no prying and B > A + S/u. Find the largest symmetric preload half-width d that keeps both limits satisfied, allowing equality.",
    "variables": [
      {
        "name": "A",
        "unit": "N",
        "meaning": "Positive separating force"
      },
      {
        "name": "S",
        "unit": "N",
        "meaning": "Positive transverse shear demand"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Bolt share strictly between zero and one"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Positive friction coefficient"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Tension limit greater than A + S/u"
      }
    ],
    "quantity": "Largest retained preload half-width",
    "unit": "N",
    "expected": "(B-A-S/u)/2",
    "derivation": [
      "At the low end, remaining compression is P − d − (1 − c)A. To carry S, the preload P − d must be at least (1 − c)A + S/u. This also guarantees positive compression.",
      "At the high end, P + d + cA must be at most B. Thus P + d cannot exceed B − cA.",
      "The widest centered range touches both boundaries. Its full width is B − A − S/u. Halve this width. The fraction c shifts both boundaries together and drops out of the width."
    ],
    "check": "As B falls toward A + S/u, the feasible range collapses to a single retained preload. Changing c still changes where that preload lies.",
    "positive": "AScuB",
    "hint": "Use a separate free body at each extreme of the retained preload. Which extreme limits friction, and which limits bolt tension?",
    "errors": [
      {
        "expression": "(B-c*A-S/u)/2",
        "why": "This tests shear against the initial clamp. The separating force also unloads the clamped parts, reducing the friction available during service."
      },
      {
        "expression": "B-A-S/u",
        "why": "This is the entire interval between the allowable extreme preloads. The requested tolerance extends only halfway from its center to either boundary."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 9000,
          "S": 1500,
          "c": 0.22,
          "u": 0.3,
          "B": 22000
        },
        "result": 4000
      },
      {
        "values": {
          "A": 2400,
          "S": 900,
          "c": 0.4,
          "u": 0.18,
          "B": 8000
        },
        "result": 300
      }
    ],
    "edition": "1d6ecbf5ef63"
  },
  {
    "course": "machine",
    "week": "09",
    "title": "A lining with pressure that varies across the face",
    "prompt": "A single flat annular friction face extends from radius a to 2a. Test readings support an axisymmetric pressure varying linearly with radius. The pressure is proportional to p at the inner edge and q at the outer edge, with one common scale set by the total axial force F. Assume full sliding, constant friction coefficient u and negligible edge effects. What is the resisting torque magnitude about the center?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive inner radius"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Positive inner pressure weight"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Positive outer pressure weight"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive normal load on this one face"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "Positive kinetic friction coefficient"
      }
    ],
    "quantity": "Friction torque magnitude",
    "unit": "N*m",
    "expected": "u*F*a*(11*p+17*q)/(2*(4*p+5*q))",
    "derivation": [
      "Put x = r/a. Between 1 and 2 the relative pressure is w(x) = p(2 − x) + q(x − 1). Ring area is proportional to x dx.",
      "Normalizing by F cancels the unknown pressure scale. The effective radius is a times the integral of x²w divided by the integral of xw.",
      "The two integrals from 1 to 2 are (11p + 17q)/12 and (4p + 5q)/6 respectively. Multiply the resulting radius by uF."
    ],
    "check": "Equal weights give uniform pressure and an effective radius of 14a/9. Increasing the outer weight alone moves the resultant outward.",
    "positive": "apqFu",
    "hint": "Divide the friction moment integral by the normal load integral. Which factor comes from a ring’s area, and which comes from its lever arm?",
    "errors": [
      {
        "expression": "u*F*a*(4*p+5*q)/(3*(p+q))",
        "why": "This averages radius with pressure alone. The outer rings have more area for the same radial increment."
      },
      {
        "expression": "u*F*a*(11*p+17*q)/(4*p+5*q)",
        "why": "The two integrated weights have different denominators. This radius lies beyond the outer edge even though every pressure is positive."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.04,
          "p": 2,
          "q": 0.8,
          "F": 1300,
          "u": 0.25
        },
        "result": 19.283333333333335
      },
      {
        "values": {
          "a": 0.075,
          "p": 0.6,
          "q": 2.7,
          "F": 2200,
          "u": 0.17
        },
        "result": 46.30896226415095
      }
    ],
    "edition": "e468cd10c601"
  },
  {
    "course": "machine",
    "week": "12",
    "title": "Divide a precision budget between two operations",
    "prompt": "A centered gap has the signed stack A − 2B + C. All tolerance extremes can occur together. Its present worst-case half-width exceeds the allocation by e. Two operations can reduce the half-widths of A and B by x and y respectively. The available reductions exceed e for A and e/2 for B. For nonnegative reductions the extra process cost in points is (x/a)² + (y/b)². How much should the half-width of A be reduced to close the deficit at minimum extra cost?",
    "variables": [
      {
        "name": "e",
        "unit": "m",
        "meaning": "Positive excess of gap half-width"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive reduction in A costing one point by itself"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive reduction in B costing one point by itself"
      }
    ],
    "quantity": "Optimal reduction of the A half-width",
    "unit": "m",
    "expected": "e*a^2/(a^2+4*b^2)",
    "derivation": [
      "A reduction y in B cuts the worst-case gap half-width by 2y. Extra tightening costs points, so the optimum satisfies x + 2y = e.",
      "Substitute y = (e − x)/2. The cost slope is 2x/a² − (e − x)/(2b²). Set it to zero.",
      "Rearranging gives x(a² + 4b²) = ea². The slope increases strictly with x and changes sign between zero and e, so this interior point is the unique minimum."
    ],
    "check": "If both operations have the same cost scale, x = e/5 and y = 2e/5. The second operation then supplies four fifths of the required gap reduction.",
    "positive": "eab",
    "hint": "Write the line of reductions that just meets the gap allocation. Along that line, where does the cost stop falling?",
    "errors": [
      {
        "expression": "e*a^2/(a^2+b^2)",
        "why": "This gives both dimensions unit influence. Reducing the B half-width by one unit buys two units of gap precision."
      },
      {
        "expression": "e*a^2/(a^2+2*b^2)",
        "why": "The sensitivity factor enters twice. Substituting the required reduction of B into a squared cost gives a denominator of four."
      }
    ],
    "samples": [
      {
        "values": {
          "e": 0.000045,
          "a": 0.00003,
          "b": 0.00002
        },
        "result": 0.0000162
      },
      {
        "values": {
          "e": 0.000018,
          "a": 0.00001,
          "b": 0.000025
        },
        "result": 6.923076923076924e-7
      }
    ],
    "edition": "83fc63df79bd"
  }
] satisfies Application[]
