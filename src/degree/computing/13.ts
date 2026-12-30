import figures from '../figures/computing/13'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'13', title:'Fitting a model and reading its residuals',
  question:'Can a force sensor pass through its calibration points and still produce biased readings in service?',
  goals:['Compute a straight-line fit with a free intercept and interpret the units of both coefficients.','Use signed residuals and a held-out reading to test the model.','Distinguish curvature, hysteresis and unequal scatter before revising a calibration.'],
  needs:['Algebra of a straight line and sample means','Python lists and paired iteration'],workshop:'12-03',
  sections:[
    s('Decide which way the instrument is being calibrated',
      t('A fixture applies reference displacements x in mm. A transducer reports force y in N. Suppose uncertainty in x is negligible relative to scatter in y, the readings are independent and their variances are similar. Fit the expected force as a function of the imposed displacement.'),
      t('Choose the intercept a and slope b that minimize the sum of squared vertical residuals. A positive residual means a measured force above the line. The intercept carries units of N and the slope carries N/mm.',String.raw`r_i=y_i-a-bx_i,\qquad S(a,b)=\sum_i r_i^2`),
      t('To see why the fit passes through the means, hold a trial slope fixed and form zᵢ = yᵢ − bxᵢ. Choosing the intercept is now a question about one constant. Split each difference into its deviation from the mean plus a common offset. The cross term vanishes because the deviations sum to zero.',String.raw`\sum_i(z_i-a)^2=\sum_i(z_i-\bar z)^2+n(\bar z-a)^2`),
      t('The last term has its unique minimum at a = z̄. After substituting that mean, the sum of squares is a quadratic in b. Its leading coefficient is the sum of squared deviations of x. When that coefficient is positive the stationary point is a minimum. The derivative calculation below gives the same result by varying one coefficient at a time.'),
      t('At a minimum, ∂S/∂a = −2Σrᵢ and ∂S/∂b = −2Σxᵢrᵢ must both vanish. The first condition puts the line through the mean point. Substitute a = ȳ − bx̄ into the second and subtract x̄Σrᵢ = 0 to obtain a centered product sum. A unique slope requires at least two distinct settings.',String.raw`b=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2},\qquad a=\bar y-b\bar x`)),
    s('Fit once, then examine each miss',
      py('These readings are in N at displacements of 0, 1, 2 and 3 mm. Predict the fitted intercept and slope in that order.',
`from statistics import mean
x, y = [0, 1, 2, 3], [2, 4, 8, 10]
mx, my = mean(x), mean(y)
cross = sum((xi-mx)*(yi-my) for xi, yi in zip(x,y))
spread = sum((xi-mx)**2 for xi in x)
b = cross/spread
a = my-b*mx
print(round(a, 2), round(b, 2))`,'1.8 2.8','The mean point is (1.5, 6). The centered products sum to 14 and the squared displacement deviations sum to 5. A zero denominator would mean there was no spread in the imposed settings.'),
      py('Recover the signed residuals in order of increasing displacement. Look for a persistent sign or a repeating pattern.',
`x, y = [0, 1, 2, 3], [2, 4, 8, 10]
residual = [yi - (1.8 + 2.8*xi)
            for xi, yi in zip(x, y)]
print([round(r, 2) for r in residual])`,'[0.2, -0.6, 0.6, -0.2]','They sum to zero. A positive and negative miss can cancel even if neither is acceptably small. Here the sum of squares is 0.8 N².'),
      t('Root mean square error on these four fitted observations is √(0.8/4) ≈ 0.447 N. An estimate of the noise standard deviation under the straight-line assumptions instead uses two remaining degrees of freedom, giving √(0.8/2) ≈ 0.632 N. Name the denominator when reporting either number.')),
    s('Reserve a check before fitting',
      t('Keep an independent calibration run separate while choosing the model. A sequence of positive, negative and positive residuals across the range can suggest curvature. A systematic difference between loading and unloading at the same setting suggests path dependence. Plot or tabulate both displacement order and acquisition order.'),
      t('Suppose three candidate lines were fitted using the same training run. An engineer chooses the line with the smallest maximum miss on a second run. That second run now informs the choice. Keep its record for comparison, freeze the choice and use a new run to check how well the selected line predicts.'),
      t('The prediction target matters. Rearranging a force-on-displacement line may be useful for inverse calibration, but it does not generally give the least-squares fit of displacement on force. If both reference and response are noisy, reconsider the error model.'))
  ],
  worked:[
    ex('A fit with a zero shift','At 0, 2 and 4 mm, measured forces are 1, 4 and 9 N. Fit a line with an intercept.',[
      t('The means are 2 mm and 14/3 N. Only the outer points contribute to the centered product sum, which equals 16 N·mm. The squared spread is 8 mm².'),
      t('The slope is 2 N/mm. The intercept is 14/3 − 4 = 2/3 N. The residuals are 1/3, −2/3 and 1/3 N.')],
      'The residuals sum to zero. Their bowl-shaped pattern is a reason to collect more data.'),
    ex('A held-out point','Using y = 1.8 + 2.8x with x in mm and y in N, evaluate a separate 2.5 mm reading of 9.3 N against a ±0.4 N criterion.',[
      t('The predicted force is 1.8 + 2.8 × 2.5 = 8.8 N. The actual reading is 0.5 N higher.'),
      t('That point misses the stated criterion by 0.1 N. Preserve it as a failed check if you later revise the model.')],
      'Adding it to the fitting data changes its role. Reserve a fresh validation reading for the revision.'),
    ex('What a fixed intercept costs','Fit y = bx to x = [1, 2] mm and y = [3, 5] N. Compare with a free-intercept fit.',[
      t('With a fixed zero, b = Σxy/Σx² = 13/5 = 2.6 N/mm. The residuals are +0.4 and −0.2 N.'),
      t('A free line passes through both readings with intercept 1 N and slope 2 N/mm. Two points give no residual degrees of freedom for that fit.')],
      'A perfect fit to two points gives no independent evidence that the response is linear.')
  ],
  practice:[
    num('An ordinary unweighted least-squares line with a fitted intercept has slope 3 N/mm. The data means are 4 mm and 14 N. Find the intercept.','Intercept','N',2,.001,'The fitted line includes the point of sample means.',[t('With a fitted intercept, the residuals must sum to zero. Otherwise shifting the line by their mean reduces the squared error. Pass the line through the mean point to obtain the intercept 14 − 3 × 4 = 2 N.')],'Use the slope in the same length unit as the mean.'),
    num('A calibration predicts 18.6 N at a check setting. The measured value is 17.9 N. Compute the signed residual using the convention in this lesson.','Residual','N',-.7,.001,'Subtract prediction from observation.',[t('Use measured minus predicted. The signed residual is 17.9 − 18.6 = −0.7 N.')],'A negative value puts the point below the line.',[[.7,'This is the magnitude. Retain the sign of the miss.']]),
    num('Four reserved force readings have residuals of 1, −1, 3 and −3 N. Compute the root mean squared prediction error.','RMSE','N',Math.sqrt(5),.001,'Average the squares of the four misses.',[t('The squared sum is 20 N². Divide by 4 and take the square root to obtain √5 ≈ 2.236 N.')],'The mean signed residual is zero despite this scatter.'),
    decide('With the same force reference, readings during loading are consistently higher than those during unloading at every tested reference. Which check is most informative next?',[
      ['Fit the mean of both sweeps at each load.','That hides the separation between branches.'],['Repeat paired sweeps at the same loads.','This measures whether the direction effect repeats.'],['Fit one trend constrained through zero.','A single intercept cannot describe two repeatable values at the same reference.']],1,'Retain the direction of approach as part of each record.',[t('Repeatability within each direction and the difference between directions are separate questions. Control time and temperature to test for drift as well.')],'One cycle cannot separate hysteresis from time-dependent drift.')
  ],
  assignment:assignment('Decide whether a straight line is adequate','Treat the listed decimal readings as exact for this exercise. Reference displacements [0, 1, 2, 3, 4] mm yield forces [2, 4, 5, 8, 11] N. A separate run at [0.5, 2.5, 3.5] mm gives [3.0, 6.6, 9.4] N. The stated criterion is an absolute residual no greater than 0.5 N at each reserved setting.',[
    'Implement a fit that rejects mismatched inputs, nonfinite readings and zero displacement spread. Return the coefficients with units.',
    'Tabulate signed residuals for the original and reserved runs separately. Compute training and reserved RMSE with the number of observations as denominator.',
    'Report each acceptance decision and identify a useful next experiment before extending the calibration beyond 4 mm.'
  ],[
    t('The means are 2 mm and 6 N. The centered product sum is 22 N·mm, the spread 10 mm², the slope 2.2 N/mm and the intercept 1.6 N.'),
    t('Training residuals are 0.4, 0.2, −1.0, −0.2 and 0.6 N. Their squared sum is 1.60 N² and RMSE is about 0.566 N. Reserved residuals are +0.3, −0.5 and +0.1 N. Their RMSE is about 0.342 N.'),
    t('Every reserved check passes, with the middle point exactly on the inclusive limit. Preserve sufficient precision at that boundary. The training misses justify repeated settings near 2 mm and additional reference observations at the high end before extrapolation.'),
    py('Here is one way to validate the two columns and fit the training observations. Keep the reserved observations separate until the model has been fixed.',
`from math import fsum, isfinite

def fit(x_mm, y_n):
    if len(x_mm) != len(y_n) or len(x_mm) < 2:
        raise ValueError("Need matching columns")
    if not all(isfinite(v) for v in [*x_mm, *y_n]):
        raise ValueError("Nonfinite reading")
    n = len(x_mm)
    mx, my = fsum(x_mm)/n, fsum(y_n)/n
    spread = fsum((x-mx)**2 for x in x_mm)
    if spread == 0:
        raise ValueError("Need distinct settings")
    cross = fsum((x-mx)*(y-my) for x,y in zip(x_mm, y_n))
    b = cross/spread
    return my-b*mx, b

a_n, b_n_mm = fit([0,1,2,3,4], [2,4,5,8,11])
held = [(0.5,3.0), (2.5,6.6), (3.5,9.4)]
print([round(y-a_n-b_n_mm*x, 3) for x,y in held])`,'[0.3, -0.5, 0.1]','Rounding is for display only. The borderline check can be verified directly with exact tenths of a newton. A prediction of 71 tenths against 66 tenths leaves exactly −5 tenths.')
  ]),
  readings:[fnc('Fitting functions','python/fitting','Distinguish the design matrix, observations and predicted responses.'),library('Averages and measures of spread','statistics','Check which functions treat a sample as a whole population and which adjust a denominator.')]
} satisfies Week
