import type {Application} from '../check'

export default [
  {
    "course": "fluids",
    "week": "01",
    "title": "A foil driven by two oil films",
    "prompt": "A free foil translates between parallel plates. The top plate moves right at speed U, the bottom is fixed, and each Newtonian oil film has a linear velocity profile with no slip. There is no pressure gradient. An external load opposes foil speed v with traction cv. In steady motion, how much mechanical power per unit foil area reaches the load? Neglect edge effects.",
    "variables": [
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Upper plate speed, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Gap above the foil, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Gap below the foil, positive"
      },
      {
        "name": "m",
        "unit": "Pa*s",
        "meaning": "Upper dynamic viscosity, positive"
      },
      {
        "name": "n",
        "unit": "Pa*s",
        "meaning": "Lower dynamic viscosity, positive"
      },
      {
        "name": "c",
        "unit": "Pa*s/m",
        "meaning": "Load traction per unit speed, positive"
      }
    ],
    "quantity": "Power delivered per foil area",
    "unit": "W/m^2",
    "expected": "c*(m*b*U/(m*b+n*a+c*a*b))^2",
    "derivation": [
      "Use the relative speed across each gap. The upper film pulls the foil forward. The lower film and the load oppose that motion.",
      "Collect every coefficient that multiplies v. The sum is positive and greater than m/a, so the foil moves more slowly than the top plate.",
      "The traction on the load is cv. Multiply by v again to convert pascals to watts per square meter. Substitution gives the power per area without the unknown foil speed."
    ],
    "stepMath": [
      "\\frac{m}{a}(U-v)=\\frac{n}{b}v+cv",
      "v=\\frac{mU/a}{m/a+n/b+c}",
      null
    ],
    "check": "Removing the load sends the useful power to zero even though the foil still moves. An extremely large c also sends power to zero because speed then decreases in proportion to 1/c.",
    "positive": "Uabmnc",
    "hint": "Balance the two oil tractions and the external load on the foil alone. Which surface speed multiplies the load traction to give useful power?",
    "errors": [
      {
        "expression": "c*(m*b*U/(m*b+n*a))^2",
        "why": "This computes speed with no external load and only afterward applies the traction. The load also changes the force balance used to obtain speed."
      },
      {
        "expression": "c*m*b*U^2/(m*b+n*a+c*a*b)",
        "why": "This multiplies load traction by the speed of the driven plate. The load attaches to the slower foil. The two oil films dissipate part of the input power."
      }
    ],
    "samples": [
      {
        "values": {
          "U": 0.4,
          "a": 0.0005,
          "b": 0.0003,
          "m": 0.085,
          "n": 0.043,
          "c": 180
        },
        "result": 3.4198685171658165
      },
      {
        "values": {
          "U": 1.2,
          "a": 0.0008,
          "b": 0.0015,
          "m": 0.11,
          "n": 0.16,
          "c": 75
        },
        "result": 20.044447777270282
      }
    ],
    "edition": "cd2668879c52"
  },
  {
    "course": "fluids",
    "week": "02",
    "title": "Does the wide reservoir move enough to matter?",
    "prompt": "An inclined pressure gauge has a wide vertical well connected below to a straight narrow tube. A single liquid fills both legs to the same elevation at zero differential pressure. Then the well gas pressure exceeds the tube gas pressure by D. Neglect gas weight and capillary effects. With constant cross sections and both surfaces free to travel, find the liquid displacement along the inclined tube.",
    "variables": [
      {
        "name": "D",
        "unit": "Pa",
        "meaning": "Pressure over the well minus pressure over the inclined tube, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Liquid density, positive and uniform"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Gravity magnitude, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Horizontal well area, positive"
      },
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Tube area normal to its axis, strictly between zero and A"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Vertical rise per distance along tube, strictly between zero and one"
      }
    ],
    "quantity": "Meniscus travel along the tube",
    "unit": "m",
    "expected": "D*A/(r*g*(A*s+a))",
    "derivation": [
      "Let y be the downward displacement in the well. Volume conservation uses the actual length filled along the tube, before any vertical projection.",
      "The tube surface rises by sx. The well surface falls by y, so the liquid head between the two gas pressures is their sum.",
      "Replace y by ax/A and divide by rg times the positive geometric factor. Pressure divided by specific weight gives a length."
    ],
    "stepMath": [
      "Ay=ax",
      "D=rg(sx+y)",
      null
    ],
    "check": "For an extremely wide well, its level barely changes and the response tends to D/(rgs). At very shallow inclinations the well fall keeps the ideal travel finite for fixed nonzero a/A.",
    "positive": "DrgAas",
    "hint": "A travel x fills a length x of tube. Match that volume to the fall of the well surface, then compare the two final elevations.",
    "errors": [
      {
        "expression": "D/(r*g*s)",
        "why": "This fixes the well surface at its initial height. Its actual descent supplies part of the pressure head and reduces tube travel."
      },
      {
        "expression": "D*A/(r*g*s*(A+a))",
        "why": "Only the tube displacement needs an inclination factor. The well volume divided by its horizontal area already gives a vertical distance."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 560,
          "r": 850,
          "g": 9.81,
          "A": 0.003,
          "a": 0.000085,
          "s": 0.2
        },
        "result": 0.2941242123314202
      },
      {
        "values": {
          "D": 125,
          "r": 998,
          "g": 9.81,
          "A": 0.0007,
          "a": 0.000025,
          "s": 0.06
        },
        "result": 0.1333932032519403
      }
    ],
    "edition": "a798bf884066"
  },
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
    "week": "04",
    "title": "A flow field that looks steady in an accelerating camera",
    "prompt": "A camera translates with signed acceleration A along +x without rotating. It reports a steady planar velocity field relative to its own frame. At one instant a tracer passes the camera coordinate (L,0). Find its signed horizontal acceleration in the laboratory frame. Use the local field below throughout the small neighborhood needed for differentiation.",
    "givenMath": [
      "u=ax-by,\\qquad v=bx-ay"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "m/s^2",
        "meaning": "Signed camera acceleration along x"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive x coordinate in the camera frame"
      },
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Positive extension rate"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Positive rotation rate"
      }
    ],
    "quantity": "Laboratory horizontal acceleration",
    "unit": "m/s^2",
    "expected": "A+(a^2-b^2)*L",
    "derivation": [
      "Because the axes do not rotate, laboratory velocity is camera velocity plus relative velocity. Differentiating along the particle adds A to the material derivative of the horizontal camera-frame speed u.",
      "The field has no explicit camera-time dependence. The tracer still moves through both horizontal and vertical gradients. At the specified point its relative velocity is (aL,bL).",
      "Each rate squared times L has acceleration units. The rotation contributes inward at positive x. Add the signed camera acceleration once."
    ],
    "stepMath": [
      null,
      "\\frac{Du}{Dt}=u\\,\\partial_x u+v\\,\\partial_y u=a(aL)-b(bL)",
      null
    ],
    "check": "When a = b, the relative flow has a shear motion with zero material acceleration. Only the camera acceleration remains. For vanishing a the relative contribution becomes the inward acceleration of rigid rotation.",
    "positive": "Lab",
    "hint": "First follow the tracer through the field relative to the camera. Then add the translational acceleration of the camera origin.",
    "errors": [
      {
        "expression": "(a^2-b^2)*L",
        "why": "This follows the tracer through the relative velocity field correctly. The laboratory also sees the acceleration of the translating camera."
      },
      {
        "expression": "A+a^2*L",
        "why": "The point has y = 0 only at the instant of interest. Its vertical velocity bL carries it across the horizontal-velocity gradient −b."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 2,
          "L": 0.15,
          "a": 8,
          "b": 5
        },
        "result": 7.85
      },
      {
        "values": {
          "A": -1.2,
          "L": 0.45,
          "a": 3,
          "b": 6
        },
        "result": -13.350000000000001
      }
    ],
    "edition": "664484522b66"
  },
  {
    "course": "fluids",
    "week": "05",
    "title": "The mass rate through a traveling compression front",
    "prompt": "A narrow compression front moves along a constant-area duct. Uniform gas on its left has density a and laboratory velocity u. The denser right side has density b and velocity v. Positive velocity points right. Both states remain constant in the translating front frame. No mass accumulates in the front. Determine the signed mass flow per duct area across the front, positive from left to right, without using its unknown speed.",
    "variables": [
      {
        "name": "a",
        "unit": "kg/m^3",
        "meaning": "Left density, positive"
      },
      {
        "name": "b",
        "unit": "kg/m^3",
        "meaning": "Right density, greater than a"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed left velocity, greater than v"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed right velocity"
      }
    ],
    "quantity": "Mass flux through the moving front",
    "unit": "kg/m^2/s",
    "expected": "a*b*(u-v)/(b-a)",
    "derivation": [
      "Give the front signed velocity w and let j be the common mass flux. Apply continuity to a thin volume moving with the front.",
      "Divide each expression by its density and subtract. The unknown w cancels even when the front moves left.",
      "Since b exceeds a, the reciprocal density difference is positive. Divide the velocity drop by it. The result has units of kilograms per square meter per second and is positive under the assumed ordering."
    ],
    "stepMath": [
      "j=a(u-w)=b(v-w)",
      "u-v=j\\left(\\frac1a-\\frac1b\\right)",
      null
    ],
    "check": "Add the same velocity to both laboratory readings. The front speed shifts by that velocity too. The velocity difference and the mass crossing per area in the front frame remain unchanged.",
    "positive": "ab",
    "hint": "The same front speed must be subtracted on both sides. Try writing each relative velocity as mass flux divided by density.",
    "errors": [
      {
        "expression": "a*u",
        "why": "This is laboratory mass flux through a fixed plane. It works for this front only if the front itself is stationary."
      },
      {
        "expression": "b*(u-v)",
        "why": "The laboratory velocity drop is the difference between the two relative speeds. It is generally different from the downstream speed relative to the front."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1.1,
          "b": 1.65,
          "u": 245,
          "v": 110
        },
        "result": 445.50000000000017
      },
      {
        "values": {
          "a": 0.87,
          "b": 1.74,
          "u": 90,
          "v": -210
        },
        "result": 522
      }
    ],
    "edition": "dadf9b74b862"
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
    "week": "07",
    "title": "How high can the crest rise in a modeled siphon?",
    "prompt": "An incompressible liquid drains steadily from a large vented reservoir to a uniform free jet D below the reservoir surface. The same atmosphere at absolute pressure P surrounds both. The loss to the jet is K times the jet velocity head, with fraction f incurred by the crest. The jet area divided by crest area is r. Require absolute pressure at the crest at least p. Find the greatest crest elevation above the reservoir surface. Assume uniform section velocities and fixed loss parameters.",
    "variables": [
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Atmospheric pressure, greater than p"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Required crest pressure, positive and low enough for a nonnegative crest elevation"
      },
      {
        "name": "d",
        "unit": "kg/m^3",
        "meaning": "Constant liquid density, positive"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Gravity magnitude, positive"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Drop to the free jet, positive"
      },
      {
        "name": "K",
        "unit": "1",
        "meaning": "Full loss coefficient, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Fraction of loss incurred before the crest, strictly between zero and one"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Jet area divided by crest area, positive"
      }
    ],
    "quantity": "Crest elevation at the pressure boundary",
    "unit": "m",
    "expected": "(P-p)/(d*g)-D*(r^2+f*K)/(1+K)",
    "derivation": [
      "Let J be jet velocity head. Atmospheric pressure cancels between reservoir and jet, leaving the elevation drop to supply both exit kinetic energy and all path losses.",
      "Continuity gives crest velocity r times jet velocity. Crest velocity head is therefore r²J. The upstream loss is fKJ because the loss coefficient uses the jet speed.",
      "At the limiting elevation z the crest pressure is p. Divide the available pressure difference by liquid weight density to get meters and subtract both head costs."
    ],
    "stepMath": [
      "D=J+KJ",
      null,
      "\\frac{P-p}{dg}=z+(r^2+fK)J"
    ],
    "check": "Taking f toward zero removes the upstream dissipation from the crest balance. Downstream losses still affect the jet speed. At fixed loss parameters each meter of additional elevation would lower crest pressure by dg pascals.",
    "positive": "PpdgDKfr",
    "hint": "Use the full path to fix the jet speed. Then stop the second energy balance at the crest. The kinetic term there uses a different area.",
    "errors": [
      {
        "expression": "(P-p)/(d*g)-D*(r^2+K)/(1+K)",
        "why": "This subtracts every loss before reaching the crest. The fraction downstream affects the flow but lies outside the shorter energy balance."
      },
      {
        "expression": "(P-p)/(d*g)-D*(r+f*K)/(1+K)",
        "why": "The area ratio scales speed directly. The kinetic head depends on its square, while the specified loss coefficient already uses the jet basis."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 100000,
          "p": 21000,
          "d": 998,
          "g": 9.81,
          "D": 2.5,
          "K": 3.5,
          "f": 0.42,
          "r": 0.8
        },
        "result": 6.896923204206576
      },
      {
        "values": {
          "P": 98000,
          "p": 18000,
          "d": 860,
          "g": 9.81,
          "D": 4,
          "K": 2,
          "f": 0.25,
          "r": 1.5
        },
        "result": 5.815826280729202
      }
    ],
    "edition": "3b1a64d91259"
  },
  {
    "course": "fluids",
    "week": "08",
    "title": "A slot with slip at only one wall",
    "prompt": "A pressure gradient drives steady fully developed laminar flow of a Newtonian liquid through a wide horizontal slot. Both walls are stationary. The upper wall at y = h enforces no slip. The coated lower wall obeys the specified slip law with positive length b. Neglect side walls and axial body forces. Find the volume flow per unit width in the direction of decreasing pressure.",
    "givenMath": [
      "u(0)=b\\,u^\\prime(0),\\qquad u(h)=0"
    ],
    "variables": [
      {
        "name": "G",
        "unit": "Pa/m",
        "meaning": "Positive driving gradient, equal to minus the axial pressure derivative"
      },
      {
        "name": "m",
        "unit": "Pa*s",
        "meaning": "Dynamic viscosity, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Gap height, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Lower-wall slip length, positive"
      }
    ],
    "quantity": "Volume rate per unit slot width",
    "unit": "m^2/s",
    "expected": "G*h^3*(h+4*b)/(12*m*(h+b))",
    "derivation": [
      "The axial momentum equation reduces to a constant second derivative. Integrate twice and use the derivative pointing from the coated wall into the liquid.",
      "The fixed upper wall sets the remaining constant. The sum of gap and slip length is positive.",
      "Integrate velocity across the entire gap. The constant slip contribution enters every strip. The result is a speed integrated over length, or square meters per second."
    ],
    "stepMath": [
      "m u^{\\prime\\prime}=-G,\\qquad u(y)=-\\frac{Gy^2}{2m}+Cy+Cb",
      "0=-\\frac{Gh^2}{2m}+C(h+b),\\qquad C=\\frac{Gh^2}{2m(h+b)}",
      "q=\\int_0^h u(y)\\,dy=-\\frac{Gh^3}{6m}+C(h^2/2+bh)"
    ],
    "check": "As b tends to zero the familiar no-slip result Gh³/(12m) returns. With very large b the lower shear tends to zero and the rate tends to four times that result.",
    "positive": "Gmhb",
    "hint": "Use two integration constants for the parabolic profile. The lower-wall condition connects the intercept to the slope rather than setting either one to zero.",
    "errors": [
      {
        "expression": "G*h^3/(12*m)",
        "why": "The coated wall permits a finite velocity even though it is stationary. The no-slip parabola fails its lower boundary condition."
      },
      {
        "expression": "G*h^3*(h+6*b)/(12*m*h)",
        "why": "This is the flow when both walls have the same slip length. Equal slip preserves midplane symmetry. Here the upper wall must keep zero velocity."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 14000,
          "m": 0.016,
          "h": 0.0008,
          "b": 0.00005
        },
        "result": 0.00004392156862745099
      },
      {
        "values": {
          "G": 5400,
          "m": 0.003,
          "h": 0.0005,
          "b": 0.0002
        },
        "result": 0.000034821428571428574
      }
    ],
    "edition": "f4cd8754470a"
  },
  {
    "course": "fluids",
    "week": "09",
    "title": "Match viscous and capillary effects in a coating trial",
    "prompt": "A laboratory coating head must model a liquid filament using a different Newtonian liquid. Take inertia, viscosity and surface tension as the governing effects. Gravity, gas stresses and compressibility are negligible. Geometry scales uniformly and the laboratory speed can be adjusted freely. Find the model filament diameter that permits simultaneous matching of Reynolds and Weber numbers to the production line.",
    "variables": [
      {
        "name": "D",
        "unit": "m",
        "meaning": "Production filament diameter, positive"
      },
      {
        "name": "n",
        "unit": "m^2/s",
        "meaning": "Production kinematic viscosity, positive"
      },
      {
        "name": "m",
        "unit": "m^2/s",
        "meaning": "Model kinematic viscosity, positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Production density, positive"
      },
      {
        "name": "s",
        "unit": "kg/m^3",
        "meaning": "Model density, positive"
      },
      {
        "name": "A",
        "unit": "N/m",
        "meaning": "Production surface tension, positive"
      },
      {
        "name": "B",
        "unit": "N/m",
        "meaning": "Model surface tension, positive"
      }
    ],
    "quantity": "Model filament diameter",
    "unit": "m",
    "expected": "D*(m/n)^2*s*A/(r*B)",
    "derivation": [
      "Write λ for model divided by production diameter and v for model divided by production speed. Equality of Reynolds numbers fixes their product.",
      "The Weber number contains speed squared. With the same scale ratios, matching it imposes a second equation independent of the actual production speed.",
      "Substitute v = m/(nλ). One power of λ remains in the denominator. Solve for the positive length ratio and multiply by D. Each fluid-property ratio is dimensionless."
    ],
    "stepMath": [
      "Re=UD/\\nu,\\qquad v\\lambda=m/n",
      "We=\\rho U^2 D/\\sigma,\\qquad (s/r)(A/B)v^2\\lambda=1",
      null
    ],
    "check": "With identical liquids, both matches together require full scale and the original speed. Doubling only the model viscosity requires four times the diameter and half the speed under these assumptions.",
    "positive": "DnmrsAB",
    "hint": "Use Reynolds matching to obtain the speed ratio in terms of the diameter ratio. The same speed must then satisfy the capillary comparison.",
    "errors": [
      {
        "expression": "D*(m/n)*s*A/(r*B)",
        "why": "The speed ratio from Reynolds matching enters the Weber number twice. Keeping just one viscosity ratio misses that quadratic dependence."
      },
      {
        "expression": "D*(m/n)^2*s*B/(r*A)",
        "why": "Surface tension divides the inertial term in Weber number. Its contribution to the model-to-production Weber ratio is A/B."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 0.0015,
          "n": 0.000002,
          "m": 0.0000012,
          "r": 1040,
          "s": 965,
          "A": 0.049,
          "B": 0.038
        },
        "result": 0.0006461007085020243
      },
      {
        "values": {
          "D": 0.0008,
          "n": 0.000009,
          "m": 0.000016,
          "r": 1080,
          "s": 1020,
          "A": 0.052,
          "B": 0.061
        },
        "result": 0.0020356113247430793
      }
    ],
    "edition": "5d6ebe76f24f"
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
    "week": "11",
    "title": "Wall loss along a delivery header with distributed outlets",
    "prompt": "A horizontal circular header of constant bore has many closely spaced outlets. They remove liquid at a uniform volume rate per unit length. The end still carries fraction r of the inlet flow. Use a constant Darcy factor and the local mean speed in the stated wall-friction model. Neglect outlet disturbance losses. Find the integrated wall-friction head expressed as an equivalent pressure loss. A static tap difference may also include speed changes.",
    "givenMath": [
      "d p_f=f\\,\\frac{dx}{D}\\,\\frac{\\rho\\,u(x)^2}{2},\\qquad \\rho=d"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Header length, positive"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Inside diameter, positive"
      },
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Inlet mean speed, positive"
      },
      {
        "name": "d",
        "unit": "kg/m^3",
        "meaning": "Constant liquid density, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Darcy friction factor, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Remaining flow fraction, strictly between zero and one"
      }
    ],
    "quantity": "Equivalent pressure loss from wall friction",
    "unit": "Pa",
    "expected": "f*d*L*U^2*(1+r+r^2)/(6*D)",
    "derivation": [
      "The bore is constant and the flow removed per meter is uniform. At fractional distance s = x/L the remaining speed is U[1 − (1 − r)s].",
      "Apply the differential Darcy law to each short section. The factor outside the integral already has pressure units.",
      "The speed-squared integral gives 1 − (1 − r) + (1 − r)²/3. Combine the terms and retain the Darcy factor on the local velocity basis."
    ],
    "stepMath": [
      null,
      "\\Delta p_f=\\frac{fdLU^2}{2D}\\int_0^1[1-(1-r)s]^2\\,ds",
      "1-(1-r)+\\frac{(1-r)^2}{3}=\\frac{1+r+r^2}{3}"
    ],
    "check": "With no withdrawal, r tends to one and the constant-speed Darcy loss returns. As r tends to zero the integral tends to one third, provided the constant-factor approximation remains in force.",
    "positive": "LDUdfr",
    "hint": "Write the local speed as a straight line between the two end speeds. Average its square along the header before multiplying by length.",
    "errors": [
      {
        "expression": "f*d*L*U^2*(1+r)^2/(8*D)",
        "why": "This squares the mean of the end speeds. The local friction term uses the mean of the squared speeds, which is larger for a changing flow."
      },
      {
        "expression": "f*d*L*U^2*(1+r^2)/(4*D)",
        "why": "This joins the squared endpoint speeds by a straight line. Speed itself is linear, so its square is quadratic along the pipe."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 12,
          "D": 0.06,
          "U": 2.1,
          "d": 999,
          "f": 0.022,
          "r": 0.45
        },
        "result": 5338.840815000001
      },
      {
        "values": {
          "L": 45,
          "D": 0.11,
          "U": 3.2,
          "d": 1020,
          "f": 0.018,
          "r": 0.8
        },
        "result": 31277.428363636354
      }
    ],
    "edition": "09fba9dbfa5d"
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
  },
  {
    "course": "fluids",
    "week": "13",
    "title": "How fast does Mach number change at a smooth throat?",
    "prompt": "A calorically perfect gas crosses a smooth nozzle throat at x = 0. Flow is steady, quasi-one-dimensional and isentropic. Mach number M increases smoothly from subsonic to supersonic with M(0) = 1. The passage area S has S(0) = A and zero first derivative there. Find the square of the Mach gradient at the throat from the measured area curvature. Stagnation temperature is constant, and sound speed is proportional to the square root of static temperature.",
    "givenMath": [
      "\\frac{S^\\prime}{S}=(M^2-1)\\frac{V^\\prime}{V},\\qquad\\frac{T_0}{T}=1+\\frac{g-1}{2}M^2"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Throat area, positive"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Second derivative of area with respect to axial distance at the throat, positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Ratio of specific heats, greater than one"
      }
    ],
    "quantity": "Squared axial Mach gradient at the throat",
    "unit": "1/m^2",
    "expected": "k*(g+1)/(4*A)",
    "derivation": [
      "Write velocity V as Mach number times sound speed. Differentiate its logarithm at fixed stagnation temperature. The local sound speed falls as M rises.",
      "Differentiate the area equation. At the throat S′ = 0 and M² − 1 = 0. Only the term from differentiating the Mach factor survives on the right.",
      "At M = 1 the velocity derivative ratio equals 2M′(0)/(g + 1). Substitute and isolate the square. Area curvature is dimensionless, so dividing by throat area gives inverse square meters."
    ],
    "stepMath": [
      "\\frac{V^\\prime}{V}=\\frac{M^\\prime}{M[1+(g-1)M^2/2]}",
      "\\frac{k}{A}=2M^\\prime(0)\\left.\\frac{V^\\prime}{V}\\right|_{0}",
      "\\frac{k}{A}=\\frac{4[M^\\prime(0)]^2}{g+1}"
    ],
    "check": "A flatter throat reduces the predicted gradient. The square alone gives no sign. The specified transition selects increasing Mach number, while a reversed smooth branch would have the opposite slope.",
    "positive": "Akg",
    "hint": "Differentiate the area relation once more before setting M to one. Use the temperature relation to express the speed derivative through the Mach derivative.",
    "errors": [
      {
        "expression": "k/(2*A)",
        "why": "This equates relative speed change to relative Mach change. The sound speed varies with temperature even though stagnation temperature is constant."
      },
      {
        "expression": "k*(g+1)/(2*A)",
        "why": "Differentiating M² − 1 gives 2M times the Mach derivative. The coefficient is two at the throat even though the original factor vanishes."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.0002,
          "k": 0.04,
          "g": 1.4
        },
        "result": 120
      },
      {
        "values": {
          "A": 0.0015,
          "k": 0.18,
          "g": 1.3
        },
        "result": 69
      }
    ],
    "edition": "4cb4a8510c1e"
  },
  {
    "course": "fluids",
    "week": "14",
    "title": "Can pump losses consume the coolant temperature margin?",
    "prompt": "A closed loop runs steadily at a fixed volume rate. A cooler removes the device load P and all hydraulic power dissipated in the loop. It also removes fraction f of the pump’s internal losses, with the rest rejected directly to the room. Use constant liquid properties, no other heat paths and a required pump total-pressure rise p at this duty. Find the least pump efficiency, hydraulic output divided by shaft input, that keeps the cooler’s liquid temperature drop at or below D.",
    "givenMath": [
      "rQcD>P+pQ"
    ],
    "variables": [
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "Liquid volume rate, positive"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Required total-pressure rise, positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Device heat input to the coolant, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Fraction of internal pump loss reaching coolant, strictly between zero and one"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Liquid density, positive"
      },
      {
        "name": "c",
        "unit": "J/kg/K",
        "meaning": "Specific heat, positive"
      },
      {
        "name": "D",
        "unit": "K",
        "meaning": "Permitted drop in bulk temperature, positive"
      }
    ],
    "quantity": "Minimum pump efficiency",
    "unit": "1",
    "expected": "f*p*Q/(r*Q*c*D-P-(1-f)*p*Q)",
    "derivation": [
      "The pump delivers hydraulic power pQ. A complete circuit dissipates all of it. At efficiency e the pump itself also loses pQ(1/e − 1), of which only fraction f reaches the coolant.",
      "At the limiting bulk temperature change, the cooler removes the sum of the three contributions. All terms have units of watts.",
      "Collect the term proportional to 1/e. The available cooling exceeds P + pQ, so the coefficient on the other side exceeds fpQ. The required efficiency is positive and below one. A higher efficiency reduces the internal loss."
    ],
    "stepMath": [
      null,
      "rQcD=P+pQ+fpQ(1/e-1)",
      null
    ],
    "check": "If all pump losses enter the coolant, the threshold tends to pQ divided by the remaining cooling allowance rQcD − P. As the allowance falls to the hydraulic power alone, the required efficiency tends to one.",
    "positive": "QpPfrcD",
    "hint": "Split shaft power into hydraulic output and internal loss. Those two portions take different paths to the cooler.",
    "errors": [
      {
        "expression": "p*Q/(r*Q*c*D-P)",
        "why": "This charges the cooler for the full shaft input. The room removes part of the internal pump loss directly."
      },
      {
        "expression": "f*p*Q/(r*Q*c*D-P+f*p*Q)",
        "why": "This includes the internal loss fraction but omits the useful hydraulic power. Friction dissipates that power on each circuit, adding to the heat the cooler must remove."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 0.00075,
          "p": 100000,
          "P": 2600,
          "f": 0.6,
          "r": 1000,
          "c": 4000,
          "D": 0.9
        },
        "result": 0.6428571428571429
      },
      {
        "values": {
          "Q": 0.0015,
          "p": 90000,
          "P": 7840,
          "f": 0.8,
          "r": 940,
          "c": 3800,
          "D": 1.5
        },
        "result": 0.6352941176470555
      }
    ],
    "edition": "af10a9a175f0"
  }
] satisfies Application[]
