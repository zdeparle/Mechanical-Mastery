import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "shigley",
    "section": "1–14",
    "page": 28,
    "end": 29,
    "viewer": 49,
    "focus": "Identify the dimension that controls function before comparing process routes. Check whether the chosen inspection dimensions bound it directly.",
    "ask": "Two slots need center spacing 30.00 ± 0.05 mm. A route controls their positions from one end independently to 10.00 ± 0.03 and 40.00 ± 0.03 mm. Does accepting both positions guarantee the functional spacing?",
    "explain": "At opposite limits the spacing can be 39.97 − 10.03 = 29.94 mm or 40.03 − 9.97 = 30.06 mm. Either misses the required band by 0.01 mm. A shared datum helps locate the pair, but the spacing needs a tighter combined budget or a direct check."
  },
  {
    "week": "02",
    "book": "callister",
    "section": "14.3",
    "page": 620,
    "end": 620,
    "viewer": 648,
    "focus": "Follow the dimensional change from a filled mold to a cooled casting. Keep a volumetric shrinkage allowance distinct from one measured along an edge.",
    "ask": "A casting trial predicts 6% free volume loss after feeding ends. Treat shrinkage as uniform and isotropic with no restraint or porosity. Would a 106 mm mold dimension produce a final length within 100 ± 1 mm?",
    "explain": "Each length retains the cube root of 0.94, about 0.9796 of its initial value. The result is 103.84 mm, well above the band. Using 6% directly as the linear loss would hide the oversize casting."
  },
  {
    "week": "03",
    "book": "callister",
    "section": "7.7",
    "page": 237,
    "end": 237,
    "viewer": 265,
    "focus": "Read the logarithmic strain definition across several forming stages. Label the length that serves as the reference for each pass.",
    "ask": "A billet undergoes two uniform compressions along the same axis, each shortening its current height by 20%. A process model limits total compressive true strain magnitude to 0.42. Are the two passes within that limit?",
    "explain": "The final height fraction is 0.8² = 0.64. The magnitude of the logarithmic strain is −ln(0.64) ≈ 0.446, above 0.42. Adding two engineering reductions to get 0.40 would reverse the decision."
  },
  {
    "week": "04",
    "book": "callister",
    "section": "7.8",
    "page": 239,
    "end": 239,
    "viewer": 267,
    "focus": "Separate elastic recovery from permanent deformation on the unloading line. Apply the same idea to moment and curvature in a sheet bend.",
    "ask": "A uniform bend covers 40 mm of neutral-axis length at curvature 20 m⁻¹ under moment 4.5 N·m. It unloads linearly with moment change divided by curvature change equal to 3.0 N·m². With unchanged arc length, how much does the angle turned by the tangent decrease on release?",
    "explain": "Removing the moment recovers 4.5/3.0 = 1.5 m⁻¹ of curvature. The lost angle is 1.5 × 0.040 = 0.060 rad, about 3.44°. The strip still turns through 0.740 rad, so most of the bend remains."
  },
  {
    "week": "05",
    "book": "stewart",
    "section": "12.3",
    "page": 852,
    "end": 852,
    "viewer": 887,
    "focus": "Use the work projection to decide which components of a cutting-force measurement enter a drive power budget. Give each force its own velocity.",
    "ask": "A tool experiences resisting forces of 250 N in the cutting direction and 500 N in the perpendicular feed direction. Relative speeds along those axes are 2.0 and 0.010 m/s. Neglect losses. What share of the required mechanical power goes to feed?",
    "explain": "The cutting component needs 500 W while feed needs 5 W. Feed takes 5/505 ≈ 0.99% of the total despite its larger force. If the feed axis were stationary its force would still load the structure but draw no mechanical power."
  },
  {
    "week": "06",
    "book": "giancoli",
    "section": "8–1",
    "page": 201,
    "end": 201,
    "viewer": 222,
    "focus": "Relate surface speed to distance from the rotation axis. Check which radius actually contacts the stock.",
    "ask": "A rotary cutter spins at 3000 rpm. Its outside radius is 10 mm but the active cutting edge in a contoured pass touches the work at radius 4 mm. A process window calls for 120 to 200 m/min at the cut. Does the current speed meet it?",
    "explain": "The active edge travels 2π × 0.004 m per revolution, giving 75.4 m/min, too slow. The outer rim travels at 188.5 m/min. A calculation based on the largest diameter would approve a pass outside the stated window."
  },
  {
    "week": "07",
    "book": "callister",
    "section": "17.3",
    "page": 760,
    "end": 760,
    "viewer": 788,
    "focus": "Identify the temperature at which a dimensional change is observed. Compare expansion of the measured part with drift attributed to the cutting edge.",
    "ask": "A series of nominally 50 mm steel parts reads 12 µm larger at the end of a run than at the start. The final part is uniformly 20 K warmer. Assume free expansion at 12 µm/(m·K) and a stable gauge. Is tool drift needed to account for the difference?",
    "explain": "The predicted thermal difference is 12 × 0.050 × 20 = 12 µm to first order. That accounts for the observed shift, leaving no evidence here that wear caused it. Comparing both parts at the same temperature would test the explanation."
  },
  {
    "week": "08",
    "book": "callister",
    "section": "14.13",
    "page": 655,
    "end": 655,
    "viewer": 683,
    "focus": "Compare the event that ends a thermoplastic molding cycle with the one that ends a thermoset cure. Ask which clock controls release.",
    "ask": "A thermoset molding model requires both adequate cure and shape stability before ejection. Timed from the end of filling, the two criteria are reached at 32 and 24 s respectively. A proposed change halves the second time while leaving cure and 8 s of other sequential work unchanged. What cycle time follows?",
    "explain": "Both criteria run concurrently, so the wait is the later of 32 and 12 s. Adding the other work gives 40 s, exactly the previous cycle. An improvement to shape stability alone does not move the controlling event."
  },
  {
    "week": "09",
    "book": "callister",
    "section": "14.9",
    "page": 647,
    "end": 648,
    "viewer": 675,
    "focus": "Follow the loss of pore space as a powder compact densifies. Distinguish what mass conservation says about volume from what it says about a particular dimension.",
    "ask": "A cylindrical ceramic compact retains all solid mass during sintering and its bulk density rises by 25%. Its diameter falls by 5%. Could its height remain within 5% of the original height if it stays cylindrical?",
    "explain": "The volume ratio must be 1/1.25 = 0.80. The cross-sectional area ratio is 0.95² = 0.9025, leaving a height ratio of 0.80/0.9025 ≈ 0.886. Height falls by about 11.4%, so a diameter check alone misses the problem."
  },
  {
    "week": "10",
    "book": "shigley",
    "section": "9–8",
    "page": 508,
    "end": 508,
    "viewer": 529,
    "focus": "Read the nominal shear model for a resistance weld. Distinguish area lost through smaller welds from the count of welds visible on the sheet.",
    "ask": "A joint has four round weld spots, each modeled by its fused area in pure shear. A proposed six-spot pattern reduces each fused diameter from 5 to 4 mm. Assume equal force sharing within each pattern and unchanged total shear. Does average stress fall?",
    "explain": "Total area is proportional to count times diameter squared. The comparison is 6 × 4² = 96 against 4 × 5² = 100, so nominal stress rises by about 4.17%. This comparison addresses shear only and leaves peel or sheet failure untested."
  },
  {
    "week": "11",
    "book": "hibbeler",
    "section": "4.2",
    "page": 124,
    "end": 125,
    "viewer": 149,
    "focus": "Include the measuring fixture in the elastic load path. Consider how the displacement of its reference surface enters a reading.",
    "ask": "A linear elastic measurement post has length 200 mm, area 50 mm² and modulus 100 GPa. A clamp compresses it axially with 200 N while a gauge reads the height of its top from a fixed base. Other deflections are negligible. Can an observed 8 µm drop be entirely elastic?",
    "explain": "The compressive stress is 4 MPa, giving strain magnitude 4 × 10⁻⁵. Multiplying by the length gives 0.008 mm, or 8 µm. The model accounts for the drop and predicts that it should disappear when the clamp is released."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "25.5",
    "page": 1088,
    "end": 1089,
    "viewer": 1114,
    "focus": "Distinguish the probability of a signal at one subgroup from the chance of seeing one somewhere in a long production record.",
    "ask": "An in-control process generates independent subgroup means. Each has probability 0.0027 of crossing the fixed control limits. Is a claim of less than 1% probability of any false signal over 100 subgroups defensible?",
    "explain": "The probability of staying inside for all 100 is 0.9973¹⁰⁰. Its complement is about 23.7%, far above 1%. A signal warrants investigation, but its occurrence somewhere in a long run is compatible with unchanged production."
  },
  {
    "week": "13",
    "book": "shigley",
    "section": "1–7",
    "page": 14,
    "end": 14,
    "viewer": 35,
    "focus": "Inspect which costs recur each time a machine is set up. A break-even quantity can depend on how an order reaches the shop.",
    "ask": "Route A costs 90 credits per setup plus 3 per part. Route B costs 10 per setup plus 5 per part. A 120-part order must run in four separate lots, each requiring a fresh setup. Assuming complete yield, does the route favored by one continuous run remain cheaper?",
    "explain": "One setup would give A at 450 credits against B at 610. Four setups change those totals to 720 and 640 credits respectively. Route B now saves 80 credits because the setup premium is paid four times."
  },
  {
    "week": "14",
    "book": "kreyszig",
    "section": "25.6",
    "page": 1092,
    "end": 1093,
    "viewer": 1118,
    "focus": "Look for the finite lot in an acceptance probability. Compare random coverage of a lot with what one passing inspection can establish.",
    "ask": "Two trays each hold 15 carriers and each contains exactly one hidden fault. Inspectors reject the lot if they find either fault. They can sample ten carriers uniformly across all 30 or sample five uniformly from each tray, independently. With perfect inspection and no replacement, does fixing the count per tray reduce the chance of passing this lot?",
    "explain": "For one random sample both faults must lie among the 20 untested carriers, with probability (20/30)(19/29) ≈ 43.7%. With separate samples each tray hides its fault with probability 10/15, so both escape with probability (10/15)² ≈ 44.4%. Equal tray coverage raises the miss probability slightly for this particular fault pattern."
  }
] satisfies ReadingCheck[]
