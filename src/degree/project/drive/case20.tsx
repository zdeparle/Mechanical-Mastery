import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,paper,gray,red,rect,arrow,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Split a separating load between bolt extension and relief of member compression.",
  reading:shigley("8–7",447,448,"Follow the preload point on the joint diagram. Keep the bolt force and the magnitude of member compression distinct as the external load rises."),
  lesson:section("What happens to clamp force when the cover lifts?",
    t("A lifting force on the motor bracket stretches its bolt and lets the compressed plates recover part of their thickness. Until contact opens, those changes in length must be compatible."),
    t("Use effective axial stiffnesses kᵦ and kₘ for the bolt and members. Let P be the external separating load per bolt and Fᵢ the initial preload. The remaining compression below is a positive magnitude.","C=\\frac{k_b}{k_b+k_m},\\quad F_b=F_i+CP,\\quad F_c=F_i-(1-C)P"),
    t("At zero compression the model reaches separation. Do not extrapolate a negative contact pressure. Eccentric loading, prying and load redistribution need a different model.")),
  worked:example("The preload is internal",
    "A single centrally loaded joint has 6 kN preload, C = 0.25 and external separation load 4 kN. Contact remains closed. Compute the bolt tension and the compression between plates.",
    [t("The bolt gains 1 kN while the plates shed 3 kN of compression.","F_b=6+1=7\\ {\\rm kN},\\qquad F_c=6-3=3\\ {\\rm kN}"),
     t("The two internal forces differ by the applied 4 kN.")],
    "Adding the whole external load to the bolt would violate the assumed stiffness split."),
  calculation:numerical(
    "A centered single-bolt bracket has 5 kN preload. The bolt stiffness is 100 kN/mm and the member stiffness is 400 kN/mm. A 3 kN external force pulls the joint apart. Assume linear behavior with no prying. What compression magnitude remains between the plates?",
    "Remaining compression","kN",2.6,0.001,"The member share is one minus the bolt share.",
    [t("The bolt fraction is 100/(100 + 400) = 0.20. The member compression therefore decreases by 0.80 × 3 kN.","F_c=5-0.80(3)=2.60\\ {\\rm kN}"),
     t("The positive result is consistent with continued contact. Bolt tension reaches 5.60 kN.")],
    "Bolt tension less member compression equals 3.00 kN.",
    [[5.6,"That is tension in the bolt. How much compression remains in the plates?"]]),
  judgment:decide(
    "A load sweep predicts a negative compression magnitude using the closed-joint equation. What should the model do beyond that point?",[
      ["Remove the tensile contact force and reconsider the separated load path.","An unbonded interface cannot pull across an open gap."],
      ["Take the absolute value and continue using the same split.","That would restore compression as the gap opens."],
      ["Keep the original split up to the bolt yield load.","Contact loss can change stiffness well before yielding."],
    ],0,"Test the physical meaning of a negative contact force.",
    [t("Find the load at zero compression. For higher loads, release the contact constraint and solve equilibrium with the remaining active elements.")],
    "State whether the joint can still maintain the alignment required by the sensor."),
  response:[
    "While the clamped faces remain in contact, the bolt takes part of the separating load and the members lose compression. At the first loss of local contact, that joint model needs to be reconsidered. Beyond full separation the faces cannot transmit tension.",
    "Plot bolt force and gap against applied pull. A rising gap at the opening edge, together with a change in slope of bolt force, is stronger evidence than a slope change alone. An eccentric load can open one edge while the opposite edge is still compressed.",
  ],
  record:"Identify the event that invalidates the joint stiffness split and the indication that would reveal it in the simulated bracket.",
  diagram:drawing("Preloaded joint under separation",
    "A centered bolt compresses two plates. Equal external loads of 3 kN act upward on the top plate and downward on the lower plate. Preload is 5 kN.",233,<>
    {hatch(110,71,200,42)}{rect(110,113,200,42,paper)}
    {rect(195,61,30,121,paper)}{rect(178,51,64,20)}{rect(178,155,64,22)}
    {path('M196 160h28 M196 166h28 M196 172h28',1,gray)}
    {axis(210,38,210,198)}
    {arrow(148,69,148,20)}{arrow(272,69,272,20)}
    {arrow(148,156,148,205)}{arrow(272,156,272,205)}
    {label(210,20,'3 kN total',red)}{label(210,225,'3 kN total',red)}
    {path('M229 127H334V105',1,gray)}{label(356,96,'5 kN')}{label(360,76,'Preload')}
  </>)
} satisfies Study
