import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,inside,paper,red,rect,arrow,span,label,hatch} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Separate average bond shear from local load transfer at the ends of an overlap.",
  reading:shigley("9–9",510,512,"Inspect how a double lap transfers force. Find where the adhesive shear varies along the overlap and where a uniform stress estimate loses information."),
  lesson:section("A longer bond and a crack at the edge",
    t("A narrow scale carrier lifts near a bond end after the frame warms. A repair doubles the overlap at unchanged width. At the same applied pull this halves the average shear, yet a crack starts at the same end. Where does the tensile load leave the carrier?"),
    t("Consider a symmetric double lap with two identical bonded faces of width b and length L. Symmetry divides the total axial load P equally between the faces. Force equilibrium fixes an average shear magnitude.","\\bar\\tau=\\frac{P}{2bL}"),
    t("The adhesive loads the outer strips progressively as the center strip sheds force. The resulting shear is rarely uniform. End stress, mismatch strain and any opening displacement matter when comparing the failed mount with a revised one.")),
  worked:example("Change the number of active faces",
    "A symmetric test coupon transfers 450 N through two bonded faces, each 15 × 20 mm. Find the average shear on a face, then estimate the average required if one entire face is lost at the same load.",
    [t("Initially each face carries 225 N over 300 mm². The single remaining face must carry all 450 N for equilibrium.","\\bar\\tau_2=0.75\\ {\\rm MPa},\\qquad \\bar\\tau_1=1.50\\ {\\rm MPa}"),
     t("The new load path can introduce bending as well. The second average cannot predict peak shear or continued load capacity.")],
    "Check which faces actually transfer load before counting bond area."),
  calculation:numerical(
    "A symmetric double-lap scale mount transfers 840 N in axial tension. The two identical rectangular adhesive layers are each 20 mm wide with 35 mm overlap. Assume equal sharing between intact faces. Find average shear stress on one face.",
    "Average shear","MPa",0.6,0.001,"Divide the total force between two parallel bond areas.",
    [t("Each face carries 420 N over 20 × 35 = 700 mm².","\\bar\\tau=\\frac{420}{700}=0.600\\ {\\rm N/mm^2}"),
     t("This is the face average. No local peak follows from the area alone.")],
    "Two faces at this average transfer 840 N.",
    [[1.2,"You put the whole applied force through one of two equal faces."]]),
  judgment:decide(
    "A crack returns at the same overlap end after lengthening the bond. The average shear has fallen. What evidence would best distinguish an end concentration from a uniformly weak adhesive?",[
      ["A second average calculated in pascals.","A change of units supplies no spatial evidence."],
      ["A map of local deformation near both ends and an independent material coupon test.","The field can expose concentrated transfer. A separate test can check the adhesive batch."],
      ["The total adhesive mass in the assembly.","Mass cannot locate the load transfer or assess local preparation."],
    ],1,"Separate where the joint is stressed from how strong the adhesive is.",
    [t("Compare the two end regions under the same thermal and mechanical cycle. Record failure location and surface preparation with the comparison coupon.")],
    "A failure diagnosis should identify an observation capable of contradicting it."),
  response:[
    "My sketch of a symmetric double lap shows the central strip carrying the full incoming force. The two adhesive layers transfer that load progressively to the outer strips. At a section beyond complete transfer, each identical outer strip carries half the force.",
    "I would retain the original crack location and load, then compare end opening and strain near both overlap ends under the same loading. More overlap reduces the average shear at a given force. It need not remove local peel at the end where the first crack appeared.",
  ],
  record:"Draw the load path through the repair and identify the observations needed at the ends. Keep the original failed record.",
  diagram:drawing("Two loaded adhesive layers",
    "A middle strip is pulled to the left by 840 N. Two identical overlapping outer strips react to the right. The bond length is 35 mm and each face is 20 mm wide.",221,<>
    {rect(65,99,199,22,paper)}
    {hatch(148,69,199,21)}{hatch(148,130,199,21)}
    {rect(148,90,116,9,inside,inside)}{rect(148,121,116,9,inside,inside)}
    {arrow(65,110,10,110)}{label(68,86,'840 N',red)}
    {arrow(348,79,376,79)}{arrow(348,140,376,140)}
    {span(148,264,42,66,'35 mm')}
    {label(206,189,'Width into page · 20 mm')}
  </>)
} satisfies Study
