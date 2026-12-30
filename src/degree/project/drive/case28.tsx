import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,inside,paper,ink,wash,gray,red,rect,arrow,span,label,hatch,path,hub,coil} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Recheck torque, displacement and verification coverage after a component change.",
  reading:shigley("18–11",953,953,"Read the closing review of fits, manufacturing and the assembled transmission. Decide which calculations need repeating after a diameter changes."),
  lesson:section("Return to the assembled drive",
    t("A revised shaft removes one visible problem. A sound design defense returns to the beginning of the load path. Does the motor still produce the required motion, does the housing locate each bearing, and does the head stay within its positional allowance?"),
    t("Consider a final static compliance check on the belt axis. The shaft twists under torque Fr. Its rim displacement adds to belt stretch F/k. Refer both to the same direction at the head.","\\Delta x=\\frac{F}{k}+\\frac{Fr^2L}{GJ}"),
    t("This sum assumes an ideal no-slip pulley, linear responses, a common steady force and a rigid reference. The shaft term falls rapidly with diameter. The belt term sets a floor even for a perfectly rigid shaft.")),
  worked:example("Check whether a shaft change can work",
    "A prototype’s load-dependent lag is 18 μm from the belt plus 32 μm from a solid uniform shaft. Its proposed shaft diameter increases by 20%. Force, pitch radius, shaft length, material and belt are unchanged. Will the lag drop below 30 μm?",
    [t("For a solid round section J scales with the fourth power of diameter. Apply the change to the shaft term alone.","\\Delta x_{\\rm new}=18+\\frac{32}{1.2^4}=33.43\\ \\mu{\\rm m}"),
     t("The larger shaft still misses this allocation. Reconsider belt stiffness, radius or the drive topology.")],
    "The lower bound from the belt is 18 μm for this load."),
  calculation:numerical(
    "At 30 N pull a trial drive has a belt stiffness of 1,500 N/mm and a pulley of pitch radius 20 mm. The shaft length is 160 mm, G = 80,000 N/mm² and J = 1,200 mm⁴. Assume rigid mounts, no slip, and additive small elastic lag. Find total carriage lag at steady pull.",
    "Carriage lag","μm",40,0.001,"Use T = Fr at the shaft. Convert twist to travel with the same radius.",
    [t("Belt extension is 30/1,500 = 0.020 mm. Torque is 600 N·mm, giving 0.001 rad of shaft twist.","\\Delta x=0.020+20(0.001)=0.040\\ {\\rm mm}"),
     t("The two elastic contributions are equal here. The total is 40 μm.")],
    "The angular error alone predicts just half the displacement.",
    [[20,"One elastic contribution is missing. Both the shaft and the belt deform."]]),
  judgment:decide(
    "The corrected drive meets its 50 μm lag allocation. At a different condition the sheet-heating interval straddles the permitted rise. What recommendation is supported?",[
      ["Release the configuration because mechanical lag has margin.","A spare displacement allowance cannot reduce thermal uncertainty."],
      ["Record the conditional drive result and leave the full release open pending thermal evidence.","Each requirement needs its own coverage and uncertainty argument."],
      ["Reject every prior observation because one interval is inconclusive.","A local evidence gap does not invalidate an independently supported result."],
    ],1,"Keep the allocation, test condition and system requirement separate.",
    [t("The mechanical check closes one modeled term at one load. It cannot establish every position error or a thermal bound. Retain the earlier failure, document the revision and specify a measurement that can settle the open comparison.")],
    "A design defense can end with a justified hold and a specific next test."),
  response:[
    "For the chosen revision I would follow motor torque through the reduction and losses to the pulley, then divide rim torque by pitch radius to get the available pull. Compare it with the largest demand. Convert shaft twist and belt extension to carriage displacement and check the sum against an independent position trace.",
    "I would withhold release for any requirement supported only by an earlier assembly until I could justify the transfer. A failed corner fiducial on the current revision can overturn an otherwise good average. A passing calculation for the drive still leaves the other scanner requirements to verify.",
  ],
  record:"Defend the latest drive configuration from input torque to measured carriage position. Identify the evidence that would change your release recommendation.",
  diagram:drawing("Shaft and belt in the same load path",
    "Two views of the same pulley. The side view shows a shaft 160 mm long between the fixed input and pulley. In the end view the belt leaves the 20 mm pitch radius horizontally, stretches like a spring and pulls a head loaded by 30 N.",223,<>
    {label(94,23,'Side view',gray)}{label(250,23,'End view',gray)}
    {hatch(16,87,16,60)}
    {rect(32,109,115,16)}{rect(138,73,18,88,wash,ink,2)}
    {rect(130,104,34,26,paper)}
    {axis(7,117,176,117)}
    {span(32,147,205,165,'160 mm')}
    {path('M32 151V163',1,gray)}
    {hub(245,117,44)}
    {path('M245 73H265',2)}
    {coil(265,73,334,5,7,inside)}
    {rect(334,55,49,36,wash,ink,2)}{label(358,78,'Head',ink,'middle',15)}
    {arrow(383,73,413,73)}{label(388,44,'30 N',red)}
    {label(298,53,'Belt',inside)}
    {path('M245 117l31.1 31.1H355',1.2,gray)}
    {path('M268 143L276 148L271 140Z',1,gray,gray)}
    {label(340,168,'r = 20 mm',gray)}
  </>)
} satisfies Study
