import type {Application} from '../check'

export default [
  {
    "course": "materials",
    "week": "01",
    "title": "Allocate a fixed mass between two parallel ties",
    "prompt": "Two slender ties span the same rigid plates. The plates translate without rotation, so both ties extend equally. Their total mass is fixed, but the two areas are continuously adjustable. Use small elastic strains, the moduli along the ties and negligible joint motion. Assume strength is ample. What fraction of the mass must go into tie A to achieve the exact target axial stiffness?",
    "givenMath": [
      "\\frac Gs<\\frac{kL^2}{m}<\\frac Er"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Common unloaded length, positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Total mass of both ties, positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Young’s modulus along tie A, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Density of tie A, positive"
      },
      {
        "name": "G",
        "unit": "Pa",
        "meaning": "Young’s modulus along tie B, positive"
      },
      {
        "name": "s",
        "unit": "kg/m^3",
        "meaning": "Density of tie B, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Target stiffness between the plates, positive"
      }
    ],
    "quantity": "Mass fraction in tie A",
    "unit": "1",
    "expected": "(k*L^2/m-G/s)/(E/r-G/s)",
    "derivation": [
      "If f is the mass fraction in A, dividing each tie’s mass by its density and length gives its area.",
      "Equal travel makes the two forces additive at a common extension. The assembly stiffness is the sum of the two axial stiffnesses.",
      "Locate the target between the two stiffnesses per unit mass. The stated ordering ensures an interior solution."
    ],
    "stepMath": [
      "A_A=\\frac{fm}{rL},\\qquad A_B=\\frac{(1-f)m}{sL}",
      "k=\\frac{EA_A+GA_B}{L}=\\frac{m}{L^2}\\left[f\\frac Er+(1-f)\\frac Gs\\right]",
      "f=\\frac{kL^2/m-G/s}{E/r-G/s}"
    ],
    "check": "As the target approaches the stiffness of an all-B pair, f falls to zero. If both specific moduli were equal, reallocating the mass would change nothing.",
    "positive": "LmErGsk",
    "hint": "Consider first assigning the entire mass to B. How much stiffness does each unit of mass gain when moved to A?",
    "errors": [
      {
        "expression": "k*L^2*r/(m*E)",
        "why": "This sizes A as if B carried no load. The common plate displacement also develops tension in B."
      },
      {
        "expression": "(E/r-k*L^2/m)/(E/r-G/s)",
        "why": "This gives the mass left in B. It goes to zero when the target reaches the all-A value."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.5,
          "m": 0.2,
          "E": 140000000000,
          "r": 1600,
          "G": 70000000000,
          "s": 2700,
          "k": 45000000
        },
        "result": 0.49248120300752
      },
      {
        "values": {
          "L": 0.8,
          "m": 0.5,
          "E": 110000000000,
          "r": 2100,
          "G": 200000000000,
          "s": 7900,
          "k": 24000000
        },
        "result": 0.19965434298441
      }
    ],
    "edition": "8c18bdae23e5"
  },
  {
    "course": "materials",
    "week": "02",
    "title": "Distinguish vacancies from a larger unit cell",
    "prompt": "Two pore-free specimens share one monatomic cubic structure. The reference has full site occupancy. The second can have vacancies and a different lattice parameter. Diffraction gives the same indexed first-order reflection at two known wavelengths, one per specimen. Assume identical mass per atom, no interstitials and a uniform lattice parameter in each. What fraction of sites is vacant in the second specimen?",
    "givenMath": [
      "0<r(bx)^3\\le p(ay)^3"
    ],
    "variables": [
      {
        "name": "p",
        "unit": "kg/m^3",
        "meaning": "Reference density, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Second density, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Reference wavelength, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Second wavelength, positive"
      },
      {
        "name": "x",
        "unit": "1",
        "meaning": "Sine of the reference Bragg angle, strictly between zero and one"
      },
      {
        "name": "y",
        "unit": "1",
        "meaning": "Sine of the second Bragg angle, strictly between zero and one"
      }
    ],
    "quantity": "Vacant fraction of lattice sites",
    "unit": "1",
    "expected": "1-r*(b*x)^3/(p*(a*y)^3)",
    "derivation": [
      "The supplied sines refer to the Bragg angles, each half of the scattering angle. The shared indices make the cell-edge ratio equal to the plane-spacing ratio.",
      "A density comparison alone mixes cell volume and cell mass. Multiply each density by its own cell volume before comparing atom counts.",
      "Full reference occupancy makes the cell-mass ratio the occupied fraction. Subtract that fraction from one."
    ],
    "stepMath": [
      "\\frac{\\ell_2}{\\ell_1}=\\frac{b/(2y)}{a/(2x)}=\\frac{bx}{ay}",
      "\\frac{m_2}{m_1}=\\frac rp\\left(\\frac{\\ell_2}{\\ell_1}\\right)^3",
      "v=1-\\frac rp\\left(\\frac{bx}{ay}\\right)^3"
    ],
    "check": "A larger cell at unchanged occupancy reduces density by the inverse cube of the edge ratio. Those changes cancel in the vacancy estimate. Pores would invalidate the inference.",
    "positive": "prabxy",
    "hint": "Compare the masses of corresponding unit cells. How does a fractional change of edge length affect a cell volume?",
    "errors": [
      {
        "expression": "1-r/p",
        "why": "This compares densities as if the cell volumes matched. The diffraction records supply the missing volume correction."
      },
      {
        "expression": "1-r*b*x/(p*a*y)",
        "why": "This corrects one dimension of the cubic cell. Both other dimensions scale by the same edge ratio."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 7800,
          "r": 7750,
          "a": 1.54e-10,
          "b": 1.31e-10,
          "x": 0.52,
          "y": 0.442
        },
        "result": 0.0041313817385486
      },
      {
        "values": {
          "p": 2700,
          "r": 2675,
          "a": 1.4e-10,
          "b": 1.6e-10,
          "x": 0.35,
          "y": 0.399
        },
        "result": 0.0017913955401351
      }
    ],
    "edition": "275be7c16b35"
  },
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
    "week": "04",
    "title": "Reach first slip in the reverse sense",
    "prompt": "A crystal model holds tension S along one axis and increases a second tensile stress from zero along a perpendicular axis. A calibrated slip system has signed Schmid factors f and −g for those loads. A fixed residual shear r also acts on that system. Add resolved shears elastically until their magnitude reaches the same critical value in either sense. No other system intervenes. What second tensile stress first activates slip?",
    "givenMath": [
      "-T<r+fS<T"
    ],
    "variables": [
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Fixed tensile stress, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "First Schmid factor, positive and at most one half"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Magnitude of the negative second Schmid factor, positive and at most one half"
      },
      {
        "name": "r",
        "unit": "Pa",
        "meaning": "Residual resolved shear, signed in the direction used for the Schmid factors"
      },
      {
        "name": "T",
        "unit": "Pa",
        "meaning": "Critical shear magnitude, positive"
      }
    ],
    "quantity": "Second tensile stress at first slip",
    "unit": "Pa",
    "expected": "(T+r+f*S)/g",
    "derivation": [
      "The starting shear lies inside the elastic interval. The second tensile stress P contributes a negative shear on this particular system.",
      "As P increases the shear decreases, even if the initial resultant is positive. The first accessible boundary is the lower one.",
      "Divide the shear distance to that boundary by the magnitude of the second projection factor."
    ],
    "stepMath": [
      "\\tau(P)=r+fS-gP",
      "r+fS-gP=-T",
      "P=\\frac{T+r+fS}{g}"
    ],
    "check": "If the initial shear starts just above −T, very little extra load is needed. If it starts just below +T, nearly the full shear interval must be crossed.",
    "positive": "SfgT",
    "hint": "Which boundary does the signed shear approach as the second tension increases? Track its direction before taking a magnitude.",
    "errors": [
      {
        "expression": "(T-r-f*S)/g",
        "why": "This uses the distance to the positive boundary. The second load moves the shear away from that boundary."
      },
      {
        "expression": "(T+f*S)/g",
        "why": "This omits the residual shear. A positive residual increases the load needed to reach the negative boundary."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 55000000,
          "f": 0.36,
          "g": 0.24,
          "r": 5000000,
          "T": 43000000
        },
        "result": 282500000
      },
      {
        "values": {
          "S": 80000000,
          "f": 0.25,
          "g": 0.32,
          "r": -28000000,
          "T": 31000000
        },
        "result": 71875000
      }
    ],
    "edition": "6e5679926b72"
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
    "week": "06",
    "title": "Trace the rich phase after part of the liquid leaves",
    "prompt": "A simulated binary alloy first equilibrates as solid α and liquid. A fraction r of that homogeneous liquid leaves with no solid entrained. The remaining alloy equilibrates at a second temperature as α and β only. Use mass fractions for all compositions. With no other losses, how much β is present after the second equilibration?",
    "givenMath": [
      "0<h<a<c<b<k<1"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Initial alloy mass, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Initial α solute fraction, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Initial liquid solute fraction, less than one"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Initial overall solute fraction, strictly between a and b"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Fraction of the liquid removed, strictly between zero and one"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Final α solute fraction, positive and below a"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Final β solute fraction, above b and below one"
      }
    ],
    "quantity": "Final mass of β",
    "unit": "kg",
    "expected": "m*(c-h-r*(c-a)*(b-h)/(b-a))/(k-h)",
    "derivation": [
      "Close the first tie line on the initial mass m. Only a fraction of the liquid mass leaves.",
      "Track both inventories. Removing liquid takes away mass D and solute mass bD. The final phases share what remains.",
      "Collect the β terms and substitute the amount removed. The correction involves the excess solute of the removed liquid over the final α composition."
    ],
    "stepMath": [
      "m_L=m\\frac{c-a}{b-a},\\qquad D=r m_L",
      "h(m-D-m_\\beta)+k m_\\beta=mc-bD",
      "m_\\beta=\\frac{m}{k-h}\\left[c-h-r\\frac{(c-a)(b-h)}{b-a}\\right]"
    ],
    "check": "If all liquid were removed, the retained alloy would start the second step at composition a. Because a exceeds h, some β could still form from that material.",
    "positive": "mabcrhk",
    "hint": "Begin with the first liquid mass. How much solute leaves per kilogram of liquid, and how much total alloy remains?",
    "errors": [
      {
        "expression": "m*(c-h-r*(b-h))/(k-h)",
        "why": "This removes fraction r of the entire alloy. Only the liquid inventory is subject to that fraction."
      },
      {
        "expression": "m*(1-r*(c-a)/(b-a))*(c-h)/(k-h)",
        "why": "This reduces total mass but leaves the overall composition at c. Removing a solute-rich liquid also lowers the retained solute fraction."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 4,
          "a": 0.15,
          "b": 0.62,
          "c": 0.32,
          "r": 0.43,
          "h": 0.08,
          "k": 0.82
        },
        "result": 0.84331224841863
      },
      {
        "values": {
          "m": 12,
          "a": 0.08,
          "b": 0.4,
          "c": 0.26,
          "r": 0.6,
          "h": 0.04,
          "k": 0.78
        },
        "result": 1.5972972972973
      }
    ],
    "edition": "d4ae9e743b05"
  },
  {
    "course": "materials",
    "week": "07",
    "title": "Which austenite became pearlite?",
    "prompt": "In a model steel, the starting equilibrium constituents are ferrite and austenite. Part of the initial austenite then becomes pearlite. Of the austenite left after pearlite formation, a fraction r remains as austenite and the rest becomes martensite. The original ferrite persists. A report gives the final martensite mass fraction of the whole steel. What fraction of the initial austenite became pearlite?",
    "givenMath": [
      "0<M<(1-r)\\frac{c-a}{b-a}"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Carbon mass fraction in the starting ferrite, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Carbon mass fraction in the starting austenite, above a and below one"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Overall carbon mass fraction, strictly between a and b"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Retained share of the austenite remaining after pearlite formation, strictly between zero and one"
      },
      {
        "name": "M",
        "unit": "1",
        "meaning": "Final martensite mass fraction of the steel, positive"
      }
    ],
    "quantity": "Fraction of initial austenite converted to pearlite",
    "unit": "1",
    "expected": "1-M*(b-a)/((1-r)*(c-a))",
    "derivation": [
      "A carbon balance immediately before transformation gives the starting austenite fraction of the entire steel.",
      "If fraction x of that austenite forms pearlite, the remainder is split between martensite and retained austenite.",
      "Recover the fraction left after pearlite formation, then subtract it from one. This is a constituent inventory and requires no hardness conversion."
    ],
    "stepMath": [
      "a(1-f_\\gamma)+bf_\\gamma=c,\\qquad f_\\gamma=\\frac{c-a}{b-a}",
      "M=f_\\gamma(1-x)(1-r)",
      "x=1-\\frac{M(b-a)}{(1-r)(c-a)}"
    ],
    "check": "When M approaches the largest possible martensite fraction, no starting austenite can have gone into pearlite. The original ferrite still remains.",
    "positive": "abcrM",
    "hint": "Which denominator belongs to each recorded fraction? Work backward from martensite to the pool that existed just before its formation.",
    "errors": [
      {
        "expression": "1-M/(1-r)",
        "why": "This treats all starting steel as austenite. The original ferrite never enters the transforming pool."
      },
      {
        "expression": "1-M*(b-a)/(c-a)",
        "why": "This counts every part of the starting austenite outside martensite as pearlite. The report also identifies retained austenite."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.0002,
          "b": 0.0076,
          "c": 0.0039,
          "r": 0.12,
          "M": 0.19
        },
        "result": 0.56818181818182
      },
      {
        "values": {
          "a": 0.00017,
          "b": 0.0077,
          "c": 0.0057,
          "r": 0.06,
          "M": 0.46
        },
        "result": 0.33365395713901
      }
    ],
    "edition": "e89eed68e722"
  },
  {
    "course": "materials",
    "week": "08",
    "title": "Find a proof stress with unknown frame compliance",
    "prompt": "A tensile record gives crosshead travel D as a function of load F, zeroed before loading. Its initial elastic line and a later straight segment are supplied. The frame and grips add the same unknown linear compliance throughout. Assume uniform gauge strain and that the offset crossing lies on the later segment. What engineering proof stress corresponds to a prescribed gauge strain offset e?",
    "givenMath": [
      "D_{\\rm elastic}=pF,\\qquad D_{\\rm later}=qF-d"
    ],
    "variables": [
      {
        "name": "p",
        "unit": "m/N",
        "meaning": "Initial slope of travel against force, positive"
      },
      {
        "name": "q",
        "unit": "m/N",
        "meaning": "Later slope of travel against force, greater than p"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Magnitude of the negative extrapolated intercept of the later line, positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Original gauge length, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Prescribed positive strain offset as a fraction"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Original gauge area, positive"
      }
    ],
    "quantity": "Engineering proof stress",
    "unit": "Pa",
    "expected": "(e*L+d)/(A*(q-p))",
    "derivation": [
      "At any one force the same frame motion is present in both lines. Subtracting elastic travel at that force leaves the excess travel in the gauge.",
      "A gauge strain offset e corresponds to excess travel eL. Use the original gauge length to locate the crossing.",
      "Convert that load to engineering stress with the starting area. A separate value of frame compliance would be needed to infer the specimen modulus."
    ],
    "stepMath": [
      "(qF-d)-pF=(q-p)F-d",
      "(q-p)F-d=eL",
      "\\sigma_{\\rm proof}=\\frac{eL+d}{A(q-p)}"
    ],
    "check": "Adding a constant compliance to the load train raises p and q equally and leaves the proof stress unchanged. Grip slip would defeat that cancellation.",
    "positive": "pqdLeA",
    "hint": "Compare travel on both lines at the same force. What happens to a displacement contribution that depends only on that force?",
    "errors": [
      {
        "expression": "(e*L+d)/(A*q)",
        "why": "This places the crossing at total travel eL. The offset is excess travel beyond the elastic line at the same force."
      },
      {
        "expression": "e*L/(A*(q-p))",
        "why": "The later line extrapolates to a negative intercept. Dropping that intercept moves it through the origin and shifts the crossing."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 5e-8,
          "q": 1.5e-7,
          "d": 0.00035,
          "L": 0.06,
          "e": 0.002,
          "A": 0.00002
        },
        "result": 235000000
      },
      {
        "values": {
          "p": 2e-8,
          "q": 8e-8,
          "d": 0.0005,
          "L": 0.048,
          "e": 0.001,
          "A": 0.000025
        },
        "result": 365333333.33333
      }
    ],
    "edition": "ea6ae19b5461"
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
    "week": "10",
    "title": "Allocate test time between two fatigue records",
    "prompt": "A simulated fatigue record runs for a fixed total time T, split between a mild condition and a severe one. The two cycle frequencies differ. A model allocates linear usage by dividing cycles in each condition by its own reference life. Ignore transitions, sequence effects and cycle rounding. What fraction of the elapsed time belongs to the severe condition if the record uses exactly the specified budget?",
    "givenMath": [
      "\\frac bL<\\frac dT<\\frac aH,\\qquad a\\ne b"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "Hz",
        "meaning": "Severe cycle frequency, positive"
      },
      {
        "name": "b",
        "unit": "Hz",
        "meaning": "Mild cycle frequency, positive"
      },
      {
        "name": "H",
        "unit": "1",
        "meaning": "Severe reference life in cycles, positive"
      },
      {
        "name": "L",
        "unit": "1",
        "meaning": "Mild reference life in cycles, greater than H"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Total duration, positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Target usage for this record, strictly between zero and one"
      }
    ],
    "quantity": "Fraction of elapsed time under the severe condition",
    "unit": "1",
    "expected": "(d/T-b/L)/(a/H-b/L)",
    "derivation": [
      "Each second at a given condition adds its own frequency divided by its reference life to the usage tally.",
      "Let f be the time share at the severe condition. Use elapsed seconds to obtain cycle counts before combining usage.",
      "The required average usage rate lies between the two individual rates. Interpolate in time on that scale."
    ],
    "stepMath": [
      "\\dot D_{\\rm severe}=\\frac aH,\\qquad\\dot D_{\\rm mild}=\\frac bL",
      "d=\\frac{afT}{H}+\\frac{b(1-f)T}{L}",
      "f=\\frac{d/T-b/L}{a/H-b/L}"
    ],
    "check": "A target at the all-mild usage gives zero severe time. When the frequencies differ, equal times give unequal cycle counts. This usage model alone cannot certify fatigue life.",
    "positive": "abHLTd",
    "hint": "How much usage accrues in one second of each record? Compare those rates with the budget per second.",
    "errors": [
      {
        "expression": "d*H/(a*T)",
        "why": "This allocates the whole budget to severe cycles. Mild cycles still consume some of the budget."
      },
      {
        "expression": "(d/T-b/H)/(a/H-b/L)",
        "why": "The severe reference life was used for the all-mild baseline. Each mild cycle adds 1/L to usage, so the baseline rate is b divided by L."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 6,
          "b": 12,
          "H": 50000,
          "L": 400000,
          "T": 4000,
          "d": 0.3
        },
        "result": 0.5
      },
      {
        "values": {
          "a": 15,
          "b": 8,
          "H": 280000,
          "L": 600000,
          "T": 5000,
          "d": 0.16
        },
        "result": 0.46390532544379
      }
    ],
    "edition": "da587fce8d37"
  },
  {
    "course": "materials",
    "week": "11",
    "title": "Identify viscosity after a load reversal",
    "prompt": "A Maxwell specimen starts relaxed. Stress rises linearly from zero to tensile stress S in time a, stays there for time b, then falls linearly to compressive stress −P in time c. Stress returns instantly to zero. A positive residual strain e remains. For a linear spring and a constant-viscosity dashpot in series at fixed temperature, what viscosity fits the record?",
    "givenMath": [
      "S(a+2b)+c(S-P)>0"
    ],
    "variables": [
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Peak tensile stress, positive"
      },
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Magnitude of final compressive stress, positive"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Initial ramp duration, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Tensile hold duration, positive"
      },
      {
        "name": "c",
        "unit": "s",
        "meaning": "Reversing ramp duration, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Residual tensile strain, positive"
      }
    ],
    "quantity": "Dashpot viscosity",
    "unit": "Pa*s",
    "expected": "(S*(a+2*b)+c*(S-P))/(2*e)",
    "derivation": [
      "With both endpoints at zero stress the spring has zero net extension. The remaining strain is the time integral of the dashpot rate.",
      "Use the signed average stress on each linear ramp. The jump back to zero occupies no time and adds no viscous strain.",
      "Divide the total signed stress–time area by the observed residual strain."
    ],
    "stepMath": [
      "e=\\int \\frac{\\sigma(t)}{\\eta}\\,dt",
      "\\int\\sigma(t)\\,dt=\\frac{Sa}{2}+Sb+\\frac{(S-P)c}{2}",
      "\\eta=\\frac{S(a+2b)+c(S-P)}{2e}"
    ],
    "check": "If P equals S, the reversing ramp has equal positive and negative areas. It leaves the fitted viscosity unchanged even if that ramp takes longer.",
    "positive": "SPabce",
    "hint": "Draw tensile stress above zero and compression below it. Which element can retain strain after the load vanishes?",
    "errors": [
      {
        "expression": "(S*(a+2*b)+c*(S+P))/(2*e)",
        "why": "This treats the compressive endpoint as tensile. The mean of the two signed endpoints sets the reversing ramp’s contribution."
      },
      {
        "expression": "S*(a+2*b)/(2*e)",
        "why": "The final stress jump adds no time, but the ramp before it generally has nonzero signed area."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 8000000,
          "P": 12000000,
          "a": 3,
          "b": 8,
          "c": 4,
          "e": 0.0007
        },
        "result": 97142857142.857
      },
      {
        "values": {
          "S": 2500000,
          "P": 1000000,
          "a": 15,
          "b": 10,
          "c": 9,
          "e": 0.003
        },
        "result": 16833333333.333
      }
    ],
    "edition": "9f925210309e"
  },
  {
    "course": "materials",
    "week": "12",
    "title": "A ceramic link takes up slack on cooling",
    "prompt": "An ideal ceramic link spans fixed anchors in series with a tension-only connector. The link begins stress free. It can shorten by g before the connector engages as a linear spring. A uniform temperature drop then makes the free contraction exceed this slack. Ignore thermal motion of the connector and anchors. For small uniaxial strains with free lateral surfaces, what tensile stress develops in the link?",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Original ceramic length, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Ceramic cross-sectional area, positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Ceramic Young’s modulus, positive"
      },
      {
        "name": "a",
        "unit": "1/K",
        "meaning": "Linear expansion coefficient, positive"
      },
      {
        "name": "t",
        "unit": "K",
        "meaning": "Magnitude of temperature decrease, positive"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Initial slack travel, positive and smaller than free contraction"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Connector stiffness after engagement, positive"
      }
    ],
    "quantity": "Tensile stress in the ceramic",
    "unit": "Pa",
    "expected": "(a*t*L-g)/(L/E+A/k)",
    "derivation": [
      "The link would contract by atL if free. The connector absorbs the first g of that motion without force.",
      "Tension stretches both the ceramic and the engaged spring. Their elastic extensions make up the remaining contraction.",
      "Both terms have units of length. Solving for the common force per ceramic area gives a positive stress."
    ],
    "stepMath": [
      "\\Delta=atL-g>0",
      "\\frac{\\sigma L}{E}+\\frac{\\sigma A}{k}=\\Delta",
      "\\sigma=\\frac{atL-g}{L/E+A/k}"
    ],
    "check": "Stress tends to zero as slack approaches the free contraction. With no slack and an infinitely stiff connector the fully restrained result Eat is recovered. A fracture assessment would also need flaw information.",
    "positive": "LAEatgk",
    "hint": "Compare the free thermal shortening with the slack. What two elastic extensions account for the remainder?",
    "errors": [
      {
        "expression": "E*(a*t-g/L)",
        "why": "This holds the connector rigid once it engages. A finite connector stiffness lets the link contract farther."
      },
      {
        "expression": "(a*t*L+g)/(L/E+A/k)",
        "why": "Slack delays engagement. Adding it to the thermal travel would make a looser connector develop more tension."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.14,
          "A": 0.000055,
          "E": 235000000000,
          "a": 0.000007,
          "t": 50,
          "g": 0.000018,
          "k": 18000000
        },
        "result": 8490126.2544513
      },
      {
        "values": {
          "L": 0.25,
          "A": 0.0001,
          "E": 180000000000,
          "a": 0.000006,
          "t": 65,
          "g": 0.00002,
          "k": 75000000
        },
        "result": 28469387.755102
      }
    ],
    "edition": "fbb5fe86e3c9"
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
  },
  {
    "course": "materials",
    "week": "14",
    "title": "When does a lighter tie pay for its fittings?",
    "prompt": "Two ideal tensile supports carry the same force over the same length. Both use continuously sized uniform ties and rigid fittings. For the range of motion limits studied, extension controls A and nominal stress controls B. A’s fittings have additional mass m relative to B’s. A mass crossover is known to lie inside this range. What total elastic extension limit makes the minimum assembled masses equal?",
    "givenMath": [
      "0<m<\\frac{sFL}{S}"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Common tie length, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Tensile force on each alternative, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Density of material A, positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Axial modulus of A, positive"
      },
      {
        "name": "s",
        "unit": "kg/m^3",
        "meaning": "Density of material B, positive"
      },
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Nominal tensile stress limit of B, positive"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Additional fitting mass on A, positive and below the mass of B’s tie"
      }
    ],
    "quantity": "Extension limit at equal assembled mass",
    "unit": "m",
    "expected": "r*F*L^2*S/(E*(s*F*L-m*S))",
    "derivation": [
      "Size the two ties at their respective active limits. The unknown extension limit d affects only the area of A in this regime.",
      "Common fitting mass cancels in the comparison. A must save enough bare tie mass to pay for its extra fittings.",
      "Isolate the mass available to A’s tie and solve for the motion limit. The stated mass bound keeps the denominator positive."
    ],
    "stepMath": [
      "A_A=\\frac{FL}{Ed},\\qquad A_B=\\frac FS",
      "rL\\frac{FL}{Ed}+m=sL\\frac FS",
      "d=\\frac{rFL^2S}{E(sFL-mS)}"
    ],
    "check": "Tightening the motion limit from the crossover makes A heavier while B remains stress-controlled. If B also becomes stiffness-controlled, rederive its area before comparing again.",
    "positive": "LFrEsSm",
    "hint": "Compute the bare mass of B first. How much of that mass can go into A’s tie after reserving its extra fitting mass?",
    "errors": [
      {
        "expression": "r*L*S/(E*s)",
        "why": "This equates bare tie masses. At that extension limit A still carries its extra fitting mass."
      },
      {
        "expression": "r*F*L^2*S/(E*(s*F*L+m*S))",
        "why": "The extra fittings reduce the mass available for A’s tie. Increasing the allowance would reward heavier fittings."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.6,
          "F": 5000,
          "r": 2700,
          "E": 70000000000,
          "s": 7800,
          "S": 150000000,
          "m": 0.05
        },
        "result": 0.00065498652291105
      },
      {
        "values": {
          "L": 0.45,
          "F": 6500,
          "r": 1800,
          "E": 85000000000,
          "s": 7800,
          "S": 180000000,
          "m": 0.065
        },
        "result": 0.00045139318885449
      }
    ],
    "edition": "79beca891596"
  }
] satisfies Application[]
