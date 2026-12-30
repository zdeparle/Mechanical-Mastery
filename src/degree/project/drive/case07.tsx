import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,paper,ink,gray,red,rect,arrow,span,label,support,hatch,hub} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Find support reactions from a shaft layout and a belt free body.",
  reading:shigley("18–5",947,947,"Identify the shaft axis and force planes before solving for reactions. Keep the load from each transmission element at its actual station."),
  lesson:section("Where does the pulley load enter the bearings?",
    t("The bearing on the motor side need not take half the belt pull. First replace the belt by its two strand forces on the pulley. Parallel spans pulling toward the same end add to the shaft load even though their torques oppose."),
    t("For a single transverse resultant W between two ideal radial supports, measure its station a from the left bearing. Taking moments about the left support leaves only the right reaction B and the belt load.","B\\,L=W a,\\qquad A=W-B"),
    t("Check the lever arms from bearing center planes. If the pulley moves past a bearing, a calculated reaction may reverse. Keep the sign and examine the housing load path.")),
  worked:example("The tension that never reaches the output",
    "Parallel horizontal belt spans pull a pulley to the right with 47 N and 23 N. The pitch radius is 20 mm. Find both the shaft side load and the magnitude of transmitted torque.",
    [t("Translate the forces to the shaft center. Their horizontal forces add, while the upper and lower moment arms have opposite signs.","W=47+23=70\\ {\\rm N},\\quad T=(47-23)(0.020)=0.48\\ {\\rm N\\,m}"),
     t("Increasing the two pulls equally increases bearing load without changing torque.")],
    "A nonzero belt preload can load a stationary shaft."),
  calculation:numerical(
    "A shaft has ideal radial bearings A and B with center planes 400 mm apart. Two parallel belt spans each pull vertically down at a pulley 150 mm from A toward B. Their tensions are 58 N and 26 N. Ignore weight and other transverse loads. Find the upward reaction at B.",
    "Reaction at B","N",31.5,0.01,"Use the sum of the strand forces for bending. Take moments about A.",
    [t("The belt applies 84 N downward at the pulley. The torsional couple acts about the shaft and drops out of this bending balance.","B(400)=(58+26)(150),\\quad B=31.5\\ {\\rm N}"),
     t("Vertical equilibrium then gives A = 52.5 N.")],
    "The nearer bearing carries more. Taking moments about B gives 52.5 × 400 = 84 × 250 N·mm.",
    [[12,"The difference of the tensions drives the shaft. Both spans load the bearings downward."]]),
  judgment:decide(
    "A technician increases both span tensions by 10 N while keeping the two spans parallel and the layout fixed. Which change follows?",[
      ["The transmitted torque rises and both reactions stay fixed.","The tension difference is unchanged."],
      ["Nothing changes because preload is internal to the belt.","The shaft free body receives both external pulls."],
      ["Both bearing loads rise and the transmitted torque stays fixed.","The added forces have opposing moments about the shaft axis and add in the transverse balance."],
    ],2,"Separate moments about the shaft from moments about a support.",
    [t("Equal additions to the strand tensions add 20 N to the side load. A between-bearing load shares this increase between the supports.")],
    "Report shaft torque and bearing reactions on separate lines."),
  response:[
    "Set the left bearing center at x = 0 and the right at x = L. Place the pulley’s belt plane at x = a. The bending load is the vector sum of the two strand pulls. Their tension difference times the pitch radius gives the torque for a simple parallel belt drive.",
    "For a downward resultant W between the bearings, moment balance gives the right reaction W·a/L. The left takes the remainder. If the belt overhangs the right bearing, a exceeds L and the left reaction reverses. That makes the location worth dimensioning.",
  ],
  record:"Put the pulley and bearing center planes on the same dimensioned shaft sketch. Identify the load used for bending.",
  diagram:drawing("Pulley between bearing centers",
    "Two belt strands exert 58 and 26 newtons downward, as seen from the end. In the side view the pulley sits between supports A and B, 150 millimeters along a 400 millimeter span.",248,<>
    {rect(40,104,340,14)}{rect(146,87,32,47,paper)}{hatch(150,85,24,17)}{hatch(150,120,24,17)}
    {axis(25,111,394,111)}{support(60,118)}{support(332,118,true)}
    {label(27,145,'A')}{label(368,147,'B')}
    {arrow(162,21,162,80)}{label(149,33,'Pulley',ink,'end')}{hub(289,33,22)}{arrow(267,33,267,81)}{arrow(311,33,311,55)}
    {label(258,56,'58 N',red,'end')}{label(321,48,'26 N',red,'start')}{label(318,84,'End view',gray,'start',13)}
    {span(60,162,188,154,'150 mm')}{span(60,332,232,157,'400 mm')}
  </>)
} satisfies Study
