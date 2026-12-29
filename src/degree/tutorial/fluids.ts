import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'Assume the lower plate is fixed and the film shears without a driving pressure gradient. At the same speed and temperature, what should happen to the fluid drag if the gap doubles?',
      options: [
        {text: 'It doubles because twice as much liquid is being sheared.', feedback: 'The plate force depends on the stress at its surface. The added film thickness spreads the same velocity change over more distance.'},
        {text: 'It stays constant because the plate area and speed stay fixed.', feedback: 'At a fixed speed, changing the distance to the stationary boundary changes the velocity gradient.'},
        {text: 'It halves because the velocity gradient halves.', feedback: 'With no slip, the same velocity difference spans twice the gap. The Newtonian stress follows that gradient at fixed viscosity.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'In another run, the lower plate moves forward at 0.10 m/s while the upper one still travels at 0.50 m/s. How should the mechanical power dissipated in the film be calculated in steady pure shear?',
      options: [
        {text: 'Multiply the new drag magnitude by 0.50 m/s.', feedback: 'That gives the power supplied by the upper drive alone. The fluid can now transfer power to the moving lower plate.'},
        {text: 'Multiply the new drag magnitude by 0.40 m/s.', feedback: 'The opposite shear forces have equal magnitudes. Subtracting the power delivered to the lower plate leaves the drag times the relative speed.'},
        {text: 'Multiply the new drag magnitude by 0.60 m/s.', feedback: 'Adding the two speeds would describe plates moving in opposite directions. Both move forward here.'},
      ],
      correct: 1,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'Imagine rerouting the static liquid line over a high point and back down. Assume it stays full at the same density and both ends retain their elevations. What happens to the pressure correction?',
      options: [
        {text: 'It increases with the total vertical distance traveled.', feedback: 'Pressure changes on rising and falling sections have opposite signs. Counting unsigned travel would add changes that cancel.'},
        {text: 'It stays fixed because only the end elevations enter.', feedback: 'Integrating the constant-density pressure gradient along the line gives the signed net elevation change.'},
        {text: 'It falls because the high point reduces the pressure permanently.', feedback: 'The pressure there may be lower. A descent in a continuous static column recovers pressure with depth.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keeping the tap pressure and common atmospheric reference fixed, move the transmitter from 2 m below the tap to 2 m above it. What happens to its reading?',
      options: [
        {text: 'It falls by about 33.4 kPa.', feedback: 'The instrument has risen a total of 4 m, twice the original offset. Each meter of upward travel lowers static pressure.'},
        {text: 'It falls by about 16.7 kPa.', feedback: 'That is the drop needed to reach the tap elevation. The new position is another 2 m higher.'},
        {text: 'It rises by about 33.4 kPa.', feedback: 'An instrument higher in a static column has less fluid head above it. Check the sign of the elevation change.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 1, after: 1,
    start: {
      prompt: 'Which feature of the pressure field determines whether the gate’s geometric center is a good location for the net liquid force?',
      options: [
        {text: 'The bottom strips carry more force per unit area than the top strips.', feedback: 'The shared atmospheric pressure cancels. Weighting each strip by its depth puts the net force below the area centroid.'},
        {text: 'The dry-side pressure is the same at every height.', feedback: 'Uniform atmospheric pressure also acts through the free surface. The remaining liquid contribution varies with depth.'},
        {text: 'The gate has the same width at every height.', feedback: 'Equal areas of strips still experience different pressures. The resultant follows the pressure-weighted distribution.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'The latch is moved from the bottom to 0.75 m below the hinge, still pulling normal to the gate. How does its required force compare with the original one?',
      options: [
        {text: 'It halves, since the latch is closer to the hinge.', feedback: 'A shorter lever arm supplies less moment for each newton of force. The liquid moment is unchanged.'},
        {text: 'It stays fixed because the total liquid force stays fixed.', feedback: 'The hinge can carry part of the horizontal load. The latch has to supply a moment about the hinge.'},
        {text: 'It doubles, since the moment arm halves.', feedback: 'The unchanged liquid moment must be opposed through half the original distance. The latch force must rise in inverse proportion.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'A marker starts on the positive x-axis. How can you check whether its distance from the origin will change as it moves through this field?',
      options: [
        {text: 'Use the x component alone because y is initially zero.', feedback: 'Once the marker starts moving, its y coordinate changes. A radial test must apply beyond that initial point.'},
        {text: 'Check that each velocity component is linear in its coordinate.', feedback: 'Linear fields can stretch distances as well as rotate vectors. Linearity alone leaves the radial velocity undetermined.'},
        {text: 'Evaluate x times u plus y times v throughout the field.', feedback: 'This is half the time derivative of the squared distance. The two contributions cancel at every position.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'At (0.50 m, 0) the instantaneous velocity points upward. Which way is the acceleration of that moving marker?',
      options: [
        {text: 'Upward because the marker is already traveling upward.', feedback: 'The speed on each circle stays fixed. The changing direction supplies a normal acceleration.'},
        {text: 'Toward negative x, since the marker is turning left.', feedback: 'As y begins to increase, the x velocity becomes negative. At that instant the y velocity has zero derivative along the path.'},
        {text: 'Zero because the field has no explicit time dependence.', feedback: 'A stationary instrument sees constant velocity. The moving parcel encounters different velocity vectors around the circle.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'Assume axial, axisymmetric flow. Why would averaging speeds at equally spaced radii generally bias this flow estimate upward?',
      options: [
        {text: 'The center of the disk represents most of the pipe area.', feedback: 'A narrow band near the center has little circumference. Outer bands of equal width have greater area.'},
        {text: 'The slower outer annuli occupy more area per radial increment.', feedback: 'Each ring contributes its speed times an area proportional to its radius. An unweighted radial average overrepresents the fast inner region.'},
        {text: 'The zero wall speed makes the integral undefined at the boundary.', feedback: 'The profile goes smoothly to zero. Its integral is finite, including the wall limit.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For the stated parabolic profile, how much of the flow passes inside the circle of half the pipe radius?',
      options: [
        {text: 'More than one quarter but less than half.', feedback: 'This circle covers one quarter of the area and contains the fastest fluid. Its average speed exceeds the pipe mean but stays below twice that mean.'},
        {text: 'Exactly one quarter.', feedback: 'That would follow for a uniform profile. The central region has a higher average speed than the rest of this pipe.'},
        {text: 'Exactly one half.', feedback: 'This would require the whole inner disk to move at the centerline speed. The profile already falls within that disk.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'Draw the fluid inside the bend as the system. Which directions should the two port pressure forces have?',
      options: [
        {text: 'Along +x at entry and −y at exit.', feedback: 'Positive gauge pressure pushes into the selected fluid at each cut. The inlet and outlet outward normals point along −x and +y respectively.'},
        {text: 'Along +x at entry and +y at exit.', feedback: 'This follows the velocities at both cuts. The downstream pressure pushes back against the exiting fluid.'},
        {text: 'Along −x at entry and +y at exit.', feedback: 'Those are the outward normals of the fluid region. A compressive pressure acts inward at both cuts.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A report labels (−40, 40) N as the force of the fluid on the elbow. What operation is needed to recover that force from this vector?',
      options: [
        {text: 'Reverse this vector only.', feedback: 'This reverses the total force on the fluid, including the contributions at the cut planes. The pipe wall has its own contribution.'},
        {text: 'Subtract the pressure vector only.', feedback: 'That isolates the force the wall applies to the fluid. The report asks for the force on the opposite body.'},
        {text: 'Subtract the port pressure vector, then reverse the remainder.', feedback: 'The momentum rate is the sum of pressure and wall forces on the fluid. Reverse only the wall force to switch bodies.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'Assume steady flow through this passive diffuser with no moving walls or shaft. Can static pressure increase while mechanical energy decreases?',
      options: [
        {text: 'No, any pressure gain requires a pump.', feedback: 'Slowing the fluid releases kinetic energy, some of which can appear as higher static pressure.'},
        {text: 'No, the horizontal centerline fixes the mechanical energy.', feedback: 'Constant elevation removes one changing term. Irreversible dissipation can still reduce total head.'},
        {text: 'Yes, if the pressure gain uses less than the released kinetic energy per volume.', feedback: 'The velocity drop supplies a finite pressure recovery budget. Any shortfall in recovery can correspond to dissipation.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Another run reports the same endpoint speeds but a pressure rise of 18 kPa. Which conclusion follows under the same assumptions?',
      options: [
        {text: 'The diffuser has a positive head loss larger than before.', feedback: 'A greater recovery at the same speeds leaves less energy available for loss. This reading would use more than the entire budget.'},
        {text: 'The reading calls for a model or measurement check.', feedback: 'Recovering 18 kPa from an available 16 kPa would require a net mechanical energy addition or a change in the assumptions.'},
        {text: 'The extra 2 kPa must be an atmospheric correction.', feedback: 'Both endpoints use a common pressure reference. Adding the same offset at each point cannot change their difference.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Assume a horizontal, smooth, no-slip tube with the given drop entirely along the developed length. If radius doubles at fixed pressure gradient and viscosity, which changes account for the laminar flow increase?',
      options: [
        {text: 'Only cross-sectional area changes.', feedback: 'The pressure-driven velocity profile depends on radius as well. Fluid farther from the wall can reach greater speed.'},
        {text: 'The cross-sectional area and mean speed both increase fourfold.', feedback: 'The developed profile has a speed scale set by pressure gradient times radius squared divided by viscosity. The area adds another radius-squared factor.'},
        {text: 'The area increases fourfold but mean speed falls to a quarter.', feedback: 'That would maintain a prescribed volume flow. Here the imposed quantity is pressure drop over the same length.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keep the same fluid and driving conditions. Under the laminar model, how does the doubled radius change the Reynolds number used to check the model?',
      options: [
        {text: 'It increases eightfold.', feedback: 'The mean speed is four times as large and the diameter doubles. Both factors enter the Reynolds number.'},
        {text: 'It increases sixteenfold.', feedback: 'This is the change in volume flow. The Reynolds number uses speed after division by cross-sectional area.'},
        {text: 'It doubles.', feedback: 'The diameter factor doubles, but the new pressure-driven speed also changes. Holding speed fixed would require a different pressure gradient.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'Under the same gravity, how should a geometrically similar smaller open-channel model adjust its speed to preserve the balance of inertia and gravity?',
      options: [
        {text: 'Reduce speed in proportion to the square root of length.', feedback: 'The inertial acceleration scale is speed squared divided by length. Holding its ratio to gravity fixed gives the square-root dependence.'},
        {text: 'Increase speed in inverse proportion to length.', feedback: 'That preserves the product of speed and length used to match viscous effects in the same liquid. Gravity would have a different relative influence.'},
        {text: 'Reduce speed in direct proportion to length.', feedback: 'That preserves a travel time across similar paths. The acceleration scale would decrease with length.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At the model speed just found, what kinematic viscosity would also preserve Reynolds number if the prototype viscosity is ν?',
      options: [
        {text: 'ν/3.', feedback: 'This offsets the reduced speed only. The characteristic length is also one ninth as large.'},
        {text: '27ν.', feedback: 'Increasing viscosity would reduce the model Reynolds number even further. To restore it, the denominator must shrink.'},
        {text: 'ν/27.', feedback: 'The model’s speed times length is one twenty-seventh of the prototype value. The viscosity would have to fall by the same factor.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'Why does the 0.40 m dimension enter the Reynolds number while both dimensions matter in the drag area?',
      options: [
        {text: 'It is the shorter side of the plate.', feedback: 'The shorter side need not be the flow direction. Rotating the plate in its own plane changes how far the boundary layer develops.'},
        {text: 'It measures development distance from the leading edge.', feedback: 'Local shear varies with distance traveled along the plate. The span determines how much surface at each distance contributes to drag.'},
        {text: 'It measures the width perpendicular to the flow.', feedback: 'The span is 0.50 m in the stated orientation. The Reynolds number tracks the boundary layer’s streamwise growth.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'The plate is turned so the 0.50 m side now lies along the flow. Keep the same laminar assumptions. Which drag ratio, new divided by old, follows?',
      options: [
        {text: 'About 0.894.', feedback: 'Area and dynamic pressure are unchanged. The mean friction coefficient scales with the inverse square root of length, giving √(0.40/0.50).'},
        {text: 'Exactly 1.', feedback: 'Equal wetted areas alone would suffice for spatially uniform shear. The new streamwise extent changes the mean shear.'},
        {text: 'About 1.118.', feedback: 'The Reynolds number rises with development length. Under this laminar model the average coefficient decreases as the Reynolds number rises.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 3, after: 1,
    start: {
      prompt: 'A second handbook defines loss coefficients using the upstream velocity. Which change would preserve the same physical loss for this fitting?',
      options: [
        {text: 'Keep the numerical coefficient fixed.', feedback: 'The coefficient is dimensionless, but its numerical value depends on the reference speed. The two velocity heads differ.'},
        {text: 'Divide the given coefficient by sixteen.', feedback: 'That reduces the coefficient and the reference velocity head together. Their product would become much smaller.'},
        {text: 'Multiply the given coefficient by sixteen.', feedback: 'Downstream speed is four times upstream speed. Switching to the smaller dynamic pressure requires a sixteenfold increase in its multiplier.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For a horizontal contraction with uniform sections and no shaft work, should a static pressure tap pair read a larger drop than this loss equivalent?',
      options: [
        {text: 'Yes, the fluid also gains kinetic energy.', feedback: 'Part of the static pressure decrease accelerates the flow. The remaining part accounts for dissipation.'},
        {text: 'No, the tap difference equals the local loss exactly.', feedback: 'Static taps alone measure the full static change. Equal speeds would be needed to cancel the kinetic contribution at equal elevation.'},
        {text: 'No, the downstream kinetic energy reduces the static drop.', feedback: 'The energy to reach the higher speed has to come from somewhere. A passive contraction draws it from the available pressure head.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Before solving for a flow, what feature of these two curves rules out a second crossing within the stated range?',
      options: [
        {text: 'Both heads are quadratic in flow.', feedback: 'Quadratics can intersect twice. Their change over the permitted domain matters.'},
        {text: 'As positive flow rises, pump head falls and system demand rises.', feedback: 'Their difference decreases strictly through the allowed range. Once the pump head falls below demand it cannot catch up again there.'},
        {text: 'The zero-flow pump head exceeds the static lift.', feedback: 'This makes the initial difference positive. The way that difference evolves controls how many zeros it can have.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the static term in the system curve rises from 6 m to 8 m. Keep the pump and the flow-dependent coefficients unchanged. How will the crossing shift?',
      options: [
        {text: 'To higher flow and lower head.', feedback: 'At the old flow the pump is now short of head. Increasing flow would reduce pump head and increase demand further.'},
        {text: 'To lower flow and lower head.', feedback: 'The flow must fall, but moving left along this pump curve increases the head it can deliver.'},
        {text: 'To lower flow and higher head.', feedback: 'The added static lift makes the old operating point unsustainable. Reducing flow narrows the gap by increasing pump head and reducing friction demand.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'Assume steady isentropic discharge from a large reservoir through a purely converging nozzle. What prevents an arbitrarily low back pressure from producing an arbitrarily high exit Mach number?',
      options: [
        {text: 'The smallest section is at the exit, where the accelerating subsonic branch can first reach sonic speed.', feedback: 'Continued isentropic acceleration to supersonic speed would require increasing area after the sonic section. A converging passage ends there.'},
        {text: 'The exit static pressure must always equal the surroundings.', feedback: 'A subsonic exit can adapt to back pressure. Once the flow chokes, further pressure adjustment can occur outside.'},
        {text: 'The stagnation pressure must fall until it matches the surroundings.', feedback: 'The reservoir stagnation pressure is prescribed. An ideal nozzle trades static enthalpy for speed while preserving stagnation pressure.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At fixed reservoir state and exit area, compare back pressures of 120 and 100 kPa absolute. What happens to the ideal mass flow when the pressure falls further?',
      options: [
        {text: 'It rises in proportion to the extra pressure drop.', feedback: 'Both back pressures are below the sonic threshold. The throat density and sound speed have already reached the values set by the reservoir.'},
        {text: 'It stays the same because both cases are choked.', feedback: 'The fixed area carries the same sonic mass flux. The additional expansion occurs beyond the exit.'},
        {text: 'It falls because the gas becomes less dense at the exit.', feedback: 'The ideal exit pressure remains at its sonic value in both cases. The lower ambient pressure alone cannot reduce the throat density.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'For identical open paths between the same two junctions, what should you add to the common-line drop when tracing one complete loop?',
      options: [
        {text: 'The sum of both branch drops.', feedback: 'A parcel passes through one of the parallel paths. Adding both drops would describe a series connection.'},
        {text: 'One branch drop computed at the full common-line flow.', feedback: 'The head difference is common to the parallel paths. The flow divides at the junction, so using the combined flow in one branch overestimates its loss.'},
        {text: 'One branch drop computed at that branch’s share of the flow.', feedback: 'Either path spans the same pair of pressures. The common line carries their combined flow, while each branch carries only its share.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose one path closes and the same pump now drives the other path alone. Assuming the curves still apply, what happens to total flow and the surviving branch flow?',
      options: [
        {text: 'Both decrease.', feedback: 'Total flow does decrease. The surviving path now receives all of it, so compare the new total with half of the original total.'},
        {text: 'Total flow decreases, but flow through the surviving path increases.', feedback: 'With one branch the balance becomes 16 = 10q². This gives about 1.26 L/s through one path, compared with 1 L/s in each original path.'},
        {text: 'Total flow stays fixed and the surviving branch flow doubles.', feedback: 'The pump curve sets a head that varies with flow. The increased hydraulic resistance shifts the crossing.'},
      ],
      correct: 1,
    },
  },
] satisfies Tutorial[]
