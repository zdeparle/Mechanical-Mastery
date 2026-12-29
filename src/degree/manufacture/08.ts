import figures from '../figures/manufacture/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Polymer molding and thermoforming',
  question:'A molded lid fits at the center but lifts at the corners. Which observation would distinguish shrinkage from warpage?',
  goals:['Recover cavity dimensions from direction-dependent molding shrinkage.','Estimate the cycle impact of a thick region under diffusion-limited cooling.','Apply a sheet-volume balance and identify where a local thickness test is still needed.'],
  needs:['Length change as a fraction','Thermal diffusion time scale','Conservation of volume'],
  workshop:'03-03',
  sections:[
    {title:'Track the material after it fills',steps:[
        {text:'Injection molding moves softened polymer into a closed cavity. During packing, continued pressure can supply material as the part cools. Once the gate freezes, the feed route closes even if the machine continues its holding interval.'},
        {text:'Thick junctions can keep a hot core after the surface stiffens. Subsequent volume change may draw in the surface or leave an internal void. A part-weight plateau over increasing hold times is useful evidence for a trial, though other limits on flow or pressure can also produce a plateau.'},
        {text:'Use a release condition that specifies temperature and conditioning time. A warm part measured immediately and a conditioned part measured tomorrow describe two different points in the process.'},
      ]},
    {title:'Measure direction as well as size',steps:[
        {text:'Define molding shrinkage s along one axis relative to cavity length. Report flow direction, packing history and temperature. Fiber alignment and cooling history can give a different transverse shrinkage even on the same molded plate.',math:String.raw`s_i=\frac{L_{c,i}-L_{p,i}}{L_{c,i}},\qquad L_{c,i}=\frac{L_{p,i}}{1-s_i}`},
        {text:'A uniform scale change can make every hole pitch too small while leaving a face planar. A strain difference across thickness can instead curve the face. Record flatness and both in-plane spans in the free state before changing an entire tool scale.'},
        {text:'In a diffusion time t, heat spreads a distance of order √(αt), where α is thermal diffusivity. If the initial profiles and surface conditions match in dimensionless form, reaching the same normalized core temperature requires αt/d² to remain constant for similar walls of thickness d. Compare wall thicknesses using one definition of thickness in both tests.',math:String.raw`\frac{t_2}{t_1}\approx\left(\frac{d_2}{d_1}\right)^2\frac{\alpha_1}{\alpha_2}`},
      ]},
    {title:'Ask where the sheet came from',steps:[
        {text:'Thermoforming stretches a heated sheet into a shape. With constant density, no loss and a known contributing patch, the starting volume equals the integral of final thickness over developed surface area. Include the walls and floor but exclude any clamped material outside that patch.'},
        {text:'An average thickness follows immediately. This thin-sheet calculation uses developed area along the middle surface and neglects curvature corrections through the thickness. Local thickness depends on the order of contact, slip and stretch. A region that touches the mold early may stop stretching while a neighboring wall continues to thin.',math:String.raw`\bar t_f=\frac{A_0t_0}{A_f}`},
        {text:'Marking a grid on a trial sheet links a final patch to its starting area. A measured area expansion of four predicts roughly one quarter of the starting thickness for that patch. Compare the estimate with section measurements near radii and corners.'},
      ]},
    {title:'Thickness follows a patch of material',steps:[
      {text:'A hot sheet starts 2.4 mm thick. A 20 mm by 15 mm material patch stretches to 32 mm by 18 mm on one face of the mold. A neighboring patch of the same initial dimensions ends at 24 mm by 20 mm. Each deforms uniformly into a rectangle on a flat region. Assume constant density and follow the same material points.'},
      {text:'Conserve each patch’s volume separately. The first covers 576 mm² and the second covers 480 mm². They started with 720 mm³ apiece.',
        math:'t_1=\\frac{720}{576}=1.25\\ \\mathrm{mm},\\qquad t_2=\\frac{720}{480}=1.50\\ \\mathrm{mm}'},
      {text:'The combined volume divided by combined area gives about 1.36 mm. A 1.30 mm local requirement would appear to pass on that average while the first patch fails. A marked grid on a trial sheet lets the inspection refer back to the original material.'}
    ]},
  ],
  worked:[
    {title:'Two different pitches in one lid',prompt:'A rectangular lid needs final locator pitches of 100 and 60 mm in two orthogonal directions. Matched coupons measured after conditioning show shrinkages of 1.2 and 0.6 percent measured from the mold. Estimate cavity pitches and test one common scale factor.',
      steps:[
        {text:'The retained fractions are 0.988 and 0.994. Divide each target by its own fraction to get 101.215 and 60.362 mm.'},
        {text:'If the first scale factor is used for both axes, the second cavity pitch becomes 60.729 mm and the predicted part pitch is 60.364 mm.'},
        {text:'An error of about 0.364 mm can defeat a close locator. Confirm orientation and flow paths on the actual geometry before changing the tool.'},
      ],check:'A flatness error cannot be removed from these two pitch measurements alone. A curved lid can have the same local pitches.'},
    {title:'The thick rib controls the cycle',prompt:'A 2 mm wall reaches its release temperature in 8 s. A solid junction in the same material is 3 mm thick. In a first estimate take the same normalized thermal conditions and 7 s of nonoverlapping handling and filling. What is the estimated cycle?',
      steps:[
        {text:'The junction thickness ratio is 1.5. Squaring it gives a cooling time ratio of 2.25.'},
        {text:'The thicker section needs about 18 s. Both regions cool concurrently, so the slower region sets this estimate. Add 7 s to get 25 s.'},
        {text:'A hollowed junction could shorten the cooling interval, subject to structural checks, material flow and ejection behavior.'},
      ],check:'Adding both local cooling times would charge two independent intervals to a single shared clock.'},
    {
      title:"A locator pitch can pass while its direction fails",
      prompt:"Two pins in a flat mold differ by 80.00 mm along the flow and 60.00 mm across it. After conditioning, lengths contract uniformly by 1.80% along flow and 0.50% across flow, each relative to its mold dimension. Assume no shear or warpage. The molded hole pair needs a pitch of 99.00 ± 0.50 mm and a direction of 36.87° ± 0.20° from the flow axis. Does it fit?",
      steps:[
        {text:"Resolve shrinkage on the axes for which it was measured. The two coordinates keep different fractions of their original lengths.",math:"x=80(0.982)=78.56\\ \\mathrm{mm},\\qquad y=60(0.995)=59.70\\ \\mathrm{mm}"},
        {text:"Reassemble the diagonal. Its length falls within the 98.50 to 99.50 mm band.",math:"p=\\sqrt{x^2+y^2}\\approx98.67\\ \\mathrm{mm}"},
        {text:"The larger contraction along flow steepens the diagonal. The maximum permitted angle is 37.07°, so a pitch-only inspection would miss the error.",math:"\\theta=\\tan^{-1}(59.70/78.56)\\approx37.23^\\circ"},
      ],
      check:"Project the conditioned vector normal to the original 3–4–5 direction. Its transverse offset is 0.624 mm. Dividing by pitch gives about 0.00632 rad of rotation, nearly twice the allowance.",
    },
  ],
  practice:[
    {kind:'number',label:'Cavity length',unit:'mm',value:80,abs:0.002,slips:[
        {value:79.982,feedback:'Adding 1.5 percent of the shorter final length uses the wrong reference.'},
      ],prompt:'A molded latch pitch must measure 78.8 mm after conditioning. Fractional shrinkage is 1.5 percent of the corresponding cavity pitch. What cavity pitch is indicated?',hint:'Identify which length is the denominator in the shrinkage definition.',
      solution:[
        {text:'After shrinkage the pitch retains 98.5 percent of cavity size.'},
        {text:'Divide 78.8 by 0.985 to find 80.0 mm.'},
      ],check:'The contraction is 1.2 mm, exactly 1.5 percent of the 80 mm cavity.'},
    {kind:'choice',correct:2,options:[
        {text:'Increase the scale of every cavity dimension and check span.',feedback:'A common size increase would also move the already correct spans.'},
        {text:'Increase the fixture force and compare clamped flatness.',feedback:'Extra force can conceal free curvature.'},
        {text:'Vary the mold-side temperature balance and compare free shape.',feedback:'This tests a through-thickness thermal difference while retaining the relevant distortion.'},
      ],prompt:'A molded cover meets both conditioned in-plane spans but lifts at opposite corners when free. A fixture pulls it flat. Compare two runs with the same conditioning. Which trial best probes differential cooling?',hint:'Select a measurement that retains the deformation after release.',
      solution:[
        {text:'A gradient in contraction can curve a wall even with a correct mean length.'},
        {text:'Vary temperature balance under controlled conditions and retain the full shape, mass and pitch records. A changed flatness with stable spans supports a thermal explanation.'},
      ],check:'Persistent curvature in both runs would leave orientation, packing and ejection effects open for investigation.'},
    {kind:'number',label:'Cooling interval',unit:'s',value:22.5,abs:0.02,slips:[
        {value:15,feedback:'A linear thickness law omits the growing distance for heat diffusion.'},
      ],prompt:'Two geometrically similar walls use the same material and thermal boundaries. The thinner 2.4 mm section cools to the target in 10 s. Estimate the interval for a 3.6 mm section under the diffusion model.',hint:'Square the thickness ratio with diffusivity held fixed.',
      solution:[
        {text:'The thickness ratio is 3.6 divided by 2.4, or 1.5.'},
        {text:'Ten seconds multiplied by 2.25 is 22.5 s.'},
      ],check:'With double thickness under the same assumptions the time would quadruple.'},
    {kind:'number',label:'Mean formed thickness',unit:'mm',value:0.75,abs:0.002,slips:[
        {value:4.32,feedback:'Greater covered area demands less thickness for constant volume.'},
      ],prompt:'A thermoformed sheet patch starts at 150 cm² with thickness 1.8 mm. It covers 360 cm² of developed area afterward. Assume constant density and no loss. Find mean thickness.',hint:'Conserve the volume of the same marked patch.',
      solution:[
        {text:'The final area is 2.4 times the initial area.'},
        {text:'Dividing 1.8 mm by 2.4 gives a mean of 0.75 mm.'},
      ],check:'A corner could be thinner than 0.75 mm. The volume calculation does not bound the minimum.'},
  ],
  assignment:{title:'Read a molding trial before changing the tool',brief:'At hold times 1, 2, 3, 4 and 5 s, conditioned masses are 47.1, 48.0, 48.4, 48.4 and 48.4 g, resolved to 0.1 g. The corresponding free corner lifts are 1.0, 0.8, 0.7, 0.7 and 0.7 mm against a 0.5 mm maximum. At the 4 s setting the cavity pitch is 120 mm and the part pitch is 118.8 mm. Required pitch is 119.0 ± 0.3 mm. A second run at the same hold and more balanced cooling gives 48.4 g, 118.9 mm and 0.4 mm lift. Treat the stated readings as exact for screening.',
    deliverables:['Identify the earliest observed mass plateau and two explanations it permits.','Evaluate both 4 s samples against pitch and lift limits and estimate directional shrinkage in the first.','Specify a replicated experiment that can decide whether to change the process or the pitch dimension.'],
    review:[
        {text:'The displayed mass first reaches 48.4 g at 3 s. Solidification at the gate and a different packing limit are both possible. Finer changes could lie below the displayed resolution.'},
        {text:'Both pitches fall in the 118.7 to 119.3 mm band. The first has 1 percent shrinkage but fails the free lift limit by 0.2 mm.'},
        {text:'The second improves lift by 0.3 mm and clears the screen. Within each cavity and material lot, run both cooling conditions in randomized order and repeat after each condition has stabilized. Keep conditioning time and free-state supports the same.'},
        {text:'Record mold temperatures, pressure histories and lift uncertainty. The single comparison supports testing cooling balance before a permanent dimensional tool change.'},
      ]},
  readings:[
    {title:'MIT 2.008, injection molding fundamentals',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec02_pdf/',lookFor:'Trace filling, packing and cooling to locate the end of useful pressure transmission.'},
    {title:'MIT 2.008, injection molding design',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec03_pdf/',lookFor:'Inspect the treatment of wall transitions and local shrinkage near ribs.'},
    {title:'MIT 2.008, thermoforming',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec04_pdf/',lookFor:'Compare a developed-area estimate with the local deformation of a formed sheet.'},
  ],
} satisfies Week
