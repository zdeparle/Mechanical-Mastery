import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "dowling",
    "section": "1.2",
    "page": 20,
    "end": 21,
    "viewer": 22,
    "focus": "Separate the first loss of a specified function from the first visible material change. Those events may be observed on different clocks.",
    "ask": "A probe bracket must keep loaded tip shift below 0.30 mm. At 12 s a reading of 0.36 mm has a hard error bound of ±0.02 mm. On unloading the tip returns to zero and the first crack indication is logged at 20 s. What can the 12 s reading establish?",
    "explain": "Even the lower bound of 0.34 mm exceeds the service limit. Functional failure was present by 12 s despite recovery on unloading. These observations leave both the cause of the excess motion and the time of any crack initiation open."
  },
  {
    "week": "02",
    "book": "dowling",
    "section": "9.5",
    "page": 440,
    "end": 441,
    "viewer": 442,
    "focus": "Compare broad bands on a fracture surface with fine-scale evidence of crack advance. A change of appearance may carry information about loading history.",
    "ask": "Six visible beach marks lie between two independently dated crack-front positions 1.2 mm apart along the growth direction. The machine completed 60,000 cycles between those dates. What average advance per cycle do the observations support?",
    "explain": "The measured average over the interval is 1.2/60,000 = 0.000020 mm per cycle, or 20 nm per cycle. Counting six broad marks as six cycles would contradict the machine record. The marks alone cannot resolve how growth varied within the interval."
  },
  {
    "week": "03",
    "book": "dowling",
    "section": "8.4",
    "page": 350,
    "end": 350,
    "viewer": 352,
    "focus": "Find the stress definition paired with a crack geometry factor. A change of reference area needs a matching change in that factor.",
    "ask": "A calibration gives K = 1.50σgross√(πa) for one crack configuration in axial tension. The gross area is 200 mm² and the remaining area 120 mm². Using nominal force divided by the corresponding area in each convention, what factor should multiply σnet√(πa) to recover the same K?",
    "explain": "The net stress is 200/120 times the gross stress. To preserve the product, the factor must be 1.50 × 120/200 = 0.90. Reusing 1.50 with net stress would count the area change twice."
  },
  {
    "week": "04",
    "book": "dowling",
    "section": "8.7",
    "page": 387,
    "end": 388,
    "viewer": 389,
    "focus": "Inspect the dimensions that confine the crack-tip field. A thickness check alone can leave another free boundary too close.",
    "ask": "For a classroom plane-strain screen, thickness, crack length, remaining ligament and available half-height must each reach 2.5(K/σᵧ)². They are 20, 25, 18 and 14 mm respectively. Does a reading K = 40 MPa·√m pass with yield stress 500 MPa?",
    "explain": "The required length is 2.5(40/500)² m = 16 mm. The half-height is 2 mm short even though the other three dimensions qualify. This screen does not support treating the reading as a plane-strain toughness."
  },
  {
    "week": "05",
    "book": "dowling",
    "section": "10.8",
    "page": 527,
    "end": 528,
    "viewer": 529,
    "focus": "Look at how a component fatigue test incorporates actual manufacturing and geometry. Trace the stress convention behind the plotted data before applying any correction.",
    "ask": "A fatigue curve for finished threaded specimens uses nominal axial stress amplitude based on the unthreaded shank. At the target life it gives 90 MPa. A matching part at the same stress ratio has nominal amplitude 75 MPa and elastic thread-root factor 2.2. Is comparing 165 MPa directly with the curve’s 90 MPa justified?",
    "explain": "The curve already includes the effect of the tested threads and uses shank stress for its stress coordinate. The compatible comparison is 75 MPa against 90 MPa. A local stress comparison would require a curve calibrated on that basis."
  },
  {
    "week": "06",
    "book": "dowling",
    "section": "14.2",
    "page": 749,
    "end": 749,
    "viewer": 751,
    "focus": "Reconstruct total strain amplitude from the width of a stabilized loop and its elastic contribution. Check whether each instrument reports a range or an amplitude.",
    "ask": "In a symmetric stabilized test the full plastic strain range is 0.0060. The stress amplitude is 300 MPa and E = 200 GPa. An analyst enters 0.0075 as total strain amplitude. What value belongs in a strain–life relation written in amplitudes?",
    "explain": "The plastic amplitude is half the range, or 0.0030. The elastic amplitude is 300/200,000 = 0.0015. Adding the two amplitudes gives 0.0045, whereas 0.0075 mixes a full range with a half range."
  },
  {
    "week": "07",
    "book": "dowling",
    "section": "11.2",
    "page": 564,
    "end": 565,
    "viewer": 566,
    "focus": "Read the axes of the crack growth plot carefully. The slope in the middle region amplifies small errors in the intensity range.",
    "ask": "A crack monitoring test uses da/dN = C(ΔK)³ throughout the calibrated interval. A reduction error overstates the entire stress range by 10% while geometry, stress ratio and C are unchanged. Both intensity histories stay inside calibration. By what percentage is the predicted cycle count between two fixed crack lengths biased?",
    "explain": "Every growth rate is multiplied by 1.10³ = 1.331. Cycles per increment of crack length scale inversely, so the reported count is 1/1.331 ≈ 0.751 of the correct count. It is about 24.9% too low."
  },
  {
    "week": "08",
    "book": "dowling",
    "section": "11.8",
    "page": 608,
    "end": 608,
    "viewer": 610,
    "focus": "Check which regions the inspection can reach. If a flaw lies in a blind region, how should that change the value assigned to a second pass?",
    "ask": "Each test assembly has one flaw. The first view exposes the flaw on 80% of assemblies. Scans from this view independently detect an exposed flaw with probability 0.90. For a second look, repeat the scan or use a window that reaches only the previously hidden 20%. What probability of detection through the window would give more new detections in expectation than a repeat?",
    "explain": "For every 1000 assemblies, expect 800 visible flaws and 80 visible misses after the first scan. A repeat recovers 90% of those misses, or 72. The window instead offers 200 hidden flaws, so its detection probability must exceed 72/200 = 36%. At 36% the expected gains tie."
  },
  {
    "week": "09",
    "book": "dowling",
    "section": "11.10",
    "page": 616,
    "end": 616,
    "viewer": 618,
    "focus": "Distinguish exposure accumulated during a steady hold from exposure counted by load reversals. The units on the measured crack growth rate decide which clock applies.",
    "ask": "In a synthetic environment a crack grows at 0.003 mm/h during a high-load hold only. Each cycle includes a six-minute hold, and all other growth is negligible. The rate is calibrated for the next 0.30 mm of extension. How many complete cycles produce that extension?",
    "explain": "The required high-load time is 0.30/0.003 = 100 h. Each cycle supplies 0.10 h of exposure, so the extension takes 1000 cycles. Doubling only the low-load interval would change calendar time while preserving this cycle count."
  },
  {
    "week": "10",
    "book": "kreyszig",
    "section": "24.3",
    "page": 1022,
    "end": 1022,
    "viewer": 1048,
    "focus": "Condition survival on reaching the start of an interval. Keep track of which surviving units can still be observed at its end.",
    "ask": "Of 100 test units, 80 still work at 200 h. Of these 80, 12 have observed failures by 300 h and 60 still work then. Eight leave the test while working before 300 h, with no later observations. With no repairs and no assumptions about withdrawals, what bounds apply to the fraction of the 80 surviving to 300 h?",
    "explain": "The denominator is the 80 units alive at 200 h. At least 60 and at most 68 survive to 300 h, depending on the eight unknown outcomes. The possible fraction ranges from 75% to 85%."
  },
  {
    "week": "11",
    "book": "shigley",
    "section": "11–4",
    "page": 582,
    "end": 582,
    "viewer": 603,
    "focus": "Inspect the location parameter before using a Weibull life curve. For a zero location, the logarithm of reliability scales with a power of mission duration.",
    "ask": "A synthetic bearing population follows R(t) = exp[−(t/η)²] and has reliability 0.96 at 500 h. With unchanged duty, what reliability does the same model predict at 1000 h?",
    "explain": "Doubling elapsed time multiplies the exponent by four. The prediction is 0.96⁴ ≈ 0.8493. Squaring the 500 h reliability instead would assume that a surviving bearing starts its second interval with the same survival prospects as a new one."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "1–12",
    "page": 24,
    "end": 24,
    "viewer": 45,
    "focus": "Trace the event required for a series system to operate. Before multiplying component reliabilities, identify any shared cause included in both.",
    "ask": "Two actuators must both work. A common supply succeeds with probability 0.98. Conditional on supply success, the actuators work independently with probability 0.95 each. A supply loss stops both. What mission reliability follows?",
    "explain": "The supply needs to work once for the pair, giving 0.98 × 0.95² = 0.88445. Multiplying two individual reliabilities of 0.98 × 0.95 would include the supply event twice. That would understate the joint reliability."
  },
  {
    "week": "13",
    "book": "dowling",
    "section": "10.9",
    "page": 536,
    "end": 536,
    "viewer": 538,
    "focus": "Identify separate mechanisms by which a design change could improve fatigue performance. Compare the controls needed to test each mechanism.",
    "ask": "A team increased a shoulder radius and introduced a process that leaves compressive surface stress. The revised coupons lasted longer under the same imposed cycle. Which additional comparison would isolate the effect of the radius at the original surface condition?",
    "explain": "Test the larger radius with the original surface process against the original radius with that same process. Match material, finish, load and endpoint, and verify comparable residual stress before cycling. The first comparison changed both stress concentration and residual stress, so it cannot isolate the radius effect."
  },
  {
    "week": "14",
    "book": "dowling",
    "section": "11.2",
    "page": 561,
    "end": 562,
    "viewer": 563,
    "focus": "Trace the drop in residual strength as a crack grows. A maximum load that once seemed unremarkable can become the terminal load later.",
    "ask": "At a fixed geometry factor and toughness, an ideal elastic model gives critical force proportional to 1/√a. A cracked link would reach its threshold at 18 kN for a = 2 mm. The recorded peak stayed at 12 kN while the measured crack reached 4.5 mm. Does the model require an unrecorded overload to explain final separation?",
    "explain": "The revised critical force is 18√(2/4.5) = 12 kN. The recorded peak reaches that threshold without any increase in applied load. Agreement at the final state leaves the earlier crack-growth history unresolved."
  }
] satisfies ReadingCheck[]
