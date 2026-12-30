import figures from '../figures/manufacture/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Chip formation, forces and cutting power',
  question:'A thicker chip appears at the same commanded feed. What can the force record tell us?',
  goals:['Infer chip velocity and shear angle in orthogonal cutting.','Resolve measured tool forces onto the shear plane and rake face.','Separate net cutting power, drive input and energy per removed volume.'],
  needs:['Velocity from continuity','Force projections','Power as force times velocity'],
  workshop:'04-01',
  onPaper: {
    after:"Account for power at the correct boundary",
    title:"How much power reaches the chip face?",
    ask:"How can thrust help predict sliding losses even though the tool has no motion in the thrust direction? For an ideal steady orthogonal cut take zero rake, cutting force C = 400 N, thrust T = 120 N and cutting speed 1.60 m/s. Chip thickness is four thirds of the uncut thickness. Assume unchanged width and density, one shear plane and sliding contact. Neglect changes in kinetic energy.",
    steps:[
      {text:"At the drive, only the cutting channel has speed along its axis. Volume conservation gives a different speed along the tool face.",
        math:"\\begin{aligned}P_{\\rm drive}&=400(1.60)=640\\ \\mathrm W\\\\v_{\\rm chip}&=1.60(3/4)=1.20\\ \\mathrm{m/s}\\end{aligned}"},
      {text:"At zero rake the face friction magnitude equals T. Its power uses chip sliding speed. The remaining power goes into shear in this idealization.",
        math:"\\begin{aligned}P_{\\rm face}&=120(1.20)=144\\ \\mathrm W\\\\P_{\\rm shear}&=640-144=496\\ \\mathrm W\\end{aligned}"},
      {text:"Resolve the velocity jump across the shear plane. Incoming and outgoing velocities are perpendicular, so their difference has magnitude 2 m/s. The thickness ratio gives tan φ = 3/4.",
        math:"\\begin{aligned}S&=C\\cos\\phi-T\\sin\\phi\\\\&=400(4/5)-120(3/5)=248\\ \\mathrm N\\end{aligned}"},
      {text:"Multiplying S by the velocity jump recovers 496 W. The face power is part of the original drive work. Adding it again at the motor would count it twice."},
    ],
    verify:"The face takes 144/640 = 22.5% of the power. If thrust fell to zero at the same kinematics, the model would assign all 640 W to shear.",
  },
  sections:[
    {title:'Model one slice of the cut',steps:[
        {text:'Idealize a straight cutting edge perpendicular to the motion. In a steady two-dimensional cut the width b and density remain constant as a layer of thickness t becomes a chip of thickness h. Material passes through a narrow shear zone and slides up the tool face.'},
        {text:'Conservation of volume fixes the chip speed relative to the tool. A thick chip leaves more slowly than the uncut material arrives. The ratio r uses the uncut thickness in the numerator.',math:String.raw`r=t/h,\qquad btv=bhv_c,\qquad v_c=rv`},
        {text:'In the single shear-plane model the uncut thickness projects to a shear length of t divided by sin φ. Projecting that length normal to the chip gives the chip thickness. Multiply the length by cos(φ − α), where α is the rake angle. Eliminate the length, expand cos(φ − α) and collect like terms. This gives (1 − r sin α) sin φ = r cos α cos φ, where φ is measured from the cutting direction.',math:String.raw`r=\frac{\sin\phi}{\cos(\phi-\alpha)},\qquad \tan\phi=\frac{r\cos\alpha}{1-r\sin\alpha}`},
      ]},
    {title:'Rotate a measured resultant',steps:[
        {text:'Let C be the positive resisting force along the cutting direction and T the conventional positive thrust reading perpendicular to it. Define positive rake so a positive C adds to rake-face friction as α increases. The following projections fix the sign convention for the exercises.'},
        {text:'Resolve the measured pair along the shear plane to obtain shear force S. On the tool face, F resists sliding and N presses the chip against the tool. Reverse transducer polarities as needed before applying these equations.',math:String.raw`S=C\cos\phi-T\sin\phi,\quad F=C\sin\alpha+T\cos\alpha,\quad N=C\cos\alpha-T\sin\alpha`},
        {text:'Average shear stress uses area bt divided by sin φ. The apparent friction ratio F over N combines all contact behavior, including any sticking zone. Treat it as a condition-specific observation, especially when built-up material changes the effective rake.'},
      ]},
    {title:'Account for power at the correct boundary',steps:[
        {text:'Only the force component paired with a relative velocity contributes power. For this ideal cut, the tool has no motion along the thrust direction. Thrust still bends a compliant workpiece and loads the fixture.'},
        {text:'Divide net cutting power by the removal rate Q to estimate specific energy u. With force in N and area in mm² the numerical result is in MPa. A value of 1,000 MPa equals 1 joule per cubic millimeter.',math:String.raw`P_c=Cv,\qquad Q=btv,\qquad u=P_c/Q=C/(bt)`},
        {text:'If an electrical meter includes a constant idle draw, subtract it before using an incremental drive efficiency. State the boundary explicitly. An observed rise in meter power can also come from an auxiliary device or acceleration.'},
      ]},
    {title:'Recover the force channels from tool-face data',steps:[
      {text:'In an ideal orthogonal cut, take the rake angle with sine 0.6 and cosine 0.8. A contact model gives tangential force F = 500 N and normal force N = 400 N on the tool face. Use the sign conventions of this lesson to predict the cutting and thrust channels.'},
      {text:'The two face directions are perpendicular and have unit length. Reverse the rotation by projecting each face contribution onto the measurement axes.',
        math:'\\begin{aligned}C&=N\\cos\\alpha+F\\sin\\alpha\\\\T&=F\\cos\\alpha-N\\sin\\alpha\\end{aligned}'},
      {text:'The predicted cutting force is 620 N and the thrust is 160 N. Their squared sum equals 410,000 N², the same as that of the face components. A wrong sign can pass a magnitude check, so rotate the two readings back as a second check. They must recover 500 and 400 N in that order.'}
    ]},
  ],
  worked:[
    {title:'What changed in a thick chip?',prompt:'A 2 mm wide cut removes a 0.20 mm layer at 2 m/s. Chip thickness is 0.40 mm and rake is 10 degrees. Forces are C of 650 N and T of 260 N. Estimate apparent shear stress.',
      steps:[
        {text:'The thickness ratio is 0.50 and chip speed is 1 m/s. Substitution into the angle relation gives φ of 28.33 degrees.'},
        {text:'Shear force is about 448.7 N. The shear area is 0.40 divided by sin 28.33 degrees, or about 0.843 mm².'},
        {text:'The average stress is about 532 MPa. Using the uncut cross section instead would attribute far too much stress to this oblique plane.'},
      ],check:'With zero rake and the same chip ratio the angle would be about 26.6 degrees. The modest change is consistent with the measured positive rake.'},
    {title:'Read a meter with a large idle load',prompt:'During steady cutting a drive draws 3.0 kW. Its idle draw at this speed is 1.0 kW. Incremental efficiency is 75 percent. The volume rate is 600 mm³ per second. Find specific cutting energy.',
      steps:[
        {text:'The incremental electrical draw is 2.0 kW. Multiplying by 0.75 leaves 1.50 kW at the cutting interface.'},
        {text:'The specific energy is 1,500 joules per second divided by 600 cubic millimeters per second, or 2.50 J per cubic millimeter.'},
        {text:'A full facility energy estimate would retain idle losses, including the times between cuts. This estimate isolates the useful cut.'},
      ],check:'At a cutting speed of 3 m/s, the model predicts 500 N of cutting resistance. An independent force trace can test that value.'},
    {
      title:"Why did the lighter cut use more energy per cubic millimeter?",
      prompt:"Two steady cuts at one speed and a common width of 3.00 mm give tangential forces of 210 N and 570 N at uncut thicknesses of 0.050 and 0.200 mm. Across this range, model force as a constant edge term plus a term proportional to uncut area. Does a 0.100 mm cut meet a tool energy limit of 1.00 J/mm³? Ignore feed power.",
      steps:[
        {text:"Use differences to isolate the area coefficient. Back-substitution recovers the force that remains in the fit even as area decreases.",math:"K=\\frac{570-210}{3(0.200-0.050)}=800\\ \\mathrm{N/mm^2},\\qquad F_0=210-800(0.150)=90\\ \\mathrm N"},
        {text:"Cutting power and swept volume per second share the same speed. Dividing gives force per uncut area. Each newton millimeter contributes 0.001 joule.",math:"u=\\frac{F_0+Kbh}{1000bh}=\\frac{330}{1000(0.300)}=1.10\\ \\mathrm{J/mm^3}"},
        {text:"The proposed cut exceeds the energy limit. The fixed term acts over less removed volume. Solve for the thickness where the limit is just met.",math:"800+\\frac{90}{3h}\\le1000\\quad\\Longrightarrow\\quad h\\ge0.150\\ \\mathrm{mm}"},
      ],
      check:"Over 1 m of travel the proposed cut requires 330 J to remove 300 mm³. At 0.200 mm it requires 570 J for 600 mm³, or 0.95 J/mm³. Keep the fit inside the tested range.",
    },
  ],
  practice:[
    {kind:'number',label:'Chip speed',unit:'m/s',value:0.9,abs:0.002,slips:[
        {value:6.4,feedback:'Inverting the chip ratio sends the thicker stream out faster and creates volume.'},
      ],prompt:'A continuous chip measures 0.32 mm thick from a 0.12 mm layer. Density and width remain fixed. The incoming speed relative to the tool is 2.4 m/s. Find outgoing chip speed.',hint:'Match the two volume rates per unit width.',
      solution:[
        {text:'The uncut-to-chip thickness ratio is 0.375.'},
        {text:'The chip moves at 0.375 times 2.4 m/s, or 0.90 m/s.'},
      ],check:'On a millimeter basis both thickness-speed products are 288 mm²/s per unit width.'},
    {kind:'number',label:'Shear angle',unit:'°',value:26.565051,abs:0.03,slips:[
        {value:63.43495,feedback:'That angle uses the reciprocal of the uncut-to-chip ratio.'},
      ],prompt:'With zero rake and chip thickness twice the uncut thickness, what shear angle follows from the single-plane model?',hint:'At zero rake the denominator of the tangent relation simplifies to one.',
      solution:[
        {text:'The incoming layer is half as thick as the outgoing chip. Hence r is 0.5.'},
        {text:'Take the inverse tangent of 0.5 to obtain approximately 26.565 degrees.'},
      ],check:'The angle lies below 45 degrees, consistent with a chip thicker than the incoming layer at zero rake.'},
    {kind:'choice',correct:2,options:[
        {text:'Cutting power rises in proportion to the total force magnitude.',feedback:'A perpendicular force contributes zero to the velocity projection.'},
        {text:'Power rises and friction ratio falls with the resultant.',feedback:'At zero rake normal force stays at C while tangential contact force rises with T.'},
        {text:'Cutting power stays fixed and the face friction ratio rises.',feedback:'With zero rake the ratio is T over C. The power remains C times speed.'},
      ],prompt:'An orthogonal cut at zero rake has constant positive cutting force C and speed. Positive thrust T rises. The tool has no velocity component along T. What follows?',hint:'Take a dot product for power and separately resolve contact forces.',
      solution:[
        {text:'At zero rake the measured components are also the normal and tangential contact magnitudes.'},
        {text:'Higher thrust raises the ratio, yet the measured power transfer remains unchanged. Changes in chip geometry or dissipation can redistribute that power.'},
      ],check:'If a second axis were moving under thrust, it would require a separate power term.'},
    {kind:'number',label:'Tool power',unit:'W',value:1080,abs:0.5,slips:[
        {value:64800,feedback:'This is the energy for a minute at that rate, in joules.'},
      ],prompt:'During a steady cut the resisting force along the motion is 540 N and surface speed is 120 m/min. Find the mechanical cutting power in watts.',hint:'Convert speed to meters per second for watts.',
      solution:[
        {text:'A speed of 120 meters per minute equals 2 meters per second.'},
        {text:'Multiplying the resisting force by the cutting speed gives 540 N × 2 m/s = 1080 W.'},
      ],check:'The tool transfers 64.8 kJ over one steady minute.'},
  ],
  assignment:{title:'Reconcile chip, force and power records',brief:'A steady orthogonal cut at 120 m/min removes a 2.5 mm wide layer of thickness 0.16 mm. Rake is zero. Record A gives chip thickness 0.32 mm, C of 600 N and T of 240 N. Record B gives 0.40 mm, 720 N and 360 N respectively. Assume the same stock, no width change and an incremental efficiency of 0.80 above 0.5 kW idle. A meter shows 2.00 and 2.45 kW.',
    deliverables:['Reconstruct chip speed, shear angle and apparent friction ratio for each record.','Predict meter power and isolate the residual in each trial.','Identify an independent test for a metering or process explanation of the residual.'],
    review:[
        {text:'The ratios are 0.50 and 0.40. Chip speeds fall from 1.00 to 0.80 m/s. Angles fall from 26.57 to 21.80 degrees and face friction ratios rise from 0.40 to 0.50.'},
        {text:'Removal stays at 800 mm³ per second. Mechanical power rises from 1.20 to 1.44 kW. Predicted meter readings are 2.00 and 2.30 kW.'},
        {text:'The second residual is positive 0.15 kW. If the idle draw remained 0.5 kW, the second trial would imply an incremental efficiency of 1.44/(2.45 − 0.5) ≈ 0.738. An unrecorded 0.15 kW auxiliary draw at unchanged efficiency could explain the same reading.'},
        {text:'Synchronize the force and meter records and repeat an idle measurement at matched settings. A rising thrust alone cannot supply the missing power term in this model.'},
      ]},
  readings:[
    {title:'MIT 2.008, cutting mechanics and power',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec05_pdf/',lookFor:'Connect chip geometry and removed volume with cutting force and energy.'},
    {title:'MIT 2.008, cutting force measurements',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec06_pdf/',lookFor:'Identify which forces a dynamometer observes and which quantities must be inferred.'},
    {title:'MIT 2.810, machining and the shear plane',url:'https://web.mit.edu/2.810/www/files/lectures/lec5-machining-2017.pdf#page=18',lookFor:'Compare the rake-face and shear-plane projections on the force diagram.'},
  ],
} satisfies Week
