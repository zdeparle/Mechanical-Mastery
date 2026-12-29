import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '06-01-debug':({b})=>{
    const V=b?-32:36,M=b?40:12,turn=M+V/2,kind=b?'minimum':'maximum'
    return one(
      'At x = 0 the bending moment is '+M+' N·m. Shear varies linearly across the sampled segment. Which note correctly describes the bending moment at x = 1 m?',
      'A local '+kind+' of '+turn+' N·m.',[
        ['A local '+(b?'maximum':'minimum')+' of '+turn+' N·m.','Check what the signs of the shear before and after this station mean for the direction of change of moment.','sign'],
        ['A '+kind+' of zero because shear vanishes.','Zero shear identifies the slope at the station. Include the known starting moment and the area up to the station.','slope'],
        ['A discontinuous jump between the two halves.','A shear reversal alone does not jump the moment. A concentrated applied couple would be required.','cut']],
      'Read the sign of the shear to either side of the middle station.',
      'The area between x = 0 and x = 1 m is a signed triangle. Add it to the given moment.',
      'The moment '+(b?'falls then rises':'rises then falls')+', giving a local '+kind+'. The first triangle adds '+V/2+' N·m to '+M+' N·m. The value there is '+turn+' N·m.',
      {figure:table(['x (m)','Shear (N)'],[[0,V],[1,0],[2,-V]],'Shear readings within a beam.'),assumptions:'Use dM/dx = V. The plotted segment has no concentrated couples. All loads are static.'})
  },
  '06-01-mixed':({b})=>{
    const L=b?8:6,P=b?72:84,a=b?2.5:1.5
    return calc(
      'A beam spans '+L+' m and carries two '+P+' N downward point loads, one '+a+' m in from each end. A draft shows zero moment between them because the shear is zero there. What is the actual bending moment at midspan?',
      'N·m',P*a,[
        [0,'Zero shear makes moment constant on that interval. The value was already built up between the support and the first load.','slope'],
        [P*L/2,'The near support contributes this much, but the first downward load is also to the left of midspan. Include its opposing moment.','load-center']],
      'Use symmetry to find the two reactions. Then cut at the first load.',
      'The left reaction acts through the distance from the support to that load. Continue the resulting moment across the zero-shear region.',
      'Each support supplies '+P+' N. Moment rises from zero to '+P+' × '+a+' = '+fmt(P*a)+' N·m at the first point load. It stays at that value up to the second load.',
      {label:'Midspan moment',assumptions:'End pin at the left, end roller on a horizontal surface at the right. Static planar loading. Ignore self-weight. A sagging moment is positive.'})
  },
  '06-02-concept':({b})=>{
    const a=b?6:3,c=b?3:9,r=c/a
    return one(
      'A flange of unchanged area A moves from '+a+' to '+c+' mm above a fixed axis. What multiple of its former parallel-axis term Ad² does it now contribute?',
      fmt(r*r)+' times the old term',[
        [fmt(r**3)+' times the old term','Cubing a length can arise when the depth of the rectangle itself changes. Here only the position changes.','geometry'],
        [fmt(r)+' times the old term','That factor compares the two distances. The parallel-axis term contains two powers of the distance.','distance-power'],
        ['Exactly the old term','The centroidal second moment stays fixed. The offset contribution refers to the separate fixed axis.','axis']],
      'Write the old and new contributions as A times the square of one distance.',
      'The flange area cancels in their ratio.',
      'The distance ratio is '+c+'/'+a+' = '+fmt(r)+'. The offset contribution changes by the square of this ratio, giving '+fmt(r*r)+' times its old value.',
      {assumptions:'The same flange translates vertically without rotation. The horizontal reference axis remains in place.'})
  },
  '06-02-debug':({b})=>{
    const from=b?36:16,to=b?18:48,h=b?10:12,r=to/from,I=from*h**3/12
    return one(
      'A rectangular plate changes width from '+from+' to '+to+' mm, keeping its vertical depth at '+h+' mm. The original second moment about its horizontal centroidal axis was '+I+' mm⁴. Which updated value belongs in the calculation?',
      fmt(I*r)+' mm⁴',[
        [fmt(I*r*r)+' mm⁴','The distances of the horizontal strips from this axis stay fixed. A width change affects each strip area only once.','scaling'],
        [I+' mm⁴','Adding or removing side strips changes the area at each depth, including the layers far from the axis.','area'],
        [fmt(I*r**3)+' mm⁴','The cubed dimension is the one perpendicular to the reference axis. Here that dimension is unchanged.','axis']],
      'Imagine stacking thin horizontal strips from bottom to top.',
      'Each strip has the same y coordinate as before and its area changes in proportion to the width.',
      'The second moment scales by '+to+'/'+from+'. Applying that factor to '+I+' mm⁴ gives '+fmt(I*r)+' mm⁴, in agreement with bh³/12.',
      {assumptions:'Solid rectangular sections. The width change is symmetric about the vertical centerline. Use a horizontal axis through the centroid.'})
  },
  '06-02-mixed':({b})=>{
    const I=b?7200:8400,local=b?18:12,A=b?6:4,d=b?8:7,each=local+A*d*d,remaining=I-2*each
    return one(
      'A symmetric plate starts with I = '+I+' mm⁴ about its horizontal midline. A matched pair of internal slots is cut, one above and one below that line. Each slot removes area '+A+' mm² at a centroid distance of '+d+' mm and has its own horizontal centroidal I of '+local+' mm⁴. Which result fits the remaining plate?',
      'Centroid still on the midline, I = '+remaining+' mm⁴.',[
        ['Centroid shifts upward, I = '+I+' mm⁴.','The signed first moments of the openings cancel. Squaring the offsets makes their second moments add.','first-second'],
        ['Centroid still on the midline, I = '+I+' mm⁴.','Mirror symmetry preserves the centroid height, but each removed strip contributed positively to the original second moment.','symmetry'],
        ['Centroid still on the midline, I = '+(I+2*each)+' mm⁴.','A slot is absent material. Subtract both offset contributions and both local second moments.','void'],
        ['Centroid still on the midline, I = '+(I-2*A*d*d)+' mm⁴.','The offset term treats each missing region as if its area were concentrated at one point. Include its own centroidal second moment too.','local-inertia']],
      'Check the signs of the two first moments before locating the new centroid.',
      'For each missing region, shift its local second moment to the midline using Ad². Remove that full contribution twice.',
      'The slot first moments cancel. Each opening removes '+local+' + '+A+' × '+d+'² = '+each+' mm⁴ about the midline. The remaining I is '+I+' − 2 × '+each+' = '+remaining+' mm⁴.',
      {assumptions:'The original section and the cutouts are mirror symmetric across the horizontal midline. The two slots do not overlap.'})
  },
  '06-04-concept':({b})=>one(
    'A long pin-ended post is compressed axially. Its centroidal moments are Iₓ = '+(b?'900':'300')+' mm⁴ and Iᵧ = '+(b?'300':'900')+' mm⁴. Which elastic instability is expected first?',
    b?'Sideways buckling by bending about y.':'Sideways buckling by bending about x.',
    [['Sag under a transverse load.','The applied force acts along the post. Sideways motion here is possible through a loss of stability under compression.','orientation'],
     ['Tensile rupture along the post.','The specified axial load shortens the post. It is compressive.','sign'],
     ['No preferred bending axis because both use the same area.','The elastic buckling load depends on bending stiffness EI. The area alone cannot distinguish the two axes.','area'],
     [b?'Buckling by bending about x.':'Buckling by bending about y.','This plane has the larger principal moment. With equal effective lengths it resists buckling up to a larger load.','axis']],
    'Identify the sign of the applied load and compare resistance to bending about the two axes.',
    'With equal end restraint and modulus, the smaller principal second moment sets the smaller Euler load.',
    'Axial compression can cause lateral buckling. The principal moment of 300 mm⁴ gives a third of the critical load for 900 mm⁴. It belongs to the '+(b?'y':'x')+' axis.',
    {assumptions:'A straight, slender, uniform elastic post. The section axes are principal axes. Pin ends give equal effective lengths in both planes. Both critical stresses are below first yield.'}),
  '06-04-debug':({b})=>{
    const A=b?150:120,y=b?240:250,F=b?24:54,Y=A*y/1000
    return one(
      'An ideal compression member has area '+A+' mm² and first yield at '+y+' MPa. A separate calculation gives an elastic Euler force of '+F+' kN. Which screening note correctly compares the two thresholds?',
      b?'Elastic instability is predicted first at '+F+' kN.':'Yield begins at '+Y+' kN, before the elastic Euler result.',[
        [b?'Yield must come first because the yield force is higher.':'Buckling must come first because the Euler force is higher.','Raise the compressive force from zero. The lower threshold is encountered first. Yield can invalidate an extrapolated elastic prediction.','first-limit'],
        ['The lower result is an allowable operating force without any further checks.','These are idealized onset values. An allowable load also requires factors, imperfections and a design method.','model-scope'],
        ['Replace E by the yield stress before comparing the two modes.','Yield stress marks the onset of permanent deformation. Euler’s elastic stiffness uses the stress–strain slope E.','strength-stiffness']],
      'Convert the stress at first yield into a compressive force using the area.',
      'Use 1 MPa = 1 N/mm². Convert the product to kilonewtons before comparing it with the Euler result.',
      'The uniform yield force is '+A+' × '+y+'/1000 = '+Y+' kN. '+(b?'The ideal Euler result of '+F+' kN is lower.':'The elastic result of '+F+' kN lies above first yield. Examine inelastic stability before relying on that prediction.'),
      {assumptions:'Ideal straight member with concentric load, linear elasticity to yield and no local instability. Compare only the two stated models. This is a classroom screening exercise.'})
  },
  '06-04-mixed':({b})=>{
    const dir=b?'right':'left',offset=b?1.8:2.5,force=b?4:3
    return one(
      'A pin-ended strut initially bows '+offset+' mm to the '+dir+' at midspan. Axial compression of '+force+' kN acts along the line joining the end pins, below the ideal Euler load. Which model captures the growth of the bow?',
      'Start with a moment magnitude of '+fmt(force*offset)+' N·m at midspan, then update the arm as bending grows.',[
        ['Start perfectly straight and allow axial shortening alone.','That removes the measured lateral offset and hence the source of the initial bending moment.','imperfection'],
        ['Apply the numerical yield stress as a transverse force.','Yield stress is force per area. It supplies neither a lateral force nor the initial centerline shape.','dimension'],
        ['Apply the Euler force horizontally at midspan instead of compressing the ends.','The ideal critical force is an axial threshold. No transverse load acts in this test.','direction'],
        ['Keep a constant '+fmt(force*offset)+' N·m midspan moment regardless of lateral motion.','That value uses only the initial bow. Further motion changes the offset between the load line and the material at midspan.','model-scope']],
      'Draw the line through the two pins. Where is the actual midspan relative to that line?',
      'Estimate the first midspan moment from force times initial offset. Then consider how a change in offset affects it.',
      'The initial estimate is '+force+' kN × '+offset+' mm = '+fmt(force*offset)+' N·m. Further movement to the '+dir+' increases the arm of the same axial force. Recompute the moment on the displaced shape.',
      {assumptions:'The measured bow follows a small half-sine. The strut remains elastic. The end loads stay on the pin line. The initial estimate uses the original shape under the stated load.'})
  },
} satisfies Checks
