import type {Application} from '../check'

export default [
  {
    "course": "solids",
    "week": "01",
    "title": "Which bond carries the extra pull?",
    "prompt": "A flat tab transfers a rightward pull P to two bonded cover strips. The load line lies e above the midplane of the tab. The upper and lower bond planes lie at heights +h and −h. Each overlaps an area of width b and length L. In a first load model each bond transmits only shear parallel to the pull, without a couple or peel force. Nothing else loads the tab. Find the magnitude of the average shear stress in the upper bond for 0 < e < h.",
    "variables": [
      {
        "name": "P",
        "unit": "N",
        "meaning": "Total pull, strictly positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Load offset above the midplane, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Distance from midplane to each bond, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Bond width, strictly positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Bond overlap length, strictly positive"
      }
    ],
    "quantity": "Upper bond average shear stress",
    "unit": "Pa",
    "expected": "P*(h+e)/(2*h*b*L)",
    "derivation": [
      "Let the two bonds pull left on the tab with magnitudes U and D. Force balance fixes only the sum.",
      "Take moments about a point in the lower bond. The upper shear resultant has arm 2h, while the rightward applied force acts h + e above this point.",
      "Divide the force in the upper strip by the area that transmits it. This nominal average leaves the local edge distribution unresolved."
    ],
    "stepMath": [
      "U+D=P",
      "2hU=(h+e)P",
      "\\bar\\tau_u=U/(bL)"
    ],
    "check": "As e tends to zero the strips share the force equally. As e approaches h the applied line reaches the upper bond, which must then transmit nearly the full pull.",
    "positive": "PehbL",
    "hint": "Take moments about the lower bond line. What separation gives the upper bond leverage against the applied pull?",
    "errors": [
      {
        "expression": "P/(2*b*L)",
        "why": "Equal forces balance translation, but an offset pull also needs a moment. The upper strip has to take a larger share."
      },
      {
        "expression": "P*(h-e)/(2*h*b*L)",
        "why": "This is the lower strip’s share per area. The force on the side nearest the applied line grows as the offset increases."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 6400,
          "e": 0.002,
          "h": 0.006,
          "b": 0.025,
          "L": 0.03
        },
        "result": 5688888.88888889
      },
      {
        "values": {
          "P": 2300,
          "e": 0.0008,
          "h": 0.003,
          "b": 0.016,
          "L": 0.04
        },
        "result": 2276041.6666666665
      }
    ],
    "edition": "9e6539bd29a9"
  },
  {
    "course": "solids",
    "week": "02",
    "title": "How much work stays in a stretched strip?",
    "prompt": "A uniform tensile strip starts unstressed. Engineering stress grows with slope E until it reaches Y. It then grows with slope H through an additional engineering strain d. The specimen unloads along a straight line of slope E to zero stress without reverse yielding. Use 0 < H < E. Find the loading work per original volume that the strip does not return during unloading. Report the net mechanical work without assigning it all to heat.",
    "variables": [
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Initial and unloading modulus, strictly positive"
      },
      {
        "name": "Y",
        "unit": "Pa",
        "meaning": "Stress at the first change of slope, strictly positive"
      },
      {
        "name": "H",
        "unit": "Pa",
        "meaning": "Second loading slope below E, strictly positive"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Extra tensile strain after reaching Y, strictly positive"
      }
    ],
    "quantity": "Unreturned work per original volume",
    "unit": "J/m^3",
    "expected": "(1-H/E)*(Y*d+H*d^2/2)",
    "derivation": [
      "The slope changes at strain Y/E. The second segment adds Hd to the stress. Split the area under the loading trace into a triangle followed by a trapezoid.",
      "The unloading line loses all of the peak stress over a strain change of (Y + Hd)/E. The triangle for returned work ends at residual strain rather than at the origin.",
      "Subtract the returned work. The first elastic triangle cancels after expanding the square. Group the remaining terms by the extra strain d."
    ],
    "stepMath": [
      "w_{\\rm in}=\\frac{Y^2}{2E}+Yd+\\tfrac12 Hd^2",
      "w_{\\rm out}=\\frac{(Y+Hd)^2}{2E}",
      "w_{\\rm net}=Yd(1-H/E)+\\tfrac12 Hd^2(1-H/E)"
    ],
    "check": "As H approaches E the two slopes merge, the return trace retraces the loading line and the net area vanishes. In the opposite limit H approaches zero and the answer tends to Yd.",
    "positive": "EYHd",
    "hint": "Find the peak stress before drawing the unloading triangle. What strain interval does that triangle actually span?",
    "errors": [
      {
        "expression": "Y*d+H*d^2/2",
        "why": "This subtracts just the first elastic triangle. The stress rose above Y, so unloading returns more energy than that first triangle contained."
      },
      {
        "expression": "(1-H/E)*d*(Y+H*d)",
        "why": "The residual strain times peak stress gives a rectangle. During the second loading segment the stress rises from Y, so that rectangle counts too much work."
      }
    ],
    "samples": [
      {
        "values": {
          "E": 200000000000,
          "Y": 260000000,
          "H": 20000000000,
          "d": 0.006
        },
        "result": 1728000
      },
      {
        "values": {
          "E": 72000000000,
          "Y": 140000000,
          "H": 2500000000,
          "d": 0.012
        },
        "result": 1795416.6666666667
      }
    ],
    "edition": "903a626e53e7"
  },
  {
    "course": "solids",
    "week": "03",
    "title": "Compensate a spinning arm’s extension",
    "prompt": "A uniform slender arm of length L, area A, density r and modulus E rotates steadily at angular speed w about its fixed inner end. It carries a point mass M at the tip. In a first-order radial balance use the original radii. The distributed outward load at radius x is rAw²x per length and the tip load is Mw²L. With linear thermal expansion coefficient a, what uniform temperature drop holds the tip at its original radius? Neglect gravity, bending, changes in elastic properties and thermal growth of the hub.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Original arm length, strictly positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Uniform section area, strictly positive"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Arm density, strictly positive"
      },
      {
        "name": "a",
        "unit": "1/K",
        "meaning": "Expansion coefficient, strictly positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Steady angular speed, strictly positive"
      },
      {
        "name": "M",
        "unit": "kg",
        "meaning": "Tip mass, strictly positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Axial modulus, strictly positive"
      }
    ],
    "quantity": "Temperature drop, positive for cooling",
    "unit": "K",
    "expected": "w^2*(M*L/A+r*L^2/3)/(E*a)",
    "derivation": [
      "Keep the outboard part. The section carries the tip force plus the distributed load between x and the tip.",
      "Integrate the tensile strain. The tip load acts through the full length, while the arm’s own contribution falls toward the tip.",
      "A positive temperature drop D shortens the free arm by aDL. Set this magnitude equal to the calculated mechanical extension."
    ],
    "stepMath": [
      "N(x)=Mw^2L+\\int_x^L rAw^2s\\,ds=Mw^2L+\\tfrac12 rAw^2(L^2-x^2)",
      "\\Delta L_m=\\int_0^L\\frac{N(x)}{EA}\\,dx=\\frac{Mw^2L^2}{EA}+\\frac{rw^2L^3}{3E}",
      "aDL=\\Delta L_m"
    ],
    "check": "If the tip mass is removed, both distributed force and axial rigidity scale with area. The required cooling then depends on density, length and speed but no longer on area.",
    "positive": "LArawME",
    "hint": "At a cut, which part of the distributed load must the section carry? The root stress does not act over the full length.",
    "errors": [
      {
        "expression": "w^2*(M*L/A+r*L^2/2)/(E*a)",
        "why": "The factor one half appears at the root. Away from the root each cut carries less of the arm, so the average tensile strain is smaller."
      },
      {
        "expression": "w^2*M*L/(A*E*a)",
        "why": "This would cancel only the extension from the tip mass. The arm also stretches under its own distributed inertial load."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.38,
          "A": 0.00018,
          "r": 2700,
          "a": 0.000023,
          "w": 95,
          "M": 0.18,
          "E": 70000000000
        },
        "result": 2.8586267080745342
      },
      {
        "values": {
          "L": 0.16,
          "A": 0.00006,
          "r": 7800,
          "a": 0.000012,
          "w": 220,
          "M": 0.06,
          "E": 200000000000
        },
        "result": 4.568959999999999
      }
    ],
    "edition": "59c4e1c8d49f"
  },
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
    "week": "06",
    "title": "Why the two strips bend after bonding",
    "prompt": "Two equally wide elastic layers, each of thickness h, are bonded perfectly in an unstressed state. The upper layer has modulus E and the lower has modulus D. At a higher temperature a uniform free expansion strain f develops in the upper layer. The lower layer has no free strain. A long, narrow strip can extend and bend without external load. Away from its ends let sections remain plane and neglect transverse stress. With y measured upward from the interface, derive the signed gradient of total longitudinal strain through the thickness.",
    "variables": [
      {
        "name": "h",
        "unit": "m",
        "meaning": "Thickness of one layer, strictly positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Upper layer modulus, strictly positive"
      },
      {
        "name": "D",
        "unit": "Pa",
        "meaning": "Lower layer modulus, strictly positive"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Free expansion strain of the upper layer, strictly positive and small"
      }
    ],
    "quantity": "Longitudinal strain gradient with increasing y",
    "unit": "1/m",
    "expected": "12*E*D*f/(h*(E^2+14*E*D+D^2))",
    "derivation": [
      "Write total strain as e + gy. The bond requires the same interface strain on both sides. The free expansion changes only the upper stress law.",
      "Integrate stress through both layers per unit width. Divide the zero axial force equation by h.",
      "Integrate y times each stress about the interface. Divide the zero moment equation by the square of h. The first moments have opposite signs.",
      "Eliminate e between the two balances. The coefficient left on hg is positive for both moduli positive."
    ],
    "stepMath": [
      "\\sigma_{\\rm upper}=E(e+gy-f),\\qquad \\sigma_{\\rm lower}=D(e+gy)",
      "(E+D)e+\\tfrac12(E-D)hg=Ef",
      "\\tfrac12(E-D)e+\\tfrac13(E+D)hg=\\tfrac12 Ef",
      "\\left[\\frac{(E+D)^2}{3}-\\frac{(E-D)^2}{4}\\right]hg=EDf"
    ],
    "check": "With equal moduli the gradient becomes 3f/(4h). The total strain at the top then exceeds the strain at the bottom by 1.5f. Each layer may still carry stress even though the section resultants vanish.",
    "positive": "hEDf",
    "hint": "Introduce both an unknown interface strain and an unknown gradient. Which two section resultants must vanish for a free strip?",
    "errors": [
      {
        "expression": "f/h",
        "why": "This enforces the free strains at both layer centroids. The layers must transmit internal moments as well as equal and opposite axial forces."
      },
      {
        "expression": "3*E*f/(2*h*(E+D))",
        "why": "The moment equation alone gives this result if the interface cannot stretch. No external restraint here fixes its strain. Use axial force balance too."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.0012,
          "E": 70000000000,
          "D": 210000000000,
          "f": 0.0006
        },
        "result": 0.3461538461538463
      },
      {
        "values": {
          "h": 0.002,
          "E": 115000000000,
          "D": 40000000000,
          "f": 0.0012
        },
        "result": 0.41804985799936883
      }
    ],
    "edition": "f7c4410f684d"
  },
  {
    "course": "solids",
    "week": "07",
    "title": "A loaded fastener at a zero of shear",
    "prompt": "A built-up beam of one material has a single row of connectors joining its top flange to its web. A fastener is at x = 0 where the vertical shear vanishes. Its nearest neighbors are at −a and +b. Assign to it the interface flow between the two halfway points. In that interval a uniform downward load w gives dV/dx = −w. Use signed flow q = VQ/I, with Q the positive first moment of the top flange. Derive the signed force assigned to this connector under the full-composite beam model.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Spacing to the left neighbor, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Spacing to the right neighbor, strictly positive"
      },
      {
        "name": "w",
        "unit": "N/m",
        "meaning": "Uniform downward load intensity, strictly positive"
      },
      {
        "name": "Q",
        "unit": "m^3",
        "meaning": "First moment of the top flange, strictly positive"
      },
      {
        "name": "I",
        "unit": "m^4",
        "meaning": "Second area moment of the whole beam, strictly positive"
      }
    ],
    "quantity": "Assigned force in the positive flow direction",
    "unit": "N",
    "expected": "w*Q*(a^2-b^2)/(8*I)",
    "derivation": [
      "Integrate the shear gradient using the zero value at x = 0. The flange flow changes sign at the fastener.",
      "The left boundary is a/2 from the fastener. The triangular area between that boundary and the zero of flow is positive.",
      "The right triangle contributes with the opposite sign. Add the two signed areas to estimate the net fastener force."
    ],
    "stepMath": [
      "V(x)=-wx,\\qquad q(x)=-\\frac{wQ}{I}x",
      "F_L=\\int_{-a/2}^0 q(x)\\,dx=\\frac{wQa^2}{8I}",
      "F_R=-\\frac{wQb^2}{8I},\\qquad F=F_L+F_R"
    ],
    "check": "Equal pitches give exact cancellation in this assignment model. Swapping left and right pitches reverses the net force. Neither statement makes the interface flow zero over the entire interval.",
    "positive": "abwQI",
    "hint": "Sketch the signed flow on each side of the fastener. Does the zero at its station bisect the assigned interval?",
    "errors": [
      {
        "expression": "w*Q*(a^2+b^2)/(8*I)",
        "why": "This adds the two flow magnitudes. The right side acts in the opposite direction and reduces the signed resultant."
      },
      {
        "expression": "w*Q*(a^2-b^2)/(2*I)",
        "why": "Those limits run all the way to the next fasteners. Halving each extent also halves the end flow, reducing each triangular contribution by a factor of four."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.08,
          "b": 0.12,
          "w": 6000,
          "Q": 0.00018,
          "I": 0.000024
        },
        "result": -45
      },
      {
        "values": {
          "a": 0.15,
          "b": 0.05,
          "w": 3500,
          "Q": 0.00012,
          "I": 0.000018
        },
        "result": 58.333333333333144
      }
    ],
    "edition": "aa3b3b97476f"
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
    "week": "09",
    "title": "The guide reaction on a bent test arm",
    "prompt": "A rigid elbow joins two slender elastic members of the same material, area A and second area moment I. From a fixed clamp the first member runs a to the right. The second runs b upward to a pin in a smooth vertical guide. The guide holds the tip at its original horizontal coordinate without resisting vertical movement or rotation. A load P acts down at the pin. Include axial and bending energy in small linear deflection theory. Ignore shear deformation and weight. Find the signed horizontal force of the guide on the arm.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Horizontal length, strictly positive"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Vertical length, strictly positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Common member area, strictly positive"
      },
      {
        "name": "I",
        "unit": "m^4",
        "meaning": "Common area moment for in-plane bending, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "Downward tip load, strictly positive"
      }
    ],
    "quantity": "Guide reaction, rightward positive",
    "unit": "N",
    "expected": "-P*a^2*b/(2*(a*I/A+a*b^2+b^3/3))",
    "derivation": [
      "Use rightward R at the released tip. For x measured from the clamp and y from the elbow, the bending moments below use a common counterclockwise load convention.",
      "The horizontal member also carries axial R. The vertical member carries axial compression P, whose energy is independent of R. Integrate the two bending energies and retain only terms that depend on R.",
      "The guide enforces zero horizontal tip movement. Differentiate the energy with respect to R and multiply by EI. The common modulus disappears.",
      "The coefficient of R is positive. The negative reaction stops the tip from drifting right as the elbow rotates clockwise under the downward load."
    ],
    "stepMath": [
      "M_1=-P(a-x)-Rb,\\qquad M_2=-R(b-y)",
      "U_R=\\frac{R^2a}{2EA}+\\frac{PRa^2 b+R^2ab^2+R^2b^3/3}{2EI}",
      "0=\\frac{Pa^2b}{2}+R\\left(\\frac{aI}{A}+ab^2+\\frac{b^3}{3}\\right)",
      null
    ],
    "check": "As b tends to zero the load acts at the end of a straight cantilever. To first order there is then no horizontal drift from transverse bending, and the reaction tends to zero.",
    "positive": "abAIP",
    "hint": "Release the guide and apply a trial horizontal force there. Which normal-force and bending diagrams change when that trial force changes?",
    "errors": [
      {
        "expression": "-P*a^2*b/(2*(a*b^2+b^3/3))",
        "why": "This counts bending alone. The horizontal guide force also shortens the horizontal member. Its axial flexibility reduces the required reaction."
      },
      {
        "expression": "-P*a^2*b/(2*(a*I/A+a*b^2))",
        "why": "The vertical leg bends under the guide reaction. Its base moment is R times b in magnitude and falls linearly to zero at the tip."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.48,
          "b": 0.3,
          "A": 0.0004,
          "I": 2.1e-8,
          "P": 420
        },
        "result": -277.9347901013392
      },
      {
        "values": {
          "a": 0.3,
          "b": 0.12,
          "A": 0.000225,
          "I": 4.2e-9,
          "P": 130
        },
        "result": -143.21854088461646
      }
    ],
    "edition": "e5d764ce6805"
  },
  {
    "course": "solids",
    "week": "10",
    "title": "Make a specified bond plane principal",
    "prompt": "A small patch of a plate has signed in-plane normal stresses X and Y and tensor shear T, with tension positive and positive shear acting toward +y on the +x face. A fixture can superpose a uniform signed normal stress S along x without changing the other two components. An interface has normal parallel to (1, r) with r positive. Derive S so that the interface carries no tangential traction. Use plane stress and neglect local edge effects.",
    "variables": [
      {
        "name": "X",
        "unit": "Pa",
        "meaning": "Initial signed normal stress along x"
      },
      {
        "name": "Y",
        "unit": "Pa",
        "meaning": "Initial signed normal stress along y"
      },
      {
        "name": "T",
        "unit": "Pa",
        "meaning": "Initial signed shear stress"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Ratio of y to x in the interface normal, strictly positive"
      }
    ],
    "quantity": "Added x stress, tension positive",
    "unit": "Pa",
    "expected": "Y-X+T*(1-r^2)/r",
    "derivation": [
      "Use a direction vector for the normal without normalizing it. The traction scales by the same positive length factor, which will cancel in the zero-shear equation.",
      "A tangent is proportional to (−r, 1). Its dot product with the scaled traction must vanish.",
      "Collect the terms in S. The assumption r > 0 ensures the added stress has a nonzero projection in this balance."
    ],
    "stepMath": [
      "\\begin{bmatrix}X+S&T\\\\T&Y\\end{bmatrix}\\begin{bmatrix}1\\\\r\\end{bmatrix}=\\begin{bmatrix}X+S+rT\\\\T+rY\\end{bmatrix}",
      "-r(X+S+rT)+T+rY=0",
      "rS=r(Y-X)+T(1-r^2)"
    ],
    "check": "For r = 1 the plane normal is at 45°. Equal final normal stresses put the principal directions along the diagonals for any nonzero shear. The required correction then reduces to Y − X.",
    "positive": "r",
    "hint": "For the shear to vanish, the traction vector must lie along the normal. Compare its components using the known normal slope.",
    "errors": [
      {
        "expression": "Y-X",
        "why": "Equal final normal stresses suffice for a diagonal direction, but a general interface also receives a tangential contribution from the original shear."
      },
      {
        "expression": "Y-X+T*(1+r^2)/r",
        "why": "The shear appears in both traction components. Projection onto the tangent subtracts the contribution from the first component."
      }
    ],
    "samples": [
      {
        "values": {
          "X": 65000000,
          "Y": 10000000,
          "T": 12000000,
          "r": 0.5
        },
        "result": -37000000.00000001
      },
      {
        "values": {
          "X": -24000000,
          "Y": 15000000,
          "T": -18000000,
          "r": 1.5
        },
        "result": 53999999.99999999
      }
    ],
    "edition": "933fd2f3ed7b"
  },
  {
    "course": "solids",
    "week": "11",
    "title": "Correct a rosette with transverse sensitivity",
    "prompt": "Three grids sample the same uniform small strain field. Their axes are x, y and the direction (2, 1) in that order. Each reports the true normal strain along its own axis plus k times the strain perpendicular to it in the plane, plus the same unknown additive offset. Here 0 < k < 1. From the three signed readings A, B and C, recover the engineering shear strain in the x,y axes. Positive shear extends the +45° diagonal under pure shear.",
    "variables": [
      {
        "name": "A",
        "unit": "1",
        "meaning": "Reading along x as a strain fraction"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Reading along y as a strain fraction"
      },
      {
        "name": "C",
        "unit": "1",
        "meaning": "Reading along the direction (2, 1) as a strain fraction"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Common transverse sensitivity, strictly positive and below one"
      }
    ],
    "quantity": "Engineering shear strain",
    "unit": "1",
    "expected": "(5*C-4*A-B)/(2*(1-k))",
    "derivation": [
      "Project the strain tensor onto the unit directions parallel and perpendicular to the tilted grid. With γ the engineering shear, each tensor off-diagonal is γ/2.",
      "Write the common offset as z. The two axial channels supply the same diagonal contributions needed in the tilted reading.",
      "Subtract a weighted sum of A and B whose coefficients add to one. Both the normal strains and the common offset disappear. The transverse pickup opposes the desired shear signal."
    ],
    "stepMath": [
      "e_\\parallel=\\frac{4e_x+e_y+2\\gamma}{5},\\qquad e_\\perp=\\frac{e_x+4e_y-2\\gamma}{5}",
      "A=e_x+ke_y+z,\\qquad B=e_y+ke_x+z,\\qquad C=e_\\parallel+ke_\\perp+z",
      "C-\\frac45A-\\frac15B=\\frac25(1-k)\\gamma"
    ],
    "check": "At k = 1 every grid would report the trace of the strain tensor plus the offset. The vanishing denominator as k approaches one warns that the measurement loses its directional information.",
    "positive": "k",
    "hint": "Find the squared direction cosines of the tilted grid. How does its shear response change when you rotate that grid through 90°?",
    "errors": [
      {
        "expression": "(5*C-4*A-B)/2",
        "why": "This treats the grid as blind to the perpendicular direction. Its transverse response subtracts some of the shear signal."
      },
      {
        "expression": "(5*C-4*A-B)/(4*(1-k))",
        "why": "This is the off-diagonal tensor component. The engineering change of angle is twice that component."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.00044,
          "B": -0.00008,
          "C": 0.00051,
          "k": 0.025
        },
        "result": 0.00044615384615384634
      },
      {
        "values": {
          "A": -0.00013,
          "B": 0.0002,
          "C": -0.00032,
          "k": 0.08
        },
        "result": -0.0006956521739130436
      }
    ],
    "edition": "b9f59f157916"
  },
  {
    "course": "solids",
    "week": "12",
    "title": "How much thrust remains in a tied barrel?",
    "prompt": "A thin cylindrical wall of mean radius r and thickness t joins two rigid end caps under gauge pressure p. Symmetric elastic ties of modulus D run the full barrel length between the caps. Their combined area is a fraction f of the axial wall area. The ties and barrel start unloaded and experience the same axial strain. They do not constrain hoop expansion. Use membrane areas based on mean radius, plane stress in the isotropic wall and small elastic strain. Neglect temperature changes and end bending. Find the axial wall stress.",
    "variables": [
      {
        "name": "r",
        "unit": "m",
        "meaning": "Mean radius, strictly positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Thin wall thickness, strictly positive"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Internal pressure above the surroundings, strictly positive"
      },
      {
        "name": "D",
        "unit": "Pa",
        "meaning": "Tie modulus, strictly positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Wall modulus, strictly positive"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Wall Poisson ratio, strictly positive and below one half"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Ratio of tie area to wall area, strictly positive and below one"
      }
    ],
    "quantity": "Axial membrane stress in the wall",
    "unit": "Pa",
    "expected": "p*r*(E+2*v*D*f)/(2*t*(E+D*f))",
    "derivation": [
      "The hoop stress H follows from a longitudinal cut. The pressure thrust on one cap divided by the wall area is H/2. Let S be the axial wall stress and e the common axial strain. The ties contribute fDe per unit wall area.",
      "Plane stress makes the wall contract axially under hoop tension. Include that term before assigning an axial force to the ties.",
      "Eliminate e from end balance. Both stiffness contributions are positive. The resulting axial strain is tensile for the stated range of Poisson ratio, consistent with ties carrying tension."
    ],
    "stepMath": [
      "H=\\frac{pr}{t},\\qquad S+fDe=\\frac{H}{2}",
      "e=\\frac{S-vH}{E}",
      "(E+fD)S=H(E/2+vfD)"
    ],
    "check": "As f tends to zero the wall alone carries the thrust and S tends to H/2. Very stiff ties drive e toward zero, so S tends to vH. A wall whose ends cannot separate still develops axial stress through Poisson coupling.",
    "positive": "rtpDEvf",
    "hint": "Write end-cap equilibrium in terms of the common axial strain. Hoop tension also changes the free axial strain of the wall.",
    "errors": [
      {
        "expression": "p*r*E/(2*t*(E+f*D))",
        "why": "Sharing the cap load by stiffness alone omits the axial contraction caused by hoop tension. The wall and ties have different transverse loading."
      },
      {
        "expression": "p*r*(E-2*v*f*D)/(2*t*(E+f*D))",
        "why": "Hoop tension contracts the wall axially. Preventing that contraction requires a tensile contribution to axial wall stress."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 0.12,
          "t": 0.003,
          "p": 1200000,
          "D": 95000000000,
          "E": 190000000000,
          "v": 0.3,
          "f": 0.2
        },
        "result": 23127272.727272727
      },
      {
        "values": {
          "r": 0.25,
          "t": 0.004,
          "p": 600000,
          "D": 210000000000,
          "E": 70000000000,
          "v": 0.33,
          "f": 0.16
        },
        "result": 16682432.432432432
      }
    ],
    "edition": "e4b87ce4053d"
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
  },
  {
    "course": "solids",
    "week": "14",
    "title": "At what temperature does a bowed column touch the guard?",
    "prompt": "A slender pin-ended column expands against an axial spring of stiffness k. Both ends stay on the same pin line and the spring starts unloaded. The stress-free bow is a first-mode sine of peak e. A guard sits on the bowed side at distance g from the pin line at midspan, with e < g. For a uniform temperature rise, use linear thermal expansion and first-mode elastic amplification up to first contact. Neglect axial shortening from changes in lateral slope and assume small deflections and constant properties. Find the temperature rise at first touch, given the first Euler load P.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Initial pin spacing, strictly positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Constant section area, strictly positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Elastic modulus, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Axial support stiffness, strictly positive"
      },
      {
        "name": "a",
        "unit": "1/K",
        "meaning": "Thermal expansion coefficient, strictly positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Peak initial bow, strictly positive"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Distance to the guard from the pin line, strictly positive"
      },
      {
        "name": "P",
        "unit": "N",
        "meaning": "First Euler load in the bending plane, strictly positive"
      }
    ],
    "quantity": "Temperature rise to first contact",
    "unit": "K",
    "expected": "P*(1-e/g)*(1/k+L/(E*A))/(a*L)",
    "derivation": [
      "Let N be the compressive force. The total offset includes the initial bow. At the first contact station use the first-mode amplification before any guard force develops.",
      "The column shortens elastically by NL/(EA) relative to its free heated length. The end moves outward by N/k as the axial support deflects.",
      "Insert the contact force and divide by aL. Since the initial bow lies strictly inside the clearance, the required force lies between zero and the Euler load. The precontact branch suffices."
    ],
    "stepMath": [
      "g=\\frac{e}{1-N/P}\\qquad\\Rightarrow\\qquad N=P(1-e/g)",
      "aL\\,\\Delta T=\\frac{NL}{EA}+\\frac Nk",
      null
    ],
    "check": "As the initial bow approaches the guard, the required temperature rise tends to zero. A stiffer axial support reduces the temperature rise because less free expansion can go into spring motion.",
    "positive": "LAEkaegP",
    "hint": "Determine the compressive force that amplifies the initial bow to the guard position. How is the free thermal growth divided between the support and the column?",
    "errors": [
      {
        "expression": "P*(1-e/g)/(a*E*A)",
        "why": "This is the rigid axial support limit. The actual spring moves and absorbs some thermal growth before the contact force is reached."
      },
      {
        "expression": "P*g*(1/k+L/(E*A))/(a*L*(e+g))",
        "why": "This uses g as additional travel from the unloaded bow. The guard position is measured from the pin line, so the available additional travel is only g − e."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 1.4,
          "A": 0.0006,
          "E": 200000000000,
          "k": 35000000,
          "a": 0.000012,
          "e": 0.0008,
          "g": 0.003,
          "P": 22000
        },
        "result": 38.64134542705972
      },
      {
        "values": {
          "L": 0.9,
          "A": 0.00032,
          "E": 70000000000,
          "k": 12000000,
          "a": 0.000023,
          "e": 0.0004,
          "g": 0.0026,
          "P": 12000
        },
        "result": 60.58554971598457
      }
    ],
    "edition": "ddde3d476389"
  }
] satisfies Application[]
