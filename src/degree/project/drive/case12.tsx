import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,inside,paper,ink,wash,gray,red,circle,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Check a clearance interval from the independent limits on bore and shaft.",
  reading:shigley("7–8",406,408,"Separate the basic size from the two limits on each feature. Locate the pair that gives the tightest fit."),
  lesson:section("Will any replacement shaft fit?",
    t("Two parts stamped with the same nominal diameter can assemble freely, require force, or refuse to mate. A service drawing must say what will happen for any permitted pair, including parts made months apart."),
    t("Use D for the bore diameter and d for the shaft diameter. For round, straight features at the reference temperature, the possible diametral clearance runs from","C_{\\min}=D_{\\min}-d_{\\max},\\qquad C_{\\max}=D_{\\max}-d_{\\min}"),
    t("A negative lower limit admits interference. Even a positive interval describes size alone. Form error, distorted housings and temperature differences can consume running clearance.")),
  worked:example("A fit with two possible outcomes",
    "The pilot hole may measure 12.000–12.012 mm. The pin may measure 11.998–12.005 mm. Is a sliding fit guaranteed at the inspection temperature? Treat both features as ideal cylinders.",
    [t("Pair the smallest hole with the largest pin, then reverse the extremes.","C_{\\min}=-0.005\\ {\\rm mm},\\quad C_{\\max}=0.014\\ {\\rm mm}"),
     t("The allowed pairs include both 5 μm of interference and 14 μm of clearance.")],
    "An assembly trial on one pair cannot demonstrate interchangeability."),
  calculation:{context:'length limit',...numerical(
    "The service drawing allows a round sleeve bore from 18.010 to 18.026 mm and a round shaft from 17.992 to 18.004 mm at the same temperature. Assume straight concentric features and independent size limits. What minimum diametral clearance does the drawing permit? Give the exact limit.",
    "Minimum clearance","μm",6,0,"Combine the smallest allowed bore and the largest allowed shaft.",
    [t("Diametral clearance uses the two diameters directly.","C_{\\min}=18.010-18.004=0.006\\ {\\rm mm}"),
     t("The minimum is 6 μm. The corresponding radial clearance of a centered shaft is 3 μm.")],
    "The opposite extreme gives 34 μm of diametral clearance.",
    [[3,"That is the one-sided gap when centered. The question asks for a diameter difference."]])},
  judgment:decide(
    "On a later revision, a matched sleeve and shaft pass a trial. The revised drawing admits an interference pair, and the customer must be able to install any spare without sorting. What is still required?",[
      ["Mark the two successful parts with the same serial number.","That helps keep a matched pair together but does not address any spare."],
      ["Repeat the test ten times with the same pair.","Repetition leaves the limits of the other parts unchanged."],
      ["Revise the limits or interface and verify the worst permitted combination.","Interchangeability is a statement about the entire allowed set."],
    ],2,"Consider a spare made at the opposite end of its size interval.",
    [t("Pairing and selective assembly can work under a different service agreement. Here the independently permitted extremes must meet the agreed function.")],
    "Record the inspection temperature and any form controls separately."),
  response:[
    "Pair the smallest bore with the largest shaft to find minimum diametral clearance. Then pair the largest bore with the smallest shaft for the maximum. A negative minimum permits interference. For concentric, circular parts the radial gap is half the diametral value.",
    "The next two checks are bore form and centerline alignment after tightening the housing. A gauge that clears each bore separately can still miss binding when a single shaft passes through both. Recheck the limiting pair at the intended operating temperatures.",
  ],
  record:"Add the tightest and loosest pair to the service drawing review. State what the diameter checks leave unresolved.",
  diagram:drawing("Diameters before assembly",
    "An ideal bore of diameter D and a shaft of diameter d share an axis. The annular gap is enlarged. Both diameter callouts span the full features.",216,<>
    {circle(106,105,74,wash)}{circle(106,105,57,paper)}{circle(106,105,41,wash)}
    {axis(12,105,200,105)}{axis(106,16,106,195)}
    {path('M48 105H164 M48 105l9 -4 M48 105l9 4 M164 105l-9 -4 M164 105l-9 4',1.4,red)}
    {label(83,98,'D',red)}{path('M106 64V146 M106 64l-4 9 M106 64l4 9 M106 146l-4 -9 M106 146l4 -9',1.2,inside)}
    {label(120,90,'d',inside)}
    {label(214,55,'Bore D · mm',red,'start')}{label(214,79,'18.010 – 18.026',ink,'start')}
    {label(214,128,'Shaft d · mm',inside,'start')}{label(214,152,'17.992 – 18.004',ink,'start')}
    {label(212,205,'Clearance enlarged',gray)}
  </>)
} satisfies Study
