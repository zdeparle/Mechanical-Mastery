import type {Application} from '../check'

export default [
  {
    "course": "graphics",
    "week": "01",
    "title": "Set the payload overhang before the rear pad unloads",
    "prompt": "A rigid carriage rests on pads that can only push upward at x = 0 and x = L. Its own weight acts between them. A payload sits beyond the front contact at x = L + d. A horizontal cable pulls toward increasing x at height h, opposed by a horizontal guide at pad level. In this planar static model the rear contact must carry at least fraction r of the total weight. What is the largest permitted overhang d?",
    "givenMath": [
      "W(L-b)>Th+rL(W+P)"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Distance between rear and front contacts, positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Carriage weight, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Carriage weight location from the rear pad, strictly between zero and L"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Payload weight, positive"
      },
      {
        "name": "T",
        "unit": "N",
        "meaning": "Cable pull, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Cable height above pad level, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Required rear share of the combined vertical load, strictly between zero and one"
      }
    ],
    "quantity": "Maximum payload overhang past the front contact",
    "unit": "m",
    "expected": "(W*(L-b)-T*h-r*L*(W+P))/P",
    "derivation": [
      "Take moments about the front contact. The carriage weight resists tipping. The payload, cable and upward rear reaction R turn the carriage the other way.",
      "Increasing the overhang reduces the rear reaction. At the limiting position the service requirement still demands positive contact force.",
      "Reserve the required reaction moment before allocating any remaining moment to the payload."
    ],
    "stepMath": [
      "W(L-b)=Pd+Th+RL",
      "R=r(W+P)",
      "d_{\\max}=\\frac{W(L-b)-Th-rL(W+P)}{P}"
    ],
    "check": "Raising the cable by a small distance costs overhang equal to that distance times T divided by P. The front reaction at the limit remains positive.",
    "positive": "LWbPThr",
    "hint": "Take moments about the support closest to the overhang. What upward reaction must still be present at the other support?",
    "errors": [
      {
        "expression": "(W*(L-b)-T*h)/P",
        "why": "This is the position where the rear contact just unloads. The brief requires a positive share of weight there."
      },
      {
        "expression": "(W*(L-b)+T*h-r*L*(W+P))/P",
        "why": "A rightward pull above the supports produces a clockwise moment. It spends part of the restoring moment instead of adding to it."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.42,
          "W": 140,
          "b": 0.18,
          "P": 65,
          "T": 40,
          "h": 0.12,
          "r": 0.12
        },
        "result": 0.28412307692308
      },
      {
        "values": {
          "L": 0.3,
          "W": 85,
          "b": 0.16,
          "P": 46,
          "T": 18,
          "h": 0.19,
          "r": 0.08
        },
        "result": 0.116
      }
    ],
    "edition": "3043b2b94e64"
  },
  {
    "course": "graphics",
    "week": "02",
    "title": "Do the crossing traces meet in depth?",
    "prompt": "Two straight edges run between the same left and right section planes normal to x. In the front view, edge A rises from height zero by a. Edge B starts at height b and falls by c. The plan view gives the depth of each endpoint along positive y, away from the viewer. At the apparent crossing in front, what is the signed depth of B relative to A?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Front rise of A, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Front height of B at the left, positive and less than a + c"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Front drop of B, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Left depth of A, positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Right depth of A, positive"
      },
      {
        "name": "f",
        "unit": "m",
        "meaning": "Left depth of B, positive"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Right depth of B, positive"
      }
    ],
    "quantity": "Depth of B minus depth of A at the projected crossing",
    "unit": "m",
    "expected": "f-d+(g-f-e+d)*b/(a+c)",
    "derivation": [
      "Use the fraction u of the common horizontal span measured from the left. The two front heights agree at a single interior point.",
      "The same span fraction identifies a point on each straight edge in plan. Keep the endpoint labels paired across the views.",
      "Subtract the two depths in the requested order. A positive result puts B farther from the viewer."
    ],
    "stepMath": [
      "au=b-cu,\\qquad u=\\frac{b}{a+c}",
      "y_A=d+(e-d)u,\\qquad y_B=f+(g-f)u",
      "y_B-y_A=f-d+(g-f-e+d)\\frac{b}{a+c}"
    ],
    "check": "As b tends to zero the apparent crossing approaches the left section, where the depth difference is f − d. A zero difference at the crossing means the two ideal edges share a point.",
    "positive": "abcdefg",
    "hint": "Find the common fraction across the front view first. Which coordinate in the plan view remains invisible in front?",
    "errors": [
      {
        "expression": "d-f+(e-d-g+f)*b/(a+c)",
        "why": "This gives the depth of A relative to B. Positive y points away from the viewer, so a more distant B must give a positive answer."
      },
      {
        "expression": "f-d+(g-f-e+d)*b/a",
        "why": "This keeps B at its starting height. The front traces approach each other through both A’s rise and B’s fall."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.042,
          "b": 0.03,
          "c": 0.014,
          "d": 0.02,
          "e": 0.048,
          "f": 0.033,
          "g": 0.034
        },
        "result": -0.0014642857142857
      },
      {
        "values": {
          "a": 0.072,
          "b": 0.033,
          "c": 0.025,
          "d": 0.014,
          "e": 0.026,
          "f": 0.02,
          "g": 0.061
        },
        "result": 0.015865979381443
      }
    ],
    "edition": "f26b3ed5eb58"
  },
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
    "week": "04",
    "title": "Size a pad centered by the mating faces",
    "prompt": "A floating pad sits between parallel inner faces. A linkage tracks the actual midpoint of those faces and places the pad center a fixed distance e to its right. Face coordinates and pad width have independent symmetric tolerances. Neglect deflection and require gap g or greater on each side for every combination. What is the greatest nominal pad width?",
    "givenMath": [
      "b-a-u-v>2(e+g+t)"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Nominal left face coordinate, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Nominal right face coordinate, greater than a"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Half-tolerance on the left coordinate, positive"
      },
      {
        "name": "v",
        "unit": "m",
        "meaning": "Half-tolerance on the right coordinate, positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Exact center offset to the right, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Half-tolerance on pad width, positive"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Minimum required side gap, positive"
      }
    ],
    "quantity": "Greatest nominal pad width",
    "unit": "m",
    "expected": "b-a-u-v-2*e-2*g-t",
    "derivation": [
      "Let x and y be the actual left and right face coordinates and w the actual pad width. The right-hand gap uses y both as the boundary and in the midpoint.",
      "The left gap is larger by 2e. The smallest right gap occurs at the narrowest opening and the largest actual width for nominal width W.",
      "Set that limiting gap to g. Width is a full dimension, so each extra unit of offset costs two units of nominal width."
    ],
    "stepMath": [
      "G_R=y-\\left(\\frac{x+y}{2}+e+\\frac w2\\right)=\\frac{y-x-w}{2}-e",
      "G_{R,\\min}=\\frac{(b-v)-(a+u)-(W+t)}2-e",
      "W_{\\max}=b-a-u-v-2e-2g-t"
    ],
    "check": "A common translation of both faces cancels. At zero offset both gaps reach their worst value together. The assumed width budget keeps even the narrowest pad positive.",
    "positive": "abuvetg",
    "hint": "Write the right boundary and the midpoint with the same actual coordinate. Which gap closes when the linkage moves the pad right?",
    "errors": [
      {
        "expression": "b-a-u-v-e-2*g-t",
        "why": "The center offset consumes e of a side gap. Narrowing the pad by e recovers only half that amount at each edge."
      },
      {
        "expression": "b-a-u-3*v-2*e-2*g-t",
        "why": "This lets the right face move left while using a different right face shifted right to compute the midpoint. Both occurrences describe one physical surface."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.01,
          "b": 0.055,
          "u": 0.0001,
          "v": 0.0002,
          "e": 0.002,
          "t": 0.0001,
          "g": 0.0007
        },
        "result": 0.0392
      },
      {
        "values": {
          "a": 0.016,
          "b": 0.092,
          "u": 0.0002,
          "v": 0.0002,
          "e": 0.001,
          "t": 0.0003,
          "g": 0.002
        },
        "result": 0.0693
      }
    ],
    "edition": "13120296cc59"
  },
  {
    "course": "graphics",
    "week": "05",
    "title": "Correct a height at an overhanging station",
    "prompt": "An inspection nest establishes its reference plane with three noncollinear pad tops. A probe at a station beyond their triangle reports height error against the ideal machine plane. Re-express the error relative to the actual pad plane, using vertical differences at fixed machine coordinates throughout. Positive error means the feature is too high. Assume exact pad heights and ignore elastic motion.",
    "givenMath": [
      "(0,0,a),\\quad(L,0,b),\\quad(0,W,c),\\qquad\\frac XL+\\frac YW>1"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive x distance to the second pad"
      },
      {
        "name": "W",
        "unit": "m",
        "meaning": "Positive y distance to the third pad"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Signed height of the origin pad"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Signed height of the second pad"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Signed height of the third pad"
      },
      {
        "name": "X",
        "unit": "m",
        "meaning": "Probe x coordinate, positive"
      },
      {
        "name": "Y",
        "unit": "m",
        "meaning": "Probe y coordinate, positive"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Measured feature height minus nominal height above machine zero, signed"
      }
    ],
    "quantity": "Signed feature height error above the actual pad plane",
    "unit": "m",
    "expected": "p-a-(b-a)*X/L-(c-a)*Y/W",
    "derivation": [
      "The first pad sets the plane intercept. The two height changes from that pad fix the slopes in the two machine directions.",
      "Extrapolate the realized reference to the probe. Its value can lie outside the three recorded heights.",
      "A higher local reference reduces the reported feature height. Subtract it from the original error."
    ],
    "stepMath": [
      "s_x=\\frac{b-a}{L},\\qquad s_y=\\frac{c-a}{W}",
      "z_{\\rm ref}=a+s_xX+s_yY",
      "e=p-a-\\frac{(b-a)X}{L}-\\frac{(c-a)Y}{W}"
    ],
    "check": "If all pad tops rise by the same amount while the probe reading stays fixed, the corrected error falls by exactly that amount. This is a vertical correction, with no change of probe direction.",
    "positive": "LWXY",
    "hint": "Determine the plane at the probe location. A datum simulator fixes both a vertical origin and two slopes.",
    "errors": [
      {
        "expression": "p-a-b*X/L-c*Y/W",
        "why": "The two slopes use height changes from the first pad. Absolute heights would give a tilted plane even for three equal nonzero readings."
      },
      {
        "expression": "p+a+(b-a)*X/L+(c-a)*Y/W",
        "why": "This adds the reference height. A raised plane reduces a fixed feature’s height measured above that plane."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.08,
          "W": 0.06,
          "a": 0.00001,
          "b": 0.00003,
          "c": -0.00002,
          "X": 0.09,
          "Y": 0.03,
          "p": 0.000015
        },
        "result": -0.0000025
      },
      {
        "values": {
          "L": 0.12,
          "W": 0.08,
          "a": -0.000015,
          "b": -0.000011,
          "c": 0.000022,
          "X": 0.05,
          "Y": 0.07,
          "p": 0.000033
        },
        "result": 0.000013958333333333
      }
    ],
    "edition": "7d5f7013f3c7"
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
    "week": "07",
    "title": "Can uncertainty erase a straightness finding?",
    "prompt": "Three readings along a guide have exact horizontal positions. The middle reading lies more than twice the error bound above the line through the two end readings. Each height can be wrong independently by up to u in either direction. In the vertical residual model, what is the smallest possible residual range over all consistent true heights and all straight reference lines? Consider only these samples.",
    "givenMath": [
      "b>a+(c-a)\\frac{x}{L}+2u"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Separation of the two end stations, positive"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Middle station distance from the left, strictly between zero and L"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Signed left height reading"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Signed middle height reading"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Signed right height reading"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Absolute error bound of each height, positive"
      }
    ],
    "quantity": "Smallest possible vertical residual range",
    "unit": "m",
    "expected": "b-a-(c-a)*x/L-2*u",
    "derivation": [
      "Compare the middle height with its interpolated end height. Subtracting any straight line leaves this difference unchanged.",
      "For the true heights the interpolated end value lies between the end heights. The same is true of the residuals. Their range must therefore cover the positive middle excess. A line through the true ends attains this bound.",
      "Lower the middle by u and raise both ends by u. The two end weights sum to one, so their combined effect is u. These simultaneous choices are allowed."
    ],
    "stepMath": [
      "D=b-\\left[\\left(1-\\frac xL\\right)a+\\frac xL c\\right]",
      null,
      "R_{\\min}=D-2u=b-a-\\frac{(c-a)x}{L}-2u"
    ],
    "check": "If this lower bound exceeds the permitted range, no tilt or allowed measurement error can rescue these points. A smaller bound still leaves unsampled locations open.",
    "positive": "Lxu",
    "hint": "After subtracting a line, compare the middle residual with the interpolation between the two end residuals. How far can each side of that comparison move?",
    "errors": [
      {
        "expression": "b-a-(c-a)*x/L-3*u",
        "why": "Both end errors affect the interpolated height, but their weights add to one. Even when both endpoints rise by u, the line at x rises by only u."
      },
      {
        "expression": "b-(a+c)/2-2*u",
        "why": "The simple average puts the middle station halfway along the span. The actual interpolation must use its given position."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.15,
          "x": 0.045,
          "a": 0.000002,
          "b": 0.000034,
          "c": 0.000022,
          "u": 0.000002
        },
        "result": 0.000022
      },
      {
        "values": {
          "L": 0.1,
          "x": 0.08,
          "a": 0.000012,
          "b": 0.000015,
          "c": -0.000003,
          "u": 0.000003
        },
        "result": 0.000009
      }
    ],
    "edition": "e03510c3bc45"
  },
  {
    "course": "graphics",
    "week": "08",
    "title": "Protect the web between neighboring bores",
    "prompt": "Two ideal cylindrical through-bores have parallel axes and basic centers separated by p in one fixed datum frame. Bore A has position controlled at maximum material condition. Bore B has a fixed position tolerance regardless of size. Their axis offsets can point in any direction independently. Assume all allowed combinations leave a positive web. What is the least thickness of material between their cylindrical walls?",
    "variables": [
      {
        "name": "p",
        "unit": "m",
        "meaning": "Basic center separation, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Smallest allowed diameter of A, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Largest allowed diameter of A, greater than a"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Largest allowed diameter of B, positive"
      },
      {
        "name": "T",
        "unit": "m",
        "meaning": "Diameter of the position zone of A at maximum material condition, positive"
      },
      {
        "name": "U",
        "unit": "m",
        "meaning": "Fixed diameter of the position zone of B, positive"
      }
    ],
    "quantity": "Minimum intervening web thickness",
    "unit": "m",
    "expected": "p-(2*b-a+d+T+U)/2",
    "derivation": [
      "At an actual diameter D, bore A may move toward B by half its available diametral tolerance. Add that movement to its radius to find its greatest reach from basic location.",
      "That reach increases with D. Bore B reaches farthest at its largest size as well, with no added position allowance.",
      "Both worst offsets can point along the centerline toward the other bore. Subtract their full reaches once from the basic separation."
    ],
    "stepMath": [
      "R_A(D)=\\frac{D}{2}+\\frac{T+D-a}{2}",
      "R_A(b)=b+\\frac{T-a}{2},\\qquad R_B=\\frac{d+U}{2}",
      "w_{\\min}=p-\\frac{2b-a+d+T+U}{2}"
    ],
    "check": "Increasing the maximum size of A by a small amount can cost that entire amount of web. The same change to B costs only half as much because its location zone stays fixed.",
    "positive": "pabdTU",
    "hint": "To protect the web, follow the outermost wall of each opening. How far can each center move as its hole grows?",
    "errors": [
      {
        "expression": "p-(b+d+T+U)/2",
        "why": "This holds both position zones fixed. A larger A also gains diametral position tolerance equal to its departure from the smallest size."
      },
      {
        "expression": "p-(b+d)/2-(T+b-a)-U",
        "why": "The position zone values are diameters. An axis can move toward its neighbor by the radius of its zone."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.024,
          "a": 0.012,
          "b": 0.01208,
          "d": 0.0081,
          "T": 0.0001,
          "U": 0.00008
        },
        "result": 0.01378
      },
      {
        "values": {
          "p": 0.013,
          "a": 0.008,
          "b": 0.008045,
          "d": 0.011,
          "T": 0.000055,
          "U": 0.00012
        },
        "result": 0.0033675
      }
    ],
    "edition": "0df96704493a"
  },
  {
    "course": "graphics",
    "week": "09",
    "title": "Drive a slot pattern from its outer lands",
    "prompt": "A row of n identical horizontal slots fits across a plate of variable width W. Each slot consists of two semicircular ends joined by parallel straight sides. The slots stay in left-to-right order at equal pitch. Each outside land must remain r times the clear gap between neighboring slots. What center pitch should the sketch derive from these driving quantities?",
    "givenMath": [
      "W>n(L+2R)"
    ],
    "variables": [
      {
        "name": "W",
        "unit": "m",
        "meaning": "Plate width, positive and sufficient for positive gaps"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Slot count, an integer of at least two"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Distance between the semicircle centers of each slot, positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Radius of each semicircular end, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Ratio of each outside land to one interior gap, positive"
      }
    ],
    "quantity": "Center-to-center pitch of the pattern",
    "unit": "m",
    "expected": "L+2*R+(W-n*(L+2*R))/(n-1+2*r)",
    "derivation": [
      "Each end extends one radius beyond its center. Use the complete length s when allocating space along the row.",
      "The pattern contains n − 1 internal gaps g and two lands of width rg. The width equation determines all those spaces at once.",
      "Pitch spans one full slot and one clear gap. Derive it from W so a change in width preserves the land ratio."
    ],
    "stepMath": [
      "s=L+2R",
      "W=ns+(n-1)g+2rg",
      "p=L+2R+\\frac{W-n(L+2R)}{n-1+2r}"
    ],
    "check": "At r = 1/2, the two lands together consume one internal gap. The pitch then becomes W divided by n, and every slot stays centered in its own equal-width strip.",
    "positive": "WnLRr",
    "hint": "Count the material intervals separately from the slots. What distance does a pitch include in addition to the clear gap?",
    "errors": [
      {
        "expression": "(W-n*(L+2*R))/(n-1+2*r)",
        "why": "This is the clear distance from one slot edge to the next. Pitch also spans the full length of a slot."
      },
      {
        "expression": "L+(W-n*L)/(n-1+2*r)",
        "why": "This uses the distance between arc centers as the entire slot length. The round ends extend beyond both centers."
      }
    ],
    "samples": [
      {
        "values": {
          "W": 0.2,
          "n": 4,
          "L": 0.022,
          "R": 0.004,
          "r": 1.5
        },
        "result": 0.043333333333333
      },
      {
        "values": {
          "W": 0.18,
          "n": 6,
          "L": 0.014,
          "R": 0.003,
          "r": 0.8
        },
        "result": 0.029090909090909
      }
    ],
    "edition": "b6e1b083a0d8"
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
    "week": "11",
    "title": "Time the withdrawal of a sliding gate",
    "prompt": "In a planar motion study a carriage advances at constant speed u from time zero. Its leading edge starts a distance a short of the gate plane. A vertical gate begins lifting after a delay, then rises at constant speed v. Its lower edge starts h below the carriage top. Require a vertical gap of at least g whenever the carriage reaches or crosses that plane. Ignore acceleration and other obstructions. What is the latest permitted start time for the lift?",
    "givenMath": [
      "av>u(h+g),\\qquad u\\ne v"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Initial horizontal approach distance, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Carriage speed toward the plane, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Upward gate speed after starting, positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Initial vertical overlap, positive"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Required vertical gap, positive"
      }
    ],
    "quantity": "Maximum delay after carriage motion starts",
    "unit": "s",
    "expected": "a/u-(h+g)/v",
    "derivation": [
      "The first instant when horizontal overlap is possible is fixed by the carriage travel. Since the gate only rises, this is the limiting instant.",
      "For lift starting at time d, the gate must recover the initial overlap before providing clear space.",
      "A later start leaves less lifting time. Equality gives the maximum allowed delay in the constant-speed model."
    ],
    "stepMath": [
      "t_*=\\frac au",
      "v(t_*-d)\\ge h+g",
      "d_{\\max}=\\frac au-\\frac{h+g}{v}"
    ],
    "check": "If the required lift consumes the entire approach time, the gate must start immediately. Final positions alone cannot establish this timing condition.",
    "positive": "auvhg",
    "hint": "At what instant does the carriage first occupy the gate plane? Work backward by the full lift time needed at that instant.",
    "errors": [
      {
        "expression": "a/u-h/v",
        "why": "This schedules first contact at zero gap. The gate must rise another g before the carriage reaches the plane."
      },
      {
        "expression": "a/u-(h+g)/u",
        "why": "The vertical stroke uses the lifting speed. A shared clock does not require identical carriage and gate speeds."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.19,
          "u": 0.12,
          "v": 0.08,
          "h": 0.055,
          "g": 0.01
        },
        "result": 0.77083333333333
      },
      {
        "values": {
          "a": 0.32,
          "u": 0.45,
          "v": 0.36,
          "h": 0.18,
          "g": 0.016
        },
        "result": 0.16666666666667
      }
    ],
    "edition": "6ea0b01b9491"
  },
  {
    "course": "graphics",
    "week": "12",
    "title": "Reconcile a phased parts-list change",
    "prompt": "A released change splits a production order into two configurations. The first k assemblies use the original pad layout. Each later assembly has several new modules. Old pads fit only the original layout. New pads are approved for either layout, and service spares must be new. All stock is released and no scrap is assumed. Use every compatible old pad before drawing new ones. How many additional new pads are required?",
    "givenMath": [
      "0<o<ka,\\qquad 0<n<(N-k)pb"
    ],
    "variables": [
      {
        "name": "N",
        "unit": "1",
        "meaning": "Total assembly count, a positive integer"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Number of original assemblies, an integer strictly between zero and N"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Original pad count per original assembly, a positive integer"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "New modules per revised assembly, an integer of at least two"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Pads per new module, a positive integer"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "New service spares required, a positive integer"
      },
      {
        "name": "o",
        "unit": "1",
        "meaning": "Old pads in stock, a positive integer below original demand"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "New pads in stock, a positive integer below the demand of the revised assemblies"
      }
    ],
    "quantity": "Additional new pads required",
    "unit": "1",
    "expected": "k*a-o+(N-k)*p*b+r-n",
    "derivation": [
      "Use the effectivity boundary to count original assemblies. Old stock falls short, so part of this demand must draw from the new pool.",
      "Count pads within modules and modules within the revised assemblies. Add the new spares only once for the order.",
      "Pool both demands for new pads and deduct the released new stock. Record the two configurations separately so the count remains auditable."
    ],
    "stepMath": [
      "D_{\\rm old\\ layout}=ka-o",
      "D_{\\rm revised\\ layout}=(N-k)pb",
      "N_{\\rm order}=ka-o+(N-k)pb+r-n"
    ],
    "check": "Moving one assembly from the revised group to the original changes demand by a − pb while the stated stock bounds hold. The sign depends on the two released layouts.",
    "positive": "Nkapbron",
    "hint": "Which assemblies can use old stock? Count the remaining demand in pads, keeping modules and assemblies distinct.",
    "errors": [
      {
        "expression": "(N-k)*p*b+r-n",
        "why": "This covers the revised assemblies and spares but leaves some original assemblies short of pads. Their deficit can use the approved replacement."
      },
      {
        "expression": "k*a-o+(N-k)*b+r-n",
        "why": "This counts only one module per revised assembly. The parts list gives pad quantity per module."
      }
    ],
    "samples": [
      {
        "values": {
          "N": 40,
          "k": 17,
          "a": 5,
          "p": 2,
          "b": 4,
          "r": 11,
          "o": 71,
          "n": 65
        },
        "result": 144
      },
      {
        "values": {
          "N": 68,
          "k": 42,
          "a": 8,
          "p": 3,
          "b": 2,
          "r": 15,
          "o": 244,
          "n": 72
        },
        "result": 191
      }
    ],
    "edition": "6c00ceafd511"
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
  },
  {
    "course": "graphics",
    "week": "14",
    "title": "Keep the driver clear after the fixture settles",
    "prompt": "A camera plate can translate around a fixed base pin until clamped. An independent guide prevents rotation without restricting translation. The round bore and pin are parallel and always fit. The service screw and bore have independent fixed diametral position zones on the plate. The driver follows the screw axis normal to the plate. A straight wall perpendicular to the plate spans the service path. Allow every combination of size and location. With ideal cylinders and no other obstacles, how far from the wall must the basic screw axis lie when the basic bore axis coincides with the pin?",
    "variables": [
      {
        "name": "D",
        "unit": "m",
        "meaning": "Largest permitted bore diameter, positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Smallest permitted pin diameter, positive and below D"
      },
      {
        "name": "T",
        "unit": "m",
        "meaning": "Diameter of the bore position zone, positive"
      },
      {
        "name": "U",
        "unit": "m",
        "meaning": "Diameter of the screw position zone, positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Driver envelope radius at the wall, positive"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Required minimum gap to the wall, positive"
      }
    ],
    "quantity": "Minimum basic screw distance to the wall",
    "unit": "m",
    "expected": "R+g+(D-d+T+U)/2",
    "derivation": [
      "The loosest fit allows the greatest displacement between the actual bore axis and the pin. That displacement can point straight toward the wall.",
      "On the plate, a bore location error away from the wall allows the plate to move farther toward it. A screw location error toward the wall adds to that loss of clearance.",
      "Reserve room for the driver and the required gap at that extreme position. This closes only the stated approach-clearance check."
    ],
    "stepMath": [
      "c_{\\max}=\\frac{D-d}{2}",
      "\\Delta_{\\max}=c_{\\max}+\\frac T2+\\frac U2",
      "s_{\\min}=R+g+\\frac{D-d+T+U}{2}"
    ],
    "check": "With exact feature locations, the fit still permits the driver to move by the radial play. A tighter fit reduces that motion but needs its own insertion check.",
    "positive": "DdTURg",
    "hint": "Consider which size combination allows the most plate motion after insertion. Then track both feature locations in the same wall-normal direction.",
    "errors": [
      {
        "expression": "R+g+(T+U)/2",
        "why": "This centers the bore on the pin in every assembly. The plate may settle against one side before it is clamped."
      },
      {
        "expression": "R+g+(D-d-T+U)/2",
        "why": "An unfavorable bore error lets the plate shift farther toward the wall. The two feature errors can act in opposite directions on the plate and still add to the clearance loss."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 0.00816,
          "d": 0.00798,
          "T": 0.00008,
          "U": 0.0001,
          "R": 0.006,
          "g": 0.001
        },
        "result": 0.00718
      },
      {
        "values": {
          "D": 0.0122,
          "d": 0.01194,
          "T": 0.00006,
          "U": 0.00012,
          "R": 0.009,
          "g": 0.0012
        },
        "result": 0.01042
      }
    ],
    "edition": "d9a5be011aa2"
  }
] satisfies Application[]
