import type {Application} from '../check'

export default [
  {
    "course": "controls",
    "week": "02",
    "title": "Feedforward near a closing gap",
    "prompt": "Positive displacement x closes an actuator gap. From equilibrium, current changes by u and the actuator’s positive pull becomes P(1 + u/I)²/(1 − x/g)². A spring opposes it with force magnitude P + kx. Near zero displacement, find the signed current change per unit displacement required to maintain static balance on the positive-current branch.",
    "variables": [
      {
        "name": "P",
        "unit": "N",
        "meaning": "Positive equilibrium pull"
      },
      {
        "name": "I",
        "unit": "A",
        "meaning": "Positive equilibrium current"
      },
      {
        "name": "g",
        "unit": "m",
        "meaning": "Positive equilibrium gap"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, greater than 2P/g"
      }
    ],
    "quantity": "Local current command slope",
    "unit": "A/m",
    "expected": "I*(k/(2*P)-1/g)",
    "derivation": [
      "Stay near x = 0 with x less than g and total current I + u positive. The equilibrium force terms P cancel.",
      "The pull increases at 2P/I per ampere and 2P/g per metre of closure. For static balance these two incremental contributions must add to k times the displacement.",
      "Solve (2P/I)(du/dx) + 2P/g = k at zero displacement. The spring is stiffer than the closing-gap force gradient, so a positive current increment is required."
    ],
    "check": "At the limiting stiffness 2P/g the gap dependence alone supplies the first-order force increase. The required incremental current slope then approaches zero.",
    "positive": "PIgk",
    "hint": "At the equilibrium point, vary current with the gap fixed and then vary the gap with current fixed. How do the resulting force changes combine?",
    "errors": [
      {
        "expression": "I*k/(2*P)",
        "why": "This treats the gap as fixed. Closing the gap already increases the attractive force, so less current change is required."
      },
      {
        "expression": "I*(k/(2*P)+1/g)",
        "why": "That sign fits an opening gap. Here positive motion decreases the denominator of the force law and raises the pull even at fixed current."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 10,
          "I": 0.8,
          "g": 0.02,
          "k": 1800
        },
        "result": 32
      },
      {
        "values": {
          "P": 35,
          "I": 1.5,
          "g": 0.035,
          "k": 2600
        },
        "result": 12.857142857142865
      }
    ],
    "edition": "7aa25a3ee61e"
  },
  {
    "course": "controls",
    "week": "05",
    "title": "Follow an oscillatory boundary as a coefficient moves",
    "prompt": "A continuous servo’s full characteristic polynomial is s⁴ + as³ + bs² + cs + d, with s in reciprocal seconds. At c = h and again at c = k, tune d to keep one nonzero purely imaginary pole pair while the other two roots stay strictly stable. Find the signed change in d from the first setting to the second.",
    "variables": [
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Positive cubic coefficient"
      },
      {
        "name": "b",
        "unit": "1/s^2",
        "meaning": "Positive quadratic coefficient"
      },
      {
        "name": "h",
        "unit": "1/s^3",
        "meaning": "Initial linear coefficient, positive"
      },
      {
        "name": "k",
        "unit": "1/s^3",
        "meaning": "New linear coefficient, strictly between h and ab"
      }
    ],
    "quantity": "Change in constant coefficient",
    "unit": "1/s^4",
    "expected": "(k-h)*(a*b-k-h)/a^2",
    "derivation": [
      "At a pole s = jw with w positive, the imaginary part requires cw − aw³ = 0. Thus w² = c/a.",
      "The real part gives d = bw² − w⁴. The remaining quadratic is s² + as + b − c/a, whose coefficients are all positive because 0 < c < ab.",
      "Evaluate d at k and h and subtract. The common a² denominator stays positive, while the difference can have either sign."
    ],
    "check": "When h and k sum to ab, the two settings need the same d even though their oscillation frequencies differ. The boundary value is largest at c = ab/2.",
    "positive": "abhk",
    "hint": "Substitute a purely imaginary root twice, once at each value of c. Which part of the equation contains d and which part first sets the frequency?",
    "errors": [
      {
        "expression": "b*(k-h)/a",
        "why": "This changes the quadratic contribution but omits the fourth-power term in the real balance. The oscillation frequency changes with c."
      },
      {
        "expression": "(k-h)*(a*b-k+h)/a^2",
        "why": "This squares the change in c. The boundary calculation requires the difference of the two squares, one evaluated at each setting."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 8,
          "b": 48,
          "h": 60,
          "k": 160
        },
        "result": 256.25
      },
      {
        "values": {
          "a": 5,
          "b": 36,
          "h": 90,
          "k": 140
        },
        "result": -100
      }
    ],
    "edition": "4a3f5a65ca64"
  },
  {
    "course": "controls",
    "week": "09",
    "title": "Does clipping erase controller memory?",
    "prompt": "Two identical PI controllers see the same errors. Their initial integral states differ by d volts, first minus second. Both requests clip at the same upper limit on two successive updates of duration a then b. Each state gains the same error increment plus its own correction, duration times (applied minus requested voltage) divided by T. Find the signed request difference after both updates, first minus second, before the next clipping.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Back-calculation time constant, positive"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "First update duration, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Second update duration, positive"
      },
      {
        "name": "d",
        "unit": "V",
        "meaning": "Initial integral difference, positive"
      }
    ],
    "quantity": "Unclipped request difference",
    "unit": "V",
    "expected": "d*(1-a/T)*(1-b/T)",
    "derivation": [
      "Assume identical gains, with the integral state already in volts. The proportional requests match, so the difference of requested commands is exactly the integral difference.",
      "During clipping the applied commands match as well. The two common error increments cancel. A step of duration h therefore subtracts h/T times the current difference.",
      "Apply that rule for a, then use the updated difference for b. Only the positive time constant appears in the denominators."
    ],
    "check": "One update lasting exactly T erases the difference. A single longer step can reverse the ordering, even though both applied commands were identical while clipped.",
    "positive": "Tabd",
    "hint": "Subtract the two update laws before substituting either step duration. Which terms agree exactly because the clipped actuator outputs match?",
    "errors": [
      {
        "expression": "d*(1-(a+b)/T)",
        "why": "This applies both corrections to the original state difference. The second update reads the state left by the first."
      },
      {
        "expression": "d*(1+a/T)*(1+b/T)",
        "why": "That would reinforce excess request under saturation. Back-calculation uses applied minus requested command, reducing a positive excess at first."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 0.18,
          "a": 0.1,
          "b": 0.22,
          "d": 3
        },
        "result": -0.2962962962962964
      },
      {
        "values": {
          "T": 0.5,
          "a": 0.12,
          "b": 0.095,
          "d": 1.2
        },
        "result": 0.7387199999999999
      }
    ],
    "edition": "58450e7e59b1"
  },
  {
    "course": "controls",
    "week": "12",
    "title": "Two held accelerations for a planned stop",
    "prompt": "An ideal stage starts at position zero with signed velocity v. Its acceleration command is held constant for a seconds, then a second constant command acts for b seconds. Commands take effect immediately with no limits. What signed first acceleration places the stage at position d with zero velocity at the end, when the second command is chosen to enforce that stop?",
    "variables": [
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed initial velocity along the fixed axis"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Signed target coordinate on that axis"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Duration of first hold, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Duration of second hold, positive"
      }
    ],
    "quantity": "First acceleration command",
    "unit": "m/s^2",
    "expected": "(2*d-v*(2*a+b))/(a*(a+b))",
    "derivation": [
      "Write w for the unknown velocity at the switch. Constant acceleration makes velocity linear in each interval.",
      "Exact displacement equals the two signed trapezoidal areas. Hence 2d = a(v + w) + bw. Divide by the positive total duration to obtain w.",
      "The first acceleration is (w − v)/a. The second command can then take the switch velocity to zero because b is positive."
    ],
    "check": "If the stage simply coasts in the first interval, the target lies at va + vb/2. Substituting that coordinate makes the computed first acceleration zero.",
    "positive": "ab",
    "hint": "Think of velocity as two straight segments meeting at an unknown switch velocity. What signed area must they enclose over the two holds?",
    "errors": [
      {
        "expression": "(2*d-a*v)/(a*(a+b))",
        "why": "This divides the switch velocity by the hold duration. Acceleration depends on the change from the actual initial velocity to that switch velocity."
      },
      {
        "expression": "2*(d-v*(a+b))/(a+b)^2",
        "why": "This fits the endpoint position with just one constant acceleration. It does not generally bring the stage to rest there."
      }
    ],
    "samples": [
      {
        "values": {
          "v": 0.22,
          "d": 0.31,
          "a": 0.7,
          "b": 0.45
        },
        "result": 0.26459627329192553
      },
      {
        "values": {
          "v": -0.15,
          "d": -0.025,
          "a": 0.25,
          "b": 0.4
        },
        "result": 0.5230769230769231
      }
    ],
    "edition": "0cc2f15d7e51"
  }
] satisfies Application[]
