import figures from '../figures/fluids/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Pumps, networks and cavitation',
  question:'A pump meets its advertised head and flow separately. Why might it miss the required delivery when connected to a real loop?',
  goals:['Find a steady operating point from a pump curve and a system curve.','Combine series and parallel paths with the correct flow constraints.','Compute available suction head above vapor pressure on a consistent absolute basis.'],
  needs:['Mechanical head, pipe losses and a root of a nonlinear equation.','Gauge versus absolute pressure.'],workshop:'10-04',
  sections:[
    s('Make one graph for the pump and the circuit',
      t('A pump curve describes the head a particular machine provides at each flow at a stated speed, impeller geometry and fluid condition. A system curve describes the head that the connected circuit requires. Steady operation needs the same flow and head on both curves.'),
      t('For two large reservoirs, the static requirement combines elevation and surface pressure differences. With fixed loss coefficients, fixed geometry and turbulent flow, the remaining term is approximately quadratic. Take both differences as discharge surface minus supply surface. Here K has units of head divided by the square of the chosen flow unit. It is distinct from a dimensionless fitting coefficient that multiplies velocity head.',String.raw`H_{\rm sys}(Q)=\Delta z+\frac{\Delta p}{\rho g}+KQ^2,\qquad H_p(Q)-H_{\rm sys}(Q)=0`),
      t('An operating point can move when a valve opens or temperature changes. Compare the new point with the pump’s allowable region and efficiency map. A root outside the supplied curve range is an extrapolation. For a fixed impeller obeying the speed affinity laws, a shaft-speed ratio s maps a point (Q,H) to (sQ,s²H). With the same liquid and unchanged efficiency, shaft power at corresponding points scales as s³. The new installed duty still requires a new intersection.')),
    {title:'Does a 25% speed cut give 25% less installed flow?',steps:[
      {text:'At rated speed a pump supplies 28 − 0.25q² meters of head for q from 0 to 8 L/s. Its system requires 10 + 0.25q² meters. At full speed the crossing is 6 L/s. Predict delivery at speed ratio s = 0.75, assuming the fixed-impeller affinity relations hold.'},
      {text:'At any new flow q, look up the old head at q/s. Then scale that head by s². The static lift in the system stays fixed.',
        math:'H_s(q)=s^2[28-0.25(q/s)^2]=15.75-0.25q^2'},
      {text:'Equate the revised pump head to the original system demand. The new duty lies inside the scaled map of 0 to 6 L/s.',
        math:'q=\\sqrt{\\frac{15.75-10}{0.50}}\\approx3.39\\ \\mathrm{L/s}'},
      {text:'The scaled image of the old point would give 4.50 L/s and too little head for the system. Below a speed ratio of √(10/28) ≈ 0.598 even the shutoff head falls short.'}
    ]},
    s('Respect the connections',
      t('In a series path each component carries the same volume rate for steady incompressible flow. Sum head changes at that rate. Parallel branches connect the same two nodes, so each path has the same drop in total head between them. Add the branch flows.'),
      t('For two passive parallel branches with positive flow and quadratic losses, solving each branch for flow gives an effective coefficient. This is useful for reducing a network before solving the pump intersection.',String.raw`Q=\sqrt{h/K_1}+\sqrt{h/K_2},\qquad K_{\rm eq}=\left(K_1^{-1/2}+K_2^{-1/2}\right)^{-2}`),
      t('At a given head, parallel pumps add flow. At a given flow, series pumps add head. Adding a second pump changes the operating point of the complete system. Even identical parallel pumps rarely double the installed flow. If each has curve H₁(q), two identical pumps sharing total flow Q equally provide H₁(Q/2) at that total flow. Intersect this combined curve with the system curve.')),
    s('Check whether the inlet can supply the liquid',
      t('Cavitation can begin where local absolute pressure falls enough for vapor cavities to form. At a stated suction datum, net positive suction head available measures total suction head above vapor-pressure head. For a large supply tank and pump datum at the suction section use the following balance.',String.raw`{\rm NPSH}_A=\frac{p_{\rm surface,abs}-p_v}{\rho g}+z_{\rm surface}-z_{\rm pump}-h_{L,s}`),
      t('Include only the upstream losses in this expression. If the datum pressure is measured at the suction flange, use its absolute pressure head plus its velocity head less vapor-pressure head, correcting for any elevation difference to the specified datum.'),
      t('Compare available head with the manufacturer’s required value at the actual flow and a specified additional margin. A published value based on a measured head drop does not imply the first bubble occurs there. Temperature, liquid level and inlet losses all change the available margin.'))
  ],
  worked:[
    ex('Find the crossing','Head is in metres and q is the numerical flow in L/s. Over 0 to 8 L/s the pump gives 24 − 0.30q² and the system needs 6 + 0.20q². Find the steady duty.',[
      t('Equating the heads gives 18 = 0.50q². The positive root is 6 L/s.'),
      t('The pump gives 24 − 10.8 = 13.2 m and the system asks for 6 + 7.2 = 13.2 m.')],
      'The crossing lies within the mapped range and the residual changes from positive to negative there.'),
    ex('Split a bypass','Two branches have losses h = 2q₁² and h = 8q₂², with metres and L/s understood. Their common head drop is 8 m. Find branch and total flows.',[
      t('The first branch carries √(8/2) = 2 L/s. The second carries √(8/8) = 1 L/s.'),
      t('Total flow is 3 L/s. Four times the resistance coefficient halves the flow at fixed head.')],
      'Using equal flows would demand unequal drops between the same nodes.'),
    ex('Review a suction line','A large reservoir has surface pressure 100 kPa absolute and vapor pressure 4 kPa. The pump datum is 2 m above the surface. Suction loss is 1.1 m. The required suction head at this duty is 5.0 m. Find the available head and its excess over the required value. Use ρ = 1000 kg/m³ and g = 9.81 m/s².',[
      t('The available pressure head above vapor pressure is 96,000/9810 = 9.786 m.'),
      t('Subtracting the lift and loss gives NPSHA ≈ 6.686 m. With a required value of 5.0 m the difference is 1.686 m.')],
      'Whether that difference is acceptable depends on the specified margin and operating envelope.')
  ],
  practice:[
    num('For q in L/s and heads in m, Hp = 25 − 0.4q² and Hsys = 5 + 0.4q² are valid from 0 to 7 L/s. Find the positive operating flow.','Flow','L/s',5,.001,'Move the two quadratic terms to the same side.',[
      t('The balance becomes 20 = 0.8q². The positive root is 5 L/s.')],
      'Both curves give 15 m at the root.'),
    num('A large tank has surface pressure 105 kPa absolute and vapor pressure 5 kPa. The pump inlet datum is 3 m above the water. Suction loss is 1 m. Use ρ = 1000 kg/m³ and g = 10 m/s². Find NPSH available.','Available head','m',6,.001,'Convert the difference of absolute pressures into head before subtracting lift and loss.',[
      t('The pressure difference gives 10 m. The lift and losses reduce that by 3 + 1 m to 6 m.')],
      'Higher suction loss lowers available head.',[[7,'Include the suction-line loss as well as the static lift.']]),
    decide('Two passive branches with different lengths and diameters run between the same two junctions. Model each junction with one nodal head and include entry and exit losses in each path. What must agree at steady incompressible operation?',[
      ['Mean speeds in the branches.','Different areas generally lead to different speeds.'],['Volume flows in the branches.','The branch flows add to the total and may differ.'],['Head change from node to node.','Both paths begin and end at the same nodal heads.']],2,'Label the upstream and downstream nodal heads once.',[
      t('Each path must account for the same head difference. The resistance model determines the flow in each path.')],
      'A branch pump would contribute a head rise to that path’s accounting.'),
    num('At corresponding points for a geometrically unchanged pump, assume the speed affinity laws hold. Speed increases by 20%. Find the ratio of new to old pump head.','Head ratio','',1.44,.001,'At corresponding conditions head scales with speed squared.',[
      t('The head ratio is (1.20)² = 1.44.')],
      'The installed operating point still requires the new pump and system curves.',[[1.2,'Flow has this scaling at corresponding points. Check the exponent for head.']])
  ],
  assignment:assignment('Diagnose a throttled return','A pump supplies Hp = 30 − 0.5q² m to a network demanding 6 + q² m. Here q is the numerical flow in L/s and both curves apply on 0 to 6 L/s. Opening a valve changes the system to 6 + 0.46q² m. The available suction head at either condition is 9 − 0.12q² m and required suction head is 3 + 0.08q² m. The design requires at least 1.5 m difference.',
    ['Find both operating flows and heads.','Check suction margin at the two points.','Find the maximum flow permitted by the suction rule and explain what to investigate before increasing delivery.'],
    [t('Initially 24 = 1.5q², giving 4 L/s at 22 m. After opening, 24 = 0.96q², giving 5 L/s at 17.5 m.'),
     t('Available minus required is 6 − 0.20q². The initial difference is 2.8 m. The open case has only 1.0 m, which fails the stated criterion.'),
     t('The rule requires q² ≤ 22.5, or q ≤ 4.743 L/s. Review low tank level, hot liquid and actual suction losses. Reducing suction resistance could change both the system curve and the margin, so solve again.')]),
  readings:[reading("Purdue ME 309 · Fluid Machinery · Operating Point","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/Pumps_OperatingPoint_Reading.pdf",'Locate a duty point and predict how a resistance change moves it.'),reading("Purdue ME 309 · Fluid Machinery · Net Positive Suction Head","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/Pumps_NPSH_Reading.pdf",'Check the pressure basis, reference elevation and inlet loss terms.'),reading("Purdue ME 309 · Fluid Machinery · Scaling","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/Pumps_Scaling_Reading.pdf",'Distinguish a corresponding point on a scaled curve from an installed operating point.')]
} satisfies Week
