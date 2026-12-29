import type {Application} from '../check'

export default [
  {
    "course": "physics2",
    "week": "01",
    "title": "Holding a dipole beside a point charge",
    "prompt": "A rigid insulating arm pivots about the origin in the xy plane. It carries +q at (a, 0) and −q at (−a, 0). A fixed source charge +Q sits at (0, h). The pivot supplies forces but no moment. Neglect gravity and polarization. Use point charges and Coulomb constant k. Find the square of the external holding couple required to keep the arm in this pose. Treat the field separately at each end.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Distance from the pivot to either end, strictly positive"
      },
      {
        "name": "q",
        "unit": "C",
        "meaning": "Magnitude of each arm charge, strictly positive"
      },
      {
        "name": "Q",
        "unit": "C",
        "meaning": "Source charge, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Source height above the pivot, strictly positive"
      },
      {
        "name": "k",
        "unit": "N*m^2/C^2",
        "meaning": "Coulomb constant in the uniform medium, strictly positive"
      }
    ],
    "quantity": "Squared magnitude of the holding couple",
    "unit": "N^2*m^2",
    "expected": "4*k^2*Q^2*q^2*a^2*h^2/(a^2+h^2)^3",
    "derivation": [
      "The distances to the source are equal. The right charge is repelled downward and the left is attracted upward. Resolve each Coulomb force along y.",
      "Forces along x act through the pivot line. The charges’ mutual forces also act along that line. The opposite vertical forces generate moments in the same clockwise sense.",
      "The holding couple counters this moment. Squaring removes the square root of the common distance, leaving the third power of the squared distance in the denominator."
    ],
    "stepMath": [
      "r^2=a^2+h^2,\\qquad F_{y,+}=-\\frac{kQqh}{r^3},\\qquad F_{y,-}=\\frac{kQqh}{r^3}",
      "M_z=aF_{y,+}-aF_{y,-}=-\\frac{2akQqh}{r^3}",
      "C^2=M_z^2,\\qquad r^6=(a^2+h^2)^3"
    ],
    "check": "When h is much larger than a the squared couple approaches the uniform-field result based on the field at the pivot. As h tends to zero every force becomes collinear with the arm and the couple vanishes.",
    "positive": "aqQhk",
    "hint": "Draw the force at each end. Which components have a lever arm about the pivot, and do their moments oppose or reinforce?",
    "errors": [
      {
        "expression": "4*k^2*Q^2*q^2*a^2/h^4",
        "why": "This uses the field at the pivot as though it were uniform. At each end the source is farther away and only part of its force is vertical."
      },
      {
        "expression": "4*k^2*Q^2*q^2*a^2/(a^2+h^2)^2",
        "why": "This gives the entire Coulomb force a lever arm of a. Project onto the direction perpendicular to the arm before taking moments."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.025,
          "q": 6e-9,
          "Q": 1e-8,
          "h": 0.036,
          "k": 8990000000
        },
        "result": 1.3297953189789836e-10
      },
      {
        "values": {
          "a": 0.008,
          "q": 3e-9,
          "Q": 1.5e-8,
          "h": 0.004,
          "k": 8990000000
        },
        "result": 1.30928562e-9
      }
    ],
    "edition": "012d4b56762b"
  },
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
    "week": "03",
    "title": "A field estimate between unevenly spaced voltage taps",
    "prompt": "Three nonloading probes on one straight line report potentials L, C and R at x = −a, 0 and +b. A quadratic potential profile is exact along this interval. Derive the signed x component of the electrostatic field at the center tap. The two tap spacings are independent. All three voltages use the same reference.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Left spacing, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Right spacing, strictly positive"
      },
      {
        "name": "L",
        "unit": "V",
        "meaning": "Signed potential at the left tap"
      },
      {
        "name": "C",
        "unit": "V",
        "meaning": "Signed potential at the center tap"
      },
      {
        "name": "R",
        "unit": "V",
        "meaning": "Signed potential at the right tap"
      }
    ],
    "quantity": "Electric field at the center tap, positive toward +x",
    "unit": "V/m",
    "expected": "(b^2*(L-C)+a^2*(C-R))/(a*b*(a+b))",
    "derivation": [
      "The center value fixes the constant term. Write the remaining coefficients as s and k. The desired field is the negative slope at the origin.",
      "Form slopes in the positive x direction on both sides. Their quadratic contributions have different magnitudes because the spacings can differ.",
      "Weight each slope by the opposite interval. Add, divide by a + b and reverse the sign to obtain the field."
    ],
    "stepMath": [
      "V(x)=C+sx+kx^2,\\qquad E_x(0)=-s",
      "\\frac{C-L}{a}=s-ka,\\qquad\\frac{R-C}{b}=s+kb",
      "(a+b)s=b\\frac{C-L}{a}+a\\frac{R-C}{b}"
    ],
    "check": "With equal spacing the center reading cancels and the answer becomes (L − R)/(2a). A common shift in voltage reference cancels even when the taps are unevenly spaced.",
    "positive": "ab",
    "hint": "Write a local linear coefficient and a quadratic coefficient. Which weighted combination of the two one-sided slopes removes the quadratic term?",
    "errors": [
      {
        "expression": "(L-R)/(a+b)",
        "why": "This is the field averaged between the outer probes. For a quadratic potential it equals the field at their geometric midpoint, which need not be the center tap."
      },
      {
        "expression": "(b^2*(C-L)+a^2*(R-C))/(a*b*(a+b))",
        "why": "This recovers the potential gradient. The field points toward decreasing potential, so reverse the sign."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.004,
          "b": 0.01,
          "L": 3.2,
          "C": 2.9,
          "R": 1.6
        },
        "result": 90.71428571428575
      },
      {
        "values": {
          "a": 0.015,
          "b": 0.006,
          "L": -1.4,
          "C": -0.8,
          "R": 0.3
        },
        "result": -142.38095238095244
      }
    ],
    "edition": "3347c5eb8191"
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
    "week": "05",
    "title": "Peak heating in a graded resistive trace",
    "prompt": "A slowly varying resistive trace of length L is driven by a fixed terminal voltage v. Along it the resistivity rises and the area narrows as specified below, with u = x/L and positive inlet area A. Assume steady one-dimensional conduction, uniform current density on each cross section, fixed material properties and negligible contact resistance. Find the largest electrical heat generation per unit volume. The area scale A should cancel.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Trace length, strictly positive"
      },
      {
        "name": "v",
        "unit": "V",
        "meaning": "Magnitude of the applied terminal voltage, strictly positive"
      },
      {
        "name": "r",
        "unit": "ohm*m",
        "meaning": "Inlet resistivity, strictly positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Fractional resistivity increase, strictly positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Fractional increase in reciprocal area, strictly positive"
      }
    ],
    "quantity": "Peak volumetric Joule heating",
    "unit": "W/m^3",
    "expected": "v^2*(1+a)*(1+b)^2/(r*L^2*(1+(a+b)/2+a*b/3)^2)",
    "givenMath": [
      "\\rho(u)=r(1+au),\\qquad A(u)=\\frac{A}{1+bu},\\qquad 0\\le u\\le1"
    ],
    "derivation": [
      "Integrate resistivity divided by local area. The two grading laws multiply, giving a cross term in the total resistance.",
      "A short slice dissipates the current squared times its resistance. Divide by the slice volume to convert that loss into heat per second per cubic metre.",
      "The current is v/R throughout. Both local resistivity and current density increase toward the outlet. Their contributions to the heating law therefore peak together.",
      "Substitute the integrated resistance. Increasing all areas at fixed voltage increases current in the same proportion, so the outlet current density and volumetric heating do not depend on A."
    ],
    "stepMath": [
      "R=\\frac{rL}{A}\\int_0^1(1+au)(1+bu)\\,du=\\frac{rL}{A}\\left(1+\\frac{a+b}{2}+\\frac{ab}{3}\\right)",
      "p=\\frac{I^2\\,\\mathrm dR}{A(u)\\,\\mathrm dx}=\\rho(u)\\left[\\frac{I}{A(u)}\\right]^2",
      "J(1)=\\frac{v(1+b)}{RA},\\qquad p(1)=r(1+a)J(1)^2",
      null
    ],
    "check": "With both grading coefficients taken to zero, the field magnitude is v/L everywhere. The result becomes the square of that field divided by the uniform resistivity.",
    "positive": "Lvrab",
    "hint": "The same current crosses every section. Find that current from the full resistance before calculating a local heat density.",
    "errors": [
      {
        "expression": "v^2/(r*(1+a)*L^2)",
        "why": "This uses the mean field v/L as the field at the narrow end. Local field changes with both resistivity and area as the same current passes through each station."
      },
      {
        "expression": "v^2*(1+a)*(1+b)/(r*L^2*(1+(a+b)/2+a*b/3)^2)",
        "why": "One factor of reciprocal area converts resistance per length. Volumetric heating requires the square of current density, so the outlet area enters twice."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.08,
          "v": 1.8,
          "r": 0.0000011,
          "a": 0.32,
          "b": 0.6
        },
        "result": 669601339.2026787
      },
      {
        "values": {
          "L": 0.22,
          "v": 3.3,
          "r": 0.0000055,
          "a": 0.75,
          "b": 0.2
        },
        "result": 44328259.754220486
      }
    ],
    "edition": "29ae3e5d919e"
  },
  {
    "course": "physics2",
    "week": "06",
    "title": "Charge above the steady leakage baseline",
    "prompt": "At t = 0 a source of voltage V connects through resistor R to a node. A capacitor C and leakage resistor r both connect from this node to ground. The source negative terminal is grounded. The initial node voltage is U. Define source current as positive from the source through R. What signed excess charge passes through R from connection to final settling, after subtracting the final steady current at every instant? Assume ideal components and a source able to absorb current.",
    "variables": [
      {
        "name": "V",
        "unit": "V",
        "meaning": "Source voltage above ground, strictly positive"
      },
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Series resistance, strictly positive"
      },
      {
        "name": "r",
        "unit": "ohm",
        "meaning": "Leakage resistance, strictly positive"
      },
      {
        "name": "C",
        "unit": "F",
        "meaning": "Node capacitance, strictly positive"
      },
      {
        "name": "U",
        "unit": "V",
        "meaning": "Signed initial node voltage relative to ground"
      }
    ],
    "quantity": "Excess charge supplied by the source",
    "unit": "C",
    "expected": "C*r*(V*r-U*(R+r))/(R+r)^2",
    "givenMath": [
      "Q_{\\rm extra}=\\int_0^\\infty [i(t)-i(\\infty)]\\,dt"
    ],
    "derivation": [
      "After settling the capacitor draws no current. The remaining divider fixes the node voltage. To find the decay time, set the ideal voltage source to zero so the two resistors appear in parallel.",
      "The capacitor voltage starts at U. In the source current, the constant part cancels when its long-time value is subtracted.",
      "Integrate the excess current to infinite time. The signed area is its initial amplitude times the decay time. This can be negative if the capacitor starts above its final voltage."
    ],
    "stepMath": [
      "V_f=\\frac{Vr}{R+r},\\qquad\\tau=C\\frac{Rr}{R+r}",
      "V_n=V_f+(U-V_f)e^{-t/\\tau},\\qquad i-i_\\infty=\\frac{V_f-U}{R}e^{-t/\\tau}",
      "Q_{\\rm extra}=\\frac{V_f-U}{R}\\tau"
    ],
    "check": "If leakage vanishes as r tends to infinity, the answer becomes C(V − U). With finite leakage, part of the capacitor’s charge increase comes from the temporary reduction in leakage relative to the chosen baseline.",
    "positive": "VRrC",
    "hint": "Find the capacitor voltage change and the decay time of the excess source current. Leakage current is below its final value while the node charges.",
    "errors": [
      {
        "expression": "C*(V*r/(R+r)-U)",
        "why": "This is the capacitor charge change. Some of the current counted in the steady baseline is diverted from the leakage path during charging."
      },
      {
        "expression": "C*R*(V*r-U*(R+r))/(R+r)^2",
        "why": "This weights the charge change by the share associated with the leakage path. For excess current through R use the share set by its conductance."
      }
    ],
    "samples": [
      {
        "values": {
          "V": 6,
          "R": 12000,
          "r": 48000,
          "C": 2.2e-7,
          "U": 0.5
        },
        "result": 7.568000000000002e-7
      },
      {
        "values": {
          "V": 3.3,
          "R": 4700,
          "r": 1100,
          "C": 0.0000015,
          "U": 1.8
        },
        "result": -3.3402199762187874e-7
      }
    ],
    "edition": "17b2f1a06dad"
  },
  {
    "course": "physics2",
    "week": "07",
    "title": "Which beam lands lower?",
    "prompt": "Two species of positive ions have the same charge q and masses m and M with M > m. They travel along +x through a velocity selector with uniform electric field E along +y and magnetic field B along +z. Only the undeflected speed enters a second region in x > 0 at the origin. There the electric field vanishes and the magnetic field is b along +z. In right-handed axes find the heavier ion’s y coordinate minus the lighter ion’s when each first returns to x = 0. Treat the ions as nonrelativistic particles and ignore collisions and field fringes.",
    "variables": [
      {
        "name": "q",
        "unit": "C",
        "meaning": "Common ionic charge, strictly positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Lighter mass, strictly positive"
      },
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Heavier mass, strictly positive"
      },
      {
        "name": "E",
        "unit": "V/m",
        "meaning": "Selector electric field magnitude, strictly positive"
      },
      {
        "name": "B",
        "unit": "T",
        "meaning": "Selector magnetic flux density, strictly positive"
      },
      {
        "name": "b",
        "unit": "T",
        "meaning": "Analyzer magnetic flux density, strictly positive"
      }
    ],
    "quantity": "Signed difference in return coordinates",
    "unit": "m",
    "expected": "-2*E*(M-m)/(q*B*b)",
    "derivation": [
      "For motion along +x the selector magnetic force points along −y. At zero deflection it cancels the electric force, selecting the same speed for both masses.",
      "Inside the analyzer the magnetic force turns the velocity without changing its magnitude. With a generic mass j, equate magnetic force to the required inward force.",
      "Each orbit starts by bending toward −y. The first return to the entry plane occurs after half a circle, a diameter below the entrance. Subtract the two signed coordinates."
    ],
    "stepMath": [
      "qE=qvB,\\qquad v=E/B",
      "qvb=jv^2/R_j,\\qquad R_j=jv/(qb)",
      "y_M-y_m=-2R_M+2R_m"
    ],
    "check": "The heavier ion follows the wider arc and lands farther toward negative y. The signed difference vanishes for equal masses. Doubling only the analyzer field halves both radii.",
    "positive": "qmMEBb",
    "hint": "Use the first region to select a speed. In the second region identify the initial direction of curvature before using a radius formula.",
    "errors": [
      {
        "expression": "-E*(M-m)/(q*B*b)",
        "why": "This is the difference in signed center locations. By the time each ion reaches the entry plane again it has moved a full diameter in y."
      },
      {
        "expression": "2*E*(M-m)/(q*B*b)",
        "why": "This gives the spacing magnitude. The requested subtraction is signed, and +x crossed with +z points toward −y for the positive ions."
      }
    ],
    "samples": [
      {
        "values": {
          "q": 1.6e-19,
          "m": 3.32e-26,
          "M": 3.65e-26,
          "E": 18000,
          "B": 0.09,
          "b": 0.35
        },
        "result": -0.023571428571440206
      },
      {
        "values": {
          "q": 3.2e-19,
          "m": 6.64e-26,
          "M": 7.97e-26,
          "E": 4800,
          "B": 0.06,
          "b": 0.24
        },
        "result": -0.02770833333334699
      }
    ],
    "edition": "04e6b67aba6b"
  },
  {
    "course": "physics2",
    "week": "08",
    "title": "Extrapolating the field through a return layer",
    "prompt": "A long coaxial conductor has a core current along +z and a cylindrical return layer with uniform axial current density along −z. The two currents need not cancel. A field calculation gives positive azimuthal flux densities A and B at radii x and y within that same layer, with 0 < x < y < c and xA > yB. The outer radius is c. Use constant permeability, cylindrical symmetry and no surface current sheets. Find the signed azimuthal flux density at c. Take the sense around +z by the right-hand rule as positive.",
    "variables": [
      {
        "name": "x",
        "unit": "m",
        "meaning": "Inner observation radius, strictly positive"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Outer observation radius below c, strictly positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Outer material radius, strictly positive"
      },
      {
        "name": "A",
        "unit": "T",
        "meaning": "Inner azimuthal field reading, strictly positive"
      },
      {
        "name": "B",
        "unit": "T",
        "meaning": "Outer azimuthal field reading, strictly positive"
      }
    ],
    "quantity": "Flux density at the outer radius",
    "unit": "T",
    "expected": "(x*A*(y^2-c^2)+y*B*(c^2-x^2))/(c*(y-x)*(y+x))",
    "derivation": [
      "For an Amperian circle of radius r, circulation is 2πr times the azimuthal field. The extra current enclosed beyond x is the signed current density J times the added area.",
      "The product of radius and field changes linearly with radius squared in this layer. The two readings determine the slope without knowing the core current or the permeability.",
      "Continue this slope to c. Divide the extrapolated radius-field product by c. A negative answer is possible if the return layer carries more current than the core."
    ],
    "stepMath": [
      "2\\pi[rB_\\phi(r)-xA]=\\mu J\\pi(r^2-x^2)",
      "\\frac{\\mu J}{2}=\\frac{yB-xA}{y^2-x^2}",
      "cB_\\phi(c)=xA+\\frac{yB-xA}{y^2-x^2}(c^2-x^2)"
    ],
    "check": "Moving c toward y must recover B. If the core and the entire return layer carry equal and opposite currents, the enclosed current at c is zero and the outer field vanishes.",
    "positive": "xycAB",
    "hint": "Use the change in enclosed current between two circles. Does that change scale with radial thickness or with annular area?",
    "errors": [
      {
        "expression": "y*B/c",
        "why": "This holds circulation fixed beyond the outer observation. The remaining shell between y and c still carries current."
      },
      {
        "expression": "A+(c-x)*(B-A)/(y-x)",
        "why": "The field itself is not generally linear in radius. Circumference multiplies the field in Ampère’s law, while enclosed area varies with the square of radius."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 0.006,
          "y": 0.008,
          "c": 0.009,
          "A": 0.00025,
          "B": 0.00012
        },
        "result": 0.00007023809523809528
      },
      {
        "values": {
          "x": 0.004,
          "y": 0.006,
          "c": 0.008,
          "A": 0.00035,
          "B": 0.000105
        },
        "result": -0.00005599999999999996
      }
    ],
    "edition": "5f3d48997982"
  },
  {
    "course": "physics2",
    "week": "09",
    "title": "How much braking heat reaches the load?",
    "prompt": "A conducting bar of mass m bridges level rails a distance L apart. It enters a test interval at speed u and travels distance d in a uniform perpendicular magnetic field B. A load resistor R closes the circuit. The bar, rails and contacts contribute a constant additional series resistance r. Neglect inductance, friction and applied drive. Assume the bar still moves forward at the end of d. Find the energy deposited in R during this interval.",
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Mass of the bar, strictly positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Rail separation, strictly positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Entry speed, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Distance traveled, strictly positive"
      },
      {
        "name": "B",
        "unit": "T",
        "meaning": "Magnetic field magnitude, strictly positive"
      },
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Load resistance, strictly positive"
      },
      {
        "name": "r",
        "unit": "ohm",
        "meaning": "Remaining circuit resistance, strictly positive"
      }
    ],
    "quantity": "Heat delivered to the load resistor",
    "unit": "J",
    "expected": "R*m*(u^2-(u-B^2*L^2*d/(m*(R+r)))^2)/(2*(R+r))",
    "derivation": [
      "The motional emf drives current through the entire series resistance. Lenz’s law gives a magnetic force opposing the motion.",
      "Use dv/dt = v dv/dx. Speed stays positive throughout this interval, so the factor v cancels and the slope with distance is constant.",
      "All lost kinetic energy becomes resistive heat. The two resistances carry the same current at each instant. The fraction of that heat reaching R is therefore fixed even while speed changes."
    ],
    "stepMath": [
      "I=\\frac{BLv}{R+r},\\qquad m\\frac{dv}{dt}=-BLI",
      "\\frac{dv}{dx}=-\\frac{B^2L^2}{m(R+r)},\\qquad v_f=u-\\frac{B^2L^2d}{m(R+r)}",
      "Q_R=\\frac{R}{R+r}\\,\\frac{m}{2}(u^2-v_f^2)"
    ],
    "check": "As the other resistance tends to zero all kinetic energy lost over the interval reaches R. For a very short interval the result approaches initial load power times the transit time d/u.",
    "positive": "mLudBRr",
    "hint": "Write the magnetic drag in terms of the instantaneous speed. Distance is known, so change the acceleration derivative from time to position.",
    "errors": [
      {
        "expression": "m*(u^2-(u-B^2*L^2*d/(m*(R+r)))^2)/2",
        "why": "This is the heat in the whole circuit. Divide it between the two series resistances according to their instantaneous shares of I² loss."
      },
      {
        "expression": "R*B^2*L^2*u*d/(R+r)^2",
        "why": "This uses the entry speed throughout the interval. The bar slows as energy is removed, reducing both current and load power."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.08,
          "L": 0.25,
          "u": 1.5,
          "d": 0.5,
          "B": 0.6,
          "R": 0.4,
          "r": 0.1
        },
        "result": 0.024468750000000192
      },
      {
        "values": {
          "m": 0.08,
          "L": 0.3,
          "u": 0.65,
          "d": 1.2,
          "B": 0.7,
          "R": 1.6,
          "r": 0.4
        },
        "result": 0.010258542000010728
      }
    ],
    "edition": "fd860528457a"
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
    "week": "11",
    "title": "Transmission from a force reading and a heat reading",
    "prompt": "A stationary plate in vacuum intercepts a beam of power W at normal incidence. Some power reflects directly backward, some is absorbed as heat, and the rest passes forward without deflection. It absorbs power P as heat and feels a force F along the beam. Ignore scattering and any net momentum carried by thermal emission. Use vacuum wave speed c and physically consistent steady readings. Derive the transmitted fraction of the incident power.",
    "variables": [
      {
        "name": "W",
        "unit": "W",
        "meaning": "Incident power intercepted, strictly positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Absorbed power below W, strictly positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Axial force along the beam, strictly positive"
      },
      {
        "name": "c",
        "unit": "m/s",
        "meaning": "Vacuum wave speed, strictly positive"
      }
    ],
    "quantity": "Transmitted power fraction",
    "unit": "1",
    "expected": "1-(F*c+P)/(2*W)",
    "derivation": [
      "Write U for transmitted power and R for reflected power. Energy conservation supplies their sum.",
      "Forward power carries positive axial momentum per unit time, while reflected power carries negative axial momentum per unit time. The force follows from incoming minus outgoing momentum flux.",
      "The second relation identifies R. Remove both reflected and absorbed power from the incident total, then normalize the remainder by W."
    ],
    "stepMath": [
      "U+R=W-P",
      "Fc=W-U+R=P+2R",
      "R=(Fc-P)/2,\\qquad \\mathcal T=\\frac{W-P-R}{W}"
    ],
    "check": "With zero reflection, Fc = P and every unabsorbed watt is transmitted. For an opaque plate, Fc = 2W − P and the inferred transmission is zero.",
    "positive": "WPFc",
    "hint": "Compare momentum carried away forward and backward. How much more momentum does one watt of reflection transfer than one watt of absorption?",
    "errors": [
      {
        "expression": "1-F*c/W",
        "why": "This assigns the same momentum transfer per watt to reflection and absorption. A reflected watt reverses momentum and contributes twice as much."
      },
      {
        "expression": "1-F*c/(2*W)",
        "why": "This treats all force-producing power as reflected. Absorbed power removes energy from the transmitted beam while transferring only one incident momentum per photon."
      }
    ],
    "samples": [
      {
        "values": {
          "W": 12,
          "P": 4,
          "F": 4e-8,
          "c": 300000000
        },
        "result": 0.3333333333333333
      },
      {
        "values": {
          "W": 9,
          "P": 1.5,
          "F": 1.5e-8,
          "c": 300000000
        },
        "result": 0.6666666666666666
      }
    ],
    "edition": "4b51d2fe9322"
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
  },
  {
    "course": "physics2",
    "week": "13",
    "title": "Two colors separate glass from mirror travel",
    "prompt": "A Michelson interferometer has a fixed reference arm and a moving mirror in vacuum. During a measurement, a transparent sample replaces an unknown one-way thickness d of vacuum in the measurement arm. At vacuum wavelengths p and q, with p < q, the sample indices are a and b, with a > b > 1. The two continuously unwrapped phase changes are A and B cycles respectively, positive when optical path increases. Find the signed mirror travel x, positive away from the splitter. Assume normal incidence, two passes through the sample, no extra reflection phase change and negligible parasitic reflections.",
    "variables": [
      {
        "name": "p",
        "unit": "m",
        "meaning": "First vacuum wavelength, strictly positive"
      },
      {
        "name": "q",
        "unit": "m",
        "meaning": "Second vacuum wavelength, strictly positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Sample index at p, strictly positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Sample index at q, strictly positive"
      },
      {
        "name": "A",
        "unit": "1",
        "meaning": "Signed phase change in cycles at wavelength p"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Signed phase change in cycles at wavelength q"
      }
    ],
    "quantity": "Mirror travel, positive away from the splitter",
    "unit": "m",
    "expected": "((a-1)*q*B-(b-1)*p*A)/(2*(a-b))",
    "derivation": [
      "One cycle represents one wavelength of round-trip optical path. Divide the two measured changes by two to work with one-way lengths.",
      "Subtract the records. Mirror motion is common to both. The difference in the refractive indices makes the sample thickness identifiable.",
      "Subtract the sample contribution from either one-way record. A mirror moving toward the splitter may still produce positive counts if the sample adds more optical path than the mirror removes."
    ],
    "stepMath": [
      "pA/2=x+(a-1)d,\\qquad qB/2=x+(b-1)d",
      "d=\\frac{pA-qB}{2(a-b)}",
      "x=pA/2-(a-1)d"
    ],
    "check": "Without the sample, pA and qB agree and both give twice the mirror travel. If the indices become equal with an unknown sample present, the two records cannot separate glass thickness from motion.",
    "positive": "pqab",
    "hint": "Convert each cycle change to a length before comparing them. Replacing a length of vacuum adds only the excess optical length of the sample.",
    "errors": [
      {
        "expression": "(a*q*B-b*p*A)/(2*(a-b))",
        "why": "The glass replaces a length of vacuum. Subtract the displaced vacuum path from the glass optical path before solving for travel."
      },
      {
        "expression": "((a-1)*q*B-(b-1)*p*A)/(a-b)",
        "why": "These phase changes include outward and return paths. This expression yields twice the physical travel."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 5e-7,
          "q": 6e-7,
          "a": 1.54,
          "b": 1.51,
          "A": 60,
          "B": 48
        },
        "result": 0.000004200000000000009
      },
      {
        "values": {
          "p": 4e-7,
          "q": 8e-7,
          "a": 1.62,
          "b": 1.56,
          "A": -1,
          "B": -2
        },
        "result": -0.000006400000000000001
      }
    ],
    "edition": "7e615abd9db7"
  },
  {
    "course": "physics2",
    "week": "14",
    "title": "Thermal drift of a diffraction mark",
    "prompt": "A transmission grating at normal incidence projects its positive first order onto a plane screen parallel to the grating. The grating pitch d and screen distance L have fractional temperature coefficients a and b respectively. Light travels in vacuum at a fixed wavelength w, with 0 < w < d. In the far field let x be the positive distance of the first-order mark from the central mark. Derive the local fractional drift of x per kelvin using the full angular geometry. Assume the first order is visible and neglect changes in alignment and refractive index.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Grating pitch at the reference temperature, strictly positive"
      },
      {
        "name": "w",
        "unit": "m",
        "meaning": "Vacuum wavelength, strictly positive"
      },
      {
        "name": "a",
        "unit": "1/K",
        "meaning": "Fractional pitch increase per kelvin, strictly positive"
      },
      {
        "name": "b",
        "unit": "1/K",
        "meaning": "Fractional screen-distance increase per kelvin, strictly positive"
      }
    ],
    "quantity": "Fractional change of mark spacing per kelvin",
    "unit": "1/K",
    "expected": "b-a*d^2/(d^2-w^2)",
    "givenMath": [
      "\\text{Requested coefficient}=\\left.\\frac{1}{x}\\frac{dx}{dT}\\right|_{T=T_0}"
    ],
    "derivation": [
      "For propagation in vacuum the first-order condition is d sin θ = w. In the forward half-space the cosine is positive. Use both components of the direction to locate the mark.",
      "Differentiate the logarithm with respect to temperature T at the reference state. The constant wavelength contributes no derivative.",
      "Insert the two expansion rates at the reference temperature. Pitch growth moves the order inward while screen separation moves it outward."
    ],
    "stepMath": [
      "x=L\\tan\\theta=\\frac{Lw}{\\sqrt{d^2-w^2}}",
      "\\frac{1}{x}\\frac{dx}{dT}=\\frac{1}{L}\\frac{dL}{dT}-\\frac{d}{d^2-w^2}\\frac{\\mathrm d d}{\\mathrm d T}",
      "\\frac{dL}{dT}=bL,\\qquad\\frac{\\mathrm d d}{\\mathrm d T}=ad"
    ],
    "check": "For wavelength much smaller than pitch, the fractional drift approaches b − a. Away from the small-angle limit even equal expansion coefficients leave an inward drift because the tangent changes faster than the sine.",
    "positive": "dwab",
    "hint": "The grating equation gives a sine. Screen position depends on a tangent. Eliminate the angle before taking the fractional derivative.",
    "errors": [
      {
        "expression": "b-a",
        "why": "This is the small-angle approximation. At larger diffraction angles the change in screen position includes the change in the forward direction cosine."
      },
      {
        "expression": "b+a*d^2/(d^2-w^2)",
        "why": "A growing pitch reduces the first-order angle at fixed wavelength. Its contribution opposes the increase in screen distance."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.000002,
          "w": 6.328e-7,
          "a": 0.000012,
          "b": 0.000023
        },
        "result": 0.000009665052249283167
      },
      {
        "values": {
          "d": 8.5e-7,
          "w": 5.5e-7,
          "a": 0.000016,
          "b": 0.00001
        },
        "result": -0.000017523809524007183
      }
    ],
    "edition": "f2ccc38dd85b"
  }
] satisfies Application[]
