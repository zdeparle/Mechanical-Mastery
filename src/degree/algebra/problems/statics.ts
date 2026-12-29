import type {Application} from '../check'

export default [
  {
    "course": "statics",
    "week": "02",
    "title": "Keeping both stays loaded as the wind rises",
    "prompt": "Two separate straight cables hold a sensor at the origin. Their anchors lie at (−a, h) and (b, k), with y upward. The horizontal wind force can take any rightward value from zero to P. What minimum total downward weight keeps the horizontal pull magnitude of each cable at least q throughout that range? Treat the sensor as a particle in planar static equilibrium with fixed geometry and negligible cable weight.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Horizontal run to the left anchor, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Rise to the left anchor, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Horizontal run to the right anchor, positive"
      },
      {
        "name": "k",
        "unit": "m",
        "meaning": "Rise to the right anchor, positive"
      },
      {
        "name": "q",
        "unit": "N",
        "meaning": "Required minimum horizontal pull per cable, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Largest rightward load, positive"
      }
    ],
    "quantity": "Minimum total downward weight",
    "unit": "N",
    "expected": "h*(q+P)/a+k*q/b",
    "derivation": [
      "At a wind force p, let the left and right horizontal pull magnitudes be L and R. Horizontal balance gives L = R + p. The right cable therefore has the smaller pull or ties the left.",
      "Each vertical component follows from its rise divided by its horizontal run. The weight satisfies W = (h/a)(R + p) + (k/b)R.",
      "At fixed W, R decreases with p. The limiting case has R = q at p = P. Substitution gives the least weight that covers every wind in the range."
    ],
    "check": "With no wind both horizontal pulls equal q at the minimum weight. An increase in peak wind adds weight in proportion to the left cable’s slope because that cable picks up the extra horizontal force.",
    "positive": "ahbkqP",
    "hint": "Which horizontal component must be larger at positive wind? Track the smaller one as the load grows before choosing a limiting case.",
    "errors": [
      {
        "expression": "h*q/a+k*(q+P)/b",
        "why": "This assigns the extra horizontal force to the right cable, which pulls with the wind. It is the left cable that must supply the extra opposing force."
      },
      {
        "expression": "h*q/a+k*q/b",
        "why": "This is the minimum weight in still air. At the same weight a rightward wind reduces the right cable’s pull below its prescribed minimum."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.8,
          "h": 1.5,
          "b": 1.2,
          "k": 1,
          "q": 37,
          "P": 40
        },
        "result": 175.20833333333331
      },
      {
        "values": {
          "a": 1.2,
          "h": 0.6,
          "b": 0.8,
          "k": 1.3,
          "q": 50,
          "P": 72
        },
        "result": 142.25
      }
    ],
    "edition": "1a120658711a"
  },
  {
    "course": "statics",
    "week": "08",
    "title": "Tie force in a folding stand",
    "prompt": "Two weightless straight legs meet at the frictionless pin H = (0, h). The left foot is pinned at (−a, 0). The right foot rests on a smooth horizontal floor at (b, 0). A horizontal tension tie joins the legs at height e. A downward load W acts on the left leg a fraction f of the way from its foot to H. Find the tie tension in planar equilibrium.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Horizontal reach from H to the left foot, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Horizontal reach from H to the right foot, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Height of the hinge above the common floor, positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Tie height, strictly between zero and h"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Fraction along the left leg, strictly between zero and one"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Applied weight, positive"
      }
    ],
    "quantity": "Tie tension",
    "unit": "N",
    "expected": "W*f*a*b/((a+b)*(h-e))",
    "derivation": [
      "On the whole stand the tie forces cancel. Taking moments about the left foot gives the right floor reaction R = Wfa/(a + b).",
      "Isolate the right leg. The floor reaction acts upward a horizontal distance b from H. The tie pulls left at a vertical distance h − e below H.",
      "The hinge carries no moment. The counterclockwise floor moment bR must balance the clockwise tie moment, so divide bR by the vertical separation."
    ],
    "check": "Putting the load nearer the left foot reduces both the right reaction and the required tie force. As the tie approaches the hinge, a finite force loses its leverage.",
    "positive": "abhefW",
    "hint": "Find a support reaction without cutting the stand. Then isolate the leg with no applied weight and eliminate both hinge forces in one equation.",
    "errors": [
      {
        "expression": "W*f*a*b/((a+b)*e)",
        "why": "The force arm about the hinge is measured down from H. The distance from the floor would be relevant to a different moment balance."
      },
      {
        "expression": "W*f*a/(h-e)",
        "why": "This assigns the entire load moment about the left foot to the tie. The internal tie cancels from the overall balance, and the right foot also carries load."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.45,
          "b": 0.7,
          "h": 1.6,
          "e": 0.55,
          "f": 0.4,
          "W": 480
        },
        "result": 50.08695652173912
      },
      {
        "values": {
          "a": 0.9,
          "b": 0.6,
          "h": 1.25,
          "e": 0.9,
          "f": 0.72,
          "W": 270
        },
        "result": 199.95428571428573
      }
    ],
    "edition": "ea47447fb9cc"
  },
  {
    "course": "statics",
    "week": "11",
    "title": "Twisting a block between two pads",
    "prompt": "Two vertical pads touch a rigid block at points level with its center of gravity, a horizontal distance d to either side. Each pad maintains inward normal force P. The contacts have the same static friction coefficient f and transmit no couple. Besides weight W, a counterclockwise couple grows from zero. What largest positive couple still permits planar static equilibrium?",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Horizontal distance from the center to each pad, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Inward normal force at each contact, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Static friction coefficient, positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Block weight, positive and less than twice fP"
      }
    ],
    "quantity": "Limiting applied couple",
    "unit": "N*m",
    "expected": "d*(2*f*P-W)",
    "derivation": [
      "Take both friction forces L and R positive upward. They must sum to W. About the center the left force acts clockwise, giving d(L − R) equal to the applied couple.",
      "Increasing the couple transfers upward force to the left. Its limit L = fP is reached before the right force can reach its negative limit because W is positive.",
      "At this threshold R = W − fP lies between −fP and fP. Substitute both forces into the moment balance. The right pad may already be pushing down."
    ],
    "check": "As the weight approaches the combined friction capacity, no twisting margin remains. At negligible weight the pads can form a couple with two opposite friction forces.",
    "positive": "dPfW",
    "hint": "Give each contact its own signed vertical force. Which one changes toward its upper limit as the applied couple increases?",
    "errors": [
      {
        "expression": "2*d*f*P",
        "why": "Both pads could develop opposite limiting forces at zero weight. With weight present those two forces leave the vertical load unbalanced."
      },
      {
        "expression": "d*(f*P-W/2)",
        "why": "This is the extra moment from the left pad alone relative to the untwisted state. The right pad changes its moment by the same amount."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.04,
          "P": 60,
          "f": 0.35,
          "W": 25
        },
        "result": 0.6799999999999997
      },
      {
        "values": {
          "d": 0.07,
          "P": 85,
          "f": 0.48,
          "W": 18
        },
        "result": 4.452
      }
    ],
    "edition": "957a76e1107f"
  },
  {
    "course": "statics",
    "week": "13",
    "title": "The product of inertia of an offset pair",
    "prompt": "A built-up section consists of two nonoverlapping regions of areas A and B. The centroid of B lies d to the right and a signed distance h above the centroid of A. Each region has zero product of inertia about its own horizontal and vertical centroidal axes. What is the combined product about parallel axes through the centroid of the whole section? Use the signed convention Iₓᵧ = ∫xy dA, with x to the right and y up.",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "First region area, positive"
      },
      {
        "name": "B",
        "unit": "m^2",
        "meaning": "Second region area, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Horizontal centroid separation, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Vertical coordinate of the second centroid relative to the first, signed"
      }
    ],
    "quantity": "Centroidal area product",
    "unit": "m^4",
    "expected": "A*B*d*h/(A+B)",
    "derivation": [
      "Place the first centroid at the origin. The combined centroid lies a fraction B/(A + B) of the way along the vector (d, h).",
      "About the new axes the centroid offsets are −B(d, h)/(A + B) and A(d, h)/(A + B). Multiply the two signed coordinates of each offset and weight by its area.",
      "The two contributions reinforce because both coordinates change sign together. Their sum has numerator (AB² + BA²)dh over (A + B)². Cancel one area sum."
    ],
    "check": "Reflect the second region across the first centroid’s horizontal axis. The answer changes sign. The length dimension is four because an area multiplies two coordinate offsets.",
    "positive": "ABd",
    "hint": "Locate the combined centroid before shifting either component. Do the signed products of the two offsets agree or cancel?",
    "errors": [
      {
        "expression": "B*d*h",
        "why": "This is the product about axes at the first centroid. Shifting to the centroid of the pair changes both coordinate offsets."
      },
      {
        "expression": "-A*B*d*h/(A+B)",
        "why": "The problem asks for the integral of xy. Some inertia tensors store its negative off the diagonal, which reverses this sign."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.0018,
          "B": 0.0009,
          "d": 0.024,
          "h": 0.03
        },
        "result": 4.3200000000000006e-7
      },
      {
        "values": {
          "A": 0.0007,
          "B": 0.0012,
          "d": 0.019,
          "h": -0.025
        },
        "result": -2.1000000000000008e-7
      }
    ],
    "edition": "9a0a767e9774"
  }
] satisfies Application[]
