import type {Application} from '../check'

export default [
  {
    "course": "manufacture",
    "week": "01",
    "title": "Balance cleanup on two eccentric surfaces",
    "prompt": "A model ring blank has circular inside and outside surfaces whose parallel axes are separated by e. The finished surfaces must be concentric. The common finish axis can lie anywhere on the segment between the raw axes. Ignore tilt and form error. Assume the radial allowances permit an interior balance with positive stock. What is the greatest achievable minimum radial stock across both surfaces?",
    "givenMath": [
      "|(B-D)-(d-b)|<2e<B-D+d-b"
    ],
    "variables": [
      {
        "name": "B",
        "unit": "m",
        "meaning": "Outside diameter of the blank, positive"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Finished outside diameter, positive and less than B"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Diameter of the raw opening, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Finished bore diameter, greater than b and less than D"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Separation of the two raw axes, positive"
      }
    ],
    "quantity": "Best simultaneous radial cleanup allowance",
    "unit": "m",
    "expected": "(B-D+d-b-2*e)/4",
    "derivation": [
      "Moving the finish axis a distance x from the raw outside axis toward the raw bore costs outside stock but improves bore stock.",
      "The smaller allowance rises until the two are equal, then falls. The stated conditions put this crossing strictly inside the segment.",
      "Their sum is independent of x. At the best compromise each allowance is half of that sum."
    ],
    "stepMath": [
      "s_o=\\frac{B-D}{2}-x,\\qquad s_i=\\frac{d-b}{2}-(e-x)",
      "s_o=s_i,\\qquad x=\\frac{B-D-d+b+2e}{4}",
      "s_{\\rm best}=\\frac{s_o+s_i}{2}=\\frac{B-D+d-b-2e}{4}"
    ],
    "check": "If the two nominal radial allowances match, the finish axis lands halfway between the raw axes. Each surface then loses exactly half the eccentricity from its allowance.",
    "positive": "BDbde",
    "hint": "Moving the axis a little toward the bore has opposite effects on the two limiting sides. What happens to their sum?",
    "errors": [
      {
        "expression": "(B-D+d-b)/4",
        "why": "This averages the two allowances for concentric surfaces. The raw axis separation consumes a total radial allowance e."
      },
      {
        "expression": "(B-D+d-b-4*e)/4",
        "why": "Charging the full eccentricity against both surfaces double-counts it. The two axis distances sum to e."
      }
    ],
    "samples": [
      {
        "values": {
          "B": 0.065,
          "D": 0.061,
          "b": 0.033,
          "d": 0.036,
          "e": 0.001
        },
        "result": 0.00125
      },
      {
        "values": {
          "B": 0.052,
          "D": 0.05,
          "b": 0.025,
          "d": 0.0275,
          "e": 0.0006
        },
        "result": 0.000825
      }
    ],
    "edition": "e1cfd3e7f42f"
  },
  {
    "course": "manufacture",
    "week": "02",
    "title": "Cooling area lost at an internal join",
    "prompt": "A virtual casting model uses freezing time proportional to (volume / cooling area)² with one common mold coefficient. Compare a single rectangular block of dimensions a by b by c with one continuous bar formed from n such blocks end to end along c. Only exterior faces cool. Find the bar’s predicted time divided by the single block’s time.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "First transverse side, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Second transverse side, positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Length of each block, positive"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Integer number of blocks, at least two"
      }
    ],
    "quantity": "Freezing time ratio",
    "unit": "1",
    "expected": "(n*(a*b+c*(a+b))/(a*b+n*c*(a+b)))^2",
    "derivation": [
      "For one block the external area is 2[ab + c(a + b)]. Its volume is abc.",
      "The bar has n times that volume. Its four long faces gain area with length, but only the two outer ends cool. Its area is 2[ab + nc(a + b)].",
      "Form the ratio of volumes per cooling area. The common factor two cancels and the positive areas allow division. Square the modulus ratio because the mold coefficient is unchanged."
    ],
    "check": "For very many blocks the predicted time approaches a finite multiple of the single-block time. Added long faces continue to cool the extra volume even as the fraction of area on the ends vanishes.",
    "positive": "abcn",
    "hint": "Count the faces still exposed after joining the blocks. Which area terms grow with the number of blocks, and where does the time exponent enter?",
    "errors": [
      {
        "expression": "n^2",
        "why": "This adds all the volume but holds cooling area fixed. The four long faces grow with the bar’s length."
      },
      {
        "expression": "n*(a*b+c*(a+b))/(a*b+n*c*(a+b))",
        "why": "This is the ratio of cooling moduli. The requested quantity is time, which follows the square law in this model."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.04,
          "b": 0.03,
          "c": 0.02,
          "n": 3
        },
        "result": 2.0864197530864192
      },
      {
        "values": {
          "a": 0.08,
          "b": 0.13,
          "c": 0.05,
          "n": 8
        },
        "result": 3.1371014076414814
      }
    ],
    "edition": "47d185c67921"
  },
  {
    "course": "manufacture",
    "week": "03",
    "title": "Separate hardening from the growing contact area",
    "prompt": "A virtual compression record gives the tangent slope k of force against actuator travel at one instant. The actuator travel includes elastic frame motion. Model the specimen as uniform, incompressible and in full contact, with no friction. Positive specimen shortening dx adds true compressive strain dx/h. Given the current true flow stress, what is its local derivative with respect to true compressive strain?",
    "givenMath": [
      "0<Ck<1,\\qquad kh^2>sV(1-Ck)"
    ],
    "variables": [
      {
        "name": "V",
        "unit": "m^3",
        "meaning": "Constant material volume, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Current specimen height, positive"
      },
      {
        "name": "s",
        "unit": "Pa",
        "meaning": "Current compressive flow stress magnitude, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Measured tangent force per actuator travel, positive"
      },
      {
        "name": "C",
        "unit": "m/N",
        "meaning": "Constant series frame compliance, positive"
      }
    ],
    "quantity": "Tangent hardening modulus",
    "unit": "Pa",
    "expected": "k*h^2/(V*(1-C*k))-s",
    "derivation": [
      "Subtract frame travel C dF from actuator travel to recover the increment of specimen shortening.",
      "The force grows for two reasons. Stress changes with true strain and area increases as h falls. Write H for the stress derivative and use dh = −dx.",
      "Equate the two tangents. Remove the contribution from increasing area to isolate material hardening."
    ],
    "stepMath": [
      "\\frac{dx}{dF}=\\frac1k-C,\\qquad\\frac{dF}{dx}=\\frac{k}{1-Ck}",
      "F=\\frac{sV}{h},\\qquad\\frac{dF}{dx}=\\frac{V}{h^2}(H+s)",
      "H=\\frac{kh^2}{V(1-Ck)}-s"
    ],
    "check": "With a perfectly plastic material the force still rises as the contact area grows. Setting the corrected tangent to sV divided by h squared returns zero hardening.",
    "positive": "VhskC",
    "hint": "The measured travel includes frame displacement, and a change in force includes a change in area. Remove those effects separately.",
    "errors": [
      {
        "expression": "k*h^2/V-s",
        "why": "This treats actuator travel as specimen travel. A compliant frame makes the measured force slope lower than the specimen slope."
      },
      {
        "expression": "k*h^2/(V*(1-C*k))",
        "why": "The corrected force slope still includes geometric stiffening. Differentiating the current area gives an extra term even at constant stress."
      }
    ],
    "samples": [
      {
        "values": {
          "V": 0.000015,
          "h": 0.025,
          "s": 260000000,
          "k": 9000000,
          "C": 1e-8
        },
        "result": 152087912.08791
      },
      {
        "values": {
          "V": 0.000008,
          "h": 0.018,
          "s": 180000000,
          "k": 6400000,
          "C": 2e-8
        },
        "result": 117247706.42202
      }
    ],
    "edition": "2e38767b7e49"
  },
  {
    "course": "manufacture",
    "week": "04",
    "title": "Recover a bend factor despite a length zero error",
    "prompt": "Two virtual coupons share a thickness and the same calibrated neutral-axis fraction K measured from the inside. The record subtracts exact straight tangent lengths from each reported flat length. Both flat lengths include one identical additive error. Use released bend turn angles in radians. Assuming the data admit a neutral axis inside the sheet, what common K fits both coupons?",
    "variables": [
      {
        "name": "a",
        "unit": "rad",
        "meaning": "First turn angle, positive"
      },
      {
        "name": "b",
        "unit": "rad",
        "meaning": "Second turn angle, greater than a and less than a half turn"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "First inside bend radius, positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Second inside bend radius, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Common sheet thickness, positive"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "First reported flat length minus its straight lengths, positive"
      },
      {
        "name": "Y",
        "unit": "m",
        "meaning": "Second reported flat length minus its straight lengths, positive"
      }
    ],
    "quantity": "Neutral-axis depth as a fraction of thickness",
    "unit": "1",
    "expected": "(Y-X-b*s+a*r)/(t*(b-a))",
    "derivation": [
      "The arc length follows the neutral axis. Use the turn angle, measured from a straight sheet, and add the same unknown zero error z to both records.",
      "Subtract the inside-radius arc from each record. The remainder contains a term proportional to the turn and a common offset.",
      "The different turn angles separate a length error from a fractional depth. Divide by the difference in angle and the common thickness."
    ],
    "stepMath": [
      "X=a(r+Kt)+z,\\qquad Y=b(s+Kt)+z",
      "Y-bs-(X-ar)=(b-a)Kt",
      "K=\\frac{Y-X-bs+ar}{t(b-a)}"
    ],
    "check": "Adding the same amount to both reported lengths leaves K unchanged. With equal turn angles the two records could no longer distinguish the neutral depth from the zero error.",
    "positive": "abrstXY",
    "hint": "After removing each inside-radius arc, which part of the residual depends on how far the sheet turns?",
    "errors": [
      {
        "expression": "(Y-b*s)/(b*t)",
        "why": "Using only the second coupon treats the unknown zero error as part of the bend allowance."
      },
      {
        "expression": "(Y-X)/(t*(b-a))",
        "why": "The common zero error cancels, but the two arcs along the inside surfaces generally have different lengths."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.9,
          "b": 1.7,
          "r": 0.003,
          "s": 0.0035,
          "t": 0.002,
          "X": 0.00352,
          "Y": 0.00739
        },
        "result": 0.3875
      },
      {
        "values": {
          "a": 1.1,
          "b": 2,
          "r": 0.004,
          "s": 0.003,
          "t": 0.0015,
          "X": 0.0048975,
          "Y": 0.00697
        },
        "result": 0.35
      }
    ],
    "edition": "40bdccbc7e0a"
  },
  {
    "course": "manufacture",
    "week": "05",
    "title": "Where the cutting power goes",
    "prompt": "In a steady orthogonal cut with zero rake, cutting force C opposes the incoming motion and friction magnitude F opposes the chip sliding up the rake face. Take a positive cutting speed. Width and density stay fixed. The only mechanical power sinks are rake friction and shear deformation. Find the fraction of cutting power spent in shear deformation.",
    "variables": [
      {
        "name": "C",
        "unit": "N",
        "meaning": "Cutting force magnitude, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Rake friction force, positive with Ft below Ch"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Uncut layer thickness, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Chip thickness, greater than t"
      }
    ],
    "quantity": "Shear share of cutting power",
    "unit": "1",
    "expected": "1-F*t/(C*h)",
    "derivation": [
      "Use the same tool frame for both speeds. With incoming speed v, conservation of volume gives chip speed vt/h along the face.",
      "Mechanical input power is Cv. Friction absorbs Fvt/h, since the chip slides at its own speed.",
      "Subtract the friction power and divide by the input power. The nonzero cutting speed cancels and the stated force bound keeps the remainder positive."
    ],
    "check": "If chip thickness doubles at fixed force readings and uncut thickness, the sliding speed halves. The friction share then halves, leaving a larger shear share.",
    "positive": "CFth",
    "hint": "Compare the two force times speed products in the tool frame. How does the ratio of thicknesses determine the ratio of those speeds?",
    "errors": [
      {
        "expression": "1-F/C",
        "why": "This treats both forces as acting at the incoming speed. The chip slides more slowly because it leaves the cut thicker than the incoming layer."
      },
      {
        "expression": "1-F*h/(C*t)",
        "why": "The speed ratio is inverted. A thicker outgoing chip of unchanged width must move more slowly to carry the same volume per second."
      }
    ],
    "samples": [
      {
        "values": {
          "C": 680,
          "F": 330,
          "t": 0.00022,
          "h": 0.00042
        },
        "result": 0.7457983193277311
      },
      {
        "values": {
          "C": 920,
          "F": 240,
          "t": 0.00008,
          "h": 0.00028
        },
        "result": 0.9254658385093167
      }
    ],
    "edition": "d9c70b118329"
  },
  {
    "course": "manufacture",
    "week": "06",
    "title": "Measure the time penalty of a spindle ceiling",
    "prompt": "In a virtual facing pass the tool moves radially inward at constant feed f per revolution. Ideal constant surface speed would make spindle frequency inversely proportional to radius. At radius b that frequency reaches the machine ceiling n. Inside b the actual frequency stays at n. Both passes start outside b and end at radius a. Ignoring acceleration, how much longer does the capped pass take?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Inner radius of the pass, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Radius at the speed ceiling, greater than a"
      },
      {
        "name": "f",
        "unit": "m",
        "meaning": "Inward feed per revolution, positive"
      },
      {
        "name": "n",
        "unit": "Hz",
        "meaning": "Maximum revolutions per second, positive"
      }
    ],
    "quantity": "Extra time due to the speed ceiling",
    "unit": "s",
    "expected": "(b-a)^2/(2*b*f*n)",
    "derivation": [
      "Both passes take the same time outside b. Inside b the ideal spindle frequency rises as radius falls, while the capped radial speed stays at fn.",
      "Time per unit radial travel is the reciprocal of radial speed. Integrate the excess over the positive width of the inner annulus.",
      "The excess time per unit distance falls linearly to zero at b. Its integral is a triangle."
    ],
    "stepMath": [
      "N_{\\rm ideal}(x)=\\frac{nb}{x},\\qquad v_{\\rm capped}=fn",
      "\\Delta t=\\int_a^b\\left(\\frac1{fn}-\\frac{x}{fnb}\\right)dx",
      "\\Delta t=\\frac{(b-a)^2}{2bfn}"
    ],
    "check": "As the inner radius approaches the crossover, halving the remaining radial interval quarters the time penalty. Both the width and the speed difference shrink.",
    "positive": "abfn",
    "hint": "Discard the common outer interval. How many seconds does a unit of radial travel take at each radius in the two models?",
    "errors": [
      {
        "expression": "(b-a)/(f*n)",
        "why": "This is all of the capped inner travel time. The ideal pass also takes time to cross that annulus."
      },
      {
        "expression": "(b-a)^2/(b*f*n)",
        "why": "This applies the largest excess time per unit travel to the whole annulus. The excess is zero at the crossover and varies linearly."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.012,
          "b": 0.042,
          "f": 0.00018,
          "n": 38
        },
        "result": 1.5664160401003
      },
      {
        "values": {
          "a": 0.006,
          "b": 0.028,
          "f": 0.00012,
          "n": 75
        },
        "result": 0.96031746031746
      }
    ],
    "edition": "d9b9728a7724"
  },
  {
    "course": "manufacture",
    "week": "07",
    "title": "When do faster cuts lose their time advantage?",
    "prompt": "Two virtual routes use the same cutting distance and feed per revolution. Raising speed by a factor k divides cutting time per part by k. Matched trials support a Taylor exponent of one third across these speeds. The fast route also incurs extra inspection time p per part. Use a continuous long-run model with full use of each edge, no wear outside cutting, no overlap and equal change time per edge. What change time makes the two average cycle times equal?",
    "givenMath": [
      "v\\,T_{\\rm life}^{1/3}=\\mathrm{constant},\\qquad 0<p<t-t/k"
    ],
    "variables": [
      {
        "name": "k",
        "unit": "1",
        "meaning": "Speed multiplier, greater than one"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Cutting time per part at the original speed, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Cutting life of an edge at the original speed, positive"
      },
      {
        "name": "p",
        "unit": "s",
        "meaning": "Extra inspection time per part on the faster route, positive and less than the cutting time saved"
      }
    ],
    "quantity": "Change time per edge at equal throughput",
    "unit": "s",
    "expected": "T*(t-t/k-p)/(t*(k-1)*(k+1))",
    "derivation": [
      "The speed–life relation shortens the edge life faster than it shortens the cut. The fast route uses more edge life per part.",
      "For each route multiply edge consumption per part by change time d. Charge inspection only on the faster route.",
      "The net cutting-time saving must pay for the extra changes. Divide it by the difference in edge consumption per part."
    ],
    "stepMath": [
      "T_f=\\frac{T}{k^3},\\qquad\\frac{t/k}{T_f}=\\frac{k^2t}{T}",
      "t+d\\frac tT=\\frac tk+p+d\\frac{k^2t}{T}",
      "d=\\frac{T(t-t/k-p)}{t(k^2-1)}"
    ],
    "check": "If inspection alone consumes all the cutting-time saving, any positive change time favors the original route. A whole-parts-per-edge rule would require a separate rounding model.",
    "positive": "ktTp",
    "hint": "An edge lasts fewer seconds on the fast route, but each part also uses fewer cutting seconds. Compare fractions of an edge per part.",
    "errors": [
      {
        "expression": "T*(t-t/k-p)/(t*(k-1))",
        "why": "This assumes edge use per part rises by a factor k. The cutting time falls by k while the life falls by k cubed, so the consumption factor is k squared."
      },
      {
        "expression": "T*(t-t/k)/(t*(k^2-1))",
        "why": "This credits the full cutting-time saving to tool changes. The faster route also spends time on the additional inspection."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 1.25,
          "t": 120,
          "T": 2700,
          "p": 4
        },
        "result": 800
      },
      {
        "values": {
          "k": 1.5,
          "t": 75,
          "T": 1950,
          "p": 12
        },
        "result": 270.4
      }
    ],
    "edition": "a0a2302278d5"
  },
  {
    "course": "manufacture",
    "week": "08",
    "title": "Redistribute wall material without changing mass",
    "prompt": "A molded cover has two regions of unchanged mid-surface areas A and B. The wall over B is r times as thick as that over A. A virtual redesign spreads the same material into a uniform wall over both areas. Assume constant density, negligible transition volume and local cooling time proportional to thickness squared with one common coefficient. The slowest region controls release. All other cycle time is fixed and sequential. What total cycle time is predicted after redistribution?",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Area of the thinner region, positive"
      },
      {
        "name": "B",
        "unit": "m^2",
        "meaning": "Area of the thicker region, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Original thick-to-thin wall ratio, greater than one"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Original total cycle time, positive"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Time per cycle outside cooling, positive and less than T"
      }
    ],
    "quantity": "Predicted total cycle time of the redesigned cover",
    "unit": "s",
    "expected": "t+(T-t)*((A+r*B)/(r*(A+B)))^2",
    "derivation": [
      "Set the original thin wall to h. Equate the old wall volume to the volume of a uniform wall of thickness w.",
      "Only the old cooling interval belongs in the scaling law. It was set by the thick wall rh, so compare w with that thickness.",
      "Add back the unchanged time outside cooling. The unknown original thickness cancels."
    ],
    "stepMath": [
      "hA+rhB=w(A+B)",
      "\\frac{t_{\\rm cool,new}}{T-t}=\\left(\\frac{w}{rh}\\right)^2",
      "T_{\\rm new}=t+(T-t)\\left[\\frac{A+rB}{r(A+B)}\\right]^2"
    ],
    "check": "As r approaches one, redistribution changes nothing. If most of the area was already thick, conserving volume leaves little freedom to shorten cooling.",
    "positive": "ABrTt",
    "hint": "Find the volume-preserving thickness first. Which thickness set the old release time, and how much of the recorded cycle was cooling?",
    "errors": [
      {
        "expression": "T*((A+r*B)/(r*(A+B)))^2",
        "why": "This shortens the entire cycle by the cooling ratio. Time spent on the other operations stays fixed."
      },
      {
        "expression": "t+(T-t)*((1+r)/(2*r))^2",
        "why": "This averages the two thicknesses with equal weights. Volume conservation weights each thickness by its own area."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.027,
          "B": 0.004,
          "r": 2,
          "T": 48,
          "t": 11
        },
        "result": 22.79110301769
      },
      {
        "values": {
          "A": 0.012,
          "B": 0.02,
          "r": 1.6,
          "T": 55,
          "t": 17
        },
        "result": 45.06396484375
      }
    ],
    "edition": "d13bde6dbc8e"
  },
  {
    "course": "manufacture",
    "week": "09",
    "title": "What share of the original void space disappeared?",
    "prompt": "A debound compact is sintered without loss of solid mass. Composition and fully dense material density stay fixed. Its relative density, bulk density divided by fully dense density, rises from a to b. Assuming the pores have negligible mass, find the fraction of the original pore volume eliminated during sintering.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Initial relative density, strictly between zero and one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Final relative density, greater than a and below one"
      }
    ],
    "quantity": "Fraction of initial pore volume removed",
    "unit": "1",
    "expected": "(b-a)/(b*(1-a))",
    "derivation": [
      "Use the fixed solid volume S as the common reference. Initial and final bulk volumes are S/a and S/b.",
      "Subtract S from each to obtain the two pore volumes. Their difference is S/a − S/b.",
      "Divide by the initial pore volume S(1 − a)/a. Because a is below one the reference volume is positive."
    ],
    "check": "As the final body approaches full density the removed fraction approaches one. If density stays unchanged, no pore volume disappears in this model.",
    "positive": "ab",
    "hint": "Imagine the solid skeleton alone has unit volume in both states. How much space is left for pores inside each bulk volume?",
    "errors": [
      {
        "expression": "(b-a)/(1-a)",
        "why": "This compares the porosity fractions directly. Those fractions describe different total volumes as the body shrinks. Use the same amount of solid to anchor both calculations."
      },
      {
        "expression": "1-a/b",
        "why": "This measures volume lost as a share of the entire starting compact. The question measures the loss against its smaller initial void volume."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.67,
          "b": 0.94
        },
        "result": 0.8704061895551256
      },
      {
        "values": {
          "a": 0.82,
          "b": 0.88
        },
        "result": 0.378787878787879
      }
    ],
    "edition": "6f768fefb325"
  },
  {
    "course": "manufacture",
    "week": "10",
    "title": "Infer differential shortening from two release readings",
    "prompt": "A model joint has two parallel seams along x, one above the other in y. On release, a rigid end member translates and rotates slightly in the xy plane. Two markers on that member report signed changes in y at different x positions. Assume the rotation comes entirely from unequal shortening of the seams at their attachments. Positive shortening moves an attachment toward negative x. What is the upper seam shortening minus the lower seam shortening?",
    "variables": [
      {
        "name": "s",
        "unit": "m",
        "meaning": "Separation of the seam attachments along y, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "First marker x coordinate, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Second marker x coordinate, greater than a"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Signed y displacement of the first marker"
      },
      {
        "name": "v",
        "unit": "m",
        "meaning": "Signed y displacement of the second marker"
      }
    ],
    "quantity": "Upper seam shortening minus lower seam shortening",
    "unit": "m",
    "expected": "s*(v-u)/(b-a)",
    "derivation": [
      "Let d be the common y translation at x = 0. For a small positive counterclockwise rotation, points farther to the right move farther upward.",
      "The difference between the readings removes the unknown translation. The rotation is their signed slope.",
      "Positive rotation moves the upper attachment farther toward negative x than the lower one. Multiply by the vertical spacing to recover the difference in shortening."
    ],
    "stepMath": [
      "u=d+a\\theta,\\qquad v=d+b\\theta",
      "\\theta=\\frac{v-u}{b-a}",
      "\\Delta\\ell_{\\rm upper}-\\Delta\\ell_{\\rm lower}=s\\theta=s\\frac{v-u}{b-a}"
    ],
    "check": "Equal readings indicate pure transverse translation in this model, giving zero differential shortening. The two markers cannot determine either absolute seam shortening.",
    "positive": "sab",
    "hint": "Form a displacement difference that removes translation. Which seam end moves left relative to the other in a counterclockwise rotation?",
    "errors": [
      {
        "expression": "s*v/b",
        "why": "This fixes the member at x = 0 without evidence. An unknown translation can shift both marker readings by the same amount."
      },
      {
        "expression": "s*(u-v)/(b-a)",
        "why": "Positive rotation makes the upper attachment move toward negative x. Since shortening is positive in that direction, the order of subtraction matters."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 0.18,
          "a": 0.16,
          "b": 0.41,
          "u": 0.00008,
          "v": 0.00037
        },
        "result": 0.0002088
      },
      {
        "values": {
          "s": 0.125,
          "a": 0.04,
          "b": 0.24,
          "u": 0.00016,
          "v": -0.00004
        },
        "result": -0.000125
      }
    ],
    "edition": "d0605d5dde8d"
  },
  {
    "course": "manufacture",
    "week": "11",
    "title": "Choose how often to reseat a check piece",
    "prompt": "Two simulated gauge studies have the same time budget. One takes n readings per seating and the other m, with a whole number of complete seatings in each. A zero-mean seating error is common to readings within a seating and independent across seatings. Independent zero-mean reading noise has standard deviation s and is independent of seating. Both studies average all their readings. At what seating-error variance do the two means have equal variance?",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Smaller number of readings per seating, a positive integer"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Larger number of readings per seating, an integer greater than n"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Overhead time per seating, positive"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Time per reading, positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Standard deviation of one reading’s independent noise, positive"
      }
    ],
    "quantity": "Seating-error variance at equal precision",
    "unit": "m^2",
    "expected": "s^2*h/(t*m*n)",
    "derivation": [
      "Write V for the seating variance. Averaging j readings during one seating reduces the independent noise while retaining the shared seating term.",
      "A budget B permits B divided by h + jt independent seatings. The equal number of readings in each makes the grand mean the average of their means.",
      "Equate the two grand variances. The common terms cancel, leaving a balance between seating error and time spent reseating."
    ],
    "stepMath": [
      "\\operatorname{Var}(\\bar X_{\\rm seat})=V+\\frac{s^2}{j}",
      "\\operatorname{Var}(\\bar X_j)=\\left(V+\\frac{s^2}{j}\\right)\\frac{h+jt}{B}",
      "Vt(m-n)=s^2h\\left(\\frac1n-\\frac1m\\right),\\qquad V=\\frac{s^2h}{tmn}"
    ],
    "check": "With negligible seating overhead the crossover approaches zero. If seating variance exceeds the crossover, the smaller reading count per seating wins by sampling more independent seatings.",
    "positive": "nmhts",
    "hint": "How much noise remains after averaging only one seating? Then count how many independent seatings fit the same clock time.",
    "errors": [
      {
        "expression": "s^2*t/(h*m*n)",
        "why": "Making reseating more expensive would lower the crossover here. In fact a higher overhead favors keeping the piece seated for more readings."
      },
      {
        "expression": "s^2*h/(t*(m+n))",
        "why": "The difference of the reciprocal reading counts is the count difference divided by their product. Using their sum changes the crossover."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 2,
          "m": 5,
          "h": 10,
          "t": 3,
          "s": 0.000005
        },
        "result": 8.3333333333333e-12
      },
      {
        "values": {
          "n": 3,
          "m": 7,
          "h": 12,
          "t": 2,
          "s": 0.000009
        },
        "result": 2.3142857142857e-11
      }
    ],
    "edition": "0aa0fedd0a55"
  },
  {
    "course": "manufacture",
    "week": "12",
    "title": "Bound the scale factor of a finishing step",
    "prompt": "A stable dimensional process has known mean m and individual standard deviation s. A model finishing step sends every incoming length X to kX + b, with the same positive k and offset b on all parts and no added variation. For two-sided finished limits and a required minimum Cpk of q, what is the width of the feasible interval of k? Assume the interval has positive width.",
    "givenMath": [
      "m>3qs,\\qquad b<L<U"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "m",
        "meaning": "Incoming mean length, positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Incoming standard deviation, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Fixed signed finishing offset, below the lower limit"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Lower finished specification limit, positive"
      },
      {
        "name": "U",
        "unit": "m",
        "meaning": "Upper finished specification limit, greater than L"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Required capability index, positive"
      }
    ],
    "quantity": "Largest feasible scale factor minus smallest feasible scale factor",
    "unit": "1",
    "expected": "(U-b)/(m+3*q*s)-(L-b)/(m-3*q*s)",
    "derivation": [
      "The constant offset changes the mean only. Multiplication by a positive factor scales both mean and standard deviation.",
      "Cpk uses the nearer limit. Both distances from the finished mean must reach at least three times the target index times the finished deviation.",
      "Divide by the positive factors and subtract the lower bound on k from the upper one."
    ],
    "stepMath": [
      "\\mu_f=km+b,\\qquad \\sigma_f=ks",
      "k(m-3qs)\\ge L-b,\\qquad k(m+3qs)\\le U-b",
      "\\Delta k=\\frac{U-b}{m+3qs}-\\frac{L-b}{m-3qs}"
    ],
    "check": "With negligible input scatter the width approaches the finished tolerance divided by the incoming mean. An uncertain or drifting finishing factor would require a new variability model.",
    "positive": "msLUq",
    "hint": "How does a common multiplier affect the spread between two parts? Apply both finished limits after transforming the spread.",
    "errors": [
      {
        "expression": "(U-L-6*q*s)/m",
        "why": "This keeps the incoming spread unchanged. The same scale factor that moves the mean also multiplies the distance of each part from that mean."
      },
      {
        "expression": "(U-b)/(m+3*q*s)",
        "why": "This is the greatest admissible factor. The lower specification also imposes a positive minimum, so the interval is narrower."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.024,
          "s": 0.000018,
          "b": -0.00012,
          "L": 0.0238,
          "U": 0.0241,
          "q": 1.25
        },
        "result": 0.0068586480029772
      },
      {
        "values": {
          "m": 0.05,
          "s": 0.000026,
          "b": 0.0006,
          "L": 0.0502,
          "U": 0.05085,
          "q": 1.5
        },
        "result": 0.0083270655956805
      }
    ],
    "edition": "c93605e2a9e7"
  },
  {
    "course": "manufacture",
    "week": "13",
    "title": "Can recovery work compete for the same machine?",
    "prompt": "A continuously busy machine spends t seconds per new part. A fraction r of the parts fail. Instead of scrapping them immediately, the same machine could spend u more seconds per failed part on one recovery pass. Remaining failures are scrapped. With unlimited demand and supply, what recovery success probability leaves the long-run accepted output per second unchanged?",
    "variables": [
      {
        "name": "t",
        "unit": "s",
        "meaning": "Initial machine time per start, positive"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Extra time per recovery attempt, positive and below t"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Failure fraction on the first pass, strictly between zero and one"
      }
    ],
    "quantity": "Break-even recovery probability",
    "unit": "1",
    "expected": "u*(1-r)/t",
    "derivation": [
      "Without recovery, each new start produces 1 − r accepted parts on average in time t.",
      "With recovery success probability p, a start produces 1 − r + rp accepted parts in average machine time t + ru.",
      "Equate the two accepted rates. The extra output is rp per start and the time it costs could instead produce ru(1 − r)/t accepted new parts. Cancel positive r."
    ],
    "check": "As recovery time approaches zero, even a small chance of recovery can justify the machine time. If u approaches t, recovery must match the first-pass acceptance probability.",
    "positive": "tur",
    "hint": "Compare the number of accepted units per machine second. Count the time spent on failed recovery attempts as well as successful ones.",
    "errors": [
      {
        "expression": "u/t",
        "why": "This compares the recovery time with the time to launch a new part. The competing use of that time produces accepted output only with probability 1 − r."
      },
      {
        "expression": "r*u*(1-r)/t",
        "why": "This is the required extra accepted output per original start. Only failed units enter recovery, so the conditional success probability must be higher."
      }
    ],
    "samples": [
      {
        "values": {
          "t": 18,
          "u": 6,
          "r": 0.12
        },
        "result": 0.29333333333333333
      },
      {
        "values": {
          "t": 70,
          "u": 55,
          "r": 0.38
        },
        "result": 0.48714285714285716
      }
    ],
    "edition": "e62f17b8f145"
  },
  {
    "course": "manufacture",
    "week": "14",
    "title": "Qualify the mix of two carrier routes",
    "prompt": "Two qualified model routes forward different fractions of their starts to a common carrier shipment. A review has simultaneous upper bounds on the long-run nonconforming fraction among units forwarded by each route. The two bounds may occur together. Use fixed forwarding fractions and a continuous planning model. What is the largest share of starts assignable to B while guaranteeing the modeled combined fraction is at most d?",
    "givenMath": [
      "0<a<d<b<1,\\qquad u\\ne v"
    ],
    "variables": [
      {
        "name": "u",
        "unit": "1",
        "meaning": "Fraction forwarded from A, positive and at most one"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Fraction forwarded from B, positive and at most one"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Upper bound on nonconforming fraction among units forwarded by A, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Upper bound on nonconforming fraction among units forwarded by B, greater than a and below one"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Limit on nonconforming fraction of the combined shipment, strictly between a and b"
      }
    ],
    "quantity": "Maximum fraction of starts assigned to B",
    "unit": "1",
    "expected": "u*(d-a)/(u*(d-a)+v*(b-d))",
    "derivation": [
      "Take one unit of total starts as the basis. If B receives fraction x, the two routes contribute different shares to the shipment.",
      "The worst admissible combined fraction uses both upper bounds. Weight them by forwarded units when applying the shipment limit.",
      "A provides margin and B consumes it. Increasing the B share reduces the former and raises the latter, so equality sets the largest share."
    ],
    "stepMath": [
      "N_A=u(1-x),\\qquad N_B=vx",
      "aN_A+bN_B\\le d(N_A+N_B)",
      "(d-a)u(1-x)\\ge(b-d)vx,\\qquad x_{\\max}=\\frac{u(d-a)}{u(d-a)+v(b-d)}"
    ],
    "check": "If B forwards fewer units per start, more starts may go to B at the same shipment mix. This fraction check leaves total output and the quality of any one carrier unresolved.",
    "positive": "uvabd",
    "hint": "Count forwarded units before counting possible nonconformances. Which units belong in the denominator of the shipment fraction?",
    "errors": [
      {
        "expression": "(d-a)/(u*(d-a)+v*(b-d))",
        "why": "The numerator credits the margin d − a to every start on A. Only fraction u reaches the shipment and contributes that margin."
      },
      {
        "expression": "v*(b-d)/(u*(d-a)+v*(b-d))",
        "why": "This is the complementary share assigned to A at the limiting mix. As d approaches a, nearly all starts must stay on A."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 0.93,
          "v": 0.78,
          "a": 0.004,
          "b": 0.027,
          "d": 0.011
        },
        "result": 0.34281200631912
      },
      {
        "values": {
          "u": 0.82,
          "v": 0.96,
          "a": 0.006,
          "b": 0.018,
          "d": 0.014
        },
        "result": 0.63076923076923
      }
    ],
    "edition": "bb5b10c03347"
  }
] satisfies Application[]
