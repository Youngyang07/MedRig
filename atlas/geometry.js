/* The same source surfaces and camera are used for the gallery, software renderer and GPU viewer. */
const MRGeometry = (() => {
  const labels = {
    overview: 'Layered dissection', whole: 'Whole body with skin', skeletal: 'Skeleton',
    muscular: 'Muscles', connective: 'Connective tissue', arterial: 'Arteries', venous: 'Veins',
    cardiac: 'Heart', respiratory: 'Respiratory system', digestive: 'Digestive system',
    urinary: 'Urinary system', nervous: 'Nervous system', brain: 'Brain', sensory: 'Sense organs',
    lymphatic: 'Lymphatic system', endocrine: 'Endocrine glands', reproductive: 'Reproductive system',
    integumentary: 'Skin and appendages', breast: 'Breast anatomy', pregnancy: 'Placenta and umbilical cord'
  };
  const colors = {
    skeletal:[228,211,179], muscular:[181,91,77], connective:[167,197,186], arterial:[220,90,77],
    venous:[90,149,188], cardiac:[196,103,95], respiratory:[210,153,143], digestive:[195,144,115],
    urinary:[164,103,124], nervous:[230,194,109], brain:[208,169,148], sensory:[129,183,168],
    lymphatic:[130,181,129], endocrine:[210,160,87], reproductive:[199,126,142],
    integumentary:[205,159,129], pregnancy:[184,112,134]
  };
  const csf = /^(Third ventricle|Fourth ventricle|Interventricular foramen|(?:Left|Right) lateral ventricle)$/i;
  const breastName = /^(Fat|Mammary lobes|Main lactiferous (ducts|sinuses)|Nipple|Areola|Areolar tubercles|Suspensory ligaments) \((left|right)\)$/i;
  function category(p) {
    if (p.system === 'borrowed') return 'skeletal';
    if (p.system === 'donor-muscle') return 'muscular';
    if (p.system === 'cardiac' && csf.test(p.name)) return 'nervous';
    if (/^flexor retinaculum of .*wrist$/i.test(p.name)) return 'connective';
    if (/^(left|right) lacrimal bone$/i.test(p.name)) return 'skeletal';
    if (/^choroid plexus of cerebral hemisphere$/i.test(p.name)) return 'nervous';
    return p.system;
  }
  function material(p) {
    const n=p.name.toLowerCase();
    let base = colors[p.group];
    if (p.group === 'reproductive') {
      if (/ovary$|testis$/.test(n)) base=[221,180,116];
      else if (/tube|fimbriae|epididymis|deferent/.test(n)) base=[217,157,139];
      else if (/ligament|meso/.test(n)) base=[148,184,173];
      else if (/cervix|cervical/.test(n)) base=[184,119,149];
    } else if (p.group === 'pregnancy') {
      if (/artery/.test(n)) base=colors.arterial;
      else if (/vein/.test(n)) base=colors.venous;
      else if (/cord|amnion/.test(n)) base=[210,182,155];
    } else if (p.group === 'integumentary') {
      if (/lactiferous/.test(n)) base=[224,174,112];
      else if (/mammary/.test(n)) base=[205,130,145];
      else if (/fat|adipose/.test(n)) base=[217,188,129];
      else if (/nipple|areola|lip/.test(n)) base=[174,113,107];
      else if (/hair|eyebrow/.test(n)) base=[99,82,74];
    } else if (p.group === 'skeletal' && /cartilage/.test(n)) base=[162,193,187];
    else if (p.group === 'digestive' && /liver|hepatic duct/.test(n)) base=[165,98,83];
    else if (p.group === 'digestive' && /gallbladder/.test(n)) base=[136,165,105];
    else if (p.group === 'urinary' && /renal pelvis|ureter|urethra|bladder/.test(n)) base=[205,163,128];
    let hash=0; for (const char of p.name) hash=(hash*31+char.charCodeAt(0))|0;
    const factor = 0.96 + ((hash>>>0)%10)/100;
    return base.map(c=>Math.min(255,Math.round(c*factor)));
  }
  function attach(rows, buffers) {
    return rows.map((row, index) => {
      const p={...row, index};
      p.group=category(p); p.rgb=material(p);
      const raw=buffers[p.chunk];
      p.xyz=new Float32Array(raw,p.positions,p.vertexCount*3);
      p.normal=new Int16Array(raw,p.normals,p.vertexCount*3);
      p.faces=new Uint32Array(raw,p.indices,p.indexCount);
      p.search=[p.name,p.id,p.conceptId].join(' ').toLowerCase();
      return p;
    });
  }
  // Organ views reuse the original vertices and their common body coordinates.
  const organRules=[
    ['Heart','cardiac',/.*/],['Brain','brain',/.*/],['Lungs and bronchial tree','respiratory',/bronch|lung|^hilum|pulmonary segment/i],
    ['Trachea','respiratory',/trachea|carina/i],['Larynx','respiratory',/laryn|epiglot|arytenoid|cricoid|thyroid cartilage|corniculate/i],
    ['Eyes','sensory',/retina|fovea|macula|optic disc|sclera|choroid|pupil|ciliary|ciliaris|lens|iris|cornea|vitreous|conjunctiva|aqueous humor|schlemm|trabecular meshwork|eyeball/i],
    ['Lacrimal apparatus','sensory',/lacrimal/i],['External ear','sensory',/external ear|auricle of ear/i],
    ['Skin','integumentary',/^skin$/i],['Breasts','integumentary',breastName],
    ['Liver','digestive',/\bliver\b|hepatic duct|hepatic biliary tree|porta hepatis|quadrate lobe|caudate lobe|^(left|right) (anterolateral|superomedial|inferomedial|anterosuperior|posteroinferior|posterosuperior|anteroinferior) segment/i],['Gallbladder','digestive',/gallbladder|cystic duct/i],
    ['Pancreas','digestive',/pancrea|uncinate process/i],['Spleen','lymphatic',/spleen|splenic pulp/i],['Lymph node','lymphatic',/lymph node|lymphatic sinus/i],
    ['Tongue','digestive',/tongue|lingual papilla|fungiform papilla|circumvallate papilla/i],['Salivary glands','digestive',/parotid|sublingual gland|submandibular gland/i],
    ['Oesophagus','digestive',/^(esophagus|oesophagus)|of (the )?(esophagus|oesophagus)$/i],
    ['Stomach','digestive',/stomach|pylorus|gastric antrum/i],['Small intestine','digestive',/duoden(um|al bulb|al ampulla)|jejun|ileum/i],
    ['Large intestine','digestive',/colon|caecum|cecum|rectum|taenia|anal canal/i],['Teeth and gingiva','digestive',/teeth|tooth|gingiva|ginviva/i],['Palate','digestive',/^(hard palate|mucosa of soft palate)$/i],['Tonsils','digestive lymphatic',/tonsil/i],['Omentum','digestive',/^omentum$/i],['Appendix','digestive',/appendix|mesoappendix/i],
    ['Kidneys','urinary',/kidney|renal|calyx|calices/i],['Ureters','urinary',/ureter/i],['Urinary bladder','urinary',/bladder|detrusor/i],['Urethra','urinary',/urethra/i],
    ['Adrenal glands','endocrine',/adrenal|suprarenal/i],['Pituitary gland','endocrine',/pituitary|hypophysis/i],['Pineal gland','endocrine brain',/pineal/i],
    ['Ovaries','reproductive',/\bovary\b/i],['Uterine tubes','reproductive',/uterine tube|fallopian tube|mesosalpinx/i],
    ['Uterus and cervix','reproductive',/uterus|^cervix$|^cornua$|uterine segment|cervical os|endometrium|myometrium/i],
    ['Vagina','reproductive',/vagina/i],['Placenta and cord','pregnancy',/.*/],['Testes','reproductive',/testis|testicle/i],
    ['Epididymides','reproductive',/epididym/i],['Seminal vesicles','reproductive',/seminal vesicle/i],['Prostate','reproductive',/prostate/i],
    ['Penis','reproductive',/penis|penile|corpus cavernosum|corpus spongiosum/i],['Ductus deferens','reproductive',/deferent duct|ductus deferens/i],
    ['Thymus','lymphatic',/thymus/i],['Thyroid gland','endocrine',/thyroid gland/i],['Spinal cord','nervous',/^spinal cord|segment of spinal cord/i]
  ];
  const organs=new Map(organRules.map(([name,groups,pattern])=>['organ-'+name.toLowerCase().replaceAll(' ','-'),{name,groups:groups.split(' '),pattern}]));
  for(const [key,organ] of organs)labels[key]=organ.name;
  function inView(p,view) {
    const organ=organs.get(view);
    if(organ)return organ.groups.includes(p.group)&&organ.pattern.test(p.name);
    if (view==='whole') return p.group!=='pregnancy';
    if (view==='overview') return p.group!=='integumentary' && p.group!=='pregnancy';
    if (view==='breast') return p.group==='integumentary' && breastName.test(p.name);
    return p.group===view;
  }
  function views(parts) {
    const have=new Set(parts.map(p=>p.group));
    return Object.keys(labels).filter(k=> k==='whole'||k==='overview'||have.has(k)||(organs.has(k)&&parts.some(p=>inView(p,k)))||(k==='breast'&&parts.some(p=>inView(p,k))));
  }
  function frame(parts, w, h, yaw=0, pitch=0, zoom=1, panX=0, panY=0, margin=.87) {
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    let left=Infinity,right=-Infinity,top=-Infinity,bottom=Infinity,far=Infinity,near=-Infinity;
    for (const p of parts) {
      const [lo,hi]=p.bounds;
      for(let j=0;j<8;j++){
        const x=j&1?hi[0]:lo[0], y=j&2?hi[1]:lo[1], z=j&4?hi[2]:lo[2];
        const vx=cy*x+sy*z, vz=-sy*x+cy*z, vy=cp*y-sp*vz, depth=sp*y+cp*vz;
        left=Math.min(left,vx);right=Math.max(right,vx);bottom=Math.min(bottom,vy);top=Math.max(top,vy);
        far=Math.min(far,depth);near=Math.max(near,depth);
      }
    }
    const scale=margin*zoom*Math.min(w/Math.max(1e-8,right-left),h/Math.max(1e-8,top-bottom));
    return {cy,sy,cp,sp,scale,cx:(left+right)/2,cyView:(top+bottom)/2,cz:(near+far)/2,
      depthScale:1.85/Math.max(1e-6,near-far),panX,panY};
  }
  function lighting(nx,ny,nz) {
    // The light is fixed to the camera. Thin two-sided anatomical surfaces remain legible.
    if (nz<0) {nx=-nx;ny=-ny;nz=-nz}
    return .26+.70*Math.max(0,-.45*nx+.59*ny+.67*nz)+.16*Math.max(0,.81*nx+.32*ny+.49*nz);
  }
  function reflection(nx,ny,nz) {
    if (nz<0) {nx=-nx;ny=-ny;nz=-nz}
    return 255*(.085*Math.pow(Math.max(0,-.246*nx+.323*ny+.914*nz),18)+.035*Math.pow(Math.max(0,.37*nx+.15*ny+.917*nz),8)+.045*Math.pow(1-Math.min(1,nz),3));
  }
  function raster(parts, w, h, camera, {background=null, selected=-1, picking=false, outline=true}={}) {
    const rgba=new Uint8ClampedArray(w*h*4), pixels=new Uint32Array(rgba.buffer);
    if (background) pixels.fill((255<<24)|(background[2]<<16)|(background[1]<<8)|background[0]);
    const zbuf=new Float32Array(w*h); zbuf.fill(-Infinity);
    const ids=picking ? new Uint16Array(w*h) : null;
    const {cy,sy,cp,sp,scale,cx,cyView,panX,panY}=camera;
    const ox=w*(.5+panX)-scale*cx, oy=h*(.5+panY)+scale*cyView;
    let touched=0;
    for (const p of parts) {
      const xyz=p.xyz,nrm=p.normal,tri=p.faces, v=new Float32Array(p.vertexCount*5);
      const color=p.index===selected?[251,204,112]:p.rgb;
      for(let i=0,j=0;i<xyz.length;i+=3,j+=5){
        const x=xyz[i],y=xyz[i+1],z=xyz[i+2],vz=-sy*x+cy*z;
        v[j]=ox+scale*(cy*x+sy*z);v[j+1]=oy-scale*(cp*y-sp*vz);v[j+2]=sp*y+cp*vz;
        const nx=nrm[i]/32767,ny=nrm[i+1]/32767,nz=nrm[i+2]/32767,rz=-sy*nx+cy*nz;
        const vx=cy*nx+sy*nz, vy=cp*ny-sp*rz, vzNormal=sp*ny+cp*rz;
        v[j+3]=lighting(vx,vy,vzNormal);
        v[j+4]=reflection(vx,vy,vzNormal);
      }
      for(let i=0;i<tri.length;i+=3){
        const a=tri[i]*5,b=tri[i+1]*5,c=tri[i+2]*5,ax=v[a],ay=v[a+1],bx=v[b],by=v[b+1],cx2=v[c],cy2=v[c+1];
        const ux=bx-ax,uy=by-ay,vx=cx2-ax,vy=cy2-ay,det=ux*vy-uy*vx;
        if(Math.abs(det)<1e-10)continue;
        const minX=Math.max(0,Math.ceil(Math.min(ax,bx,cx2)-.5)),maxX=Math.min(w-1,Math.floor(Math.max(ax,bx,cx2)-.5));
        const minY=Math.max(0,Math.ceil(Math.min(ay,by,cy2)-.5)),maxY=Math.min(h-1,Math.floor(Math.max(ay,by,cy2)-.5));
        if(minX>maxX||minY>maxY)continue;
        const du=vy/det,dv=-uy/det,udy=-vx/det,vdy=ux/det;
        const dz1=v[b+2]-v[a+2],dz2=v[c+2]-v[a+2],dl1=v[b+3]-v[a+3],dl2=v[c+3]-v[a+3];
        const dh1=v[b+4]-v[a+4],dh2=v[c+4]-v[a+4];
        let rowU=(minX+.5-ax)*du+(minY+.5-ay)*udy,rowV=(minX+.5-ax)*dv+(minY+.5-ay)*vdy;
        for(let y=minY;y<=maxY;y++,rowU+=udy,rowV+=vdy){
          let u=rowU,t=rowV,at=y*w+minX;
          for(let x=minX;x<=maxX;x++,at++,u+=du,t+=dv){
            if(u<0||t<0||u+t>1)continue;
            const depth=v[a+2]+u*dz1+t*dz2;
            if(depth<=zbuf[at])continue;
            if(zbuf[at]===-Infinity)touched++;
            zbuf[at]=depth;
            const l=v[a+3]+u*dl1+t*dl2;
            const highlight=v[a+4]+u*dh1+t*dh2;
            const r=Math.min(255,color[0]*l+highlight)|0,g=Math.min(255,color[1]*l+highlight)|0,bl=Math.min(255,color[2]*l+highlight)|0;
            pixels[at]=(255<<24)|(bl<<16)|(g<<8)|r;
            if(ids)ids[at]=p.index+1;
          }
        }
      }
    }
    if(outline){
      // A crease has nearer surfaces on opposing sides. Pairing samples
      // cancels the gradient of a flat, tilted surface and bounds shadow reach.
      const radius=Math.max(1,Math.round(Math.min(w,h)*.008)), reach=radius/scale;
      const diagonal=Math.max(1,Math.round(radius*.7));
      const offsets=[radius,w*radius,diagonal*(w+1),diagonal*(w-1)];
      for(let y=radius;y<h-radius;y++)for(let x=radius;x<w-radius;x++){
        const at=y*w+x,depth=zbuf[at];if(depth===-Infinity)continue;
        let occlusion=0;
        for(let k=0;k<4;k++){
          const off=offsets[k],a=zbuf[at-off]-depth,b=zbuf[at+off]-depth;
          if(Math.abs(a)>3*reach||Math.abs(b)>3*reach)continue;
          occlusion+=Math.max(0,Math.min(1,(a+b)/reach-.07));
        }
        if(occlusion>0){const i=at*4,light=1-.083*occlusion;rgba[i]*=light;rgba[i+1]*=light;rgba[i+2]*=light}
      }
    }
    return {rgba,ids,touched};
  }
  return {labels,colors,attach,inView,views,frame,raster,category,material};
})();
if (typeof module!=='undefined' && module.exports) module.exports=MRGeometry;
