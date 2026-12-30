import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,ink,wash,gray,red,rect,arrow,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Distinguish a required design factor from the reserve in a selected component.",
  reading:shigley("1–11",18,19,"Identify the loss of function before taking a ratio. Compare the factor specified at the outset with the factor obtained after sizing."),
  lesson:section("Which failure sets the design factor?",
    t("A clamp can stay elastic and still let the scale move. Treat slip and yielding as distinct ways to lose registration. Each has its own limit and its own service demand."),
    t("For loads that increase in the same fixed proportion, divide each limiting load by its corresponding service load. The first limit reached sets the load multiplier for the assembly.","n_i=\\frac{F_{i,\\rm lim}}{F_{i,\\rm service}},\\qquad n=\\min_i n_i"),
    t("The required factor is a design target. Compare it with the factor obtained from the actual mount for each failure mode. If tightening increases both grip and bolt stress, recalculate each capacity at the new preload.")),
  worked:example("A mount that slides before it yields",
    "A guide mount slips at a horizontal pull of 105 N and first yields at 180 N. The largest service pull is 60 N. Does the mount meet a specified factor of 2 in both modes?",
    [t("Increase the same pull from 60 N to each threshold.","n_s=105/60=1.75,\\qquad n_y=180/60=3"),
     t("The grip controls. A factor of 2 requires at least 120 N before slip.")],
    "An acceptable material stress alone would miss the registration failure."),
  calculation:numerical(
    "The drive anchor sees a pull of 48 N in service. Grip is lost at 132 N and the anchor yields at 216 N, both measured as applied pull. Under proportional loading with fixed clamp force, what is the available factor against the first loss of function?",
    "Load factor","",2.75,0.001,"Find the smaller pull that would already end a useful scan.",
    [t("Express both limits as multipliers of the same service pull.","n=\\min\\left(\\frac{132}{48},\\frac{216}{48}\\right)=2.75"),
     t("The anchor slides before its material yields.")],
    "At 2.75 times the service load, the pull is exactly 132 N.",
    [[4.5,"That is the yield factor. The grip can be lost earlier."]]),
  judgment:decide(
    "A catalog quotes a design factor of 3 against yielding. A reviewer infers a one-third failure probability. What information would let the team test that probability claim for the intended use?",[
      ["A repeated calculation with force in kilonewtons.","Changing units leaves both the load ratio and the missing probability model unchanged."],
      ["A second identical anchor in series.","A second link adds a possible failure site."],
      ["A model of the load and resistance distributions and their dependence.","The probability depends on how often demand exceeds resistance. The ratio alone has no probability interpretation."],
    ],2,"Ask what varies among units and among scans.",
    [t("Two populations can have equal nominal ratios and very different scatter. A reliability calculation needs the distribution of the difference between resistance and load, including dependence.")],
    "A deterministic ratio cannot establish a failure frequency."),
  response:[
    "A slipping scale mount can ruin a scan before it yields. For R2, compare independent fiducial readings before and after a reversal. Include the measurement bound when checking the 80 μm limit. A permanent shift after unloading calls for a separate check for local yielding or joint slip.",
    "A second failure can occur with no slip at all. Vibration can carry the image more than 25 μm during an exposure. For R3, mark the exposure gate on the motion trace. A single position recorded after the move cannot show the excursion inside that gate.",
  ],
  record:"List the modes that can end a scan. Assign a requirement and a measurable criterion to each.",
  diagram:drawing("One pull, two possible limits",
    "The bridge pulls a clamped anchor horizontally with 48 N. The contact interface can slip. The narrow neck of the anchor can yield.",204,<>
    {hatch(40,144,335,21)}{path('M76 144V84H200V101H305V126H200V144Z',1.7,ink,wash)}
    {rect(109,59,30,104,paper)}{rect(97,46,54,25)}{rect(94,71,60,13,paper)}{path('M112 145h24M112 152h24M112 159h24',1,gray)}{path('M124 35V174',1,gray,'none','8 3 2 3')}
    {arrow(305,113,393,113)}{label(350,98,'48 N',red)}
    {path('M238 101V50H282',1,gray)}{label(290,56,'Neck',gray,'start')}
    {path('M77 144H108 M140 144H199',3,red)}{path('M163 145L197 185H221',1,gray)}{label(228,190,'Contact',gray,'start')}
    {label(123,25,'Clamp')}
  </>)
} satisfies Study
