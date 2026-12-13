class MedRigRenderer {
  constructor(gpuCanvas, softwareCanvas) {
    this.canvas=gpuCanvas;
    this.software=softwareCanvas;
    this.ctx=softwareCanvas.getContext('2d',{alpha:true});
    this.gl=gpuCanvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:false,powerPreference:"high-performance"});
    if (this.gl) {
      try { this.prepareProgram() } catch (error) { console.warn(error);this.gl=null }
    }
    this.software.hidden=!!this.gl;
    this.canvas.hidden=!this.gl;
    this.visible=[]; this.selected=-1;
    this.home();
    gpuCanvas.addEventListener('webglcontextlost', event=>{
      event.preventDefault();this.gl=null;this.store=null;gpuCanvas.hidden=true;softwareCanvas.hidden=false;
      if(this.visible.length)this.draw();
    });
  }
  get mode(){return this.gl?'3D · GPU':'3D · software'}
  home(yaw=0,pitch=0){this.yaw=yaw;this.pitch=pitch;this.zoom=1;this.panX=0;this.panY=0}
  prepareProgram() {
    const gl=this.gl;
    const vertex=`#version 300 es
      layout(location=0) in vec3 pos;
      layout(location=1) in vec3 normal;
      layout(location=2) in vec3 tint;
      layout(location=3) in float meshKey;
      uniform vec4 rotation;
      uniform vec4 centerDepth;
      uniform vec4 fit;
      out vec3 vNormal;
      flat out vec3 vTint;
      flat out int vKey;
      vec3 rotateView(vec3 p){
        float z=-rotation.y*p.x+rotation.x*p.z;
        return vec3(rotation.x*p.x+rotation.y*p.z,rotation.z*p.y-rotation.w*z,rotation.w*p.y+rotation.z*z);
      }
      void main(){
        vec3 v=rotateView(pos)-centerDepth.xyz;
        gl_Position=vec4(v.xy*fit.xy+fit.zw,-v.z*centerDepth.w,1.);
        vNormal=rotateView(normal); vTint=tint; vKey=int(meshKey);
      }`;
    const fragment=`#version 300 es
      precision highp float;
      precision highp int;
      in vec3 vNormal;
      flat in vec3 vTint;
      flat in int vKey;
      uniform bool picking;
      uniform bool shadeContact;
      uniform sampler2D sceneDepth;
      uniform vec2 viewport;
      uniform float depthPerPixel;
      uniform int selected;
      out vec4 color;
      void main(){
        if(picking){color=vec4(float(vKey&255)/255.,float((vKey>>8)&255)/255.,0.,1.);return;}
        vec3 n=normalize(vNormal);
        if(n.z<0.)n=-n;
        // Broad key and cool reflected light keep curved surfaces legible as they rotate.
        float diffuse=.26+.70*max(0.,dot(n,vec3(-.45,.59,.67)))+.16*max(0.,dot(n,vec3(.81,.32,.49)));
        float sheen=.085*pow(max(0.,dot(n,vec3(-.246,.323,.914))),18.)+.035*pow(max(0.,dot(n,vec3(.37,.15,.917))),8.);
        float edge=.045*pow(1.-clamp(n.z,0.,1.),3.);
        float visibility=1.;
        if(shadeContact){
          // Compare nearby depths with the tangent plane of this fragment. A flat
          // sloping surface should not cast a contact shadow on itself.
          float radius=clamp(min(viewport.x,viewport.y)*.013,3.,24.);
          float reach=max(.00001,radius*depthPerPixel);
          vec2 slope=vec2(dFdx(gl_FragCoord.z),dFdy(gl_FragCoord.z));
          for(int i=0;i<12;i++){
            float t=(float(i)+.5)/12.;
            float angle=float(i)*2.399963;
            vec2 offset=radius*sqrt(t)*vec2(cos(angle),sin(angle));
            float nearDepth=texture(sceneDepth,(gl_FragCoord.xy+offset)/viewport).r;
            float dz=gl_FragCoord.z+clamp(dot(slope,offset),-reach,reach)-nearDepth;
            visibility-=.035*smoothstep(.05,.45,dz/reach)*(1.-smoothstep(1.,3.,dz/reach));
          }
        }
        vec3 base=vKey==selected?vec3(.984,.800,.439):vTint;
        color=vec4(base*diffuse*visibility+vec3(sheen)*visibility+edge*vec3(.73,.84,1.),1.);
      }`;
    const prog=gl.createProgram();
    for(const [kind,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(prog,sh);gl.deleteShader(sh);
    }
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.disable(gl.DITHER);
    this.u=Object.fromEntries(['rotation','centerDepth','fit','picking','selected','shadeContact','sceneDepth','viewport','depthPerPixel'].map(k=>[k,gl.getUniformLocation(prog,k)]));
  }
  load(parts) {
    this.visible=[];this.selected=-1;this.ids=null;
    const gl=this.gl;if(!gl)return;
    if(this.store){gl.deleteBuffer(this.store.vertices);gl.deleteBuffer(this.store.indices);gl.deleteVertexArray(this.store.vao)}
    const sorted=parts.slice().sort((a,b)=>a.group.localeCompare(b.group)||a.index-b.index);
    const count=parts.reduce((n,p)=>n+p.vertexCount,0), indexCount=parts.reduce((n,p)=>n+p.indexCount,0);
    const data=new ArrayBuffer(count*24), f32=new Float32Array(data), i16=new Int16Array(data), u16=new Uint16Array(data), u8=new Uint8Array(data);
    const faces=new Uint32Array(indexCount), spans=new Map();
    let base=0,offset=0;
    for(const p of sorted){
      spans.set(p.index,{offset,count:p.indexCount});
      for(let j=0;j<p.vertexCount;j++){
        const b=base+j, k=j*3;
        for(let s=0;s<3;s++){f32[6*b+s]=p.xyz[k+s];i16[12*b+6+s]=p.normal[k+s];u8[24*b+18+s]=p.rgb[s]}
        u16[b*12+11]=p.index+1;
      }
      for(let j=0;j<p.faces.length;j++)faces[offset+j]=base+p.faces[j];
      offset+=p.indexCount;base+=p.vertexCount;
    }
    const vao=gl.createVertexArray(),vertices=gl.createBuffer(),indices=gl.createBuffer();
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vertices);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,faces,gl.STATIC_DRAW);
    for(const [i,d,type,normalized,off] of [[0,3,gl.FLOAT,false,0],[1,3,gl.SHORT,true,12],[2,3,gl.UNSIGNED_BYTE,true,18],[3,1,gl.UNSIGNED_SHORT,false,22]]){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,d,type,normalized,24,off);
    }
    if(gl.getError()!==gl.NO_ERROR){
      gl.deleteBuffer(vertices);gl.deleteBuffer(indices);gl.deleteVertexArray(vao);
      this.gl=null;this.store=null;this.canvas.hidden=true;this.software.hidden=false;return;
    }
    this.store={vao,vertices,indices,spans};
  }
  scene(parts,selected=-1) {
    this.visible=parts;this.selected=selected;
    if(this.gl){
      const spans=parts.map(p=>this.store.spans.get(p.index)).sort((a,b)=>a.offset-b.offset);
      this.runs=[];
      for(const s of spans){
        const prev=this.runs.at(-1);
        if(prev&&prev.offset+prev.count===s.offset)prev.count+=s.count;else this.runs.push({...s});
      }
    }
  }
  frame(w,h){return MRGeometry.frame(this.visible,w,h,this.yaw,this.pitch,this.zoom,this.panX,this.panY,.90)}
  depthTarget(w,h) {
    const gl=this.gl;
    const ratio=Math.min(1,1536/Math.max(w,h));
    const width=Math.max(1,Math.round(w*ratio)), height=Math.max(1,Math.round(h*ratio));
    if(this.depth && this.depth.width===width && this.depth.height===height)return this.depth;
    if(this.depth){gl.deleteTexture(this.depth.texture);gl.deleteFramebuffer(this.depth.fbo)}
    const texture=gl.createTexture(), fbo=gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,width,height);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,texture,0);
    gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
    const complete=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,null);
    this.depth={fbo,texture,width,height,complete};return this.depth;
  }
  renderGL(w,h,cam,picking=false,fast=false){
    const g=this.gl, u=this.u;
    g.bindVertexArray(this.store.vao);
    g.uniform4f(u.rotation,cam.cy,cam.sy,cam.cp,cam.sp);g.uniform4f(u.centerDepth,cam.cx,cam.cyView,cam.cz,cam.depthScale);
    g.uniform4f(u.fit,2*cam.scale/w,2*cam.scale/h,2*cam.panX,-2*cam.panY);
    g.uniform1i(u.selected,this.visible.length===1?0:this.selected+1);
    g.uniform2f(u.viewport,w,h);g.uniform1f(u.depthPerPixel,cam.depthScale/(2*cam.scale));
    const paint=()=>{for(const r of this.runs)g.drawElements(g.TRIANGLES,r.count,g.UNSIGNED_INT,r.offset*4)};
    const depth=!picking&&!fast ? this.depthTarget(w,h) : null;
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,null);g.uniform1i(u.sceneDepth,0);
    if(depth?.complete){
      g.bindFramebuffer(g.FRAMEBUFFER,depth.fbo);g.viewport(0,0,depth.width,depth.height);
      g.clear(g.DEPTH_BUFFER_BIT);g.uniform1i(u.picking,1);g.uniform1i(u.shadeContact,0);paint();
    }
    g.bindFramebuffer(g.FRAMEBUFFER,picking?this.pickTarget.fbo:null);
    if(depth?.complete)g.bindTexture(g.TEXTURE_2D,depth.texture);
    g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    g.uniform1i(u.shadeContact,depth?.complete?1:0);g.uniform1i(u.picking,picking?1:0);paint();
  }
  draw(w,h,fast=false) {
    if(!this.visible.length)return;
    const target=this.gl?this.canvas:this.software;
    if(!w||!h){
      const rect=target.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
      const ratio=this.gl?Math.min(fast?1.5:3,fast?dpr:Math.max(1.5,dpr),4096/Math.max(1,rect.width,rect.height)):fast?Math.min(.75,420/Math.max(1,rect.height)):Math.min(dpr,1.75);
      w=Math.max(1,Math.round(rect.width*ratio));h=Math.max(1,Math.round(rect.height*ratio));
    }
    if(target.width!==w||target.height!==h){target.width=w;target.height=h}
    const cam=this.frame(w,h);
    if(this.gl)this.renderGL(w,h,cam,false,fast);
    else{
      const out=MRGeometry.raster(this.visible,w,h,cam,{selected:this.visible.length>1?this.selected:-1,picking:true,outline:!fast});
      this.ctx.putImageData(new ImageData(out.rgba,w,h),0,0);this.ids=out.ids;
    }
    return target;
  }
  ensurePickTarget(w,h) {
    const g=this.gl,p=this.pickTarget;
    if(p&&p.w===w&&p.h===h)return;
    if(p){g.deleteFramebuffer(p.fbo);g.deleteRenderbuffer(p.color);g.deleteRenderbuffer(p.depth)}
    const fbo=g.createFramebuffer(),color=g.createRenderbuffer(),depth=g.createRenderbuffer();
    g.bindFramebuffer(g.FRAMEBUFFER,fbo);
    for(const [buf,fmt,att] of [[color,g.RGBA8,g.COLOR_ATTACHMENT0],[depth,g.DEPTH_COMPONENT16,g.DEPTH_ATTACHMENT]]){
      g.bindRenderbuffer(g.RENDERBUFFER,buf);g.renderbufferStorage(g.RENDERBUFFER,fmt,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,att,g.RENDERBUFFER,buf);
    }
    this.pickTarget={w,h,fbo,color,depth};
  }
  pick(x,y) {
    const target=this.gl?this.canvas:this.software,w=target.width,h=target.height,rect=target.getBoundingClientRect();
    const ix=Math.max(0,Math.min(w-1,Math.floor((x-rect.left)*w/rect.width))),iy=Math.max(0,Math.min(h-1,Math.floor((y-rect.top)*h/rect.height)));
    if(!this.gl)return this.ids?this.ids[iy*w+ix]-1:-1;
    const g=this.gl, key=new Uint8Array(4);
    this.ensurePickTarget(w,h);this.renderGL(w,h,this.frame(w,h),true);
    g.readPixels(ix,h-1-iy,1,1,g.RGBA,g.UNSIGNED_BYTE,key);g.bindFramebuffer(g.FRAMEBUFFER,null);
    return key[0]+key[1]*256-1;
  }
  async savePNG(title,subtitle,file) {
    const surface=this.gl?this.canvas:this.software,rect=surface.getBoundingClientRect();
    const ratio=3840/Math.max(1,rect.width,rect.height);
    const w=Math.max(1,Math.round(rect.width*ratio)),h=Math.max(1,Math.round(rect.height*ratio));
    const out=document.createElement('canvas');out.width=w;out.height=h;
    const ctx=out.getContext('2d');const band=Math.round(Math.min(w,h)*.095);
    try{
      const panel=this.draw(w,h-2*band),grad=ctx.createRadialGradient(w*.50,h*.44,0,w*.50,h*.44,Math.max(w,h)*.72);
      grad.addColorStop(0,'#304a49');grad.addColorStop(1,'#142b2c');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
      ctx.drawImage(panel,0,band);ctx.fillStyle='#f6f0e0';ctx.textBaseline='middle';ctx.font='500 '+Math.round(band*.37)+'px Georgia';
      ctx.fillText(title,band*.42,band*.53,w-band*.84);ctx.fillStyle='#c5d9cd';ctx.font=Math.round(band*.27)+'px system-ui';
      ctx.fillText(subtitle,band*.42,h-band*.48,w-band*.84);
    }finally{this.draw()}
    const blob=await new Promise(resolve=>out.toBlob(resolve,'image/png'));
    if(!blob)throw Error('The browser could not encode this image.');
    const href=URL.createObjectURL(blob),link=document.createElement('a');link.href=href;link.download=file;
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
  }
}
