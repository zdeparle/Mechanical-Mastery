import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,gray,red,rect,arrow,span,label,support,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Challenge boundary conditions using an independent displacement prediction.",
  reading:shigley("19–6",967,967,"List the motion each restraint suppresses. Check whether the physical interface can actually transmit the corresponding force or moment."),
  lesson:section("When a converged mesh supports the wrong bridge",
    t("A polished deflection plot can hide a bad clamp assumption. Refining a mesh answers whether the discrete solution is settling down for the chosen restraints. A different question is whether those restraints represent the bridge."),
    t("Consider a uniform slender beam with a central load F. If rotations at both supports are free the center compliance is four times the compliance with both rotations fixed. These are two explicit beam models.","\\frac{\\delta_{\\rm simple}}{F}=\\frac{L^3}{48EI},\\qquad \\frac{\\delta_{\\rm fixed}}{F}=\\frac{L^3}{192EI}"),
    t("Treat the comparison as a diagnostic. Translating supports, local contact deformation or a flexible probe can put the measured compliance outside this pair. Keep one independent load case out of the model adjustment.")),
  worked:example("Choose a discriminating trial",
    "Two models give central compliances of 0.6 and 2.4 μm/N over a linear range. The measured displacement has a bounded error of ±3 μm and the force is known. Could a 2 N load guarantee separated reading intervals?",
    [t("At 2 N the predictions differ by 3.6 μm. Two possible reading intervals can overlap when the gap is at most twice the error bound.","(2.4-0.6)(2)=3.6\\ \\mu{\\rm m}<6\\ \\mu{\\rm m}"),
     t("If both models remain linear at 4 N, the predictions differ by 7.2 μm. With the same ±3 μm reading bound, the possible readings run from −0.6 to 5.4 μm and from 6.6 to 12.6 μm. The clear gap is 1.2 μm.")],
    "The test can distinguish the two predictions under these assumptions without proving either model complete."),
  calculation:numerical(
    "A simply supported beam model predicts 64 μm of sag under a centered load. A second model replaces both ends with ideal clamps. Use Euler–Bernoulli theory and the same load, material and uniform section. Both models neglect support translation. What center sag does the clamped model predict?",
    "Clamped sag","μm",16,0.01,"Take the ratio of the two center-load compliance coefficients.",
    [t("Load, span and flexural rigidity divide out when the two solutions are compared.","\\delta_{\\rm fixed}=64\\frac{48}{192}=16\\ \\mu{\\rm m}"),
     t("Fixing the end slopes makes the ideal span stiffer.")],
    "Both supports can still carry the same vertical forces even though the end moments change.",
    [[64,"The vertical constraints are the same, but the rotation constraints have changed."]]),
  judgment:decide(
    "The computed clamp model gives nearly identical displacements on three fine meshes. A physical analogue has a compliant joint. What would most directly test the restraint choice?",[
      ["Refine the middle of the span again.","A finer mesh can converge to the wrong restraint model."],
      ["Compare joint rotation and center motion against an independent load case.","These observables respond to restraint stiffness and can challenge the boundary assumption."],
      ["Make the deformed shape easier to see by magnifying it.","A display scale adds no mechanical evidence."],
    ],1,"Look for a response that the imposed condition makes impossible.",
    [t("A perfect clamp enforces zero end rotation. A measured nonzero angle beyond uncertainty challenges that assumption. The center reading shows whether the difference matters to performance.")],
    "Document the test location, reference and measurement uncertainty."),
  response:[
    "A useful observation is center motion relative to the chord between the two supports. For the same uniform beam and central force, the ideal simply supported prediction is four times the ideal fixed-end value. I would record all three points under the same load.",
    "I would compute an interval for each predicted probe reading, including both model uncertainty and instrument error. The intervals must be disjoint for an unambiguous choice. If they overlap, a more precise probe or a separate rotation measurement at an end may resolve the difference.",
  ],
  record:"Choose an observation that distinguishes the two support models. Decide how much separation is needed before the trial.",
  diagram:drawing("Two models of the same span",
    "A central downward force acts first on a pin and roller span and then on a beam clamped at both ends. The span length, cross-section and material are unchanged.",243,<>
    {rect(60,67,300,12)}{support(60,79)}{support(360,79,true)}
    {arrow(210,17,210,62)}{label(228,33,'F',red)}{label(116,40,'Simple')}
    {path('M34 128H386',1,gray,'none','2 5')}
    {rect(60,185,300,12)}{hatch(43,153,17,79)}{hatch(360,153,17,79)}
    {arrow(210,139,210,181)}{label(228,151,'F',red)}{label(118,164,'Fixed')}
    {span(60,360,229,200,'Same span')}
  </>)
} satisfies Study
