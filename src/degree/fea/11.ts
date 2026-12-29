import figures from '../figures/fea/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Heat conduction and boundary fluxes',
  question:'A thermal model balances all watts yet predicts the wrong peak temperature. Which discretization or boundary choice could explain it?',
  goals:['Construct a conduction element and its heat-generation vector.','Assemble prescribed temperature, applied heat rate and convection conditions.','Check a steady result against a resistance network and a distributed-source benchmark.'],
  needs:['Fourier conduction and heat generation','Linear shape functions','Energy balance at steady state'],
  workshop:'11-01',
  sections:[
    {title:'Replace motion by temperature',steps:[
        {text:'A straight insulated-sided conductor of area A and thermal conductivity k carries axial heat rate Q positive in the increasing x direction. Fourier’s law points heat toward lower temperature. Volumetric generation s in W/m³ makes the heat rate increase along the conductor.',math:String.raw`Q=-kA T',\qquad \frac{dQ}{dx}=sA`},
        {text:'Multiply by a test function and integrate by parts as in the bar problem. With positive axial Q, the end term is w(0)Q(0) − w(L)Q(L). A positive Q enters at the left but leaves at the right. Writing both boundary loads as inward heat rates gives a positive contribution for heat entering at either end. With constant properties and a two-node linear temperature field, the element conductance and uniform generation vector are as follows.',math:String.raw`K_e=\frac{kA}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix},\qquad f_e=\frac{sAL}{2}\begin{bmatrix}1\\1\end{bmatrix}`},
        {text:'Every conductance entry has units W/K. Matrix times temperatures gives watts. The notation resembles an elastic spring, but temperature differences drive heat rather than storing mechanical strain energy.'},
      ]},
    {title:'Distinguish three boundary operations',steps:[
        {text:'A prescribed temperature fixes a degree of freedom. Its required heat input is recovered from the original equation after the solve. An imposed inward heat flux in W/m² is integrated over its physical boundary area and appears as a known input.'},
        {text:'At a convecting end, loss to a reservoir at T∞ is hAₛ(T − T∞), with film coefficient h and exposed area Aₛ. The unknown-temperature term adds to the diagonal, while the ambient term contributes on the right.',math:String.raw`K_{ii}\gets K_{ii}+hA_s,\qquad f_i\gets f_i+hA_sT_\infty`},
        {text:'For convection along a distributed surface, the contribution to row i, column j is the surface integral of hNᵢNⱼ. The ambient load in row i integrates hNᵢT∞. A shared face can therefore couple neighboring temperatures. An end conductance is appropriate only when the surface temperature is represented by one nodal value. With constant properties and only temperature differences, Celsius and kelvin offsets cancel consistently.'},
        {text:'If all surfaces have prescribed fluxes and the net input including generation is nonzero, steady equilibrium is impossible. Even with balance, temperatures remain undetermined up to a constant unless a temperature reference or a temperature-dependent boundary is provided.'},
      ]},
    {title:'Do both nodes on a cooling edge lose heat independently?',steps:[
      {text:'A straight edge of a thin thermal mesh is exposed to air at 20 °C. Its two nodes are at 90 and 30 °C. Take linear interpolation, uniform film coefficient and total film conductance H = 6 W/K, equal to h times the exposed area. Count heat leaving the edge as positive.'},
      {text:'Use s from zero to one along the edge. For the first equation weight the local loss by 1 − s, for the second by s. The diagonal integral is one third, and the integral of s(1 − s) is one sixth.',
        math:'{\\bf Q}_{\\rm out}=\\frac{H}{6}\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}\\begin{bmatrix}90-20\\\\30-20\\end{bmatrix}=\\begin{bmatrix}150\\\\90\\end{bmatrix}\\ \\mathrm W'},
      {text:'Assigning half the area to each node as a separate film would give 210 and 30 W. Both splits remove 240 W. Only the consistent split gives 90 W when the test field rises linearly from zero to one.'},
      {text:'For equal nodal temperatures the two choices agree. A uniform-temperature test alone cannot expose the missing coupling.'}
    ]},
    {title:'Recover heat rates and local extrema',steps:[
        {text:'For a linearly interpolated element, differentiating temperature gives one constant gradient. With uniform internal generation the exact gradient varies linearly. A correct global heat balance can therefore coexist with an inaccurate surface gradient or an interior maximum missed by the nodes.'},
        {text:'Use boundary residuals for integrated heat rates and compare element gradients where the physical quantity is needed. A temperature jump across an imperfect interface requires separate temperatures on its two sides and a thermal contact relation. Sharing one node enforces temperature continuity.'},
        {text:'For a transient balance add thermal capacity. With mass density ρ and specific heat c, a distributed capacity matrix multiplies the temperature-rate vector. Prescribe initial temperature and verify time-step sensitivity as well as the spatial mesh.',math:String.raw`C_{ij}=\int_V\rho c N_iN_j\,dV,\qquad C\dot{\mathbf T}+K\mathbf T=\mathbf f`},
      ]},
  ],
  worked:[
    {title:'Assemble an end film',prompt:'An insulated-sided rod has axial conductance 2 W/K. Its left end is held at 80 °C. The right end convects through 0.5 W/K to a 20 °C room and receives an additional 5 W heater input. Find the right temperature and heat rates.',
      steps:[
        {text:'The right equation is −2(80) + (2 + 0.5)T₂ = 5 + 0.5(20).'},
        {text:'The solution is T₂ = 70 °C. Conduction from the left supplies 2(80 − 70) = 20 W.'},
        {text:'The film loses 0.5(70 − 20) = 25 W. The heater supplies the remaining 5 W.'},
      ],check:'Omitting the ambient term would incorrectly treat the reservoir as 0 °C in this temperature scale.'},
    {title:'Find a missed interior maximum',prompt:'A 0.10 m insulated-sided slab strip has A = 0.010 m² and k = 20 W/(m·K). Both ends are held at 30 °C and uniform internal generation is 80000 W/m³. Compare one and two linear elements.',
      steps:[
        {text:'The strip generates 80 W. Symmetry requires 40 W leaving each end. A single element with both temperatures fixed interpolates a constant 30 °C, yet its recovered heat reactions are −40 W each.'},
        {text:'With two equal elements the conductance of each is 4 W/K. The central node receives 40 W from the two consistent generation vectors.'},
        {text:'The center equation gives 8(Tₘ − 30) = 40, so Tₘ = 35 °C. For comparison, integrate −kT″ = s with equal end temperatures. The rise is sx(L − x)/(2k), peaking at sL²/(8k) = 5 K halfway along the strip. The second mesh recovers the peak but still uses a constant gradient on each half.'},
      ],check:'Energy balance alone could not distinguish the two meshes. The one-element field would miss a temperature limit at 33 °C.'},
    {
      title:"The far thermometer cools when a heater switches on",
      prompt:"A one-dimensional insulated rod starts at a uniform 30 °C. Its total heat capacity is 12 J/K and its end-to-end conductance is 1.50 W/K. A 12 W heater switches on at the left end. Use one linear element with consistent capacity C = (12/6) times the matrix with diagonals 2 and off-diagonals 1. Find both initial temperature rates and the far-end temperature at 0.200 s under exact time integration. Is the early response credible?",
      steps:[
        {text:"Initially the conduction term vanishes. The nodal rates therefore come from the capacity matrix alone.",math:"\\begin{bmatrix}4&2\\\\2&4\\end{bmatrix}\\begin{bmatrix}\\dot T_L\\\\\\dot T_R\\end{bmatrix}=\\begin{bmatrix}12\\\\0\\end{bmatrix}\\quad\\Rightarrow\\quad(\\dot T_L,\\dot T_R)=(4,-2)\\ \\mathrm{K/s}"},
        {text:"Add the evolving equations to find the mean temperature. Subtract them to find the difference D, left minus right. The initial difference is zero.",math:"\\bar T=30+t,\\qquad2\\dot D+3D=12,\\qquad D=4(1-e^{-1.5t})"},
        {text:"The far end is half the difference below the mean. At 0.200 s it falls to about 29.682 °C. With only positive heating and no sinks, the physical rod cannot cool below its uniform initial temperature."},
        {text:"The dip occurs even without a time-step error. Test spatial refinement and compare with a row-sum lumped capacity. The latter gives initial rates of 2 and 0 K/s."},
      ],
      check:"At 0.200 s the mean has risen by 0.200 K, accounting for all 2.40 J supplied. The global heat balance survives the unphysical local dip.",
    },
  ],
  practice:[
    {kind:'number',label:'Element conductance',unit:'W/K',value:1.5,abs:0.001,slips:[
        {value:1500,feedback:'Using a numerical area and length in mm with conductivity per metre changes the conductance by a factor of 1000.'},
      ],prompt:'A segment is 40 mm long with area 300 mm² and k = 200 W/(m·K). Find its axial conductance.',hint:'Convert the length and area to metres and square metres before using the conductivity.',
      solution:[
        {text:'Area is 0.000300 m² and length is 0.040 m.'},
        {text:'Conductance is 200(0.000300)/0.040 = 1.50 W/K.'},
      ],check:'A 10 K drop carries 15 W through this element with no internal sources.'},
    {kind:'choice',correct:1,options:[
        {text:'A finer uniform mesh to let the heat escape numerically.',feedback:'Refinement cannot create a physical path for the 8 W.'},
        {text:'A transient model including stored thermal energy.',feedback:'The 8 W source increases stored energy. A steady balance would require a physical heat outlet, changing the given model.'},
        {text:'An arbitrary prescribed node temperature with no accounted reaction.',feedback:'A prescribed temperature would create an artificial heat sink whose reaction changes the physical system.'},
      ],prompt:'A thermal model has every boundary insulated and generates 8 W with no other exchange. What would give a physically consistent analysis?',hint:'Add the heat balances of all nodes. Internal conduction cancels in pairs.',
      solution:[
        {text:'The net input rate is 8 W. A steady model demands zero rate of change of stored energy.'},
        {text:'Either supply an actual outlet or solve the time-dependent problem with heat capacity and initial data.'},
      ],check:'A temperature reference is sufficient to remove a constant offset only for a balanced pure-flux steady problem.'},
    {kind:'number',label:'Ambient load contribution',unit:'W',value:18,abs:0.02,slips:[
        {value:0.6,feedback:'This is the added conductance in W/K. Multiply by ambient temperature in the selected scale for the right-hand term.'},
      ],prompt:'At a boundary represented by one node, h = 30 W/(m²·K), area is 0.020 m² and the reservoir is 30 °C. With Celsius nodal values, what term is added to the load vector from the ambient?',hint:'Expand the outward convective loss before collecting unknown temperatures on the left.',
      solution:[
        {text:'The film conductance is 30(0.020) = 0.60 W/K.'},
        {text:'The ambient contribution is 0.60(30) = 18 W.'},
      ],check:'At a surface temperature of 30 °C the diagonal and ambient contributions cancel, giving zero film transfer.'},
    {kind:'number',label:'Signed interface temperature drop',unit:'ΔK',value:8,abs:0.005,slips:[
        {value:72,feedback:'A larger conductance reduces the temperature drop for the same heat rate.'},
      ],prompt:'A steady 24 W flows from surface A to surface B through a contact of conductance 3 W/K. Find Tₐ − Tᵦ.',hint:'The interface law relates heat rate to the difference between two distinct surface temperatures.',
      solution:[
        {text:'Write 24 = 3(Tₐ − Tᵦ).'},
        {text:'The temperature difference is +8 K.'},
      ],check:'An infinitely conducting interface would approach equal temperatures at this fixed rate.'},
  ],
  assignment:{title:'Audit a sensor mount with a contact resistance',brief:'A 12 W heater at node 1 loses heat only through a rod of conductance 4 W/K to node 2, a contact of conductance 2 W/K from node 2 to node 3, and an end film of conductance 1 W/K at node 3 to a 22 °C environment. All links are steady and linear. The heater limit is 45 °C.',
    deliverables:['Assemble the three free heat equations and solve independently from series resistances.','Repeat with nodes 2 and 3 incorrectly merged and explain whether a total watt balance reveals the error.','For the actual contact, find the minimum film conductance that maintains the limit after heater power rises to 16 W.'],
    review:[
        {text:'The three matrix rows are (4,−4,0), (−4,6,−2) and (0,−2,3) W/K. The load vector is (12,0,22) W in the stated Celsius formulation.'},
        {text:'Node temperatures in order are 43, 40 and 34 °C. Their link drops of 3, 6 and 12 K sum to the expected 21 K above ambient.'},
        {text:'Merging the contact nodes removes a 6 K drop and predicts 37 °C at the heater. Both models reject 12 W to the room, so a global balance alone misses the missing resistance.'},
        {text:'At 16 W the rod and contact consume 16(1/4 + 1/2) = 12 K of the allowed 23 K. At most 11 K remains across the film. Required film conductance is at least 16/11 ≈ 1.455 W/K.'},
      ]},
  readings:[
    {title:'University of Florida EML 4507, heat transfer',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter4.pdf',lookFor:'Trace conduction, generation and convection contributions through a thermal element.'},
    {title:'MIT 2.092, heat transfer analysis',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec11/',lookFor:'Compare essential temperature data with natural heat flow conditions.'},
  ],
} satisfies Week
