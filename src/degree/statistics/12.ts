import figures from '../figures/statistics/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Multiple regression and model checks',

  question:
    'A drill wear model predicts less wear with coolant, but the apparent benefit changes with spindle speed. How do you test that interaction and check the prediction on settings the model has never seen?',
  goals: [
    'Interpret multiple regression coefficients at fixed values of the other predictors.',
    'Diagnose rank loss and the effect of strongly correlated predictors on coefficient precision.',
    'Compare nested fits, interpret an interaction and verify a locked model on independent records.',
  ],
  needs: [
    'Fit a simple least-squares line and calculate residual variation.',
    'Solve two simultaneous linear equations and use a supplied test cutoff.',
  ],
  sections: [
    {
      title: 'Hold other predictors fixed',
      steps: [
        {
          text: 'For a response y and two numerical inputs x and z, the additive linear model specifies a conditional mean. Its x coefficient measures the predicted change per unit x with z held fixed. A marginal slope from y versus x alone can include the effect of z if x and z vary together.',
          math: String.raw`E[Y\mid x,z]=\beta_0+\beta_1 x+\beta_2 z`,
        },
        {
          text: 'Centering inputs puts the intercept at a representative operating point. Scaling by a specified increment gives a slope per increment. Write down the physical transformation so the fitted relation can be evaluated at the correct settings.',
        },
        {
          text: 'For centered inputs define Sxy as the sum of products of centered x and y, and similarly for each pair. Differentiating the sum of squared residuals with respect to the two slopes gives the coupled equations below.',
          math: String.raw`\begin{aligned}S_{xx}b_1+S_{xz}b_2&=S_{xy}\\S_{xz}b_1+S_{zz}b_2&=S_{zy}\end{aligned}`,
        },
        {
          text: 'If the predictor columns are orthogonal after centering and neither column is constant, Sxz = 0 and the slopes separate. In general, solving for b₁ gives (SxySzz − SzySxz)/(SxxSzz − Sxz²) when the determinant is positive. With many predictors use a numerically stable least-squares solver, retain the design columns and examine rank before interpreting individual coefficients.',
        },
      ],
    },
    {
      title: 'Distinguish interaction from duplicated information',
      steps: [
        {
          text: 'A product term allows the x slope to change with z. Keep the main terms when fitting their interaction so the interpretation remains consistent if the coding origin changes.',
          math: String.raw`\hat y=b_0+b_1x+b_2z+b_3xz,\quad \frac{\partial\hat y}{\partial x}=b_1+b_3z`,
        },
        {
          text: 'For a two-level factor coded −1 and +1, the predicted high-minus-low contrast spans two coded units. At fixed z the x contrast is 2(b₁ + b₃z). A single main coefficient cannot describe both settings if b₃ differs from zero.',
        },
        {
          text: 'For an intercept, x, z and xz at all four combinations of −1 and +1 with equal replication, multiply the two main columns row by row to obtain the interaction column. Every pair of different columns has zero dot product. Each column has squared length n. The normal equations therefore give the coefficient of any column c directly.',
          math: String.raw`\hat b_c=\frac{\sum_i c_i y_i}{n}`,
        },
        {
          text: 'In order (−,−), (+,−), (−,+), (+,+), take responses 10, 16, 8 and 18 N. The product column is (+,−,−,+). Its coefficient is (10 − 16 − 8 + 18)/4 = 1 N. The fitted intercept is 13 N and the x and z coefficients are 4 and 0 N. These four observations determine the four coefficients exactly, leaving no independent residual degrees of freedom.',
        },
        {
          text: 'If one predictor is a linear combination of the others and the intercept, separate coefficients cannot be identified. Strong but imperfect correlation makes the determinant SxxSzz − Sxz² small relative to SxxSzz, amplifying coefficient uncertainty even if predictions near the observed combinations remain precise.',
        },
        {
          text: 'Predict the two contrasts from this fitted interaction. Each result uses the same change in x, at a different z.',
          program: {
            source: `def fit(x, z):
    return 20 + 3*x - z + 2*x*z
changes = [fit(1,z)-fit(-1,z) for z in (-1,1)]
print(changes)`,
            output: '[2, 10]',
            explain:
              'The slope is 3 + 2z. Multiplication by the two-unit change in x gives contrasts of two and ten.',
          },
        },
      ],
    },
    {
      title: 'Challenge a fitted model',
      steps: [
        {
          text: 'Adding terms can only reduce or preserve the training residual sum of squares. A nested comparison asks whether the reduction is large relative to remaining scatter. Let the full design have rank p including its intercept, with n > p observations. The reduced design spans a subspace of rank p − q. Count independent columns when finding q. Dropping a duplicated term can leave the rank unchanged and supplies no such test.',
        },
        {
          text: 'Under independent normal errors with common variance and the reduced model as null, compare the statistic below with an F reference at q and n − p degrees of freedom. Use exactly the same observations in both fits.',
          math: String.raw`F=\frac{(\mathrm{SSE}_{R}-\mathrm{SSE}_{F})/q}{\mathrm{SSE}_{F}/(n-p)}`,
        },
        {
          text: 'Dropping one column orthogonal to all retained columns leaves their fitted coefficients unchanged. Its fitted contribution moves into the residual. Because the original residual is orthogonal to the dropped column, the increase in residual sum of squares is the column’s squared length times its squared coefficient. Unequal replication can destroy this shortcut. Use the two actual fits when orthogonality fails.',
        },
        {
          text: 'Inspect residual patterns, unusual predictor combinations and dependence on run order. A high-leverage point is unusual in the predictor space. Investigate how much its inclusion changes the fit before deciding whether it is influential.',
        },
        {
          text: 'Set aside independent records before selecting terms. Keep records from the same physical batch together when batch effects can persist. Lock the model, calculate prediction errors on the held-out records and report both their mean and root mean square. Repeated tuning on that set turns it into development data.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recover a conditional slope',
      prompt:
        'For centered dimensionless predictors, Sxx = Szz = 10 and Sxz = 8. The centered cross-products with load are Sxy = 14 N and Szy = 4 N. Find the two fitted slopes and compare the z coefficient with its single-predictor value.',
      steps: [
        {
          text: 'The two equations are 10b₁ + 8b₂ = 14 and 8b₁ + 10b₂ = 4. The determinant is 100 − 64 = 36.',
        },
        { text: 'Solving gives b₁ = (140 − 32)/36 = 3 N and b₂ = (40 − 112)/36 = −2 N per coded unit.' },
        {
          text: 'Regressing on z alone would give 4/10 = +0.4 N per coded unit. The correlated x input changes the marginal association.',
        },
      ],
      check:
        'Substitution gives 30 − 16 = 14 and 24 − 20 = 4. Neither slope automatically identifies a causal effect.',
    },
    {
      title: 'Check an added pair of terms',
      prompt:
        'A reduced regression leaves SSE = 110 N². A full model adds two terms and leaves 60 N² on the same 20 observations. The full fit uses five coefficients including the intercept. Use the 5% F cutoff 3.682 for 2 and 15 degrees of freedom under the normal model.',
      steps: [
        {
          text: 'The reduction per additional term is (110 − 60)/2 = 25 N². The full residual mean square is 60/(20 − 5) = 4 N².',
        },
        {
          text: 'The ratio is F = 25/4 = 6.25. It exceeds 3.682, supporting the pair as a group under the stated assumptions.',
        },
      ],
      check:
        'A group test does not establish that each individual coefficient differs from zero or that the model predicts fresh records well.',
    },
    {
      title: 'Measure a hidden prediction bias',
      prompt:
        'On four independent held-out records the errors, observed minus predicted, are 2, 1, 3 and 2 μm. Calculate mean prediction error and root mean squared error.',
      steps: [
        {
          text: 'The mean is 8/4 = 2 μm. Positive errors mean the fit underestimated every one of these observations.',
        },
        {
          text: 'The squared errors sum to 18 μm². Divide by four validation records and take the square root, giving RMSE ≈ 2.121 μm.',
        },
      ],
      check:
        'The RMSE is at least as large as the absolute mean error. Here much of the error is in a common direction.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'High-minus-low contrast',
      unit: 'N',
      value: 6,
      abs: 0.005,
      slips: [
        { value: 3, feedback: 'That is the slope at z = 1. The change from −1 to +1 spans two coded units.' },
      ],
      prompt:
        'The fitted force in N is 30 + 5x + 2z − 2xz for coded inputs. Find the predicted change from x = −1 to x = +1 at z = +1.',
      hint: 'Insert the fixed z value first and subtract the two fitted responses.',
      solution: [
        { text: 'At z = 1 the fit is 32 + 3x. Its two predictions are 29 and 35 N, giving a 6 N increase.' },
      ],
      check: 'At z = −1 the slope would differ, so the conditioning value matters.',
    },
    {
      kind: 'choice',
      prompt:
        'A regression includes an intercept and two predictors representing the same length in metres and in millimetres. What identification problem follows?',
      hint: 'Express one predictor column as a multiple of another.',
      options: [
        {
          text: 'The new predictor doubles the sample count.',
          feedback: 'A new column supplies no new observations.',
        },
        {
          text: 'The separate slopes are not identifiable.',
          feedback: 'The second predictor is exactly 1000 times the first, giving redundant columns.',
        },
        {
          text: 'The extra predictor guarantees better predictions.',
          feedback: 'Duplicated measurements provide no independent variation.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Many pairs of coefficients give the same combined effect. Retain one length column and record its units.',
        },
      ],
      check:
        'Changing the coefficient of the meter column by +1000 and the millimeter column by −1 leaves the fitted response unchanged.',
    },
    {
      kind: 'number',
      label: 'Partial F statistic',
      unit: '',
      value: 8,
      abs: 0.0005,
      slips: [
        {
          value: 16,
          feedback:
            'The added terms remove sixteen squared units in total. Divide the reduction by their two degrees of freedom first.',
        },
      ],
      prompt:
        'Two nested fits on the same 14 records have reduced SSE = 26 and full SSE = 10 in squared response units. The full model has four coefficients and adds two to the reduced model. Compute the partial F statistic.',
      hint: 'Compare the extra sum of squares per added term with the full residual mean square.',
      solution: [
        { text: 'The numerator is (26 − 10)/2 = 8. The denominator is 10/(14 − 4) = 1. The ratio is 8.' },
      ],
      check: 'The F ratio is dimensionless, with 2 and 10 degrees of freedom.',
    },
    {
      kind: 'choice',
      prompt:
        'A model must predict wear on future batches. Several records come from each batch and share its material properties. Which validation design best tests this claim?',
      hint: 'Keep correlated observations together when setting a test boundary.',
      options: [
        {
          text: 'Randomly split individual rows so every batch occurs in both subsets.',
          feedback: 'Related records can share batch information across the split.',
        },
        {
          text: 'Select the lowest-error rows after fitting and call them a validation set.',
          feedback: 'Choosing by achieved error biases the validation estimate.',
        },
        {
          text: 'Hold out complete independently produced batches before choosing the model.',
          feedback: 'This checks transfer to batches that contributed no data to fitting or term selection.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Choose complete test batches in advance and represent the expected operating conditions. Freeze the model before evaluating them.',
        },
      ],
      check: 'Performance on familiar batches and on new batches can differ substantially.',
    },
    {
      kind: 'number',
      label: 'Validation RMSE',
      unit: 'μm',
      value: Math.sqrt(10),
      abs: 0.00055,
      slips: [
        {
          value: 10,
          feedback: 'That is the mean squared error. Take its square root to return to micrometers.',
        },
      ],
      prompt:
        'On two held-out measurements, signed errors are +2 μm and −4 μm. Compute RMSE to three decimal places.',
      hint: 'Square both errors before averaging.',
      solution: [{ text: 'The mean square is (4 + 16)/2 = 10 μm². RMSE is √10 ≈ 3.162 μm.' }],
      check: 'The two signs cannot cancel after squaring.',
    },
  ],
  assignment: {
    title: 'Test a drill wear interaction on reserved cuts',
    brief:
      'Use coded speed x = (rpm − 1200)/200 and coolant z = −1 or +1. Independent training cuts give wear in μm at (x,z) as (−1,−1) 31,33, (+1,−1) 35,37, (−1,+1) 21,23 and (+1,+1) 33,35. Assume common normal error variance. Reserve independent 1200 rpm observations of 38 μm at z = −1 and 32 μm at z = +1. Set an absolute prediction error limit of 2 μm on each reserved cut.',
    deliverables: [
      'Fit 1, x, z and xz using the orthogonal coded columns. Interpret the two speed contrasts.',
      'Test the interaction against the additive model with F critical value 7.709 at 1 and 4 degrees of freedom.',
      'Lock the fit and assess the two held-out predictions. Recommend a follow-up without treating these same cuts as fresh evidence a second time.',
    ],
    review: [
      {
        text: 'Each coefficient is the mean of response times its coded column because the columns are mutually orthogonal and each squared norm is eight. The fitted wear is 31 + 4x − 3z + 2xz μm. The speed increase changes predicted wear by 4 μm at z = −1 and 12 μm at z = +1.',
      },
      {
        text: 'Full-model residuals are ±1 μm, so SSE = 8 μm². Removing the interaction adds 8·2² = 32 μm². The F statistic is 32/(8/4) = 16, above 7.709.',
      },
      {
        text: 'At x = 0 the fit predicts 34 and 28 μm. Both errors are +4 μm, missing the tolerance. The interaction improved the endpoint fit, but both center checks failed. In the training cuts x² is always one, so a quadratic speed term cannot be distinguished from the intercept there. The two missed predictions alone cannot isolate curvature from a common change in conditions. Add randomized intermediate speeds and consider curvature, then use new validation cuts.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State STAT 501 · Multiple Linear Regression',
      url: 'https://online.stat.psu.edu/stat501/Lesson05',
      lookFor: 'Read the interpretation of a partial slope with other predictors held constant.',
    },
    {
      title: 'Penn State STAT 501 · MLR Estimation, Prediction & Model Assumptions',
      url: 'https://online.stat.psu.edu/stat501/Lesson07',
      lookFor:
        'Compare estimation and prediction in a multiple regression model and examine its error assumptions.',
    },
    {
      title: 'NIST · Testing for missing terms',
      url: 'https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd446.htm',
      lookFor: 'Look for evidence that the selected functional form has left structure in the residuals.',
    },
  ],
} satisfies Week
