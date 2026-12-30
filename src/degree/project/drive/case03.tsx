import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,motion,gray,red,rect,arrow,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Estimate resistance without folding it into the inertia term.",
  reading:shigley("3–1",94,96,"Examine the boundary of a free body. In this moving carriage application, replace the zero force sum by the rate of change of momentum."),
  lesson:section("Recover drag from paired acceleration tests",
    t("Place a boundary around the moving assembly. A belt pulls it forward. A cable loop, rolling resistance and seals pull it back. The force transducer reports the belt pull. Calling that whole reading friction would make friction depend on the acceleration command."),
    t("Match two records at the same forward speed and position. Give them opposite accelerations of equal magnitude a. If the drag D is repeatable, it appears with the same sign in each record.","T_+=D+ma,\\qquad T_-=D-ma"),
    t("Adding isolates drag. Subtracting isolates inertia. A reversal of velocity instead of acceleration can reverse dry friction, so mark both velocity arrows on the test sheet.")),
  worked:example("Weigh a moving bridge without stopping it",
    "A lightweight mock-up moves forward through the same station twice at the same speed. It requires 19 N at +2 m/s² and 11 N at −2 m/s². With repeatable drag, estimate the translating mass.",
    [t("Subtract the two force balances so that the common resistance cancels.","m=\\frac{19-11}{2-(-2)}=2.0\\ {\\rm kg}"),
     t("With this mass the inertial term is ±4 N. Both runs imply 15 N of resistance.")],
    "The slope of pull against acceleration has the units of mass."),
  calculation:numerical(
    "The same bridge passes a mark twice at the same positive velocity. At +1.5 m/s² the rightward drive force is 26 N. At −1.5 m/s² it is 17 N. Only the pull and a constant opposing drag act horizontally. Find the drag magnitude.",
    "Drag","N",21.5,0.01,"Take the combination that cancels the opposite inertia terms.",
    [t("Each record contains the same resistance. The acceleration terms have equal magnitude and opposite signs.","D=\\frac{26+17}{2}=21.5\\ {\\rm N}"),
     t("The difference puts the inertial force at 4.5 N in each trial.")],
    "A 3 kg moving mass accounts for the difference at the stated accelerations.",
    [[4.5,"Half the difference gives the inertial contribution."]]),
  judgment:decide(
    "The second record was collected with the carriage moving left, though the acceleration column still reads −1.5 m/s². Which assumption should the team revisit first?",[
      ["Drag has the same signed value in both records.","Friction can reverse when velocity reverses, so the average need no longer isolate resistance."],
      ["The force unit changes when velocity changes sign.","A sign convention leaves the newton unchanged."],
      ["The mass becomes negative on the return.","Inertia keeps the same positive mass."],
    ],0,"Distinguish the direction of motion from the direction of acceleration.",
    [t("The original cancellation assumes matched drag. Repeat the second run with forward velocity and negative acceleration at the same mark.")],
    "Pair trials by position and velocity as well as acceleration."),
  response:[
    "Let the common resistance be D and the moving mass m. At the same forward speed, the two signed pulls are D + ma and D − ma. Average them to recover D. Half their difference is ma.",
    "More drag raises both readings together. Added mass alone moves them apart by twice the added mass times a. The test depends on direction, position and speed matching. If loading the carriage also raises friction, both combinations can change.",
  ],
  record:"Compare two passes at the same station and forward speed, with accelerations +a and −a. Which combination of the pulls would change with added drag alone, and which with added mass alone?",
  diagram:drawing("Same velocity, opposite accelerations",
    "Two trials have rightward velocity, leftward drag D and rightward pulls of 26 and 17 newtons. The acceleration on the first is rightward and on the second leftward.",214,<>
    {rect(152,46,116,40)}{rect(152,147,116,40)}
    {label(210,71,'+1.5 m/s²')}{label(210,172,'−1.5 m/s²')}
    {arrow(152,65,61,65)}{arrow(152,166,61,166)}
    {label(97,51,'D',red)}{label(97,151,'D',red)}
    {arrow(268,65,378,65)}{arrow(268,166,340,166)}
    {label(325,51,'26 N',red)}{label(317,151,'17 N',red)}
    {arrow(168,27,250,27,motion)}{label(142,31,'v',motion)}
    {arrow(168,127,250,127,motion)}{label(142,131,'v',motion)}
    {path('M30 104H390',.8,gray,'none','2 5')}
  </>)
} satisfies Study
