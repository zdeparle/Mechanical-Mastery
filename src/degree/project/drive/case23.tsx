import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,ink,wash,gray,red,arrow,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Estimate a nominal tooth bending stress and describe what the Lewis model omits.",
  reading:shigley("14–1",742,744,"Look for the tooth idealized as a cantilever. Match the supplied form factor to the version of the equation that uses circular pitch."),
  lesson:section("A tooth root sees the force peak",
    t("A speed trace averaged over the whole pass can miss a short torque peak. At a gear mesh the corresponding tooth force acts over a small root section. Model one tooth carrying the entire tangential force before considering load sharing."),
    t("In the original circular-pitch form of the Lewis equation, Wₜ is tangential load, F is face width, p is circular pitch and lowercase y is the appropriate dimensionless form factor.","\\sigma_b=\\frac{W_t}{F p y}"),
    t("The circular pitch is π times the module m. Keeping the denominator unchanged therefore requires Y = πy when writing it as FmY. This nominal bending estimate still omits dynamic amplification, contact durability and uneven face loading.")),
  worked:example("Keep the same form factor convention",
    "A tooth has a nominal bending stress of 60 MPa at steady torque. In one acceleration pulse its tangential load rises by 40%. The full face width remains active. What nominal stress does the pulse give?",
    [t("Geometry and the form factor are unchanged. The equation is linear in transmitted load.","\\sigma_{\\rm peak}=1.40(60)=84\\ {\\rm MPa}"),
     t("The peak is 24 MPa above the steady value.")],
    "A change in face contact would require a second correction."),
  calculation:numerical(
    "A scanner return gear sees a measured peak tangential load of 168 N. Use face width F = 12 mm, circular pitch p = 4 mm and the matching lowercase Lewis factor y = 0.10. Assume one tooth carries the load uniformly across its width. Find nominal tooth root bending stress.",
    "Nominal bending stress","MPa",35,0.01,"Use the circular-pitch form. Face width times pitch has units of area.",
    [t("The effective denominator in this bending estimate is 12 × 4 × 0.10 = 4.8 mm².","\\sigma_b=\\frac{168}{12(4)(0.10)}=35\\ {\\rm N/mm^2}"),
     t("One N/mm² equals one MPa.")],
    "At the same load and geometry, twice the active face width would halve this estimate.",
    [[3.5,"The tooth form factor is missing from your denominator."]]),
  judgment:decide(
    "Inspection shows pitting near the pitch line while every tooth root is intact. Which review most directly addresses this damage?",[
      ["Repeat the nominal root bending calculation with more precision.","A more precise root stress still addresses a different location and failure mode."],
      ["Increase the assumed tooth count without checking the hardware.","That would change the model without establishing the actual surface condition."],
      ["Examine surface contact stress, lubrication and the repeated load history.","Pitting points to a contact durability question that the bending equation cannot settle."],
    ],2,"Locate the damage on the tooth.",
    [t("The load cycles through a small contact region on each flank. Use a contact model and the observed surface condition before proposing a change in material or alignment.")],
    "A passing bending check cannot establish surface life."),
  response:[
    "First align the torque and shaft-angle records. For a torque measured at the pinion during a loaded mesh, subtract any torque accelerating inertia between the transducer and mesh. Divide the remaining mesh torque by the pitch radius to find tangential force. A short pulse can set the root bending case.",
    "A surface check needs the number of contacts at each load, the face load distribution, surface hardness, lubricant state and mating curvature. The tooth that saw the largest bending pulse may see very few such contacts. Keep the full load history.",
  ],
  record:"Associate the largest measured drive pulse with a tooth load. List the service evidence needed for a separate surface durability review.",
  diagram:drawing("Single tooth under tangential load",
    "A schematic gear tooth projects from the rim. The 168 N tangential load acts near the tip. The face width of 12 mm is perpendicular to the profile. Circular pitch is 4 mm.",218,<>
    {path('M58 178V143H102Q129 143 134 109L151 38H199L216 109Q221 143 248 143H283V178Z',1.7,ink,wash)}
    {hatch(58,178,225,15)}{axis(175,21,175,184)}
    {arrow(314,56,204,56)}{label(263,40,'168 N',red)}
    {path('M122 132L80 101H32',1,gray)}{label(56,92,'Root')}
    {label(263,106,'p = 4 mm',ink,'start')}{label(296,149,'F = 12 mm',ink,'start')}
    {label(296,174,'y = 0.10',gray,'start')}
  </>)
} satisfies Study
