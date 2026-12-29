import figures from '../figures/manufacture/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'From a drawing to a process route',
  question:'A near-net blank saves metal. Will it leave enough stock to finish the bearing seat?',
  goals:['Read manufacturing constraints from a functional drawing.','Bound cleanup stock on the least favorable side of a displaced feature.','Price two feasible routes over the required quantity.'],
  needs:['Intervals and worst-case sums','Area of a circle','Straight lines and their intersections'],
  workshop:'02-04',
  sections:[
    {title:'Read the part in its assembled position',steps:[
        {text:'Imagine a flanged bearing carrier bolted to a cover. A planar face seats against the cover. A round bore locates the bearing. An off-center hole fixes the carrier’s clock angle. These contacts suggest a sequence of references for machining and inspection.'},
        {text:'Read the actual drawing before choosing a fixture. A datum is the ideal reference established from the specified feature. Two faces that look interchangeable may have very different form or location tolerances. Check those relationships after the part leaves the fixture.'},
        {text:'Identify what the drawing cannot tell you. Mating sizes alone leave open the required surface texture, corrosion resistance and permissible assembly force. Record each missing requirement before giving a supplier permission to change the material or the process.'},
      ]},
    {title:'Work backwards from the last surface',steps:[
        {text:'Consider a circular through bore in a cast blank. Its final radius is R. The round pilot hole has radius r and its axis lies a lateral distance e from the intended finish axis. In a normal section the pilot reaches r plus e on the thin side.'},
        {text:'To ensure a continuous finishing cut of at least a everywhere, even that far edge must lie inside the final circle by a. Use the smallest finish radius and the largest pilot radius.',math:String.raw`R_{\min}-r_{\max}-e_{\max}\ge a`},
        {text:'This check assumes straight parallel axes and a circular envelope. A tilted core can clear the test at one end and break through at the other. Check sections along the full depth or obtain a bound on the complete envelope.'},
      ]},
    {title:'Compare routes on the same basis',steps:[
        {text:'A casting or forging can approach the final shape, while cut stock generally needs less dedicated tooling. Screen for material condition, section thickness, access and inspection first. A quoted low cost cannot recover a missing surface.'},
        {text:'For a fixed cost F and a cost v per accepted part, the average cost drops as a larger order spreads the fixed charge. Solve for a crossing only if the routes carry the same quality requirements and time horizon.',math:String.raw`\bar c=F/N+v,\qquad N_*=\frac{F_B-F_A}{v_A-v_B}`},
        {text:'Ask whether the order fits a single tool life, batch or shift. A replacement set of dies adds a step in total cost. If a fraction Y of starts is accepted and every start costs c, the variable cost per accepted part is c/Y. At 80% yield, 100 starts cover about 80 deliveries, so a quoted 12 per start becomes 15 per accepted unit before any scrap recovery.'},
      ]},
    {title:'Why the cheaper route can change twice',steps:[
      {text:'A teaching cell must deliver 41 finished carriers. One route costs 30 setup credits and 9 per carrier. A second route costs 80 setup credits and 95 per tray of 12. A partly filled tray costs as much as a full tray. Assume all parts pass and surplus parts have no value.'},
      {text:'Keep N as the delivery count. Only the tray route needs an integer batch count. Rounding the part cost before multiplying would lose the jump at each additional tray.',
        math:'C_A=30+9N,\\qquad C_B=80+95\\left\\lceil N/12\\right\\rceil'},
      {text:'At 41 pieces the totals are 399 and 460 credits. At 48 they are 462 and 460. The forty-ninth piece starts another tray, making the totals 471 and 555. A continuous break-even estimate can miss a reversal near a batch boundary.'}
    ]},
  ],
  worked:[
    {title:'A core shifted toward the bolt row',prompt:'A bore must finish between 50.00 and 50.03 mm. The pilot is 48.4 ± 0.4 mm in diameter. Its maximum center offset is 0.35 mm. Does a 0.30 mm minimum radial cleanup survive?',
      steps:[
        {text:'Take the smallest finish radius of 25.00 mm and the largest pilot radius of 24.40 mm. Their concentric difference is 0.60 mm.'},
        {text:'A 0.35 mm shift spends more than half of that difference. Only 0.25 mm remains at the nearest wall, a shortfall of 0.05 mm.'},
        {text:'At the same shift and spread, reduce the nominal pilot diameter by at least 0.10 mm. Check the extra material on the opposite side against the roughing allowance.'},
      ],check:'The two extreme radial allowances are 0.25 and 0.95 mm for this pair of circles. They sum to the full 1.20 mm difference of diameters.'},
    {title:'The fixture only pays on the second order',prompt:'A general fixture costs 280 credits plus 16 per accepted part. A dedicated fixture costs 2,080 plus 10 each. Compare a 200-part order with two such orders sharing the fixture. Ignore time value.',
      steps:[
        {text:'Subtract the fixed costs. The dedicated route spends 1,800 more up front to save 6 per part. Its break-even order is 300 pieces.'},
        {text:'For 200, totals are 3,480 and 4,080. For 400, they are 6,680 and 6,080. The preferred route changes.'},
        {text:'A second order is valuable only if the drawing and fixture remain compatible. If the second order is uncertain, quote both cases separately.'},
      ],check:'Each move of 100 units on either side of the crossing changes the advantage by 600 credits.'},
    {
      title:"Can a new target save the plated slide?",
      prompt:"A slide must measure 14.990 to 15.030 mm across its two working faces after plating. Each face gains 0.009 to 0.015 mm. Milling holds a chosen bare width x to ±0.016 mm. All extremes may coincide. Can moving x guarantee the fit? A second route holds ±0.012 mm.",
      steps:[
        {text:"Build the finished width from both faces. The smallest slide combines the narrowest cut with two thin deposits. The largest combines the opposite extremes.",math:"w_{\\min}=x-0.016+0.018,\\qquad w_{\\max}=x+0.016+0.030"},
        {text:"Impose both drawing limits on the same target in millimeters. The first route would need x to belong to an empty interval.",math:"x\\ge14.988,\\qquad x\\le14.984"},
        {text:"Repeat the bounds for the tighter route. A bare target of 14.986 mm centers the allowable interval and leaves 0.002 mm at either finished limit.",math:"14.984\\le x\\le14.988,\\qquad 14.992\\le w\\le15.028"},
      ],
      check:"Compare total spreads. The drawing allows 40 μm. The first route needs 32 + 12 = 44 μm regardless of its center. The second uses 36 μm.",
    },
  ],
  practice:[
    {kind:'number',label:'Least radial stock',unit:'mm',value:0.48,abs:0.001,slips:[
        {value:1.18,feedback:'The diameter difference spans both walls. Convert it to a radial allowance before subtracting the displacement.'},
        {value:0.92,feedback:'That much material is on the wall opposite the offset.'},
      ],prompt:'A 32.00 mm finish bore must enclose a 30.60 mm circular pilot whose axis is offset by 0.22 mm. Find the thinnest radial stock for parallel axes.',hint:'Sketch the center line through both circles and look on the side toward the pilot center.',
      solution:[
        {text:'The concentric radial stock would be half the diameter difference, or 0.70 mm.'},
        {text:'The displaced pilot edge reaches 15.52 mm from the finishing axis. Subtract from 16.00 mm to leave 0.48 mm.'},
      ],check:'A zero offset would make the two sides equally thick at 0.70 mm.'},
    {kind:'choice',correct:2,options:[
        {text:'Another reading with the same clamps tightened further.',feedback:'Higher restraint can suppress the very distortion the test must reveal.'},
        {text:'A certificate that the plate is flat.',feedback:'This bounds the reference error while clamped. The free flange could still spring away.'},
        {text:'A check on the prescribed supports after release.',feedback:'This restores the boundary condition attached to the requirement.'},
      ],prompt:'A supplier checks a thin flange for flatness only while three clamps hold it against a ground plate. The drawing requires free-state flatness. What evidence is missing?',hint:'Separate a manufactured surface from the temporary shape imposed by the fixture.',
      solution:[
        {text:'The clamps can store elastic energy and draw a bowed face into contact with the plate.'},
        {text:'On release the perimeter can lift. Map the free surface with the required support and probe force, and retain the clamped result as a diagnostic.'},
      ],check:'A part can touch a flat plate everywhere under load yet rock on a bench after release.'},
    {kind:'number',label:'Break-even quantity in parts',unit:'accepted parts',value:450,abs:0.01,slips:[
        {value:600,feedback:'Use the difference between variable rates as the saving on each unit.'},
      ],prompt:'Route A costs 500 plus 14 per accepted part. Route B costs 4,100 plus 6 per accepted part. Both cover the same inspection plan and one tool life. At what quantity are totals equal?',hint:'Find how many unit savings repay the additional fixed charge.',
      solution:[
        {text:'B asks for 3,600 more in tooling and saves 8 per accepted unit.'},
        {text:'Dividing gives 450 parts. At the next accepted unit B is cheaper by 8.'},
      ],check:'Both quotes give a total of 6,800 at the crossing.'},
    {kind:'number',label:'Material retained',unit:'%',value:64,abs:0.05,slips:[
        {value:36,feedback:'That percentage leaves the component during manufacture.'},
      ],prompt:'A blank weighs 625 g before machining. The finished component weighs 400 g. What percentage of the input mass reaches the customer in the component? Recycled chips stay at the factory.',hint:'Use the mass crossing the shipping boundary in the numerator.',
      solution:[
        {text:'The retained fraction is 400 divided by 625, or 0.64.'},
        {text:'Multiply by 100 to report 64 percent. Account for chip recovery separately in a cost or environmental balance.'},
      ],check:'The 225 g removed plus 400 g shipped closes the original blank mass.'},
  ],
  assignment:{title:'Choose a blank for the carrier',brief:'A carrier bore must be 40.00 to 40.04 mm. Final finishing requires 0.35 mm radial stock everywhere before the bore is cut. Route S uses solid stock and includes pilot creation with guaranteed stock, at 300 fixed plus 18 per good unit. Route C costs 2,700 plus 10 and supplies round parallel pilots of 38.4 ± 0.2 mm at up to 0.30 mm eccentricity. A proposed relaxed casting control allows 0.40 mm eccentricity and saves 1 per unit. Compare orders of 150 and 600. Assume identical final inspection, delivery and material properties.',
    deliverables:['List the datum and access checks you need before committing to the bore operation.','Show stock margins for both casting controls and quote totals for the feasible routes.','Write a release condition for a changed pilot size, including how to verify it at both ends.'],
    review:[
        {text:'The worst centered radial allowance is 0.70 mm. Subtracting each offset leaves 0.40 and 0.30 mm. Only the original casting control clears the stock requirement.'},
        {text:'At 150 units S costs 3,000 against 4,200 for C. At 600 the totals are 11,100 and 8,700. The eligible routes cross at 300.'},
        {text:'Solving 20.00 − r − 0.40 ≥ 0.35 gives r ≤ 19.25 mm. With a 0.40 mm offset, cap the largest pilot diameter at 38.50 mm, or the nominal diameter at 38.30 mm if ±0.20 mm is retained. Recheck form, depth, the bore axis reference and the inspection uncertainty before accepting a revised specification.'},
        {text:'The calculation assumes both axes remain straight. At both ends locate the pilot relative to the specified face and axis and check the maximum radial reach against 19.65 mm. Verify intermediate sections or an envelope bound as well. Check that the tool and holder clear the flange and clamps at full depth.'},
      ]},
  readings:[
    {title:'MIT 2.008, design and manufacturing overview',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec01_pdf/',lookFor:'Trace how material, geometry and demand narrow a manufacturing choice.'},
    {title:'MIT 2.008, manufacturing planning',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec16_pdf/',lookFor:'Follow the ordering of operations and the role of required references.'},
    {title:'University of Washington, tolerance stack analysis methods',url:'https://faculty.washington.edu/fscholz/DATAFILES/Rtolerancing/TOLSTACK.pdf',lookFor:'Compare an arithmetic worst-case stack with the assumptions needed for a statistical stack.'},
  ],
} satisfies Week
