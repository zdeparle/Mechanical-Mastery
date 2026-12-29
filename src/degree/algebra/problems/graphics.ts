import type {Application} from '../check'

export default [
  {
    "course": "graphics",
    "week": "03",
    "title": "Where a section cuts a tapered bore",
    "prompt": "A sleeve has a cylindrical outside and a concentric bore with straight taper. Its axial section shows bore diameters a at the wide face and b at the narrow face. An inspection section is perpendicular to the axis at distance x from the wide face. What radial thickness of solid should appear in that section?",
    "variables": [
      {
        "name": "D",
        "unit": "m",
        "meaning": "Outside diameter, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Wide bore diameter, positive and less than D"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Narrow bore diameter, positive and less than a"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Axial length of the taper between faces, positive"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Axial station measured from the wide face, between zero and L inclusive"
      }
    ],
    "quantity": "Radial wall thickness",
    "unit": "m",
    "expected": "(D-a+(a-b)*x/L)/2",
    "derivation": [
      "In the axial section the two taper edges are straight. Advancing the fraction x/L of the length uses that same fraction of the total diameter reduction a − b.",
      "The transverse section cuts a circle of diameter a − (a − b)x/L inside a circle of diameter D.",
      "Subtract the two diameters and divide by two. A diametral line crosses the same wall thickness twice."
    ],
    "check": "The wall thickens toward the narrow end. At the halfway section the radial thickness is the average of the two end thicknesses.",
    "positive": "DabL",
    "hint": "Locate the section on the axis first. How many separate strips of metal lie along a full diameter of the transverse view?",
    "errors": [
      {
        "expression": "D-a+(a-b)*x/L",
        "why": "This counts the two opposite walls together. A radial dimension runs from the bore to the outside on just one side."
      },
      {
        "expression": "(D-b+(b-a)*x/L)/2",
        "why": "This starts with the small opening. The station is measured from the end where less material remains."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 0.08,
          "a": 0.056,
          "b": 0.032,
          "L": 0.16,
          "x": 0.04
        },
        "result": 0.015
      },
      {
        "values": {
          "D": 0.043,
          "a": 0.033,
          "b": 0.023,
          "L": 0.11,
          "x": 0.088
        },
        "result": 0.009
      }
    ],
    "edition": "00b55a680efa"
  },
  {
    "course": "graphics",
    "week": "06",
    "title": "How much independent finishing error can the fit tolerate?",
    "prompt": "A cutter offset adds the same signed amount to both nominal diameters B and s at the reference temperature, within ±e. Finishing then adds an independent error within ±t to each diameter. In service the bore grows by a fraction b of its actual reference diameter and the pin grows by a larger fraction a of its own. For ideal coaxial circles, find the largest common half-tolerance t that guarantees a radial gap of at least g.",
    "variables": [
      {
        "name": "B",
        "unit": "m",
        "meaning": "Nominal bore diameter, strictly between s and 2s"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Nominal pin diameter, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Fractional growth of pin, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Fractional growth of bore, nonnegative and less than a"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Common offset bound, strictly between zero and s/2"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Required radial gap, positive with 2g less than (B + e)(1 + b) − (s + e)(1 + a)"
      }
    ],
    "quantity": "Maximum finishing half-tolerance",
    "unit": "m",
    "expected": "(B*(1+b)-s*(1+a)-e*(a-b)-2*g)/(2+a+b)",
    "derivation": [
      "Before growth, a common offset cancels from the diametral gap. After growth its coefficient is (1 + b) − (1 + a). The largest positive offset e therefore leaves the least clearance.",
      "Of the independent finishing errors, take −t on the bore and +t on the pin. The limiting diametral clearance is (B + e − t)(1 + b) − (s + e + t)(1 + a).",
      "Set that difference equal to 2g. Increasing t reduces the clearance at rate 2 + a + b, so equality gives the largest permitted half-tolerance."
    ],
    "check": "If both growth fractions approach the same value, the cutter offset cancels again. With no growth at all the two finishing allowances must share the nominal diametral gap left after reserving 2g.",
    "positive": "Bsaeg",
    "hint": "Try a positive common cutter offset before choosing the two finishing signs. Which part turns that shared offset into a larger diameter change in service?",
    "errors": [
      {
        "expression": "(B*(1+b)-s*(1+a)-2*g)/(2+a+b)",
        "why": "The common offset cancels only before growth. The pin gains a larger fraction, so a positive cutter offset reduces the operating clearance."
      },
      {
        "expression": "((B-e)*(1+b)-(s+e)*(1+a)-2*g)/(2+a+b)",
        "why": "This combines opposite signs for the same cutter offset. Only the two later finishing errors can take opposite extremes."
      }
    ],
    "samples": [
      {
        "values": {
          "B": 0.014065,
          "s": 0.014,
          "a": 0.0025,
          "b": 0.001,
          "e": 0.00002,
          "g": 0.000009
        },
        "result": 0.000012994759171449342
      },
      {
        "values": {
          "B": 0.03619,
          "s": 0.036,
          "a": 0.0022,
          "b": 0.0003,
          "e": 0.00003,
          "g": 0.000033
        },
        "result": 0.000027765293383271578
      }
    ],
    "edition": "a28c46f33083"
  },
  {
    "course": "graphics",
    "week": "10",
    "title": "A mass budget for crossing ribs",
    "prompt": "A rectangular base of length L, width W and thickness t carries two solid ribs on its top face. One runs the full length and rises H above the base. The other runs the full width and rises a smaller height. Both have width b and cross at right angles in the interior. For a single solid of uniform density r with sharp edges, what height of the shorter rib gives total mass M?",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Base length, positive"
      },
      {
        "name": "W",
        "unit": "m",
        "meaning": "Base width, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Base thickness, positive"
      },
      {
        "name": "H",
        "unit": "m",
        "meaning": "Height of the taller rib, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Common rib width, positive and smaller than L and W"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Material density, positive"
      },
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Target mass, above the base plus tall rib and below the mass with both ribs at height H"
      }
    ],
    "quantity": "Shorter rib height",
    "unit": "m",
    "expected": "(M-r*(L*W*t+L*b*H))/(r*b*(W-b))",
    "derivation": [
      "Convert target mass to volume. Remove the base volume and the entire tall rib, measured from the top of the base.",
      "A strip of width b across the short rib already belongs to the tall rib. Only its remaining length W − b adds new material.",
      "Divide the remaining volume by the added footprint b(W − b). The assumed height order holds only if this result lies strictly between zero and H."
    ],
    "check": "As the two heights approach equality, the raised volume approaches H times the union of the footprints, b(L + W) − b². Additional mass would require a different height ordering.",
    "positive": "LWtHbrM",
    "hint": "Suppress the shorter rib in the solid model. Which part of its footprint remains filled above the plate?",
    "errors": [
      {
        "expression": "(M/r-L*W*t-L*b*H)/(b*W)",
        "why": "Using the full width as fresh rib length counts the intersection twice. The union adds less volume per unit height."
      },
      {
        "expression": "(M/r-L*W*t-(L-b)*b*H)/(b*W)",
        "why": "This subtracts an overlap as tall as the higher rib. The overlapping solid stops at the lower top face."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.12,
          "W": 0.08,
          "t": 0.004,
          "H": 0.016,
          "b": 0.006,
          "r": 2700,
          "M": 0.145
        },
        "result": 0.008521855188521839
      },
      {
        "values": {
          "L": 0.4,
          "W": 0.24,
          "t": 0.008,
          "H": 0.04,
          "b": 0.022,
          "r": 1200,
          "M": 1.48
        },
        "result": 0.02363080344731716
      }
    ],
    "edition": "672cbceabbb1"
  },
  {
    "course": "graphics",
    "week": "13",
    "title": "A size reading between two reference checks",
    "prompt": "A comparator has an additive zero shift that drifts linearly in time. The same exact standard of size s reads a at time zero and b at time T. A part reads p at time t. Each of the three indications also has an independent error of magnitude at most u. What is the largest true part size consistent with the record? Assume the indicated lengths greatly exceed the error bound and the record admits a positive size.",
    "variables": [
      {
        "name": "s",
        "unit": "m",
        "meaning": "Reference size, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Initial standard indication, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Final standard indication, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration between reference readings, positive"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Part indication, positive"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Elapsed time to the part reading, strictly between zero and T"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Hard residual error bound on each reading, positive"
      }
    ],
    "quantity": "Largest compatible part size",
    "unit": "m",
    "expected": "s+p-a-(b-a)*t/T+2*u",
    "derivation": [
      "Interpolate the two reference indications to the part time. Subtract s to estimate the zero shift, then subtract that estimate from p.",
      "A reference indication above its drift-only value makes the estimated shift too large. Both interpolation weights are positive and sum to one, so the combined overestimate can reach u.",
      "A part indication low by u adds another u to the largest possible true size. Those errors can occur together. The result is conditional on linear drift."
    ],
    "check": "If both reference indications equal s, the largest compatible size is still p + 2u. Agreement of the end readings cannot rule out opposite errors on the reference and part.",
    "positive": "sabTptu",
    "hint": "Which combination of reference errors and part error would make a large part look smallest after the zero correction?",
    "errors": [
      {
        "expression": "s+p-a-(b-a)*t/T+u",
        "why": "A single allowance covers the part indication alone or the interpolated reference alone. Both can move the inferred size in the same direction."
      },
      {
        "expression": "s+p-a-(b-a)*t/T+3*u",
        "why": "The reference errors carry interpolation weights. Their worst contributions add to one full allowance because the time lies between the observations."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 0.025,
          "a": 0.025011,
          "b": 0.025031,
          "T": 40,
          "p": 0.024803,
          "t": 9,
          "u": 0.000002
        },
        "result": 0.024791499999999998
      },
      {
        "values": {
          "s": 0.12,
          "a": 0.11997,
          "b": 0.11992,
          "T": 90,
          "p": 0.119901,
          "t": 73,
          "u": 0.000006
        },
        "result": 0.11998355555555557
      }
    ],
    "edition": "23ed344333b7"
  }
] satisfies Application[]
