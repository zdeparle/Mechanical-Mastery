import type {Application} from '../check'

export default [
  {
    "course": "solids",
    "week": "04",
    "title": "Keeping a spacer in compression",
    "prompt": "A stretched bolt and a compressed spacer share two rigid end plates. With no external load, each carries a force of magnitude P. Equal and opposite outward forces are then applied to the plates. What force magnitude on each plate reduces the spacer compression to a fraction r of its original magnitude? Assume constant axial stiffness, parallel translation, continuous contact while compressed and no other load path.",
    "variables": [
      {
        "name": "P",
        "unit": "N",
        "meaning": "Initial preload magnitude, positive"
      },
      {
        "name": "b",
        "unit": "N/m",
        "meaning": "Bolt stiffness, positive"
      },
      {
        "name": "s",
        "unit": "N/m",
        "meaning": "Spacer stiffness, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Fraction of compression retained, strictly between zero and one"
      }
    ],
    "quantity": "Separating force on one plate",
    "unit": "N",
    "expected": "P*(1-r)*(b+s)/s",
    "derivation": [
      "Let x be the increase in plate separation. The bolt tension becomes P + bx. The spacer recovers some shortening, so its compression magnitude falls to P − sx.",
      "Set P − sx equal to rP. The resulting displacement x = P(1 − r)/s lies below the opening displacement P/s.",
      "On either plate the applied force and the spacer push outward together, balancing the bolt tension. Their difference in internal force magnitudes gives the applied force (b + s)x."
    ],
    "check": "As r approaches zero, the result approaches the first opening load, larger than P because the bolt has stretched further. After contact opens the spacer contributes no stiffness.",
    "positive": "Pbsr",
    "hint": "For the same increase in plate separation, which member gains tensile force and which loses compressive force?",
    "errors": [
      {
        "expression": "P*(1-r)",
        "why": "This counts only the drop in compression. Some of the external load also increases the bolt tension."
      },
      {
        "expression": "P*(1-r)*(b+s)/b",
        "why": "The specified force loss occurs in the spacer. Its stiffness converts that loss into plate separation."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 13000,
          "b": 45000000,
          "s": 250000000,
          "r": 0.6
        },
        "result": 6135.999999999999
      },
      {
        "values": {
          "P": 7100,
          "b": 50000000,
          "s": 35000000,
          "r": 0.35
        },
        "result": 11207.857142857143
      }
    ],
    "edition": "75d594527a50"
  },
  {
    "course": "solids",
    "week": "05",
    "title": "A stress jump inside a bonded shaft",
    "prompt": "A hollow circular core and a concentric outer tube are perfectly bonded along their full length. Rigid end disks engage both materials. A positive torque T twists this initially unstressed shaft within the linear range. On a transverse section far from the ends, find the circumferential shear stress just outside the bond minus that just inside. Take the direction associated with T as positive. Use circular shaft theory.",
    "variables": [
      {
        "name": "T",
        "unit": "N*m",
        "meaning": "Applied torque, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Radius of the bonded interface, positive"
      },
      {
        "name": "g",
        "unit": "Pa",
        "meaning": "Shear modulus of the core, positive"
      },
      {
        "name": "h",
        "unit": "Pa",
        "meaning": "Shear modulus of the tube, positive"
      },
      {
        "name": "J",
        "unit": "m^4",
        "meaning": "Polar second moment of the hollow core alone, strictly between zero and πa⁴/2"
      },
      {
        "name": "K",
        "unit": "m^4",
        "meaning": "Polar second moment of the tube alone, positive"
      }
    ],
    "quantity": "Signed shear stress jump",
    "unit": "Pa",
    "expected": "T*a*(h-g)/(g*J+h*K)",
    "derivation": [
      "The common twist per length w gives a continuous engineering shear strain aw at the bond radius. Each material multiplies its own shear strain by its own shear modulus.",
      "Integrating stress times lever arm over each region gives core torque gJw and tube torque hKw. Their sum must equal T.",
      "Subtract gaw from haw and insert the shared twist rate. This stress acts on a transverse cut normal to the shaft axis. The bond surface has a radial normal, so this jump does not violate traction continuity across the bond."
    ],
    "check": "Equal moduli make the jump vanish. A stiffer outer tube gives a positive jump, even if its thin section carries little of the total torque.",
    "positive": "TaghJK",
    "hint": "At the common radius, is the twist rate, the torque or the stress forced to match across the two materials?",
    "errors": [
      {
        "expression": "T*a*(h-g)/(g*(J+K))",
        "why": "This calculates twist as though the entire shaft had the core modulus. The tube adds torsional rigidity in proportion to its own modulus."
      },
      {
        "expression": "T*a*(g-h)/(g*J+h*K)",
        "why": "This subtracts the tube reading from the core reading. A stiffer outer tube should give a positive difference under the stated convention."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 23,
          "a": 0.009,
          "g": 26000000000,
          "h": 75000000000,
          "J": 9.90387084044182e-9,
          "K": 2.2266037932317665e-8
        },
        "result": 5262383.797893636
      },
      {
        "values": {
          "T": 9,
          "a": 0.006,
          "g": 62000000000,
          "h": 22000000000,
          "J": 1.0540043352793758e-9,
          "K": 2.0962276981077888e-8
        },
        "result": -4102421.025304829
      }
    ],
    "edition": "846eaf91761c"
  },
  {
    "course": "solids",
    "week": "08",
    "title": "Locating an unseen beam load",
    "prompt": "A uniform cantilever carries only one downward point force strictly between the clamp and the tip. A survey gives the downward tip displacement w and the tip slope t, positive when the beam falls toward the tip. Determine the distance from the clamp to the force without knowing its magnitude or the flexural rigidity. Assume small slopes, an ideal fixed end and Euler–Bernoulli bending.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Beam length, positive"
      },
      {
        "name": "t",
        "unit": "1",
        "meaning": "Downward tip slope in radians, positive and small"
      },
      {
        "name": "w",
        "unit": "m",
        "meaning": "Downward tip displacement, strictly between 2Lt/3 and Lt"
      }
    ],
    "quantity": "Force location from the clamp",
    "unit": "m",
    "expected": "3*(L-w/t)",
    "derivation": [
      "Write a for the load location and B for the positive flexural rigidity. With displacement positive downward the curvature is F(a − x)/B from the clamp to a, then zero from a to L.",
      "Integrate the curvature once to get t = Fa²/(2B). Each slope increment persists to the tip, so its contribution to displacement equals that increment times L − x.",
      "The triangular curvature distribution has its centroid at a/3 from the clamp. Thus w/t = L − a/3. Rearranging cancels both F and B."
    ],
    "check": "A force approaching the free end gives w/t approaching 2L/3. A measured ratio outside the stated interval contradicts a single interior point load under this model.",
    "positive": "Ltw",
    "hint": "Where does the triangular curvature distribution have its centroid? Each increment of rotation moves the tip over the remaining length of the beam.",
    "errors": [
      {
        "expression": "L-w/t",
        "why": "This locates the centroid of curvature. It lies closer to the clamp than the force does."
      },
      {
        "expression": "2*(L-w/t)",
        "why": "This uses a uniform curvature over the loaded portion. The bending moment falls linearly to zero at the force."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.85,
          "t": 0.002,
          "w": 0.00143
        },
        "result": 0.4049999999999999
      },
      {
        "values": {
          "L": 2.2,
          "t": 0.004,
          "w": 0.00644
        },
        "result": 1.77
      }
    ],
    "edition": "3f700b9640c5"
  },
  {
    "course": "solids",
    "week": "13",
    "title": "Choosing a trim load to reduce equivalent stress",
    "prompt": "A thin elastic plate has a plane stress state at one point. A reversible actuator adds a signed normal stress q along x and a simultaneous signed shear stress kq, leaving the y normal stress unchanged. Which value of q minimizes the von Mises equivalent stress there? Use tensile-positive normal components and positive shear along +y on a +x face. Assume the linear model holds throughout the required adjustment.",
    "variables": [
      {
        "name": "s",
        "unit": "Pa",
        "meaning": "Signed initial x normal stress"
      },
      {
        "name": "t",
        "unit": "Pa",
        "meaning": "Signed initial y normal stress"
      },
      {
        "name": "h",
        "unit": "Pa",
        "meaning": "Signed initial xy shear stress"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Signed ratio of added shear to added x normal stress"
      }
    ],
    "quantity": "Optimum signed normal stress increment",
    "unit": "Pa",
    "expected": "(t-2*s-6*k*h)/(2+6*k^2)",
    "derivation": [
      "The equivalent stress is nonnegative, so minimize its square. In plane stress this is (s + q)² − (s + q)t + t² + 3(h + kq)².",
      "The derivative with respect to q is 2(s + q) − t + 6k(h + kq). Set this to zero and collect the terms containing q.",
      "The coefficient 2 + 6k² stays positive for every signed ratio. The stationary point is therefore the unique minimum. Other points on the plate may respond differently."
    ],
    "check": "With k = 0 the best final x stress is t/2. Cancelling the initial x stress would miss the interaction between the two normal stresses.",
    "positive": "",
    "hint": "Which terms in the square of the equivalent stress change with the actuator setting? Include both components that the actuator changes.",
    "errors": [
      {
        "expression": "t/2-s",
        "why": "This optimizes only the normal stress term. Changing q generally changes the shear contribution too."
      },
      {
        "expression": "(t-2*s-2*k*h)/(2+2*k^2)",
        "why": "The shear stress squared carries a factor of three in the plane stress von Mises expression. Its derivative must retain that weight."
      }
    ],
    "samples": [
      {
        "values": {
          "s": 62000000,
          "t": 40000000,
          "h": -15000000,
          "k": 0.45
        },
        "result": -13530326.594090205
      },
      {
        "values": {
          "s": -14000000,
          "t": 85000000,
          "h": 17000000,
          "k": -0.65
        },
        "result": 39536934.95038588
      }
    ],
    "edition": "124d30941142"
  }
] satisfies Application[]
