import type {Application} from '../check'

export default [
  {
    "course": "materials",
    "week": "03",
    "title": "Solute left inside a grain",
    "prompt": "An ideal polycrystal consists of adjoining cubic cells of side d. The interior of each cell is a concentric cube. A boundary zone of full thickness t between adjacent interiors extends halfway into each cell. All material outside the interiors belongs to the boundary zone, including edges and corners. The solute concentration in this zone is k times that in the interiors. At fixed bulk concentration c, find the interior concentration.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Cell edge length, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Full boundary thickness, strictly between zero and d"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Boundary enrichment factor, strictly greater than one"
      },
      {
        "name": "c",
        "unit": "mol/m^3",
        "meaning": "Solute amount per total volume, positive"
      }
    ],
    "quantity": "Interior solute concentration",
    "unit": "mol/m^3",
    "expected": "c*d^3/((d-t)^3+k*(d^3-(d-t)^3))",
    "derivation": [
      "Each pair of opposing faces removes two half-thicknesses from the interior edge. The interior volume is (d − t)³. Subtract it from d³ to count the boundary zone exactly once.",
      "For interior concentration u, the amounts of solute are u(d − t)³ inside and ku[d³ − (d − t)³] in the boundary zone.",
      "Add these amounts and set the result equal to cd³. The coefficient of u is positive, so a single concentration satisfies the inventory."
    ],
    "check": "With a very thin boundary the interior concentration approaches c. Holding t fixed while refining the grains puts more material in the enriched zone and reduces the interior concentration.",
    "positive": "dtkc",
    "hint": "How much of the boundary thickness belongs to each neighboring cell? Count the interior first so that edges and corners enter only once.",
    "errors": [
      {
        "expression": "c/(1+3*k*t/d)",
        "why": "This adds full face slabs to a complete cell. The boundary replaces part of the interior, and the face slabs overlap at edges."
      },
      {
        "expression": "c/k",
        "why": "This assigns the entire cell to the enriched material. Some volume still holds the lower interior concentration."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 4.5e-8,
          "t": 2.5e-9,
          "k": 8,
          "c": 110
        },
        "result": 52.304932735426014
      },
      {
        "values": {
          "d": 1.2e-7,
          "t": 1.6e-9,
          "k": 20,
          "c": 81
        },
        "result": 46.288049750488995
      }
    ],
    "edition": "749c97f90717"
  },
  {
    "course": "materials",
    "week": "05",
    "title": "Diffusion through a flared solid",
    "prompt": "A slender solid strip carries a dilute species from x = 0 to x = L. The cross-sectional area normal to x is A(1 + bx/L)². End concentrations remain fixed at u and v respectively. Use a steady one-dimensional model with constant diffusivity, sealed sides, no reactions and uniform concentration on each cross section. What signed amount of substance crosses a section per unit time toward increasing x?",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Area at x = 0, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Relative increase in a transverse dimension, positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Length of the strip, positive"
      },
      {
        "name": "D",
        "unit": "m^2/s",
        "meaning": "Diffusivity, positive"
      },
      {
        "name": "u",
        "unit": "mol/m^3",
        "meaning": "Concentration at x = 0, positive"
      },
      {
        "name": "v",
        "unit": "mol/m^3",
        "meaning": "Concentration at x = L, positive"
      }
    ],
    "quantity": "Signed molar flow rate",
    "unit": "mol/s",
    "expected": "D*A*(1+b)*(u-v)/L",
    "derivation": [
      "Conservation fixes the molar rate R across every section. Flux density changes with area. Fick’s law gives dc/dx = −R/[DA(1 + bx/L)²].",
      "Integrate over the length. For y = x/L the antiderivative of 1/(1 + by)² is y/(1 + by). Thus u − v = RL/[DA(1 + b)].",
      "Solve for R. The effective area in this model is the geometric mean of the two end areas. A wide end alone cannot carry the flow past the narrow end."
    ],
    "check": "Reversing the two reservoirs reverses the sign. In the uniform-area limit b approaches zero and the usual plane-wall rate returns.",
    "positive": "AbLDuv",
    "hint": "A slice has no side leakage or accumulation. Does that fix the flux density or its integral over the changing area?",
    "errors": [
      {
        "expression": "D*A*(1+b)^2*(u-v)/L",
        "why": "This assigns the largest area to the entire transport path. The concentration gradient must be steeper at narrower sections."
      },
      {
        "expression": "D*A*(1+b+b^2/3)*(u-v)/L",
        "why": "This uses the arithmetic length average of area. A fixed rate requires integrating the reciprocal area to obtain the concentration drop."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.0000018,
          "b": 0.45,
          "L": 0.14,
          "D": 3e-9,
          "u": 240,
          "v": 47
        },
        "result": 1.0794214285714149e-11
      },
      {
        "values": {
          "A": 0.000004,
          "b": 1.1,
          "L": 0.25,
          "D": 8.7e-10,
          "u": 28,
          "v": 146
        },
        "result": -3.4493759999988664e-12
      }
    ],
    "edition": "b2404e0703ce"
  },
  {
    "course": "materials",
    "week": "09",
    "title": "A fixed grip opening with a flexible load train",
    "prompt": "A cracked coupon and an elastic test frame carry the same tensile force in series. Lock the total opening d across the pair. A small crack advance increases coupon compliance by k while frame compliance stays fixed. Find the mean energy released per unit projected crack area over this finite increment. Use linear elasticity at both equilibria and neglect kinetic energy. The opening is measured from the unloaded position.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Fixed total opening, positive"
      },
      {
        "name": "c",
        "unit": "m/N",
        "meaning": "Initial coupon compliance, positive"
      },
      {
        "name": "f",
        "unit": "m/N",
        "meaning": "Frame compliance, positive"
      },
      {
        "name": "k",
        "unit": "m/N",
        "meaning": "Increase in coupon compliance, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "New projected area of the advancing crack plane, positive"
      }
    ],
    "quantity": "Mean energy release per projected area",
    "unit": "J/m^2",
    "expected": "d^2*k/(2*A*(c+f)*(c+f+k))",
    "derivation": [
      "The initial and final tensile forces are d/(c + f) and d/(c + f + k). The force relaxes because the imposed opening spans both elastic elements.",
      "At either equilibrium, the total stored energy is half the product of the common force and d. The locked external grips do no further work during crack advance.",
      "Subtract final energy from initial energy and divide by A. The result is an average over the advance. The area counts one projected plane even though two physical faces form."
    ],
    "check": "A very stiff frame gives the fixed coupon opening limit as f approaches zero. At the same d, a more compliant frame lowers the initial force and the energy available per given advance.",
    "positive": "dcfkA",
    "hint": "What displacement is held fixed? Count the energy in both elastic elements before and after the crack advances.",
    "errors": [
      {
        "expression": "d^2*k/(2*A*c*(c+k))",
        "why": "This would apply if the entire fixed opening belonged to the coupon. Part of the opening is taken up by the frame."
      },
      {
        "expression": "d^2*k/(2*A*(c+f)^2)",
        "why": "This uses the initial force throughout the increment. The force falls during a finite advance at fixed total opening."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.00085,
          "c": 8e-8,
          "f": 4e-8,
          "k": 1.2e-8,
          "A": 0.00002
        },
        "result": 13683.71212121213
      },
      {
        "values": {
          "d": 0.00017,
          "c": 1.5e-8,
          "f": 2e-8,
          "k": 8e-10,
          "A": 0.000005
        },
        "result": 1845.1715881883506
      }
    ],
    "edition": "ec89bf233eb6"
  },
  {
    "course": "materials",
    "week": "13",
    "title": "Stress trapped in the matrix on cooling",
    "prompt": "A straight, void-free composite contains continuous aligned fibers and a matrix. It is initially stress-free. Impose a uniform signed temperature change with no external axial force. In a one-dimensional model both constituents keep the same total axial strain. Find the signed axial stress in the matrix, positive in tension. Assume perfect bonding, constant linear properties, no bending and negligible transverse coupling or relaxation.",
    "variables": [
      {
        "name": "v",
        "unit": "1",
        "meaning": "Fiber volume fraction, strictly between zero and one"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Axial fiber modulus, positive"
      },
      {
        "name": "M",
        "unit": "Pa",
        "meaning": "Axial matrix modulus, positive"
      },
      {
        "name": "a",
        "unit": "1/K",
        "meaning": "Fiber expansion coefficient, positive"
      },
      {
        "name": "b",
        "unit": "1/K",
        "meaning": "Matrix expansion coefficient, greater than a"
      },
      {
        "name": "T",
        "unit": "K",
        "meaning": "Signed temperature change, negative for cooling"
      }
    ],
    "quantity": "Matrix axial stress",
    "unit": "Pa",
    "expected": "v*E*M*(a-b)*T/(v*E+(1-v)*M)",
    "derivation": [
      "Let e be the common total strain. The fiber stress is E(e − aT) and the matrix stress is M(e − bT). Each constituent has its own free thermal strain.",
      "Zero external force requires vE(e − aT) + (1 − v)M(e − bT) = 0. Solve for e by dividing the weighted thermal terms by vE + (1 − v)M.",
      "Subtract bT from that shared strain and multiply by M. The matrix contribution to the thermal numerator cancels, leaving a term proportional to the fiber stiffness and the mismatch."
    ],
    "check": "On cooling, the matrix would shorten more if released. The fibers hold it in tension. As the fiber fraction tends to zero the matrix can contract freely and its stress tends to zero.",
    "positive": "vEMab",
    "hint": "Write down the two free strains before imposing common extension. What must sum to zero when the whole section has no axial load?",
    "errors": [
      {
        "expression": "M*(a-b)*T",
        "why": "This forces the whole section to follow the free strain of the fibers. A finite matrix stiffness also influences the common strain."
      },
      {
        "expression": "v*M*(a-b)*T",
        "why": "A volume-weighted average of free strains alone would work for equal moduli. Force balance weights both fractions by their stiffnesses."
      }
    ],
    "samples": [
      {
        "values": {
          "v": 0.61,
          "E": 71000000000,
          "M": 3100000000,
          "a": 0.000005,
          "b": 0.000054,
          "T": -45
        },
        "result": 6649868.707742761
      },
      {
        "values": {
          "v": 0.32,
          "E": 160000000000,
          "M": 8000000000,
          "a": 0.000002,
          "b": 0.000026,
          "T": 18
        },
        "result": -3124067.796610169
      }
    ],
    "edition": "7664670bd5e8"
  }
] satisfies Application[]
