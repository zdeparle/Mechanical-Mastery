import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Calculus II · Midterm B', minutes:100,
  description:'Work in radians. Show how you select a method and check endpoints on scratch paper. Keep the exact expressions until the final entry. A scientific calculator is sufficient.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'An angular sensor has response arctan x across a normalized stroke. Samples near the far end receive greater weight. Find the weighted mean defined below. The weighting integrates to one.',
      math:String.raw`\bar\theta=\int_0^1 2x\arctan x\,dx`,
      label:'Weighted mean angle', unit:'rad', value:Math.PI/2-1, abs:0.0008,
      slips:[
        {value:Math.PI/4,feedback:'This is the end reading. Integration by parts also leaves a term containing the slope of the response.'},
        {value:Math.PI/4-Math.log(2)/2,feedback:'This is the uniformly weighted mean. Retain the changing sample weight throughout the integral.'},
      ],
      hint:'Differentiate the inverse tangent. After integrating the weight, express the remaining rational function as one minus a fraction.',
      solution:[
        {text:'Integrating the weight gives x². Keep the upper endpoint contribution.',math:String.raw`\bar\theta=[x^2\arctan x]_0^1-\int_0^1\frac{x^2}{1+x^2}\,dx`},
        {text:'The fraction equals one minus the derivative of arctan x.',math:String.raw`\bar\theta=\frac\pi4-\left[x-\arctan x\right]_0^1=\frac\pi2-1\approx0.57080\,\mathrm{rad}`},
      ],
      check:'The result lies above the uniform mean of about 0.439 rad and below the end reading of π/4 rad. Weighting larger x more heavily has the expected effect.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A signal analyzer reports the mean product of two channels over only the first quarter of their reference cycle. Its phase advances uniformly. Find the signed reading R.',
      math:String.raw`R=\frac2\pi\int_0^{\pi/2}\sin(5\theta)\cos(2\theta)\,d\theta`,
      label:'Mean product', unit:'', value:10/(21*Math.PI), abs:0.0004,
      slips:[
        {value:0,feedback:'Over a whole number of reference cycles the mean would vanish. Inspect the actual endpoints of both product frequencies.'},
        {value:5/21,feedback:'This is the integral over the recorded window. Divide by the window length to recover a mean.'},
      ],
      hint:'Use the sum and difference of the two frequencies. Keep the window length separate from the antiderivative.',
      solution:[
        {text:'The product contains two sine terms.',math:String.raw`2\sin(5\theta)\cos(2\theta)=\sin(7\theta)+\sin(3\theta)`},
        {text:'At π/2 both cosines vanish. At zero both equal one, so the two terms add to give about 0.15158 after normalization.',math:String.raw`R=\frac1\pi\left[-\frac{\cos7\theta}{7}-\frac{\cos3\theta}{3}\right]_0^{\pi/2}=\frac{10}{21\pi}`},
      ],
      check:'Both odd harmonics leave a positive area on this interval. Extending the record to 2π makes each integral zero.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'The origin of a dimensionless profile has shifted by one unit. Evaluate its integral on the recorded interval.',
      math:String.raw`I=\int_1^5\frac{(x-1)^2}{(9+(x-1)^2)^{3/2}}\,dx`,
      label:'Integral', unit:'', value:Math.log(3)-.8, abs:0.0006,
      slips:[
        {value:Math.log(3),feedback:'That is the secant contribution. The numerator becomes a squared tangent and leaves one further term.'},
        {value:Math.log(3)+.8,feedback:'Check the sign of the cosine term when rewriting the squared sine.'},
      ],
      hint:'Shift the coordinate first. A tangent substitution turns the radical into a positive secant on this interval.',
      solution:[
        {text:'Set x − 1 equal to three times a tangent. At the upper limit the opposite and adjacent legs have lengths four and three.',math:String.raw`x-1=3\tan u,\qquad I=\int_0^{\arctan(4/3)}\frac{\sin^2 u}{\cos u}\,du`},
        {text:'Rewrite the integrand as sec u − cos u. The upper triangle has hypotenuse five.',math:String.raw`I=[\ln(\sec u+\tan u)-\sin u]_0^{\arctan(4/3)}=\ln3-\frac45\approx 0.29861`},
      ],
      check:'The integrand is positive. Writing it as a difference of the reciprocal radical and nine times its reciprocal cube gives the same two contributions.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Every proposed antiderivative below contains the term 2 ln Q. Which additional term completes the antiderivative, up to an arbitrary constant?',
      math:String.raw`Q=x^2+2x+5,\qquad \int\frac{4x+5}{Q}\,dx`,
      correct:1,
      options:[
        {text:'arctan((x + 1)/2)',feedback:'Differentiation produces 2/Q. Compare this with the remaining numerator.'},
        {text:'½ arctan((x + 1)/2)',feedback:'Completing the square gives (x + 1)² + 4. The outside half supplies the reciprocal scale.'},
        {text:'¼ arctan(x + 1)',feedback:'The constant four in the denominator also changes the horizontal scale inside the arctangent.'},
        {text:'½ ln Q',feedback:'A second logarithm adds a multiple of the derivative of Q. The remaining numerator is constant.'},
      ],
      hint:'Subtract the derivative of the shared logarithm. Complete the square in the remaining denominator.',
      solution:[
        {text:'Twice the derivative of Q misses the numerator by one.',math:String.raw`\frac{4x+5}{Q}=\frac{2Q'}{Q}+\frac{1}{(x+1)^2+4}`},
        {text:'Set u = (x + 1)/2. The differential supplies two and the denominator supplies four.',math:String.raw`\int\frac{dx}{(x+1)^2+4}=\frac12\arctan\frac{x+1}{2}+C`},
      ],
      check:'At x = −1 the logarithm has zero derivative. The added term supplies 1/4 there and 1/8 at x = 1, matching the reciprocal of Q at both points.',
    }},
    {week:'05',task:discrete({
      kind:'number',
      prompt:'A test plan uses composite Simpson quadrature on a uniform grid. Apply its fourth-derivative error bound with the exact maximum on this interval. What is the smallest allowed number of equal subintervals guaranteeing an absolute error no greater than 0.000005?',
      math:String.raw`I=\int_0^2 e^{x/2}\,dx`,
      label:'Subintervals', unit:'', value:10, abs:0,
      slips:[
        {value:9,feedback:'The fourth-root estimate is below nine. Composite Simpson quadrature groups subintervals in pairs.'},
        {value:8,feedback:'Check the derivative at the right endpoint. The exponential grows across the interval.'},
      ],
      hint:'Each derivative introduces a factor of one half. After solving the inequality, check the required parity of the count.',
      solution:[
        {text:'Four derivatives leave a positive increasing function. The largest value occurs at x = 2.',math:String.raw`M_4=e/16,\qquad |E_S|\le\frac{2^5M_4}{180n^4}=\frac{e}{90n^4}`},
        {text:'The lower bound lies between eight and nine. Eight subintervals leave too large a bound and nine cannot be paired.',math:String.raw`n\ge\left(\frac{e}{90(5\times10^{-6})}\right)^{1/4}\approx8.82`},
        {text:'Use 10 subintervals. Sampling at both endpoints and every interior grid point requires 11 readings.'},
      ],
      check:'The bound at n = 10 is about 0.00000302. At n = 8 it is about 0.00000737.',
    },{count:['subinterval','subintervals','interval','intervals']})},
    {week:'06',task:{
      kind:'number',
      prompt:'A fabrication model revolves the region under y = 2x − x² and above y = 0, between x = 0 and x = 2, around the vertical line x = −1. All coordinates are numerical values in centimeters. What volume does it enclose?',
      label:'Volume', unit:'cm³', value:16*Math.PI/3, abs:0.025,
      slips:[
        {value:8*Math.PI/3,feedback:'This result uses the y-axis. Measure a shell radius from the stated vertical line.'},
        {value:4/3,feedback:'The area of the flat region is only one factor. Each vertical strip travels around a circle.'},
      ],
      hint:'Take a vertical strip and track a point on it through one turn. Multiply the circumference by strip height and thickness.',
      solution:[
        {text:'A strip at x has radius x + 1 about the offset axis. Its height equals the parabola value.',math:String.raw`V=2\pi\int_0^2(x+1)(2x-x^2)\,dx`},
        {text:'Expand the product before integrating. Restoring the factor of 2π gives a volume of about 16.755 cm³.',math:String.raw`V=2\pi\left[x^2+\frac{x^3}3-\frac{x^4}4\right]_0^2=\frac{16\pi}3\,\mathrm{cm^3}`},
      ],
      check:'The flat area is 4/3 cm². Symmetry puts its center 2 cm from the axis. Sweeping that center through a circumference of 4π cm reproduces the volume.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A full conical tank has its tip at the bottom, height 4 m and upper radius 2 m. A pump lifts water to an outlet 1 m above the rim until the water is 2 m deep. Both free surface and discharge are at atmospheric pressure. Ignore losses and changes in kinetic energy. Take ρ = 1000 kg/m³ and g = 9.81 m/s². Find the ideal work supplied to the water.',
      label:'Work', unit:'kJ', value:9.81*25*Math.PI/3, abs:0.3,
      slips:[
        {value:9.81*11*Math.PI/3,feedback:'That work lifts the removed water to the rim. Each slice still travels one meter to the outlet.'},
        {value:9.81*32*Math.PI/3,feedback:'This includes the water left below the final surface. Choose the lower integration limit from the stopping depth.'},
      ],
      hint:'Measure height upward from the tip. Account separately for the area of a horizontal slice and how far it must rise.',
      solution:[
        {text:'At height y the tank radius is y/2. Only the water between y = 2 and y = 4 leaves the tank.',math:String.raw`dV=\frac{\pi y^2}{4}\,dy,\qquad \text{lift}=5-y`},
        {text:'The tank widens in proportion to height. Each slice weighs ρg times its volume, but slices near the rim rise less than slices at the final waterline. Multiply each slice’s weight by its own travel.',math:String.raw`\frac{r(y)}y=\frac24,\qquad dW=\rho g\,dV(5-y)`},
        {text:'Use a weight density of 9.81 kN/m³ to obtain work in kilojoules.',math:String.raw`W=\frac{9.81\pi}4\int_2^4 y^2(5-y)\,dy`},
        {text:'Subtract the lower endpoint contribution from the upper. The pump supplies about 256.83 kJ of ideal work.',math:String.raw`W=\frac{9.81\pi}4\left[\frac53 y^3-\frac{y^4}{4}\right]_2^4=\frac{9.81(25)\pi}{3}\,\mathrm{kJ}`},
      ],
      check:'The removed volume is 14π/3 m³. Dividing the work by its weight gives a mean lift of 25/14 m, between 1 and 3 m.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A phase law is logarithmic in the positive dimensionless coordinate x. Let b = exp(π/2). Which result follows from integrating twice by parts?',
      math:String.raw`I=\int_1^b\sin(\ln x)\,dx`,
      correct:3,
      options:[
        {text:'I = 1',feedback:'Replacing ln x by a new variable also changes the differential. The intervals do not carry equal weight in phase.'},
        {text:'I = (b − 1)/2',feedback:'The lower endpoint contributes to the cosine boundary term with a negative sign before that integral is subtracted.'},
        {text:'I = b + 1',feedback:'After the second integration, a copy of the original integral must still be collected on the left.'},
        {text:'I = (b + 1)/2',feedback:'The first boundary term is b. The cosine integral contributes −1 plus a copy of I.'},
      ],
      hint:'Integrate the factor one and differentiate the oscillating factor. Do the same for the resulting cosine integral.',
      solution:[
        {text:'The derivative of ln x cancels the factor x from the antiderivative of one.',math:String.raw`I=b-J,\qquad J=\int_1^b\cos(\ln x)\,dx`},
        {text:'At the upper endpoint cos(ln b) vanishes. At the lower endpoint it equals one.',math:String.raw`J=[x\cos(\ln x)]_1^b+I=-1+I`},
        {text:'Substitution places I on both sides of the equation.',math:String.raw`I=b+1-I\quad\Longrightarrow\quad I=\frac{b+1}{2}`},
      ],
      check:'Differentiating x[sin(ln x) − cos(ln x)]/2 gives the original integrand. The endpoint difference is (b + 1)/2.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A normalized response has a linear factor and a quadratic factor with no real roots. Determine the area under the response over the indicated interval.',
      math:String.raw`I=\int_0^1\frac{x+2}{(x+1)(x^2+1)}\,dx`,
      label:'Area', unit:'', value:Math.log(2)/4+3*Math.PI/8, abs:0.002,
      slips:[
        {value:Math.log(2)/2+3*Math.PI/8,feedback:'The term with x over x² + 1 also contributes a logarithm. Check its coefficient and sign.'},
        {value:3*Math.PI/8,feedback:'The two logarithms have different multipliers. One differentiation introduces a factor of two.'},
      ],
      hint:'Allow a linear numerator over the irreducible quadratic. Substitute x = −1 in the cleared equation to obtain one coefficient immediately.',
      solution:[
        {text:'Match the quadratic and constant terms after finding the coefficient at the real pole.',math:String.raw`\frac{x+2}{(x+1)(x^2+1)}=\frac1{2(x+1)}+\frac{-x+3}{2(x^2+1)}`},
        {text:'Integrate each numerator term separately. The lower endpoint contributes zero.',math:String.raw`I=\left[\frac12\ln(x+1)-\frac14\ln(x^2+1)+\frac32\arctan x\right]_0^1`},
        {text:'Combine the logarithms.',math:String.raw`I=\frac14\ln2+\frac{3\pi}8\approx1.3514`},
      ],
      check:'The integrand decreases over the interval from 2 to 0.75. A three-point Simpson estimate gives about 1.347, close to the exact area.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A model assigns a nonnegative weight over an unbounded range. Which argument establishes convergence or divergence of the total weight?',
      math:String.raw`\int_0^\infty\frac{dx}{\sqrt x(1+x)}`,
      correct:0,
      options:[
        {text:'Converges. Bound above by 1/√x for x ≤ 1, then by 1/(x√x) for x > 1.',feedback:'Each bound is integrable at the endpoint where it is used.'},
        {text:'Diverges. The unbounded height as x approaches zero forces infinite area.',feedback:'An unbounded integrand can have a finite area near an endpoint. Check the order of the singularity.'},
        {text:'Converges. Decay of the integrand to zero makes the tail area finite.',feedback:'The function 1/x also tends to zero and its area from one to infinity diverges. The origin still needs a separate check.'},
        {text:'Diverges. The upper bound 1/√x has infinite area on the interval above one.',feedback:'An infinite upper bound gives no lower bound on the actual area. Retain the extra factor for large x.'},
      ],
      hint:'Split the domain at one. In each part, keep whichever term in 1 + x gives the useful lower bound on the denominator.',
      solution:[
        {text:'For 0 < x ≤ 1 use 1 + x ≥ 1. For x ≥ 1 use 1 + x ≥ x.',math:String.raw`\int_0^1 x^{-1/2}\,dx=2,\qquad\int_1^\infty x^{-3/2}\,dx=2`},
        {text:'The integrand is nonnegative, so these two finite upper bounds prove convergence at both endpoints.'},
      ],
      check:'With x = u² the total becomes the integral of 2/(1 + u²) from zero to infinity. Its value π is below the combined bound of four.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'A cutting tool follows a vertical profile given below, where x and y are numerical coordinates in centimeters. The tool stays on the profile from x = 0 to x = π/3. Find its path length.',
      math:String.raw`y=\ln(\cos x)`,
      label:'Path length', unit:'cm', value:Math.log(2+Math.sqrt(3)), abs:0.002,
      slips:[
        {value:Math.log(2),feedback:'This is the magnitude of the vertical change. Include the horizontal motion in each length element.'},
        {value:Math.sqrt((Math.PI/3)**2+Math.log(2)**2),feedback:'This straight-line distance joins only the two endpoints. The tool follows the changing slope.'},
      ],
      hint:'Differentiate the logarithm, then simplify the square root in the arc-length integrand. Check the sign of the cosine over the interval.',
      solution:[
        {text:'The derivative is −tan x. The positive length factor reduces to sec x on this domain.',math:String.raw`L=\int_0^{\pi/3}\sqrt{1+\tan^2x}\,dx=\int_0^{\pi/3}\sec x\,dx`},
        {text:'Multiply by (sec x + tan x) over itself. The new numerator is the derivative of the denominator.',math:String.raw`L=[\ln(\sec x+\tan x)]_0^{\pi/3}=\ln(2+\sqrt3)\,\mathrm{cm}\approx 1.317\,\mathrm{cm}`},
      ],
      check:'The slope magnitude rises from zero to √3. A path length of about 1.317 cm exceeds the horizontal run and stays below twice that run.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Two vertical triangular windows share height H and maximum width b. Each reaches from the water surface to depth H. Window A has its horizontal base at the bottom. Window B has its horizontal base at the surface. The same water is still, and air at the free-surface pressure acts on each back face. Compare the magnitudes of the net horizontal forces.',
      correct:2,
      options:[
        {text:'A carries half the force on B.',feedback:'The lower part of A is wider. It presents more area to the larger pressures.'},
        {text:'A carries the same force as B.',feedback:'Equal area would suffice under uniform pressure. Water pressure varies with depth.'},
        {text:'A carries twice the force on B.',feedback:'The two areas match. The centroid of A lies twice as deep.'},
        {text:'A carries three times the force on B.',feedback:'Check the first moments of the full triangles. Peak pressure acts only at the lower edge.'},
      ],
      hint:'Use the same depth variable for both windows. One width grows linearly with depth while the other decreases.',
      solution:[
        {text:'At depth z the widths are bz/H and b(1 − z/H). Multiply by the gauge pressure and strip height.',math:String.raw`F_A=\rho g\frac bH\int_0^H z^2\,dz=\frac{\rho gbH^2}{3}`},
        {text:'For B, subtract the first triangle’s force from the force on the bounding rectangle.',math:String.raw`F_B=\rho gb\int_0^H z(1-z/H)\,dz=\frac{\rho gbH^2}{6}`},
        {text:'Cancel the common quantities.',math:String.raw`F_A/F_B=2`},
      ],
      check:'The two forces add to ρgbH²/2, the exact resultant on the rectangular opening formed by the complementary triangles.',
    }},
  ],
} satisfies Assessment
