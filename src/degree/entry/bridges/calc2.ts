import {math,opening,prepare} from './prepare'

export const product=opening('calc2','product-rule',1,prepare(
  'A product with a moving argument',
  'Suppose a gain 1 + t multiplies a wave cos(3t). Both factors change. In each term of the derivative, keep one factor and differentiate the other. The argument 3t advances three units per unit of t.',
  math`\begin{aligned}g(t)&=(1+t)\cos(3t)\\g'(t)&=\cos(3t)\\&\quad-3(1+t)\sin(3t)\end{aligned}`,
  'At t = 0 the wave is momentarily level. The gain still rises, giving g′(0) = 1. Angles in these derivatives are in radians.',
  'Find the slope of (4 + u)² sin(2u) at u = 0. Work with dimensionless u in radians.',
  'Slope','',32,
  'At zero, sine vanishes but its derivative with respect to u does not. What is the rate of change of 2u?',
  'The derivative is 2(4 + u)sin(2u) + 2(4 + u)²cos(2u). Only the second term survives, giving 2 × 16 = 32.',
  'Near zero the sine behaves like 2u. Multiplying by the starting gain 16 gives the same slope.'
))
export const scale=opening('calc2','antiderivative',2,prepare(
  'Undo the inner rate',
  'To integrate exp(−3t), start by differentiating it. The extra factor −3 tells you exactly what to divide by. Use the same check with a sine or cosine in radians.',
  math`\begin{aligned}\int e^{-3t}\,dt&=-\tfrac13e^{-3t}+C\\\int\sin(2t)\,dt&=-\tfrac12\cos(2t)+C\\\int\cos(5t)\,dt&=\tfrac15\sin(5t)+C\end{aligned}`,
  'A positive integrand can have a negative primitive. Here −exp(−3t)/3 rises toward zero. The constant C shifts the whole curve without changing its slope.',
  'For dimensionless t, choose k so the derivative of k exp(−8t) is 6 exp(−8t).',
  'Coefficient k','',-.75,
  'Differentiate your trial primitive. Which constant multiplies k?',
  'The chain rule gives −8k exp(−8t), so −8k = 6 and k = −0.75.',
  'The derivative must be positive even though the exponential itself decays.'
))
export const endpoints=opening('calc2','reversed-limits',2,prepare(
  'Read the endpoints in order',
  'A rate in liters per second is 2t + 1, with t measured in seconds. Its primitive t² + t gives volume, up to an additive constant. To recover an earlier reading from a later one, integrate backward.',
  math`\begin{aligned}\int_3^1 (2t+1)\,dt&=[t^2+t]_3^1\\&=2-12=-10\end{aligned}`,
  'Always take the value at the destination minus the value at the start. A constant added to both values cancels. Forward in time the tank gained 10 L.',
  'The rate is now 3t² L/s. What change in volume takes you from the reading at 3 s back to the one at 2 s?',
  'Signed change','L',-19,
  'Find a primitive first. Evaluate it at 2 before subtracting its value at 3.',
  'The derivative of t³ is 3t². Hence the change is 2³ − 3³ = −19 L.',
  'The positive forward rate puts the earlier volume below the later one.'
))
export const period=opening('calc2','squared-wave',3,prepare(
  'What repeating a square erases',
  'For a wave sin(2θ), the phase must advance by 2π to return every signed value. A phase shift of π changes only the sign. Squaring removes that distinction.',
  math`\sin^2(2\theta)=\frac{1-\cos(4\theta)}{2}`,
  'A turn of π radians repeats the signed wave. A turn of π/2 already repeats the square. Test θ = 0 and θ = π/4 to distinguish a zero from a peak.',
  'A signal proportional to cos(4θ) is squared. What is the least positive increase in shaft angle that repeats the whole squared signal?',
  'Angular period','rad',Math.PI/4,
  'A half cycle of the original cosine changes its sign everywhere. Divide that phase change by the factor on θ.',
  'Solve 4Δθ = π. The square repeats after π/4 rad, about 0.7854 rad.',
  'After half that turn, the value at the origin changes from one to zero.'
))
export const substitution=prepare(
  'Change the limits with the variable',
  'With θ in radians, integrate sin θ cos θ from 0 to π/2. Choose u = cos θ. Its differential is −sin θ dθ, and u decreases across the interval.',
  math`-\int_1^0 u\,du=\int_0^1 u\,du=\tfrac12`,
  'Reversing the new limits uses up the minus sign. The original integrand stays nonnegative.',
  'Over that same angle interval, integrate 6 sin θ cos² θ with respect to θ.',
  'Integral','',2,
  'Keep cos² θ together as u². Translate both endpoint angles into values of u.',
  'The integral is 6 times the integral of u² from 0 to 1. Evaluating 2u³ gives 2.',
  'An independent primitive is −2cos³ θ. Its endpoint values are 0 and −2.'
)
export const branch=prepare(
  'Keep a square root nonnegative',
  'For x = 5 sin θ choose −π/2 ≤ θ ≤ π/2. The identity sin² θ + cos² θ = 1 gives a square under the radical.',
  math`\sqrt{25-x^2}=5|\cos\theta|=5\cos\theta`,
  'The last equality uses the chosen range. A different branch could reverse the sign of the cosine while leaving x unchanged.',
  'Set x = 13 sin θ on that same branch. At x = −5, find 13 cos θ.',
  'Adjacent length','',12,
  'The sine is negative. Which sign must cosine have on the specified branch?',
  'The length is the positive square root of 169 − 25, equal to 12.',
  'The legs 5 and 12 and hypotenuse 13 form a right triangle.'
)
export const factors=prepare(
  'Expose the coefficients',
  'To split 5/[(x + 1)(x + 3)], try A/(x + 1) + B/(x + 3). Clear both denominators before evaluating anything at a root.',
  math`5=A(x+3)+B(x+1)`,
  'The cleared polynomial identity holds even at −1 and −3. Those two substitutions give A = 5/2 and B = −5/2.',
  'Write 12/[(x − 2)(x + 1)] as A/(x − 2) + B/(x + 1). What is B?',
  'Coefficient B','',-4,
  'After clearing the denominators set x = −1 to eliminate A.',
  'The identity is 12 = A(x + 1) + B(x − 2). At −1 this reads 12 = −3B, so B = −4.',
  'A is 4. The opposite signs cancel the term in x when the fractions are recombined.'
)
export const limit=prepare(
  'Approach a troublesome endpoint',
  'Use a positive cutoff b in place of zero when integrating 1/√x up to x = 4. First calculate on the ordinary closed interval.',
  math`\int_b^4 x^{-1/2}\,dx=4-2\sqrt b`,
  'As b approaches zero from above, the second term goes to zero. The area stays finite even as the curve becomes unbounded.',
  'For the same integral, how much area is omitted if b = 0.01?',
  'Omitted area','',.2,
  'Compare the limit with the area from 0.01 to 4.',
  'The omitted term is 2√0.01 = 0.2. The retained area is 3.8.',
  'A cutoff one hundredth as large would leave one tenth as much missing area.'
)
export const strip=prepare(
  'Measure between two curves',
  'A cross section lies between y = 2x and y = x². Setting the heights equal gives x = 0 and x = 2. At x = 1 the line is higher.',
  math`h(x)=2x-x^2=x(2-x)`,
  'A vertical strip has that height and width dx. The factored form verifies the height stays nonnegative between the cuts.',
  'Between y = 5x and y = x² on 0 ≤ x ≤ 5, what is the vertical separation at x = 3?',
  'Separation','',6,
  'Evaluate both heights at the same horizontal location.',
  'The heights are 15 and 9. Their difference is 6.',
  'The separation vanishes at both ends of the stated interval.'
)
export const weighted=prepare(
  'Give each mass its leverage',
  'Place a 2 kg weight at −3 m and a 4 kg weight at +6 m on a light rod. Their first moments about zero add with signs. Divide by the total mass to recover a length.',
  math`\bar x=\frac{2(-3)+4(6)}{2+4}\,\mathrm m=3\,\mathrm m`,
  'A support there puts the lighter weight twice as far away as the heavier one. Their turning effects balance.',
  'Place 3 kg at −4 m and 1 kg at +2 m instead. Where is the balance point?',
  'Signed coordinate','m',-2.5,
  'The left weight contributes a negative first moment. Both masses enter the denominator positively.',
  'The moment is −12 + 2 = −10 kg·m. Divide by 4 kg to obtain −2.5 m.',
  'The point lies between the masses and closer to the heavier one.'
)
export const parameter=prepare(
  'Two rates, one tangent',
  'As t changes, a pen follows x = 2t and y = t². Compare its vertical and horizontal changes over the same short time interval.',
  math`\frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac{2t}{2}`,
  'At t = 3 the slope is 3. This quotient needs a nonzero horizontal rate. A zero denominator calls for a separate tangent check.',
  'In the same coordinate units let x = 8 − 4t and y = 3t². Find the slope at t = 2.',
  'Slope','',-3,
  'Differentiate before setting t to 2. Keep the sign of the horizontal rate.',
  'The rates are −4 and +12, so dy/dx = 12/(−4) = −3.',
  'The point travels left and up, consistent with a downward slope when read left to right.'
)
export const quadrant=prepare(
  'Locate the ray before finding its angle',
  'A point at (−1, 1) lies above the negative x-axis. A calculator returning arctan(−1) gives an angle on the opposite ray.',
  math`\theta=\pi-\arctan(1)=3\pi/4`,
  'For positive radius, the signs of cosine and sine must match the signs of x and y. Use radians to turn angular increments into arc lengths.',
  'What positive angle less than 2π locates (−2, −2) at positive radius?',
  'Angle','rad',5*Math.PI/4,
  'Both coordinates are negative. Measure another quarter of π past the negative x-axis.',
  'The angle is π + π/4 = 5π/4 rad, about 3.927 rad.',
  'Its cosine and sine are both −1/√2.'
)
export const threshold=prepare(
  'Find the first integer past a threshold',
  'A discrepancy halves each step. After n steps its fraction is 0.5ⁿ. To fall below 0.1, take logarithms and divide by a negative number.',
  math`n>\frac{\ln(0.1)}{\ln(0.5)}\approx3.322`,
  'The first admissible integer is 4. Three steps leave 0.125. Four leave 0.0625.',
  'A different discrepancy falls by a factor of three per step. How many steps first put its fraction strictly below 1/81?',
  'First step','',5,
  'Check the equality case before rounding the logarithm.',
  'Four steps leave exactly 1/81. The strict limit first holds at five steps.',
  'At step five the fraction is 1/243.',0
)
export const geometric=prepare(
  'Start the tail at the right index',
  'A geometric series starts at 8 and each term is half the previous one. If you keep 8, 4 and 2, then the remaining sum starts at 1.',
  math`T=1+\tfrac12T\quad\Longrightarrow\quad T=2`,
  'After its first term, the entire tail repeats at half scale. This argument requires a ratio with magnitude below one.',
  'The series 27 + 9 + 3 + 1 + … continues with ratio 1/3. After retaining just 27 and 9, what sum remains?',
  'Tail sum','',4.5,
  'Start the omitted series with 3 and use its own ratio.',
  'The tail satisfies T = 3 + T/3. Solving gives 4.5.',
  'The total is 27/(1 − 1/3) = 40.5. The retained terms sum to 36.'
)
export const parity=prepare(
  'Compare an even sum with its neighbor',
  'In 1 − 1/2 + 1/3 − 1/4 + …, an even partial sum ends with a negative term. Adding the next two terms gives a positive change.',
  math`S_{2m+2}-S_{2m}=\frac1{2m+1}-\frac1{2m+2}`,
  'Keep the index of the last included term distinct from the number of pairs. Moving an odd partial sum forward by two instead gives a negative change.',
  'For that series, what is S₅ − S₃?',
  'Signed difference','',-.05,
  'The first three terms cancel. Write the signs of terms four and five.',
  'The remaining difference is −1/4 + 1/5 = −1/20 = −0.05.',
  'Both indices are odd, so the later sum is smaller.'
)
export const ratio=prepare(
  'Find how far the input lies from the center',
  'Consider powers of (x − 2)/3. The ratio between successive powers has magnitude below one when the input is less than three units from 2.',
  math`|x-2|<3\quad\Longleftrightarrow\quad -1<x<5`,
  'The ratio test is silent at equality. Keep both endpoints for a separate test on the actual terms.',
  'For powers of (x + 4)/2, what is the larger endpoint of the open interval where the ratio magnitude is below one?',
  'Right endpoint','',-2,
  'First locate the center by setting x + 4 to zero.',
  'The center is −4 and the radius is 2. The larger endpoint is −4 + 2 = −2.',
  'Substitution at that endpoint gives a ratio of +1.'
)
export const factorial=prepare(
  'Normalize a higher derivative',
  'At the origin the third derivative of a cubic term cx³ is 6c. Three differentiations uncover the factorial in a Taylor coefficient.',
  math`\frac{d^3}{dx^3}(cx^3)=3\cdot2\cdot1\,c=3!c`,
  'If f‴(0) = −12, the coefficient of x³ is −2. Lower powers vanish under three derivatives. Higher powers still contain x at that stage.',
  'A function has fourth derivative 36 at its Taylor center x = 2. Find the coefficient of (x − 2)⁴.',
  'Coefficient','',1.5,
  'Divide by the product of the first four positive integers.',
  'The coefficient is 36/4! = 36/24 = 1.5.',
  'Differentiating the term four times gives back 36.'
)
