import figures from '../figures/manufacture/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Powder processing and additive manufacture',
  question:'Two build orientations use the same solid geometry. Why can their time estimates and qualification evidence disagree?',
  goals:['Connect pore volume and density to shrinkage in sintering.','Separate repeated layer overhead from scan or deposition time.','Choose orientation-specific evidence for a dimension and a loading direction.'],
  needs:['Mass and bulk density','Cube roots of volume ratios','Rounding a required count upward'],
  workshop:'05-02',
  onPaper: {
    after:"Compare routes that start with powder",
    title:"Can a mass check clear a hidden passage?",
    ask:"Can weighing a finished part establish that at most 1 g of loose powder remains? Its wall region occupies 40 cm³ including pores but excluding a passage. Dense material is 5 g/cm³. Wall porosity may be anywhere from 0 to 2% by volume. The passage can retain up to 4 g. Treat the 198 g reading and dimensions as exact.",
    steps:[
      {text:"A fully dense wall would weigh 200 g. An unknown pore fraction p reduces this mass. Loose powder adds mass to the same reading.",
        math:"198=200(1-p)+m_{\\rm loose}\\quad\\text{in grams}"},
      {text:"Rearrange and enforce nonnegative powder mass. At least 1% porosity is needed to explain the weighing. At 2% the wall contributes only 196 g.",
        math:"m_{\\rm loose}=200p-2,\\qquad 0.01\\le p\\le0.02"},
      {text:"The supported range is 0 to 2 g. It crosses the limit. With the other assumptions unchanged, an independent upper bound on wall porosity could settle the decision.",
        math:"200p-2\\le1\\quad\\Longrightarrow\\quad p\\le0.015"},
    ],
    verify:"An empty passage with 1% porosity and a 2 g residue with 2% porosity both yield 198 g. Better resolution on this same mass channel cannot separate them.",
  },
  sections:[
    {title:'Keep solid mass separate from envelope volume',steps:[
        {text:'A compacted powder body contains solid particles and pores. Before sintering the compact is called green. Sintering can form strong bonds between particles and reduce pore volume. A mass balance predicts the resulting volume change only when the solid mass and composition are known.'},
        {text:'For a compact without a separate binder or second phase, divide bulk density by the density of fully dense material. The resulting relative density q complements porosity p. Use the bulk volume of the material region, including its pores. For a hollow guide subtract the designed bore from the enclosing cylinder first. Otherwise a deliberate opening would count as porosity.',math:String.raw`q=\frac{m}{\rho_s V},\qquad p=1-q`},
        {text:'For two states with the same solid mass and solid density, qV equals the same volume of solid material in both states. Divide the final and initial products to see why the bulk volume ratio is the inverse of the relative-density ratio. Isotropic shrinkage allows a cube root for each length. If binder leaves, start from solid mass after debinding or account for that loss.',math:String.raw`\frac{V_f}{V_i}=\frac{q_i}{q_f},\qquad \frac{L_f}{L_i}=\left(\frac{q_i}{q_f}\right)^{1/3}`},
      ]},
    {title:'Compare routes that start with powder',steps:[
        {text:'A die press compacts powder before sintering. Binder jetting selectively binds regions of successive layers, typically followed by additional processing to consolidate the material. Laser powder bed fusion instead uses local energy to fuse material during the build.'},
        {text:'The same shrinkage allowance cannot be carried from one route to another. In a die, density gradients can arise from wall friction. In a layer process, orientation, thermal history and support removal can change shape or properties even at almost identical bulk density.'},
        {text:'A closed channel may trap loose powder. Before costing a hypothetical route, require a credible removal and verification path. A low calculated mass from the solid model does not demonstrate an empty channel.'},
      ]},
    {title:'Split the build clock into height and volume',steps:[
        {text:'For uniform layer thickness h, round build height H upward to a whole number of layers. Multiply by overhead per layer. Add effective exposure time based on the combined part and support volume at rate Q.',math:String.raw`N=\left\lceil H/h\right\rceil,\qquad T=T_0+Nt_{\rm layer}+\frac{V_{\rm part}+V_{\rm support}}{Q}`},
        {text:'Place only nonoverlapping operations in this sum. A measured bulk build rate might already contain recoating time. In a shared build, the tallest part sets layer count while each additional scanned feature can still increase exposure.'},
        {text:'A fast orientation can place a critical face against supports or aim the largest service stress along a weak direction. Specify finishing access, witness samples and part inspection before choosing the faster build.'},
      ]},
    {title:'The extra part shares some of the build time',steps:[
      {text:'A simplified additive build has 240 layers. Recoating takes 5 s per layer whether one part or two share the plate. Exposure takes 3 s per active part per layer, and a single beam visits the parts in sequence. The second part occupies only the first 160 layers. Assume the plate has room and keep the same setup time in both plans.'},
      {text:'With just the tall part, the machine spends 1,200 s recoating and 720 s exposing material. The short part requires 480 s more exposure but no extra layers in the shared build.',
        math:'t_{\\rm pair}=240(5)+240(3)+160(3)=2400\\ \\mathrm s'},
      {text:'Building separately would require 1,920 s plus 1,280 s of layer work. Sharing saves 800 s, exactly the short part’s recoating time. That saving depends on layer count and beam scheduling. It does not imply that both parts receive the same thermal history.'}
    ]},
  ],
  worked:[
    {title:'Allow for shrinkage in a pressed guide',prompt:'A debound cylindrical guide is at 72 percent relative density. The target is 90 percent after sintering. Assume no further mass change, unchanged solid composition and isotropic shrinkage. Estimate the starting diameter for a 30 mm final outside diameter.',
      steps:[
        {text:'The final-to-initial volume ratio is 0.72 divided by 0.90, or 0.80.'},
        {text:'The retained length ratio is its cube root, approximately 0.9283. Divide 30 by that ratio to obtain about 32.32 mm.'},
        {text:'With anisotropic shrinkage, a single density ratio constrains only the volume. Axial and radial measurements are needed to distribute the change.'},
      ],check:'A 20 percent volume loss corresponds to about 7.17 percent length loss in each direction. Treating 20 percent as the linear change would oversize the compact.'},
    {title:'Shorter build with extra support',prompt:'A 90 cm³ part can stand 60 mm tall with 6 cm³ of support or lie 24 mm tall with 24 cm³ of support. Use 0.06 mm layers, 3 s overhead per layer and a net exposure rate of 0.02 cm³ per second. Exclude setup.',
      steps:[
        {text:'The upright route saves 18 cm³ of scan volume. The flat route saves 600 recoating intervals.'},
        {text:'Predict whether avoiding those layers pays for the extra scanned volume. The code uses integer micrometers for layer counting.',program:{source:String.raw`from math import ceil
times = []
for height, support in [(60000, 6), (24000, 24)]:
    n = ceil(height / 60)
    times.append(3*n + (90+support)/0.02)
print(times)`,output:'[7800.0, 6900.0]',explain:'Six hundred fewer layers save 1,800 s. The extra support consumes 900 s of that saving.'}},
        {text:'The upright estimate is 7,800 s. The flat estimate is 6,900 s. The flat layout saves 900 s before differences in downstream work.'},
      ],check:'If the extra support adds more than 15 minutes of nonoverlapping removal time, the total-time ranking reverses.'},
    {
      title:"Where did the pore volume go?",
      prompt:"A rectangular powder compact measures 100 × 50 × 20 mm after binder removal. Sintering raises its relative density from 0.72 to 0.90. The two longer edges then measure 98 and 49 mm. With unchanged mass, constant solid density and a final rectangular shape, can the thickness meet 18.5 ± 0.3 mm?",
      steps:[
        {text:"The solid itself occupies the same volume in both states. Each relative density gives the fraction of the outside volume occupied by solid.",math:"0.72(100)(50)(20)=0.90V_f,\\qquad V_f=80000\\ \\mathrm{mm^3}"},
        {text:"Use the observed footprint to find the remaining dimension. The measured edges leave too little volume for the specified thickness.",math:"h_f=\\frac{80000}{98(49)}\\approx16.66\\ \\mathrm{mm}<18.2\\ \\mathrm{mm}"},
        {text:"An isotropic estimate would have predicted a passing thickness. It conflicts with both measured edge lengths.",math:"h_{\\mathrm{iso}}=20(0.72/0.90)^{1/3}\\approx18.57\\ \\mathrm{mm}"},
      ],
      check:"Try the thinnest acceptable part. At 18.2 mm the measured footprint would require more than 78,000 mm³ of solid to reach 90% density. Only 72,000 mm³ came in. Verify the mass and density assumptions before blaming the tooling.",
    },
  ],
  practice:[
    {kind:'number',label:'Envelope porosity',unit:'%',value:12.5,abs:0.03,slips:[
        {value:87.5,feedback:'This percentage is occupied by solid material.'},
      ],prompt:'A single-phase powder compact weighs 140 g and occupies 20 cm³ including pores. Fully dense material weighs 8 g per cubic centimeter. Find pore volume as a percentage of the envelope.',hint:'First ask how much space the solid alone occupies.',
      solution:[
        {text:'The solid occupies 140 divided by 8, or 17.5 cm³.'},
        {text:'Pores occupy the remaining 2.5 cm³. This is 12.5 percent of 20 cm³.'},
      ],check:'A fully dense sample of the same envelope would weigh 160 g, a 20 g difference.'},
    {kind:'number',label:'Sintered length',unit:'mm',value:43.67902,abs:0.01,slips:[
        {value:33.3333,feedback:'That result applies all the volume reduction along only one direction.'},
      ],prompt:'A bar 50 mm long at 64 percent relative density reaches 96 percent after sintering. Assume isotropic contraction, fixed solid density and fixed mass. Find its final length.',hint:'A length ratio acts three times in a volume ratio.',
      solution:[
        {text:'The volume retains two thirds of its starting value.'},
        {text:'Its cube root is about 0.87358. Multiplying by 50 mm gives 43.68 mm.'},
      ],check:'Cubing the measured length ratio should recover two thirds if the shrinkage is isotropic.'},
    {kind:'choice',correct:0,options:[
        {text:'Test relevant orientations and inspect for directional flaws.',feedback:'The strength difference calls for evidence matched to the service load and build history.'},
        {text:'Average the strengths and use one value across directions.',feedback:'An orientation average can conceal the lower resistance where load actually acts.'},
        {text:'Compare densities and accept on a match.',feedback:'The same void volume can be distributed across very different flaw shapes and locations.'},
      ],prompt:'Two coupon sets have the same bulk density. Tensile coupons made along the build direction fail earlier than those made across it. What is a defensible next step before accepting a load-bearing feature?',hint:'Distinguish a total void fraction from the shape and orientation of defects.',
      solution:[
        {text:'Layers, local texture and elongated defects can affect resistance differently along different loading directions.'},
        {text:'Replicate the directional comparison with the same heat treatment and inspect the actual stressed region. A coupon bounds only the conditions it represents.'},
      ],check:'Two parts with one large planar flaw and many small round pores respectively can have the same missing volume.'},
    {kind:'number',label:'Overhead time',unit:'s',value:1008,abs:0.1,slips:[
        {value:1005,feedback:'This uses a fractional 251.25 layers.'},
        {value:1004,feedback:'Stopping after 251 layers leaves the height incomplete.'},
      ],prompt:'A build reaches 20.10 mm including supports. Layer thickness is 0.08 mm. A 4 s overhead is charged for every layer, including the first. Find total overhead time.',hint:'The final fraction of a layer still incurs a full overhead.',
      solution:[
        {text:'The height divided by layer thickness gives 251.25. Round up to 252 layers.'},
        {text:'Charge all 252 layers, including the first. The overhead is 252 × 4 s = 1008 s.'},
      ],check:'After 251 layers the height is 20.08 mm, short of the required envelope.'},
  ],
  assignment:{title:'Decide whether to rotate a manifold',brief:'A simulated single-part job uses 50 μm layers and 5 s recoating per layer. Net exposure rate is 15 mm³ per second. Both orientations have 72,000 mm³ of solid part. A reaches 70 mm including 3,000 mm³ of supports and needs 8 min downstream. B reaches 35 mm including 12,000 mm³ of supports and needs 45 min downstream. All stages are sequential. A mating face is accessible on A. B hides a critical channel exit behind support and lacks inspection evidence. Setup is common.',
    deliverables:['Calculate layer overhead, exposure time and complete time excluding setup.','Determine the maximum downstream time B can tolerate before its time advantage vanishes.','State what would make B eligible and design one directional coupon and one part-level check.'],
    review:[
        {text:'A uses 1,400 layers and 5,000 s exposure. Adding 480 s downstream gives 12,480 s. B uses 700 layers and 5,600 s exposure. Adding 2,700 s gives 11,800 s.'},
        {text:'B saves 680 s. Before downstream work, B uses 3,500 s of layer overhead plus 5,600 s of exposure. Its downstream allowance at equality is 12,480 − 9,100 = 3,380 s, about 56.33 min.'},
        {text:'Require access for complete support removal and evidence of a clear channel. A representative flow test could detect obstruction but may miss a locally thin wall.'},
        {text:'Test material with its gauge axis aligned to the governing service stress in the selected build orientation. A shorter estimate alone cannot resolve the access problem.'},
      ]},
  readings:[
    {title:'Michigan State ME 478, powder metallurgy',url:'https://www.egr.msu.edu/~pkwon/me478/powder',lookFor:'Compare the green compact with the sintered shape and identify the source of remaining pores.'},
    {title:'MIT 2.008, additive manufacturing',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec23_pdf/',lookFor:'Follow the different paths from a digital layer to a consolidated part.'},
    {title:'NIST IR 8538, monitoring and evaluation of metal additive processes',url:'https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8538.pdf',lookFor:'Examine which subsurface flaws a particular monitoring signal can actually reveal.'},
  ],
} satisfies Week
