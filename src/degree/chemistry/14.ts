import figures from '../figures/chemistry/14'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'From bonding to a material choice',
  question:'Two candidate cooling plates pass a mass limit. Which measurements would justify choosing one for the actual fluid circuit?',
  goals:['Relate bonding and structure to testable property predictions.','Compute the density of a cubic crystal from its unit cell.','Use measured thermal and corrosion data to defend a conditional material choice.'],
  needs:['Chemical inventories, polarity and corrosion.','Volume of a rectangular solid and conversions between nanometres and centimetres.'],workshop:'11-01',
  sections:[
    s('Turn a bonding picture into a test',
      t('In a metallic solid, mobile electronic states help transport charge and thermal energy. Ionic solids contain a lattice of oppositely charged ions. A network covalent solid can have strong directional bonds throughout the structure. Molecular solids can instead be limited by attractions between relatively intact molecules.'),
      t('These descriptions suggest measurements. They cannot rank two finished parts by themselves. Alloying, porosity and defects change transport. Water and dissolved ions can change a surface film. Even a high-conductivity plate may perform poorly through a bad interface.'),
      t('Write the service question first. For a plate it might concern temperature rise at specified heat flow, total mass and maximum local loss after a defined exposure. Select evidence for each instead of assigning a single score to a bond type.')),
    s('Count a crystal without counting its neighbors twice',
      t('A conventional cubic cell shares each of eight corners among eight cells. A body-center atom belongs to just one cell. A face-center atom is shared by two. Simple cubic, body-centered cubic and face-centered cubic monatomic crystals therefore contain one, two and four effective atoms per conventional cell.'),
      t('For a fully occupied monatomic lattice with cell edge a and molar mass M, count n atoms per cell and divide their mass by the cell volume. With M in g/mol, express a in centimetres to obtain g/cm³.',String.raw`\rho=\frac{n M}{N_A a^3}`),
      t('In an ideal hard-sphere face-centered cubic model, the close contacts lie along a face diagonal. Its length equals four radii. In a body-centered cubic model, contact is along the body diagonal. In both cases the contact line passes through the center of a middle atom and the centers of the two corner atoms. It spans two radii on each side of the middle center, or four radii in total.',String.raw`\sqrt2 a_{\rm FCC}=4r,\qquad \sqrt3 a_{\rm BCC}=4r`)),
    s('Combine evidence without hiding an uncertainty',
      t('For one-dimensional steady conduction across a uniform plate with constant conductivity k, thickness L and area A, the thermal resistance is L/(kA). Multiply by heat rate to find a temperature difference. A series contact carries the same heat rate, so its temperature drop adds to that of the plate. Use total contact resistance in K/W here. If data give a uniform area-specific resistance in m²·K/W, divide it by the active area in m² before adding.',String.raw`m=\rho A L,\qquad \Delta T=\dot Q\left(\frac{L}{k A}+R_{\rm contact}\right)`),
      t('Density addresses mass. Conductivity and interface data address temperature. A corrosion current gives an integrated volume loss only with a dissolution model. Inspect peak depth separately if a local penetration could connect channels.'),
      t('For a plate of fixed area and positive heat rate, first subtract the temperature drop at both contacts from the allowed drop. Let Rc be their combined resistance. If the remaining budget is positive, the bulk and mass limits each give an upper bound on thickness.',String.raw`L\le kA\left(\frac{\Delta T_{\max}}{\dot Q}-R_c\right),\qquad L\le \frac{m_{\max}}{\rho A}`),
      t('The smaller allowed thickness controls the design in this model. If the contacts already use the entire drop, even a very thin plate with finite positive conductivity adds too much. A different interface or heat load would have to be considered.'),
      t('If a result is close to a limit, perturb the uncertain inputs. Record which candidate fails first and which measurement could reverse the decision. A calculation under assumed inputs is a design screen. A qualification claim needs evidence from the actual hardware and conditions.'))
  ],
  worked:[
    ex('Calculate a lattice density','A fully occupied monatomic face-centered cubic crystal has edge 0.405 nm and M = 26.98 g/mol. Use Nₐ = 6.022 × 10²³ per mole. What density in g/cm³ follows from the unit cell?',[
      t('The cell contains 8/8 + 6/2 = 4 effective atoms. Its edge is 4.05 × 10⁻⁸ cm and its volume is 6.643 × 10⁻²³ cm³.'),
      t('The mass per cell is 4 × 26.98/(6.022 × 10²³) = 1.792 × 10⁻²² g. Density is 2.698 g/cm³.')],
      'If the edge is recorded ten times too large, the cell volume grows by a factor of 1000. The computed density then falls to one thousandth of its correct value.'),
    ex('Separate bulk and contact drops','A plate has L = 3.0 mm, A = 0.0050 m² and k = 150 W/(m·K). The contact adds 0.020 K/W. Find the total drop at 100 W under the one-dimensional model.',[
      t('The bulk resistance is 0.003/(150 × 0.0050) = 0.0040 K/W. The contact is five times as resistive.'),
      t('The total drop is 100(0.0040 + 0.020) = 2.40 K. Doubling k would lower it to 2.20 K.')],
      'Perfect bulk conduction would still leave a 2.00 K drop at the contact.'),
    ex('Interpret a low bulk density','A sample with theoretical fully dense value 8.00 g/cm³ has measured bulk density 7.60 g/cm³. Estimate void fraction assuming identical solid composition and negligible pore mass.',[
      t('Solid mass equals theoretical density times solid volume. Divide by total volume. The density ratio 7.60/8.00 = 0.950 is the solid volume fraction.'),
      t('Void fraction is 1 − 0.950 = 0.050 or 5.0%.')],'A different composition or a fluid filling the pores would change the inference.')
  ],
  practice:[
    discrete(num('A monatomic cubic cell has eight corner sites and an atom at the center of each face, all fully occupied. Find effective atoms per conventional cell.','Atoms per cell','count',4,0,'Assign the appropriate shared fraction to each site.',[
      t('Eight cells share each corner atom and two share each face atom. A single cell therefore contains 8/8 + 6/2 = 4 atoms.')],
      'Counting all 14 sites as whole atoms overcounts the neighbors.'),{count:['atom','atoms','atom/cell','atoms/cell','atom per cell','atoms per cell','atom per conventional cell','atoms per conventional cell']}),
    num('A BCC monatomic solid has M = 55.85 g/mol and a = 0.2866 nm. Use Nₐ = 6.022 × 10²³ per mole. Estimate density.','Density','g/cm³',2*55.85/(6.022e23*(2.866e-8)**3),.01,'Use two atoms per cell and convert the edge to cm.',[
      t('The edge is 2.866 × 10⁻⁸ cm. Divide 2 × 55.85 g/mol by the product of Avogadro’s constant and the cubed edge. The result is 7.88 g/cm³.')],
      'This is about 7880 kg/m³.'),
    decide('A plate accounts for 10% of a measured series thermal resistance. Its conductivity doubles while all other conditions and heat rate stay fixed. What happens to total temperature drop?',[
      ['It halves.','Only the plate contribution halves.'],['It falls by 5%.','The plate contribution falls from ten parts to five out of the original hundred.'],['It falls by 10%.','That would remove the entire plate resistance.']],1,'Assign 90 resistance units to everything else.',[
      t('The new total is 90 + 5 = 95 units. At the same heat rate the drop follows the same ratio.')],
      'The interface may be the better target for improvement.'),
    num('A uniform plate has density 2700 kg/m³, plan area 0.0120 m² and thickness 2.00 mm. Ignore holes. Find mass.','Plate mass','g',64.8,.05,'Use thickness in metres before multiplying by density.',[
      t('The volume is 2.40 × 10⁻⁵ m³. Its mass is 0.0648 kg = 64.8 g.')],
      'A plate twice as thick would have twice the mass.')
  ],
  assignment:assignment('Choose a cooling plate for the next trial','Two simulated plate designs have A = 0.0100 m² and L = 4.00 mm. At 120 W the contact contributes 0.0120 K/W in either case. P has density 2700 kg/m³ and k = 160 W/(m·K). Q has 4400 kg/m³ and k = 20 W/(m·K). Limits are 180 g, a 4.0 K drop and 40 μm peak loss over a specified exposure. A single simulated coupon record reports mean and peak losses of 2 and 55 μm for P, 4 and 18 μm for Q.',
    ['Calculate mass and total temperature drop for each under steady one-dimensional conduction.','Choose a candidate for another trial using peak loss and report its margins.','Repeat the temperature check for both plates with contact resistance increased by 20%. Find the largest total contact resistance the nominally preferred plate could tolerate within this model. Name two measurements needed to assess the trial result.'],
    [t('Volume is 0.0000400 m³. P weighs 108 g and Q weighs 176 g. Bulk resistances are 0.00250 and 0.0200 K/W. Adding the interface gives drops of 1.74 and 3.84 K.'),
     t('P misses the peak-loss limit by 15 μm despite its lower mean. Q passes these nominal screens with margins of 4 g, 0.16 K and 22 μm. Carry Q into an interface sensitivity trial.'),
     t('A 20% increase gives a contact resistance of 0.0144 K/W. P then drops 120(0.00250 + 0.0144) = 2.028 K and still fails the loss criterion. Q drops 120(0.0200 + 0.0144) = 4.128 K, above the thermal limit. Neither meets all three screens in this case. Q requires contact resistance no greater than 4.0/120 − 0.0200 = 1/75 K/W, about 0.01333 K/W. This leaves room for only an 11.1% increase over nominal. Measure contact resistance through realistic assembly cycles and map peak depths on replicate exposed plates. The initial records cannot establish production readiness.')]),
  readings:[reading('OpenStax Chemistry 2e · Solid state of matter','https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter','Connect each solid type to a property and one reason a real specimen might differ.'),reading('OpenStax Chemistry 2e · Lattice structures','https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids','Rebuild the FCC and BCC counts and the two diagonal relations.')]
} satisfies Week
