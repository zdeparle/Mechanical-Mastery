import * as T from 'three'

/**
 * Depth-based contact contrast in camera space. Opposite samples cancel on a
 * planar slope so a tilted drafting surface stays flat. Only the nearby horizon
 * (4–65 mm at the model) contributes. Disabled on low-detail devices.
 */
export function finishingPass(renderer:T.WebGLRenderer,film:boolean){
  const {width,height}=renderer.domElement
  if(!renderer.extensions.has('EXT_color_buffer_float'))return null
  const depth=new T.DepthTexture(width,height,T.UnsignedIntType)
  const target=new T.WebGLRenderTarget(width,height,{
    depthTexture:depth, type:T.HalfFloatType, samples:4,
    minFilter:T.LinearFilter,magFilter:T.LinearFilter
  })
  const glass=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const geometry=new T.PlaneGeometry(2,2)
  const mat=new T.ShaderMaterial({
    uniforms:{source:{value:target.texture},depthMap:{value:depth},resolution:{value:new T.Vector2(width,height)},planes:{value:new T.Vector3()}},
    depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 uv0; void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D source;
      uniform highp sampler2D depthMap;
      uniform vec2 resolution;
      uniform vec3 planes;
      varying vec2 uv0;
      float zAt(vec2 p){
        float d=texture2D(depthMap,p).x;
        return planes.x*planes.y / (planes.y-d*(planes.y-planes.x));
      }
      float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      float horizon(float delta,float r){
        float v=delta/r;
        return atan(v)*(1.-smoothstep(30.,80.,abs(delta)));
      }
      float curve(vec2 ray, float r, float z, float stepWorld){
        vec2 d=ray*max(1.5,r/stepWorld)/resolution;
        float left=z-zAt(uv0-d), right=z-zAt(uv0+d);
        return (1.-smoothstep(65.,120.,max(abs(left),abs(right))))*max(0.,horizon(left,r)+horizon(right,r)-.065);
      }
      void main(){
        float z=zAt(uv0);
        float stepWorld=planes.z*z/resolution.y;
        vec3 color=texture2D(source,uv0).rgb;
        float noise=hash(gl_FragCoord.xy);
        float angle=noise*.49;
        vec2 ray=vec2(cos(angle),sin(angle));
        float ao=0.;
        for(int i=0;i<4;i++){
          ao+=curve(ray,3.,z,stepWorld)*.45+curve(ray,10.,z,stepWorld)*.36+curve(ray,31.,z,stepWorld)*.19;
          ray=mat2(.707107,.707107,-.707107,.707107)*ray;
        }
        ao=clamp(ao*.28,0.,.8);
        color*=exp(-ao*1.9);
        vec2 p=(uv0-.5)*1.4;
        color*=1.-dot(p,p)*.19;
        color=pow(max(vec3(0.),color),vec3(1.055))*1.01;
        color=selectColor(color);
        gl_FragColor=vec4(max(vec3(0.),color),1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(noise-.5)*.012;
      }`.replace('color=selectColor(color);','color=min(color,vec3(.87))+vec3(.13)*(1.-exp(-max(vec3(0.),color-.87)*7.69));')
  })
  glass.add(new T.Mesh(geometry,mat))
  return {
    render(scene:T.Scene,cam:T.PerspectiveCamera){
      const {width:w,height:h}=renderer.domElement
      if(w!==target.width||h!==target.height){
        target.setSize(w,h);mat.uniforms.resolution.value.set(w,h)
      }
      mat.uniforms.planes.value.set(cam.near,cam.far,2*Math.tan(cam.fov*Math.PI/360))
      renderer.setRenderTarget(target)
      renderer.render(scene,cam)
      renderer.setRenderTarget(null)
      renderer.setViewport(0,0,w,h)
      renderer.render(glass,camera)
    },
    dispose(){target.dispose();geometry.dispose();mat.dispose();depth.dispose()}
  }
}
