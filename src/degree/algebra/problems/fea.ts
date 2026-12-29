import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
