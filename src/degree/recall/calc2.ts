import figures03 from '../figures/returns/calc2/03'
import figures06 from '../figures/returns/calc2/06'
import figures07 from '../figures/returns/calc2/07'
import figures09 from '../figures/returns/calc2/09'
import {withWords} from '../unitWords'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Integrate a product over a finite stroke, accounting for the contribution at each end.",
    checks:[
      numerical("A shaft turns from 0 to π/2 radians. Its drive applies the following signed torque, with θ measured in radians. How much work does the drive supply?",
        "Work", "J", 2*Math.PI-4, .005,
        "Choose the factor that becomes constant on differentiation.", [
          text("Take the angle as the factor to differentiate. Integrate the cosine first.", String.raw`W=4\left[\theta\sin\theta+\cos\theta\right]_0^{\pi/2}\,\mathrm J`),
          text("At the lower stop the angle vanishes but the cosine equals one. The result is 2π − 4 ≈ 2.28 J."),
        ], "The torque is positive inside the stroke. Dropping its cosine would give a larger 4.93 J.",
        [[2*Math.PI, "The upper endpoint gives 2π J. The cosine term at the starting angle still needs to be subtracted."]], String.raw`\tau(\theta)=(4\,\mathrm{N\,m})\,\theta\cos\theta`),
      decide("A cable moves from x = L to 3L under a pull P ln(x/L), with P and L positive. A technician reports the following work. How does the report compare with the actual work?", [
          ["Low by 2PL","Differentiating the bracket adds a positive force throughout the stroke."],
          ["High by 2PL","The extra force P acts over a displacement of 2L in the reported work."],
          ["Exact for these endpoints","The logarithm vanishes at L but the product still needs a correction."],
        ], 1, "What force would the reported expression imply at a general cable position?", [
          text("Differentiate the proposed primitive.", String.raw`\frac{d}{dx}[Px\ln(x/L)]=P\ln(x/L)+P`),
          text("Subtract the constant extra force over the whole stroke. The actual work is PL(3 ln 3 − 2)."),
        ], "Even pulling at the maximum force throughout gives only 2PL ln 3, below the report.", String.raw`W_{\rm report}=[Px\ln(x/L)]_L^{3L}`),
    ]
  },
  {
    week:"02", anchor:4, objective:"Separate steady and oscillating contributions to the cycle average of a product.",
    checks:[
      decide("A multiplier records a mean output of −1/4 over a full turn. Its first input is cos θ and the shaft speed is constant. Which second input fits the reading?", [
          ["cos(θ + π/3)","The constant part has the right magnitude. Check its sign at a phase difference of 60°."],
          ["cos(2θ + 2π/3)","The sum and difference frequencies both complete whole cycles, so this product averages to zero."],
          ["cos(θ + 2π/3)","The mean is half the cosine of 120°, which is negative."],
        ], 2, "Look for a difference frequency of zero and check its phase.", [
          text("For two cosines the product contains a sum and a difference.", String.raw`2\cos a\cos b=\cos(a-b)+\cos(a+b)`),
          text("With matching frequencies, the difference term is constant. To obtain −1/4 its cosine must be −1/2. A phase offset of 2π/3 works. With unequal frequencies both terms average to zero here."),
        ], "At phases 0, π/2, π and 3π/2 the four products are −1/2, 0, −1/2 and 0. Their average is −1/4."),
      numerical("A 2 Ω heater carries current 2 + 3 sin θ amperes. Phase θ advances uniformly. What is the mean power over a turn if instantaneous power is resistance times current squared?",
        "Mean power", "W", 17, .01,
        "Expand the square before averaging.", [
          text("The cross term integrates to zero. The doubled-angle cosine in the square also averages to zero.", String.raw`\sin^2\theta=\tfrac12(1-\cos 2\theta)`),
          text("The mean squared current is 4 + 9/2 = 8.5 A². Multiplying by 2 Ω gives 17 W."),
        ], "The steady part alone dissipates 8 W. Reversing current still produces heat.",
        [[8, "Squaring the mean current misses the contribution from current fluctuations."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:3, objective:"Choose a one-to-one trigonometric substitution and recover the correct square-root sign.",
    checks:[
      withWords(numerical("A follower traces the upper half of a circle of radius 4 cm from x = −2 cm to x = 2 cm. Its travel in centimeters is given below with x in centimeters. How far does it move?",
        "Travel", "cm", 4*Math.PI/3, .005,
        "Choose angles for which the cosine stays positive.", [
          text("With x = 4 sin θ the limits become −π/6 and π/6. Here the root is 4 cos θ and dx = 4 cos θ dθ."),
          text("The quotient leaves a constant 4. The total angle π/3 gives 4π/3 ≈ 4.19 cm."),
        ], "The arc must be longer than the 4 cm straight chord.",
        [[4, "The horizontal span is 4 cm. Following the curve also requires vertical travel."]], String.raw`s=\int_{-2}^{2}\frac{4}{\sqrt{16-x^2}}\,dx`)),
      decide("On a circular cam let x = 5 sin θ, with θ increasing from 2π/3 to 5π/6. The machinist needs the nonnegative offset √(25 − x²). Which expression stays correct along this segment?", [
          ["−5 cos θ","The cosine is negative throughout this quadrant."],
          ["5 cos θ","This branch gives a negative offset on the given interval."],
          ["5 sin θ","The sine gives the position x, which is decreasing along this segment."],
        ], 0, "First evaluate the offset at 2π/3.", [
          text("Substitution gives the root of a square.", String.raw`\sqrt{25\cos^2\theta}=5\lvert\cos\theta\rvert`),
          text("Both angles are in quadrant II. Negate the cosine to keep the offset nonnegative."),
        ], "At 2π/3 the offset is 2.5 and it rises as x approaches zero."),
    ]
  },
  {
    week:"04", anchor:3, objective:"Decompose a rational rate into simple fractions and keep the logarithms on a valid interval.",
    checks:[
      decide("A dimensionless delay rate is 6/[(u + 1)(u + 4)] for u ≥ 0. Which proposed cumulative delay has that rate and starts at zero?", [
          ["2 ln[(u + 1)(u + 4)/4]","Differentiation adds the two reciprocal terms. Their difference is required."],
          ["2 ln[4(u + 1)/(u + 4)]","The quotient produces the difference of reciprocals and its argument starts at one."],
          ["2 ln[(u + 1)/(u + 4)]","The derivative works, but at zero the delay would be −2 ln 4."],
        ], 1, "Check both the derivative and the initial reading.", [
          text("The two simple fractions have opposite coefficients.", String.raw`\frac{6}{(u+1)(u+4)}=\frac2{u+1}-\frac2{u+4}`),
          text("Integrating gives twice the log of a quotient. Adding 2 ln 4 sets the initial value to zero."),
        ], "The resulting delay increases toward a finite 2 ln 4 as the rate falls like 1/u²."),
      numerical("A normalized actuator coordinate u falls from 3 to 1. Its speed toward zero in units per second is u(u + 2). Find elapsed time in seconds.",
        "Elapsed time", "s", .5*Math.log(9/5), .0005,
        "Use the positive speed with increasing integration bounds.", [
          text("Reverse the bounds to account for decreasing u.", String.raw`t=\int_1^3\frac{du}{u(u+2)}=\tfrac12\left[\ln\frac u{u+2}\right]_1^3`),
          text("The ratio of endpoint fractions is (3/5)/(1/3) = 9/5. Half its logarithm gives 0.294 s."),
        ], "Speed ranges from 3 to 15 units/s. The time lies between 2/15 and 2/3 seconds.",
        [[-.5*Math.log(9/5), "Using positive speed with descending bounds gives negative time. The signed rate is −u(u + 2)."]]),
    ]
  },
  {
    week:"05", anchor:1, objective:"Use large-time decay to decide whether a finite energy tail exists and quantify it.",
    checks:[
      numerical("A pump drive coasts down. For t ≥ 2 s it draws 45(2/t)³ W, with t entered in seconds. If this law continues indefinitely, how much energy is drawn after t = 6 s?",
        "Remaining energy", "J", 5, .005,
        "Keep the time scale cubed when writing the power law.", [
          text("Truncate at a finite T and integrate, using seconds.", String.raw`E_T=360\int_6^T t^{-3}\,dt=180(6^{-2}-T^{-2})`),
          text("The second term vanishes as T grows. The remaining draw is 180/36 = 5 J."),
        ], "For this cubic decay, doubling the cutoff leaves one quarter of the energy.",
        [[45, "Starting at 2 s gives the whole modeled tail. The question starts four seconds later."]]),
      decide("Two ideal leak models predict positive flow for t ≥ 1, with t in seconds. Which predicts a finite total volume if followed forever?", [
          ["Both flows","Falling to zero does not guarantee a finite area under a rate curve."],
          ["Only A","At large t, A falls more slowly than B."],
          ["Only B","The second tail is bounded above by an integrable power, while A accumulates logarithmically."],
        ], 2, "Compare each rate with a single power of time beyond t = 1.", [
          text("Rate A is at least 3/(2t) and that comparison has an infinite integral."),
          text("Rate B is at most 3/(t√t), whose integral from 1 to infinity is 6 in the corresponding volume units."),
        ], "Doubling the duration at large t still adds nearly 3 ln 2 units under A.", String.raw`q_A=\frac{3}{1+t},\qquad q_B=\frac{3}{1+t^{3/2}}`),
    ]
  },
  {
    drawings:figures06,
    week:"06", anchor:2, objective:"Determine which radii a rotating profile actually covers before integrating volume.",
    checks:[
      numerical("A filled template extends from y = −x to y = 2 for 0 ≤ x ≤ 3, with x and y in centimeters. Rotate it about the x axis once. What volume does it sweep out? Count overlaps once.",
        "Swept volume", "cm³", 45.0294947014537, 0.005,
        "Pick a station on each side of x = 2. Which edge reaches farther from the axis?", [
          text("Every vertical segment contains zero. Its rotation fills a disk, even where the lower endpoint is negative."),
          text("Up to x = 2 the top edge sets radius 2. Farther along, the bottom edge sets radius x.", String.raw`V=\pi\left(\int_0^2 4\,dx+\int_2^3 x^2\,dx\right)\mathrm{cm^3}`),
          text("The two contributions are 8π and 19π/3 cm³. Their sum is 43π/3 ≈ 45.03 cm³."),
        ],
        "A cylinder of radius 2 cm and length 3 cm fits inside. The radii above 2 cm add material only in the final centimeter.",
        [[37.69911184307752, "This uses the top edge throughout. At x = 3 the bottom edge reaches farther than the top."]]),
      decide("A plate cross section has a filled vertical interval from y = x − 1 to y = x + 1, for 0 ≤ x ≤ 3. It revolves about the x axis. Where does a central hole first open?", [
          ["Immediately beyond x = 1","There the lower edge becomes positive and the slice stops touching the axis."],
          ["Immediately beyond x = 0","At small positive x the slice still includes y = 0."],
          ["Only beyond x = 2","At x = 2 the hole already has radius 1."],
        ], 0, "Track the minimum distance to the axis anywhere in each slice.", [
          text("While x ≤ 1 the vertical segment contains zero, so its rotation fills a disk."),
          text("For x > 1 the inner radius is x − 1. A washer replaces the disk."),
        ], "The washer area approaches the disk area at x = 1 because the inner radius shrinks to zero."),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:4, objective:"Locate a resultant using a first moment divided by total weight or force.",
    checks:[
      decide("A long scale pan balances at its 40 cm mark. Add two equal test masses at 10 cm and 60 cm. Without knowing the original mass, what can be said about the new balance point?", [
          ["It is exactly at 35 cm.","That is the center of the added pair alone."],
          ["It lies between 35 and 40 cm.","A positive mass at each of those two equivalent locations gives an interior weighted average."],
          ["It lies between 40 and 60 cm.","The mass at 10 cm has the longer lever arm about the old balance point."],
        ], 1, "Replace the two additions by a single equivalent mass.", [
          text("Their mean location is (10 + 60)/2 = 35 cm. Combined with the original pan, the coordinate is a weighted mean.", String.raw`\bar x=\frac{40M+35(2m)}{M+2m}\,\mathrm{cm}`),
          text("For positive finite pan mass M and test mass m the result is strictly between 35 and 40 cm."),
        ], "As the pan becomes much heavier than the additions, the shift approaches zero."),
      numerical("A 3 m contact edge carries a downward line load of (4 + 2x) kN/m, where x is distance in meters from its left end. Where should one downward force act to preserve force and moment?",
        "Distance from left", "m", 12/7, .001,
        "Separate a uniform load from a triangular load.", [
          text("The 12 kN rectangle acts at x = 1.5 m. The 9 kN triangle grows to the right and acts at x = 2 m."),
          text("The total moment magnitude about the left end is 36 kN·m. Divide by 21 kN to obtain 1.714 m."),
        ], "The load grows to the right, so its average position must exceed the 1.5 m midpoint.",
        [[1.5, "A uniform pressure would act at midspan. Here the right half carries more force than the left."]]),
    ]
  },
  {
    week:"08", anchor:3, objective:"Convert parameter derivatives into spatial slope and its rate of change.",
    checks:[
      numerical("A tracing head follows x = u² and y = u³ in millimeters, with u dimensionless and positive. At u = 2, what is the signed rate of change of slope dy/dx per millimeter of x?",
        "Slope change", "mm⁻¹", .375, .0005,
        "The slope itself changes with u. How fast does x change there?", [
          text("The first derivative is a ratio of rates.", String.raw`\frac{dy}{dx}=\frac{3u^2}{2u}=\frac{3u}{2}`),
          text("Differentiate this slope with respect to u and divide by dx/du again. At u = 2 that gives (3/2)/4 = 0.375 per millimeter."),
        ], "Eliminating u gives y = x raised to the 3/2 power. Its slope increases more slowly as x grows.",
        [[1.5, "This is the change of slope per unit u. The head moves 4 mm in x per unit u at the specified point."]]),
      decide("At a point on a smooth path dx/dt is negative and dy/dt is positive. The ratio (dy/dt)/(dx/dt) has a strictly positive time derivative there. What are the signs of slope and second spatial derivative?", [
          ["Negative slope, positive second derivative","The ratio is increasing with time while x is decreasing."],
          ["Positive slope, negative second derivative","Opposite velocity signs give a negative slope."],
          ["Negative slope, negative second derivative","A positive time derivative of slope is divided by a negative horizontal velocity."],
        ], 2, "Ask which way the point moves along the x axis while its slope rises.", [
          text("The slope is vertical velocity divided by horizontal velocity, so it is negative."),
          text("Take its time derivative and divide by dx/dt. A positive numerator over a negative denominator gives a negative second derivative."),
        ], "Tracing the same curve in reverse changes both time derivatives together and preserves the spatial signs."),
    ]
  },
  {
    drawings:figures09,
    week:"09", anchor:2, objective:"Compute polar area by subtracting squared radii on the correct angle interval.",
    checks:[
      decide("Two circular grooves subtend the same angle. One spans radii 1 to 3 cm, the other 4 to 6 cm. Which comparison of their plan areas is correct?", [
          ["The outer groove has 2.5 times the area.","The equal widths multiply different mean radii, 5 cm versus 2 cm."],
          ["The areas are equal.","Equal radial widths leave the longer circumferential sweep unaccounted for."],
          ["The outer groove has 4 times the area.","That ratio compares complete sectors using only the outside edges."],
        ], 0, "A narrow band at radius r has length proportional to r.", [
          text("For each angle increment the area is half the difference of squared radii times the angle increment."),
          text("The two factors before the common angle are (9 − 1)/2 = 4 and (36 − 16)/2 = 10 cm²."),
        ], "The argument also works for complete rings, whose areas are 8π and 20π cm²."),
      numerical("A vane covers radii from 2 cm to (3 + cos θ) cm for 0 ≤ θ ≤ π/2. Find its plan area. Angles are in radians.",
        "Plan area", "cm²", 11*Math.PI/8+3, .005,
        "Use the difference of two sector areas at each angle.", [
          text("Squaring the outside radius and subtracting the squared inside radius gives 5 + 6 cos θ + cos² θ."),
          text("The cosine integrates to 1 and its square to π/4 over this quadrant.", String.raw`A=\tfrac12(5\pi/2+6+\pi/4)=3+11\pi/8\approx7.32\,\mathrm{cm^2}`),
        ], "A quarter ring ending at 3 cm gives 3.93 cm². One ending at 4 cm gives 9.42 cm². The answer lies between them.",
        [[1+3*Math.PI/8, "Squaring the radial gap treats the material as if it began at the center. Subtract squared radii instead."]]),
    ]
  },
  {
    week:"10", anchor:3, objective:"Distinguish a decaying individual term from the sum of all future terms.",
    checks:[
      numerical("A reflecting strip receives a 30 mJ pulse. Each return carries 60% of the preceding incident energy. Starting just after the second return, how much more incident energy will be counted over all later returns? Count the original pulse separately from returns.",
        "Later incident energy", "mJ", 16.2, .01,
        "The original pulse is index zero. Identify the first included return.", [
          text("The second return carries 10.8 mJ and the third carries 6.48 mJ. Start with the third."),
          text("Each later term is 0.6 times its predecessor, giving a total of 6.48/(1 − 0.6) = 16.2 mJ."),
        ], "The first two included returns alone contribute 10.368 mJ, so the answer must exceed that.",
        [[27, "Starting the sum at the second return counts 10.8 mJ that has already arrived."]]),
      decide("A positioning system reports a first correction of +9 µm. Each subsequent correction is −1/2 times the previous correction. What limiting offset do all the corrections produce from the original position?", [
          ["0 µm","The individual corrections approach zero. The accumulated offset keeps the earlier shifts."],
          ["+6 µm","The first correction plus a reversed half-scale copy of the entire sequence gives this limit."],
          ["+18 µm","This adds correction magnitudes and loses the alternating direction."],
        ], 1, "Write the full offset as the first step plus a scaled copy of itself.", [
          text("Since the magnitude ratio is below one, the sum S exists. The tail is −S/2."),
          text("Solve S = 9 − S/2 in micrometers. The limiting offset is +6 µm."),
        ], "The first totals are 9, 4.5 and 6.75 µm, bracketing the limit from alternating sides."),
    ]
  },
  {
    week:"11", anchor:2, objective:"Use upper and lower integral comparisons to bound a positive decreasing tail.",
    checks:[
      decide("After the 20th term in a positive sum, the omitted terms are 1/n² starting at n = 21. Which claim follows from comparing the rectangles with the curve 1/x²?", [
          ["The tail is below 1/21.","Starting the integral at 21 gives a lower estimate for the tail."],
          ["The tail exceeds 1/20.","The integral from 20 is the upper estimate for decreasing terms."],
          ["The tail lies between 1/21 and 1/20.","Integrating from the first omitted and last retained indices brackets the error."],
        ], 2, "Put a width-one rectangle on each side of its sample location.", [
          text("For decreasing height, the rectangle starting at n covers the curve to its right. The rectangle ending at n fits under the curve to its left."),
          text("Sum both inequalities and use the integral of 1/x² from a to infinity, which is 1/a."),
        ], "Both endpoints are much larger than the first omitted term. A single term would understate this tail."),
      {...numerical("A modal sum contributes 72/n³ µm at each positive integer n. Keep the first 12 modes. What upper estimate for the omitted displacement comes from integrating the same law from the last retained index to infinity?",
        "Upper estimate", "μm", 0.25, 0,
        "The first omitted mode is 13. To cover its rectangle, start one index earlier.", [
          text("The law is positive and decreasing. The integral on [12, 13] exceeds the height of term 13 times one."),
          text("Extend that comparison through the tail.", String.raw`\int_{12}^{\infty}72x^{-3}\,dx=\frac{36}{12^2}=0.25\,\mathrm{\mu m}`),
        ],
        "Repeating with 24 retained modes gives one quarter of this upper estimate.",
        [[0.21301775147928995, "The integral starting at 13 lies below the tail. That would give the other side of the bracket."]]),context:"length limit",
        limitFeedback:{
          below:"This is below the required comparison integral. Check whether you started at the first omitted index or the last retained one.",
          above:"A larger estimate may still cover the tail. Evaluate the specified integral at the last retained index to find its exact value.",
        }},
    ]
  },
  {
    week:"12", anchor:3, objective:"Use the size and sign of the next term to assess an alternating approximation.",
    checks:[
      discrete(numerical("A probe adds a series of deflection corrections in order, starting at n = 1. Term n is (−1)ⁿ⁺¹ 50/n² μm. A separate readout error can have either sign and magnitude up to 0.50 μm. How few terms certify a combined error of at most 1.00 μm using the first omitted term and the worst readout error?",
        "Retained terms", "", 9, 0,
        "Reserve part of the error budget for the readout. Which index sets the truncation allowance?", [
          text("Alternating terms decrease in magnitude toward zero. After N terms the truncation error has magnitude at most 50/(N + 1)² μm."),
          text("A readout error with the same sign can enlarge the total. Add its full allowance, in micrometers.", String.raw`\frac{50}{(N+1)^2}+0.50\le 1.00`),
          text("This requires (N + 1)² ≥ 100. The tenth term may be omitted, so retain 9 terms."),
        ],
        "For eight terms the total bound is 0.50 + 50/81 ≈ 1.12 μm. Nine terms give exactly 1.00 μm in this test.",
        [[7, "The series alone would meet the full allowance. Include the separate readout error with the more adverse sign."]]),{"count": ["term", "terms"]}),
      decide("The exact partial sum for a force is 17.2 N after a positive term. The next correction is exactly −0.6 N. All corrections alternate strictly in sign and decrease in magnitude toward zero. Which interval is guaranteed to contain the exact sum?", [
          ["16.6 to 17.2 N","Consecutive partial sums bracket the limit. The next sum is lower."],
          ["17.2 to 17.8 N","That would require a positive next correction."],
          ["16.9 to 17.5 N","Halving the next term gives no symmetric bound centered on the current sum."],
        ], 0, "Compare the partial sums before and after adding the negative correction.", [
          text("Pairing terms from the first omitted term gives a nonpositive tail. Pairing from the following term shows the tail cannot be below −0.6 N."),
          text("The corrected force therefore lies between 17.2 − 0.6 and 17.2 N."),
        ], "If the later terms shrink very quickly, the limit can be close to 16.6 N. A centered half-width of 0.3 N would miss it."),
    ]
  },
  {
    week:"13", anchor:2, objective:"Find a power series boundary in the physical coordinate, then test endpoints separately.",
    checks:[
      decide("A readout uses a dimensionless setting u. The fitted series below converges for 3.5 < u < 6.5. Which endpoint readings can the model also return as finite sums?", [
          ["Only u = 3.5","At 3.5 the base of the power is positive one. The odd harmonic terms have the same sign."],
          ["Only u = 6.5","The higher setting gives a base of negative one. The decreasing terms alternate there and have zero limit."],
          ["Both u = 3.5 and u = 6.5","Each term tends to zero at both ends. A sum of positive terms can still grow without bound."],
        ], 1, "As the setting increases, does the base of the power rise or fall?", [
          text("The base (10 − 2u)/3 falls from +1 to −1 across the interval. At the left end, 1/(2n + 1) is at least 1/(3n) for n ≥ 1. Comparison with the harmonic series proves divergence."),
          text("At the right end, (−1)ⁿ changes sign at every step and the magnitudes decrease to zero. The alternating series test gives convergence."),
        ], "At the center u = 5 the base is zero. The endpoints are equally far from the center but the signs of their terms differ.", String.raw`\sum_{n=1}^{\infty}\frac{1}{2n+1}\left(\frac{10-2u}{3}\right)^n`),
      {...numerical("A sensor model uses the series below with x the numerical position in millimeters. Starting at x = 8 and increasing x, what is the largest position at which the series converges?",
        "Position", "mm", 11, 0,
        "Collect everything raised to the nth power into one ratio.", [
          text("The geometric factor is (x − 8)²/9. Above one it outruns the n² denominator. It equals one when x is 3 mm from the center."),
          text("At the upper boundary the sum becomes the convergent sum of 1/n². The position 8 + 3 = 11 mm is included."),
        ],
        "At 12 mm the ratio is 16/9. Terms eventually grow, so the fit cannot extend that far.",
        [[3, "The radius is 3 mm. The requested reading is measured from the position origin, with the series centered at 8 mm."]], String.raw`\sum_{n=1}^{\infty}\frac{(x-8)^{2n}}{9^n n^2}`),context:"length limit",
        limitFeedback:{
          below:"The model also converges farther along. Find where the geometric factor reaches one, then test that endpoint separately.",
          above:"At this position the geometric factor exceeds one. The squared index in the denominator cannot keep the terms small.",
        }},
    ]
  },
  {
    week:"14", anchor:4, objective:"Turn a derivative bound into a guaranteed truncation error at a specified offset.",
    checks:[
      {...numerical("A quadratic approximation to reaction force includes the exact first two derivatives and value at zero displacement. On the interval from 0 to 0.4 mm the third derivative has magnitude at most 75 N/mm³. What force error ceiling follows from the cubic remainder at 0.4 mm?",
        "Error ceiling", "N", 0.8, 0,
        "Which factorial goes with the first omitted power?", [
          text("The first neglected derivative is order three. Multiply its bound by the cube of the displacement and divide by 3 factorial."),
          text("The millimeters cancel, leaving a force.", String.raw`\lvert R_2\rvert\le 75(0.4)^3/6=0.80\,\mathrm N`),
        ],
        "Halving the displacement under the same derivative bound divides the ceiling by eight.",
        [[4.8, "The product of derivative and displacement cubed still needs the 3! denominator."]]),context:"specified limit",
        limitFeedback:{
          below:"A cubic with constant third derivative at the stated maximum exceeds this estimate. Apply the bound on the full displacement interval.",
          above:"This allowance is larger than the standard cubic bound. Use the third power of displacement and the factorial for the first neglected term.",
        }},
      decide("A tangent approximation to a pressure law has a certified error ceiling of 0.12 kPa at a 4 K offset using a uniform second-derivative bound. What ceiling does the same formula give at a 2 K offset within that interval?", [
          ["0.06 kPa","Linear scaling tracks the first-order change in pressure. The neglected term is quadratic."],
          ["0.015 kPa","Cubic scaling would apply after retaining the second-order term."],
          ["0.03 kPa","The same second-derivative bound multiplies one quarter of the original squared offset."],
        ], 2, "Identify the first omitted power of a tangent approximation.", [
          text("For a uniform curvature bound M the remainder is at most M times the squared offset divided by two."),
          text("The new ceiling is 0.12(2/4)² = 0.03 kPa."),
        ], "For an exactly linear law the actual error could be zero at both settings. This calculation concerns the stated ceiling."),
    ]
  },
] satisfies RecallPair[]
