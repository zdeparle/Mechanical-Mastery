import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 1,
    start: {
      prompt: 'The torque is constant. What work belongs to a single complete shaft turn?',
      options: [
        {text: 'Torque multiplied by 2π.', feedback: 'The angle swept in one turn is 2π radians. Constant torque times this angle is the work transferred.'},
        {text: 'Torque multiplied by the turn duration.', feedback: 'Torque times time gives angular impulse. Work instead accumulates over rotation.'},
        {text: 'Torque multiplied by 360.', feedback: 'That uses the numerical angle in degrees. The N·m work relation uses radians.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A routine converts rpm to turns per second, then multiplies directly by 7.8. What would you expect relative to the rough power estimate?',
      options: [
        {text: 'About sixty times too high.', feedback: 'Division by sixty has already converted the time base. The remaining error is angular.'},
        {text: 'About the same, within rounding.', feedback: 'A torque of 7.8 N·m represents 7.8 J per radian. A complete turn delivers several times as much.'},
        {text: 'About a factor of 2π too low.', feedback: 'The routine counts a full turn as one radian. Multiply turns per second by 2π before applying the torque.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'Three readings create two straight segments. Which record belongs to the second segment?',
      options: [
        {text: 'From 0 to 0.05 s, a change of 0.36 m.', feedback: 'Those are the first and last readings. Their difference spans the full record.'},
        {text: 'From 0 to 0.01 s, a change of 0.12 m.', feedback: 'This is the first segment. The shared middle reading is its end and the next segment’s start.'},
        {text: 'From 0.01 to 0.05 s, a change of 0.24 m.', feedback: 'Use neighboring records for both position and time differences. The interval starts at 0.12 m.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Without evaluating the final mean, where should it lie compared with the two interval speeds?',
      options: [
        {text: 'Exactly halfway between 6 and 12 m/s.', feedback: 'An arithmetic mean gives each speed equal time, but these segments have different durations.'},
        {text: 'Closer to 6 m/s than to 12 m/s.', feedback: 'Four fifths of the elapsed time belongs to the slower segment, which therefore has more weight.'},
        {text: 'Closer to 12 m/s than to 6 m/s.', feedback: 'The higher speed applies for only 0.01 s. The short duration limits its contribution to total distance.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Which comparison by itself proves that every possible true dimension exceeds the inclusive upper limit?',
      options: [
        {text: 'The reading is above the upper drawing limit.', feedback: 'The central reading alone ignores the possibility that the gauge reads high.'},
        {text: 'The lower possible dimension is strictly above the limit.', feedback: 'Even the smallest compatible part must violate the inclusive band to establish this failure.'},
        {text: 'The upper possible dimension is at least the limit.', feedback: 'That checks the largest possibility. The interval can still include allowable dimensions.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'What extra check would establish a definite pass for a reading whose lower bound lies exactly at the upper specification?',
      options: [
        {text: 'Verify that the upper possible dimension stays at or below that same limit.', feedback: 'The entire interval would then fit. Any positive interval width extending upward prevents this conclusion.'},
        {text: 'Verify that the reading rounds to the permitted boundary.', feedback: 'Rounding the displayed center does not tighten the physical measurement bound.'},
        {text: 'Verify that the nominal gauge bias is zero.', feedback: 'A zero nominal bias can coexist with a nonzero error interval. The upper compatible value still matters.'},
      ],
      correct: 0,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'For a linear spring, the update applies only α times the full balance correction. What does lowering α do at a fixed force imbalance?',
      options: [
        {text: 'It reduces the displacement needed to reach balance.', feedback: 'The physical correction is set by the spring rate and force shortfall. Relaxation changes the algorithm.'},
        {text: 'It increases the motion applied in one update.', feedback: 'The update multiplies the full correction by α. A smaller multiplier moves less.'},
        {text: 'It shrinks the step even when the physical error is unchanged.', feedback: 'A tiny step can come from deliberate under-relaxation. Check the force residual separately.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The proposed motion is 0.00025 mm. How much force imbalance can this one update remove?',
      options: [
        {text: '0.00025 N', feedback: 'The quoted step is a displacement. Multiply by the spring rate to obtain a force change.'},
        {text: '0.025 N', feedback: 'At 100 N per millimeter the spring changes force by 100 × 0.00025 N.'},
        {text: '25 N', feedback: 'Removing the full shortfall in one update would require 0.25 mm of movement, a thousand times the proposed step.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'A Python helper is meant to supply pressure in Pa to other calculations. Which small test checks that contract directly?',
      options: [
        {text: 'Inspect the digits shown on the screen.', feedback: 'Printed digits can be correct while the caller receives a different object or no number.'},
        {text: 'Check the returned value in Pa for a known case.', feedback: 'A caller needs the quantity itself. A known case also checks whether the scale corresponds to pascals.'},
        {text: 'Count the number of lines the helper prints.', feedback: 'Line count tests formatting behavior. It says little about the value available for arithmetic.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the caller needs force from 250 kPa acting uniformly over 0.004 m². What input pair fits a numerical routine that expects Pa and m²?',
      options: [
        {text: '250 and 0.004', feedback: 'The pressure entry still counts kilopascals. The routine would underestimate force by a factor of 1000.'},
        {text: '250000 and 4', feedback: 'The pressure conversion is right but the second number changes the area from 0.004 to 4 m².'},
        {text: '250000 and 0.004', feedback: 'The pressure now uses pascals and the area already uses square meters. Their product has units of newtons.'},
      ],
      correct: 2,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'Use straight-line interpolation between exact samples and a bound on the magnitude of the second derivative. Where does the standard two-endpoint error bound peak?',
      options: [
        {text: 'Halfway between the samples.', feedback: 'The product of distances from the two endpoints is greatest at the midpoint for fixed total spacing.'},
        {text: 'At either sample location.', feedback: 'The interpolant exactly meets each supplied endpoint. The interpolation part of the error vanishes there.'},
        {text: 'At one quarter of the spacing from the left.', feedback: 'The two distances are unequal at that point. Their product grows as they approach equality.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the allocated curvature error falls from 0.4 to 0.1 kPa, how does the largest permitted spacing change?',
      options: [
        {text: 'It falls to one quarter.', feedback: 'That would follow a bound proportional to spacing. The stated term contains spacing squared.'},
        {text: 'It falls to one half.', feedback: 'Quartering the allowed error requires halving h because the curvature contribution scales as h².'},
        {text: 'It doubles.', feedback: 'A tighter tolerance requires smaller intervals for the same curvature bound.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'A program pairs the second force reading with the second speed reading. Which defect would that introduce in this record?',
      options: [
        {text: 'It would compare measurements with different units.', feedback: 'Force and speed naturally have different units. Their product can still carry a clear physical meaning.'},
        {text: 'It would require speed outside the recorded interval.', feedback: 'The required 10 ms lies between 6 and 18 ms, so a bracket already exists.'},
        {text: 'It would pair events separated by 8 ms.', feedback: 'The second force timestamp is 10 ms and the second speed timestamp is 18 ms. Equal row numbers do not align these channels.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the 18 ms reading were missing and 6 ms were the only motion record. What would remain possible at 10 ms?',
      options: [
        {text: 'A prediction would require an additional assumption or another speed reading.', feedback: 'One point does not determine the slope of a linear function. A second observation or a specified slope is needed.'},
        {text: 'Use 1.2 m/s because linear speed implies constant speed.', feedback: 'Constant speed is one linear model among many through the 6 ms reading.'},
        {text: 'Use zero because there is no sample at 10 ms.', feedback: 'Missing data provide no measurement of rest. Replacing a missing speed by zero can erase real power.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'Take R as the inner radius and h as the radial thickness. Which exact expression for area divided by π keeps thickness as a separate input?',
      options: [
        {text: 'h(2R − h)', feedback: 'That expression treats R as the outer radius. Here the outer radius is R + h.'},
        {text: 'h(2R + h)', feedback: 'Expand (R + h)² − R². The two large R² terms cancel symbolically before any numerical evaluation.'},
        {text: '2Rh alone', feedback: 'This is the leading thin-ring approximation. It omits the positive h² contribution in exact arithmetic.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The binary64 addition R + h has already returned R. Which information must the program still possess to recover a useful area?',
      options: [
        {text: 'The rounded outer radius printed to more digits.', feedback: 'Printing exposes digits of the stored number. It cannot recover a change discarded during addition.'},
        {text: 'The difference of the two stored radii.', feedback: 'The rounded radii are identical. Their subtraction yields zero even in higher precision afterward.'},
        {text: 'An independent representation of the thickness.', feedback: 'Keeping h permits the factored product to retain its leading term even when the rounded outer radius has lost the increment.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'Take a rigid beam on two simple supports, a fixed downward load between them and no other vertical force. Which output should be invariant as the load location moves?',
      options: [
        {text: 'The sum of the vertical reactions.', feedback: 'Vertical equilibrium always requires the two reactions together to balance the fixed load.'},
        {text: 'The difference of the vertical reactions.', feedback: 'Position changes the moment about either support and redistributes the reactions.'},
        {text: 'The reaction nearest the load.', feedback: 'A nearer support generally takes more load as the application point approaches it.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The right reaction can change by 30 N. What change in the left reaction is compatible with a +30 N change on the right?',
      options: [
        {text: '+30 N, because both have the same error bound.', feedback: 'Equal bounds describe magnitudes. Both increasing would add an unbalanced 60 N.'},
        {text: '−30 N, because this is one shared location shift.', feedback: 'The reaction changes must sum to zero while the applied load stays fixed.'},
        {text: 'Any change from −30 to +30 N independently.', feedback: 'Both reactions come from the same unknown application point. They cannot vary independently here.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'For a residual defined as remaining force imbalance, what force change would reach the root from +0.3 N?',
      options: [
        {text: 'An increase of 0.3 N.', feedback: 'That would double the positive residual instead of canceling it.'},
        {text: 'No change if the residual is small.', feedback: 'A small force has no universal meaning for displacement accuracy. The target here is zero residual.'},
        {text: 'A decrease of 0.3 N.', feedback: 'Subtract the current residual from the target value of zero before using the signed slope.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The slope is known near balance only. How could you check whether the implied correction reaches the root?',
      options: [
        {text: 'Evaluate the actual force residual at the proposed new position.', feedback: 'A local slope does not establish linearity over a large step. Re-evaluation tests that assumption.'},
        {text: 'Compare the initial residual with the value of the slope.', feedback: 'Those have different dimensions. Their quotient estimates displacement but cannot validate the local model.'},
        {text: 'Check that the requested displacement has the positive sign.', feedback: 'The sign indicates an improving direction locally. It does not establish how the force changes along the whole step.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'Where should the integration split if the goal is to keep positive and negative energy transfers separate?',
      options: [
        {text: 'At the midpoint of the recorded displacement.', feedback: 'Equal widths do not locate the sign change. One interval would mix two force directions.'},
        {text: 'At 0.1 m where force changes sign.', feedback: 'Displacement remains positive. The sign of force therefore determines the sign of each work increment.'},
        {text: 'Only at a reversal in the direction of motion.', feedback: 'Work can reverse sign with force alone. The path here proceeds in one direction throughout.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The two signed areas cancel. What would a calculation integrating absolute force over this positive travel measure?',
      options: [
        {text: 'The work retained as kinetic energy.', feedback: 'Kinetic energy change depends on signed net work from all forces. Absolute areas erase direction.'},
        {text: 'The largest amount of energy present at one instant.', feedback: 'An accumulated area adds contributions over the path. It gives no initial energy or instantaneous maximum.'},
        {text: 'The total magnitude of energy exchanged in both directions.', feedback: 'Each interval contributes its own positive magnitude, even though the net transfer from this force vanishes.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 2, after: 1,
    start: {
      prompt: 'For a passive first-order cooling model with fixed ambient, which feature should a positive initial temperature difference keep at finite times?',
      options: [
        {text: 'It should approach zero from above.', feedback: 'The exact difference is the initial value times a positive decaying exponential.'},
        {text: 'It should cross zero after one time constant.', feedback: 'After one time constant the exponential still retains about 37% of the initial difference.'},
        {text: 'It should oscillate about zero with decreasing peaks.', feedback: 'The model has a single real decay mode. No inertia or delayed feedback was supplied.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'For explicit Euler, what condition keeps each new positive difference strictly smaller while preserving its sign?',
      options: [
        {text: 'The absolute multiplier is below one.', feedback: 'That allows negative multipliers, which give a shrinking sequence that changes sign.'},
        {text: 'The multiplier is greater than one.', feedback: 'A positive multiplier above one preserves sign but makes each update larger.'},
        {text: 'The multiplier lies strictly between zero and one.', feedback: 'This preserves a positive difference and makes each subsequent value smaller. Equality at zero would erase it in one step.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 1, after: 1,
    start: {
      prompt: 'For an ordinary least-squares line with a free intercept, what should happen if every force reading increases by 2 N?',
      options: [
        {text: 'Only the fitted slope should increase.', feedback: 'Force differences between any two positions stay fixed. A constant addition carries no new slope information.'},
        {text: 'Both slope and intercept should stay fixed.', feedback: 'That would leave a common 2 N offset in every residual, which the free intercept can remove.'},
        {text: 'The intercept should rise by 2 N with unchanged slope.', feedback: 'Shifting the fitted line vertically by the same amount restores all the original residuals.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The middle reading has x exactly equal to the mean position. If only that force changes, what happens to the fitted line?',
      options: [
        {text: 'The middle reading has no effect on either coefficient.', feedback: 'It still contributes to the mean force. A different mean changes the fitted intercept.'},
        {text: 'The slope stays fixed while the intercept changes.', feedback: 'The centered x of that point is zero. Its change affects the mean force but leaves the slope numerator fixed.'},
        {text: 'The slope changes while the intercept stays fixed.', feedback: 'The slope depends on how force varies with centered x. This point supplies no leverage about the mean position.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'Assume the nonzero input and output energies use trapezoidal power integrals. If the same clock stretch affects every interval, what happens to the adjacent power averages?',
      options: [
        {text: 'Each rises by 2% along with its integration width.', feedback: 'The power readings themselves stay fixed. Stretching horizontal spacing does not scale vertical values.'},
        {text: 'Each stays unchanged while the strip width grows.', feedback: 'A neighboring pair’s average depends only on its two powers. Time enters when that average is multiplied by width.'},
        {text: 'Each falls by the reciprocal clock factor.', feedback: 'That would require power reconstructed from a fixed energy and the stretched time, contrary to the supplied readings.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which quantity could reveal this common scale error when checked against an independent reference?',
      options: [
        {text: 'Total input energy over the actual run.', feedback: 'The extra 2% survives in an absolute energy total. An independent meter could expose it.'},
        {text: 'Output energy divided by input energy.', feedback: 'A shared factor cancels when dividing the two nonzero totals.'},
        {text: 'Loss energy divided by input energy.', feedback: 'The difference and input scale together. Their ratio is unchanged under a common stretch.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
