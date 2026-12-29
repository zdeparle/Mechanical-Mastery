import {calc,fmt,one} from '../author'
import type {Checks} from './attach'

export default {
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
} satisfies Checks
