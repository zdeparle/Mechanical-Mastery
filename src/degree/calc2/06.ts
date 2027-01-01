import {strip} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/06'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[strip],
  id: '06',
  title: 'Volumes and arc length',
  question:
    'A machinist quotes material from a mean diameter and coating from an axial length. Which approximations bias the order for a tapered sleeve?',
  goals: [
    'Build a cross-sectional area from boundary curves, splitting the interval when their order changes.',
    'Select disks, washers or cylindrical shells and account for the true distance to the rotation axis.',
    'Derive a curve length and a swept surface area from short line segments, with the correct units.',
  ],
  needs: [
    'Find intersections and classify the order of two functions on an interval.',
    'Differentiate a curve and integrate a power or square root.',
    'Use the Pythagorean theorem and convert squared and cubed lengths.',
    'Before rotating any region, convert a cube 10 mm on a side to cubic centimeters. Its volume is 1 cm³, so the conversion divides by 1000.',
  ],
  workshop: '05-01',
  sections: [
    {
      title: 'Describe one slice before writing bounds',
      steps: [
        {
          text: 'A vertical strip spans from its lower boundary to its upper boundary. Start by solving for crossings. Test one point between consecutive crossings to decide which curve is higher there.',
          math: String.raw`A=\int_a^b [y_{\rm top}(x)-y_{\rm bottom}(x)]\,dx`,
        },
        {
          text: 'For a solid, replace the height of a strip by the area of a cross section normal to the slicing direction. Area times thickness supplies a small volume. If horizontal slices are simpler, use y as the variable instead.',
          math: String.raw`V=\lim_{\max\Delta x_i\to0}\sum_i A(x_i^*)\,\Delta x_i=\int_a^b A(x)\,dx`,
        },
        {
          text: 'A stated cross-sectional shape is part of the problem. A circular base could support rectangular, triangular or semicircular sections. Without a rule for the sections, a base alone leaves the volume undetermined.',
        },
      ],
    },
    {
      title: 'Perpendicular slices become disks or washers',
      steps: [
        {
          text: 'Rotating a strip perpendicular to the axis sweeps a circular section. Measure its outer and inner radii from the actual axis, including any offset. Squaring the difference of radii would describe a different disk.',
          math: String.raw`A=\pi(R^2-r^2),\qquad R\ge r\ge0`,
        },
        {
          text: 'When the strip touches or crosses the axis, there is no central hole. Use inner radius zero and take the larger endpoint distance for the outer radius. Split the interval if the farther edge changes.',
        },
        {
          text: 'For a horizontal axis y = c, a vertical strip uses distances |y − c|. A vertical axis x = c similarly favors horizontal washers. Check the radius at each end against the geometry.',
        },
      ],
    },
    {
      title: 'Parallel slices become shells',
      steps: [
        {
          text: 'A thin strip parallel to the axis wraps into a shell. Its approximate volume is circumference times axial height times radial thickness. In the limit the approximation becomes the integral.',
          math: String.raw`V=2\pi\int_{\rho_1}^{\rho_2}\rho H(\rho)\,d\rho`,
        },
        {
          text: 'A shell often avoids solving each boundary for the other variable. Ask whether one radial coordinate describes the shell height in a single interval or several pieces.',
        },
        {
          text: 'For a region on both sides of the axis, two different strips can sweep the same shell. Combine their axial coverage at that radius and count any overlap once. A symmetric region may need just one side.',
        },
      ],
    },
    {
      title: 'A contour travels farther than its projection',
      steps: [
        {
          text: 'Approximate a smooth graph by short straight chords. Pythagoras gives the length of one chord. Divide its vertical change by the horizontal increment before passing to the limit.',
          math: String.raw`\Delta s=\sqrt{1+(\Delta y/\Delta x)^2}\,\Delta x\quad(\Delta x>0)`,
        },
        {
          text: 'For a continuously differentiable graph, the limit gives arc length. A vertical tangent can suggest switching to x as a function of y or using a parameter.',
          math: String.raw`\ell=\int_a^b\sqrt{1+[y'(x)]^2}\,dx`,
        },
        {
          text: 'Rotating a short straight chord creates a narrow conical band. With both ends on one side of the axis, the band area is π times the sum of the endpoint radii times the chord length. For equal radii this is the familiar cylinder area. Split a crossing chord at the axis and check for overlap before adding areas.',
          math: String.raw`S=\int 2\pi\rho\,ds`,
        },
        {
          text: 'For a curved example, turn a parabolic profile about the x-axis to form a shallow reflector. The radius r runs from zero at the vertex to a at the rim, with a positive. Writing the axial position in terms of r avoids a vertical tangent at the vertex.',
          math: String.raw`x=\frac{r^2}{2a},\qquad ds=\sqrt{1+(r/a)^2}\,dr`,
        },
        {
          text: 'Coat the curved face once. Each band has circumference 2πr. Put u = 1 + (r/a)², so r dr = a² du/2. The limits become 1 and 2. There is no cover across the opening.',
          math: String.raw`\begin{aligned}S&=2\pi\int_0^a r\sqrt{1+(r/a)^2}\,dr\\&=\pi a^2\int_1^2\sqrt u\,du\\&=\frac{2\pi a^2}{3}(2\sqrt2-1)\end{aligned}`,
        },
        {
          text: 'The coated face needs about 22% more material than its flat circular projection at equal film thickness. A result smaller than πa² would contradict the longer sloping paths along the surface.',
        },
        {
          text: 'An end face, a bore and an outside taper are different surfaces. Include each one only when the requested finish covers it. Length scales once, area twice and volume three times with a uniform change of scale.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A circular footprint with triangular sections',
      prompt:
        'A solid has a circular base of radius 3 cm. Each vertical section perpendicular to the x-axis is an equilateral triangle whose base is the full chord in the footprint. Find the volume.',
      steps: [
        {
          text: 'Use centimeters for the coordinates. At x the chord spans both halves of the circle. The triangle altitude is √3/2 times its side length.',
          math: String.raw`b(x)=2\sqrt{9-x^2},\quad A(x)=\tfrac{\sqrt3}{4}b(x)^2`,
        },
        {
          text: 'The square removes the radical. The sections are symmetric about the center.',
          math: String.raw`V=2\sqrt3\int_0^3(9-x^2)\,dx=36\sqrt3\,\mathrm{cm}^3`,
        },
      ],
      check:
        'The largest section has area 9√3 cm². A prism of that area over the full 6 cm would hold 54√3 cm³. The solid occupies two thirds of it.',
    },
    {
      title: 'One profile, two volume calculations',
      prompt:
        'In dimensionless coordinates, rotate the first-quadrant region below y = 1 − x² about the y-axis. Find the volume using two different slice directions.',
      steps: [
        {
          text: 'Vertical strips are parallel to the axis. Each shell has radius x, height 1 − x² and thickness dx. The profile meets the floor at x = 1.',
          math: String.raw`V=2\pi\int_0^1x(1-x^2)\,dx=2\pi\left(\tfrac12-\tfrac14\right)`,
        },
        {
          text: 'A horizontal slice starts at the axis and stops at the positive square root of 1 − y. Rotation produces a disk with that radius.',
          math: String.raw`V=\pi\int_0^1(1-y)\,dy=\frac\pi2`,
        },
      ],
      check:
        'The height and base radius are one. The volume is exactly half that of the bounding cylinder. Both slice choices describe the same solid.',
    },
    {
      title: 'Cable length along a curved guide',
      prompt:
        'A cable follows y = (2/3)x^(3/2) from x = 0 to x = 3. Coordinates are numerical values in meters. Ignore thickness and slack. Find the required cable length.',
      steps: [
        {
          text: 'Differentiate the profile first. The slope is √x, so its square is x. The cable length uses the full chord length in each small interval.',
          math: String.raw`\ell=\int_0^3\sqrt{1+x}\,dx`,
        },
        {
          text: 'The inner derivative equals one. Evaluate the two endpoints, including the nonzero value at x = 0.',
          math: String.raw`\ell=\tfrac23[(1+x)^{3/2}]_0^3=\tfrac{14}{3}\,\mathrm m`,
        },
      ],
      check:
        'The endpoint chord measures √21 m, about 4.583 m. The cable is slightly longer at 4.667 m, as a curved path requires.',
    },
    {
      title: 'Which shells describe the same material?',
      prompt:
        'In centimeter coordinates, rotate the region −1 ≤ x ≤ 2, 0 ≤ y ≤ 2 + x around the y-axis through one full turn. A volume estimate counts a shell at every x using radius |x|. Does that overstate the material? Quantify the error as a fraction of the true volume.',
      steps: [
        {
          text: 'A radius r between 0 and 1 occurs at x = r and x = −r. Both strips begin at y = 0. The right strip rises to 2 + r and contains the entire sweep of the shorter left strip. For 1 < r ≤ 2 only the right strip occurs.',
        },
        {
          text: 'Use the taller strip once at each radius. Its changing circumference supplies one more power of r.',
          math: String.raw`V=2\pi\int_0^2r(2+r)\,dr=2\pi\left[r^2+\frac{r^3}3\right]_0^2=\frac{40\pi}3\,\mathrm{cm^3}`,
        },
        {
          text: 'Counting the shorter strip too adds exactly its swept volume. Divide by the volume of the union.',
          math: String.raw`V_{\rm extra}=2\pi\int_0^1r(2-r)\,dr=\frac{4\pi}3\,\mathrm{cm^3},\qquad\frac{V_{\rm extra}}{V}=0.10`,
        },
        {
          text: 'The estimate runs 10% high. Taking the absolute radius fixes the sign of circumference. It leaves the duplicate sweep in place.',
        },
      ],
      check:
        'Slice horizontally instead. Below 2 cm the cross sections are disks of radius 2 cm. From 2 to 4 cm their inner radius is y − 2. Removing the resulting cone from the cylinder gives 16π − 8π/3 = 40π/3 cubic centimeters.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'Find the total area enclosed by y = x and y = x³ from x = −1 to x = 1. Count both lobes as positive.',
      label: 'Area in square units',
      unit: '',
      value: 0.5,
      abs: 0.0001,
      slips: [
        {
          value: 0,
          feedback:
            'The signed lobes cancel if you keep the same subtraction throughout. Determine which graph is higher on each side of zero.',
        },
        { value: 0.25, feedback: 'That is one lobe. The second has equal area by symmetry.' },
      ],
      hint: 'Solve x = x³ for all three intersections. Compare the two heights at x = 1/2.',
      solution: [
        {
          text: 'For 0 < x < 1 the line lies above the cubic. On the left the order reverses. A half turn about the origin pairs the lobes, each of area 0.25, so their total area is 0.50.',
          math: String.raw`A=2\int_0^1(x-x^3)\,dx=2(\tfrac12-\tfrac14)=\tfrac12`,
        },
      ],
      check:
        'Each lobe has width one and positive height in its interior. Zero would contradict the geometry.',
    },
    {
      kind: 'choice',
      prompt:
        'The vertical segment from y = −2 to y = 5 rotates about y = 1. What cross section does it sweep?',
      options: [
        {
          text: 'A washer with radii 3 and 4.',
          feedback:
            'The endpoints have those distances, but the segment crosses the axis and fills the center.',
        },
        {
          text: 'A disk of radius 7.',
          feedback: 'Seven is the length of the full segment. Radius is measured from the axis.',
        },
        {
          text: 'A disk of radius 4.',
          feedback:
            'Every radius from zero to four is reached. The shorter side sweeps part of the same disk.',
        },
      ],
      correct: 2,
      hint: 'Which distance from the rotation axis is the smallest among all points of the segment?',
      solution: [
        {
          text: 'The segment contains y = 1, so the inner radius is zero. Its farthest point is y = 5, four units away. The section has area 16π.',
        },
      ],
      check:
        'Moving the whole segment above the axis would leave a central hole and make a washer appropriate.',
    },
    {
      kind: 'number',
      prompt:
        'A rectangle spans −2 ≤ x ≤ 2 and 0 ≤ y ≤ 3 in centimeters. Rotate the filled region about the y-axis once. Compute its volume to two decimal places in cm³.',
      label: 'Swept volume',
      unit: 'cm³',
      value: 12 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 24 * Math.PI,
          feedback:
            'Both halves of the rectangle sweep the same volume. A given radius should appear only once.',
        },
        {
          value: 0,
          feedback:
            'Using signed x on the whole interval cancels the halves. Radius is a nonnegative distance.',
        },
      ],
      hint: 'Describe the solid directly, then check it using shells from one side only.',
      solution: [
        {
          text: 'The solid is a cylinder of radius 2 cm and height 3 cm. The shells on the right already cover it.',
          math: String.raw`V=2\pi\int_0^2 3x\,dx=12\pi\,\mathrm{cm}^3\approx37.70\,\mathrm{cm}^3`,
        },
      ],
      check: 'The cylinder fits inside the 4 by 4 by 3 cm box, whose volume is 48 cm³.',
    },
    {
      kind: 'number',
      prompt:
        'In a plane through the axis, a straight profile runs from radius 1 cm to radius 4 cm on the same side of the axis over an axial distance of 4 cm. Rotate it one full turn about the axis. Find only the swept lateral area. Report two decimal places in cm².',
      label: 'Lateral area',
      unit: 'cm²',
      value: 25 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 20 * Math.PI,
          feedback: 'Using 4 cm measures just the axial projection. Each surface strip follows the slope.',
        },
        {
          value: 42 * Math.PI,
          feedback: 'That includes both circular ends. The specified surface is open at each end.',
        },
      ],
      hint: 'The radius change and axial distance form the two perpendicular sides of a triangle. Use the third side for the strip length.',
      solution: [
        {
          text: 'The slant length is 5 cm. A straight profile has mean radius (1 + 4)/2 cm along that length.',
          math: String.raw`S=2\pi\frac{1+4}{2}\cdot5\,\mathrm{cm}^2=25\pi\,\mathrm{cm}^2\approx78.54\,\mathrm{cm}^2`,
        },
      ],
      check: 'A cylinder with the same slant length and the larger radius would have lateral area 40π cm².',
    },
    {
      kind: 'choice',
      prompt:
        'The region between y = x² and y = 4 for −2 ≤ x ≤ 2 rotates about the horizontal line y = 5. Which expression gives the washer area for a vertical slice?',
      options: [
        {
          text: 'π[(5 − x²)² − 1]',
          feedback: 'The parabola is farther from the axis. The top line leaves a hole of radius one.',
        },
        {
          text: 'π(4 − x²)²',
          feedback: 'That squares the strip height, discarding the offset from the axis.',
        },
        {
          text: 'π[16 − x⁴]',
          feedback: 'Those distances use the x-axis. The stated axis is five units higher.',
        },
      ],
      correct: 0,
      hint: 'At x = 0, which endpoint lies five units from the axis and which lies one unit away?',
      solution: [
        {
          text: 'Outer radius is the distance from 5 down to x². Inner radius is the distance from 5 to 4. Subtract the inner disk area from the outer disk area.',
          math: String.raw`A(x)=\pi\big((5-x^2)^2-1^2\big)`,
        },
      ],
      check: 'The area is 24π at the center and zero at either end, where the two generating curves meet.',
    },
  ],
  assignment: {
    title: 'Order stock and coating for a tapered sleeve',
    brief:
      'A sleeve is 80 mm long along its axis. Its outer radius rises linearly from 15 mm to 30 mm. A straight concentric bore of radius 10 mm passes through. Uniform stock density is 2.70 g/cm³. A finish covers the outside taper and both annular end faces. Mask the entire bore. Ignore fillets and coating thickness.',
    deliverables: [
      'Calculate the finished stock volume and mass. Show the washer radii as functions of axial position.',
      'Calculate the percentage by which using the mean outer radius in a cylindrical volume estimate would bias the mass. Use exact-model mass as the denominator.',
      'Find the required coating area. Decide whether 145 cm² of ideal coverage suffices and state the remaining allowance.',
    ],
    review: [
      {
        text: 'Use x in millimeters. The outer radius is 15 + 15x/80 and the inner radius stays at 10. Use u = x/80 with x measured in mm. The outer squared radius becomes 225(1 + 2u + u²) mm². Its axial mean is 225(1 + 1 + 1/3) = 525 mm². Subtract the bore contribution, 100 mm², before multiplying by π and the length.',
        math: String.raw`V=80\pi(525-100)\,\mathrm{mm}^3=34000\pi\,\mathrm{mm}^3`,
      },
      {
        text: 'Divide by 1000 to convert to cm³. Mass is about 288.40 g. Squaring the mean radius of 22.5 mm gives 506.25 mm². The missing 18.75 mm² is the mean squared deviation of the radius from 22.5 mm. Expand the square about that mean and the linear term integrates to zero. The resulting mass shortfall is 18.75/425, about 4.41%.',
      },
      {
        text: 'The slant length is about 81.394 mm. Multiply by the circumference at the mean radius for lateral area. This use of the mean is exact because radius enters the area linearly along a straight generator.',
        math: String.raw`S_{\rm side}=45\pi\sqrt{80^2+15^2}\,\mathrm{mm}^2`,
      },
      {
        text: 'The ends contribute π(15² + 30² − 2 × 10²) = 925π mm². The total is about 144.13 cm². The budget leaves 0.87 cm² before any waste or dimensional variation.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §2.1 · Areas between Curves',
      url: 'https://openstax.org/books/calculus-volume-2/pages/2-1-areas-between-curves',
      lookFor: 'Find every intersection and mark where the upper boundary changes.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §2.2 · Determining Volumes by Slicing',
      url: 'https://openstax.org/books/calculus-volume-2/pages/2-2-determining-volumes-by-slicing',
      lookFor: 'Compare cross sections of the same base with different prescribed shapes.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §2.3 · Cylindrical Shells',
      url: 'https://openstax.org/books/calculus-volume-2/pages/2-3-volumes-of-revolution-cylindrical-shells',
      lookFor: 'Identify the radius and height separately, especially for an offset axis.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §2.4 · Arc Length and Surface Area',
      url: 'https://openstax.org/books/calculus-volume-2/pages/2-4-arc-length-of-a-curve-and-surface-area',
      lookFor:
        'Follow the chord length into the formula for a surface of revolution. Check which end faces need separate treatment.',
    },
  ],
} satisfies Week
