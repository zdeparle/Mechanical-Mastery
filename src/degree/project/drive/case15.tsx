import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,motion,gray,red,circle,arrow,label,path,hub} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Reconstruct the actual gear train from tooth counts, direction and shaft speed.",
  reading:shigley("13–13",703,704,"Trace the rotations through each external mesh. Mark which wheels are locked to the same shaft and which act only as idlers."),
  lesson:section("An identical output speed can conceal a changed drive",
    t("The controller can hide a swapped reduction by changing motor speed. Compare encoder records at both ends. Then check the gear count and rotation direction on the build record."),
    t("With parallel axes viewed from the same side, each external mesh reverses the direction of rotation. If one idler serves both meshes, its tooth count appears once above and once below the fraction bar.","\\frac{n_o}{n_i}=\\left(-\\frac{N_i}{N_b}\\right)\\left(-\\frac{N_b}{N_o}\\right)"),
    t("An idler still sets shaft spacing and carries mesh loads. Two unequal gears fastened to one intermediate shaft form a compound stage. Keep both counts in that calculation.")),
  worked:example("Distinguish a compound stage",
    "An 18-tooth input turns a 54-tooth gear. A 20-tooth pinion on the same intermediate shaft drives a 40-tooth output. At 480 rpm input, what speed and relative direction should the log show?",
    [t("Use the velocity ratio at each external mesh. The second pinion turns at the speed of the 54-tooth gear.","n_o=480(-18/54)(-20/40)=80\\ {\\rm rpm}"),
     t("The output turns in the same sense. A simple idler would have left a much higher speed.")],
    "Intermediate shaft speed has magnitude 160 rpm."),
  calculation:numerical(
    "A scanner drive has three external spur gears in one plane. The input has 20 teeth, the free idler 30 and the output 60. The axes are parallel. The input turns at 540 rpm clockwise as viewed from the cover. Find output speed as a magnitude.",
    "Output speed","rpm",180,0.01,"Cancel the idler count only after writing the two mesh equations.",
    [t("The idler turns at 360 rpm counterclockwise. Its teeth drive the 60-tooth wheel.","|n_o|=540\\frac{20}{30}\\frac{30}{60}=180\\ {\\rm rpm}"),
     t("The output turns clockwise as seen from the cover.")],
    "Equal pitch-line speeds give 20 × 540 = 60 × 180.",
    [[360,"That is the idler speed. Carry it through the second mesh."]]),
  judgment:decide(
    "The technician photographs only the input and output gears. A replacement idler with a different tooth count is proposed. What can the ideal speed ratio establish before installation?",[
      ["The original bearing locations will still work.","The replacement pitch radius changes both required center distances."],
      ["The original output speed ratio can be preserved, but geometry needs a separate check.","The idler tooth count cancels from the ratio while its radius sets the distances."],
      ["The output must run more slowly with any larger idler.","The second mesh compensates for the first ratio change."],
    ],1,"Compare the pitch radii needed for simultaneous contact.",
    [t("A larger idler may demand a different shaft location even with the same tooth module. Check both center distances, contact and housing clearances.")],
    "A matching speed log cannot identify every part inside the housing."),
  response:[
    "For example, viewed from the same side of all three parallel shafts, let a clockwise 20-tooth pinion drive a 40-tooth gear. On that shaft a 15-tooth pinion drives a 45-tooth output. The intermediate shaft turns counterclockwise at half input speed. The output turns clockwise at one sixth input speed.",
    "An indexed coupling installed one tooth out of phase can preserve the speed ratio but shift the carriage at the home mark. I would record the angular witness marks as well as the tooth counts, then verify home position against an independent reference.",
  ],
  record:"Enter tooth counts, the viewing side and shaft directions against the actual revision. Identify an assembly change that the speed ratio would miss.",
  diagram:drawing("Pitch circles viewed from the cover",
    "The input circle has 20 teeth and meshes with a 30-tooth idler. The idler meshes with a 60-tooth output. The input turns clockwise.",252,<>
    {hub(60,119,30)}{hub(135,119,45)}{hub(270,119,90)}
    {axis(14,119,380,119)}{circle(90,119,3.5,red,red)}{circle(180,119,3.5,red,red)}
    {path('M24 91A47 47 0 0 1 94 88',2,motion,'none','5 3')}{arrow(84,80,94,88,motion)}
    {label(53,49,'540 rpm',motion)}
    {label(60,172,'20 T')}{label(136,189,'30 T')}{label(270,238,'60 T')}
    {label(60,192,'Input',gray)}{label(136,209,'Idler',gray)}{label(270,173,'Output')}
  </>)
} satisfies Study
