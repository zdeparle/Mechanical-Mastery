import * as T from 'three'
import {rad} from './parts'
import type {View} from './room'

export type PlateView=View&{
  style?:'paper'|'night'
  density?:number
  dots?:boolean
  cutout?:boolean
}
const geometryVertex=`
  uniform float grade;
  varying vec3 facing;
  void main(){
    facing=grade>.014&&grade<.029?normal:normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
const geometryFragment=`
  varying vec3 facing;
  uniform float grade;
  uniform float part;
  void main(){
    vec3 n=normalize(facing);
    gl_FragColor=vec4(.5+.5*n.xy,grade,part);
  }`

/** Analytic linework. Depth discontinuities carry the silhouette. Normals carry
 * creases. Secondary marks follow the visible planes of the actual assembly. */
const intaglio=`
uniform sampler2D plate;
uniform highp sampler2D depthMap;
uniform mat4 toWorld;
uniform vec2 size;
uniform float dpi,worldUnits;
uniform bool dots,cutout;
varying vec2 q;
const vec3 paper=vec3(.980392,.968627,.937255);
const vec3 ink=vec3(.09804,.10196,.09412);
const vec3 vermilion=vec3(.92157,.28235,.14118);
float randomMark(vec2 p){return fract(52.982*fract(dot(floor(p),vec2(.06711056,.00583715))));}
float ruled(float a,float period,float thick){
  float dist=abs(fract(a/period-.5)-.5)*period;
  return (1.-smoothstep(thick*.4,thick*.6+.49/dpi,dist));
}
float cell(vec2 uv,float r){
  return 1.-smoothstep(r-.3/dpi,r+.47/dpi,length(uv));
}
float footprint(vec2 at,vec2 radius){
  vec2 d=abs(at)/radius;
  return max(0.,1.-pow(dot(d*d,d*d),.31));
}
float contour(vec2 shift,float z,vec2 normal,float scale){
  vec2 at=q+shift/size;
  vec2 lateral=normal*2.-1.;
  float normalZ=sqrt(max(.013,1.-dot(lateral,lateral)));
  float dz=abs((z-texture2D(depthMap,at).r)*5000./worldUnits+dot(lateral,shift)/normalZ);
  dz*=smoothstep(.03,.32,normalZ)*.88+.12;
  float gap=length(normal-texture2D(plate,at).rg);
  return max(smoothstep(3.9*scale,8.7*scale,dz),smoothstep(.108,.32,gap));
}
void main(){
  vec4 encoded=texture2D(plate,q);
  vec2 v=encoded.rg*2.-1.;
  vec3 n=vec3(v,sqrt(max(0.,1.-dot(v,v))));
  float depth=texture2D(depthMap,q).r;
  vec3 world=(toWorld*vec4(q*2.-1.,depth*2.-1.,1.)).xyz;
  vec2 pos=gl_FragCoord.xy/dpi;
  float grad=encoded.b;
  bool part=encoded.a>.42;
  float stepPx=max(.7,floor(.5+dpi*(.52)));
  float detail=0.;
  detail=max(detail,contour(vec2(stepPx,0.),depth,encoded.rg,stepPx));
  detail=max(detail,contour(vec2(-stepPx,0.),depth,encoded.rg,stepPx));
  detail=max(detail,contour(vec2(0.,stepPx),depth,encoded.rg,stepPx));
  detail=max(detail,contour(vec2(0.,-stepPx),depth,encoded.rg,stepPx));
  bool glass=grad>.014&&grad<.029;
  float radius=length(v.xy);
  float spec=0.;
  if(glass){
    vec3 faceNormal=n;
    radius=min(1.,length(n.xy)*129./48.);
    float phi=atan(faceNormal.y,faceNormal.x);
    float blade=fract(1.59*(phi+.77*radius));
    spec=max(1.-smoothstep(.004,.012,abs(radius-.65)),1.-smoothstep(.004,.012,abs(radius-.37)));
    spec=max(spec,smoothstep(.90,.95,blade)*smoothstep(.35,.37,radius)*(1.-smoothstep(.65,.67,radius)));
    spec=max(spec,(1.-smoothstep(.08,.18,blade))*step(.85,radius));
    spec=max(spec,1.-smoothstep(.07,.09,length(faceNormal.xy*2.69-vec2(-.3,.53))));
  }
  if(glass)detail=0.;
  float speck=randomMark(pos*dpi);
  vec3 color;
  if(depth>.99999){
    float dotmark=cell(mod(pos,24.)-12.,.53);
    color=paper;
    if(dots)color=mix(color,vec3(.43,.42,.39),dotmark*.66);
    // The orientation of the contact marks follows the two mounting feet.
    vec3 dir=(toWorld*vec4(0.,0.,1.,0.)).xyz;
    vec2 ground=world.xz-dir.xz*world.y/min(-.0001,dir.y);
    float shade=footprint(ground-vec2(-478.,-17.),vec2(151.,158.))+footprint(ground-vec2(522.,-17.),vec2(151.,158.));
    float shadow=smoothstep(.87,1.,speck+shade*.49)*min(1.,shade*3.);
    if(dots){
      color=mix(color,ink,min(1.,shadow*.64+shade*ruled(pos.x+.9*pos.y,3.8,.62)*.64));
    }
    color=mix(color,ink,detail*.98);
  }else{
    float light=dot(n,normalize(vec3(-.43,.85,.34)));
    float value=clamp(.32-.47*light+grad*.55,.0,1.);
    float edgeGlow=pow(1.-n.z,9.);
    float axis=abs(n.y)>.74?.83:.12;
    float coord=pos.x+pos.y*(n.x<-.07?axis:-axis);
    float hatch=ruled(coord,3.12,.42+value*.34);
    float crossLine=ruled(pos.y+pos.x*.63,3.96,.48);
    float stroke=clamp(hatch*smoothstep(.24,.57,value)+crossLine*smoothstep(.64,.94,value),0.,1.);
    float accent=step(.91,grad);
    float fine=ruled(pos.x-pos.y*.49,2.3,.42);
    float imprint=.024+.089*value+max(0.,value-.35)*.55;
    imprint=mix(imprint,.91,smoothstep(.82,.96,value));
    imprint=clamp(imprint+stroke*.89,0.,1.);
    imprint=mix(imprint,.93-.24*fine,accent);
    imprint=mix(imprint,.03,edgeGlow*.52);
    color=mix(paper,ink,imprint);
    if(glass){
      float engraving=.12+.58*ruled(radius*56.,3.,.65)+.22*ruled(pos.x+.45*pos.y,2.7,.54);
      color=mix(paper,ink,radius<.36?.91:engraving);
      color=mix(color,radius<.36?paper:ink,spec);
    }
    if(part){
      color=mix(vermilion,vec3(.996,.48,.26),max(0.,light)*.26);
      color=mix(color,ink,smoothstep(.15,.88,.6-light)*(.11+.66*ruled(pos.x-.62*pos.y,3.,.57)));
    }
    color=mix(color,ink,detail*.96);
  }
  gl_FragColor=vec4(color,cutout&&depth>.99999?detail:1.);
}`

export function press(renderer:T.WebGLRenderer,model:T.Group){
  const cam=new T.OrthographicCamera(-500,500,300,-300,1,5001)
  const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
  const plate=new T.WebGLRenderTarget(1,1,{depthTexture:depth,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  const pressScene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const mesh=new T.PlaneGeometry(2,2)
  const params={plate:{value:plate.texture},depthMap:{value:depth},dpi:{value:1},worldUnits:{value:1},
    toWorld:{value:new T.Matrix4()},size:{value:new T.Vector2()},dots:{value:true},cutout:{value:false}}
  const composite=new T.ShaderMaterial({uniforms:params,vertexShader:`varying vec2 q; void main(){ q=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:intaglio,depthWrite:false,depthTest:false})
  pressScene.add(new T.Mesh(mesh,composite))
  const shaders=new Map<T.Material,T.ShaderMaterial>()
  function map(original:T.Material){
    if(shaders.has(original))return shaders.get(original)!
    const shader=new T.ShaderMaterial({
      uniforms:{grade:{value:original.userData.ink??.3},part:{value:original.userData.study?1:0}},
      vertexShader:geometryVertex,fragmentShader:geometryFragment
    })
    shaders.set(original,shader)
    return shader
  }
  const proxy=new T.Scene()
  proxy.background=new T.Color(0x000000)
  function draw(view:PlateView,target:T.Vector3,extent:number[]){
    const {azimuth=-34,elevation=16,offsetX=0,offsetY=0,zoom=1}=view
    const {width:w,height:h}=renderer.domElement
    if(!w||!h)return
    const size=Math.max(extent[0],extent[1]*w/h)/zoom
    const sy=size*h/w
    cam.left=-size*(.5+offsetX);cam.right=size*(.5-offsetX)
    cam.top=sy*(.5+offsetY);cam.bottom=sy*(-.5+offsetY)
    cam.position.setFromSphericalCoords(2150,(90-elevation)*rad,azimuth*rad).add(target)
    cam.lookAt(target)
    cam.updateProjectionMatrix();cam.updateMatrixWorld()
    plate.setSize(w,h)
    params.toWorld.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse)
    params.worldUnits.value=size/w
    params.size.value.set(w,h)
    params.dots.value=view.dots??true
    params.cutout.value=view.cutout??false
    params.dpi.value=view.density??Math.max(1,w/1150)
    const previous=model.parent!
    const mats=new Map<T.Mesh,T.Material>(),hidden:T.Object3D[]=[]
    proxy.add(model)
    model.traverseVisible(o=>{
      if(o instanceof T.Line||o instanceof T.Mesh&&o.material.transparent){hidden.push(o);o.visible=false;return}
      if(o instanceof T.Mesh){mats.set(o,o.material);o.material=map(o.material)}
    })
    try{
      renderer.setRenderTarget(plate)
      renderer.render(proxy,cam)
      renderer.setRenderTarget(null)
      renderer.setViewport(0,0,w,h)
      renderer.render(pressScene,camera)
    } finally {
      for(const [o,mat] of mats)o.material=mat
      for(const o of hidden)o.visible=true
      previous.add(model)
    }
  }
  function project(point:T.Vector3){
    const p=point.clone().project(cam)
    return [(p.x+1)/2,(1-p.y)/2] as const
  }
  function dispose(){
    for(const s of shaders.values())s.dispose()
    composite.dispose();mesh.dispose();plate.dispose();depth.dispose()
  }
  return {draw,dispose,project,cam}
}
