import type {Application} from '../check'

export default [
  {
    "course": "fea",
    "week": "01",
    "title": "What travel does a tied rotation remove?",
    "prompt": "A rigid crossbar rests on two vertical springs separated by L. A downward point load acts between them. The bar can translate vertically and rotate slightly. A trial model instead forces equal vertical motion at both supports. Ignore weight and assume linear springs and small displacements. At the load point, find the downward travel in the freely rotating model minus the downward travel in the tied model.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Span between supports, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Horizontal distance of the load from the left support, strictly between zero and L"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Left spring stiffness, positive"
      },
      {
        "name": "h",
        "unit": "N/m",
        "meaning": "Right spring stiffness, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Downward load magnitude, positive"
      }
    ],
    "quantity": "Travel lost by imposing equal motion",
    "unit": "m",
    "expected": "P*(h*(L-a)-k*a)^2/(k*h*L^2*(k+h))",
    "derivation": [
      "With rotation free, moments determine the two reactions. Divide each by its own stiffness for the downward spring travels.",
      "The rigid bar interpolates the two travels at the force location. Tying vertical motion instead gives parallel springs with identical travel.",
      "Subtract and collect a square. The extra constraint can suppress travel even when the total support force is correct."
    ],
    "stepMath": [
      "d_L=\\frac{P(L-a)}{kL},\\qquad d_R=\\frac{Pa}{hL}",
      "d_{\\rm free}=\\left(1-\\frac aL\\right)d_L+\\frac aL d_R,\\qquad d_{\\rm tied}=\\frac P{k+h}",
      "d_{\\rm free}-d_{\\rm tied}=\\frac{P[h(L-a)-ka]^2}{khL^2(k+h)}"
    ],
    "check": "The gap vanishes when the free spring travels match. For unequal stiffnesses this happens away from the geometric midpoint. The tied model generally needs a constraint moment.",
    "positive": "LakhP",
    "hint": "Solve the untied bar by equilibrium before applying either spring law. How does rigid-body rotation affect displacement at the load point?",
    "errors": [
      {
        "expression": "P*((L-a)^2/k+a^2/h)/L^2",
        "why": "This is the travel of the freely rotating bar. The tied model still permits vertical translation."
      },
      {
        "expression": "P*(h*(L-a)+k*a)^2/(k*h*L^2*(k+h))",
        "why": "The added constraint does nothing when the free end travels coincide. Adding the weighted stiffness terms inside the square misses that cancellation."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.6,
          "a": 0.12,
          "k": 3000000,
          "h": 5000000,
          "P": 350
        },
        "result": 0.000033716666666667
      },
      {
        "values": {
          "L": 0.31,
          "a": 0.23,
          "k": 4600000,
          "h": 2500000,
          "P": 170
        },
        "result": 0.000015949384220994
      }
    ],
    "edition": "26b96422f2ce"
  },
  {
    "course": "fea",
    "week": "02",
    "title": "Prescribe motion to achieve a reaction target",
    "prompt": "Four collinear nodes are joined by three axial springs in sequence. Node 1 is fixed. Nodes 2 and 3 have signed applied forces P and Q. A controller prescribes the displacement of node 4. Positive forces and displacements act to the right. All springs are initially unstressed and linear in both tension and compression. What signed motion at node 4 makes the support at node 1 exert force −R on the structure?",
    "variables": [
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Stiffness between nodes 1 and 2, positive"
      },
      {
        "name": "h",
        "unit": "N/m",
        "meaning": "Stiffness between nodes 2 and 3, positive"
      },
      {
        "name": "j",
        "unit": "N/m",
        "meaning": "Stiffness between nodes 3 and 4, positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Signed applied load at node 2"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Signed applied load at node 3"
      },
      {
        "name": "R",
        "unit": "N",
        "meaning": "Magnitude of required leftward reaction, positive"
      }
    ],
    "quantity": "Prescribed displacement of node 4",
    "unit": "m",
    "expected": "R/k+(R-P)/h+(R-P-Q)/j",
    "derivation": [
      "Use the full first stiffness row to translate the desired support reaction into a displacement at node 2.",
      "Apply equilibrium successively at the two free nodes. Subtract each applied load from the axial force carried onward to the right.",
      "Sum the three signed spring extensions. A negative final term is admissible because the spring can carry compression."
    ],
    "stepMath": [
      "k(u_1-u_2)=-R,\\qquad u_1=0,\\qquad u_2=R/k",
      "h(u_3-u_2)=R-P,\\qquad j(u_4-u_3)=R-P-Q",
      "u_4=\\frac Rk+\\frac{R-P}{h}+\\frac{R-P-Q}{j}"
    ],
    "check": "When P + Q equals R the last spring is unloaded, so its stiffness cannot affect the required support motion. The right reaction is then zero.",
    "positive": "khjR",
    "hint": "Start from the restrained first row. Which adjacent spring force does the reaction fix, and where do the applied nodal loads change that force?",
    "errors": [
      {
        "expression": "R/k+(R-P)/h+(R-Q)/j",
        "why": "The force change at node 2 also affects the last spring. Node 3 carries forward the effect of P before applying Q."
      },
      {
        "expression": "R/k+(R+P)/h+(R+P+Q)/j",
        "why": "Positive applied forces help produce the specified leftward support reaction. Adding them raises the required drive displacement in the wrong direction."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 2000000,
          "h": 3000000,
          "j": 2400000,
          "P": 130,
          "Q": 95,
          "R": 180
        },
        "result": 0.000087916666666667
      },
      {
        "values": {
          "k": 4000000,
          "h": 1500000,
          "j": 3000000,
          "P": 260,
          "Q": -40,
          "R": 115
        },
        "result": -0.00010291666666667
      }
    ],
    "edition": "db7193bc364b"
  },
  {
    "course": "fea",
    "week": "03",
    "title": "A hidden jump in axial rigidity",
    "prompt": "A straight bar has axial rigidity a over its left half and b over its right half. The two halves are perfectly bonded and the model is one-dimensional and linearly elastic. Hold the left end fixed and impose a small positive extension at the right. There are no body loads. A single two-node displacement element spans the entire bar and integrates both material regions exactly. Find the fractional excess of its strain energy over the exact continuum energy, defined as the difference divided by the continuum value.",
    "variables": [
      {
        "name": "a",
        "unit": "N",
        "meaning": "Positive left axial rigidity EA"
      },
      {
        "name": "b",
        "unit": "N",
        "meaning": "Positive right axial rigidity EA"
      }
    ],
    "quantity": "Fractional excess energy",
    "unit": "1",
    "expected": "(a-b)^2/(4*a*b)",
    "derivation": [
      "For total length L and extension d the one-element strain is d/L everywhere. Integrating half the rigidity times strain squared gives element energy (a + b)d²/(4L).",
      "The exact axial force is constant. The two extensions add, so d = FL/(2a) + FL/(2b). The exact energy is Fd/2 = abd²/[L(a + b)].",
      "Divide the element energy by the continuum value and subtract one. The excess is nonnegative, since a linear field cannot represent the strain jump unless the rigidities agree."
    ],
    "check": "A node at the interface allows two different constant strains. Two such elements reproduce the axial solution, even when the stiffness contrast is large.",
    "positive": "ab",
    "hint": "Compare the strain constraint of the single linear element with force continuity in the exact bar. Which condition is shared across the interface in each calculation?",
    "errors": [
      {
        "expression": "(a-b)^2/(a+b)^2",
        "why": "This divides the excess by the element estimate. The comparison uses the exact continuum energy as its reference."
      },
      {
        "expression": "-(a-b)^2/(a+b)^2",
        "why": "This is the fractional energy change under an equal imposed end force. Here both models must reach the same imposed extension."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 8000000,
          "b": 2000000
        },
        "result": 0.5625
      },
      {
        "values": {
          "a": 20000000,
          "b": 30000000
        },
        "result": 0.041666666666666664
      }
    ],
    "edition": "9182ba6ec97e"
  },
  {
    "course": "fea",
    "week": "04",
    "title": "A restrained bar with a moving interior node",
    "prompt": "One quadratic axial element spans a bar fixed at both ends. Its only free displacement is at midspan. A signed axial load per unit length and a prescribed free thermal strain each vary linearly between the supplied end values. Assume a constant axial rigidity and exact integration. What midpoint displacement does the element predict, with positive to the right?",
    "givenMath": [
      "s=\\frac xL,\\qquad N(s)=4s(1-s)",
      "w(x)=(1-s)p+sq,\\qquad \\varepsilon_T(x)=(1-s)a+sb"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Element length, positive"
      },
      {
        "name": "K",
        "unit": "N",
        "meaning": "Axial rigidity EA, positive"
      },
      {
        "name": "p",
        "unit": "N/m",
        "meaning": "Signed line load at the left"
      },
      {
        "name": "q",
        "unit": "N/m",
        "meaning": "Signed line load at the right"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Signed free thermal strain at the left"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Signed free thermal strain at the right"
      }
    ],
    "quantity": "Signed midpoint displacement",
    "unit": "m",
    "expected": "L^2*(p+q)/(16*K)+L*(a-b)/8",
    "derivation": [
      "Use the given midpoint shape as the virtual displacement. Its derivative supplies the virtual strain, with a factor of 1/L from the physical coordinate.",
      "Line load does work on displacement. Free thermal strain enters through virtual strain and axial rigidity. The symmetric shape averages the line load while its antisymmetric derivative senses the thermal gradient.",
      "The restrained ends have zero imposed travel, leaving one free equation. Divide the generalized force by its stiffness."
    ],
    "stepMath": [
      "N_{,x}=\\frac{4(1-2s)}{L},\\qquad k_m=K\\int_0^L N_{,x}^2dx=\\frac{16K}{3L}",
      "f_m=\\int_0^L Nw(x)\\,dx+K\\int_0^L N_{,x}\\varepsilon_T(x)\\,dx=\\frac{L(p+q)}3+\\frac{2K(a-b)}3",
      "u_m=\\frac{L^2(p+q)}{16K}+\\frac{L(a-b)}8"
    ],
    "check": "A uniform free strain changes the support reactions but gives zero thermal midpoint motion. With no line load, a larger free strain on the left pushes the midpoint to the right.",
    "positive": "LK",
    "hint": "Use the midpoint shape for the work of the line load. Which derivative weights the initial strain in the same equation?",
    "errors": [
      {
        "expression": "L^2*(p+q)/(16*K)+L*(b-a)/8",
        "why": "This reverses the thermal sign. On the left half a positive virtual midpoint motion produces positive virtual strain."
      },
      {
        "expression": "L^2*(p+q)/(16*K)",
        "why": "This retains the mechanical load but loses the effect of unequal free strains on the two halves. Both ends can be fixed while the middle moves."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.4,
          "K": 4200000,
          "p": 430,
          "q": 260,
          "a": 0.0005,
          "b": 0.0003
        },
        "result": 0.000011642857142857
      },
      {
        "values": {
          "L": 0.3,
          "K": 2600000,
          "p": 100,
          "q": -45,
          "a": -0.00015,
          "b": 0.0004
        },
        "result": -0.000020506009615385
      }
    ],
    "edition": "820a707c016b"
  },
  {
    "course": "fea",
    "week": "05",
    "title": "Release the transverse coordinate of a truss joint",
    "prompt": "One pin joint connects to two axially elastic bars with fixed far ends. One bar is vertical. The other rises toward the joint with positive slope m, measured as rise divided by run. Apply only a rightward force at the joint and let it move in both directions. Use linearized truss kinematics and neglect prestress. What effective horizontal stiffness is seen at the joint?",
    "variables": [
      {
        "name": "m",
        "unit": "1",
        "meaning": "Rise divided by run of the inclined bar, positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Axial stiffness of the inclined bar, positive"
      },
      {
        "name": "h",
        "unit": "N/m",
        "meaning": "Axial stiffness of the vertical bar, positive"
      }
    ],
    "quantity": "Horizontal force divided by horizontal displacement",
    "unit": "N/m",
    "expected": "k*h/(h*(1+m^2)+k*m^2)",
    "derivation": [
      "Write the horizontal and vertical displacements as u and v. Project onto the inclined bar and project its restoring force back onto x.",
      "No vertical load is applied. The inclined bar’s vertical force is m times its horizontal force, so vertical equilibrium shifts the joint down for positive P.",
      "Invert the horizontal compliance. This operation accounts for the free vertical motion that a diagonal stiffness entry alone would suppress."
    ],
    "stepMath": [
      "P=\\frac{k(u+mv)}{1+m^2}",
      "hv=-mP,\\qquad u=P\\left(\\frac{1+m^2}{k}+\\frac{m^2}{h}\\right)",
      "k_{\\rm eff}=\\frac{kh}{h(1+m^2)+km^2}"
    ],
    "check": "An increasingly stiff vertical bar holds v near zero, recovering the constrained horizontal diagonal. If the vertical bar loses stiffness, the inclined bar alone allows a mechanism.",
    "positive": "mkh",
    "hint": "A zero vertical force leaves a displacement to solve for. Use vertical equilibrium before taking the horizontal force-to-travel ratio.",
    "errors": [
      {
        "expression": "k/(1+m^2)",
        "why": "This is the horizontal diagonal for a joint held at zero vertical displacement. The vertical coordinate here can adjust to reduce extension of the inclined bar."
      },
      {
        "expression": "k*h/(h+k*m^2)",
        "why": "This assigns the inclined bar its full axial stiffness in the horizontal direction. The motion and the returning force both require projection."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 0.65,
          "k": 2000000,
          "h": 3000000
        },
        "result": 1173594.1320293
      },
      {
        "values": {
          "m": 2,
          "k": 8000000,
          "h": 2000000
        },
        "result": 380952.38095238
      }
    ],
    "edition": "eccf9cb81c32"
  },
  {
    "course": "fea",
    "week": "06",
    "title": "A compliant rotational restraint at a beam tip",
    "prompt": "A single horizontal cubic Euler–Bernoulli element of length L and constant flexural rigidity B is clamped at the left. Its right translation is free and an upward point force P acts there. A linear torsional spring to ground at the right end supplies a moment opposite the end rotation, with stiffness k per radian. Use small displacements, zero distributed load, upward translation positive and counterclockwise rotation positive. Find the right-end vertical displacement.",
    "variables": [
      {
        "name": "B",
        "unit": "N*m^2",
        "meaning": "Positive flexural rigidity EI"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive span"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive upward end force"
      },
      {
        "name": "k",
        "unit": "N*m",
        "meaning": "Positive rotational stiffness per radian"
      }
    ],
    "quantity": "Signed tip displacement",
    "unit": "m",
    "expected": "P*L^3*(4*B+k*L)/(12*B*(B+k*L))",
    "derivation": [
      "Use the two tip coordinates v and θ. The vertical row is 12Bv/L³ − 6Bθ/L² = P.",
      "The spring contributes only to the rotational diagonal. Moment equilibrium gives −6Bv/L² + (4B/L + k)θ = 0.",
      "Eliminate θ. The condensed vertical stiffness is 12B(B + kL)/[L³(4B + kL)]. Divide the upward load by that stiffness."
    ],
    "check": "As k tends to zero the tip compliance approaches L³/(3B). A very stiff spring restrains rotation and gives L³/(12B).",
    "positive": "BLPk",
    "hint": "Keep both tip degrees of freedom until you include the spring moment. Which row receives its stiffness?",
    "errors": [
      {
        "expression": "P*L^3/(12*B)",
        "why": "This suppresses the tip rotation completely. A spring of finite stiffness still permits a positive rotation under the upward force."
      },
      {
        "expression": "P*L^2/(2*(B+k*L))",
        "why": "This solves for the tip angle in radians. The vertical coordinate is a length and depends on that angle through the force row."
      }
    ],
    "samples": [
      {
        "values": {
          "B": 24000,
          "L": 1.2,
          "P": 50,
          "k": 2000
        },
        "result": 0.001118181818181818
      },
      {
        "values": {
          "B": 120000,
          "L": 0.8,
          "P": 680,
          "k": 360000
        },
        "result": 0.0004551111111111112
      }
    ],
    "edition": "28b94d9913ad"
  },
  {
    "course": "fea",
    "week": "07",
    "title": "Measure the energy cost of suppressing thickness strain",
    "prompt": "Two homogeneous isotropic elastic models are brought from zero strain to the same prescribed in-plane normal strains a and b, with no shear or initial strain. One has traction-free faces under plane stress. The other enforces plane strain. For small strains, what is the stored energy density of the plane-strain model minus that of the plane-stress model?",
    "variables": [
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Young’s modulus, positive"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Poisson ratio, positive and below one half"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Signed prescribed normal strain in x"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Signed prescribed normal strain in y"
      }
    ],
    "quantity": "Extra energy per volume from the thickness restraint",
    "unit": "J/m^3",
    "expected": "E*v^2*(a+b)^2/(2*(1-v^2)*(1-2*v))",
    "derivation": [
      "The transverse work term vanishes in both models. The transverse stress is zero in plane stress, and the transverse strain is zero in plane strain.",
      "Subtract the plane-stress law from the plane-strain law. Both normal stresses change by the same signed amount, set by the in-plane trace.",
      "Weight those stress differences by the prescribed strains and include the factor for loading from zero."
    ],
    "stepMath": [
      "U=\\tfrac12(a\\sigma_x+b\\sigma_y)",
      "\\Delta\\sigma_x=\\Delta\\sigma_y=\\frac{Ev^2(a+b)}{(1-v^2)(1-2v)}",
      "\\Delta U=\\frac{Ev^2(a+b)^2}{2(1-v^2)(1-2v)}"
    ],
    "check": "Equal and opposite in-plane strains need no thickness change in the free model. The energy difference then vanishes, and for every other trace it is positive.",
    "positive": "Ev",
    "hint": "Which transverse factor in stress times strain vanishes in each idealization? Compare the two in-plane stiffness matrices at fixed strain.",
    "errors": [
      {
        "expression": "E*v^2*(a-b)^2/(2*(1-v^2)*(1-2*v))",
        "why": "This assigns a restraint penalty to equal and opposite strains. The thickness response follows the sum of the in-plane strains."
      },
      {
        "expression": "E*v^2*(a+b)^2/((1-v^2)*(1-2*v))",
        "why": "This multiplies final stress change by final strain without the loading factor. Linear elastic energy from zero is half that product."
      }
    ],
    "samples": [
      {
        "values": {
          "E": 72000000000,
          "v": 0.31,
          "a": 0.0006,
          "b": -0.00025
        },
        "result": 1233.8375810086
      },
      {
        "values": {
          "E": 135000000000,
          "v": 0.26,
          "a": -0.00048,
          "b": -0.00013
        },
        "result": 3793.7319015444
      }
    ],
    "edition": "235a4522ae7f"
  },
  {
    "course": "fea",
    "week": "08",
    "title": "A triangle entry that can reverse sign",
    "prompt": "A constant-strain triangle has vertices 1, 2 and 3 in the order shown. Prescribe a small upward displacement d at node 2, holding every other component at zero. For isotropic plane stress with no body forces or initial strain, what signed external force must the constraint supply in x at node 1? Take rightward as positive.",
    "givenMath": [
      "(x_1,y_1)=(0,0),\\quad(x_2,y_2)=(a,0),\\quad(x_3,y_3)=(b,a)"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Base length and perpendicular height of the triangle, positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Horizontal coordinate of node 3, strictly between zero and a"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Uniform element thickness, positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Young’s modulus, positive"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Poisson ratio, positive and below one half"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Imposed upward movement at node 2, positive and small relative to a"
      }
    ],
    "quantity": "Horizontal constraint force at node 1",
    "unit": "N",
    "expected": "E*t*d*((1+v)*b-(1-v)*a)/(4*a*(1-v^2))",
    "derivation": [
      "Use two affine shape functions. The actual vertical motion follows the second, while a virtual horizontal motion at node 1 follows the first.",
      "The prescribed motion produces transverse strain and engineering shear. With zero x strain the resulting x stress still contains a Poisson term.",
      "Weight these stresses by the derivatives of the first shape function and the element volume. This gives the x entry of the assembled force required to hold node 1."
    ],
    "stepMath": [
      "N_2=\\frac xa-\\frac{by}{a^2},\\qquad N_1=1-\\frac xa+\\frac{(b-a)y}{a^2}",
      "\\sigma_x=-\\frac{Evbd}{a^2(1-v^2)},\\qquad \\tau_{xy}=\\frac{Ed}{2a(1+v)}",
      "\\begin{aligned}F_{1x}&=\\frac{ta^2}{2}\\left(-\\frac{\\sigma_x}{a}+\\frac{b-a}{a^2}\\tau_{xy}\\right)\\\\&=\\frac{Etd[(1+v)b-(1-v)a]}{4a(1-v^2)}\\end{aligned}"
    ],
    "check": "With the apex near the left end shear dominates and the reaction points left. Near the right end the shear contribution becomes small and the Poisson contribution points right.",
    "positive": "abtEvd",
    "hint": "The x force at node 1 involves two stresses. Which derivatives of the first shape function multiply normal stress and engineering shear stress?",
    "errors": [
      {
        "expression": "E*t*d*(b-a)/(4*a*(1+v))",
        "why": "This keeps only the shear term. Preventing x motion also produces normal stress through Poisson coupling to the vertical strain."
      },
      {
        "expression": "E*t*d*((1-v)*a-(1+v)*b)/(4*a*(1-v^2))",
        "why": "This reverses the reaction. The force applied to the element by its restraint has the sign of the corresponding stiffness row times the displacement vector."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.08,
          "b": 0.018,
          "t": 0.002,
          "E": 72000000000,
          "v": 0.31,
          "d": 0.000016
        },
        "result": -251.86856953203
      },
      {
        "values": {
          "a": 0.058,
          "b": 0.046,
          "t": 0.0015,
          "E": 103000000000,
          "v": 0.27,
          "d": 0.000023
        },
        "result": 265.66099702818
      }
    ],
    "edition": "3c2756f1c6cd"
  },
  {
    "course": "fea",
    "week": "09",
    "title": "What a one-point force integration misses",
    "prompt": "A four-node bilinear element uses the reference square −1 ≤ ξ, η ≤ 1. Its area Jacobian is a(1 + bη). An upward load per physical area varies as p(1 + cξ). Use the usual corner shape functions to assemble a consistent nodal force. For the corner (ξ,η) = (+1,−1), find the signed integration error defined as the exactly integrated upward force minus the center-point estimate with weight four.",
    "variables": [
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Positive area Jacobian at the center"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Taper factor with 0 < b < 1"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Positive center force per unit area"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Load gradient with 0 < c < 1"
      }
    ],
    "quantity": "Exact corner force minus one-point estimate",
    "unit": "N",
    "expected": "p*a*(3*c-3*b-b*c)/9",
    "derivation": [
      "The corner shape is (1 + ξ)(1 − η)/4. Multiply this by the force per area and the mapping determinant before integrating.",
      "The two factors separate. Integration over ξ gives 2(1 + c/3), while integration over η gives 2(1 − b/3). Thus the exact force is pa(1 + c/3)(1 − b/3).",
      "The center sample has shape value 1/4, force density p and Jacobian a. Its weight of four gives pa. Subtract this estimate and retain the mixed term."
    ],
    "check": "Rising load toward the right increases this corner force. Increasing area toward the top reduces its share. With both gradients zero, one point suffices.",
    "positive": "abpc",
    "hint": "Build the nodal load integrand first. Separate the ξ and η factors before comparing it with the center sample.",
    "errors": [
      {
        "expression": "p*a*(c-b)/3",
        "why": "This retains the two separate first-order effects but misses their product. Both variations enter the same area integral."
      },
      {
        "expression": "p*a*(3*c+3*b+b*c)/9",
        "why": "This weights the upper-right corner. The requested corner is at η = −1, so its shape decreases toward larger η."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.003,
          "b": 0.2,
          "p": 5600,
          "c": 0.8
        },
        "result": 3.0613333333333337
      },
      {
        "values": {
          "a": 0.011,
          "b": 0.5,
          "p": 920,
          "c": 0.1
        },
        "result": -1.4055555555555554
      }
    ],
    "edition": "97d04ca8bad0"
  },
  {
    "course": "fea",
    "week": "10",
    "title": "Separate two terms in a mesh error",
    "prompt": "A signed displacement at one physical point is reported on three similar meshes. The mesh spacing falls by the same factor r at each refinement. An independent benchmark supports a linear plus quadratic spacing error over this interval. Treat the supplied two-term fit as exact for the calculation. What signed correction should be added to the finest value to estimate the zero-spacing limit?",
    "givenMath": [
      "u(h)=u_0+ch+dh^2,\\quad x=u(r^2h),\\quad y=u(rh),\\quad z=u(h)"
    ],
    "variables": [
      {
        "name": "r",
        "unit": "1",
        "meaning": "Coarse-to-medium and medium-to-fine spacing ratio, greater than one"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Signed displacement on the coarse mesh"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Signed displacement on the medium mesh"
      },
      {
        "name": "z",
        "unit": "m",
        "meaning": "Signed displacement on the fine mesh"
      }
    ],
    "quantity": "Estimated limit minus the finest displacement",
    "unit": "m",
    "expected": "(x-(r^2+r)*y+(r^2+r-1)*z)/((r-1)*(r^2-1))",
    "derivation": [
      "Remove the linear error twice, using each consecutive mesh pair. Call the two improved values A and B.",
      "Only a quadratic error remains in this model. Its magnitude shrinks by the square of the spacing ratio, with the same sign for both estimates.",
      "The requested correction is the difference from the available fine result. Substitute both improved estimates and collect terms."
    ],
    "stepMath": [
      "A=\\frac{ry-x}{r-1},\\qquad B=\\frac{rz-y}{r-1}",
      "u_0=\\frac{r^2B-A}{r^2-1}",
      "u_0-z=\\frac{x-(r^2+r)y+(r^2+r-1)z}{(r-1)(r^2-1)}"
    ],
    "check": "Three identical readings give zero correction. A pair of nearly identical readings alone can hide cancellation between error terms. A fourth mesh is needed to challenge the fit independently.",
    "positive": "r",
    "hint": "Use the two adjacent pairs to eliminate the linear term first. By what factor should the remaining error shrink?",
    "errors": [
      {
        "expression": "(z-y)/(r-1)",
        "why": "This corrects only a first-order error. The coarse result is needed to distinguish a second contribution."
      },
      {
        "expression": "(z-y)/(r^2-1)",
        "why": "This would apply to an exclusively quadratic error. The linear term must be removed before using the squared refinement ratio."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 2,
          "x": 0.000465,
          "y": 0.00053,
          "z": 0.000544
        },
        "result": 0.0000016666666666668
      },
      {
        "values": {
          "r": 1.5,
          "x": -0.00121,
          "y": -0.00128,
          "z": -0.001295
        },
        "result": 0.000046000000000001
      }
    ],
    "edition": "dad64398074d"
  },
  {
    "course": "fea",
    "week": "11",
    "title": "Can a coarse fin element predict a tip below ambient?",
    "prompt": "One linear temperature element represents a uniform fin at steady state. The base is warmer than the ambient. The tip face is insulated. The side loses heat to a uniform ambient through a constant conductance per unit length. There is no internal source. With exact integration of both axial conduction and distributed convection, what signed temperature difference does this element predict at the tip, relative to ambient?",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Length of the fin, positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Area normal to axial heat flow, positive"
      },
      {
        "name": "k",
        "unit": "W/m/K",
        "meaning": "Thermal conductivity, positive"
      },
      {
        "name": "H",
        "unit": "W/m/K",
        "meaning": "Side conductance per unit axial length, positive"
      },
      {
        "name": "T",
        "unit": "K",
        "meaning": "Base temperature above ambient, positive"
      }
    ],
    "quantity": "Predicted tip temperature minus ambient temperature",
    "unit": "K",
    "expected": "T*(6*k*A-H*L^2)/(6*k*A+2*H*L^2)",
    "derivation": [
      "Interpolate temperature excess from T at the base to the unknown tip excess u. The tip test function rises linearly from zero to one.",
      "The tip equation balances the axial contribution and the weighted side loss. The base temperature also contributes to the side loss assigned to this row.",
      "Solve the scalar equation. Its numerator can turn negative when the element spans too much of the cooling length."
    ],
    "stepMath": [
      "s=x/L,\\qquad \\theta=(1-s)T+su,\\qquad N_{\\rm tip}=s",
      "0=\\frac{kA}{L}(u-T)+HL\\int_0^1 s\\theta\\,ds=\\frac{kA}{L}(u-T)+\\frac{HL}{6}(T+2u)",
      "u=T\\frac{6kA-HL^2}{6kA+2HL^2}"
    ],
    "check": "Without side cooling the tip returns to the base temperature. If HL² exceeds 6kA the coarse approximation predicts a negative excess. A passive source-free fin with this hot base cannot do that. Refine the mesh and compare with a continuum solution.",
    "positive": "LAkHT",
    "hint": "Work in temperature differences from ambient. Along the side, weight the entire interpolated excess by the tip shape before integrating.",
    "errors": [
      {
        "expression": "T*(k*A)/(k*A+H*L^2/2)",
        "why": "This places half the side conductance at the tip as a separate film. That changes the free equation by discarding the consistent coupling."
      },
      {
        "expression": "T*6*k*A/(6*k*A+2*H*L^2)",
        "why": "This omits the base contribution to the integrated side loss. The tip test function overlaps the base shape across the element."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.06,
          "A": 0.0001,
          "k": 120,
          "H": 3.6,
          "T": 42
        },
        "result": 25.323529411765
      },
      {
        "values": {
          "L": 0.16,
          "A": 0.00004,
          "k": 48,
          "H": 1.4,
          "T": 55
        },
        "result": -16.076923076923
      }
    ],
    "edition": "62516de62dff"
  },
  {
    "course": "fea",
    "week": "12",
    "title": "How much does a sensor shift an axial mode?",
    "prompt": "A fixed-free axial bar is modeled with one linear displacement element. The mass per unit length varies linearly from the fixed end to the free end. A point sensor follows the interpolated axial displacement at an interior station. It adds mass and no stiffness. Use consistent kinetic energy and retain the original single free coordinate. Find the squared natural frequency with the sensor divided by that without it.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Element length, positive"
      },
      {
        "name": "a",
        "unit": "kg/m",
        "meaning": "Mass per length at the fixed end, positive"
      },
      {
        "name": "b",
        "unit": "kg/m",
        "meaning": "Mass per length at the free end, positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Sensor location from the fixed end divided by L, strictly between zero and one"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Added point mass, positive"
      }
    ],
    "quantity": "Ratio of loaded to unloaded squared natural frequencies",
    "unit": "1",
    "expected": "L*(a+3*b)/(L*(a+3*b)+12*m*p^2)",
    "derivation": [
      "Use unit free-end velocity. The velocity at position sL is s, so its square weights the local mass in the kinetic energy.",
      "The sensor has only fraction p of the end velocity. Its contribution to generalized mass contains the square of that fraction.",
      "Squared frequency is stiffness divided by generalized mass. The unchanged stiffness cancels in the ratio."
    ],
    "stepMath": [
      "M_0=L\\int_0^1[a+(b-a)s]s^2\\,ds=\\frac{L(a+3b)}{12}",
      "M_1=M_0+mp^2",
      "\\frac{\\omega_1^2}{\\omega_0^2}=\\frac{M_0}{M_1}=\\frac{L(a+3b)}{L(a+3b)+12mp^2}"
    ],
    "check": "As the sensor approaches the fixed end its influence vanishes. With uniform mass density the original generalized mass is one third of the bar mass, a check on the interpolation.",
    "positive": "Labpm",
    "hint": "Give the free end unit speed. What speed does the sensor have, and how does that speed enter the kinetic energy?",
    "errors": [
      {
        "expression": "L*(a+3*b)/(L*(a+3*b)+12*m*p)",
        "why": "The sensor’s velocity fraction enters twice because kinetic energy uses velocity squared."
      },
      {
        "expression": "L*(a+b)/(L*(a+b)+2*m*p^2)",
        "why": "This gives the entire bar the tip speed. The distributed mass nearer the fixed end moves more slowly."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.4,
          "a": 0.62,
          "b": 0.95,
          "p": 0.75,
          "m": 0.018
        },
        "result": 0.9195097714475
      },
      {
        "values": {
          "L": 0.72,
          "a": 1.6,
          "b": 0.84,
          "p": 0.3,
          "m": 0.085
        },
        "result": 0.96998234255444
      }
    ],
    "edition": "483688793c49"
  },
  {
    "course": "fea",
    "week": "13",
    "title": "Contact between two flexible supports",
    "prompt": "Two independent elastic substructures present facing nodes separated by gap g. Static condensation gives positive horizontal stiffnesses k for the left node and h for the right node, each to ground. Apply rightward forces F to the left node and P to the right node. Assume F/k − P/h > g. Right is positive for both displacements. Impose exact frictionless unilateral contact, no adhesion and small deflection. What compressive contact force acts on the right node at equilibrium?",
    "variables": [
      {
        "name": "g",
        "unit": "m",
        "meaning": "Positive initial gap"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive left condensed stiffness"
      },
      {
        "name": "h",
        "unit": "N/m",
        "meaning": "Positive right condensed stiffness"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive left-node load satisfying F/k > P/h + g"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive right-node load"
      }
    ],
    "quantity": "Compressive contact force",
    "unit": "N",
    "expected": "(h*F-k*P-k*h*g)/(k+h)",
    "derivation": [
      "Without contact the left node would catch the right node and penetrate the gap. The closed branch must satisfy x − y = g, with x and y the two rightward displacements.",
      "Let R be positive compression. The forces it applies are −R on the left and +R on the right. Thus x = (F − R)/k and y = (P + R)/h.",
      "The excess free closure F/k − P/h − g is relieved by R(1/k + 1/h). Its positive sign confirms that the contact reaction is admissible."
    ],
    "check": "As the right support becomes rigid at fixed loads, R approaches F − kg. At the initial-contact threshold the reaction approaches zero continuously.",
    "positive": "gkhFP",
    "hint": "Compare the two unconstrained motions with the original gap. If contact is active, what relative displacement is permitted?",
    "errors": [
      {
        "expression": "F-k*g",
        "why": "This treats the right node as a fixed stop. It moves under both its applied load and the contact force."
      },
      {
        "expression": "(h*F+k*P-k*h*g)/(k+h)",
        "why": "A positive force on the right node opens the gap in the free motion. Its effect on the required contact force must be subtracted."
      }
    ],
    "samples": [
      {
        "values": {
          "g": 0.0004,
          "k": 400000,
          "h": 200000,
          "F": 500,
          "P": 50
        },
        "result": 80
      },
      {
        "values": {
          "g": 0.002,
          "k": 60000,
          "h": 120000,
          "F": 720,
          "P": 180
        },
        "result": 340
      }
    ],
    "edition": "7f87f43dd799"
  },
  {
    "course": "fea",
    "week": "14",
    "title": "Match both components of a lug load",
    "prompt": "A thin lug model uses a prescribed radial pressure on the right half of a circular bore. Angle θ runs counterclockwise from +x, and the pin pushes the lug away from the hole center. The other half is unloaded. The stated pressure family contains an unknown scale and an unknown skew. Match a prescribed rightward force P and signed upward force Q. What pressure acts at θ = +π/4?",
    "givenMath": [
      "p(\\theta)=p_0\\cos^2\\theta(1+b\\sin 2\\theta),\\qquad |\\theta|\\le \\pi/2",
      "|Q|<2P/5"
    ],
    "variables": [
      {
        "name": "P",
        "unit": "N",
        "meaning": "Horizontal resultant on the lug, positive"
      },
      {
        "name": "Q",
        "unit": "N",
        "meaning": "Signed vertical resultant on the lug, positive upward"
      },
      {
        "name": "r",
        "unit": "m",
        "meaning": "Bore radius, positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Lug thickness, positive"
      }
    ],
    "quantity": "Pressure at the upper forty-five-degree station",
    "unit": "Pa",
    "expected": "3*(2*P+5*Q)/(16*r*t)",
    "derivation": [
      "Resolve each pressure force on area rt dθ. In the horizontal resultant the skew term is odd and integrates to zero.",
      "Only the skew term survives in the vertical component. With u equal to the sine of the angle, its integral becomes a polynomial.",
      "At the requested angle the squared cosine is one half and the double-angle sine is one. Substitute the fitted products."
    ],
    "stepMath": [
      "P=rtp_0\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,d\\theta=\\frac43rtp_0",
      "Q=2rtp_0b\\int_{-1}^{1}u^2(1-u^2)\\,du=\\frac{8}{15}rtp_0b",
      "p(\\pi/4)=\\frac{p_0+p_0b}{2}=\\frac{3(2P+5Q)}{16rt}"
    ],
    "check": "At Q = 0 the two forty-five-degree stations have equal pressure. The bound on Q keeps pressure compressive. Every force is radial, so the family cannot supply an independent moment about the hole center.",
    "positive": "Prt",
    "hint": "Fit the scale and the product of scale with skew as separate unknowns. Which part of each force integral cancels by reflection?",
    "errors": [
      {
        "expression": "3*P/(8*r*t)",
        "why": "This matches horizontal load but forces equal upper and lower pressures even with a vertical resultant."
      },
      {
        "expression": "3*(2*P-5*Q)/(16*r*t)",
        "why": "This evaluates the reflected station below the centerline. A positive upward resultant raises pressure at the upper station."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 12500,
          "Q": 1950,
          "r": 0.012,
          "t": 0.006
        },
        "result": 90494791.666667
      },
      {
        "values": {
          "P": 7400,
          "Q": -1650,
          "r": 0.015,
          "t": 0.008
        },
        "result": 10234375
      }
    ],
    "edition": "fa18f0b1b2eb"
  }
] satisfies Application[]
