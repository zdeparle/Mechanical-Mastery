import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,motion,ink,wash,gray,red,circle,rect,arrow,span,label,hatch,path,coil} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Estimate a helical spring rate and the frequency of a single moving mass.",
  reading:shigley("10–3",528,528,"Trace the active turns through the spring rate formula. Use the mean diameter D through the wire centers in the diagram, then apply the rate in the separate one-mass model."),
  lesson:section("Predict the tensioner mode from its spring",
    t("A belt tensioner can move even when the motor is holding position. A tap in a simulation reveals an oscillation. Use the spring geometry to predict whether that mode could belong to the tensioner."),
    t("For a close-coiled round-wire spring take mean coil diameter D, wire diameter d, shear modulus G and active turns Nₐ. Neglect direct shear deflection. A guided mass M with a massless spring then has an undamped frequency f.","k\\simeq\\frac{G d^4}{8D^3N_a},\\qquad f=\\frac{1}{2\\pi}\\sqrt{\\frac{k}{M}}"),
    t("Convert k to N/m before using kilograms. Seat compliance and the effective mass of a long spring can shift the observed frequency. A single spectral peak does not identify the moving part.")),
  worked:example("Change the wire without changing the coil diameter",
    "A spring is replaced by one with 10% larger wire diameter, unchanged mean coil diameter, active turns and material. With the same moving mass and negligible spring mass, how do rate and frequency change?",
    [t("The rate depends on the fourth power of wire diameter. The frequency depends on the square root of rate.","k_2/k_1=1.1^4=1.4641,\\qquad f_2/f_1=1.1^2=1.21"),
     t("The rate increases by 46.41% and the frequency by 21%.")],
    "A constant outside diameter would change the mean diameter as well."),
  calculation:numerical(
    "The simulated tensioner spring has round wire d = 2 mm, mean coil diameter D = 20 mm and 8 active turns. Use G = 80,000 N/mm². Ignore direct shear deflection and end effects. Find its approximate axial rate before coil contact.",
    "Spring rate","N/mm",2.5,0.001,"Use the fourth power of wire diameter and the cube of mean coil diameter.",
    [t("With all lengths in millimeters the given shear modulus produces force per millimeter.","k=\\frac{80000(2)^4}{8(20)^3(8)}=2.5\\ {\\rm N/mm}"),
     t("An additional millimeter would require another 2.5 N in the linear model.")],
    "The corresponding SI stiffness is 2,500 N/m.",
    [[20,"That is the rate for one active turn. All eight turns contribute deflection."]]),
  judgment:decide(
    "The team attributes an observed mode to the tensioner mass. A trial doubles that mass while keeping the spring unchanged, yet the measured frequency barely changes. What should the team check next?",[
      ["Accept the prediction because the spring was unchanged.","At fixed stiffness the single-mass model predicts a frequency shift."],
      ["Replace active turns with total turns to force a closer baseline fit.","A fixed change in the assumed rate cannot explain the missing mass sensitivity."],
      ["Inspect the mode shape and verify the added mass participates.","The predicted frequency ratio is close to 0.707 if the effective mass really doubles."],
    ],2,"Keep stiffness fixed and form a frequency ratio.",
    [t("A mode localized in another part of the assembly can move the tensioner only weakly. Measure relative motion at several stations and check the added mass constraint.")],
    "Use an independent perturbation to test a proposed mode assignment."),
  response:[
    "If the effective moving mass doubles and the spring rate stays fixed, the predicted frequency ratio is 1/√2, about 0.707. A peak almost unchanged in frequency would prompt me to check whether I tracked the same mode and whether the added mass moves with it.",
    "I would compare motion at the tensioner with motion at the support. I would also check whether an end coil seated during the change. Losing active turns increases spring rate and can mask part of a mass change.",
  ],
  record:"Compare the predicted change from added mass with a measured frequency ratio. Note the assumptions on active turns and mass participation.",
  diagram:drawing("Spring dimensions and guided mass",
    "A guided mass acts on a spring with eight active turns. The inset end view shows mean diameter D through the wire centers and wire diameter d.",228,<>
    {hatch(22,61,15,93)}{coil(37,108,204,8,22)}
    {rect(204,76,55,65,paper,ink,3)}{label(232,115,'M')}
    {rect(189,142,85,8)}{arrow(202,51,260,51,motion)}
    {label(120,175,'8 active turns')}{circle(341,106,52,wash)}{circle(341,106,42,paper)}
    {circle(294,106,5,red,red)}{circle(388,106,5,red,red)}
    {span(294,388,35,98,'D = 20 mm')}
    {path('M388 112v75h-14',1,gray)}{label(325,191,'d = 2 mm',red)}
  </>)
} satisfies Study
