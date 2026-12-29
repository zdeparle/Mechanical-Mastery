import figures from '../figures/calc3/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Stokes’ and divergence theorems',

  question:
    'A curved flow survey leaves the bottom disk unmeasured. Can a volume calculation recover the missing flow, and can a rim measurement check the swirl independently?',
  goals: [
    'Match an oriented circulation to the flux of curl through a spanning surface.',
    'Apply the divergence theorem to closed regions, adding and subtracting auxiliary surfaces with correct signs.',
    'Recognize singularities and boundary mismatches that invalidate a shortcut, and verify a result by a second route.',
  ],
  needs: [
    'Calculate divergence, curl and a line integral.',
    'Orient a surface from a parameterization or a closed region.',
    'Integrate over cylindrical and spherical regions.',
  ],
  workshop: '09-03',
  sections: [
    {
      title: 'Identify what lies on the boundary',
      steps: [
        {
          text: 'A curve can bound a surface. A closed surface can bound a volume. Decide whether the measured quantity is circulation along a curve or flux through a surface before selecting the theorem.',
        },
        {
          text: 'For Stokes’ theorem take an oriented piecewise smooth surface S with positively directed boundary and a field with continuous first partials on a neighborhood of S. The circulation equals the normal flux of the curl.',
          math: String.raw`\oint_{\partial S}\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS`,
        },
        {
          text: 'For the divergence theorem take a bounded volume V with piecewise smooth closed boundary. Use outward normals and a field with continuous first partials on a neighborhood of the whole region, including its interior.',
          math: String.raw`\oiint_{\partial V}\mathbf F\cdot\mathbf n\,dS=\iiint_V\nabla\cdot\mathbf F\,dV`,
        },
        {
          text: 'A nonzero circulation measures a net tendency to circulate around the chosen boundary. A nonzero closed flux measures net outward transport. A flow can have either effect, both or neither.',
        },
      ],
    },
    {
      title: 'Replace a difficult surface without losing its edge',
      steps: [
        {
          text: 'Curl the right-hand fingers in the direction of the boundary. The thumb gives the compatible surface normal for a flat spanning disk. Equivalently, with your head along the chosen normal, the oriented surface stays on your left as you walk around its edge.',
        },
        {
          text: 'Two oriented surfaces with the same directed boundary give the same integral of the curl of one field if Stokes’ hypotheses hold on each surface. This is a property of the curl flux. An arbitrary field flux need not agree.',
        },
        {
          text: 'An upward graph over a horizontal disk induces a counterclockwise rim viewed from positive z. To substitute the disk itself in Stokes’ theorem the height must agree along the entire rim, so that both surfaces have the same boundary in space. If the graph instead closes a volume together with its base, the outward normal on the bottom disk points down. The replacement disk for Stokes and the closing disk for divergence can therefore have opposite normals.',
        },
      ],
    },
    {
      title: 'Close a gap, then remove the extra contribution',
      steps: [
        {
          text: 'For flux through an open surface, choose an auxiliary face or faces that complete a volume. Orient every face outward from that volume. The desired flux is the total outward flux minus the auxiliary outward flux.',
          math: String.raw`\Phi_{\rm open}=\iiint_V\nabla\cdot\mathbf F\,dV-\Phi_{\rm added}`,
        },
        {
          text: 'If the requested orientation is inward, reverse the final sign. An artificial cut between two subregions contributes equal and opposite signed fluxes when those regions are combined.',
        },
        {
          text: 'An isolated singularity inside the proposed volume is different from an artificial cut in a smooth field. Excise a small region around it, keep the new inner boundary and check any limit explicitly.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A rim integral through a flat substitute',
      prompt:
        'The surface is the upper hemisphere of radius 2 centered at the origin, with outward normal. For F = (−y, x, z²), find the flux of curl F through the hemisphere.',
      steps: [
        {
          text: 'Viewed from positive z the induced equator is counterclockwise. Replace the hemisphere by the upward disk with that same oriented boundary. The polynomial field is smooth on both.',
        },
        {
          text: 'Curl F is (0, 0, 2). The disk area is 4π, so its upward curl flux is 8π.',
          math: String.raw`\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=\iint_{\rm disk}2\,dA=8\pi`,
        },
      ],
      check:
        'On the equator, the field’s tangent component is 2 and the circumference is 4π. Their product agrees with the surface result.',
    },
    {
      title: 'Recover a box face from the other five',
      prompt:
        'A cube occupies 0 ≤ x, y, z ≤ 2. For F = (x², y, 3z), recover the outward flux through its top at z = 2 from the divergence and the other faces.',
      steps: [
        {
          text: 'The divergence is 2x + 4. Integrate over the cube. The two coordinates y and z supply a factor of four.',
          math: String.raw`\Phi_{\rm all}=4\int_0^2(2x+4)\,dx=48`,
        },
        {
          text: 'All three faces at zero coordinate have zero normal component. The x = 2 face gives 4 times area 4, and the y = 2 face gives 2 times area 4. The top therefore accounts for 48 − 16 − 8 = 24.',
        },
      ],
      check:
        'The top has outward normal along positive z. Directly, 3z equals 6 there and 6 times area 4 is 24.',
    },
    {
      title: 'Zero divergence away from a source',
      prompt:
        'For F = r/||r||³, with r the position vector, determine outward flux through a sphere of radius R centered at the origin. Is it legitimate to integrate zero divergence over the ball?',
      steps: [
        {
          text: 'The vector points radially outward with magnitude 1/R² on the sphere. Multiplying by the sphere area gives 4π for every R > 0.',
          math: String.raw`\Phi(R)=\frac1{R^2}\,4\pi R^2=4\pi`,
        },
        {
          text: 'Write ρ for distance from the origin. At ρ > 0 the x derivative of x/ρ³ is 1/ρ³ − 3x²/ρ⁵. Adding its y and z counterparts gives 3/ρ³ − 3ρ²/ρ⁵ = 0. The field fails to exist at the center. Instead consider a shell excluding a small ball of radius ε.',
        },
        {
          text: 'Outward from the shell on its inner face points radially inward. The two sphere contributions are 4π and −4π, giving zero total as the divergence theorem predicts for the shell.',
        },
      ],
      check:
        'Although the small sphere area tends to zero, its field intensity grows inversely with area. The inner contribution survives the limit.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A smooth field is known throughout a bowl-shaped surface and a flat disk with the same rim. Both surfaces induce exactly the same traversal of that rim. Which quantity is necessarily equal on the two surfaces?',
      options: [
        {
          text: 'The scalar area.',
          feedback: 'The bowl can have more area than its projection onto the disk.',
        },
        {
          text: 'The flux of the field itself.',
          feedback: 'That difference depends on the divergence in the intervening region when applicable.',
        },
        {
          text: 'The flux of the curl of the field.',
          feedback: 'Each curl flux equals the same directed boundary circulation under Stokes’ hypotheses.',
        },
      ],
      correct: 2,
      hint: 'Which integrand appears on the surface side of the theorem relating a surface to its boundary curve?',
      solution: [
        {
          text: 'Both surfaces have the same positively oriented line integral of F around their rim. Apply Stokes’ theorem separately on each.',
        },
      ],
      check:
        'Changing only one orientation would negate its curl flux, so a common physical rim without a common direction would be insufficient.',
    },
    {
      kind: 'number',
      prompt:
        'A closed region has volume 12 m³. The velocity divergence is a constant −0.25 s⁻¹ throughout. Outward flux across all faces except the lid is +5 m³/s. What signed outward flux belongs to the lid?',
      label: 'Outward lid flux',
      unit: 'm³/s',
      value: -8,
      abs: 0.001,
      slips: [
        {
          value: -3,
          feedback:
            'That is the total over the entire closed boundary. Remove the contribution from the other faces.',
        },
        {
          value: 8,
          feedback: 'This is the magnitude of the lid inflow. Outward is the stated positive sign.',
        },
      ],
      hint: 'Compute total signed flux first and write it as the sum of the known faces and the missing lid.',
      solution: [
        {
          text: 'Total flux is −0.25 × 12 = −3 m³/s. The known faces contribute positive five.',
          math: String.raw`\Phi_{\rm lid}=-3-5=-8\ \mathrm{m^3/s}`,
        },
      ],
      check:
        'Adding the negative lid flux to the positive outward flow through the other faces restores the predicted net inflow.',
    },
    {
      kind: 'number',
      prompt:
        'A rectangular loop in the xy-plane encloses area 6. It runs clockwise as viewed from positive z. The curl of the smooth field is constant (1, 2, 3). Find the signed circulation.',
      label: 'Circulation',
      unit: '',
      value: -18,
      abs: 0.001,
      slips: [
        {
          value: 18,
          feedback:
            'Clockwise as viewed from above induces a downward normal. The positive z component then gives a negative contribution.',
        },
      ],
      hint: 'Use a flat disk-like surface filling the rectangle. Apply the right-hand rule to select its normal.',
      solution: [
        {
          text: 'The compatible normal is (0, 0, −1). Its dot product with the curl is −3. Multiply by the area to obtain −18.',
        },
      ],
      check: 'The horizontal curl components are tangent to this spanning rectangle and contribute zero.',
    },
    {
      kind: 'choice',
      prompt:
        'A computed divergence is zero at every point of a ball except its center, where the formula is undefined. How should you analyze the sphere flux?',
      options: [
        {
          text: 'Drop the center and integrate zero over the remaining volume.',
          feedback:
            'The field itself can become unbounded near the omitted point. Smoothness on the whole region is missing.',
        },
        {
          text: 'Excise a smaller ball and retain its oriented surface term.',
          feedback:
            'A smooth shell can satisfy the theorem. Its inner boundary may contribute even as its radius shrinks.',
        },
        {
          text: 'Report infinite flux from the singularity at the center.',
          feedback: 'An inverse-square radial field has finite flux at every positive radius.',
        },
      ],
      correct: 1,
      hint: 'Analyze the region on which the field actually has continuous first derivatives.',
      solution: [
        {
          text: 'For a smooth punctured field with zero divergence, the sum of outer and inner outward flux on a shell is zero. Determine the inner flux before drawing a conclusion about the outer one.',
        },
      ],
      check: 'The limit of area alone cannot decide a flux when the integrand grows.',
    },
    {
      kind: 'number',
      prompt:
        'A smooth field F has horizontal components P = −2y, Q = 4x on the entire plane z = 0. Find the counterclockwise circulation around the circle x² + y² = 9 viewed from positive z. Give two decimal places.',
      label: 'Counterclockwise circulation',
      unit: '',
      value: 54 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 18 * Math.PI,
          feedback: 'Compute Qₓ − Pᵧ. The second term subtracts a negative derivative.',
        },
        {
          value: 6 * Math.PI,
          feedback: 'The disk has radius three. Its area is nine times the area of the unit disk.',
        },
      ],
      hint: 'Only the z component of the curl enters through the upward planar disk.',
      solution: [
        {
          text: 'The scalar circulation density is 4 − (−2) = 6. Multiply by the area 9π.',
          math: String.raw`\Gamma=54\pi\approx169.65`,
        },
      ],
      check:
        'A vertical field component would be perpendicular to every rim displacement and would not affect the line integral.',
    },
  ],
  assignment: {
    title: 'Audit separate flow and swirl measurements',
    brief:
      'The curved boundary is the upper hemisphere of radius 3 m centered at the origin. The steady velocity field in m/s is (0.2x − 2y, 0.2y + 2x, 0.2z + 1), with coordinates entered in meters. Take outward flux on the curved surface and counterclockwise circulation around its equator as viewed from positive z. Treat the field as prescribed and differentiable throughout.',
    deliverables: [
      'Calculate divergence and curl with units. Identify the terms corresponding to radial expansion, rotation and axial translation.',
      'Close the hemisphere with a disk and recover the curved-surface flux. Check directly using the outward normal on the sphere.',
      'Use Stokes’ theorem on a second, properly oriented disk to obtain the rim circulation. Check the value from the tangential speed on the rim.',
      'Explain why a single circulation reading does not establish a mass-flow balance. State whether the prescribed field could model steady incompressible source-free flow throughout this volume.',
    ],
    review: [
      {
        text: 'Split the velocity into 0.2(x, y, z), 2(−y, x, 0) and (0, 0, 1) with meter coordinates. The radial expansion has divergence 3(0.2) = 0.6 s⁻¹ and zero curl. The rotation has zero divergence and curl (0, 0, 4) s⁻¹. Uniform axial translation has zero spatial derivatives. The half-ball volume is 18π m³.',
      },
      {
        text: 'Total outward flux is 10.8π m³/s. On the bottom disk the outward normal points down and vertical speed equals 1 m/s. Its contribution is −9π m³/s, leaving 19.8π m³/s through the curved surface.',
      },
      {
        text: 'On the sphere the radial contribution to normal speed is 0.6 m/s, the rotation is tangential and the translation projects as cos φ. Integrating over the upper hemisphere confirms the same result.',
        math: String.raw`\Phi=18\pi\int_0^{\pi/2}(0.6+\cos\phi)\sin\phi\,d\phi=19.8\pi\ \mathrm{m^3/s}`,
      },
      {
        text: 'For circulation the replacement disk points up. Its curl flux is 4 × 9π = 36π m²/s. On the rim the tangential speed is 6 m/s and the circumference is 6π m.',
      },
      {
        text: 'Circulation measures tangential motion. For mass flow integrate density times the normal velocity over each face of the closed boundary. A rotation can contribute to circulation while carrying no mass across these faces. Positive net volume outflow contradicts the proposed steady incompressible source-free interpretation.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §6.7 · Stokes’ Theorem',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-7-stokes-theorem',
      lookFor:
        'Compare an oriented spanning disk with a curved surface sharing its boundary. Check signs with the right-hand rule.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §6.8 · The Divergence Theorem',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-8-the-divergence-theorem',
      lookFor:
        'Identify the closed volume, including any excluded interior surface, before replacing flux by the volume integral.',
    },
  ],
} satisfies Week
