import figures from '../figures/linear/08'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Orthogonality and projections',

  question:
    'A motion probe reports three components while a carriage can move along only one straight guide. Which part of the reading is physically consistent, and how large a discrepancy remains?',
  goals: [
    'Resolve a vector into parallel and perpendicular components, keeping the sign of travel.',
    'Use a matrix with orthonormal columns to project onto a subspace.',
    'Prove a candidate is the unique closest vector and identify when the distance model needs different weights.',
  ],
  needs: [
    'Compute a dot product, a vector norm and a transpose.',
    'Describe the column space and the nullspace of a matrix.',
    'Distinguish a position vector from a displacement.',
  ],
  sections: [
    {
      title: 'Distinguish the scale from the arrow',
      steps: [
        {
          text: 'Represent probe readings in one common unit along mutually perpendicular axes. In ordinary Euclidean distance, two real vectors are orthogonal when their dot product is zero. For nonzero vectors the angle follows from the normalized dot product.',
          math: String.raw`x^Ty=\sum_i x_i y_i=\|x\|\|y\|\cos\theta`,
        },
        {
          text: 'For a direction a, choose the closest point p = ca on its line through zero. The error b − p must be perpendicular to a. Solve that one equation for c.',
          math: String.raw`a^T(b-ca)=0,\qquad c=\frac{a^Tb}{a^Ta}\quad(a\ne0)`,
        },
        {
          text: 'Rescaling a alters the coefficient c while leaving p unchanged. If a is a unit direction, c is the signed coordinate of the projected displacement along that direction. A single displacement cannot tell how far a carriage has traveled if it reversed along the way. A negative coefficient places the projection behind the chosen origin.',
        },
        {
          text: 'A plane nᵀx = d with nonzero normal n can be offset from the origin. From a reading b, move along the normal to p = b − tn. Enforcing the plane equation gives the signed correction coefficient. Multiplying its magnitude by the normal length gives the distance.',
          math: String.raw`t=\frac{n^Tb-d}{n^Tn},\qquad p=b-tn,\qquad \|b-p\|=\frac{|n^Tb-d|}{\|n\|}`,
        },
        {
          text: 'For the plane x − 2y + 2z = 3 in millimeters and a reading (3, 2, 5) mm, the signed equation error is 6 mm. The normal has length 3. The closest point is (7/3, 10/3, 11/3) mm and the distance is 2 mm. Substituting the point gives 3 mm as required.',
        },
        {
          text: 'For a line through an offset point s, first subtract s from the observed position. Project that displacement and add s back. A travel stop can put the closest feasible point at an endpoint instead. If several equations define the allowed set, first solve them together. With a single free parameter they give a line. Use one particular solution as the offset and the homogeneous direction as the line direction. Correcting one equation at a time can spoil the preceding correction.',
        },
      ],
    },
    {
      title: 'Fit several independent directions at once',
      steps: [
        {
          text: 'Collect mutually perpendicular unit columns in Q. Their dot products form the identity. The matrix can be tall, so its columns may describe a plane in a larger space.',
          math: String.raw`Q^TQ=I,\qquad p=Q(Q^Tb),\qquad r=b-p`,
        },
        {
          text: 'Each coordinate comes from a dot product with one column. Multiplication by Q reconstructs the fitted vector. Since Qᵀr = 0, the residual belongs to the orthogonal complement of the column space.',
        },
        {
          text: 'Projection P = QQᵀ is symmetric. Its square equals itself, a property called idempotence. A second fit leaves every fitted vector fixed. For a square orthogonal Q the entire space is represented and P equals the identity.',
        },
        {
          text: 'Two perpendicular columns of unequal length can each be normalized. For skew columns, independently projecting the original observation onto both directions and summing can count shared components twice. A basis change will address this next week.',
        },
      ],
    },
    {
      title: 'A certificate of optimality',
      steps: [
        {
          text: 'Let p belong to a subspace S and r = b − p be perpendicular to every vector in S. For another candidate z in S the difference p − z also belongs to S. The cross term in the squared error vanishes.',
          math: String.raw`\|b-z\|^2=\|r\|^2+\|p-z\|^2\ge\|r\|^2`,
        },
        {
          text: 'Equality requires z = p. This proves both existence, once you construct p, and uniqueness of the closest vector. Redundant coordinates may still provide several ways to write that same vector.',
        },
        {
          text: 'The distance means something only after the scales have been chosen. Combining a displacement and a temperature in one squared norm silently makes the answer depend on the units. Use justified scaling before projection and state how error is measured.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Check a carriage reading',
      prompt:
        'The allowed direction is a = (2, 1, 2). A probe reports the displacement (5, −1, 2) mm. Find the compatible displacement, signed distance and size of the residual.',
      steps: [
        {
          text: 'The direction has length three. Its dot product with the measurement is 13 mm. Using the nonunit coefficient gives the compatible displacement.',
          math: String.raw`p=\tfrac{13}{9}(2,1,2)\ \mathrm{mm}`,
        },
        {
          text: 'The signed travel along a unit vector is 13/3 mm. Subtract the fitted vector from the observation to obtain the residual (19, −22, −8)/9 mm.',
        },
        {
          text: 'By orthogonality the squared residual is the difference between the observed and fitted squared lengths.',
          math: String.raw`\|r\|=\sqrt{30-169/9}=\sqrt{101}/3\ \mathrm{mm}`,
        },
      ],
      check:
        'The dot product of (19, −22, −8) with (2, 1, 2) is zero. A direction reversal changes signed travel while preserving the fitted vector.',
    },
    {
      title: 'Fit a plane with two coordinates',
      prompt:
        'Use the orthonormal columns (1, 1, 0)/√2 and (0, 0, 1) to fit the dimensionless vector (4, 0, 3).',
      steps: [
        {
          text: 'The two coordinates are 4/√2 and 3. Multiply each coordinate by its own basis vector and add.',
          math: String.raw`p=(2,2,0)+(0,0,3)=(2,2,3)`,
        },
        {
          text: 'The residual (2, −2, 0) is perpendicular to both columns. All vectors in the plane have equal first and second entries, so their differences from p are perpendicular to this residual.',
        },
      ],
      check: 'The original squared length 25 splits into 17 along the plane and 8 normal to the plane.',
    },
    {
      title: 'Honor a travel limit',
      prompt:
        'A slider starts at (2, 5) mm and travels on the positive x axis of its local frame, parallel to global x. Its travel range is 0 to 4 mm. A target lies at (8, 4) mm. Which setting minimizes the distance?',
      steps: [
        {
          text: 'The displacement from the start is (6, −1) mm. Its free projection requests 6 mm of travel, beyond the upper stop.',
        },
        {
          text: 'At travel d in millimeters, squared distance in square millimeters is (6 − d)² + 1. It decreases over the whole interval. Set d = 4 mm and reach (6, 5) mm with a remaining distance of √5 mm.',
        },
      ],
      check:
        'The final error has an along-track component of 2 mm. The endpoint constraint explains why the usual perpendicularity test fails.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed travel',
      unit: 'mm',
      value: -1.6,
      abs: 0.0005,
      slips: [
        {
          value: -0.32,
          feedback:
            'That coefficient multiplies the full direction vector. Multiply it by the direction length for signed travel.',
        },
        { value: 1.6, feedback: 'A negative dot product locates the projection in the reverse direction.' },
      ],
      prompt:
        'A probe reads (4, −5) mm. Positive rail travel follows (3, 4) with unlimited motion both ways. Find the signed travel of the closest point to the reading, measured from zero.',
      hint: 'Form a unit direction before taking the dot product.',
      solution: [
        {
          text: 'The unit direction is (3, 4)/5. Taking its dot product with (4, −5) gives (12 − 20)/5 = −1.6 mm.',
        },
      ],
      check: 'The projection (−0.96, −1.28) mm has length 1.6 mm and lies on the reverse ray.',
    },
    {
      kind: 'choice',
      prompt:
        'A 4 by 2 real matrix Q has orthonormal columns. What does QQᵀ do to a nonzero vector perpendicular to both columns?',
      hint: 'Compute the two intermediate coordinates.',
      options: [
        { text: 'Preserves it.', feedback: 'Vectors in the column space are preserved.' },
        { text: 'Maps it to zero.', feedback: 'Both coordinates are zero, so reconstruction gives zero.' },
        {
          text: 'Reverses it.',
          feedback: 'Sign reversal would describe reflection through the fitted plane.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'If Qᵀv = 0, multiplying that two-entry zero vector by Q still gives zero. Thus perpendicular components disappear under the projection.',
        },
      ],
      check: 'QQᵀ has rank two in four dimensions and a two-dimensional nullspace.',
    },
    {
      kind: 'number',
      label: 'Distance',
      unit: 'mm',
      value: 3,
      abs: 0.0005,
      slips: [
        { value: 9, feedback: 'Nine is the residual in the plane equation before normalizing by the length of the normal vector. It also happens to be the squared numerical distance here. Divide the residual magnitude by the normal length to get the distance.' },
      ],
      prompt:
        'A probe point (4, 2, 3) mm should lie on the plane x + 2y + 2z = 5 mm. Find its shortest distance to the plane.',
      hint: 'Subtract any point on the plane. Project the result onto a unit normal.',
      solution: [
        {
          text: 'The normal (1, 2, 2) has length 3. The displacement from (5, 0, 0) mm has normal dot product −1 + 4 + 6 = 9 mm.',
        },
        { text: 'Divide by 3 to get the signed distance 3 mm. Its magnitude is the requested distance.' },
      ],
      check: 'Subtracting one copy of (1, 2, 2) mm reaches (3, 0, 1) mm on the plane.',
    },
    {
      kind: 'choice',
      prompt:
        'Two unit directions q and s have dot product 0.4. A proposed fit onto their span is q(qᵀb) + s(sᵀb). What test settles whether it always works?',
      hint: 'An orthogonal projection fixes every vector already in the subspace.',
      options: [
        {
          text: 'Test the zero input b = 0.',
          feedback: 'Every linear map fixes zero, so this input cannot expose the problem.',
        },
        {
          text: 'Recheck the lengths of q and s.',
          feedback: 'Their lengths are already known. The nonzero cross term remains.',
        },
        {
          text: 'Test the in-span input b = q.',
          feedback:
            'This input belongs to the fitted plane and must be unchanged. The extra component disproves the rule.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'A single counterexample disproves a claim for every b. The columns have unit length but their nonzero dot product couples the two coordinates.',
        },
      ],
      check: 'For perpendicular unit columns the added term vanishes in this test.',
    },
    {
      kind: 'number',
      label: 'Fitted force magnitude',
      unit: 'N',
      value: 12,
      abs: 0.0005,
      slips: [
        {
          value: 8,
          feedback:
            'Subtract the squared magnitudes because the fitted vector and the residual are perpendicular.',
        },
      ],
      prompt:
        'A 13 N force is resolved into its projection on a plane through the origin and a 5 N normal residual. What is the magnitude of the in-plane component?',
      hint: 'Apply the perpendicular sum identity to the two components.',
      solution: [
        { text: 'The in-plane squared magnitude is 13² − 5² = 144 N², giving a magnitude of 12 N.' },
      ],
      check: 'Both components have smaller magnitude than the resultant, and 144 + 25 = 169.',
    },
  ],
  assignment: {
    title: 'Decide whether the guide explains a tracking error',
    brief:
      'A straight stage starts at (1, 2, 0) mm and moves 0 to 10 mm along the unit vector (2, 1, 2)/3. Its measured final point is (8, 4, 6) mm. Use ordinary Euclidean distance with equal axis scales. The tracking rule accepts an observation within 1.6 mm of some feasible point.',
    deliverables: [
      'Find the closest position and travel. Check the travel range.',
      'Give a residual vector and prove that the travel is optimal. Apply the tracking rule.',
      'Repeat with the upper stop moved to 7 mm. Explain what the test can and cannot diagnose.',
    ],
    review: [
      {
        text: 'The displacement is (7, 2, 6) mm, so the free travel is 28/3 mm. It lies inside the original range. Add the projected displacement (56, 28, 56)/9 mm to the start to get the nearest position (65, 46, 56)/9 mm.',
      },
      {
        text: 'Subtract that position from the measurement to obtain the residual (7, −10, −2)/9 mm. Its dot product with the guide is (14 − 10 − 4)/27 = 0 mm. Its length is √17/3 ≈ 1.374 mm. The observation passes the distance rule.',
      },
      {
        text: 'At travel d in millimeters, orthogonality gives squared error 17/9 + (28/3 − d)² in mm². This is smallest at 28/3 on the original track. On 0 ≤ d ≤ 7 it decreases throughout, so choose 7 mm. The new position is (17, 13, 14)/3 mm. The squared distance is 22/3 mm², giving about 2.708 mm of error. This exceeds 1.6 mm.',
      },
      {
        text: 'The inconsistency could come from a faulty probe, an incorrect guide model or a stop in a different position. A geometric residual alone cannot identify the fault.',
      },
    ],
  },
  readings: [
    {
      title: 'Georgia Tech Interactive Linear Algebra · Dot Products and Orthogonality',
      url: 'https://textbooks.math.gatech.edu/ila/dot-product.html',
      lookFor: 'Recover a signed scalar component from a dot product and an angle.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Orthogonal Projection',
      url: 'https://textbooks.math.gatech.edu/ila/projections.html',
      lookFor: 'Follow the proof that orthogonality of the residual identifies the closest vector.',
    },
    {
      title: 'Georgia Tech Interactive Linear Algebra · Orthogonal Sets',
      url: 'https://textbooks.math.gatech.edu/ila/orthogonal-sets.html',
      lookFor: 'Check why unit columns and mutually perpendicular columns play separate roles.',
    },
  ],
} satisfies Week
