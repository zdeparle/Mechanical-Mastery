import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '05-01-apply':({b})=>{
    const width=b?10:12,thickness=b?8:6,F=b?-3840:4500
    const stress=F/(width*thickness)
    return calc(
      'A coupon has an original rectangular section '+width+' mm wide and '+thickness+' mm thick. A fixture applies '+Math.abs(F)+' N of axial '+(b?'compression.':'tension.')+' What is its signed engineering stress?',
      'MPa',stress,[
        [F/width,'This divides only by the width and leaves force per length. Include the thickness to obtain a cross-sectional area.','area-scale'],
        [-stress,'The magnitude is consistent with the section. Check whether the load pulls or squeezes the coupon.','sign']],
      'Look at the face normal to the applied force. Find its area in square millimeters.',
      'Use a signed force and 1 N/mm² = 1 MPa.',
      'The original area is '+width*thickness+' mm². Dividing the signed force of '+F+' N by this area gives '+fmt(stress)+' MPa.',
      {label:'Engineering stress',assumptions:'Short, uniform coupon. Centered load only. Ignore buckling. Tension is positive. Use the original area perpendicular to the load.'})
  },
  '05-01-concept':({b})=>one(
    'Two straight tabs each transmit 450 N. Their original cross sections are A = 15 mm² and B = '+(b?'3':'60')+' mm². Compare the average tensile stresses.',
    b?'B carries five times A’s stress.':'A carries four times B’s stress.',
    [[b?'A carries five times B’s stress.':'B carries four times A’s stress.','The larger area spreads one common force over more material. Check the order of the areas in the stress ratio.','inversion'],
     ['Both stresses match.','The axial forces match. Divide each by the area of its own section.','force-stress'],
     ['The specimen lengths must be compared first.','Length contributes to elastic extension but does not enter force divided by area.','length']],
    'Start with one square millimeter of each loaded section.',
    'For equal force, the stress ratio B/A is the section area of A divided by that of B.',
    'A carries 450/15 = 30 MPa. B carries '+(b?'450/3 = 150 MPa. B has five times the stress.':'450/60 = 7.5 MPa. A has four times the stress.')),
  '05-01-debug':({b})=>{
    const F=b?7.35:4.68,limit=b?150:130,A=F*1000/limit
    return calc(
      'Opposed grips each pull with '+F+' kN on one straight tie. A worksheet splits this load between the two ends. If average tensile stress must stay at or below '+limit+' MPa, what original area does the narrow section need at minimum?',
      'mm²',A,[
        [A/2,'Cut the tie once. One grip on the isolated part must be balanced by the full sectional force. The two ends lie on one load path.','boundary'],
        [A/1000,'The stress limit is in newtons per square millimeter. Change the grip reading from kilonewtons to newtons first.','scale']],
      'Isolate only the material to one side of the narrow section.',
      'The section transmits one entire grip force. Divide this force by the allowable average stress.',
      'The tension is '+fmt(F*1000)+' N. At the limiting stress, area = '+fmt(F*1000)+'/'+limit+' = '+fmt(A)+' mm². A smaller area would raise the average stress above the specified limit.',
      {label:'Minimum original area',min:0,assumptions:'Static axial pull through one uninterrupted load path. Ignore local stress concentration for this average-stress exercise. The stated limit is a classroom value.'})
  },
  '05-02-apply':({b})=>{
    const E=b?80:160,s=b?68:104,e=s/(1000*E)
    return calc(
      'A strip stays elastic under '+s+' MPa tension. Its modulus is '+E+' GPa. The bonded gauge displays microstrain. What reading should it show?',
      'με',e*1e6,[
        [e,'That is the dimensionless extension ratio. The display counts millionths of that ratio.','prefix'],
        [e*1e9,'The modulus reading uses gigapascals while the stress is in megapascals. Convert the denominator before taking the ratio.','scale']],
      'Express stress and elastic modulus in the same units before dividing.',
      'A microstrain is 10⁻⁶. Multiply the dimensionless result by one million to obtain the display number.',
      'The strain is '+s+'/'+E*1000+' = '+fmt(e)+'. The gauge therefore reads '+fmt(e*1e6)+' με.',
      {label:'Gauge reading'})
  },
  '05-02-concept':({b})=>one(
    'A specimen extends 0.10 mm at 100 N and '+(b?'0.25':'0.20')+' mm at 200 N. After complete unloading its extension is '+(b?'0.05':'0.00')+' mm. Which statement fits all three readings?',
    b?'The second load increment produces more stretch, and some extension remains.':'The readings fit a constant elastic stiffness with no measured permanent set.',
    [[b?'The specimen returns to its original length.':'A permanent set of 0.10 mm remains.','Read the extension at zero force after unloading. The first loaded reading cannot give the permanent change.','plasticity'],
     [b?'The second 100 N increment gives less extension than the first.':'The stiffness falls during the second 100 N increment.','Compare the two changes in extension for equal increments of force.','stiffness'],
     ['The peak load alone proves plastic deformation.','A force by itself gives neither a material stress nor an unloaded length. The release record supplies direct evidence.','force-stress']],
    'Compare the added extension for each 100 N increment, then read the final unloaded extension.',
    'The first increment gives 0.10 mm. Subtract this amount from the second loaded reading.',
    b?'The second increment adds 0.15 mm, more than the first. A 0.05 mm extension survives unloading, so the tested change is not fully recovered.':'Each additional 100 N produces 0.10 mm, and no extension remains at zero load. These readings support linear elasticity over this range.',
    {assumptions:'A uniform, initially unstressed specimen. Readings are exact for this exercise. Ignore slip, thermal drift, creep and time-dependent recovery.'}),
  '05-02-debug':({b})=>one(
    'A tensile record is piecewise linear through the listed readings. The material first yields where its stress plateau begins. Which engineering stress marks first yield?',
    b?'214 MPa':'332 MPa',
    [[b?'107 MPa':'166 MPa','That reading lies on the initial sloping segment. Stress continues to rise at the same rate for one more interval.','slope'],
     [b?'246 MPa':'380 MPa','That is a later stress after hardening. Look for the first flat interval instead.','yield-ultimate']],
    'Find successive readings with the same stress and increasing strain.',
    'Choose the first endpoint of the horizontal segment.',
    b?'Stress increases from 0 to 107 to 214 MPa, then remains at 214 MPa while strain grows from 0.20% to 0.45%. The plateau starts at 214 MPa.':'The first two increments add 166 MPa each. Stress stays at 332 MPa as strain then grows from 0.20% to 0.45%. The plateau starts at 332 MPa.',
    {figure:table(['Strain (%)','Stress (MPa)'],[[0,0],[0.10,b?107:166],[0.20,b?214:332],[0.45,b?214:332],[0.90,b?246:380]],'Idealized loading record for a new specimen.')}),
  '05-03-concept':({b})=>{
    const E=b?70:110,A=b?30:20,L=b?300:400,k=E*A/L
    return one(
      'An elastic tie has modulus '+E+' GPa, area '+A+' mm² and length '+L+' mm. What axial stiffness can be entered on a test sheet before choosing the load?',
      k+' kN/mm',[
        ['No stiffness until the applied force is specified.','In the linear elastic range, force and extension rise in the same proportion. Their ratio follows from the dimensions and modulus.','model-scope'],
        [fmt(L/(E*A))+' kN/mm','That number is extension per unit force. Stiffness reports the force needed for one unit of extension.','inversion'],
        ['Only the maximum permissible load.','Modulus sets an elastic slope. A load limit also needs a strength or deformation criterion.','strength-stiffness']],
      'Imagine doubling the test force while remaining elastic. What happens to the extension?',
      'Use k = EA/L. One gigapascal is one kilonewton per square millimeter.',
      'The axial rigidity EA is '+E*A+' kN. Spreading the strain over '+L+' mm gives a force–extension slope of '+k+' kN/mm throughout the stated range.',
      {assumptions:'Uniform section and material. Small extensions under centered axial tension. Neglect grip motion.'})
  },
  '05-03-exit':({b})=>{
    const old=b?5:3,next=b?2:5,x=b?.24:.5,delta=x*old/next
    return one(
      'A guided platen moves '+x+' mm under a fixed axial load shared by '+old+' identical ties in parallel. The fixture is rebuilt with '+next+' such ties in parallel and loaded again. Which displacement should the new gauge show?',
      fmt(delta)+' mm',[
        [fmt(x/next)+' mm','This treats the first measurement as if one tie had carried the load. The original group already had '+old+' parallel paths.','reference'],
        [x+' mm','The alloy and individual ties are unchanged. The number of paths contributing to the total stiffness has changed.','stiffness'],
        [fmt(x*next/old)+' mm','At a fixed applied force a stiffer group moves less. Deflection scales inversely with the number of identical parallel ties.','inversion']],
      'The rigid platen gives all ties the same extension. Start with the initial force divided by one tie’s stiffness.',
      'Equate the original and replacement group forces, each equal to tie count times one tie’s stiffness times travel.',
      'Writing k for one stiffness gives '+old+'k × '+x+' = '+next+'k × δ. The new movement is '+fmt(delta)+' mm. '+(b?'Removing paths increases motion.':'Adding paths reduces motion.'),
      {assumptions:'All ties are taut, identical and linear elastic, with no initial tension. The rigid platen translates without rotation. Measure each movement from its unloaded state.'})
  },
  '05-03-mixed':({b})=>{
    const oldF=b?10:4,F=b?5:8,reference=b?1.5:.6,first=b?.2:.3,total=reference*F/oldF,second=total-first
    return one(
      'An intact rod stretches '+reference+' mm at '+oldF+' kN. It is divided into unequal pieces, then rejoined end to end without losing any length. The pull changes to '+F+' kN. The short piece now stretches '+first+' mm. Which pair gives the force in the long piece and extension of the full assembly?',
      F+' kN and '+fmt(total)+' mm',[
        [F+' kN and '+fmt(second)+' mm','The longer piece supplies this part of the motion. Include the measured extension of the shorter piece as well.','series'],
        [F/2+' kN and '+fmt(total/2)+' mm','There is only one load path. Cut at the connector to see which force must cross that section.','parallel'],
        [F+' kN and '+fmt(first*2)+' mm','Equal force and cross section give equal strain. Unequal lengths then give unequal extensions.','length']],
      'Isolate the connector. It has no external support or applied force.',
      'Use the same elastic strain in both pieces. Compare FL/(EA) for the whole length with the sum for the two pieces.',
      'Each piece carries '+F+' kN. The total length and stiffness are unchanged, so the new extension is '+reference+' × '+F+'/'+oldF+' = '+fmt(total)+' mm. The pieces contribute '+first+' and '+fmt(second)+' mm.',
      {assumptions:'Uniform linear elastic rod. The rigid connector has negligible length and compliance. The pieces remain collinear under small axial tension.'})
  },
  '05-04-concept':({b})=>one(
    'A solid circular shaft has a radius of 12 mm and elastic torsional shear of 72 MPa at the surface. What is the magnitude at radius '+(b?'8':'3')+' mm from the axis?',
    b?'48 MPa':'18 MPa',
    [['72 MPa','That is the outside value. The shear field changes with distance from the axis.','uniform'],
     [b?'32 MPa':'4.5 MPa','This squares the radius ratio. A slice of the shaft twists through one angle, so local shear strain grows linearly with radius.','exponent'],
     ['Zero','For nonzero pure torque on this shaft, the shear vanishes at the centerline only.','axis']],
    'Locate the target point between the center and the outer surface.',
    'A straight shear profile joins zero on the axis to 72 MPa at 12 mm.',
    'Each millimeter of radius adds 72/12 = 6 MPa. At '+(b?'8 mm that gives 48 MPa.':'3 mm that gives 18 MPa.')),
  '05-04-debug':({b})=>{
    const nominal=b?48:60,K=b?1.5:1.4,other=b?2.1:1.8
    const rows=b?[['G',1,other],['H',3,K]]:[['G',2,K],['H',.5,other]]
    return one(
      'A shaft carries steady torque across a retaining-ring groove. Nominal shear at the root diameter is '+nominal+' MPa. The measured groove fillet radius is '+(b?3:2)+' mm. Which estimate of peak shear is justified?',
      'Use profile '+(b?'H':'G')+' to obtain '+fmt(K*nominal)+' MPa.',[
        ['Take '+nominal+' MPa at the root diameter as the peak.','The root diameter sets the reference section. The groove shape still redistributes stress locally.','local'],
        ['Use a uniform shaft of average diameter.','Averaging removes the change of radius that concentrates the stress. The profiles retain the measured geometry.','geometry'],
        ['Infer the peak from the shaft’s total twist.','Twist integrates deformation along the shaft. A narrow peak can have little influence on that overall reading.','local-global'],
        ['Use profile '+(b?'G':'H')+' to obtain '+fmt(other*nominal)+' MPa.','The multiplication fits a different groove. Match the measured radius to the row before using its factor.','section-property']],
      'Identify the profile that matches the actual shaft and the stress used to normalize its factor.',
      'The torsional factor is peak elastic shear divided by nominal shear at the specified diameter.',
      'Profile '+(b?'H':'G')+' has the measured fillet radius. Its factor uses the same reference as the stated nominal stress. The peak is '+K+' × '+nominal+' = '+fmt(K*nominal)+' MPa.',
      {figure:table(['Profile','Fillet radius (mm)','Torsional factor Kₜ'],rows,'Illustrative groove factors relative to the nominal shear at the root diameter.'),source:'https://huginn.eng.umd.edu/ebooks/ENES220_2018/resources/_pdfs_/Chapter_9_rev_6_5th_ed_11_6_2017-RJB_and_JWD_6.pdf',assumptions:'Linear elastic response under pure torque. Both profiles have the same groove depth and reference diameter. Use only the supplied exercise factors.'})
  },
  '05-04-mixed':({b})=>one(
    'A spreadsheet uses τ = Tr/J for a solid round bar. The replacement is '+(b?'a prismatic bar with an equilateral triangular section':'a concentric circular tube')+' of equal material area. Which review comment fits this replacement?',
    b?'Use a torsional stress solution for the triangular section.':'Use the circular formula with the tube’s own polar second moment and outer radius.',
    [[b?'Keep the circular formula and use the distance to the farthest corner.':'Discard the circular formula because the center contains no material.','A concentric annulus has circular symmetry. A triangular boundary imposes different surface conditions on shear. Check the actual section.','model-scope'],
     ['Keep the old numerical stress because the material areas agree.','Equal area does not place material at the same distances from the axis or enforce the same stress distribution.','mass-geometry'],
     ['Replace J with the second moment about one bending axis.','A bending property around one axis does not supply the torsion solution for the changed section.','section-property']],
    'Check which symmetry of the original bar justifies the assumed shear field.',
    'The circular solution applies to both solid circles and concentric annuli. Other shapes require their own torsion fields.',
    b?'A circular field would point through portions of a straight free face. The triangular bar needs a solution satisfying the boundary conditions on all three faces.':'Both tube boundaries are circles centered on the same axis. Use J = π(R⁴ − r⁴)/2 with outer radius R and inner radius r, then evaluate the outer stress with R.',
    {assumptions:'Uniform isotropic linearly elastic bars in pure torque. Consider a section away from the ends with no restraint against warping.'}),
} satisfies Checks
