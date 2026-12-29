import figures from '../figures/dynamics/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Mass distribution and inertia',
  question:'Two rotors have identical mass and the same center of mass. Can they require different torques for the same spin-up?',
  goals:['Compute a mass moment of inertia by direct integration and by adding or removing components.','Move an inertia between parallel axes using the mass center.','Distinguish a static balance correction from an inertia calculation.'],
  needs:['Area and volume integrals','Centroids and weighted sums','Fixed-axis torque and angular acceleration'],
  workshop:'07-02',
  sections:[
    {title:'Measure distance from an axis',steps:[
        {text:'For a rigid body spinning about a prescribed fixed axis at speed ω, a particle at perpendicular distance r has speed |ω|r. Summing particle kinetic energies identifies the mass moment of inertia about that particular axis.',math:String.raw`K=\int\tfrac12(\omega r)^2\,dm=\tfrac12I\omega^2,\qquad I=\int r^2\,dm`},
        {text:'Use dm = ρ dV for a volume density or dm = σ dA for a thin lamina with areal mass density. The unit of I is kg·m². An area second moment in m⁴ cannot replace it without a mass distribution.'},
        {text:'A radius of gyration k gives the radius at which a thin ring of the same mass would have the same axial inertia. It describes a second moment. Static balance about the spin axis instead concerns the first mass moments.',math:String.raw`k=\sqrt{I/m}`},
      ]},
    {title:'When does a strip need its own inertia?',steps:[
      {text:'A thin trapezoidal vane lies in the xy plane. For x from 0 to 0.40 m its width b = 0.60 m − x is centered on y = 0. Areal density is 5 kg/m². The drive axis is perpendicular to the vane through the midpoint of the wide end.'},
      {text:'Points in a strip at x have different distances from the shaft. First integrate across the strip to retain both contributions.',
        math:'\\int_{-b/2}^{b/2}(x^2+y^2)\\,dy=x^2b+\\frac{b^3}{12}'},
      {text:'Use SI lengths in the outer integral. A trapezoid area of 0.16 m² gives a separate mass check of 0.80 kg.',
        math:'I=5\\int_0^{0.40}(x^2b+b^3/12)\\,dx\\approx(0.0320+0.0133)\\ \\mathrm{kg\\,m^2}'},
      {text:'Collapsing every strip onto its midpoint drops nearly 30% of the inertia. Using that smaller inertia to size the drive torque would leave the vane accelerating too slowly even without friction.'}
    ]},
    {title:'Shift an axis through the mass center',steps:[
        {text:'Let G be the mass center. For parallel axes through G and O, write each transverse particle position as its offset from G plus the transverse shift d. Expanding the squared distance gives a cross term proportional to the first moment about G. That term is zero.',math:String.raw`I_O=I_G+md^2`},
        {text:'The shift distance is the shortest distance between the axes. If a tabulated inertia is about another off-center axis, first recover the central inertia by subtraction. Adding a second positive shift directly between two arbitrary axes generally fails.'},
        {text:'For a thin flat lamina the perpendicular-axis identity holds for intersecting orthogonal axes through the same point. Each particle lies in the xy plane, giving the sum below. A thick body adds out-of-plane distances to the in-plane inertias.',math:String.raw`I_z=\int(x^2+y^2)\,dm=I_x+I_y`},
      ]},
    {title:'Keep one origin for all parts',steps:[
        {text:'For a composite rotor, list each part’s mass, mass-center coordinates and central inertia about an axis parallel to the final axis. Shift each part before combining. For removed material subtract both its mass and its full shifted inertia.'},
        {text:'If an intact disk starts centered on the shaft, removing mass on one side leaves a first moment of the opposite sign. For a rotor already off center, subtract the removed first moment from the original one. A compensating mass in the same transverse plane must be placed to cancel the signed first moment. Adding material usually raises inertia even when it makes the center of mass coincide with the shaft.'},
        {text:'A center of mass on the rotation axis eliminates net centrifugal force in ideal steady rotation. Two separated axial planes can still carry equal and opposite rotating forces that produce a couple. A thin single-plane model alone cannot check a long shaft for that effect.'},
      ]},
  ],
  worked:[
    {title:'Integrate a hollow disk',prompt:'A uniform annulus has mass 6.0 kg, inner radius 0.10 m and outer radius 0.20 m. Compute its inertia about the central axis normal to the disk and the torque for 12 rad/s² acceleration with no losses.',
      steps:[
        {text:'Use areal density σ = m/[π(R² − a²)]. Each ring contributes mass 2πσr dr. The distance squared supplies two more powers of radius.',math:String.raw`I=2\pi\sigma\int_a^R r^3\,dr=\frac m2(R^2+a^2)`},
        {text:'The inertia is 3(0.04 + 0.01) = 0.150 kg·m². The required torque is 0.150(12) = 1.80 N·m.'},
        {text:'The corresponding radius of gyration is √0.025 = 0.158 m, inside the annulus.'},
      ],check:'As the bore closes the expression becomes that of a solid disk. As the two radii approach the same value at fixed mass it tends to the thin-ring result.'},
    {title:'Move a pendulum pivot',prompt:'A 4 kg rigid arm has inertia 0.88 kg·m² about a pivot 0.40 m from its mass center. A new pivot axis is parallel and 0.20 m from the same mass center. Find the new inertia.',
      steps:[
        {text:'First remove the old offset. The central inertia is 0.88 − 4(0.40²) = 0.24 kg·m².'},
        {text:'Now add the new offset contribution. The new inertia is 0.24 + 4(0.20²) = 0.40 kg·m².'},
        {text:'Both axes can lie on either side of the center. The distance between pivots alone is insufficient for this calculation.'},
      ],check:'The new axis is closer to the center, so the inertia must decrease. The result remains above the central value.'},
    {
      title:"How much rotor mass must sit near the rim?",
      prompt:"A sealed 5.00 kg rotor fits within radius 0.30 m of its fixed spin axis. The supplier claims at most 1.00 kg lies strictly outside radius 0.20 m. A measured net torque of 6.50 N·m produces 25.0 rad/s² about this axis. Treat the data as exact and the rotor as rigid. Exclude all drive inertia from the measurements. Can the claim hold? Find a lower bound on the mass outside 0.20 m.",
      steps:[
        {text:"The measured response gives the mass moment of inertia about the same axis used for the radius limits.",math:"I=\\tau/\\alpha=0.260\\ \\mathrm{kg\\,m^2}"},
        {text:"Let m be the outer mass in kilograms. Give every element its largest permitted radius in each of the two regions. This bounds the integral of radius squared over mass without assuming uniform density.",math:"I\\le(5-m)(0.20)^2+m(0.30)^2=0.200+0.050m\\quad(\\mathrm{kg\\,m^2})"},
        {text:"With 1 kg outside, even that upper bound is only 0.250 kg·m². Matching the measured inertia requires at least 1.20 kg outside, so the claim fails.",math:"m\\ge(0.260-0.200)/0.050=1.20\\ \\mathrm{kg}"},
        {text:"Equality would put both portions on ideal rings at their respective outer edges. Moving mass inward from either edge reduces the inertia at that same mass split."},
      ],
      check:"Put 3.80 kg at 0.20 m and 1.20 kg at 0.30 m. Their inertia contributions are 0.152 and 0.108 kg·m². Together they require exactly 6.50 N·m to produce the stated acceleration.",
    },
  ],
  practice:[
    {kind:'number',label:'End-axis inertia',unit:'kg·m²',value:0.24,abs:0.001,slips:[
        {value:0.06,feedback:'This is the central inertia. Add the shift to the end pivot.'},
      ],prompt:'A slender uniform rod has mass 2 kg and length 0.60 m. Its central inertia about a perpendicular axis is mL²/12. Find its inertia about a parallel axis through one end.',hint:'The center lies half a length from the end axis.',
      solution:[
        {text:'The central term is 2(0.60²)/12 = 0.060 kg·m².'},
        {text:'The shift adds 2(0.30²) = 0.180 kg·m², giving 0.240 kg·m².'},
      ],check:'Direct integration of the squared distance from one end gives mL²/3.'},
    {kind:'number',label:'Radius of gyration',unit:'m',value:0.15,abs:0.0005,slips:[
        {value:0.0225,feedback:'This is the square of the radius of gyration in square meters.'},
      ],prompt:'A rotor of mass 8.0 kg stores 225 J at angular speed 50 rad/s about a fixed axis. Recover the radius of gyration about that axis.',hint:'Use energy to find I first. The ratio I/m has dimensions of length squared.',
      solution:[
        {text:'The inertia is 2(225)/50² = 0.180 kg·m².'},
        {text:'Taking the square root of 0.180/8 gives 0.150 m.'},
      ],check:'A point mass of 8 kg at this radius would have the same kinetic energy at that angular speed.'},
    {kind:'choice',correct:0,options:[
        {text:'Balance remains and torque falls to one quarter.',feedback:'The first moments still cancel. Each second-moment contribution scales with the square of radius.'},
        {text:'Balance is lost and torque falls to one half.',feedback:'The two new positions are still opposite at equal radii.'},
        {text:'Balance remains and torque is unchanged.',feedback:'Matching first moments says nothing about the second moment that sets inertial torque.'},
      ],prompt:'Two equal point masses are fixed diametrically opposite at radius R on a rotor of negligible inertia. In a second test they are fixed opposite each other at R/2. For the same nonzero angular acceleration, what changes?',hint:'Compare the signed first moment with the sum of squared radii.',
      solution:[
        {text:'The two position vectors sum to zero before and after.'},
        {text:'The inertia changes from 2mR² to 2m(R/2)². Torque for a fixed angular acceleration scales with this inertia.'},
      ],check:'This compares two fixed configurations. Moving the masses while rotating introduces additional dynamics.'},
    {kind:'number',label:'Remaining inertia',unit:'kg·m²',value:0.155,abs:0.0002,slips:[
        {value:0.195,feedback:'This removes only the central inertia of the hole. Its offset contributes too.'},
      ],prompt:'A plate has inertia 0.200 kg·m² about a fixed axis. A removed region has mass 1.0 kg, central inertia 0.005 kg·m² about a parallel axis and center 0.20 m from the fixed axis. Find remaining inertia about the original fixed axis.',hint:'Compute the entire removed contribution about the requested axis before subtraction.',
      solution:[
        {text:'The removed inertia is 0.005 + 1.0(0.20²) = 0.045 kg·m².'},
        {text:'Subtracting gives 0.155 kg·m².'},
      ],check:'This is about the original axis. The remaining material generally has a shifted center of mass.'},
  ],
  assignment:{title:'Balance a lightened indexing disk',brief:'A uniform thin disk has radius 0.20 m and original mass 8.0 kg. A circular hole of radius 0.050 m is cut with center at x = +0.120 m, y = 0. Assume unchanged areal density. An ideal support of negligible mass spans the opening and the intact side. It can carry a point trim mass at x = +0.150 m or −0.150 m, y = 0. All parts lie in one plane and the spin axis stays at the original center.',
    deliverables:['Compute the hole mass, the remaining mass-center coordinate and the inertia after drilling.','Determine the side and size of the trim mass required for static balance. Compute the balanced inertia.','Compare the original and corrected torques for 40 rad/s² acceleration with negligible losses. If the trim radius could vary on an ideal support, explain the tradeoff between added mass and added inertia for the same balance correction.'],
    review:[
        {text:'The removed area fraction is 1/16, so the hole removes 0.50 kg. The remaining first moment is −0.060 kg·m, giving a mass center at x = −0.0080 m.'},
        {text:'The original disk has I = 0.160 kg·m². The hole removes 0.50(0.050²/2 + 0.120²) = 0.007825 kg·m². The remaining value is 0.152175 kg·m².'},
        {text:'Static balance requires +0.060 kg·m. Place 0.40 kg at +0.150 m. It adds 0.00900 kg·m², giving a corrected inertia of 0.161175 kg·m².'},
        {text:'Torque changes from 6.400 to 6.447 N·m. The +0.150 m location lies over the hole and requires the stated support. For a correcting first moment B = 0.060 kg·m at radius r, added mass is B/r and added inertia is Br. A larger radius reduces the required mass while increasing its effect on drive torque. Material clearance and attachment loads also matter.'},
      ]},
  readings:[
    {title:'MIT 16.07, the inertia tensor',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec26/',lookFor:'Recover the inertia about a chosen axis from the distribution of mass.'},
    {title:'MIT 2.003SC, rotating masses and angular momentum',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/angular-momentum-and-rotating-masses/',lookFor:'Compare the location of the mass center with the torque required to change spin.'},
  ],
} satisfies Week
