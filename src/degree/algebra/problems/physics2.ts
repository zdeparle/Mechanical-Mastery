import type {Application} from '../check'

export default [
  {
    "course": "physics2",
    "week": "02",
    "title": "A charge gradient hidden by a background field",
    "prompt": "An ideal laterally infinite insulating layer occupies 0 < x < h. Its fixed free volume charge density varies linearly from left to right. Permittivity is uniform, no free surface charge sheets are present and the total field points along the x axis. A uniform external field of unknown sign may be present. Given three signed field components, find the density at the right edge minus that at the left edge, both just inside the layer.",
    "variables": [
      {
        "name": "h",
        "unit": "m",
        "meaning": "Positive layer thickness"
      },
      {
        "name": "p",
        "unit": "F/m",
        "meaning": "Uniform permittivity, positive"
      },
      {
        "name": "a",
        "unit": "V/m",
        "meaning": "Signed x component of field at x = 0"
      },
      {
        "name": "b",
        "unit": "V/m",
        "meaning": "Signed x component of field at x = h/2"
      },
      {
        "name": "c",
        "unit": "V/m",
        "meaning": "Signed x component of field at x = h"
      }
    ],
    "quantity": "Change in volume charge density",
    "unit": "C/m^3",
    "expected": "4*p*(a-2*b+c)/h",
    "derivation": [
      "Apply Gauss’s law for electric displacement to each half of the layer. Outward normals on its two ends have opposite signs. The enclosed free charges per unit area are p(b − a) on the left and p(c − b) on the right.",
      "Divide each by h/2 for the mean density in that half. A linear profile takes these mean values at the two quarter points, h/4 and 3h/4.",
      "Those points span only half the thickness. Double the difference of their densities to recover the full edge-to-edge change."
    ],
    "check": "Adding the same background to all three readings leaves the result unchanged. Even a large field change across the layer can correspond to uniform charge if the two half-interval changes match.",
    "positive": "hp",
    "hint": "A field difference reports an enclosed charge per area. Where in a linear profile does each half attain its own mean density?",
    "errors": [
      {
        "expression": "2*p*(a-2*b+c)/h",
        "why": "The difference between the half-layer means covers only the distance between their centers. The requested change spans the whole layer."
      },
      {
        "expression": "p*(c-a)/h",
        "why": "The net flux through the whole layer determines its mean density. Uniform density can have a large mean and zero change."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.003,
          "p": 2.2e-11,
          "a": -13,
          "b": 24,
          "c": 87
        },
        "result": 7.626666666666671e-7
      },
      {
        "values": {
          "h": 0.0014,
          "p": 4.1e-11,
          "a": 230,
          "b": 130,
          "c": -10
        },
        "result": -0.000004685714285714291
      }
    ],
    "edition": "b323ece54ac5"
  },
  {
    "course": "physics2",
    "week": "04",
    "title": "Thickness of a buried dielectric layer",
    "prompt": "Two homogeneous insulating layers fill a parallel-plate gap. Both cover the entire plate area. The layers meet along a plane parallel to the plates with no free charge at the interface. The total thickness and the two absolute permittivities are known. From a capacitance measurement, infer the thickness of the layer with lower permittivity. Treat both materials as linear and ignore edge fields and leakage.",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Common plate area, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Total gap, positive"
      },
      {
        "name": "p",
        "unit": "F/m",
        "meaning": "Lower absolute permittivity, positive"
      },
      {
        "name": "q",
        "unit": "F/m",
        "meaning": "Higher absolute permittivity, strictly greater than p"
      },
      {
        "name": "C",
        "unit": "F",
        "meaning": "Measured capacitance, strictly between pA/d and qA/d"
      }
    ],
    "quantity": "Thickness of the lower-permittivity layer",
    "unit": "m",
    "expected": "p*(q*A-C*d)/(C*(q-p))",
    "derivation": [
      "Call the thickness x. For plate charge Q, both layers carry the same normal electric displacement Q/A. Their fields are Q/(Ap) and Q/(Aq).",
      "Add voltage drops across thicknesses x and d − x. Dividing the total voltage by Q gives 1/C = [x/p + (d − x)/q]/A.",
      "Isolate x from A/C − d/q = x(1/p − 1/q). A greater thickness of the lower-permittivity material always lowers C in this arrangement."
    ],
    "check": "As C approaches pA/d, the entire gap must be the lower-permittivity layer. When the permittivities become equal, the reading loses all sensitivity to the interface position.",
    "positive": "AdpqC",
    "hint": "Imagine following a single field line across the gap. Which quantity stays continuous at the interface, and which two voltage drops add?",
    "errors": [
      {
        "expression": "d-p*(q*A-C*d)/(C*(q-p))",
        "why": "This gives the thickness of the higher-permittivity layer. Follow the limit in which C approaches pA/d to check which thickness should reach d."
      },
      {
        "expression": "d*(q-C*d/A)/(q-p)",
        "why": "An arithmetic average of permittivities applies to side-by-side regions that share a voltage. Here one field line crosses both materials."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.002,
          "d": 0.0007,
          "p": 2.1e-11,
          "q": 5.3e-11,
          "C": 8.2e-11
        },
        "result": 0.00038894817073170716
      },
      {
        "values": {
          "A": 0.005,
          "d": 0.001,
          "p": 1.4e-11,
          "q": 7.2e-11,
          "C": 2.7e-10
        },
        "result": 0.0000804597701149425
      }
    ],
    "edition": "af81071e2f54"
  },
  {
    "course": "physics2",
    "week": "10",
    "title": "Coil resistance from two current slopes",
    "prompt": "A stationary winding behaves as a constant resistance in series with an unknown positive inductance. Two trials start with the same positive current. At that instant the higher terminal voltage gives a rising current and the lower one gives a falling current. Find the resistance using both initial slopes. Take positive voltage as a drop in the direction of positive current. Ignore capacitance and motion.",
    "variables": [
      {
        "name": "i",
        "unit": "A",
        "meaning": "Common initial current, positive"
      },
      {
        "name": "u",
        "unit": "V",
        "meaning": "Higher applied voltage, positive"
      },
      {
        "name": "v",
        "unit": "V",
        "meaning": "Lower applied voltage, strictly between zero and u"
      },
      {
        "name": "a",
        "unit": "A/s",
        "meaning": "Positive current slope under voltage u"
      },
      {
        "name": "b",
        "unit": "A/s",
        "meaning": "Negative current slope under voltage v"
      }
    ],
    "quantity": "Winding resistance",
    "unit": "ohm",
    "expected": "(a*v-b*u)/(i*(a-b))",
    "derivation": [
      "At the common current, the resistive drop iR is identical in both trials. The remaining terminal voltage drives the current change through the inductance L.",
      "Write u = iR + La and v = iR + Lb. Their difference gives L = (u − v)/(a − b), positive with the stated signs.",
      "Subtract La from u and divide by i. The inferred resistance includes every series resistance between the two voltage probes."
    ],
    "check": "The terminal voltage needed to hold current constant lies between v and u. With equal and opposite slopes its value iR must be exactly their average.",
    "positive": "iuva",
    "hint": "On a graph of terminal voltage against current slope, which voltage would keep the initial current constant?",
    "errors": [
      {
        "expression": "(u+v)/(2*i)",
        "why": "The midpoint voltage balances the resistive drop only for equal and opposite slopes. The two measured distances from zero slope can differ."
      },
      {
        "expression": "(a*u-b*v)/(i*(a-b))",
        "why": "The intercept is closer to the reading with smaller absolute slope. Weight each voltage by the opposite trial’s distance from zero slope."
      }
    ],
    "samples": [
      {
        "values": {
          "i": 0.8,
          "u": 9,
          "v": 2,
          "a": 190,
          "b": -60
        },
        "result": 4.6
      },
      {
        "values": {
          "i": 1.4,
          "u": 12,
          "v": 3,
          "a": 40,
          "b": -140
        },
        "result": 7.142857142857142
      }
    ],
    "edition": "c2e3305ca420"
  },
  {
    "course": "physics2",
    "week": "12",
    "title": "Refocusing after a detector moves",
    "prompt": "A fixed thin converging lens forms a sharp real image on a detector. The detector moves farther from the lens by d while the focal length stays fixed. How far toward the lens must a real object move along the optical axis to restore focus? Give a positive travel distance from the original object position. Use paraxial optics in the same medium on both sides.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Initial object distance from lens, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Initial image distance from lens, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Detector travel away from lens, positive"
      }
    ],
    "quantity": "Required object travel",
    "unit": "m",
    "expected": "a^2*d/(b^2+d*(a+b))",
    "derivation": [
      "With positive distances for these real conjugates, the initial optical power is 1/a + 1/b. Moving the detector leaves that power unchanged.",
      "Call the object travel x. Matching the new power gives 1/(a − x) + 1/(b + d) = 1/a + 1/b.",
      "Rearrange to x/[a(a − x)] = d/[b(b + d)]. Cross-multiply and collect the terms in x. Their coefficient b² + d(a + b) is positive."
    ],
    "check": "For very small travel, x/d approaches (a/b)². Even an arbitrarily large detector shift moves the object only toward the front focal plane, with travel approaching a²/(a + b).",
    "positive": "abd",
    "hint": "Write the optical power once at each focus position. Which distance increases as the object distance decreases?",
    "errors": [
      {
        "expression": "a^2*d/b^2",
        "why": "This linear approximation uses the initial sensitivity throughout the move. That sensitivity changes as the detector travels."
      },
      {
        "expression": "a*b*(b+d)/(b^2+d*(a+b))",
        "why": "This is the new object distance measured from the lens. Subtract it from the initial distance to find the requested travel."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.25,
          "b": 0.08,
          "d": 0.008
        },
        "result": 0.05530973451327427
      },
      {
        "values": {
          "a": 0.12,
          "b": 0.16,
          "d": 0.02
        },
        "result": 0.00923076923076923
      }
    ],
    "edition": "a962b02684d5"
  }
] satisfies Application[]
