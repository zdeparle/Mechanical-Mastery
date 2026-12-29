import type {Application} from '../check'

export default [
  {
    "course": "controls",
    "week": "01",
    "title": "Separate a steady load from an encoder offset",
    "prompt": "A spring-centered slide carries an unknown constant force D, positive in the positive travel direction. A proportional actuator also pushes the slide, using the same command r and the same unknown encoder offset n in two tests. Its force is the gain multiplied by the entire error r − (x + n), with no saturation. An independent gauge measures the true equilibrium displacement from the unloaded spring center at two gains. Find D without calibrating the encoder offset. Neglect friction.",
    "variables": [
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, positive"
      },
      {
        "name": "a",
        "unit": "N/m",
        "meaning": "First proportional force gain, positive"
      },
      {
        "name": "b",
        "unit": "N/m",
        "meaning": "Second force gain, greater than a"
      },
      {
        "name": "A",
        "unit": "m",
        "meaning": "Signed gauge displacement at gain a"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Signed gauge displacement at gain b"
      }
    ],
    "quantity": "Signed external force",
    "unit": "N",
    "expected": "(b*(k+a)*A-a*(k+b)*B)/(b-a)",
    "derivation": [
      "Write R for the common value r − n. Each trial has the same unknown force and a different effective stiffness.",
      "Multiply the first balance by b and the second by a. The reference and the fixed sensor error cancel together on subtraction.",
      "Divide by the gain difference to recover newtons. Closely spaced gains make this subtraction sensitive to either gauge error."
    ],
    "stepMath": [
      "(k+a)A=aR+D,\\qquad (k+b)B=bR+D",
      "b(k+a)A-a(k+b)B=(b-a)D",
      null
    ],
    "check": "If the two independent gauge readings coincide, the controller force must be zero in both trials. The external force alone then supports the spring deflection.",
    "positive": "kab",
    "hint": "Move the position-dependent part of the controller force to the spring side of each equilibrium. Which combination of reference and bias is unchanged?",
    "errors": [
      {
        "expression": "k*(b*A-a*B)/(b-a)",
        "why": "This drops the feedback force caused by the displacement itself. The effective stiffness changes when the gain changes."
      },
      {
        "expression": "(a*(k+b)*B-b*(k+a)*A)/(b-a)",
        "why": "This is the force that would cancel D. A positive spring extension held with zero actuator force needs a positive external force."
      }
    ],
    "samples": [
      {
        "values": {
          "k": 1200,
          "a": 400,
          "b": 2000,
          "A": 0.003,
          "B": 0.0025
        },
        "result": 4
      },
      {
        "values": {
          "k": 500,
          "a": 700,
          "b": 1800,
          "A": -0.0004,
          "B": 0.001
        },
        "result": -2.2490909090909095
      }
    ],
    "edition": "011d8cb5cd90"
  },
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
    "week": "03",
    "title": "A load canceled at steady speed still shifts the web",
    "prompt": "A web drive runs steadily when a constant extra drag D begins. At the same instant the controller requests an equal positive compensating force. The drag acts directly on the rollers, but the compensating command and speed feedback pass through a first-order actuator. Use the small-signal equations below, with speed deviation v, actual actuator force increment F and arbitrary positive equivalent translating mass m. Both deviations start at zero. Find the final signed position shift relative to an undisturbed web.",
    "givenMath": [
      "m\\dot v+bv=F-D,\\qquad T\\dot F+F=D-Kv,\\quad t>0"
    ],
    "variables": [
      {
        "name": "D",
        "unit": "N",
        "meaning": "Extra opposing force magnitude, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Actuator time constant, positive"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Viscous drag slope, positive"
      },
      {
        "name": "K",
        "unit": "N*s/m",
        "meaning": "Proportional speed feedback gain, positive"
      }
    ],
    "quantity": "Final web position shift",
    "unit": "m",
    "expected": "-D*T/(b+K)",
    "derivation": [
      "The drag and its compensation have equal step transforms but enter at different points. Eliminate the actual actuator force.",
      "The steady load terms cancel, leaving the transient caused by the lag. All coefficients of this second-order denominator are positive, so both poles are strictly stable.",
      "Position shift has transform V(s)/s. Its final value is V evaluated at zero. The numerator has units of impulse and the denominator at zero is force per speed."
    ],
    "stepMath": [
      "(ms+b)V=F(s)-D/s,\\qquad (1+Ts)F(s)=D/s-KV",
      "[(ms+b)(1+Ts)+K]V(s)=-DT",
      null
    ],
    "check": "The web falls behind while the actuator builds force. As T approaches zero the offset vanishes. A larger roller mass can change the speed history without changing its signed area.",
    "positive": "DTbK",
    "hint": "The load reaches the drive immediately. Write the step transform on both sides of the actuator lag and solve for speed before integrating it.",
    "errors": [
      {
        "expression": "D*T/(b+K)",
        "why": "The drag arrives before the positive force, so the first speed change is negative. Keep the direct drag term negative when multiplying through the actuator denominator."
      },
      {
        "expression": "-D*T/b",
        "why": "This integrates the lag deficit without the speed controller. Falling speed also commands more force. The gain K contributes to the steady coefficient in the denominator."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 7,
          "T": 0.08,
          "b": 18,
          "K": 72
        },
        "result": -0.006222222222222223
      },
      {
        "values": {
          "D": 24,
          "T": 0.015,
          "b": 100,
          "K": 50
        },
        "result": -0.0024
      }
    ],
    "edition": "1d71dc97752e"
  },
  {
    "course": "controls",
    "week": "04",
    "title": "Account for the extra tracking error at a speed change",
    "prompt": "A cutting head follows a continuous position ramp. It has settled into uniform tracking at signed speed u when the command slope changes instantly to v. The stable closed-loop transfer below relates commanded position r to actual position y and has a right-half-plane zero. Let e = r − y. Derive the signed time integral, from the change onward, of e minus the new steady ramp error. There is no saturation.",
    "givenMath": [
      "\\frac{Y(s)}{R(s)}=\\frac{1-zs}{(1+as)(1+bs)},\\qquad I=\\int_0^\\infty [e(t)-e_\\infty]\\,dt"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "First lag time, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Second lag time, positive"
      },
      {
        "name": "z",
        "unit": "s",
        "meaning": "Time parameter of the inverse-response zero, positive"
      },
      {
        "name": "u",
        "unit": "m/s",
        "meaning": "Signed old ramp speed"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Signed new ramp speed, different from u"
      }
    ],
    "quantity": "Signed area relative to the new ramp error",
    "unit": "m*s",
    "expected": "(v-u)*(a*b-(a+b)*(a+b+z))",
    "derivation": [
      "The added ramp starts from zero. Its incremental error transform uses one minus the closed-loop transfer. The original constant error cancels against its contribution to the new asymptote.",
      "The two lags are stable. The final incremental error is the residue at zero, so subtract that constant in the transform domain.",
      "Combine the fractions. The factor s cancels, leaving only stable poles. Evaluate at zero for the signed area. Speed times a squared time has units of meter seconds."
    ],
    "stepMath": [
      "E_\\Delta(s)=\\frac{(v-u)[a+b+z+ab\\,s]}{s(1+as)(1+bs)}",
      "E_{\\rm excess}(s)=E_\\Delta(s)-\\frac{(v-u)(a+b+z)}{s}",
      "E_{\\rm excess}(s)=(v-u)\\frac{ab-(a+b+z)(a+b+ab\\,s)}{(1+as)(1+bs)}"
    ],
    "check": "In the one-lag limit with b and z approaching zero, the area is the old minus new ramp error multiplied by the remaining time constant a. A speed increase gives negative area relative to the higher final error.",
    "positive": "abz",
    "hint": "Superpose a ramp of slope v − u on the old motion. The old ramp already has its steady error. Remove the new constant error before taking a zero-frequency limit.",
    "errors": [
      {
        "expression": "(v-u)*(a*b-(a+b)^2)",
        "why": "Removing the final constant does not remove the effect of the zero on the transient. Keep the numerator 1 − zs when forming the error transfer."
      },
      {
        "expression": "v*(a*b-(a+b)*(a+b+z))",
        "why": "This starts the head from rest. The old ramp continues through the change in a superposition argument. Only the added slope excites a new transient."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.08,
          "b": 0.05,
          "z": 0.01,
          "u": 0.4,
          "v": 0.15
        },
        "result": 0.0035500000000000006
      },
      {
        "values": {
          "a": 0.06,
          "b": 0.06,
          "z": 0.03,
          "u": -0.12,
          "v": 0.2
        },
        "result": -0.004608
      }
    ],
    "edition": "b668801ec2e8"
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
    "week": "06",
    "title": "The highest oscillation frequency on a speed-loop root locus",
    "prompt": "A speed loop drives an inertial load through viscous drag c. Its negative unity feedback controller has proportional gain K and integral gain Kz, with z fixed. Increase K through all positive settings. For the two closed-loop poles, find the greatest squared imaginary part attained anywhere on this root locus. The zero lies farther left than the plant pole. Assume no other dynamics or limits.",
    "givenMath": [
      "L(s)=\\frac{K(s+z)}{s(ms+c)},\\qquad K>0,\\quad z>c/m"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Equivalent translating inertia, positive"
      },
      {
        "name": "c",
        "unit": "N*s/m",
        "meaning": "Viscous resistance coefficient, positive"
      },
      {
        "name": "z",
        "unit": "1/s",
        "meaning": "Positive magnitude of the controller zero location with mz > c"
      }
    ],
    "quantity": "Maximum squared pole oscillation frequency",
    "unit": "rad^2/s^2",
    "expected": "z*(z-c/m)",
    "derivation": [
      "Close the loop and multiply through by the open-loop denominator. Both roots remain in the open left half-plane for positive gain.",
      "For a complex pair, the root sum gives the real part and the product gives the squared magnitude. Their difference below is a concave quadratic in gain.",
      "The vertex occurs at K = 2mz − c. It is positive, and substitution gives a positive squared frequency because mz exceeds c. Real roots elsewhere have zero imaginary part."
    ],
    "stepMath": [
      "ms^2+(c+K)s+Kz=0",
      "\\omega_d^2(K)=\\frac{Kz}{m}-\\frac{(c+K)^2}{4m^2}",
      "\\frac{d\\omega_d^2}{dK}=\\frac{z}{m}-\\frac{c+K}{2m^2}"
    ],
    "check": "As the zero approaches the plant pole, the attainable imaginary parts collapse toward zero. At very high gain the two poles are real again, even though their product continues to increase.",
    "positive": "mcz",
    "hint": "Form the characteristic quadratic. For complex roots, subtract the square of the real part from the squared pole magnitude. Both vary with K.",
    "errors": [
      {
        "expression": "(2*m*z-c)*z/m",
        "why": "At the maximizing gain this gives the squared distance to the origin. The real part also contributes to that distance. Subtract its square to isolate oscillation."
      },
      {
        "expression": "z^2",
        "why": "This is the result for zero drag. Positive drag shifts the vertex and reduces the available imaginary part."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 2,
          "c": 12,
          "z": 10
        },
        "result": 40
      },
      {
        "values": {
          "m": 0.4,
          "c": 3,
          "z": 18
        },
        "result": 188.99999999999997
      }
    ],
    "edition": "090313c5b4fa"
  },
  {
    "course": "controls",
    "week": "07",
    "title": "Which gain makes a particular ripple largest?",
    "prompt": "At one disturbance frequency the measured return ratio of a negative unity feedback loop is a + ib. A positive real gain multiplier scales this entire complex number. A sinusoidal displacement disturbance with RMS value D adds directly to the physical output before the feedback pickoff. The command has no component at this frequency. Assume internal stability for every positive multiplier. Find the greatest mean square output ripple at this frequency as gain varies.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Real part of measured return ratio, negative"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Imaginary part of measured return ratio, signed and nonzero"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "RMS output disturbance before feedback acts, positive"
      }
    ],
    "quantity": "Maximum mean square output ripple",
    "unit": "m^2",
    "expected": "D^2*(a^2+b^2)/b^2",
    "derivation": [
      "Let g be the gain multiplier. A disturbance injected at the output passes through the reciprocal of one plus the return ratio.",
      "Expand the denominator and complete the square. Its minimizing gain is positive because a is negative.",
      "Divide the squared RMS input by the minimum denominator. No peak-to-RMS conversion remains. This measures a single frequency and makes no stability claim about an untested loop."
    ],
    "stepMath": [
      "\\langle y^2\\rangle=\\frac{D^2}{(1+ga)^2+g^2b^2}",
      "1+2ga+g^2(a^2+b^2)=(a^2+b^2)\\left(g+\\frac a{a^2+b^2}\\right)^2+\\frac{b^2}{a^2+b^2}",
      null
    ],
    "check": "The largest ripple approaches the input level as the negative real part approaches zero at fixed imaginary part. Near the negative real axis, a gain adjustment can pass very close to the critical point.",
    "positive": "D",
    "hint": "Gain moves this frequency point along a ray. The closest point on that ray to −1 gives the largest output response. Minimize the squared distance.",
    "errors": [
      {
        "expression": "D^2*a^2/b^2",
        "why": "That sets the real component of the return ratio exactly to −1. Reducing the gain a little also reduces the imaginary component and can bring the point closer still."
      },
      {
        "expression": "D^2*(a^2+b^2)/(2*b^2)",
        "why": "D already denotes an RMS displacement. Halving its square would convert an amplitude that was supplied as a peak."
      }
    ],
    "samples": [
      {
        "values": {
          "a": -0.8,
          "b": -0.6,
          "D": 0.0003
        },
        "result": 2.5e-7
      },
      {
        "values": {
          "a": -0.23,
          "b": 0.04,
          "D": 0.00012
        },
        "result": 4.905e-7
      }
    ],
    "edition": "19ac8095511d"
  },
  {
    "course": "controls",
    "week": "08",
    "title": "Fit a lead network when the low-frequency gain is already fixed",
    "prompt": "A position loop must keep the compensator’s DC gain K to preserve slow tracking. A frequency test specifies the complex compensator value a + ib at angular frequency w after the plant contribution has been removed. Fit a single real lead network in the convention shown. Find the time constant T of its numerator. The test frequency need not be the point of maximum phase lead.",
    "givenMath": [
      "C(s)=K\\frac{1+sT}{1+s\\tau},\\qquad 0<\\tau<T,\\qquad C(iw)=a+ib"
    ],
    "variables": [
      {
        "name": "K",
        "unit": "1",
        "meaning": "DC gain of the compensator, positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Required real component, greater than K"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Required imaginary component, positive"
      },
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Test angular frequency, positive"
      }
    ],
    "quantity": "Numerator time constant",
    "unit": "s",
    "expected": "(a*(a-K)+b^2)/(K*b*w)",
    "derivation": [
      "Let τ denote the denominator time constant. Equate the compensator and measured target at the specified frequency.",
      "Matching real parts gives a positive pole time constant because a exceeds K. The imaginary component also contains this time constant.",
      "Use τ from the first relation in the second. Divide by Kw for seconds. Subtracting τ confirms the required ordering of a lead network."
    ],
    "stepMath": [
      "K(1+iwT)=(a+ib)(1+iw\\tau)",
      "K=a-bw\\tau,\\qquad KwT=b+aw\\tau",
      "T-\\tau=\\frac{b^2+(a-K)^2}{Kbw}>0"
    ],
    "check": "If the target approaches a pure gain K along a path with a − K proportional to b, both time constants approach the same value. The pole and zero then cancel, leaving that gain.",
    "positive": "Kabw",
    "hint": "Set s to iw and multiply both sides by the complex denominator. The real equation fixes the pole time constant first.",
    "errors": [
      {
        "expression": "(a-K)/(b*w)",
        "why": "This is the denominator time constant. The numerator must also supply the positive imaginary part of the specified response."
      },
      {
        "expression": "b/(K*w)",
        "why": "This fits a differentiating numerator with no pole. Multiplication by the pole factor contributes another imaginary term proportional to a."
      }
    ],
    "samples": [
      {
        "values": {
          "K": 2,
          "a": 3,
          "b": 0.8,
          "w": 15
        },
        "result": 0.15166666666666667
      },
      {
        "values": {
          "K": 0.6,
          "a": 2.4,
          "b": 1.1,
          "w": 40
        },
        "result": 0.20946969696969697
      }
    ],
    "edition": "ff2ee333ace2"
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
    "week": "10",
    "title": "Two vessel levels and just one metering pump",
    "prompt": "A metering pump feeds two vessels of equal horizontal area S through a fixed equal-flow splitter. For small deviations about positive operating flows, their levels x and y decay through independent drains at different rates. Use the signed total flow adjustment u = −px − qy. Place the two closed-loop poles at −l and −r. Find p, the feedback coefficient on the slower vessel. Both gains may have either sign, with no saturation in this linear model.",
    "givenMath": [
      "\\dot x=-ax+\\frac{u}{2S},\\qquad \\dot y=-by+\\frac{u}{2S},\\qquad 0<a<b<l<r"
    ],
    "variables": [
      {
        "name": "S",
        "unit": "m^2",
        "meaning": "Surface area of each vessel, positive"
      },
      {
        "name": "a",
        "unit": "1/s",
        "meaning": "Free decay rate of the first level, positive"
      },
      {
        "name": "b",
        "unit": "1/s",
        "meaning": "Free decay rate of the second level, greater than a"
      },
      {
        "name": "l",
        "unit": "1/s",
        "meaning": "First desired decay rate, greater than b"
      },
      {
        "name": "r",
        "unit": "1/s",
        "meaning": "Second desired decay rate, greater than l"
      }
    ],
    "quantity": "Feedback coefficient on the first level",
    "unit": "m^2/s",
    "expected": "2*S*(l-a)*(r-a)/(b-a)",
    "derivation": [
      "Each vessel receives half the total flow increment. Substitution changes both diagonal and off-diagonal entries of the state matrix.",
      "Form the determinant of sI minus this matrix. Terms proportional to pq cancel because there is only one actuator direction.",
      "At s = −a only the term in p survives on the left. Divide by the nonzero rate separation and restore the factor 2S. The coefficient converts a level change into a volume flow rate."
    ],
    "stepMath": [
      "A_{\\rm cl}=\\begin{bmatrix}-a-p/(2S)&-q/(2S)\\\\-p/(2S)&-b-q/(2S)\\end{bmatrix}",
      "(s+a)(s+b)+\\frac{p(s+b)+q(s+a)}{2S}=(s+l)(s+r)",
      "\\frac{p(b-a)}{2S}=(l-a)(r-a)"
    ],
    "check": "As the free decay rates approach one another, the required gain grows without bound for the fixed faster targets. At equal rates the difference between levels evolves independently of the common pump.",
    "positive": "Sablr",
    "hint": "The feedback acts on both levels through one input. In the closed-loop characteristic polynomial, evaluate at the old first pole to eliminate q.",
    "errors": [
      {
        "expression": "S*(l-a)*(r-a)/(b-a)",
        "why": "This would feed the full flow increment to each vessel. The command is total flow, so only half of its change reaches the slower vessel."
      },
      {
        "expression": "2*S*(l-a)",
        "why": "This places the slower pole as if its measurement controlled only its own inlet. A single pump also changes the other level, which feeds back through q."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 0.02,
          "a": 0.1,
          "b": 0.25,
          "l": 0.4,
          "r": 0.6
        },
        "result": 0.039999999999999994
      },
      {
        "values": {
          "S": 0.015,
          "a": 0.4,
          "b": 0.48,
          "l": 0.65,
          "r": 0.84
        },
        "result": 0.04124999999999999
      }
    ],
    "edition": "e8147e1d6bbd"
  },
  {
    "course": "controls",
    "week": "11",
    "title": "A velocity estimate under encoder drift and an unreported force",
    "prompt": "The position encoder on a translating carriage drifts at a constant signed rate d. The observer uses the actual motor force u but misses a constant external force D. Its innovation is measured minus estimated position. Use the exact linear model below. After estimation transients decay, find the signed velocity error, estimate minus true velocity. Treat the drift as a sustained ramp and ignore limits.",
    "givenMath": [
      "\\dot x=v,\\quad m\\dot v=u-bv+D,\\quad R=x+dt-\\hat x",
      "\\dot{\\hat x}=\\hat v+hR,\\qquad \\dot{\\hat v}=(u-b\\hat v)/m+gR"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Carriage mass, positive"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Viscous resistance, positive"
      },
      {
        "name": "h",
        "unit": "1/s",
        "meaning": "Innovation gain in the position equation, positive"
      },
      {
        "name": "g",
        "unit": "1/s^2",
        "meaning": "Innovation gain in the velocity equation, positive"
      },
      {
        "name": "d",
        "unit": "m/s",
        "meaning": "Signed rate of encoder position drift"
      },
      {
        "name": "D",
        "unit": "N",
        "meaning": "Signed force omitted from the observer"
      }
    ],
    "quantity": "Asymptotic velocity estimate minus true velocity",
    "unit": "m/s",
    "expected": "(m*g*d-h*D)/(m*g+b*h)",
    "derivation": [
      "Let R be the position innovation and E the requested velocity error. Differentiating R and subtracting the two acceleration equations removes the applied motor force.",
      "The homogeneous error system has negative trace and positive determinant for the stated gains. Constant forcing therefore gives constant limiting R and E.",
      "Set both derivatives to zero. Substitute the first equation into the second to get R, then recover the velocity error. A positive unreported force on its own makes the estimate lag the true speed."
    ],
    "stepMath": [
      "\\dot R=d-E-hR,\\qquad m\\dot E=-bE+mgR-D",
      "\\operatorname{tr}=-h-b/m,\\qquad \\det=hb/m+g",
      "E=d-hR,\\qquad bE=mgR-D"
    ],
    "check": "With no missing force and very large velocity correction gain g, the estimate approaches the true velocity plus the encoder drift rate. A constant initial encoder offset drops out of the steady velocity error.",
    "positive": "mbhg",
    "hint": "A ramp in the sensor does not imply a growing innovation. Differentiate the innovation, then write a second equation for the estimated velocity minus the actual velocity.",
    "errors": [
      {
        "expression": "(m*g*d+h*D)/(m*g+b*h)",
        "why": "The true carriage receives D while the observer does not. With estimate minus true as the error, subtracting the true acceleration introduces −D."
      },
      {
        "expression": "(m*g*d-h*D)/(m*g)",
        "why": "The mismatch in velocities also creates a mismatch in modeled drag. Retaining that force adds bh to the restoring coefficient of the error equations."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 3,
          "b": 20,
          "h": 8,
          "g": 45,
          "d": 0.0005,
          "D": 0.06
        },
        "result": -0.0013983050847457626
      },
      {
        "values": {
          "m": 0.6,
          "b": 2,
          "h": 14,
          "g": 240,
          "d": -0.002,
          "D": -0.08
        },
        "result": 0.0048372093023255815
      }
    ],
    "edition": "f314f35fe744"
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
  },
  {
    "course": "controls",
    "week": "13",
    "title": "A shared disturbance budget at one frequency",
    "prompt": "The displacement of a stabilized optical bench is disturbed by a physical output tone D and an additive sensor tone N at the same frequency. These are complex peak amplitudes with free phases. A common vibration source limits the pair to the ellipse below. The negative unity feedback loop is stable, its return ratio here is a + ib, and the command has no tone. Find the largest possible squared peak of the true bench displacement.",
    "givenMath": [
      "\\frac{|D|^2}{U^2}+\\frac{|N|^2}{V^2}\\le 1,\\qquad L=a+ib"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Signed real component of the return ratio"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Signed imaginary component, nonzero"
      },
      {
        "name": "U",
        "unit": "m",
        "meaning": "Positive output-tone allowance if sensor noise is absent"
      },
      {
        "name": "V",
        "unit": "m",
        "meaning": "Positive sensor-tone allowance if output disturbance is absent"
      }
    ],
    "quantity": "Largest squared physical displacement peak",
    "unit": "m^2",
    "expected": "(U^2+(a^2+b^2)*V^2)/((1+a)^2+b^2)",
    "derivation": [
      "Call the physical output Y and write L = a + ib. The sensor adds N after the true output, so feedback acts against their sum.",
      "Put u = D/U and v = N/V. Their squared magnitudes sum to at most one. Apply the Cauchy–Schwarz inequality to the numerator.",
      "Align the normalized pair with the conjugate row and scale it to unit length. This attains the bound. Divide by the squared magnitude of 1 + L to obtain the squared displacement peak."
    ],
    "stepMath": [
      "Y=D-L(Y+N),\\qquad (1+L)Y=D-LN",
      "|Uu-LVv|^2\\le (U^2+|L|^2V^2)(|u|^2+|v|^2)",
      "(u,v)\\ \\propto\\ (U,-\\overline L V)"
    ],
    "check": "When the output-tone allowance tends to zero, only the sensor path remains. Its squared response is the squared complementary sensitivity times V². Simultaneously applying both full allowances would exceed the common budget.",
    "positive": "UV",
    "hint": "Divide the two phasors by their own allowances. In the resulting unit ball, the maximum projection onto a given complex row equals that row’s Euclidean length.",
    "errors": [
      {
        "expression": "(U^2+V^2)/((1+a)^2+b^2)",
        "why": "Only the physical disturbance enters directly at the output. The sensor tone acts through the loop and receives a factor of L in the numerator."
      },
      {
        "expression": "(U^2+(a^2+b^2)*V^2)/(2*((1+a)^2+b^2))",
        "why": "The phasors and requested maximum are all peak quantities. A factor of one half would convert squared peak to temporal mean square."
      }
    ],
    "samples": [
      {
        "values": {
          "a": -0.65,
          "b": -0.7,
          "U": 0.0002,
          "V": 0.0001
        },
        "result": 8.020408163265306e-8
      },
      {
        "values": {
          "a": 1.5,
          "b": 0.2,
          "U": 0.00006,
          "V": 0.00015
        },
        "result": 8.76391096979332e-9
      }
    ],
    "edition": "ce5ba0ed824c"
  },
  {
    "course": "controls",
    "week": "14",
    "title": "Measure the error between servo updates",
    "prompt": "A position servo holds each velocity command for h seconds. The sensor error alternates between +N and −N, and a constant signed velocity disturbance d acts throughout. Each command uses the preceding sample, one update late. The reference r is fixed. In the settled two-sample cycle, find the continuous-time mean square of the physical position error r − x. The velocity model is exact within each hold. There is no clipping.",
    "givenMath": [
      "n_j=N(-1)^j,\\qquad u_j=K(r-x_{j-1}-n_{j-1})",
      "\\dot x=bu_j+d\\quad(jh\\le t<(j+1)h),\\qquad 0<hbK<1"
    ],
    "variables": [
      {
        "name": "h",
        "unit": "s",
        "meaning": "Update interval, positive"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Velocity gain, positive"
      },
      {
        "name": "K",
        "unit": "1/s",
        "meaning": "Proportional command gain, positive with hbK < 1"
      },
      {
        "name": "N",
        "unit": "m",
        "meaning": "Alternating position error amplitude, positive"
      },
      {
        "name": "d",
        "unit": "m/s",
        "meaning": "Signed disturbance velocity"
      }
    ],
    "quantity": "Mean square physical error over a settled cycle",
    "unit": "m^2",
    "expected": "(d/(b*K))^2+(h*b*K*N/(2+h*b*K))^2/3",
    "derivation": [
      "Set g = hbK and e = r − x. Subtract each position change from the previous physical error. Both the error and noise in the feedback come from the previous sample.",
      "Match the constant and alternating parts of the settled solution. The delay reverses the sign of both alternating inputs.",
      "The held command makes the error linear between its two endpoints. Integrate its square over the interval using fractional time p. Reversing the endpoints gives the same integral on the second hold."
    ],
    "stepMath": [
      "e_{j+1}=e_j-g e_{j-1}+gN(-1)^{j-1}-hd",
      "e_j=E+A(-1)^j,\\qquad gE=-hd,\\quad (2+g)A=gN",
      "\\int_0^1[E+A(1-2p)]^2\\,dp=E^2+A^2/3"
    ],
    "check": "As the alternating amplitude vanishes the only error is the steady offset needed to reject d. Averaging the squares of the endpoint readings overstates the contribution of the linear excursions by a factor of three.",
    "positive": "hbKN",
    "hint": "Write the physical error at a sample as a constant plus an alternating term. After solving for both coefficients, interpolate position within a hold before squaring.",
    "errors": [
      {
        "expression": "(d/(b*K))^2+(h*b*K*N/(2+h*b*K))^2",
        "why": "This is the mean square over the sample instants. The stage moves through the middle of the error range between those instants."
      },
      {
        "expression": "(d/(b*K))^2+(h*b*K*N/(2-h*b*K))^2/3",
        "why": "A denominator of 2 − hbK comes from using the current reading immediately. The stated controller uses the sample whose alternating component has the opposite sign."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.01,
          "b": 1.2,
          "K": 40,
          "N": 0.00005,
          "d": 0.001
        },
        "result": 4.6524525956758017e-10
      },
      {
        "values": {
          "h": 0.025,
          "b": 0.8,
          "K": 31,
          "N": 0.00012,
          "d": -0.0009
        },
        "result": 1.5857830377436047e-9
      }
    ],
    "edition": "0bdee3b75ff4"
  }
] satisfies Application[]
