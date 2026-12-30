import figures from '../figures/thermo/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Heat, boundary work and the first law',
  question:'Gas in a sealed cylinder gains internal energy while it loses heat to the room. What must be happening at its boundary?',
  goals:['Give heat and work consistent signs for a named closed system.','Integrate a pressure trace to find moving-boundary work.','Close an energy balance with thermal, mechanical and kinetic terms.'],
  needs:['Integrals as signed areas.','Kinetic energy and absolute pressure.'],workshop:'09-03',
  sections:[
    s('Name the system before assigning signs',
      t('For a closed system count heat Q entering as positive and work W delivered by the system as positive. Heat describes energy crossing because of a temperature difference. Shaft rotation and electrical current can transfer work even with no moving piston.',String.raw`\Delta E=Q-W,\qquad E=U+\frac12 m C^2+mgz`),
      t('Here C is the mass-center speed and z is the mass-center height in uniform gravity. This expression uses translational kinetic energy. If the system also spins or contains substantial organized flow relative to its center, include that macroscopic kinetic energy too. The molecular motion associated with temperature belongs to internal energy U. Include both macroscopic terms when speed or elevation changes matter.'),
      t('Chemistry often writes ΔU = q + w with w positive for work done on a stationary sample. In this course Won = −W. A compressed gas receives positive work input, which appears as negative W in the engineering convention. Both accounts predict the same energy change.')),
    s('Derive the area under a pressure trace',
      t('A piston of area A moving outward by dx sweeps volume A dx. A uniform boundary pressure pb produces normal force pb A. Their product gives the incremental work by the gas. Use pressure acting at the moving interface.',String.raw`\delta W_b=p_b A\,dx=p_b\,dV,\qquad W_b=\int_{V_1}^{V_2}p_b\,dV`),
      t('For a quasistatic frictionless process the gas passes through near-equilibrium states and the gas pressure can supply the integrand. A fast expansion can have strong gradients. Two endpoint pressures do not determine an arbitrary path.'),
      t('Absolute pressure includes work displacing the atmosphere. If a net actuator force is computed with gauge pressure, it excludes that part. Be clear whether the question asks for total gas work or the part available beyond the atmosphere.')),
    {title:'Should the logger average pressure over time or travel?',steps:[
      {text:'For two seconds a piston moves outward. At time t in seconds its speed is 0.30t m/s and the mean absolute pressure on its moving face is 100 + 50t kPa. Area is 0.010 m². The gas receives 0.50 kJ as heat. The piston is the only work connection.'},
      {text:'Equal time samples sweep different volumes. Multiply pressure by volume rate first. A kilopascal times a cubic meter per second gives a kilowatt.',
        math:'W_b=\\int_0^2(100+50t)(0.010)(0.30t)\\,dt=1.00\\ \\mathrm{kJ}'},
      {text:'The piston travels 0.60 m. Using the 150 kPa time average gives only 0.90 kJ because the high-pressure part covers more travel.',
        math:'\\Delta V=(0.010)(0.60)=0.0060\\ \\mathrm{m^3}'},
      {text:'The gas loses 0.50 kJ of total energy. To attribute the full change to internal energy, first check changes in bulk motion and elevation.'}
    ]},
    s('Keep the transfers separate from storage',
      t('Draw one arrow for each crossing. Write its sign under the convention, then sum all work contributions algebraically. An electric heater inside the boundary receives electrical work from external leads. Draw the boundary around the gas alone and energy from the heater surface can instead enter as heat.'),
      t('Over a complete cycle every state property returns to its initial value, giving Qnet = Wnet. For a simple closed piston cycle with only boundary work, the signed enclosed area on a pressure–volume plot gives net work.'),
      t('A rigid vessel has zero boundary displacement work. A motor, heater or other connection can still change the stored energy. A stationary insulated rigid vessel with no work connections has no route for a net energy change.'))
  ],
  worked:[
    ex('Follow the piston out','A fixed mass of gas expands quasistatically against a frictionless piston from 0.10 to 0.18 m³ while pressure varies linearly with volume from 300 to 150 kPa absolute. Heat input is 30 kJ. Neglect changes in bulk motion and height. The piston is the only means of work transfer. Find the work done by the gas and the change in its internal energy.',[
      t('A straight trace has mean pressure (300 + 150)/2 = 225 kPa. Boundary work is 225 × 0.08 = +18 kJ.'),
      t('Assuming no other work, ΔU = 30 − 18 = +12 kJ.')],
      'The heat input equals work delivered plus energy retained.'),
    ex('Compress while cooling','A sealed stationary sample rejects 9 kJ of heat while a drive does 25 kJ of work on it. Find ΔU.',[
      t('The heat arrow points out, so Q = −9 kJ. Work is received, so W = −25 kJ.'),
      t('Subtracting the signed work gives ΔU = −9 − (−25) = +16 kJ.')],
      'Using work on the sample as positive gives −9 + 25 = +16 kJ.'),
    ex('Separate useful and total work','Gas expands quasistatically by 20 L at 160 kPa absolute against a horizontal piston in a room at 100 kPa. Neglect piston kinetic energy changes. Find total boundary work and work left for a frictionless load.',[
      t('Use 20 L = 0.020 m³. The gas does 160 × 0.020 = 3.20 kJ.'),
      t('Atmospheric displacement takes 100 × 0.020 = 2.00 kJ. The remaining load work is 1.20 kJ.')],
      'Gauge pressure times volume change gives the same load work.')
  ],
  practice:[
    num('As volume increases from 0.03 to 0.07 m³, boundary pressure rises linearly with volume from 120 to 240 kPa absolute. Find the signed moving-boundary work by the system.','Boundary work','kJ',7.2,.005,'Use the trapezoid under the trace.',[
      t('Mean pressure is 180 kPa. Multiplying by the 0.04 m³ sweep gives +7.20 kJ.')],
      'Work is positive on this outward stroke.',[[9.6,'The final pressure acts only at the endpoint. Use the full trace.']]),
    num('A stationary closed system rejects 6 kJ of heat and receives 18 kJ of shaft work. No other transfers occur. Find ΔU.','Internal energy change','kJ',12,.01,'Assign signs before subtracting work by the system.',[
      t('Q = −6 kJ and W = −18 kJ. Hence ΔU = −6 + 18 = +12 kJ.')],
      'The work input exceeds the heat loss.',[[-24,'Shaft work enters the system and increases its energy.']]),
    decide('A divider opens and gas expands freely into an evacuated region of an insulated, sealed, rigid vessel. Neglect divider energy, elevation changes and all other work. What follows for the entire gas between settled endpoints?',[
      ['Internal energy falls as occupied volume grows.','No opposing load absorbed boundary work.'],['Internal energy is unchanged because neither heat nor work crosses.','No work or heat crossed the outer boundary, and the gas is at rest at both endpoints.'],['The work is initial pressure times the volume increase.','An initial equilibrium pressure cannot represent this irreversible expansion.']],1,'Draw the outer boundary around both compartments.',[
      t('The external volume stays fixed. With Q and W both zero and changes in bulk energy negligible, ΔU = 0.')],
      'Inferring constant temperature as well would require a material model.'),
    num('A closed package of mass 0.40 kg speeds up from 10 to 50 m/s at fixed height with unchanged internal energy. Find the increase in total energy.','Energy increase','kJ',.48,.0005,'Compute the difference of squared speeds, then convert joules.',[
      t('Half the mass times (2500 − 100) m²/s² is 480 J, equal to 0.480 kJ.')],
      'Squaring the speed difference would describe a different expression.')
  ],
  assignment:assignment('Interrogate a piston test record','A closed gas is stationary at the endpoints. The recorded quasistatic path consists of straight segments through (V in L, p in kPa absolute) at (2, 300), (4, 300), (7, 150) and (7, 100). An external supply delivers 1.50 kJ of electrical work across the system boundary. The wall loses 0.40 kJ of heat. Neglect height changes and other transfers.',
    ['Integrate each stroke in joules and identify the segment with zero work.','Find net work by the system and the resulting internal-energy change.','A report claims ΔU = −1.675 kJ. Reconstruct one sign error that could have produced it, or show the claim needs more than a sign flip.'],
    [t('The strokes deliver 300 × 2 = 600 J, 225 × 3 = 675 J and 0 J. The last pressure change occurs at fixed volume. Since 1 kPa·L = (1000 N/m²)(0.001 m³) = 1 J, these stroke areas can be summed directly in joules. Boundary work totals +1.275 kJ.'),
     t('Electrical work by the system is −1.50 kJ. Net W is −0.225 kJ. The energy change is −0.40 − (−0.225) = −0.175 kJ.'),
     t('The claimed number is −0.40 − 1.275. It drops the entire electrical input. Flipping its sign would instead give −3.175 kJ. Reversing just heat or just boundary work also fails to produce the stated claim.')]),
  readings:[reading("Engineering thermodynamics · 4.2 Heat transfer across a boundary","https://pressbooks.bccampus.ca/thermo1/chapter/4-2-heat-transfer-across-a-boundary/",'Distinguish a heat interaction at the wall from energy stored inside.'),reading("Engineering thermodynamics · 4.3 Work","https://pressbooks.bccampus.ca/thermo1/chapter/4-3-work/",'Identify the pressure that belongs in the boundary work integral.'),reading("Engineering thermodynamics · 4.4 The first law of thermodynamics for closed systems","https://pressbooks.bccampus.ca/thermo1/chapter/4-5-the-first-law-for-closed-system/",'Translate the sign of each arrow into a closed-system balance.')]
} satisfies Week
