import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,paper,motion,ink,wash,gray,red,circle,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Estimate fluid drag separately from contact and alignment losses in a trial journal.",
  reading:shigley("12–3",628,629,"Follow the thin film model from surface velocity to torque. Check whether radial or diametral clearance appears in the velocity gradient."),
  lesson:section("Where did the extra torque come from?",
    t("An unloaded drive can take more torque on a cold morning. Consider a candidate guide with a lightly loaded rotating journal. A uniform lubricant film separates two surfaces moving at different speeds."),
    t("For a concentric journal of radius r and length L turning at ω radians per second, the surface speed is rω. A linear velocity profile across a small radial clearance c gives the shear stress. Its area is 2πrL.","\\tau=\\frac{\\mu r\\omega}{c},\\qquad T=2\\pi r^2 L\\tau"),
    t("This is a Newtonian, fully flooded, thin-film estimate. An eccentric loaded bearing, rubbing seal or dry start requires more evidence. A torque difference alone cannot isolate which loss changed.")),
  worked:example("Separate clearance from viscosity",
    "A test stand keeps journal geometry and speed fixed except for a change of radial clearance from 40 to 32 μm. The oil’s dynamic viscosity falls to 60% of its initial value. Find the ratio of new to old drag torque.",
    [t("At constant radius, length and speed, film torque scales with viscosity divided by clearance.","\\frac{T_2}{T_1}=0.60\\left(\\frac{40}{32}\\right)=0.75"),
     t("The lower viscosity more than compensates for the smaller clearance.")],
    "With unchanged viscosity, closing the clearance would have raised torque by 25%."),
  calculation:numerical(
    "A concentric, lightly loaded test journal has 10 mm radius and 20 mm wetted length. Its diametral clearance is 80 μm. It turns at 50 rad/s in a full Newtonian film of dynamic viscosity 0.040 Pa·s. Use linear shear across the radial gap and neglect end effects. Find the resisting torque magnitude.",
    "Fluid torque","N·mm",6.283185307179586,0.002,"Halve the diametral clearance. Multiply film shear by wetted area and journal radius.",
    [t("The radial gap is 40 μm. Surface speed is 0.50 m/s, so the uniform shear stress is 500 Pa.","T=500(2\\pi)(0.010)^2(0.020)=0.006283\\ {\\rm N\\,m}"),
     t("The result is 6.283 N·mm after conversion.")],
    "Scaling the length alone would scale the torque in direct proportion.",
    [[3.141592653589793,"The velocity gradient spans half the diametral clearance."]]),
  judgment:decide(
    "At a fixed shaft speed the observed torque changes sharply whenever a small sideways force is applied. Which check bears most directly on the journal model?",[
      ["Measure the shaft center relative to the bore and check for contact.","A side load may create an eccentric film or introduce contact."],
      ["Convert the logged angular speed to rpm.","The speed units do not test concentricity."],
      ["Treat every torque change as a viscosity measurement.","Viscosity cannot be inferred uniquely if the film geometry also changes."],
    ],0,"Consider which geometric assumption the added force challenges.",
    [t("A nearly concentric fluid film is a useful reference state. Shaft displacement can redistribute film thickness and create pressure forces, or allow rubbing.")],
    "Record lubricant temperature as well as shaft position before interpreting the residual."),
  response:[
    "At fixed shaft speed, log input torque and lubricant temperature, then measure shaft position relative to the housing in two planes. A torque increase that follows viscosity with steady alignment is consistent with film drag. It still does not identify the cause by itself.",
    "One check is to compare runs at the same speed and temperature with different alignment readings. A misaligned journal can produce a varying gap or local contact. Either breaks the assumption of uniform film thickness behind the estimate.",
  ],
  record:"Add a torque measurement and an independent alignment observation to the interface test. Explain what could invalidate the film model.",
  diagram:drawing("Journal section and radial gap",
    "A shaft is centered in a circular sleeve. Fluid fills the enlarged annular gap. The 80 micrometer dimension is total diametral clearance. Wetted length is 20 mm.",216,<>
    {circle(112,106,87,wash)}{circle(112,106,72,paper)}{circle(112,106,55,wash)}
    {axis(15,106,207,106)}{axis(112,9,112,203)}
    {path('M67 106H112V95',1,gray)}
    {path('M63 133L111 106',1.3,red)}
    {label(112,87,'r = 10 mm',ink,'middle',14)}{path('M160 65L225 31H245',1,gray)}{label(252,36,'Film',gray,'start')}
    {label(227,83,'L = 20 mm',ink,'start')}{label(227,112,'2c = 80 μm',ink,'start')}
    {label(227,143,'ω = 50 rad/s',motion,'start')}{label(227,181,'Gap enlarged',gray,'start')}
  </>)
} satisfies Study
