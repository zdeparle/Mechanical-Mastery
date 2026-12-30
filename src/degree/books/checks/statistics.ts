import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "kreyszig",
    "section": "24.1",
    "page": 1013,
    "end": 1014,
    "viewer": 1039,
    "focus": "Compare what determines a median with what determines a mean. Consider what survives when a meter reaches its upper stop.",
    "ask": "A time logger records five independent stoppages lasting 4, 7, 7, 9 and at least 60 s. The last entry is clipped at 60 s. Which can still be reported exactly for those five stoppages, the median or the mean?",
    "explain": "The censored observation must be the largest, leaving the third value and hence the median at 7 s. The smallest possible total is 87 s, so 17.4 s is only a lower bound for the mean. Replacing the last entry by 60 s would silently turn a bound into a point estimate."
  },
  {
    "week": "02",
    "book": "kreyszig",
    "section": "24.3",
    "page": 1022,
    "end": 1023,
    "viewer": 1048,
    "focus": "Choose a sample space before testing independence. Selecting a subset of runs can change how two events relate.",
    "ask": "On a production line, flags A and B each occur with probability 0.2 independently. The log retains only cycles with at least one flag. Among retained cycles, does observing A change the chance of B?",
    "explain": "Retention has probability 0.2 + 0.2 − 0.04 = 0.36, so B occurs on 5/9 of retained cycles. Once A is known, retention adds no information and B has probability 0.2. The association in the log comes from selection."
  },
  {
    "week": "03",
    "book": "kreyszig",
    "section": "24.7",
    "page": 1039,
    "end": 1040,
    "viewer": 1065,
    "focus": "Mark the outcomes that satisfy a system requirement before writing the binomial terms. Keep the count of arrangements attached to each outcome.",
    "ask": "A position estimate needs two agreeing encoders. Each of three encoders independently returns the correct position with probability 0.9 or else sends no reading. If a fourth identical independent encoder is added without changing the rule, how much does the chance of no estimate fall?",
    "explain": "With three channels the chance of fewer than two readings is 0.1³ + 3(0.9)(0.1²) = 0.028. With four it is 0.1⁴ + 4(0.9)(0.1³) = 0.0037. The fall is 2.43 percentage points, just the chance that the first three give one reading and the fourth supplies the second."
  },
  {
    "week": "04",
    "book": "kreyszig",
    "section": "24.5",
    "page": 1032,
    "end": 1033,
    "viewer": 1058,
    "focus": "Keep the units on a probability density as you change the units of the horizontal axis. Identify the quantity that should stay fixed.",
    "ask": "An alignment error is uniform from −0.10 to +0.10 mm. A chart gives density 5 per mm, which an inspector rejects as greater than one. What density in inverse micrometres represents the same risk of missing a ±30 µm tolerance?",
    "explain": "The interval is 200 µm wide, so its density is 0.005 per µm. The in-tolerance band has probability 60 × 0.005 = 0.30, giving a miss probability of 0.70. Using 0.060 mm times 5 per mm gives the same area."
  },
  {
    "week": "05",
    "book": "kreyszig",
    "section": "24.9",
    "page": 1058,
    "end": 1058,
    "viewer": 1084,
    "focus": "Find the cross term in the variance of a sum. Use the variance of the total as evidence about dependence.",
    "ask": "Two supports each have a fluctuating vertical reaction with standard deviation 4 N. Their simultaneous sum has standard deviation 2 N. What correlation between the reactions does this imply?",
    "explain": "The total variance is 4 N² against 32 N² from the two individual variances. Twice the covariance must be −28 N², giving correlation −14/16 = −0.875. Load shifting between supports could cause strong cancellation while each signal still fluctuates."
  },
  {
    "week": "06",
    "book": "kreyszig",
    "section": "25.3",
    "page": 1069,
    "end": 1070,
    "viewer": 1095,
    "focus": "Follow the variance of a sample mean through the confidence calculation. Check the weight each independent observation receives.",
    "ask": "Independent cuts from one stable process have standard deviation 6 µm. One log gives the mean of 4 cuts, another the mean of 16 different cuts. Would averaging the two means with equal weights give the same standard error as pooling all 20 cuts equally?",
    "explain": "The two means have variances 9 and 2.25 µm². Equal weights give variance (9 + 2.25)/4, or standard error 1.68 µm. Pooling gives 6/√20 = 1.34 µm because no cut from the small log gets extra weight."
  },
  {
    "week": "07",
    "book": "kreyszig",
    "section": "25.3",
    "page": 1071,
    "end": 1071,
    "viewer": 1097,
    "focus": "Check which estimate supplies the spread when the population variance is unknown. Follow that choice into the interval multiplier.",
    "ask": "Sixteen independent torque readings from one normal population have mean 18.0 N·m and sample standard deviation 1.2 N·m. A run qualifies only if its two-sided 95% interval for the mean fits within 17.4 to 18.6 N·m. With unknown population spread and a supplied t multiplier of 2.131, does the run qualify?",
    "explain": "The standard error estimate is 1.2/√16 = 0.30 N·m. The half-width is about 0.639 N·m, just over the 0.60 N·m allowed on either side. Substituting 1.96 gives only 0.588 N·m and reverses the decision without justification."
  },
  {
    "week": "08",
    "book": "kreyszig",
    "section": "25.4",
    "page": 1080,
    "end": 1081,
    "viewer": 1106,
    "focus": "Read the power table by true state. A decision rule has different costs for a missed shift and an unnecessary stop.",
    "ask": "A batch test stops 4% of centered batches and detects a specified drift in 85% of shifted batches. In a planned mix of 900 centered and 100 such shifted batches, a false stop costs 2 staff-hours and a missed shift 6. Which error is expected to consume more time?",
    "explain": "Expect 36 false stops for 72 staff-hours. The miss rate is 15% on shifted batches, giving 15 misses for 90 staff-hours. The less frequent error costs 18 staff-hours more across this mix."
  },
  {
    "week": "09",
    "book": "kreyszig",
    "section": "25.8",
    "page": 1100,
    "end": 1101,
    "viewer": 1126,
    "focus": "Track which details of a paired difference a sign test retains. Check that the decision really concerns the quantity a supervisor cares about.",
    "ask": "Across ten independent matched trials a new clamp saves 1 s in nine trials and loses 15 s in one. Under the null, signs are independent fair draws with no ties. Can a preplanned one-sided 5% sign test favor savings while the sample mean shows a loss?",
    "explain": "Nine or more positive signs have probability (10 + 1)/1024 ≈ 1.07% under the null, passing that test. Yet the signed total is −6 s, a mean loss of 0.6 s. The sign result concerns how often savings occur, regardless of size."
  },
  {
    "week": "10",
    "book": "kreyszig",
    "section": "25.7",
    "page": 1097,
    "end": 1097,
    "viewer": 1123,
    "focus": "Locate the expected count in the denominator of each Pearson contribution. Distinguish an impossible outcome from one that is merely rare.",
    "ask": "A fixed model assigns probabilities 0.60, 0.40 and exactly zero to three mutually exclusive modes of a positioning stage. Reliable counts from 200 independent starts are 122, 77 and 1 in that order. Can the analyst omit the third cell and use an ordinary Pearson test of the original model?",
    "explain": "The expected counts are 120, 80 and zero. The third contribution would divide 1² by zero, and a larger sample cannot make that denominator positive. A single verified occurrence contradicts the model. Removing that start would test a different claim about the remaining modes."
  },
  {
    "week": "11",
    "book": "kreyszig",
    "section": "25.9",
    "page": 1105,
    "end": 1105,
    "viewer": 1131,
    "focus": "Locate the point that every ordinary least-squares line with a free intercept must pass through. Try changing the instrument zero after fitting.",
    "ask": "A fitted flow line has slope 4 L/(min·V). The original sample means are 3 V and 14 L/min. A service correction adds 0.50 V to every recorded input and leaves the observed flows alone. What intercept should appear after refitting?",
    "explain": "A common translation leaves all centered input differences unchanged, so the slope stays at 4 L/(min·V). The updated line must pass through 3.50 V and 14 L/min. Its intercept is 0 L/min, down from 2 L/min, with the same fitted values at corresponding observations."
  },
  {
    "week": "12",
    "book": "strang",
    "section": "4.3",
    "page": 225,
    "end": 226,
    "viewer": 235,
    "focus": "Inspect the columns of a polynomial fit as separate predictors. Count distinct column directions before trusting the coefficients.",
    "ask": "A fan model fits a + bx + cx² at normalized settings x = −1 and +1 only, with many repeats. Which extra setting, 0 or another +1, could make a prediction at x = 0.5 unique without imposing a coefficient constraint?",
    "explain": "At both current settings x² = 1, so shifting a up and c down by the same amount leaves every fitted value intact. At 0.5 only a quarter of the intercept change is canceled, so predictions still differ after another +1. A run at 0 measures the intercept directly and separates the constant and quadratic columns."
  },
  {
    "week": "13",
    "book": "strang",
    "section": "4.3",
    "page": 220,
    "end": 221,
    "viewer": 230,
    "focus": "A projection and its residual form a right triangle. Try this split on breaking loads by replacing each centered reading with its group’s mean shift.",
    "ask": "Two groups of specimens give breaking loads of 48, 50, 52 N and 54, 56, 58 N. A report attributes all scatter to variation within groups. How much of the total squared deviation about the grand mean comes from the separation of group means?",
    "explain": "Relative to the grand mean of 53 N, the two group means shift by −3 and +3 N. Repeating each shift three times gives a squared length of 54 N². Within each group the residuals are −2, 0 and 2 N, so their dot product with the constant shift vanishes. The squared lengths add, putting 54 of 70 N², about 77%, between groups."
  },
  {
    "week": "14",
    "book": "callister",
    "section": "8.13",
    "page": 299,
    "end": 299,
    "viewer": 327,
    "focus": "Read how prior cold work affects recrystallization. Treat the processing history as a factor in an experiment on annealing.",
    "ask": "Independent coupons from one alloy are assigned randomly to four treatments. Without and with a fixed anneal, mean strengths are 280 and 260 MPa at low cold work, and 390 and 270 MPa at high cold work. Is a common additive annealing adjustment adequate to reproduce these four means?",
    "explain": "Annealing changes mean strength by −20 MPa at low cold work and −120 MPa at high cold work. The full difference is −100 MPa, so one additive adjustment cannot reproduce both changes. The lesson uses half this difference for the interaction effect, giving −50 MPa. Judging repeatability would still require replication and scatter information."
  }
] satisfies ReadingCheck[]
