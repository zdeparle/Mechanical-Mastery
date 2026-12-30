import figures from '../figures/materials/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Select and verify a lightweight support',
  question:'Two engineers propose lighter ties for an instrument frame. One chooses the strongest material and the other chooses the least dense. How do you decide?',
  goals:['Translate stiffness and stress requirements into competing section sizes.','Derive a material index under explicit geometric assumptions.','Recheck a preferred design at stock sizes and with a revised load.'],
  needs:['Axial extension, force balance and mass.','Directional stiffness, fatigue and material variability.'],workshop:'05-03',
  sections:[
    s('Turn the brief into inequalities',
      t('Consider a uniform tie of fixed length L loaded in pure tension by a specified positive force F. It must keep two optical mounts within an extension budget δmax. The section area A is the only free dimension in this model. Assume small elastic strain and negligible joint extension.'),
      t('The stress screen gives a minimum area F/σlim. The extension screen gives another. Enforcing both means taking the larger. A packaging limit can make an otherwise promising material infeasible.',String.raw`A_{\rm req}=\max\left(\frac{F}{\sigma_{\rm lim}},\frac{FL}{E\delta_{\rm max}}\right),\qquad A_{\rm req}\leq A_{\rm space}`),
      t('Specify the direction, temperature, time and condition behind every property. A short-term modulus can mislead for a sustained warm load. A tensile coupon cannot supply a bearing limit at a pin hole. The limits here are supplied classroom screening values.')),
    s('Derive the index from the active constraint',
      t('Mass is density times area times length. Substitute the stiffness-controlled area into mass. For a fixed force, length and displacement budget, the only material factor in this expression is density divided by modulus.',String.raw`m_{\delta}=\frac{\rho}{E}\frac{F L^2}{\delta_{\rm max}},\qquad m_\sigma=\frac{\rho}{\sigma_{\rm lim}}FL`),
      t('Maximizing E/ρ minimizes mass for this continuous stiffness-controlled tie. If stress controls, maximize σlim/ρ. When the active constraint varies by candidate, compare the larger of the two mass bounds for each, then round up to available stock. For a given stock area reverse both constraints to find the largest admissible force. The stress bound is Aσlim and the extension bound is EAδmax/L. The smaller force sets the point where this stock size drops out of the comparison.'),
      t('The geometry matters. If the part were instead a solid circular shaft in bending, the section inertia would scale with diameter to the fourth power while area scales with its square. With fixed length, supports and transverse force, a deflection limit fixes a minimum EI in bending. Since I scales as A² for this solid circle, minimum area scales as 1/√E and minimum mass as ρ/√E.')),
    s('Make the selection falsifiable',
      t('Write down the load or property value that would overturn the recommendation. A stock size just above the calculated minimum can lose its advantage to a small change in force. A large reserve against stress says little about reserve against motion.'),
      t('Measure separation of the actual mounts and local extension of the tie in the same trial. If the two differ, an added joint compliance may be consuming the motion budget. Use unloading to check whether movement is elastic and repeatable.'),
      t('A credible recommendation names assumptions, viable alternatives, controlling constraints and unresolved failure modes. Include effects of connections, fatigue, environment, procurement and manufacturing before asking for approval of a physical design.')),
    {title:'How much stock variation can the motion budget absorb?',steps:[
      {text:'A tensile strip is 450 mm long and 20 mm wide. At 5.0 kN the two joints together add 0.050 mm of travel. Total travel may reach 0.280 mm. Use E = 100 GPa and a nominal stress screen of 120 MPa. Clearance limits the actual thickness to 5.10 mm.'},
      {text:'Subtract the joint travel before sizing the strip. The minimum areas are about 41.67 mm² for stress and 97.83 mm² for extension. Use the unrounded extension bound to get the minimum actual thickness.',
        math:'\\frac{5000(450)}{100000(0.280-0.050)(20)}=4.8913\\ldots\\,\\mathrm{mm}'},
      {text:'For a nominal thickness t with allowed variation ±0.15 mm, the thinnest stock must still carry the load within the motion limit. The thickest stock must still fit.',
        math:'\\begin{aligned}t-0.15&\\ge4.8913\\ldots\\\\t+0.15&\\le5.10\\end{aligned}'},
      {text:'These bounds require t at least 5.0413… mm and at most 4.95 mm. No nominal choice works. Making the strip thicker alone cannot fix the specification.'},
      {text:'With variation reduced to ±0.10 mm, try 5.00 mm nominal. The thickest piece just fits. The thinnest has 98 mm² of area and gives 0.2796 mm total travel. This very small reserve assumes exact width, modulus and joint behavior.'}
    ]}
  ],
  worked:[
    ex('Find the controlling screen','A 600 mm tie must carry 3 kN with extension at most 0.30 mm. Take E = 100 GPa and a stress screen of 100 MPa. Find minimum area.',[
      t('Stress requires 3000/100 = 30 mm². Extension requires 3000 × 600/(100,000 × 0.30) = 60 mm².'),
      t('Select at least 60 mm² in the ideal model. At that area stress is 50 MPa and extension is exactly 0.30 mm.')],
      'Adding the two areas would count the same material twice.'),
    ex('Weigh two ties after resizing','For a stiffness-controlled tie, A has E = 72 GPa and density 2700 kg/m³. B has E = 45 GPa and density 1800 kg/m³. Which has lower ideal mass?',[
      t('The same extension requires B to have 72/45 = 1.6 times the section area of A. Its density is two thirds as large.'),
      t('The ratio mB/mA is 1.6 × 2/3 = 1.067. B is about 6.7% heavier when resized.')],
      'If fixed stock area were the only option, feasibility would have to be checked at that area first.'),
    ex('Count the connection movement','A tie alone has stiffness 20 kN/mm. Each of two identical end joints has stiffness 100 kN/mm. Find the total extension at 4 kN.',[
      t('All three elements carry the same series force. The tie stretches 4/20 = 0.20 mm and each joint extends 4/100 = 0.04 mm.'),
      t('Mount separation increases by 0.28 mm. A limit of 0.25 mm would be exceeded even though the tie alone meets it.')],
      'The joints leave 0.25 − 0.08 = 0.17 mm for the tie. Holding those joints and the load fixed would require a tie stiffness of at least 4/0.17 ≈ 23.53 kN/mm.')
  ],
  practice:[
    num('A uniform 500 mm tie carries 5.50 kN in axial tension. Its extension may reach 0.50 mm and its stress may reach 100 MPa. With E = 150 GPa and rigid joints, find the smallest continuous area allowed by the linear elastic model.','Required area','mm²',55,.01,'Write the lower bound on area from each limit. Both must hold at the same time.',[
      t('With E = 150,000 N/mm² the extension limit requires A ≥ 5500 × 500/(150,000 × 0.50) = 110/3 mm².'),
      t('Stress requires A ≥ 5500/100 = 55 mm². That larger bound sets the minimum area.')],
      'At 55 mm² the stress is exactly 100 MPa. The extension is (100/150,000) × 500 = 1/3 mm, within budget.',[[110/3,'That area uses the full extension budget, but the stress reaches 150 MPa. Check the stress limit too.']]),
    num('A stock tie has area 80 mm², length 750 mm and density 2800 kg/m³. Find its mass without joints.','Tie mass','g',168,.05,'Convert cubic millimetres to cubic metres.',[
      t('The volume is 60,000 mm³ = 0.000060 m³. The mass is 0.168 kg = 168 g.')],
      'One cubic centimetre contains 1000 cubic millimetres.'),
    decide('Which change requires deriving a different stiffness-based material index from the one for an axial tie?',[
      ['The load doubles but the tie still works only in axial tension.','Force multiplies every continuously sized candidate by the same factor.'],['A circular member now carries a transverse load and can change diameter.','Bending stiffness scales with the fourth power of diameter.'],['All densities and moduli are converted consistently into SI units.','Consistent units leave the physical ranking unchanged.']],1,'Compare the scaling of section stiffness and mass.',[
      t('For the circular beam at fixed span and tip deflection, a fixed minimum EI implies a minimum area proportional to 1/√E. The material index becomes √E/ρ.')],
      'Always name the load case and free geometric variables alongside a material index.'),
    num('A tie with E = 80 GPa, area 100 mm² and length 800 mm connects two joints. Together the joints extend 0.08 mm under 4 kN. Find full separation change at that load.','Movement','mm',.48,.001,'Use the combined joint movement once.',[
      t('The tie extends 4000 × 800/(80,000 × 100) = 0.40 mm. Adding 0.08 mm gives 0.48 mm.')],
      'Measuring only the middle member misses part of the movement.',[[.4,'Include the compliance outside the gauge length.']])
  ],
  assignment:assignment('Defend a selection after the load changes','An 800 mm axial tie carries 5.0 kN. Its extension may reach 0.50 mm. Available space permits at most 130 mm². Each candidate has just one stock section. In order of modulus in GPa, density in kg/m³, stress screen in MPa and area in mm², the data are steel (200, 7800, 180, 45), aluminum (70, 2700, 120, 120) and aligned composite (40, 1900, 90, 200). Assume rigid connections for the calculations.',
    ['For each material find both required areas and check the available section and envelope.','Recommend the lightest feasible stock tie. Repeat at 5.5 kN with the specified screens unchanged.','Quantify remaining extension budget at the revised load. Plan a measurement that could invalidate the revised recommendation.'],
    [t('Stress requires 27.78, 41.67 and 55.56 mm² in the given order. Stiffness requires 40, 114.29 and 200 mm². The composite exceeds the envelope. Steel and aluminum pass the nominal checks.'),
     t('The steel tie has a mass of 280.8 g and the aluminum tie 259.2 g. Choose aluminum at nominal load. The stock extension limits correspond to 5.625 kN for steel and 5.250 kN for aluminum. The revised load lies between these values. At 5.5 kN the stress bounds are 30.56, 45.83 and 61.11 mm², and the stiffness bounds are 44, 125.71 and 220 mm². The 120 mm² aluminum stock now fails. Steel still satisfies both screens with 45 mm².'),
     t('The steel extension is 5500 × 800/(200,000 × 45) = 0.4889 mm. Only 0.0111 mm remains for both joints and other uncertainty if the same limit is applied to mount separation. At the revised load a measured joint extension of 12 μm would by itself exhaust the remaining allowance. Measure mount motion independently of tie extension and compare their difference with the remaining travel. Bound the uncertainty of that difference, including fixture motion and temperature drift. Check connection and cyclic loading independently.')]),
  readings:[reading("MIT OpenCourseWare · Mechanical behavior of materials","https://ocw.mit.edu/courses/3-032-mechanical-behavior-of-materials-fall-2007/pages/lecture-notes/",'Identify the assumptions behind the elastic quantities in your comparison.'),reading("DoITPoMS · Introduction To Anisotropy","https://www.doitpoms.ac.uk/tlplib/anisotropy/index.php",'State which modulus belongs in the tie equation for a textured or reinforced material.'),reading("DoITPoMS · Mechanical testing of metals","https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/printall.php",'Design a measurement that isolates specimen displacement from testing-machine movement.')]
} satisfies Week
