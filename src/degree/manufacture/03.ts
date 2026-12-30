import figures from '../figures/manufacture/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Bulk forming, strain and press demand',
  question:'How can a press have enough energy for an upset and still run out of force near the end?',
  goals:['Recover the evolving contact area from volume conservation.','Distinguish instantaneous flow stress from a mean stress over the stroke.','Check force, work and deformation limits independently.'],
  needs:['Logarithmic strain','A definite integral as work','MPa as newtons per square millimeter'],
  workshop:'09-02',
  sections:[
    {title:'Follow the changing geometry',steps:[
        {text:'In an ideal upset, parallel dies squeeze a cylinder to a shorter height. Assume a dense metal, negligible elastic volume change, uniform deformation and no flash. The volume V then sets the instantaneous area normal to the load.'},
        {text:'Use a positive strain measure for the amount of compression. The signed axial true strain is its negative. Adding successive positive increments gives the same result as comparing final height directly with starting height.',math:String.raw`A=\frac{V}{h},\qquad \varepsilon=\int_h^{h_0}\frac{du}{u}=\ln\frac{h_0}{h}`},
        {text:'For uniform uniaxial flow the equivalent plastic strain equals this magnitude when elastic strain is negligible. Radius and circumference grow. Friction at the dies can restrain the ends and leave a barrel-shaped free surface, violating the assumed uniform field.'},
      ]},
    {title:'Integrate a flow curve',steps:[
        {text:'At fixed temperature and strain rate, a fitted power law gives the flow stress during plastic deformation. K sets the stress scale and n controls hardening. Use the model only through the measured strain range.',math:String.raw`\sigma_f=K\varepsilon^n,\quad w=\int_0^{\varepsilon_f}\sigma_f\,d\varepsilon=\frac{K\varepsilon_f^{n+1}}{n+1}`},
        {text:'The area under this curve is ideal plastic work per volume. Dividing it by final strain gives the end stress divided by n + 1 for this power law. At n = 0.2 the mean stress is 1/1.2 of the end stress. Multiplying the final stress by the entire strain would overstate the work for a hardening material.'},
        {text:'For an empirical law starting at zero stress, the lower end idealizes yielding. A measured initial yield plateau, prior cold work or changing temperature calls for a different curve or integration over the correct starting interval.'},
      ]},
    {title:'Check the machine at each position',steps:[
        {text:'Ideal instantaneous force equals flow stress times current area. For a monotone hardening upset both factors increase. The largest force occurs at the end. To see why the work integral below has reversed limits, use dε = −dh/h. Multiplying by Vσ gives the positive increment of plastic work as height falls. Compare it with the force available there on a press capacity curve.',math:String.raw`F(h)=\sigma_f(h)\frac{V}{h},\qquad W=\int_{h_f}^{h_0}F(h)\,dh=Vw`},
        {text:'In an ideal extrusion through a die, the homogeneous work estimate uses the logarithm of inlet area over outlet area. Constant throughput makes exit speed rise. Die friction and redundant shear consume additional energy.'},
        {text:'A press can meet total work while falling short at one position. Conversely a high peak force rating gives no assurance about available energy, speed or the behavior of the heated workpiece.'},
      ]},
    {title:'Recover a force from an energy record',steps:[
      {text:'A simulated press delivers 220 J while closing 4 mm. The force rises linearly from 20 kN to an unknown peak during the first 3 mm, then declines linearly to 40 kN over the last millimetre. Ignore inertial storage and losses. What peak force must the record contain?'},
      {text:'Plot force against travel. Each interval is a trapezoid. A kilonewton times a millimetre is one joule, so the numerical area can be compared directly with the energy record.',
        math:'220=3\\frac{20+P}{2}+1\\frac{P+40}{2}'},
      {text:'The peak is 85 kN. The mean over the stroke is only 55 kN. Reconstruct the contributions to check the result. The first interval accounts for 157.5 J and the second for 62.5 J. A limit on total energy alone would miss a peak-force violation.'}
    ]},
  ],
  worked:[
    {title:'A short stroke with a steep force rise',prompt:'A cylindrical billet starts at 30 mm height with area 600 mm². Uniform compression takes it to 20 mm. The fitted flow law is 300 MPa times strain to the power 0.2. Estimate end force and ideal work.',
      steps:[
        {text:'The volume is 18,000 mm³. Final area is 900 mm² and final strain is ln 1.5, or 0.4055.'},
        {text:'The end stress is about 250.5 MPa, yielding about 225.4 kN. The work uses a mean stress of about 208.7 MPa.'},
        {text:'Multiplying mean stress by strain and volume gives about 1.523 million N·mm, or 1.523 kJ.'},
      ],check:'The mean force over the 10 mm travel is about 152 kN, below the end force as expected for this rising curve.'},
    {title:'A trial recorded at equal travel intervals',prompt:'A laboratory press records 40, 65, 100 and 150 kN at travel positions of 0, 2, 4 and 6 mm. Estimate the work through this part of the stroke by straight interpolation.',
      steps:[
        {text:'Each pair of readings bounds a trapezoid. Using kN with mm makes each area a number of joules.'},
        {text:'Predict how much work belongs to the final interval and how much to the entire record.',program:{source:String.raw`force = [40, 65, 100, 150]
step = 2
work = [step*(a+b)/2 for a,b in zip(force,force[1:])]
print(work[-1],sum(work))`,output:'250.0 520.0',explain:'Pairing the list with its one-place shift visits each adjacent pair once. Each force average spans a 2 mm travel.'}},
        {text:'The first two intervals account for 105 and 165 J. The last adds 250 J even though it covers only a third of the travel.'},
      ],check:'If all six millimeters had required 150 kN, the total would have reached 900 J. The trapezoidal estimate of 520 J is lower.'},
    {
      title:"How much hardening came in with the billet?",
      prompt:"A dense 20,000 mm³ billet starts this stroke at 25 mm height. At 20 mm the load is 270 kN. Use uniform frictionless compression, constant volume and a flow stress of 180 + 240ε MPa, where ε includes earlier plastic strain. Assume no recovery. Does an ideal 325 kN press cover the stroke down to 18 mm?",
      steps:[
        {text:"Divide the measured force by the current area. The stress tells us the accumulated strain, including any work done before the recorded stroke.",math:"\\sigma_{20}=\\frac{270000\\ \\mathrm N}{1000\\ \\mathrm{mm^2}}=270\\ \\mathrm{MPa},\\qquad \\varepsilon_{20}=\\frac{270-180}{240}=0.375"},
        {text:"Subtract the true compression strain supplied since the billet stood 25 mm high. The incoming material already carried appreciable strain.",math:"\\varepsilon_{\\rm in}=0.375-\\ln(25/20)\\approx0.1519"},
        {text:"Add just the remaining increment to the measured state. Both stress and area rise as the height falls, so the end governs.",math:"\\sigma_{18}=270+240\\ln(20/18)\\approx295.29\\ \\mathrm{MPa}"},
        {text:"The predicted load exceeds the press limit before the stroke finishes. Friction or rate dependence would also affect the inferred starting strain.",math:"F_{18}=\\sigma_{18}\\left(\\frac{20000}{18}\\ \\mathrm{mm^2}\\right)\\approx328.10\\ \\mathrm{kN}>325\\ \\mathrm{kN}"},
      ],
      check:"Separate the effect of contact area from the effect of hardening. Holding stress at 270 MPa would give only 300 kN at 18 mm. The extra 28.10 kN comes from hardening.",
    },
  ],
  practice:[
    {kind:'number',label:'Current area',unit:'mm²',value:1200,abs:0.1,slips:[
        {value:533.333,feedback:'The area must grow as height shrinks to keep volume constant.'},
      ],prompt:'A dense billet of area 800 mm² and height 24 mm is uniformly upset to 16 mm without loss. Find the final contact area.',hint:'Keep track of a volume with units of cubic millimeters.',
      solution:[
        {text:'The initial volume is 19,200 mm³ and the final height is 16 mm.'},
        {text:'For a dense billet with conserved volume, divide 19200 mm³ by 16 mm to obtain 1200 mm².'},
      ],check:'The product of final height and area recovers the full starting volume.'},
    {kind:'number',label:'Compression strain magnitude',unit:'',value:0.693147,abs:0.0005,slips:[
        {value:0.5,feedback:'This is the total engineering reduction based on original height.'},
        {value:0.575,feedback:'Engineering reductions based on different starting heights cannot be added directly.'},
      ],prompt:'A first reduction changes height from 40 to 25 mm and a second from 25 to 20 mm. Find total true strain magnitude assuming uniform compression.',hint:'Logarithms turn products of length ratios into sums.',
      solution:[
        {text:'The two true increments are ln 1.6 and ln 1.25.'},
        {text:'Their sum is ln 2, approximately 0.6931.'},
      ],check:'Interchanging the two reduction ratios would give the same total homogeneous strain.'},
    {kind:'choice',correct:1,options:[
        {text:'The mean flow stress from zero to the final strain.',feedback:'That stress reproduces the ideal work when multiplied by total strain and volume.'},
        {text:'The flow stress at the final strain.',feedback:'The force balance at that instant uses the current deformation resistance.'},
        {text:'The starting tensile ultimate strength.',feedback:'A peak engineering stress in a tensile test does not describe this final compression state.'},
      ],prompt:'Through an ideal upset the billet follows a rising flow curve. Which stress should multiply the current area to estimate the force at the final instant?',hint:'Distinguish the ordinate of a curve from the area accumulated beneath it.',
      solution:[
        {text:'A new increment of travel requires plastic work at the present flow stress.'},
        {text:'Dividing this work by the travel gives the force, including the current area through the volume constraint.'},
      ],check:'A constant flow stress would remove the stress distinction, though the contact area would still change.'},
    {kind:'number',label:'Ideal extrusion speed',unit:'mm/s',value:45,abs:0.05,slips:[
        {value:0.8,feedback:'That ratio slows the smaller stream and leaves material accumulating at the die.'},
      ],prompt:'A steady extrusion reduces the solid cross section from 900 mm² to 120 mm². Inlet speed is 6 mm/s. Assuming equal density and no storage, what is the outlet speed?',hint:'Write a volume rate at each station.',
      solution:[
        {text:'The incoming volume rate is 5,400 mm³ per second.'},
        {text:'Divide by 120 mm² to get 45 mm/s at the outlet.'},
      ],check:'The exit travels 7.5 times as far per second through an area only 13.3 percent as large.'},
  ],
  assignment:{title:'Review an upset against two machine limits',brief:'A billet has volume 24,000 mm³ and starts at 30 mm height. The proposed final height is 15 mm. A measured flow law in the working range is 180 MPa plus 120 MPa times true compression strain. Assume frictionless uniform flow. A model press offers 400 kN throughout and 4.5 kJ for the stroke. Check both constraints. Compare a revised 16 mm final height. Assume no lost material or other work.',
    deliverables:['Derive the load and work as functions of final height.','Compute the two margins for each design and identify the active constraint.','Request a confirming load record and explain what a barrel shape would change.'],
    review:[
        {text:'At 15 mm the area is 1,600 mm². With strain ln 2 the end stress reaches 263.2 MPa and force reaches 421.1 kN. This exceeds the force limit by 21.1 kN.'},
        {text:'Integrate the law to obtain work per volume of 180 times strain plus 60 times strain squared. The original stroke needs about 3.686 kJ, leaving 0.814 kJ of ideal energy margin.'},
        {text:'At 16 mm strain is 0.6286, area 1,500 mm² and load about 383.1 kN. Work is about 3.285 kJ. The 16 mm option leaves about 16.85 kN and 1.215 kJ. The remaining force margin is only about 4.2% of capacity, compared with 27% for energy. Both model checks pass, subject to the changed dimension being acceptable.'},
        {text:'Compare the complete load history to the available envelope. End restraint can increase the load and change contact area. Require a measured trial before extending the homogeneous prediction to a real process.'},
      ]},
  readings:[
    {title:'MIT 2.008, forging, extrusion and sheet metal',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec20_pdf/',lookFor:'Compare the material paths through upsetting dies and an extrusion die.'},
    {title:'MIT 2.008, mechanics of deformation',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec20a_pdf/',lookFor:'Identify the work represented by an area under the true flow curve.'},
  ],
} satisfies Week
