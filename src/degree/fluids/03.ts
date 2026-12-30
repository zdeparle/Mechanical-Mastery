import figures from '../figures/fluids/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Hydrostatic forces, buoyancy and stability',
  question:'Why does a gate that carries the right total load still overload its latch, and why can a floating platform tip even when it displaces enough water?',
  goals:['Integrate a pressure distribution to find its resultant and line of action.','Find buoyancy from displaced fluid and identify the center of buoyancy.','Assess initial floating stability about a stated heel axis.'],
  needs:['First and second moments of area.','Moment equilibrium and liquid pressure versus depth.'],workshop:'10-01',
  onPaper: {
    after:"Replace the submerged shape by the fluid it displaces",
    title:"A float hidden below the surface",
    ask:"A vertical cylindrical float of area 0.0100 m², height 0.300 m and mass 2.70 kg sits across the interface between deep layers of oil and water. Densities are 800 and 1000 kg/m³. Its top stays below the free surface. A frictionless guide keeps it upright. Neglect surface tension and motion of the interface far away. How far does the equilibrium position shift after a 0.100 kg mass is added inside it? Use g = 9.81 m/s².",
    steps:[
      {text:"Let d be the length below the oil–water interface. Both layers support the body. Divide the vertical balance by g and add the two displaced masses.",
        math:"m=A[\\rho_o(H-d)+\\rho_w d]=2.40+2.00d"},
      {text:"Here m is in kilograms and d in meters. The initial 2.70 kg needs 0.150 m of water immersion. At 2.80 kg the required length is 0.200 m, a 50 mm descent."},
      {text:"Each downward increment exchanges oil displacement for water displacement. The density difference sets the increase in upward force per meter of descent.",
        math:"\\frac{dF_B}{dd}=gA(\\rho_w-\\rho_o)=19.62\\ \\mathrm{N/m}"},
    ],
    verify:"A 50 mm descent adds 0.981 N of buoyant force, equal to the added weight. If the densities matched, moving a fully submerged cylinder across the interface would produce no change in buoyancy.",
  },
  sections:[
    s('Replace a distributed pressure by force and moment',
      t('A flat gate holds liquid on one side and the same atmospheric pressure acts above the free surface and on the dry side. Taking gauge pressure leaves p = ρgy at vertical depth y. At rest every force element is normal to the gate.'),
      t('Integrate pressure over the submerged face. With uniform density the area average of a linear depth field equals the depth of the area centroid. This determines the force magnitude on a plane.',String.raw`F=\int_Ap\,dA=\rho gA\bar y`),
      t('For a vertical face, equate moments about the free-surface axis. The parallel-axis theorem separates the centroid depth from a positive correction involving the horizontal centroidal second moment of area.',String.raw`y_{cp}=\frac{\int_A y^2\,dA}{A\bar y}=\bar y+\frac{I_G}{A\bar y}`),
      t('For this vertical face the center of pressure is deeper than the area centroid. The depth alone need not fix its lateral position. For a face symmetric about a vertical line, matching pressure at mirrored points puts the resultant on that line. On an inclined gate use the distance along the surface for moments and vertical depth for pressure. A constant offset pressure across the two sides adds a separate force through the centroid.')),
    {title:'Can a gate need a latch when the net pressure force is zero?',steps:[
      {text:'A gate 0.60 m wide extends 1.20 m from its upper hinge at 30° below horizontal. The hinge runs across the width. The hinge lies 0.50 m below a water surface open to air. Uniform gas pressure on the other side is 8 kPa gauge. Use water specific weight 10 kN/m³. Ignore gate weight and hinge friction.'},
      {text:'Measure s in meters down the gate. Use the vertical drop for pressure, then use s itself as the moment arm because pressure acts normal to the face.',
        math:'\\Delta p(s)=10(0.50+0.50s)-8=-3+5s\\quad(\\mathrm{kPa})'},
      {text:'The signed forces on the two halves cancel. Their moments about the hinge leave a couple tending to push the lower half toward the gas.',
        math:'F=0,\\qquad M=0.60\\int_0^{1.20}s(-3+5s)\\,ds=0.432\\ \\mathrm{kN\\,m}'},
      {text:'A latch pushing perpendicular to the gate at its lower edge must supply 0.360 kN toward the water. There is no single center of pressure for this net load. Any zero force would give zero moment, wherever you placed it.'}
    ]},
    s('Replace the submerged shape by the fluid it displaces',
      t('Imagine a parcel of resting liquid with the shape of the submerged object. Pressure forces from surrounding liquid must balance the weight of this parcel. Replacing it by the object leaves the same resultant pressure force on the wetted shape.'),
      t('In a uniform fluid the buoyant force acts upward through the centroid of the displaced volume B. For a freely floating body it balances the total weight, including payload.',String.raw`F_B=\rho g V_{\rm displaced},\qquad V_{\rm float}=\frac{m_{\rm total}}{\rho}`),
      t('A cable or small support adds an external force to the free-body diagram. The displaced-weight result assumes liquid can exert pressure on the submerged boundary, including underneath. If a flat base seals against the floor, integrate pressure over the actual wetted faces and include the contact reaction.')),
    s('Check the first few degrees of heel',
      t('As a floating platform tilts, the submerged wedge on one side grows while the other shrinks. The center of buoyancy moves. For small heel of a symmetric hull the updated buoyancy line crosses the upright centerline at the metacenter M.'),
      t('Let K be a fixed bottom datum. For the initial heel axis use the second moment of the waterplane about its centroidal axis of rotation. Subtract the gravity-center height from the metacenter height.',String.raw`BM=\frac{I_{\rm waterplane}}{V_{\rm displaced}},\qquad GM=KB+BM-KG`),
      t('Positive GM gives an initial restoring moment of magnitude approximately W GM times the small angle in radians. Negative GM gives a destabilizing tendency. A free liquid surface inside, large heel or deck immersion requires further analysis. This screen alone cannot establish stability through a full motion.'))
  ],
  worked:[
    ex('Place a latch','A vertical rectangular gate is 1.0 m wide and 1.5 m deep, with its upper hinge at the free surface. A horizontal latch acts at the bottom, normal to the gate. Take the hinge as frictionless and the weight line through its axis. The dry side and liquid surface share atmospheric pressure. Find the required latch force. Use water density 1000 kg/m³ and g = 9.81 m/s².',[
      t('The wetted area is 1.5 m² and centroid depth 0.75 m. Force is 11.036 kN. A triangular distribution places the resultant at two thirds of the depth, 1.0 m below the hinge.'),
      t('Taking moments about the hinge gives latch force 11.03625 × 1.0/1.5 = 7.3575 kN, about 7.358 kN.')],
      'Using the area centroid for the moment would underpredict the latch force by one quarter.'),
    ex('Read a submerged scale','A 20 kg block of volume 0.006 m³ hangs fully submerged in still water of density 1000 kg/m³. Find the supporting cable tension for g = 9.81 m/s².',[
      t('The displaced fluid has mass 6 kg. The buoyancy of 58.86 N acts upward.'),
      t('Tension is the remaining weight, (20 − 6) × 9.81 = 137.34 N.')],
      'A block of equal mass and larger volume would load the cable less until it became buoyant enough to slacken it.'),
    ex('Check a rectangular float','A rectangular box float with a flat bottom and vertical sides has a 2.0 m long by 1.2 m wide waterplane and a 0.30 m draft. Take the bottom as the height datum and assume fixed contents. KG = 0.42 m. Find initial GM about the long centerline.',[
      t('The underwater volume is 0.72 m³ and KB = 0.15 m. The waterplane second moment is 2 × 1.2³/12 = 0.288 m⁴.'),
      t('BM is 0.40 m. The initial height GM = 0.15 + 0.40 − 0.42 = 0.13 m, giving a restoring tendency.')],
      'The transverse width is cubed because roll is about the long axis.')
  ],
  practice:[
    num('A vertical plate with one wet side has submerged area 2 m² and centroid 2 m below a free surface. Both air sides share atmospheric pressure. Use ρ = 1000 kg/m³ and g = 9.81 m/s². Find net force magnitude.','Resultant','kN',39.24,.005,'Multiply gauge pressure at the centroid by submerged area.',[
      t('The mean pressure is 19.62 kPa. Over 2 m² this gives 39.24 kN.')],
      'The location of the resultant requires a separate moment.'),
    num('A vertical rectangular wall starts at the free surface and reaches 3 m below it. Net pressure rises linearly from zero. At what depth does the resultant act?','Pressure depth','m',2,.001,'Take the centroid of the pressure triangle measured from its thin end.',[
      t('The ratio of the second to first depth moment is (3³/3)/(3²/2) = 2 m.')],
      'More pressure acts on the deeper half.',[[1.5,'That is the depth of the area centroid.']]),
    num('A small float displaces 0.080 m³ of a liquid of density 950 kg/m³. No moorings or other supports act. Find the total floating mass.','Mass','kg',76,.01,'Equate the two weights and cancel g.',[
      t('At floating equilibrium, neglect air buoyancy and surface tension. The weight balances the displaced liquid’s weight. Gravity cancels, giving a total mass of 950 × 0.080 = 76 kg.')],
      'The force would require a further multiplication by gravity.'),
    decide('A rigid float carries a mass that moves upward along its centerline. The upright displacement and waterplane stay fixed. What happens to the signed initial metacentric height GM?',[
      ['It decreases.','The buoyancy geometry remains fixed and KG increases.'],['It increases.','Raising G shortens the vertical distance from G up to M.'],['It stays fixed.','The position of the mass matters for stability.']],0,'Identify which term changes in KB + BM − KG.',[
      t('Fixed upright geometry keeps the center of buoyancy and the metacenter M fixed. Raising a mass raises the combined center of gravity G. The signed height GM decreases by the rise of G, even if the float stays upright.')],
      'Floating at the intended draft does not establish a restoring moment.')
  ],
  assignment:assignment('Move a battery without changing draft','An ideal rectangular pontoon floats level in still fresh water of density 1000 kg/m³. Its vertical sides give a 3.0 m by 1.50 m waterplane. Total mass is 1800 kg and KG = 0.58 m. A 360 kg battery moves vertically upward by 0.55 m on the centerline. Ignore free liquid inside. Treat the hull as a box over the submerged depth.',
    ['Determine draft, KB and BM about the longitudinal axis.','Find GM before and after the battery move. Interpret the sign.','Determine the largest upward battery shift consistent with a specified initial GM of at least 0.05 m. State a limitation.'],
    [t('Displacement is 1.8 m³. The draft is 1.8/4.5 = 0.40 m and KB = 0.20 m. With I = 3 × 1.5³/12 = 0.84375 m⁴, BM = 0.46875 m.'),
     t('Initially GM = 0.08875 m. KG increases by (360/1800) × 0.55 = 0.11 m. The resulting GM of −0.02125 m indicates an initially unstable upright state.'),
     t('Allow at most 0.03875 m rise of the combined center of gravity. The battery limit is 0.03875/0.20 = 0.19375 m. Large-angle behavior, reserve buoyancy and dynamic loading lie outside this initial check.')]),
  readings:[reading("Purdue ME 309 · Hydrostatic Pressure Forces and Center of Pressure","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/HydrostaticPressureForces_Reading.pdf",'Compare the depth of the area centroid and the line of action of pressure.'),reading("Purdue ME 309 · Buoyant Forces and Center of Buoyancy","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/BuoyantForce_Reading.pdf",'Identify the displaced volume and how its centroid changes as a float heels.')]
} satisfies Week
