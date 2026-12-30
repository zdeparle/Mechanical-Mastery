import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,motion,ink,wash,gray,red,rect,arrow,label,path,hub} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Distinguish the energy in one stop from a repeated thermal duty.",
  reading:shigley("16–8",858,859,"Track the rotational energy that disappears while the shaft slows. Then include the translating carriage through the drive constraint."),
  lesson:section("What energy must the brake absorb?",
    t("Breaking the motor circuit can leave a moving bridge. If the coupling stays engaged, the rotating parts and the translating mass must come to rest together. Begin with the kinetic energy immediately before braking."),
    t("Let J include only rotating parts referred to the brake shaft. Write m separately for the translating mass. With no change in height, no further drive work and the brake as the only energy sink,","Q_{\\rm stop}=\\tfrac12 m v^2+\\tfrac12 J\\omega^2"),
    t("Do not count the head a second time if the supplier already reflected its inertia to the shaft. A short stopping distance also requires a torque check. Energy alone says nothing about peak temperature or the time available.")),
  worked:example("Compare one stop with a repeated cycle",
    "During a simulated endurance run the brake dissipates 1.8 J every 3 s. Braking lasts 0.12 s each time. Compare mean cycle power with mean power during the stop.",
    [t("Both averages use the energy of one stop but have different time windows.","\\bar P_{\\rm cycle}=1.8/3=0.60\\ {\\rm W},\\quad \\bar P_{\\rm stop}=1.8/0.12=15\\ {\\rm W}"),
     t("Braking occurs for only 4% of the cycle. Temperature within the friction layer depends on the short heat input.")],
    "The mean during a stop can still be below the peak."),
  calculation:numerical(
    "A horizontal carriage of 6 kg moves at 0.40 m/s. The connected rotating components have combined inertia 0.002 kg·m² at the brake shaft, excluding the carriage. Shaft speed is 30 rad/s. A simulated stop removes all motion through the brake alone. No motor work is added. Find the energy dissipated.",
    "Energy per stop","J",1.38,0.001,"Keep translation and rotation separate until both are in joules.",
    [t("The translating mass carries 0.48 J. The rotating components carry 0.90 J.","Q=0.5(6)(0.4)^2+0.5(0.002)(30)^2=1.38\\ {\\rm J}"),
     t("With no other sink the brake absorbs both contributions.")],
    "The rotating contribution is larger even though the carriage has substantial mass.",
    [[0.9,"This accounts only for rotation. The stated inertia excludes the translating mass."]]),
  judgment:decide(
    "In a repeat simulation, speed and inertia stay fixed but braking torque doubles. The brake remains the only energy sink. Which conclusion follows from the energy balance alone?",[
      ["The total dissipated energy per stop stays the same.","Initial and final energy are unchanged. The heat input can occur over a shorter time."],
      ["The energy per stop doubles.","Increasing the torque also changes how far the shaft turns before stopping."],
      ["The peak lining temperature is unchanged.","A transient temperature needs the heat partition, timing and thermal properties."],
    ],0,"Start with the same two speed states.",
    [t("Integrating torque over stopping angle must give the same work in both runs. A torque rating and a thermal rating answer different questions.")],
    "For a real brake, this classroom balance cannot establish safe stopping performance."),
  response:[
    "My energy inventory for one stop includes the translating masses, each rotating inertia and its speed just before braking. Use one reference shaft for reflected inertia and check whether the supplier has already included the moving carriage.",
    "Stopping time needs the net braking torque as speed falls, including any delay before engagement. Repeat duty also needs the interval between stops, the fraction of the energy retained as heat and a cooling record. A successful first stop cannot establish the temperature at the tenth.",
  ],
  record:"Separate energy, stopping time and thermal recovery. Name the missing evidence for each claim in the simulated fault review.",
  diagram:drawing("Two stores of kinetic energy",
    "A rotating shaft at 30 rad/s is connected to a carriage of 6 kg translating at 0.40 m/s. The brake is the only energy sink.",204,<>
    {hub(93,101,48)}{path('M39 103A54 54 0 0 1 139 72',1.75,motion,'none','6 4')}{arrow(131,62,139,72,motion)}
    {label(89,31,'30 rad/s',motion)}
    {path('M93 53H289',2)}{rect(258,45,110,46,wash,ink,3)}{label(313,74,'6 kg')}
    {rect(218,92,173,10)}{arrow(243,30,370,30,motion)}{label(310,18,'0.40 m/s',motion)}
    {path('M39 121Q93 196 147 121L133 116Q93 171 53 116Z',1.5,red,paper)}
    {label(93,186,'Brake',red)}{label(283,160,'J = 0.002 kg·m²',gray)}
  </>)
} satisfies Study
