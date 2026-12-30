import figures from '../figures/materials/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Binary phase diagrams and solidification',
  question:'One alloy contains 40% of a striped eutectic region. Does that mean 40% of the alloy is the second solid phase?',
  goals:['Read phase compositions from a horizontal tie line.','Derive phase fractions from a conserved component inventory.','Separate the amount of eutectic material from the amounts of the phases inside it.'],
  needs:['Mass fractions and simultaneous equations.','Equilibrium and phase boundaries.'],
  sections:[
    s('Give each axis and boundary a job',
      t('A binary equilibrium phase diagram at fixed pressure shows the stable phases as temperature and composition change. Here the horizontal coordinate C is the mass percent of component B. Mark the overall alloy composition C₀ on that axis. A vertical line through it represents heating or cooling a closed alloy without changing its total composition.'),
      t('Above the liquidus the alloy is liquid. Below the solidus no equilibrium liquid remains. Between them a two-phase field may contain one solid and liquid. Within a two-phase field draw a horizontal line at the stated temperature. Its intersections with the boundaries give the compositions of the coexisting phases.'),
      t('An endpoint answers what is in a phase. The position of the overall composition between the endpoints tells us how much of each phase is present. A second solid may appear on cooling across a solvus as the solubility in the first falls.')),
    s('Derive the inverse lever rule',
      t('Suppose α and β coexist with compositions Cα and Cβ, with Cα less than Cβ. Name the fractions fα and fβ on a mass basis. Total mass and mass of B give two independent equations.',String.raw`f_\alpha+f_\beta=1,\qquad C_0=f_\alpha C_\alpha+f_\beta C_\beta`),
      t('Substitute fα = 1 − fβ in the B balance. The result C₀ − Cα = fβ(Cβ − Cα) gives fβ directly. The numerator measures distance to the opposite endpoint. If the alloy composition approaches Cα, the α fraction approaches one.',String.raw`f_\alpha=\frac{C_\beta-C_0}{C_\beta-C_\alpha},\qquad f_\beta=\frac{C_0-C_\alpha}{C_\beta-C_\alpha}`),
      t('On a mole-fraction axis, the same algebra returns fractions of the total moles on that basis. Multiply by the total amount to find moles in each phase. To obtain volume fractions from mass fractions, divide each mass by its phase density and normalize. Do not identify a micrograph area fraction directly with a mass fraction.')),
    {title:'What does a random section measure?',steps:[
      {text:'Suppose a prismatic two-phase specimen has constant section area A and thickness H. At depth z a complete parallel cut shows β occupying fraction p(z) of the area. A thin slice thus contains β volume A p(z) dz.'},
      {text:'Add the slices and divide by the specimen volume. For a depth sampled uniformly, this same integral gives the expected area fraction on one cut.',
        math:'\\frac{V_\\beta}{V}=\\frac{\\int_0^H A p(z)\\,dz}{AH}=\\frac1H\\int_0^H p(z)\\,dz'},
      {text:'Take a graded specimen with p(z) = 0.10 + 0.40(z/H)². The β volume fraction is 0.10 + 0.40/3 = 7/30. Averaging just the two end faces would give 0.30 instead.'},
      {text:'For densities 6 and 4 g/cm³ in β and α respectively, imagine 30 cm³ of material without pores. The masses are 42 and 92 g, so β accounts for 31.3% of the mass but only 23.3% of the volume.'},
      {text:'One field can differ substantially from the expectation. Record the sampling locations and areas. With varying cross section the volume calculation also needs the area of each slice.'}
    ]},
    s('Track a packet of liquid across a eutectic',
      t('In a simple eutectic system a liquid at the eutectic composition can transform into two solid phases at one temperature under equilibrium conditions. For an overall composition between the α endpoint at the reaction temperature and the eutectic composition, primary α forms first. The remaining liquid then reaches the eutectic composition. Farther to the α-rich side the last liquid can disappear above the reaction temperature.'),
      t('Immediately above the reaction, find the fractions of primary α and remaining liquid. In an idealized microstructure with no redistribution afterward, that remaining liquid becomes the eutectic constituent. It contains both α and β. Immediately below, use the α–β tie line to recover total fractions of each solid.'),
      t('Equilibrium assumes sufficient redistribution. During rapid solidification, diffusion through an earlier solid may be too slow and its composition can vary from core to edge. A phase diagram supplies a reference for the direction of change. It supplies no grain size or cooling time.'))
  ],
  worked:[
    ex('Close a two-phase balance','An alloy has 35 wt% B. At the chosen temperature α has 20 wt% and β has 80 wt%. Find the mass of each phase in 8.00 kg.',[
      t('The β fraction is (35 − 20)/(80 − 20) = 0.25. Thus 2.00 kg is β and 6.00 kg is α.'),
      t('The B inventories are 1.60 kg in β and 1.20 kg in α. Their sum is 2.80 kg.')],
      'The bulk label gives 0.35 × 8.00 = 2.80 kg B independently.'),
    ex('Identify the striped constituent','A model eutectic has Cα = 10, Cₑ = 60 and Cβ = 90 wt% B. An alloy at C₀ = 30 wt% B cools in equilibrium through the eutectic. Neglect further solid-state changes. What mass fraction forms the eutectic mixture? Compare the fraction of β in the whole solid with its fraction in that mixture.',[
      t('Just above the eutectic temperature, take the limiting liquid composition Cₑ and the corresponding α composition. The liquid mass fraction approaches (30 − 10)/(60 − 10) = 0.40. It all becomes eutectic mixture. The other 0.60 is primary α.'),
      t('Below the eutectic, the total β fraction is (30 − 10)/(90 − 10) = 0.25. The eutectic contains this 0.25 β plus 0.15 α on the whole-specimen basis.')],
      'The β fraction inside the striped material is 0.25/0.40 = 0.625. The tie line applied to the last liquid alone gives (60 − 10)/(90 − 10) = 0.625 as an independent check.'),
    ex('Change the reporting basis','A solid contains 50 mass% of each phase. Densities are 4.0 and 8.0 g/cm³. Find the volume fraction of the denser phase, assuming additive phase volumes and no voids.',[
      t('Choose 8.0 g of each phase. Their volumes are 2.0 and 1.0 cm³.'),
      t('The denser phase occupies 1.0/3.0 = 0.333 of the volume.')],
      'The lighter material occupies more space for the same mass.')
  ],
  practice:[
    num('An alloy contains 44 wt% B overall. At equilibrium the only phases are α with 30 wt% B and β with 70 wt% B. What percentage of the alloy mass is β?','β fraction','%',35,.05,'On a 100 g basis, account for the grams of B supplied by each phase.',[
      t('Let m be the grams of β in 100 g of alloy. The balance of B requires 0.30(100 − m) + 0.70m = 44.'),
      t('Replacing 1 g of α with β adds 0.40 g of B. The required increase over pure α is 14 g, so m = 14/0.40 = 35 g. The mass fraction is 35%.')],
      'Of the 44 g of B, α supplies 0.30(65) = 19.5 g and β supplies 0.70(35) = 24.5 g.',[[65,'This is the mass percentage of α. A mixture richer in β than α would exceed 50 wt% B.']]),
    decide('At fixed temperature and pressure, a binary alloy remains in the α + β region. As bulk composition moves toward the β end of the tie line, what changes?',[
      ['The β fraction rises at fixed phase compositions.','The same tie line now carries different weights.'],['Both phases gain the same fraction of solute.','At this temperature the boundary intersections have not changed.'],['The proportions of α and β stay fixed.','Then the original composition balance would still apply.']],0,'Hold the horizontal tie line fixed.',[
      t('The endpoints fix the phase compositions. A larger fraction of the B-rich phase is required to raise the average.')],
      'This argument holds until the edge of the two-phase field.'),
    num('A 3.00 kg alloy just above a eutectic has primary α at 5 wt% B and liquid at 45 wt% B. The alloy contains 15 wt% B. How much liquid remains?','Liquid mass','kg',.75,.001,'Compute its fraction before multiplying by mass.',[
      t('The liquid fraction is (15 − 5)/(45 − 5) = 0.25. Multiply by 3.00 kg to get 0.750 kg.')],
      'The primary α mass is 2.25 kg.'),
    num('A specimen has 20% primary α by mass. The remaining eutectic constituent is 55% β by mass. There is no other β. What is the total β mass percent?','Overall β fraction','%',44,.05,'Identify what portion of the specimen has the stated internal composition.',[
      t('The eutectic accounts for 80% of the mass. Multiply 0.80 by 0.55 for an overall fraction of 0.440 or 44.0%.')],
      'β cannot exceed the entire eutectic fraction.')
  ],
  assignment:assignment('Reconcile the metallography report','A hypothetical binary alloy has 28 wt% B. At the eutectic temperature the phase compositions are Cα = 8, Cₑ = 48 and Cβ = 88 wt% B. Treat these as the limiting tie lines immediately above and below the reaction. The final phases have densities 4.00 g/cm³ for α and 6.00 g/cm³ for β. Ignore porosity and further transformation.',
    ['Sketch the two tie lines and label the primary and eutectic mass fractions.','Find the total mass fraction of β and independently reconstruct the bulk B composition.','A representative random metallographic section gives 18% β area. Compare to an appropriate prediction and discuss sampling.'],
    [t('Above the reaction, (28 − 8)/(48 − 8) gives 0.500 liquid. Half the specimen is primary α and the rest becomes eutectic in this model.'),
     t('Below, the β mass fraction is (28 − 8)/(88 − 8) = 0.250. The reconstructed composition is 0.75 × 8 + 0.25 × 88 = 28 wt% B.'),
     t('The β volume fraction is (0.25/6)/(0.75/4 + 0.25/6) = 0.1818. Across randomly positioned sections, integrating the β areas through the thickness recovers the β volume. For equal-area fields this makes the expected area fraction 18.18%, close to the measured 18%. Compare multiple fields and section locations before claiming a precise match.')]),
  readings:[reading("DoITPoMS · Phase Diagrams and Solidification","https://www.doitpoms.ac.uk/tlplib/phase-diagrams/index.php",'Follow a cooling path through a two-phase field and locate the tie lines.'),reading("MIT OpenCourseWare · 35. Binary Phase Diagrams: Limited Solubility","https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/solid-solutions/35-binary-phase-diagrams-limited-solubility/",'Distinguish an invariant reaction from the adjoining two-phase regions.'),reading("DoITPoMS · Solidification of Alloys","https://www.doitpoms.ac.uk/tlplib/solidification_alloys/index.php",'Identify where diffusion in the growing solid can change the observed composition profile.')]
} satisfies Week
