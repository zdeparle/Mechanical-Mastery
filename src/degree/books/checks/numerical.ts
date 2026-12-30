import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "kreyszig",
    "section": "19.1",
    "page": 793,
    "end": 794,
    "viewer": 819,
    "focus": "Track the digits that survive a subtraction. Decide at which point in a chain of operations a loss becomes irreversible.",
    "ask": "A depth probe has internal readings 418.212 and 418.244 mm. A logger retains four significant digits per stored value, rounding to nearest. Should it store the two depths or their difference to recover the positive change within 1 µm?",
    "explain": "Both absolute depths would be stored as 418.2 mm. Subtracting internally first gives 0.03200 mm at the stated storage precision, preserving the 32 µm step. This protects digits in the record without improving the probe itself."
  },
  {
    "week": "02",
    "book": "kreyszig",
    "section": "20.1",
    "page": 847,
    "end": 848,
    "viewer": 873,
    "focus": "Follow the pivot search down a column. What happens to its candidates if the same equation is expressed in different units?",
    "ask": "Two force balances in newtons are 2x + y = 5 and 6x − y = 3. A colleague expresses just the first balance in millinewtons, leaving the unknowns in newtons. Does ordinary partial pivoting choose the same first row, and should the exact solution change?",
    "explain": "Initially the coefficient 6 beats 2. Scaling the entire first equation by 1000 puts 2000 above 6, reversing the choice. Back in newtons the sum still gives 8x = 8, so x = 1 N and y = 3 N in either system."
  },
  {
    "week": "03",
    "book": "kreyszig",
    "section": "20.8",
    "page": 885,
    "end": 886,
    "viewer": 911,
    "focus": "Read the power iteration in an eigenvector basis. Pay attention to the coefficients multiplying the growing powers.",
    "ask": "A modal diagnostic repeatedly multiplies a vector by the diagonal matrix with entries 7 and 3, then normalizes it. Starting at (0, 1), it settles immediately and reports 3 as the largest eigenvalue. What single change to the starting vector would expose the mistake in exact arithmetic?",
    "explain": "Give the first component any nonzero value, for instance start at (1, 1). The second component relative to the first then falls as (3/7)ⁿ after n products. The original start is an exact eigenvector, so even a zero residual cannot establish dominance."
  },
  {
    "week": "04",
    "book": "kreyszig",
    "section": "19.2",
    "page": 800,
    "end": 800,
    "viewer": 826,
    "focus": "Separate the slope bound from the location of the fixed point in the convergence argument.",
    "ask": "A valve controller replaces x by 0.8x + 0.34 on each update for a fractional opening x between 0 and 1. The code has no saturation. Is the slope below one enough to guarantee a physically admissible equilibrium?",
    "explain": "At the upper stop the rule returns 1.14. Its fixed point solves 0.2x = 0.34, giving x = 1.7 outside the travel. Clipping would create a different map whose equilibrium sits at the stop."
  },
  {
    "week": "05",
    "book": "kreyszig",
    "section": "19.2",
    "page": 801,
    "end": 802,
    "viewer": 827,
    "focus": "Sketch where a tangent meets the horizontal axis. Compare that point with the range in which a model is meaningful.",
    "ask": "A normalized detector output is x/(1 + x) for exposure x ≥ 0. A fit seeks output 0.4 from a starting exposure of 3. Would you accept the first full Newton update, and what interval can instead confine the root?",
    "explain": "The residual is 0.35 and the slope is 1/16, so the tangent sends x to 3 − 5.6 = −2.6. Reject the step. Outputs at 0 and 1 are 0 and 0.5, and the positive slope throughout that interval admits exactly one crossing."
  },
  {
    "week": "06",
    "book": "kreyszig",
    "section": "20.5",
    "page": 872,
    "end": 873,
    "viewer": 898,
    "focus": "Differentiate the sum of squared vertical errors once with respect to each free coefficient. Ask what each equation checks about the residuals.",
    "ask": "A free straight-line fit predicts gauge voltage at loads 0, 1 and 2 N with equal weights. Reported observed-minus-fitted residuals are −1, 0 and 1 mV in that order. Can this be the least-squares line?",
    "explain": "The residuals sum to zero, satisfying the intercept equation. Their load-weighted sum is 2 N·mV instead of zero. Increasing slope by 1 mV/N while lowering intercept by 1 mV removes all three errors."
  },
  {
    "week": "07",
    "book": "kreyszig",
    "section": "19.4",
    "page": 821,
    "end": 822,
    "viewer": 847,
    "focus": "Look at the conditions imposed where cubic pieces meet. Translate derivatives of a position command into what a stage would experience.",
    "ask": "On a straight rail, two cubic position segments agree in position and signed velocity at 1 s. Acceleration tends to +2 m/s² just before the join and −1 m/s² just after. A 0.40 kg carriage follows the command. All forces along the path except the drive are continuous. What signed jump in drive force betrays the failure to join as a twice continuously differentiable spline?",
    "explain": "Acceleration jumps by −3 m/s², requiring a drive force change of −1.2 N. The finite jump can leave speed continuous. A twice continuously differentiable position spline would require matching accelerations too."
  },
  {
    "week": "08",
    "book": "kreyszig",
    "section": "19.5",
    "page": 838,
    "end": 839,
    "viewer": 864,
    "focus": "Inspect the signs of the coefficients in a first difference. A timing or measurement error can affect two samples quite differently.",
    "ask": "A camera reports position every 20 ms. Compare a constant +0.10 mm origin error with a readout error alternating between +0.10 and −0.10 mm. Which one corrupts adjacent-sample velocities, and by how much?",
    "explain": "The constant offset vanishes when the positions are subtracted. Alternation contributes ±0.20 mm across one interval, hence ±10 mm/s. A stationary target would reveal that spurious velocity."
  },
  {
    "week": "09",
    "book": "kreyszig",
    "section": "19.5",
    "page": 828,
    "end": 829,
    "viewer": 854,
    "focus": "The trapezoid joins samples of the integrand. Check whether that integrand is the quantity whose behavior between samples is known.",
    "ask": "During 2 s an actuator’s force rises linearly from 0 to 6 N as its speed falls linearly from 3 to 0 m/s along the force. An endpoint trapezoid on power reports zero work. What work does the known motion imply?",
    "explain": "Both endpoint powers vanish, yet the actuator does positive work between them. With time in seconds, power in watts is 3t(3 − 1.5t). Integrating from 0 to 2 gives 6 J, between zero and the 9 J that constant peak power would deliver."
  },
  {
    "week": "10",
    "book": "kreyszig",
    "section": "21.1",
    "page": 905,
    "end": 905,
    "viewer": 931,
    "focus": "Track both time and state at the four stages of classical Runge–Kutta. Look for a test in which a mistake in stage time is easy to isolate.",
    "ask": "For 2 s after startup a dispenser’s flow in mL/s equals the square of elapsed time in seconds, independent of accumulated volume. A single classical fourth-order Runge–Kutta step returns zero added volume. Could ordinary step size error explain that result?",
    "explain": "The stage rates must be 0, 1, 1 and 4 mL/s. The weighted step adds 2(0 + 2 + 2 + 4)/6 = 8/3 mL, exactly the area under this parabola. Reusing the initial time at every stage would instead give zero."
  },
  {
    "week": "11",
    "book": "kreyszig",
    "section": "21.3",
    "page": 920,
    "end": 920,
    "viewer": 946,
    "focus": "Follow the coupled backward Euler update. Use an invariant of the continuous motion to test what stability alone can tell you.",
    "ask": "A 1 kg mass on a 1 N/m spring starts at 1 m displacement with zero velocity and no damping. A simulation advances both state variables together in one backward Euler step of 1 s. How much of its initial mechanical energy survives?",
    "explain": "With SI values the new displacement and velocity satisfy x = 1 + v and v = −x. Thus x = 0.5 m and v = −0.5 m/s, giving 0.25 J instead of the initial 0.50 J. The step discards half the energy even though the true motion conserves it."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "21.4",
    "page": 924,
    "end": 924,
    "viewer": 950,
    "focus": "Identify which neighboring points enter the discrete Laplace balance on a square mesh.",
    "ask": "A steady, uniform, source-free conducting sheet has a 3 by 3 square grid with prescribed boundary temperatures. The midpoints of its four edges read 20, 40, 60 and 80 °C. Only the four corner readings change, each rising 12 K. What happens to the sole interior value under the five-point rule?",
    "explain": "The center remains at (20 + 40 + 60 + 80)/4 = 50 °C. None of the corners shares a grid edge with that node. This result describes the coarse stencil, so it cannot settle the effect of changing an extended region near a real corner."
  },
  {
    "week": "13",
    "book": "kreyszig",
    "section": "21.6",
    "page": 937,
    "end": 938,
    "viewer": 963,
    "focus": "Inspect the coefficient of the old temperature in the explicit heat equation step. Try a profile where that coefficient competes with both neighbors.",
    "ask": "A long uniform rod has a repeating grid pattern of 18 and 22 °C. One explicit diffusion step uses neighbor weights 0.45 each and center weight 0.10. Does the alternating temperature error relative to 20 °C decay without changing sign?",
    "explain": "A hot site becomes 0.10 × 22 + 0.90 × 18 = 18.4 °C while its cold neighbors become 21.6 °C. The deviation multiplier is −0.8. The pattern shrinks but flips, even though every new temperature lies between the old extremes."
  },
  {
    "week": "14",
    "book": "kreyszig",
    "section": "22.1",
    "page": 952,
    "end": 952,
    "viewer": 978,
    "focus": "Separate a stationary point from a minimum. Think about how many directions a coordinate search actually checks.",
    "ask": "An alignment cost for two signed, dimensionless trim settings is (xy − 1)² + x²/2. A solver starts at the origin and finds no decrease by moving either setting alone. Can the origin still be improved by arbitrarily small changes?",
    "explain": "Changing x alone adds a penalty and changing y alone leaves cost at 1. Setting x = y = s gives 1 − 1.5s² + s⁴, below 1 whenever 0 < s² < 1.5. A joint move therefore escapes the stationary point."
  }
] satisfies ReadingCheck[]
