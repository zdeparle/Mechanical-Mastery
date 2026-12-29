import type {Application} from '../check'

export default [
  {
    "course": "statics",
    "week": "01",
    "title": "Sizing one drive on an oblique force table",
    "prompt": "A test table combines two signed actuator forces at one point to produce (P, Q) in horizontal x and vertical y. The upper actuator axis points along (1, a), the lower along (1, −b). Either actuator can push or pull. Find the square of the actual axial force in the upper actuator so it can be compared with a squared rating. Do not assume the axes are perpendicular.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Rise per unit run of the upper axis, strictly positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Drop per unit run of the lower axis, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Requested rightward force, strictly positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Signed vertical force, upward positive"
      }
    ],
    "quantity": "Squared force in the upper actuator",
    "unit": "N^2",
    "expected": "(1+a^2)*(Q+b*P)^2/(a+b)^2",
    "derivation": [
      "Write U and V for the signed x components of the upper and lower forces. Their slopes fix the corresponding y components.",
      "Eliminate V. The denominator is nonzero because the two actuator slopes have opposite signs.",
      "The upper force vector is (U, aU). Sum its squared components to recover the squared rating demand."
    ],
    "stepMath": [
      "U+V=P,\\qquad aU-bV=Q",
      "(a+b)U=Q+bP",
      "F_u^2=U^2+(aU)^2"
    ],
    "check": "If Q = −bP, the resultant already lies along the lower axis and the upper force vanishes. If Q = aP, the upper drive alone supplies the entire resultant.",
    "positive": "abP",
    "hint": "Let the unknowns be horizontal force components first. How much vertical force accompanies each one?",
    "errors": [
      {
        "expression": "(Q+b*P)^2/(a+b)^2",
        "why": "This gives the square of the horizontal component alone. The upper actuator must also provide a vertical component fixed by its slope."
      },
      {
        "expression": "(P+a*Q)^2/(1+a^2)",
        "why": "Projecting the resultant onto the upper direction includes part of the lower force unless the axes happen to be perpendicular. Resolve the two directions together."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.75,
          "b": 0.5,
          "P": 360,
          "Q": -100
        },
        "result": 6400
      },
      {
        "values": {
          "a": 0.4,
          "b": 1.2,
          "P": 120,
          "Q": -220
        },
        "result": 2617.249999999999
      }
    ],
    "edition": "40812fd1fa3a"
  },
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
    "week": "03",
    "title": "The twist no relocation can remove",
    "prompt": "A fixture transmits three forces in right-handed axes. A force P acts along +x at (0, 0, a), Q along +y at (0, 0, b), and W along +z at (c, 0, 0). Replace them by their resultant at any point in space plus a free couple. What is the least possible squared magnitude of that couple?",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Height of the x force, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Height of the y force, strictly positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Offset of the z force in x, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Magnitude along x, strictly positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Magnitude along y, strictly positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Magnitude along z, strictly positive"
      }
    ],
    "quantity": "Minimum squared couple magnitude",
    "unit": "N^2*m^2",
    "expected": "Q^2*((a-b)*P-c*W)^2/(P^2+Q^2+W^2)",
    "derivation": [
      "Sum the forces and take each position crossed with its own force about the origin. The offset vertical load contributes a negative y moment.",
      "Placing the resultant at r absorbs a moment perpendicular to R. All of the perpendicular part is attainable by choosing the indicated offset.",
      "The unavoidable couple is parallel to R. Square the scalar projection of M onto that direction. The denominator is positive for the stated forces."
    ],
    "stepMath": [
      "\\mathbf R=(P,Q,W),\\qquad\\mathbf M=(-bQ,aP-cW,0)",
      "\\mathbf r=\\frac{\\mathbf R\\times\\mathbf M}{|\\mathbf R|^2},\\qquad\\mathbf r\\times\\mathbf R=\\mathbf M-\\frac{\\mathbf R\\cdot\\mathbf M}{|\\mathbf R|^2}\\mathbf R",
      "C_{\\min}^2=\\frac{(\\mathbf R\\cdot\\mathbf M)^2}{|\\mathbf R|^2},\\qquad\\mathbf R\\cdot\\mathbf M=Q[(a-b)P-cW]"
    ],
    "check": "With a = b and c reduced to zero all three lines pass through (0, 0, a). The required couple then vanishes, although the moment about the origin can remain large.",
    "positive": "abcPQW",
    "hint": "What component of a moment can never come from moving a single force sideways?",
    "errors": [
      {
        "expression": "(b*Q)^2+(a*P-c*W)^2",
        "why": "This is the squared moment about the original origin. The replacement force can supply its transverse part from another line of action."
      },
      {
        "expression": "Q^2*((a-b)*P+c*W)^2/(P^2+Q^2+W^2)",
        "why": "Check the load at the positive x offset. Crossing its position with the upward force gives a negative y moment."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.45,
          "b": 0.2,
          "c": 0.12,
          "P": 300,
          "Q": 140,
          "W": 180
        },
        "result": 393.595605633803
      },
      {
        "values": {
          "a": 0.14,
          "b": 0.31,
          "c": 0.08,
          "P": 70,
          "Q": 210,
          "W": 130
        },
        "result": 332.7843550834597
      }
    ],
    "edition": "f6616e0d4d5d"
  },
  {
    "course": "statics",
    "week": "04",
    "title": "Unload the side channel of a pivot scale",
    "prompt": "A planar weighing fixture is pinned at A = (0, 0). A smooth roller at B = (b, h) bears on a fixed ramp that rises to the right with slope s. The ramp pushes upward and left. A weight W acts down at x = a. A horizontal actuator pushes right at height k, with 0 < k < h. What actuator force makes the horizontal reaction at A zero? The pin can carry either vertical sign. Neglect other loads.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Horizontal weight offset, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Roller x coordinate, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Roller height, strictly positive"
      },
      {
        "name": "k",
        "unit": "m",
        "meaning": "Actuator height below h, strictly positive"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Ramp rise per unit run, strictly positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Weight magnitude, strictly positive"
      }
    ],
    "quantity": "Rightward actuator force",
    "unit": "N",
    "expected": "s*a*W/(b+s*(h-k))",
    "derivation": [
      "Write the ramp force as (−sV, V) because it is perpendicular to the tangent (1, s). With no horizontal pin reaction, the actuator force F must balance sV.",
      "Take moments about A. The actuator and the horizontal roller component oppose one another, but act at different heights.",
      "Eliminate F and solve for V before restoring the horizontal component. The positive denominator gives a compressive ramp reaction, consistent with contact."
    ],
    "stepMath": [
      "F=sV",
      "bV+hsV-kF-aW=0",
      "[b+s(h-k)]V=aW,\\qquad F=sV"
    ],
    "check": "Bring the actuator up to the roller height. The horizontal forces then share a line of action. The roller must carry aW/b vertically and the actuator must supply s times that amount horizontally.",
    "positive": "abhksW",
    "hint": "Resolve the ramp force using its upward component. Which two horizontal forces must form a couple when the pin carries no side load?",
    "errors": [
      {
        "expression": "s*a*W/(b+s*h)",
        "why": "This omits the actuator moment. Even a purely horizontal actuator produces a clockwise moment when its line lies above A."
      },
      {
        "expression": "s*a*W/(b+s*(h+k))",
        "why": "The two horizontal forces point in opposite directions. Their net moment depends on the difference of their heights."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.23,
          "b": 0.45,
          "h": 0.3,
          "k": 0.12,
          "s": 0.4,
          "W": 700
        },
        "result": 123.37164750957857
      },
      {
        "values": {
          "a": 0.54,
          "b": 0.4,
          "h": 0.24,
          "k": 0.2,
          "s": 1.25,
          "W": 325
        },
        "result": 487.5000000000001
      }
    ],
    "edition": "eef94f117e1a"
  },
  {
    "course": "statics",
    "week": "05",
    "title": "A strut beside a skew hinge",
    "prompt": "An ideal revolute joint through O permits rotation about the horizontal line from O to (a, b, 0). It resists all translations and the two rotations perpendicular to this line. In right-handed coordinates with z up, a bracket receives (H, 0, −W) at (0, d, h). A vertical two-force strut at (c, 0, 0) can push or pull. Find its signed z force on the bracket under static equilibrium. Neglect other loads.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Hinge line x projection, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Hinge line y projection, strictly positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Strut x coordinate, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Load y coordinate, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Load height, strictly positive"
      },
      {
        "name": "H",
        "unit": "N",
        "meaning": "Horizontal load magnitude, strictly positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Downward load magnitude, strictly positive"
      }
    ],
    "quantity": "Strut force on the bracket, upward positive",
    "unit": "N",
    "expected": "(b*h*H-a*d*W)/(b*c)",
    "derivation": [
      "Denote the upward strut component by F. Take moments of the applied load and the strut about O.",
      "The joint supplies no moment about its free axis. Dot the moment sum with the axis vector. Dividing by the common axis length would leave the same zero.",
      "Since b and c are positive the strut has leverage about this axis. Solve for F. An upward force counters the projected effect of H and a downward force counters that of W."
    ],
    "stepMath": [
      "\\mathbf M_L=(-dW,hH,-dH),\\qquad \\mathbf M_F=(0,-cF,0)",
      "-adW+b(hH-cF)=0",
      "bcF=bhH-adW"
    ],
    "check": "As the axis approaches the y direction by taking a toward zero, the weight loses all moment about the hinge. The remaining relation reduces to cF = hH.",
    "positive": "abcdhHW",
    "hint": "Take just the component of moment along the hinge. The hinge can resist the other two components.",
    "errors": [
      {
        "expression": "h*H/c",
        "why": "This balances only the global y moment. A tilted hinge also receives a projection of the x moment from the weight."
      },
      {
        "expression": "(b*h*H+a*d*W)/(b*c)",
        "why": "The downward load at positive y turns about negative x. Its projection onto the hinge opposes the horizontal load’s contribution."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.2,
          "b": 0.5,
          "c": 0.25,
          "d": 0.12,
          "h": 0.3,
          "H": 600,
          "W": 240
        },
        "result": 673.92
      },
      {
        "values": {
          "a": 0.4,
          "b": 0.2,
          "c": 0.45,
          "d": 0.28,
          "h": 0.18,
          "H": 120,
          "W": 450
        },
        "result": -512.0000000000001
      }
    ],
    "edition": "b06288f4fb28"
  },
  {
    "course": "statics",
    "week": "06",
    "title": "Balance a tapered coating sample",
    "prompt": "A thin coating occupies a strip from x = 0 to x = L. Its width tapers linearly from B to Bp, while deposited mass per unit area rises linearly from D to D(1 + q). At each x the coating is uniform across the width. The bare backing has been tared out. Where along x should a narrow transverse support lie to balance the coating alone in uniform gravity? Give the result using L, p and q. The common scales B and D are positive.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Coated length, strictly positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Ratio of final width to initial width, strictly positive and below one"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Fractional rise in mass per area, strictly positive"
      }
    ],
    "quantity": "Distance of the mass center from the wide end",
    "unit": "m",
    "expected": "L*(2+4*p+q+3*p*q)/(6+6*p+2*q+4*p*q)",
    "derivation": [
      "Let u = x/L. Each strip has area equal to its local width times L du. Multiplying by its local coating density produces a quadratic line distribution.",
      "Integrate from u = 0 to 1 for the total mass. The width stays positive, so this denominator cannot vanish.",
      "For the first moment, multiply the same mass element by Lu. Divide the moment by M and cancel the common area and density scales."
    ],
    "stepMath": [
      "dm=BDL[1+(p-1)u](1+qu)\\,du",
      "M=BDL\\left(1+\\frac{p-1+q}{2}+\\frac{(p-1)q}{3}\\right)",
      "\\int x\\,dm=BDL^2\\left(\\frac12+\\frac{p-1+q}{3}+\\frac{(p-1)q}{4}\\right)"
    ],
    "check": "If 1 − p = q, the two linear changes offset to first order. Their product leaves a negative quadratic term. The balance point lies toward the wide end, slightly short of L/2.",
    "positive": "Lpq",
    "hint": "Which quantity has to weight each thin slice? Form it from the width and the local mass per area before taking moments.",
    "errors": [
      {
        "expression": "L*(1+2*p)/(3+3*p)",
        "why": "This places the support under the geometric centroid. Each unit of area near the narrow end actually carries more coating mass."
      },
      {
        "expression": "L*(1+2*p+2*q)/(3+3*p+3*q)",
        "why": "Adding the two fractional changes drops their product. The width and density apply to the same strip and must be multiplied."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.8,
          "p": 0.4,
          "q": 0.65
        },
        "result": 0.3746741154562384
      },
      {
        "values": {
          "L": 1.2,
          "p": 0.72,
          "q": 0.2
        },
        "result": 0.5855524079320114
      }
    ],
    "edition": "369e16cd5de0"
  },
  {
    "course": "statics",
    "week": "07",
    "title": "A bottom chord that can reverse force",
    "prompt": "An ideal planar truss has lower joints A at (0, 0), B at (a, 0) and C at (2a, 0). Upper joints D and E lie at (a/2, h) and (3a/2, h). Connect AB, BC, AD, DB, DE, BE and EC with weightless pin-ended bars. A is pinned and C rests on a smooth roller with a vertical reaction. Joint B carries P downward. At D a horizontal force H is positive rightward. Assume |H|h < aP so both supports stay loaded. Each bar can independently transmit tension or compression. Find the axial force in AB, positive in tension.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Lower panel length, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Truss height, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Downward load, strictly positive"
      },
      {
        "name": "H",
        "unit": "N",
        "meaning": "Signed side force at D, positive rightward"
      }
    ],
    "quantity": "Axial force in AB, tension positive",
    "unit": "N",
    "expected": "(a*P+3*h*H)/(4*h)",
    "derivation": [
      "Vertical and horizontal reaction components at A follow from moments about C and horizontal balance. The horizontal force has a moment arm h.",
      "At A only AD has a vertical component besides the reaction. Its force on the joint has vertical component −Aᵧ. The ratio of its horizontal to vertical components is the half-panel run divided by the rise.",
      "Tension in AB pulls A to the right. Insert the two known horizontal components into the joint balance."
    ],
    "stepMath": [
      "2aA_y=aP-hH,\\qquad A_x=-H",
      "F_{AD,x}=-\\frac{a}{2h}A_y",
      "N_{AB}+F_{AD,x}-H=0,\\qquad N_{AB}=H+\\frac{a}{2h}A_y"
    ],
    "check": "At H = −aP/(3h) the bottom chord AB carries zero force, while the roller still supports P/3. The member can reverse before either support unloads.",
    "positive": "ahP",
    "hint": "Take moments about C on the whole truss. At A, the slope of AD fixes the ratio of its force components without needing its length.",
    "errors": [
      {
        "expression": "H+a*P/(4*h)",
        "why": "The side load changes the vertical reactions as well as the horizontal one. Its moment about C changes the compression in AD."
      },
      {
        "expression": "(a*P-h*H)/(4*h)",
        "why": "This balances the horizontal part of AD alone. Include the horizontal pin reaction needed to balance H on the whole truss."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1.8,
          "h": 0.9,
          "P": 3200,
          "H": 1200
        },
        "result": 2499.9999999999995
      },
      {
        "values": {
          "a": 0.72,
          "h": 0.6,
          "P": 740,
          "H": -480
        },
        "result": -138.0000000000001
      }
    ],
    "edition": "839a6031a0cf"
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
    "week": "09",
    "title": "The bending moment behind a curved pressure shoe",
    "prompt": "Keep the outboard part of a planar bracket after cutting it at O. Its loaded portion is a quarter circle of radius R centered at (a, b) relative to O, running from the east point to the north point. A uniform force q per meter of arc acts radially inward. At the north point a separate force P acts leftward. The rest of the retained part is unloaded. With x right and y up, find the signed moment that the cut must apply to the retained piece, counterclockwise positive.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Rightward offset of the arc center, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Upward offset of the arc center, strictly positive"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Radius of the arc, strictly positive"
      },
      {
        "name": "q",
        "unit": "N/m",
        "meaning": "Radial line load, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Leftward point force, strictly positive"
      }
    ],
    "quantity": "Moment on the outboard piece",
    "unit": "N*m",
    "expected": "q*R*(a-b)-P*(b+R)",
    "derivation": [
      "Let θ run counterclockwise from the east radius. A small piece of length R dθ contributes the inward force below. Both component integrals have the same negative value.",
      "The distributed load has zero moment about the arc center. Apply its resultant there. The separate leftward force acts at height b + R, so it produces a positive moment about O.",
      "The cut forces act at O. Its internal couple must balance the two external contributions on this particular retained side."
    ],
    "stepMath": [
      "d\\mathbf F=-qR(\\cos\\theta,\\sin\\theta)\\,d\\theta,\\qquad\\int_0^{\\pi/2}d\\mathbf F=(-qR,-qR)",
      "M_{\\rm arc}=-aqR+bqR,\\qquad M_P=(b+R)P",
      "M_{\\rm cut}=-(M_{\\rm arc}+M_P)"
    ],
    "check": "When a = b, the distributed resultant points directly through the cut. The only remaining cut moment is clockwise and equals P times the full height of the north point in magnitude.",
    "positive": "abRqP",
    "hint": "Every radial force passes through the same center. Sum the two force components before taking the moment about the cut.",
    "errors": [
      {
        "expression": "q*R*(b-a)+P*(b+R)",
        "why": "This gives the applied load moment on the retained piece. The cut supplies the opposing moment so the piece can be in equilibrium."
      },
      {
        "expression": "q*R*(a-b)-P*b",
        "why": "Moving the point load to the arc center drops a moment of magnitude PR. Only the distributed radial forces pass through that center."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.45,
          "b": 0.18,
          "R": 0.12,
          "q": 2100,
          "P": 85
        },
        "result": 42.54000000000211
      },
      {
        "values": {
          "a": 0.12,
          "b": 0.32,
          "R": 0.08,
          "q": 240,
          "P": 145
        },
        "result": -61.840000000000124
      }
    ],
    "edition": "dbfd9872646a"
  },
  {
    "course": "statics",
    "week": "10",
    "title": "Which bending peak governs a shaft with an end couple?",
    "prompt": "A horizontal beam spans a pin at x = 0 and a roller at x = L. It carries a uniform downward load of intensity q along its full length. An independent drive applies a clockwise couple C at the right end. Take sagging positive and assume 0 < C < qL²/2. Derive the largest positive bending moment minus the magnitude of the most negative bending moment. Include the limiting section just inside the right support.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Support spacing, strictly positive"
      },
      {
        "name": "q",
        "unit": "N/m",
        "meaning": "Downward force per length, strictly positive"
      },
      {
        "name": "C",
        "unit": "N*m",
        "meaning": "Clockwise end couple magnitude, strictly positive"
      }
    ],
    "quantity": "Sagging peak minus hogging magnitude",
    "unit": "N*m",
    "expected": "(q*L^2-2*C)^2/(8*q*L^2)-C",
    "derivation": [
      "Moments about the right end give the left reaction A. The assumed range puts A between zero and half the total distributed load.",
      "Integrate the shear from the pin. The moment curve is concave down. Its minimum lies at the right end, so the hogging magnitude there is C.",
      "The zero of shear lies inside the span. Evaluate the positive peak there, then subtract the right-end magnitude. A negative result means hogging governs."
    ],
    "stepMath": [
      "A=qL/2-C/L",
      "V=A-qx,\\qquad M=Ax-qx^2/2,\\qquad M(L^-)=-C",
      "x_*=\\frac A q,\\qquad M(x_*)=\\frac{A^2}{2q}"
    ],
    "check": "As C tends to zero the peak returns to midspan and the difference tends to qL²/8. As C approaches qL²/2 the left reaction and the positive peak both vanish.",
    "positive": "LqC",
    "hint": "The end couple changes the support forces. Find the zero of shear rather than presuming the positive peak is centered.",
    "errors": [
      {
        "expression": "q*L^2/8-3*C/2",
        "why": "This subtracts the correct end magnitude from the midspan value. The end couple shifts the largest positive moment to the left."
      },
      {
        "expression": "(q*L^2-2*C)^2/(8*q*L^2)",
        "why": "This gives the sagging peak alone. A pin or roller has no reaction couple, but the independent drive still bends the last section."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 2.4,
          "q": 1000,
          "C": 360
        },
        "result": 191.2499999999999
      },
      {
        "values": {
          "L": 1.2,
          "q": 800,
          "C": 440
        },
        "result": -431.97222222222223
      }
    ],
    "edition": "84c511fefd95"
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
    "week": "12",
    "title": "How rough can the lift guide be?",
    "prompt": "A weightless wedge on a smooth floor rises to the right with slope s. A drive pushes it left to raise a block of weight W against a fixed vertical guide on the left. The block translates without tipping. The wedge contact has static friction coefficient m and the guide has unknown static coefficient g. Use impending upward motion and neglect other resistance. The drive can supply at most P, with P(1 − ms) > W(s + m). Find the largest g that still permits the onset of lifting.",
    "variables": [
      {
        "name": "s",
        "unit": "1",
        "meaning": "Wedge rise per unit run, strictly positive"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Wedge contact coefficient, strictly positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Block weight, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Maximum leftward drive force, strictly positive"
      }
    ],
    "quantity": "Largest allowable guide friction coefficient",
    "unit": "1",
    "expected": "(1-m*s)/(s+m)-W/P",
    "derivation": [
      "The wedge pushes the block upward and left. Relative to the wedge, the block moves up the incline. Friction on the block acts down the incline. With N the wedge normal force, resolve the total wedge force on the block.",
      "At the limiting guide coefficient the drive uses its full P. The smooth floor supplies no horizontal force. Consequently −Fₓ = P and the guide normal is P as well.",
      "The upward component must carry the block weight and overcome downward guide friction. Solving this balance gives a positive g under the stated drive condition."
    ],
    "stepMath": [
      "(F_x,F_y)=\\frac{N}{\\sqrt{1+s^2}}(-s-m,1-ms)",
      "F_y=P\\,\\frac{1-ms}{s+m}",
      "F_y=W+gP"
    ],
    "check": "Reducing the available drive toward the frictionless-guide requirement W(s + m)/(1 − ms) sends the allowable guide friction to zero. Extra capacity is needed for any roughness at that guide.",
    "positive": "smWP",
    "hint": "The block climbs relative to both surfaces. Determine both friction directions. Which horizontal force fixes the guide normal load?",
    "errors": [
      {
        "expression": "(1-m*s)/(s+m)+W/P",
        "why": "For upward motion the guide friction points down, in the same direction as the weight. Both consume the available upward force."
      },
      {
        "expression": "1/(s+m)-W/P",
        "why": "The wedge friction has a downward component as well as a horizontal one. Dropping the downward component overstates the lift available at a given drive force."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 0.3,
          "m": 0.15,
          "W": 2700,
          "P": 1600
        },
        "result": 0.43472222222222223
      },
      {
        "values": {
          "s": 0.16,
          "m": 0.22,
          "W": 950,
          "P": 600
        },
        "result": 0.9556140350877195
      }
    ],
    "edition": "981caea467a8"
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
  },
  {
    "course": "statics",
    "week": "14",
    "title": "A spring connecting two moving racks",
    "prompt": "An ideal gear train couples two smooth perpendicular racks. At the current pose the end of rack A is at (a, 0) and that of B is at (0, b). A rightward virtual travel of A gives a downward travel of B equal to r times that travel. A light spring joins the two ends and has tension k times its current length, with zero natural length in this ideal model. Rack B carries weight W. What signed horizontal actuator force on A holds the pose? Take x right, y up and neglect all other weights and friction.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Current x coordinate of A, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Current y coordinate of B, strictly positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Downward travel per rightward travel, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, strictly positive"
      },
      {
        "name": "W",
        "unit": "N",
        "meaning": "Suspended weight, strictly positive"
      }
    ],
    "quantity": "Holding force on A, rightward positive",
    "unit": "N",
    "expected": "k*(a-r*b)-r*W",
    "derivation": [
      "Use virtual travel δx of A. The ideal train enforces δy = −rδx at B. The spring stores half its stiffness times its length squared.",
      "The actuator does work Fδx. A falling weight also does positive work during this motion. Reactions at the smooth guides and ideal gear constraints give no net virtual work.",
      "Equate the external work to the spring energy change. Cancel the same arbitrary displacement on both sides. A negative force means the actuator restrains travel by pulling left."
    ],
    "stepMath": [
      "U_s=\\tfrac12 k(a^2+b^2),\\qquad\\delta U_s=k(a-rb)\\delta x",
      "\\delta W_{\\rm load}=(F+rW)\\delta x",
      "F+rW=k(a-rb)"
    ],
    "check": "At a = rb the spring length is stationary to first order. The spring can still be taut, yet it requires no net holding effort through the mechanism. The actuator then supplies a leftward force of magnitude rW.",
    "positive": "abrkW",
    "hint": "Differentiate the squared spring length while allowing both endpoints to move. Which way does the weight move for a positive input displacement?",
    "errors": [
      {
        "expression": "k*a-r*W",
        "why": "This counts the work at A only. As B descends, the spring pulls in the same direction as that endpoint’s displacement."
      },
      {
        "expression": "k*(a-r*b)+r*W",
        "why": "A rightward displacement lets the weight fall. Its released potential energy assists the motion and reduces the rightward actuator force."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.6,
          "b": 0.2,
          "r": 0.75,
          "k": 1600,
          "W": 200
        },
        "result": 570
      },
      {
        "values": {
          "a": 0.18,
          "b": 0.32,
          "r": 1.4,
          "k": 750,
          "W": 120
        },
        "result": -369.0000000000001
      }
    ],
    "edition": "5c89685bf24c"
  }
] satisfies Application[]
