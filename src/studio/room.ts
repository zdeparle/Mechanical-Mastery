import * as T from 'three'
import {finishingPass} from './finish'
import {press,type PlateView} from './press'
import {scenery} from './backdrop'
import {disposeTree,group,rad} from './parts'
import {rng} from '../rail/paint'

export interface View {
  azimuth?:number
  elevation?:number
  zoom?:number
  /** Fractional offsets from the viewport centre. Positive down or right. */
  offsetX?:number
  offsetY?:number
  explode?:number
}
export type StudioSettings={preserve?:boolean,quality?:'film'|'normal'|'light'}
/** Original floating-point reflection studio made from luminous softboxes and flags. */
function lights(renderer:T.WebGLRenderer,low:boolean){
  const stage=new T.Scene()
  stage.background=new T.Color('#383b40')
  const geo=new T.PlaneGeometry()
  const soft=(x:number,y:number,z:number,w:number,h:number,gain:number,roll=0,tint=0xffffff)=>{
    const mat=new T.MeshBasicMaterial({color:new T.Color(tint).multiplyScalar(gain),side:T.DoubleSide})
    const o=new T.Mesh(geo,mat);o.scale.set(w,h,1);o.position.set(x,y,z)
    o.lookAt(0,0,0);o.rotateZ(roll*rad);stage.add(o)
  }
  soft(-4,8,3,8,3,10,12,0xffe1c6)
  soft(3,8,-4,15,1.8,26,-6,0xf8faff)
  soft(4,3,6,1.5,7,7,4)
  soft(-6,2,-1,2.1,5,9,-16,0xffbd87)
  soft(-8,4,2,6,2,4)
  soft(-5,3,-5,9,1.4,5,6)
  soft(7,4,1,2.8,4,4,-2)
  soft(-1,6,8,8,2,3,8)
  soft(1,-2,-7,8,1,4)
  soft(1,.4,-8,11,.25,16)
  soft(-3,-3,8,8,.5,4)
  soft(6,-1,0,1,6,5)
  soft(0,-6,0,12,9,.23)
  const pmrem=new T.PMREMGenerator(renderer)
  const target=pmrem.fromScene(stage,.018,.1,45,{size:low?64:128})
  pmrem.dispose();disposeTree(stage)
  return target
}
/** Soft contact approximations under feet, separate from directional shadow maps. */
export function contact(parent:T.Object3D,x:number,z:number,width:number,depth:number,strength=.65){
  const shade=new T.ShaderMaterial({
    uniforms:{opacity:{value:strength}},
    vertexShader:`varying vec2 q;
      void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 q;uniform float opacity;
      void main(){ vec2 d=q*q;float a=smoothstep(1.,.01,dot(d,d)); gl_FragColor=vec4(.006,.007,.009,a*opacity);}`,
    transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3
  })
  const g=new T.Mesh(new T.PlaneGeometry(width,depth),shade)
  g.rotation.x=-Math.PI/2;g.position.set(x,.12,z);g.renderOrder=1;parent.add(g)
  return g
}
function floor(scene:T.Scene,scenic:T.CanvasTexture,viewport:T.Vector2){
  const seed=rng(578),side=256,data=new Uint8Array(side*side*4)
  for(let i=0;i<side*side;i++){
    const n=150+Math.round(seed()*105);data.set([n,n,n,255],i*4)
  }
  const tex=new T.DataTexture(data,side,side)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(62,62)
  tex.anisotropy=4;tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.needsUpdate=true
  const material=new T.MeshStandardMaterial({color:'#25262a',roughness:.88,metalness:.37,map:tex,bumpMap:tex,bumpScale:.6,roughnessMap:tex,envMapIntensity:.094})
  material.onBeforeCompile=(shader)=>{
    shader.uniforms.backdrop={value:scenic};shader.uniforms.screenSize={value:viewport}
    shader.vertexShader='varying vec3 pointBench;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npointBench=(modelMatrix*vec4(position,1.)).xyz;')
    shader.fragmentShader='uniform vec2 screenSize;uniform sampler2D backdrop;varying vec3 pointBench;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 g=pointBench.xz/100.;
      vec2 d=abs(fract(g-.5)-.5)/max(fwidth(g),vec2(.00001));
      vec2 r=1.-smoothstep(vec2(.1),vec2(.89),d);
      float line=max(r.x,r.y);
      float a=1.-smoothstep(650.,2000.,length(pointBench.xz));
      float crossTick = r.x * (1.-smoothstep(3.8,4.7,abs(fract(g.y-.5)-.5)*100.))
         + r.y * (1.-smoothstep(3.8,4.7,abs(fract(g.x-.5)-.5)*100.));
      vec2 idx=abs(fract(g*5.-.5)-.5);
      float tick=1.-smoothstep(.15,1.1,idx.x/max(.0001,fwidth(g.x)*5.));
      float run=1.-smoothstep(5.8,6.05,abs(g.x));
      float ruler=tick*(1.-smoothstep(.11,.13,abs(g.y-3.1)));
      diffuseColor.rgb += a*(.0*line+.0*crossTick+run*(.0*ruler+.0*(1.-smoothstep(.1,.9,abs(g.y-3.)/max(fwidth(g.y),.0001)))));
      `).replace('#include <opaque_fragment>',`float fade=1.-smoothstep(240.,1900.,length(pointBench.xz*vec2(.94,1.17)));
      outgoingLight=mix(vec3(.0044,.0049,.0055),outgoingLight*(.33+.42*exp(-length(pointBench.xz-vec2(265.,65.))*.0035)),fade);
      vec2 uvScene=gl_FragCoord.xy/screenSize;
      float fx=texture2D(map,vMapUv).r-.6;
      float ft=smoothstep(.47,.70,uvScene.y);
      vec3 bg=texture2D(backdrop,uvScene+vec2(fx*.004,0.)*(1.-ft)).rgb;
      float deck=1.-smoothstep(.488,.54,uvScene.y);
      float occl=smoothstep(.005,.07,outgoingLight.r);
      vec3 reflection=bg*vec3(.92,.86,.76)*(.32+occl*.78);
      outgoingLight=mix(bg,outgoingLight*vec3(.31,.39,.56)+reflection*(1.31+fx*1.35),deck);
      #include <opaque_fragment>`)
  }
  const plane=new T.Mesh(new T.PlaneGeometry(24000,24000),material)
  plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;scene.add(plane)
}
export function studio(canvas:HTMLCanvasElement,{preserve=false,quality='normal'}:StudioSettings={}){
  const low=quality==='light'
  const renderer=new T.WebGLRenderer({canvas,antialias:low,alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:preserve,powerPreference:'high-performance'})
  renderer.toneMapping=T.LinearToneMapping
  renderer.toneMappingExposure=1.00
  renderer.shadowMap.enabled=!low
  renderer.shadowMap.type=T.PCFShadowMap
  const scene=new T.Scene()
  let finish:ReturnType<typeof finishingPass>=null
  scene.background=new T.Color('#0e1012')
  let env:ReturnType<typeof lights>|undefined
  scene.environmentIntensity=.69
  const key=new T.DirectionalLight('#ffa75c',2.6)
  key.position.set(175,910,-460)
  key.castShadow=!low
  key.shadow.mapSize.setScalar(quality==='film'?2048:1536)
  key.shadow.bias=-.00008;key.shadow.normalBias=.6;key.shadow.radius=13
  const shadow=key.shadow.camera
  shadow.left=shadow.bottom=-840;shadow.right=shadow.top=840;shadow.near=30;shadow.far=2450
  shadow.updateProjectionMatrix()
  const rim=new T.DirectionalLight('#bddbff',.62)
  rim.position.set(-580,740,420)
  scene.add(key,rim)
  let backing:T.CanvasTexture|undefined
  const viewport=new T.Vector2()
  const lamp=new T.PointLight('#ff8e42',1690000,2140,2)
  lamp.position.set(-433,433,102)
  const kicker=new T.PointLight('#91caff',1180000,2250,2)
  kicker.position.set(650,479,274)
  scene.add(lamp,kicker)
  const cam=new T.PerspectiveCamera(11,16/9,10,24000)
  const model=group(scene)
  const artwork=press(renderer,model)
  function draw(view:PlateView={},target=new T.Vector3(0,165,0),extent=[1060,605]){
    if(view.style!=='night'){artwork.draw(view,target,extent);return}
    if(!env){
      env=lights(renderer,low);scene.environment=env.texture
      backing=scenery();floor(scene,backing,viewport);scene.background=backing
      if(!low)finish=finishingPass(renderer,quality==='film')
    }
    const {azimuth=-40,elevation=15,zoom=1,offsetX=0,offsetY=0}=view
    const w=canvas.width,h=canvas.height
    if(!w||!h)return
    viewport.set(w,h)
    const d=Math.max(extent[1],extent[0]*h/w)/(2*Math.tan(cam.fov*.5*rad)*zoom)
    cam.position.setFromSphericalCoords(d,(90-elevation)*rad,azimuth*rad).add(target)
    cam.lookAt(target)
    cam.aspect=w/h
    cam.setViewOffset(w,h,-w*offsetX,-h*offsetY,w,h)
    cam.updateProjectionMatrix()
    renderer.setViewport(0,0,w,h)
    if(finish)finish.render(scene,cam);else renderer.render(scene,cam)
  }
  function dispose(){
    backing?.dispose();artwork.dispose();finish?.dispose();disposeTree(scene);env?.dispose();renderer.dispose()
  }
  return {scene,model,cam,renderer,draw,dispose,artwork}
}
