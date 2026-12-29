import figures from '../figures/computing/08'
import {withWords} from '../unitWords'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'08', title:'Floating-point arithmetic and tests',
  question:'Two ways of calculating a thin ring’s area agree on paper. Why might the code return zero for only one of them?',
  goals:['Explain how finite precision changes addition, equality and subtraction.','Choose a comparison tolerance with the correct units and test it near zero.','Use algebra and independent checks to avoid cancellation.'],
  needs:['Algebraic factoring and absolute value','Python arithmetic and functions'],workshop:'12-03',
  sections:[
    s('The stored number and the printed number',
      t('A finite binary fraction is a sum of powers of two. One half and one eighth have exact finite representations. One tenth repeats in binary. A typical Python float stores a nearby number, with a spacing that grows as the magnitude grows.'),
      py('Compare the stored sum to the separately rounded constant. This example assumes the usual binary64 arithmetic with rounding to nearest.',
`x = 0.1 + 0.2
print(x, x == 0.3)`,'0.30000000000000004 False','A short decimal label can conceal a small difference. The result depends on how the two values were formed.'),
      t('Control the digits shown to a reader separately from the internal calculation. Rounding intermediate dimensions before squaring or subtracting can discard information that the final result needs.')),
    s('Choose the comparison scale',
      t('An absolute tolerance has the unit of the quantity being compared. A relative tolerance is dimensionless. For example, two predictions of a reaction might agree to 0.1% of their larger magnitude. When both should be near zero, a small absolute tolerance in newtons may make more sense.'),
      t('Python’s isclose uses the larger allowance below for finite inputs and nonnegative tolerances, with relative tolerance smaller than one.',String.raw`|a-b|\le\max\{r\max(|a|,|b|),\,A\}`),
      py('Two calculated forces should cancel. The residual is expressed in newtons. The engineering check allows an absolute roundoff budget of one millionth of a newton here.',
`from math import isclose
r = 2e-8
relative = isclose(r, 0.0, rel_tol=1e-3)
absolute = isclose(r, 0.0, rel_tol=0, abs_tol=1e-6)
print(relative, absolute)`,'False True','The first allowance is only 2e−11 N. The second is 1e−6 N. The numerical budget has to be justified separately from any physical acceptance limit.')),
    s('Preserve the small dimension',
      t('A specification can name a fixed reference instead of using Python’s symmetric comparison. Compare a reading of 105.2 g to a reference of 100 g with 5% relative tolerance and no absolute allowance. The difference of 5.2 g fails the reference rule and passes the symmetric rule.',String.raw`0.05(100)=5.00\ \mathrm g,\qquad 0.05(105.2)=5.26\ \mathrm g`),
      t('Write the chosen scale alongside each test case. If a design names one calibrated reference, swapping the two arguments can change which result is allowed.'),
      t('An annulus with outer radius R + h and inner radius R has area π times a small difference of two large squares when h is small. If R and h are known separately, factor before computing. This keeps the thickness in the expression as a multiplier.',String.raw`A=\pi[(R+h)^2-R^2]=\pi h(2R+h)`),
      t('An accumulator can lose a small correction before the next term arrives. In binary64 the spacing above 2⁵⁴ is 4. Adding 1 there and rounding to nearest returns 2⁵⁴. Subtracting 2⁵⁴ then gives zero. Cancel the two large terms first and the result is 1. Specify the operation order when reproducing a trace. A library summation routine can use a different order.'),
      t('If a measuring system already rounded both radii to the same value, the thickness is lost. Factoring two identical readings cannot restore it. The distinction between poor input resolution and an unstable calculation changes how you fix the problem.'))
  ],
  worked:[
    ex('The ring that disappears','For a binary64 stress test set R = 1e16 and h = 1.0 in consistent length units. Compare direct and factored ring areas. Then try R = 10**16 and h = 1 in Python.',[
      t('The neighboring representable values at this scale are two units apart. Under round-to-nearest with ties to even, adding one to R rounds back to R. The direct difference of the squares vanishes.'),
      t('Using h independently gives an area close to 2π × 10¹⁶. The small additive h² term may be lost, yet the leading area survives.'),
    py('Compare areas divided by π to isolate the arithmetic that happens before any multiplication by a floating constant.',
`R, h = 1e16, 1.0
direct = (R+h)**2 - R**2
factored = h*(2*R+h)
R, h = 10**16, 1
integer = (R+h)**2 - R**2
print(direct, factored, integer)`,'0.0 2e+16 20000000000000001','With integer inputs the direct formula keeps every digit. The floating version of the factored formula keeps the leading term even when the unit contribution is too small to represent.')],
      'An independent thin-ring estimate is circumference times thickness. This is an arithmetic stress test, far outside ordinary drawing tolerances.'),
    ex('Change units without changing a test','A solver permits a residual displacement of 0.0002 m. A second implementation computes displacement in mm. Which tolerance represents the same test?',[
      t('Multiply the absolute tolerance by 1000 for 0.2 mm. A relative tolerance of 0.001 remains 0.001.'),
      t('Test 0.19 and 0.21 mm. The first should be inside and the second outside a pure absolute bound.')],
      'Measure the distance from zero in the same unit system as the allowance.'),
    ex('An unstable short difference','A lengthening calculation uses √(1 + x) − 1 for very small positive x. Rewrite it.',[
      t('Multiply numerator and denominator by the conjugate.',String.raw`\sqrt{1+x}-1=\frac{x}{\sqrt{1+x}+1}`),
      t('With x = 10⁻¹² the denominator is close to 2, so the answer should be close to 5 × 10⁻¹³. Keeping x explicit avoids subtracting two numbers near one.')],
      'The derivative of the square root at one is one half, agreeing with this estimate.')
  ],
  practice:[
    num('A numerical comparator uses an absolute tolerance of 0.08 N and a relative tolerance of 0.002. The larger of two force magnitudes is 75 N. What is the larger permitted difference?','Allowance','N',.15,.0001,'Take the larger of two allowances in newtons.',[t('The relative allowance is 75 × 0.002 = 0.15 N. It exceeds 0.08 N.')],'Adding the allowances would define a different comparison.'),
    decide('A clearance near its 0.010 mm limit must be resolved using two dimensions recorded to 0.1 mm. Which change would supply more measurement information?',[
      ['Display the two readings to eight more places.','Formatting cannot recreate data the instrument discarded.'],['Remeasure to a sufficiently small error bound.','The original dimensions can no longer resolve the clearance at the required scale.'],['Store the original values in metres instead.','A different unit carries the same lost information.']],1,'Identify the stage where the digits disappeared.',[t('The problem occurs before the arithmetic. Assess the measuring system and reacquire the critical dimension.')],'A calibration check needs a reference that resolves the relevant change.'),
    num('A thin sleeve has a 40 mm inner radius and a 0.03 mm radial thickness. Use the factored expression to find its material cross-sectional area.','Area','mm²',Math.PI*.03*80.03,.0001,'Keep the radial thickness as a separate input.',[t('The material area is π × 0.03 × (80 + 0.03), about 7.54265 mm².')],'The leading thin-ring estimate 2πRh is just below the full area.'),
    withWords(num('A check against zero permits an absolute difference of 5 × 10⁻⁵ m. Express that allowance in micrometers.','Absolute allowance','μm',50,.0001,'One meter contains one million micrometers.',[t('Multiply the value in meters by 10⁶ to get 50 μm.')],'This is also 0.05 mm.'))
  ],
  assignment:assignment('A regression suite for a washer model','A program receives the bore radius and positive radial thickness in millimeters. It must return material area in mm². A previous version rounded both radii to tenths of a millimeter before subtracting their squared values.',[
    'Implement direct and factored expressions. Reproduce the behavior of the previous version for R = 20 and h = 0.02 mm.',
    'Test a known value, scaling by a factor of ten, a zero-radius disk and an invalid negative thickness.',
    'Distinguish an implementation defect from a measurement limitation. Explain how you would choose the absolute tolerance for the regression tests.'
  ],[
    t('The rounded radii coincide. The correct area is π × 0.02 × 40.02, about 2.51453 mm². Even ordinary precision suffices when the inputs are retained.'),
    t('Multiplying both lengths by ten multiplies area by 100. At R = 0 the area is πh². Require a finite radius at least zero and a finite thickness strictly above zero. Test h = 0 as well as h < 0 before evaluating either formula.'),
    t('Use high-precision reference arithmetic on the original decimal inputs. Set a numerical budget below the decision margin. Report gauge uncertainty separately from the regression tolerance.')
  ]),
  readings:[pythonDoc('Floating-point arithmetic','floatingpoint','Check which displayed decimal strings can represent the same stored float.'),library('isclose and fsum','math','Check the comparison against zero and the behavior of a sum with cancellation.'),fnc('Problems and conditioning','conditioning','Separate sensitivity to input error from error introduced by the algorithm.')]
} satisfies Week
