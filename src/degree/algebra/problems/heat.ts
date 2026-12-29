import type {Application} from '../check'

export default [
  {
    "course": "heat",
    "week": "01",
    "title": "Measuring convection inside a heated shroud",
    "prompt": "A thin heated plate faces a large isothermal shroud. In two steady tests the plate stays at S and the air at A. Changing only the shroud temperature from U to V changes the required electric heat flux from p to q. The measured fluxes are consistent with the same positive convection coefficient and constant gray emissivity. The back and edges are insulated. Determine the air-side coefficient without knowing the emissivity.",
    "variables": [
      {
        "name": "S",
        "unit": "K",
        "meaning": "Plate temperature above both shroud temperatures and the air temperature"
      },
      {
        "name": "A",
        "unit": "K",
        "meaning": "Air temperature, positive"
      },
      {
        "name": "U",
        "unit": "K",
        "meaning": "First shroud temperature, positive"
      },
      {
        "name": "V",
        "unit": "K",
        "meaning": "Second shroud temperature, greater than U"
      },
      {
        "name": "p",
        "unit": "W/m^2",
        "meaning": "First electrical input per front area, positive"
      },
      {
        "name": "q",
        "unit": "W/m^2",
        "meaning": "Second input per front area, positive and less than p"
      }
    ],
    "quantity": "Convection coefficient",
    "unit": "W/m^2/K",
    "expected": "(q*(S^4-U^4)-p*(S^4-V^4))/((S-A)*(V^4-U^4))",
    "derivation": [
      "Write R for emissivity times the Stefan–Boltzmann constant. Each watt supplied per square meter leaves by one of two paths.",
      "Subtract the balances. The convection terms cancel. A hotter shroud reduces net outward radiation, so both differences below are positive.",
      "Remove the inferred radiation from the first power reading. Divide the remaining heat flux by the positive plate-to-air temperature difference to recover watts per square meter per kelvin."
    ],
    "stepMath": [
      "p=h(S-A)+R(S^4-U^4),\\qquad q=h(S-A)+R(S^4-V^4)",
      "R=\\frac{p-q}{V^4-U^4}",
      "h=\\frac{p-R(S^4-U^4)}{S-A}"
    ],
    "check": "Let V approach S. Radiation vanishes in the second test, so the inferred coefficient tends to q/(S − A). If the shroud temperatures coincide instead, the two tests cannot separate the losses.",
    "positive": "SAUVpq",
    "hint": "The air sees the same plate in each test. Which heat-loss mechanism remains after subtracting the two steady power balances?",
    "errors": [
      {
        "expression": "p/(S-A)",
        "why": "This sends all of the first input into the air. A cooler shroud also receives net radiation from the front face."
      },
      {
        "expression": "(p-(p-q)*(S-U)/(V-U))/(S-A)",
        "why": "A linear interpolation in shroud temperature treats radiative flux like convection. The changing irradiation is proportional to the fourth power of absolute temperature."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 360,
          "A": 300,
          "U": 280,
          "V": 320,
          "p": 1325.984,
          "q": 1152.416
        },
        "result": 15
      },
      {
        "values": {
          "S": 335,
          "A": 295,
          "U": 260,
          "V": 300,
          "p": 729.23453125,
          "q": 552.72253125
        },
        "result": 8.2
      }
    ],
    "edition": "6a47d264eafb"
  },
  {
    "course": "heat",
    "week": "02",
    "title": "Conductivity with unknown fixture contacts",
    "prompt": "Two steady tests use plane samples of the same material, thickness a then b. The fixture temperatures differ by D in both tests. The unknown total area-specific contact resistance is identical. With one-dimensional conduction, constant properties, no generation and heat fluxes u and v from hot to cold, infer the material conductivity.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "First thickness, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Second thickness, greater than a"
      },
      {
        "name": "D",
        "unit": "K",
        "meaning": "Hot fixture minus cold fixture temperature, positive"
      },
      {
        "name": "u",
        "unit": "W/m^2",
        "meaning": "First heat flux, positive"
      },
      {
        "name": "v",
        "unit": "W/m^2",
        "meaning": "Second heat flux, positive with v below u and bv greater than au"
      }
    ],
    "quantity": "Thermal conductivity",
    "unit": "W/m/K",
    "expected": "u*v*(b-a)/(D*(u-v))",
    "derivation": [
      "Call the shared area-specific contact resistance R and the unknown conductivity k. Write D/u = R + a/k and D/v = R + b/k.",
      "Subtract the first equation from the second. The contacts cancel, leaving D(1/v − 1/u) = (b − a)/k.",
      "Solve for k. Since the thicker sample transmits less heat, the denominator D(u − v) is positive. The condition bv > au gives a positive contact resistance."
    ],
    "check": "For negligible contact resistance, heat flux varies inversely with thickness and the result approaches au/D. When the fluxes are almost equal, a small reading error can change the estimate sharply.",
    "positive": "abDuv",
    "hint": "Divide each measured temperature drop by its own heat flux. Which part of the resulting resistance stays the same across tests?",
    "errors": [
      {
        "expression": "a*u/D",
        "why": "This assigns the entire fixture temperature difference to the first slab. A positive contact drop leaves a smaller temperature change across the material."
      },
      {
        "expression": "(b*v-a*u)/D",
        "why": "Subtracting the two apparent conductivities leaves the effects of both contacts. Each test has a different heat flux and therefore a different contact temperature drop."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.005,
          "b": 0.012,
          "D": 40,
          "u": 5600,
          "v": 3200
        },
        "result": 1.3066666666666666
      },
      {
        "values": {
          "a": 0.002,
          "b": 0.008,
          "D": 18,
          "u": 1600,
          "v": 600
        },
        "result": 0.32
      }
    ],
    "edition": "c583772c8936"
  },
  {
    "course": "heat",
    "week": "03",
    "title": "A buried source between unevenly spaced probes",
    "prompt": "Three temperature probes sit in order along the thickness of a constant-area slab. The center reading M exceeds the neighboring readings L and R. The left and right spacings differ. Heat generation is uniform, conduction is steady and one-dimensional, and conductivity is constant. Infer the volumetric generation rate without assuming that the hottest plane passes through the middle probe.",
    "variables": [
      {
        "name": "k",
        "unit": "W/m/K",
        "meaning": "Thermal conductivity, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Spacing from left to middle, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Spacing from middle to right, positive and different from a"
      },
      {
        "name": "L",
        "unit": "K",
        "meaning": "Left temperature, positive"
      },
      {
        "name": "M",
        "unit": "K",
        "meaning": "Middle temperature, greater than L and R"
      },
      {
        "name": "R",
        "unit": "K",
        "meaning": "Right temperature, positive"
      }
    ],
    "quantity": "Heat generation per volume",
    "unit": "W/m^3",
    "expected": "2*k*((M-L)/a+(M-R)/b)/(a+b)",
    "derivation": [
      "Uniform generation makes the axial temperature field quadratic. Its gradient is linear, so a secant gives the exact midpoint gradient of each interval.",
      "Draw a control volume between the two midpoint planes. Heat leaves in opposite directions. Adding the outward fluxes gives the generated power per unit face area.",
      "The control volume has thickness (a + b)/2. Divide by that positive length to recover power per volume. No derivative was forced to zero at a probe."
    ],
    "stepMath": [
      "T^\\prime_{\\rm left}=(M-L)/a,\\qquad T^\\prime_{\\rm right}=(R-M)/b",
      "q^{\\prime\\prime}_{\\rm out}=k\\left(\\frac{M-L}{a}+\\frac{M-R}{b}\\right)",
      null
    ],
    "check": "As both spacings approach the same d, the result becomes k(2M − L − R)/d². A linear temperature profile has identical secant slopes and would imply no source.",
    "positive": "kabLMR",
    "hint": "In a quadratic temperature field each secant slope equals the derivative at the interval midpoint. How far apart are those two midpoint planes?",
    "errors": [
      {
        "expression": "k*((M-L)/a+(M-R)/b)/(a+b)",
        "why": "The inferred fluxes act at the interval midpoints. Dividing by the full distance between outer probes spreads those fluxes over twice the represented thickness."
      },
      {
        "expression": "4*k*(2*M-L-R)/(a+b)^2",
        "why": "Using a single mean spacing ignores that the two temperature differences span unequal distances. A uniform background gradient would then appear as a source."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 3,
          "a": 0.004,
          "b": 0.008,
          "L": 311,
          "M": 319,
          "R": 305
        },
        "result": 1875000.0000000014
      },
      {
        "values": {
          "k": 16,
          "a": 0.018,
          "b": 0.006,
          "L": 351,
          "M": 365,
          "R": 362
        },
        "result": 1703703.7037037136
      }
    ],
    "edition": "854348865faa"
  },
  {
    "course": "heat",
    "week": "04",
    "title": "Which part of a fin rejects more heat?",
    "prompt": "A straight uniform fin loses heat by convection to air at A. Its tip is insulated, the base is hotter than the air and the side coefficient and conductivity are uniform. Thermometers report absolute temperatures M at midlength and T at the tip. Using the steady one-dimensional model below, find the ratio of heat rejected from the outer half to heat rejected from the half nearest the base. No radiation or internal generation occurs.",
    "givenMath": [
      "T_f(x)-A=(T-A)\\cosh[m(L-x)],\\quad 0\\le x\\le L,\\quad m>0",
      "\\sinh(2z)=2\\sinh z\\cosh z"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "K",
        "meaning": "Air temperature, positive"
      },
      {
        "name": "M",
        "unit": "K",
        "meaning": "Midpoint temperature, greater than T"
      },
      {
        "name": "T",
        "unit": "K",
        "meaning": "Tip temperature, greater than A"
      }
    ],
    "quantity": "Outer-half heat divided by inner-half heat",
    "unit": "1",
    "expected": "((T-A)/(2*(M-A)))/(1-(T-A)/(2*(M-A)))",
    "derivation": [
      "Differentiate the measured-temperature model. The axial conduction rate is proportional to the hyperbolic sine of the distance remaining to the tip.",
      "Set z = mL/2. The midpoint-to-base conduction ratio gives the fraction of total heat lost from the outer half. Use the midpoint temperature to eliminate the unknown shape parameter.",
      "The inner half loses the remaining fraction 1 − f. Divide f by that fraction. Since M exceeds T, the inner half loses more heat even though the areas match."
    ],
    "stepMath": [
      "\\dot Q(x)=kA_c m(T-A)\\sinh[m(L-x)]",
      "f=\\frac{\\sinh z}{\\sinh(2z)}=\\frac1{2\\cosh z}=\\frac{T-A}{2(M-A)}",
      null
    ],
    "check": "For an almost isothermal fin, T approaches M and the two halves reject equal heat. A tip very close to air temperature compared with the midpoint signals little heat loss from the outer half.",
    "positive": "AMT",
    "hint": "At the insulated tip there is no through-flow of heat. The heat leaving the outer half must first conduct through the midpoint section.",
    "errors": [
      {
        "expression": "(T-A)/(2*(M-A))",
        "why": "This gives the share of the total heat removed by the outer half. The denominator of the requested ratio excludes that outer share."
      },
      {
        "expression": "(T-A)/(M-A)",
        "why": "These are pointwise temperature differences. Each half loses heat over a range of temperatures, so use the difference of its entering and leaving conduction rates."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 293,
          "M": 335,
          "T": 305
        },
        "result": 0.16666666666666666
      },
      {
        "values": {
          "A": 300,
          "M": 318,
          "T": 313
        },
        "result": 0.5652173913043478
      }
    ],
    "edition": "7f37a25bc39b"
  },
  {
    "course": "heat",
    "week": "05",
    "title": "Temperature swing after many heater cycles",
    "prompt": "A lumped body loses heat to fixed ambient through conductance G. A heater alternates between power P and zero. Each on interval retains fraction f of the starting deviation from its own equilibrium. Each off interval similarly retains fraction g. With constant properties and no other heat source, find peak minus trough temperature in the repeating cycle.",
    "variables": [
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Thermal conductance, positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Power during the on interval, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "On-interval retention, strictly between zero and one"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Off-interval retention, strictly between zero and one"
      }
    ],
    "quantity": "Peak-to-trough temperature difference",
    "unit": "K",
    "expected": "P*(1-f)*(1-g)/(G*(1-f*g))",
    "derivation": [
      "Work in temperatures above ambient. Let x be the trough before heating and y the peak after heating. The on equilibrium is P/G, so y = fx + (1 − f)P/G.",
      "The off equilibrium is zero. Repetition requires x = gy. Therefore (1 − fg)y = (1 − f)P/G.",
      "The swing is y − x = (1 − g)y. Both G and 1 − fg are positive."
    ],
    "check": "If the off interval is long enough for a complete return to ambient, g approaches zero and the swing becomes the rise from a single heating interval.",
    "positive": "GPfg",
    "hint": "Give the peak and trough separate names. Which temperature after cooling must match the starting temperature before heating?",
    "errors": [
      {
        "expression": "P*(1-f)/(G*(1-f*g))",
        "why": "This is the peak above ambient. Some heat remains after the off interval, so subtract the trough above ambient as well."
      },
      {
        "expression": "P*(1-f)*(1-g)/G",
        "why": "This is the drop during the first off interval if the body starts at ambient. Later cycles begin warmer because the off interval does not erase the previous rise."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 6,
          "P": 150,
          "f": 0.55,
          "g": 0.39
        },
        "result": 8.736473583704646
      },
      {
        "values": {
          "G": 1.5,
          "P": 18,
          "f": 0.9,
          "g": 0.72
        },
        "result": 0.9545454545454543
      }
    ],
    "edition": "e6f9bf0f1da2"
  },
  {
    "course": "heat",
    "week": "06",
    "title": "A diffusivity test with a late start signal",
    "prompt": "A thick block starts at one uniform temperature. Its surface jumps to a new constant temperature at an unknown clock time. Two probes at depths x and y reach the same normalized response at clock times a and b. For that response the half-space solution gives the same positive similarity coordinate z. Estimate thermal diffusivity assuming constant properties, negligible sensor lag and no influence from other faces.",
    "givenMath": [
      "z=\\frac{\\text{depth}}{2\\sqrt{\\alpha\\,(\\text{elapsed time})}}"
    ],
    "variables": [
      {
        "name": "x",
        "unit": "m",
        "meaning": "First probe depth, positive"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Second probe depth, greater than x"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "First crossing time on the common clock, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Second crossing time, greater than a"
      },
      {
        "name": "z",
        "unit": "1",
        "meaning": "Similarity coordinate for the selected temperature fraction, positive"
      }
    ],
    "quantity": "Thermal diffusivity",
    "unit": "m^2/s",
    "expected": "(y^2-x^2)/(4*z^2*(b-a))",
    "derivation": [
      "The penetration scale grows as the square root of elapsed time from the surface step. Both probes use the same unknown origin.",
      "Subtract the shallow reading from the deeper one. The origin cancels because the coefficients of elapsed time match.",
      "Divide by the positive factor 4z²(b − a). The difference of the squared depths divided by time has the required units of square meters per second."
    ],
    "stepMath": [
      "x^2=4z^2\\alpha(a-t_0),\\qquad y^2=4z^2\\alpha(b-t_0)",
      "y^2-x^2=4z^2\\alpha(b-a)",
      null
    ],
    "check": "Adding the same clock offset to both readings changes neither the estimate nor its units. If the step occurred at zero and the second probe is twice as deep, its crossing time is four times the first.",
    "positive": "xyabz",
    "hint": "Call the unknown step time t₀. Square the similarity coordinate at each probe before subtracting the equations.",
    "errors": [
      {
        "expression": "(y-x)^2/(4*z^2*(b-a))",
        "why": "The temperature field at the first crossing is no longer uniform. The deeper probe does not begin a fresh half-space experiment at the shallower depth."
      },
      {
        "expression": "x^2/(4*z^2*a)",
        "why": "This takes the clock origin as the surface step. Only the interval between the two recorded crossings is known independently of the trigger."
      }
    ],
    "samples": [
      {
        "values": {
          "x": 0.004,
          "y": 0.009,
          "a": 6,
          "b": 22.25,
          "z": 0.5
        },
        "result": 0.000004
      },
      {
        "values": {
          "x": 0.002,
          "y": 0.006,
          "a": 1.5,
          "b": 4.7,
          "z": 1
        },
        "result": 0.0000024999999999999998
      }
    ],
    "edition": "3e71b3cdf9b4"
  },
  {
    "course": "heat",
    "week": "07",
    "title": "Where should one flux gauge represent the trailing strip?",
    "prompt": "An isothermal flat plate is heated above a uniform free stream. A laminar boundary layer develops from the leading edge. The local coefficient follows the given inverse-square-root law all the way to the trailing edge at L. Only the strip from a downstream station a to L enters a heat audit. The coefficient at a is r times that at L. At what distance from the leading edge would one local flux reading equal the strip average? Take constant width and negligible edge effects.",
    "givenMath": [
      "h(x)=h_L\\sqrt{L/x},\\qquad 0<a<L,\\qquad r=h(a)/h_L"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Distance from the leading edge to the trailing edge, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Ratio of the coefficient at a to that at L, greater than one"
      }
    ],
    "quantity": "Station of the representative gauge",
    "unit": "m",
    "expected": "L*(r+1)^2/(4*r^2)",
    "derivation": [
      "Take the trailing coefficient as reference. Squaring the measured ratio places the strip start at a = L/r². The uniform temperature difference makes the heat-flux ratios identical to the coefficient ratios.",
      "Integrate the local coefficient over just this downstream strip. Its length is positive because r exceeds one.",
      "Set the local ratio at the gauge equal to that mean. Square and solve for the distance. The coefficient decreases strictly along the strip, so the station is unique."
    ],
    "stepMath": [
      null,
      "\\frac{\\bar h}{h_L}=\\frac{1}{L-a}\\int_a^L\\sqrt{\\frac Lx}\\,dx=\\frac{2}{1+1/r}",
      "\\sqrt{L/x_*}=\\bar h/h_L"
    ],
    "check": "As the strip shrinks toward the trailing edge, r approaches one and the station approaches L. Extending toward the entire plate sends the representative station to L/4, where local flux is twice the trailing value.",
    "positive": "Lr",
    "hint": "Use the measured coefficient ratio to locate the strip start. Integrate from there, preserving the original leading edge as the origin.",
    "errors": [
      {
        "expression": "L*(1+1/r^2)/2",
        "why": "The geometric midpoint would give the correct average for a linear flux profile. The inverse-square-root profile weights the upstream part of this strip more heavily."
      },
      {
        "expression": "L/r^2+(L-L/r^2)/4",
        "why": "This restarts boundary-layer growth at the gauge strip. Air has already crossed a heated plate before it reaches the strip."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.6,
          "r": 2
        },
        "result": 0.33749999999999997
      },
      {
        "values": {
          "L": 0.32,
          "r": 1.5
        },
        "result": 0.2222222222222222
      }
    ],
    "edition": "cff213de8ebb"
  },
  {
    "course": "heat",
    "week": "08",
    "title": "Correct an area-average traverse for the moving liquid",
    "prompt": "At one section of a circular tube a scanner reports the area-average liquid temperature A, centerline value C and fluid temperature W at the wall. Assume fully developed laminar velocity, constant density and heat capacity, and the fitted axisymmetric temperature profile below. Find the bulk temperature that belongs in the stream energy balance. The thermal field need not be fully developed.",
    "givenMath": [
      "s=(r/R)^2,\\qquad v=v_{\\max}(1-s),\\qquad T=C+as+bs^2"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "K",
        "meaning": "Area-average temperature, positive"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Centerline temperature, positive"
      },
      {
        "name": "W",
        "unit": "K",
        "meaning": "Wall-adjacent fluid temperature, positive and different from C"
      }
    ],
    "quantity": "Bulk fluid temperature",
    "unit": "K",
    "expected": "A+(C-W)/6",
    "derivation": [
      "Let s run from zero at the center to one at the wall. The ring area is πR² ds. Use the area reading and wall value to constrain the two fitted coefficients.",
      "Weight each annulus by its local velocity. The peak speed, density and area factors cancel. The integral of the normalized velocity is one half.",
      "Subtract the ordinary area mean. Both fitted coefficients enter the correction through their sum, which the wall reading fixes."
    ],
    "stepMath": [
      "A=C+a/2+b/3,\\qquad W=C+a+b",
      "T_m=2\\int_0^1(1-s)(C+as+bs^2)\\,ds=C+\\frac a3+\\frac b6",
      "T_m-A=-\\frac{a+b}{6}=\\frac{C-W}{6}"
    ],
    "check": "A hot center gives a bulk temperature above the area average because more fluid travels near the center. A uniform profile makes both averages equal.",
    "positive": "ACW",
    "hint": "Use the squared radius fraction s as integration coordinate. Equal increments of s correspond to equal annular areas.",
    "errors": [
      {
        "expression": "A",
        "why": "The scan counts patches of equal area equally. The slower fluid near the wall transports less energy through each patch."
      },
      {
        "expression": "A+(W-C)/6",
        "why": "This places extra weight on the wall. The parabolic velocity profile vanishes there and is largest at the center."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 324,
          "C": 342,
          "W": 302
        },
        "result": 330.6666666666667
      },
      {
        "values": {
          "A": 295,
          "C": 284,
          "W": 309
        },
        "result": 290.8333333333333
      }
    ],
    "edition": "cb3d675f5954"
  },
  {
    "course": "heat",
    "week": "09",
    "title": "A fan criterion with a temperature-dependent expansion coefficient",
    "prompt": "An upward air stream of speed U passes a warm vertical panel of height L. A screening rule requires the Richardson number to stay at or below r. Use the ideal-gas expansion coefficient evaluated at the arithmetic mean of wall and free-stream absolute temperatures. Treat the stated screen as the model and find the greatest permitted wall rise above ambient air.",
    "givenMath": [
      "Ri=\\frac{g\\beta (T_w-T)L}{U^2},\\qquad 0<rU^2<0.1gL"
    ],
    "variables": [
      {
        "name": "U",
        "unit": "m/s",
        "meaning": "Imposed air speed, positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Panel height, positive"
      },
      {
        "name": "T",
        "unit": "K",
        "meaning": "Free-stream temperature, positive"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Gravity magnitude, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Richardson limit, positive with r times U squared below 0.1 times gL"
      }
    ],
    "quantity": "Wall-to-air temperature rise at the screening boundary",
    "unit": "K",
    "expected": "2*r*U^2*T/(2*g*L-r*U^2)",
    "derivation": [
      "The film temperature is T + d/2. Use its reciprocal for the expansion coefficient. The Richardson number rises with d because T is positive.",
      "At the largest permitted rise, set Ri equal to r and collect the terms containing d.",
      "The assumed speed range keeps the coefficient of d positive, so smaller rises also satisfy the inequality. Both gL and U² are squared speeds. Their ratio leaves the answer in kelvins."
    ],
    "stepMath": [
      "Ri=\\frac{gLd}{U^2(T+d/2)}",
      "(gL-rU^2/2)d=rU^2T",
      null
    ],
    "check": "With rU² small compared with gL the rise approaches rU²T/(gL), the approximation obtained at ambient properties. Passing this screen alone gives no heat-transfer coefficient.",
    "positive": "ULTgr",
    "hint": "Represent the wall temperature by T plus an unknown rise d. Where does d appear a second time inside the buoyancy term?",
    "errors": [
      {
        "expression": "r*U^2*T/(g*L)",
        "why": "This freezes the expansion coefficient at ambient temperature even as the wall warms. The specified film temperature gives a slightly smaller coefficient."
      },
      {
        "expression": "r*U^2*T/(g*L+r*U^2/2)",
        "why": "The film warms with the wall. After multiplying by the film temperature, the term proportional to d begins on the right and must be subtracted on the left."
      }
    ],
    "samples": [
      {
        "values": {
          "U": 1.2,
          "L": 0.5,
          "T": 300,
          "g": 9.81,
          "r": 0.1
        },
        "result": 8.938547486033519
      },
      {
        "values": {
          "U": 0.75,
          "L": 0.35,
          "T": 295,
          "g": 9.81,
          "r": 0.25
        },
        "result": 12.334838601772871
      }
    ],
    "edition": "786ddfc76986"
  },
  {
    "course": "heat",
    "week": "10",
    "title": "Separate emitted flux from reflection",
    "prompt": "An opaque diffuse gray surface stays at fixed temperature and emissivity. Uniform irradiation increases from a to b. The measured total outgoing flux changes from u to v. Assume all fluxes are hemispherical, with unchanged surface properties and no transmission. Infer the part of the outgoing flux supplied by thermal emission alone.",
    "variables": [
      {
        "name": "a",
        "unit": "W/m^2",
        "meaning": "Initial irradiation, positive"
      },
      {
        "name": "b",
        "unit": "W/m^2",
        "meaning": "Final irradiation, greater than a"
      },
      {
        "name": "u",
        "unit": "W/m^2",
        "meaning": "Initial outgoing flux, positive"
      },
      {
        "name": "v",
        "unit": "W/m^2",
        "meaning": "Final flux with 0 < v − u < b − a and bu > av"
      }
    ],
    "quantity": "Emitted flux",
    "unit": "W/m^2",
    "expected": "(b*u-a*v)/(b-a)",
    "derivation": [
      "The measured outgoing flux is the emitted flux E plus the reflected fraction r of irradiation. Thus u = E + ra and v = E + rb.",
      "Only reflection changes. Divide v − u by the positive irradiation increase b − a to infer r, which lies strictly between zero and one.",
      "Subtract ra from u. The resulting flux is positive under the stated consistency condition bu > av."
    ],
    "check": "As the reflected fraction approaches zero, both outgoing measurements converge to the same emission even if the irradiation levels differ strongly.",
    "positive": "abuv",
    "hint": "Imagine extending the straight line through the two measurements back to zero irradiation. What physical process would still produce an outgoing flux?",
    "errors": [
      {
        "expression": "u-a",
        "why": "This is the first net outward radiative flux. Emission is just one contribution to the outward flux, and the incoming radiation is partly reflected."
      },
      {
        "expression": "u-a*(1-(v-u)/(b-a))",
        "why": "The slope of outgoing flux against irradiation measures the reflected fraction. Its complement is the absorbed fraction, which is not the part added to the emitted flux."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 400,
          "b": 800,
          "u": 650,
          "v": 730
        },
        "result": 570
      },
      {
        "values": {
          "a": 120,
          "b": 600,
          "u": 510,
          "v": 798
        },
        "result": 438
      }
    ],
    "edition": "6f5c0050382a"
  },
  {
    "course": "heat",
    "week": "11",
    "title": "Split a boiler duty from two outlet qualities",
    "prompt": "Two parallel channels divide a saturated liquid feed at the same pressure. Fraction f of the mass enters channel A and the rest enters B. They absorb total power P and both leave as equilibrium liquid–vapor mixtures. The outlet vapor mass fraction of A exceeds that of B by d. With negligible pressure, speed and height changes and no work or leakage, find the heat rate absorbed in A.",
    "givenMath": [
      "fd<\\frac{P}{mL}<1-(1-f)d"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg/s",
        "meaning": "Total inlet mass rate, positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Share of inlet flow to A, strictly between zero and one"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Total heat rate absorbed in both channels, positive"
      },
      {
        "name": "L",
        "unit": "J/kg",
        "meaning": "Specific latent heat of vaporization, positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Quality in A minus quality in B, strictly between zero and one"
      }
    ],
    "quantity": "Heat rate absorbed in channel A",
    "unit": "W",
    "expected": "f*P+f*(1-f)*m*L*d",
    "derivation": [
      "Let x and y be the outlet vapor fractions in A and B. Each kilogram converted to vapor absorbs latent heat L. The combined power gives a weighted mean.",
      "Use y = x − d and isolate x. The consistency bounds keep both fractions strictly inside the two-phase range.",
      "Only fm kilograms per second pass through A. Multiply that flow by xL to get the duty in watts. The extra duty in A above its proportional share is exactly the deficit in B."
    ],
    "stepMath": [
      "P=mL[fx+(1-f)y]",
      "x=P/(mL)+(1-f)d,\\qquad y=P/(mL)-fd",
      null
    ],
    "check": "Equal qualities would split the heat in proportion to mass flow. As the flow share of A approaches one, its share of the heat approaches the full duty for compatible outlet states.",
    "positive": "mfPLd",
    "hint": "The total heat rate fixes the flow-weighted mean quality. Does the outlet with more vapor exceed that mean by the full measured difference?",
    "errors": [
      {
        "expression": "f*P+f*m*L*d",
        "why": "The mixed outlet quality lies between the two channel qualities. Adding the full difference d to that mean overshoots the quality in A."
      },
      {
        "expression": "f*(P+m*L*d/2)",
        "why": "A half-difference correction assumes equal flow in the two branches. The actual flow split supplies the weight of channel B."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.24,
          "f": 0.3,
          "P": 180000,
          "L": 2200000,
          "d": 0.25
        },
        "result": 81720
      },
      {
        "values": {
          "m": 1.5,
          "f": 0.7,
          "P": 98000,
          "L": 180000,
          "d": 0.12
        },
        "result": 75404
      }
    ],
    "edition": "1d9f4656a687"
  },
  {
    "course": "heat",
    "week": "12",
    "title": "Two exchanger cores with opposite stream order",
    "prompt": "Hot oil passes through cores 1 then 2. Cold liquid crosses the same two cores in the opposite order, entering core 2 first. Each core has a known effectiveness based on its own inlet temperatures. Use steady sensible heating, constant capacity rates, no external losses and complete mixing between cores on each side. The hot stream has the lower capacity rate. Find the combined effectiveness relative to the two external inlets, with the oil entering hotter.",
    "variables": [
      {
        "name": "a",
        "unit": "W/K",
        "meaning": "Oil capacity rate, positive"
      },
      {
        "name": "b",
        "unit": "W/K",
        "meaning": "Cold-stream capacity rate, greater than a"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Core 1 effectiveness, strictly between zero and one"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Core 2 effectiveness, strictly between zero and one"
      }
    ],
    "quantity": "Overall heat exchanger effectiveness",
    "unit": "1",
    "expected": "(e+f-e*f*(1+a/b))/(1-e*f*a/b)",
    "derivation": [
      "Let D be the external inlet temperature difference. Divide the two heat rates by aD to obtain x and y. Core 2 warms the cold inlet to core 1 by ayD/b.",
      "Core 1 cools the hot inlet to core 2 by xD. Substitute the second balance into the first.",
      "Since e, f and a/b lie between zero and one, the coefficient of x is positive. Solve and add x + y for the dimensionless composite effectiveness."
    ],
    "stepMath": [
      "x=e(1-ay/b)",
      "y=f(1-x),\\qquad (1-efa/b)x=e(1-fa/b)",
      "x+y=f+(1-f)x"
    ],
    "check": "As the cold capacity rate becomes very large, the cold temperature barely changes. The two cores then leave fraction (1 − e)(1 − f) of the initial temperature gap on the hot side.",
    "positive": "abef",
    "hint": "Express both core duties as fractions of the same maximum external duty. Each core changes an inlet temperature used by the other one.",
    "errors": [
      {
        "expression": "e+f-e*f",
        "why": "This treats the cold inlet to core 1 as unchanged by core 2. It fits a reservoir of effectively infinite capacity rate."
      },
      {
        "expression": "e+f",
        "why": "Both cores would have to see the entire external temperature difference. Each has an inlet whose temperature was already changed by the other core."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 900,
          "b": 1600,
          "e": 0.55,
          "f": 0.6
        },
        "result": 0.7789716039907905
      },
      {
        "values": {
          "a": 230,
          "b": 310,
          "e": 0.78,
          "f": 0.45
        },
        "result": 0.8363937715357438
      }
    ],
    "edition": "126899f55b72"
  },
  {
    "course": "heat",
    "week": "13",
    "title": "Evaporation cools its own driving surface",
    "prompt": "A wet panel draws heat only from a fixed warm backing through conductance G. All heat supplies steady evaporation. At the backing temperature the vapor mass concentration excess over bulk air is c. Each kelvin of surface cooling reduces that excess by s. Use a dilute linear mass transfer law over area A. How far below backing temperature does the surface settle?",
    "variables": [
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Thermal conductance to backing, positive"
      },
      {
        "name": "c",
        "unit": "kg/m^3",
        "meaning": "Concentration excess without cooling, positive"
      },
      {
        "name": "s",
        "unit": "kg/m^3/K",
        "meaning": "Concentration decrease per kelvin of cooling, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Wetted area, positive"
      },
      {
        "name": "k",
        "unit": "m/s",
        "meaning": "Mass transfer coefficient, positive"
      },
      {
        "name": "L",
        "unit": "J/kg",
        "meaning": "Latent heat per unit mass, positive"
      }
    ],
    "quantity": "Backing minus surface temperature",
    "unit": "K",
    "expected": "A*k*L*c/(G+A*k*L*s)",
    "derivation": [
      "If the temperature drop is x, the mass flow rate is Ak(c − sx). The latent heat demand is this rate times L.",
      "The backing supplies heat at rate Gx. Equate the two rates and collect the terms proportional to x.",
      "The sum G + AkLs is positive and has units of thermal conductance. The resulting drop stays below c/s, keeping the vapor excess positive."
    ],
    "check": "Very fast mass transfer pushes the drop toward c/s. Further cooling would eliminate the vapor driving difference, so increasing transfer cannot cool the surface without bound in this model.",
    "positive": "GcsAkL",
    "hint": "Write the energy supplied and the mass lost using the same unknown temperature drop. Which factor converts a mass rate to a heat rate?",
    "errors": [
      {
        "expression": "A*k*L*c/G",
        "why": "This uses the vapor excess at the warm backing temperature. The surface cools, reducing evaporation and the power needed from the backing."
      },
      {
        "expression": "A*k*L*c/(G+2*A*k*L*s)",
        "why": "This counts the concentration correction twice. Only the surface concentration changes with the temperature drop. The bulk air concentration stays fixed."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 3,
          "c": 0.008,
          "s": 0.001,
          "A": 0.06,
          "k": 0.02,
          "L": 2400000
        },
        "result": 3.9183673469387754
      },
      {
        "values": {
          "G": 8,
          "c": 0.014,
          "s": 0.0008,
          "A": 0.12,
          "k": 0.025,
          "L": 2320000
        },
        "result": 7.1816037735849045
      }
    ],
    "edition": "3488129e9b43"
  },
  {
    "course": "heat",
    "week": "14",
    "title": "A chip whose leakage power rises as it warms",
    "prompt": "In a sealed module the chip draws baseline power B plus g watts for every kelvin its junction rises above ambient. A separate component dissipates fixed power P directly into the same case. The chip sees junction-to-case resistance R. The case rejects all heat through constant conductance G to ambient. In the stated linear steady model, what is the largest baseline power consistent with junction rise no greater than D?",
    "givenMath": [
      "GD>P+gD(1+GR)"
    ],
    "variables": [
      {
        "name": "g",
        "unit": "W/K",
        "meaning": "Additional chip power per kelvin of junction rise, positive"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Other power at the case, positive"
      },
      {
        "name": "R",
        "unit": "K/W",
        "meaning": "Chip-to-case thermal resistance, positive"
      },
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Case-to-ambient conductance, positive"
      },
      {
        "name": "D",
        "unit": "K",
        "meaning": "Allowed junction rise above ambient, positive"
      }
    ],
    "quantity": "Maximum baseline chip power",
    "unit": "W",
    "expected": "(G*D-P)/(1+G*R)-g*D",
    "derivation": [
      "Use X for total chip power including leakage. The junction-to-case drop depends on X. The rise of the whole case includes the other component as well.",
      "Recover the allowable total from this series path with a separate case load. At the limit, gD watts of that allowance are already spent on leakage.",
      "The supplied inequality makes B positive and ensures g(R + 1/G) is below one. Each extra watt of baseline power increases the equilibrium temperature, so equality sets the maximum."
    ],
    "stepMath": [
      "D=RX+(P+X)/G",
      "X=\\frac{GD-P}{1+GR},\\qquad B=X-gD",
      null
    ],
    "check": "Shut off the leakage term in the model. The allowable chip power then equals the rise left after subtracting P/G, divided by the total path resistance R + 1/G.",
    "positive": "gPRGD",
    "hint": "At the limit, leakage depends on the junction rise. Which watts flow through both resistances, and which pass through only the case?",
    "errors": [
      {
        "expression": "(G*D-P)/(1+G*R)",
        "why": "This is the total permissible chip power at the hot junction. The extra leakage must come out of that allowance before setting B."
      },
      {
        "expression": "G*D/(1+G*R)-P-g*D",
        "why": "This charges the separate component for the junction-to-case resistance too. Its heat enters at the case, downstream of R."
      }
    ],
    "samples": [
      {
        "values": {
          "g": 0.04,
          "P": 16,
          "R": 0.65,
          "G": 4,
          "D": 40
        },
        "result": 38.4
      },
      {
        "values": {
          "g": 0.12,
          "P": 9,
          "R": 0.38,
          "G": 2.5,
          "D": 30
        },
        "result": 30.246153846153845
      }
    ],
    "edition": "bf99e2d77ab6"
  }
] satisfies Application[]
