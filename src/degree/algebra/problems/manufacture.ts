import type {Application} from '../check'

export default [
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
  }
] satisfies Application[]
