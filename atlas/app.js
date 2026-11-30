(() => {
  'use strict';
  const $=id=>document.getElementById(id), G=MRGeometry;
  const params=new URLSearchParams(location.search), hashes=location.hash.toLowerCase();
  const state={sex:params.get('body')==='male'?'male':'female',
    room:params.get('room')==='atlas'||hashes==='#whole'?'atlas':'study',topic:params.get('topic')||'survey',
    layer:params.get('system')||'overview',chosen:-1,solo:false,filter:'all',query:'',page:0};
  const renderer=new MedRigRenderer($('gpu'),$('software')), indexes={},art={},pageSize=12;
  const format=n=>n.toLocaleString('en-US'), refName=()=>state.sex==='female'?'Female':'Male';
  let parts=[],topics={},loaded=false,generation=0,sceneParts=[],queue=0,fastRequest=false,initialId=params.get('part');
  const poses={anterior:[0,0],posterior:[Math.PI,0],left:[-Math.PI/2,0],right:[Math.PI/2,0],oblique:[-.42,.12]};
  const coreAnchors={
    skeletal:['Sternum','Body of sternum','Sacrum','Left femur','Femur (left)','Left humerus'],
    respiratory:['Trachea','Left main bronchus','Right main bronchus','Right main bronchus proper'],
    urinary:['Left kidney','Renal pelvis (left)','Left ureter','Urinary bladder','Trigone of urinary bladder'],
    nervous:['Right optic nerve','Optic chiasm','Tentorium cerebelli'],digestive:['Stomach','Gallbladder','Rectum'],
    reproductive:['Left ovary','Body of uterus','Cervix','Vagina','Left testis','Left epididymis','Prostate'],
    overview:['Sternum','Body of sternum','Trachea','Left ureter','Body of uterus','Prostate']
  };
  function optionList(el,items,value){
    el.replaceChildren(...items.map(([v,t])=>new Option(t,v)));el.value=value;
  }
  function readIndex(sex){
    if(!indexes[sex]){
      indexes[sex]=JSON.parse($('index-'+sex).textContent).map((row,index)=>({
        ...row,index,group:G.category(row),search:[row.name,row.id,row.conceptId].join(' ').toLowerCase()
      }));
      art[sex]=JSON.parse($('art-'+sex).textContent);
    }
    return indexes[sex];
  }
  function updateAddress(){
    const url=new URL(location.href);
    for(const [k,v] of Object.entries({room:state.room,body:state.sex,topic:state.room==='study'&&state.topic!=='survey'?state.topic:null,system:state.layer!=='overview'?state.layer:null,part:state.solo?parts[state.chosen]?.id:null})){
      if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
    }
    url.hash='';
    try{history.replaceState(null,'',url)}catch{}
  }
  function gallery(reset=false){
    if(reset)state.page=0;
    const terms=state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list=parts.filter(p=>(state.filter==='all'||G.inView(p,state.filter))&&terms.every(t=>p.search.includes(t)));
    const pages=Math.max(1,Math.ceil(list.length/pageSize));
    state.page=Math.min(state.page,pages-1);
    const start=state.page*pageSize, showing=list.slice(start,start+pageSize);
    const cards=showing.map(p=>{
      const el=document.createElement('button');el.className='tile';el.dataset.mesh=p.id;
      el.setAttribute('aria-label',p.name+' · '+p.id+' · isolate in 3D');
      el.setAttribute('aria-pressed',String(p.index===state.chosen));
      const img=document.createElement('span');img.className='thumb';img.setAttribute('aria-hidden','true');
      const slot=p.index%64;
      img.style.backgroundImage='url("'+art[state.sex].sheets[Math.floor(p.index/64)]+'")';
      img.style.backgroundPosition=(slot%8)*100/7+'% '+Math.floor(slot/8)*100/7+'%';
      const copy=document.createElement('span');copy.className='cardcopy';
      const name=document.createElement('strong'),id=document.createElement('small');name.textContent=p.name;id.textContent=p.id;
      copy.append(name,id);el.append(img,copy);el.onclick=()=>focus(p.index,true,true);return el;
    });
    $('cards').replaceChildren(...cards);$('empty').hidden=!!list.length;
    $('gallery-count').textContent=format(list.length)+' of '+format(parts.length)+' '+state.sex+' mesh entries';
    $('page-number').textContent=list.length?'Page '+(state.page+1)+' of '+pages:'0 results';
    $('previous').disabled=state.page===0||!list.length;$('next').disabled=state.page>=pages-1||!list.length;
  }
  function schedule(fast=false){
    fastRequest=fast;
    if(queue)return;
    queue=requestAnimationFrame(()=>{queue=0;if(loaded)renderer.draw(undefined,undefined,fastRequest)});
  }
  function make(tag,text,css){const el=document.createElement(tag);el.textContent=text;if(css)el.className=css;return el}
  let practiceUnit;
  function lesson(){
    const studying=state.room==='study',unit=topics[state.topic],guided=studying&&state.topic!=='survey';
    $('nav-study').toggleAttribute('aria-current',studying);$('nav-atlas').toggleAttribute('aria-current',!studying);
    $(studying?'nav-study':'nav-atlas').setAttribute('aria-current','page');
    $('room-title').textContent=studying?'Study Room':'Anatomy atlas';
    $('room-deck').textContent=studying?'Study a body system, then isolate its structures in 3D.':'Explore each reference body by system, surface or structure.';
    $('study-controls').hidden=!studying;$('atlas-controls').hidden=studying;$('schematics').hidden=!studying;
    $('question-field').hidden=!guided;$('quiz').hidden=!guided;
    const copy=$('lesson-text');copy.replaceChildren();
    if(studying&&!guided){
      copy.append(make('p','Choose a guided lesson to explore its landmarks and practice questions.'));
      copy.append(make('p','Choose a system beneath the model. Select a landmark or a card in the structure index to study it in isolation. Use Show context to put it back in place.'));
    }
    if(guided){
      if(unit.heading)copy.append(make('h3',unit.heading));
      copy.append(make('p',unit.intro));if(unit.route)copy.append(make('p',unit.route,'route'));
      const picker=$('question-number');
      if(practiceUnit!==unit){
        optionList(picker,unit.levels.map((_,i)=>[String(i),'Question '+(i+1)+' of '+unit.levels.length]),'0');
        practiceUnit=unit;
      }
      const [focusText,q,answer,b,c,why]=unit.levels[picker.selectedIndex];
      copy.append(make('p',focusText));
      const a=make('a','Read more about this lesson','reading');a.href=unit.reading;a.target='_blank';a.rel='noopener';copy.append(a);
      $('quiz-q').textContent=q;$('quiz-response').textContent='';
      const opts=[answer,b,c],shift=(Object.keys(topics).indexOf(state.topic)+picker.selectedIndex)%3;
      $('quiz-options').replaceChildren(...opts.slice(shift).concat(opts.slice(0,shift)).map(label=>{
        const el=make('button',label);el.setAttribute('aria-pressed','false');
        el.onclick=()=>{for(const v of $('quiz-options').children)v.setAttribute('aria-pressed',String(v===el));
          $('quiz-response').textContent=(label===answer?'Correct. ':'The answer is '+answer+'. ')+why};
        return el;
      }));
    }
    $('coverage').textContent=state.sex==='female'?'The female reference includes the body surface, selected organs, breast and pelvic anatomy, plus supplementary bones and lower-limb muscles. The pregnancy reference opens separately.':'The adult male BodyParts3D reference includes the body surface, skeleton, muscles, vessels, nerves and organ surfaces.';
    const stats=[['Mesh entries',format(parts.length)],['Triangles',format(parts.reduce((n,p)=>n+p.indexCount/3,0))]];
    $('stats').replaceChildren(...stats.map(([k,v])=>{const row=document.createElement('div');row.append(make('dt',k),make('dd',v));return row}));
    let candidates=guided?unit.anchors:(coreAnchors[state.layer]||[]);
    let anchors=candidates.map(name=>parts.find(p=>p.name===name&&G.inView(p,state.layer))).filter(Boolean);
    if(!anchors.length){
      const used=new Set();anchors=parts.filter(p=>G.inView(p,state.layer)).sort((a,b)=>b.indexCount-a.indexCount).filter(p=>{if(used.has(p.name))return false;used.add(p.name);return true}).slice(0,4);
    }
    $('landmark-title').textContent=guided?'Lesson landmarks':'Landmarks';
    $('landmarks').replaceChildren(...anchors.map(p=>{
      const el=make('button',p.name);el.dataset.mesh=p.id;el.setAttribute('aria-pressed',String(p.index===state.chosen));
      el.onclick=()=>focus(p.index,true,true);return el;
    }));
    document.title='MedRig · '+refName()+' anatomy · '+(studying?'Study Room':'Atlas');
  }
  function setButtons(){
    const selected=parts[state.chosen],solo=state.solo&&selected;
    $('female').setAttribute('aria-pressed',String(state.sex==='female'));$('male').setAttribute('aria-pressed',String(state.sex==='male'));
    $('organ-picker').value=state.layer.startsWith('organ-')?state.layer:'';
    $('reference-label').textContent=refName()+' reference';
    $('view-title').textContent=solo?selected.name:G.labels[state.layer];
    $('selected-name').textContent=selected?selected.name:'Select a surface or a gallery card.';
    let meta='';
    if(selected){
      const source=selected.system==='borrowed'?' · Fitted BodyParts3D surface':selected.system==='donor-muscle'?' · Supplementary lower-limb muscle':'';
      meta=G.labels[selected.group]+' · '+selected.id+source;
      $('selected-meta').title=selected.conceptId;
    }else $('selected-meta').removeAttribute('title');
    $('selected-meta').textContent=meta;
    $('isolate').disabled=!selected||!!solo;$('context').disabled=!solo;
    for(const id of ['save-render','fit','smaller','larger','orientation'])$(id).disabled=!loaded;
    const count=sceneParts.length;
    $('stage-count').textContent=loaded?(solo?'Isolated surface':format(count)+' surfaces')+' · '+renderer.mode:'Loading surfaces…';
    for(const el of document.querySelectorAll('button[data-mesh]'))el.setAttribute('aria-pressed',String(!!selected&&el.dataset.mesh===selected.id));
  }
  function scene(reset=true) {
    if(reset){renderer.zoom=1;renderer.panX=0;renderer.panY=0}
    sceneParts=state.solo&&parts[state.chosen]?[parts[state.chosen]]:parts.filter(p=>G.inView(p,state.layer));
    if(loaded){renderer.scene(sceneParts,state.chosen);schedule()}
    setButtons();updateAddress();
  }
  function focus(i,solo,bring=false){
    const p=parts[i];if(!p)return;
    if(!G.inView(p,state.layer)){state.layer=p.group;state.topic='survey';$('layer').value=state.layer;$('topic').value=state.topic;lesson()}
    state.chosen=i;state.solo=solo;scene(solo);
    if(bring){const box=$('studio').getBoundingClientRect();if(box.top< -75||box.top>innerHeight*.65)$('studio').scrollIntoView({block:'start'})}
  }
  document.addEventListener('medrig-inspect',event=>{
    const {name,body}=event.detail;
    if(state.sex!==body)$(body).click();
    const i=parts.findIndex(part=>part.name===name);
    if(i>=0){setRoom('atlas');focus(i,true,true)}
  });
  let organAvailability;
  function updateOrganPicker(){
    if(!organAvailability){
      organAvailability={};
      for(const body of ['female','male']){
        const rows=JSON.parse($('index-'+body).textContent).map(p=>({...p,group:G.category(p)}));
        for(const key of G.views(rows).filter(key=>key.startsWith('organ-'))){
          (organAvailability[key] ||= []).push(body);
        }
      }
    }
    const entries=Object.entries(organAvailability).sort(([a],[b])=>G.labels[a].localeCompare(G.labels[b]));
    optionList($('organ-picker'),[['','Choose an organ'],...entries.map(([key,bodies])=>[key,G.labels[key]+(bodies.includes(state.sex)?'':' ('+bodies[0]+' reference)')])],state.layer.startsWith('organ-')?state.layer:'');
  }
  $('organ-picker').onchange=()=>{
    const key=$('organ-picker').value;if(!key)return;
    const bodies=organAvailability[key];state.room='atlas';state.topic='survey';state.layer=key;
    state.filter=key;state.query='';state.chosen=-1;state.solo=false;state.page=0;
    if(!bodies.includes(state.sex)){openModel(bodies[0]);return}
    renderer.home();$('orientation').value='anterior';prepareControls();
  };
  function prepareControls(){
    const views=G.views(parts);
    if(!views.includes(state.layer))state.layer='overview';
    if(!topics[state.topic])state.topic='survey';
    if(state.room==='study'&&state.topic!=='survey')state.layer=topics[state.topic].view;
    updateOrganPicker();
    optionList($('layer'),views.map(k=>[k,G.labels[k]]),state.layer);
    optionList($('topic'),Object.entries(topics).map(([k,v])=>[k,v.title]),state.topic);
    if(state.filter!=='all'&&!views.includes(state.filter))state.filter='all';
    const systems=views.filter(k=>!['overview','whole'].includes(k));
    optionList($('index-filter'),[['all','All systems'],...systems.map(k=>[k,G.labels[k]])],state.filter);
    $('search').value=state.query;lesson();gallery();scene();
  }
  async function decode64(str){
    let bytes;
    if(typeof Uint8Array.fromBase64==='function')bytes=Uint8Array.fromBase64(str);
    else{const text=atob(str);bytes=new Uint8Array(text.length);for(let i=0;i<text.length;i++)bytes[i]=text.charCodeAt(i)}
    if(typeof DecompressionStream==='function'){
      try{return await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}catch{}
    }
    const out=window.pako.ungzip(bytes);return out.buffer.slice(out.byteOffset,out.byteOffset+out.byteLength);
  }
  async function openModel(sex){
    const version=++generation;state.sex=sex;loaded=false;renderer.visible=[];renderer.home();$('orientation').value='anterior';
    state.chosen=-1;state.solo=false;state.page=0;
    const metadata=readIndex(sex);parts=metadata;topics=MRStudy.library(sex);
    if(!topics[state.topic]){state.topic='survey';state.layer='overview'}
    if(state.topic!=='survey'&&state.room==='study')state.filter=topics[state.topic].view;
    if(initialId){const selected=parts.find(p=>p.id===initialId);if(selected){state.chosen=selected.index;state.solo=true;
      if(!G.inView(selected,state.layer)){state.layer=selected.group;state.topic='survey'}}initialId=null}
    $('poster').src=art[sex].poster;$('poster').alt='Anterior dissection of the '+sex+' reference model';$('poster').hidden=false;
    $('gpu').style.visibility='hidden';$('software').style.visibility='hidden';$('loading').hidden=false;$('viewport').setAttribute('aria-busy','true');
    $('loading').textContent='Opening the '+sex+' model…';prepareControls();
    try {
      const raw=[],elements=document.querySelectorAll('.packed-'+sex);
      for(let i=0;i<elements.length;i++){
        if(version!==generation)return;
        raw.push(await decode64(elements[i].textContent));
        if(version!==generation)return;
        $('loading').textContent='Opening '+sex+' anatomy · '+Math.round((i+1)/elements.length*100)+'%';
      }
      const model=G.attach(metadata,raw);if(version!==generation)return;
      renderer.load(model);parts=model;loaded=true;scene(false);renderer.draw();
      $('gpu').style.visibility='';$('software').style.visibility='';$('poster').hidden=true;$('loading').hidden=true;
      $('viewport').setAttribute('aria-busy','false');
    }catch(error){
      if(version!==generation)return;loaded=false;$('viewport').setAttribute('aria-busy','false');
      $('loading').textContent='3D could not open. The rendered structure index is available below.';console.error(error);setButtons();
    }
  }
  function setRoom(room){
    state.room=room;
    if(room==='study'&&state.topic!=='survey'&&state.layer!==topics[state.topic].view)state.topic='survey';
    $('topic').value=state.topic;lesson();scene(false);
  }
  $('nav-study').onclick=$('enter-study').onclick=()=>setRoom('study');$('nav-atlas').onclick=()=>setRoom('atlas');
  for(const sex of ['female','male'])$(sex).onclick=()=>{if(state.sex!==sex){state.filter='all';state.query='';openModel(sex)}};
  $('layer').onchange=()=>{state.layer=$('layer').value;if(state.topic!=='survey'&&state.layer!==topics[state.topic].view)state.topic='survey';
    $('topic').value=state.topic;state.chosen=-1;state.solo=false;state.filter=['whole','overview'].includes(state.layer)?'all':state.layer;
    state.query='';$('search').value='';$('index-filter').value=state.filter;gallery(true);lesson();scene()};
  $('topic').onchange=()=>{state.topic=$('topic').value;state.layer=topics[state.topic].view||'overview';state.chosen=-1;state.solo=false;
    state.query='';$('search').value='';state.filter=state.topic==='survey'?'all':state.layer;state.page=0;
    renderer.home();$('orientation').value='anterior';prepareControls()};
  $('question-number').onchange=lesson;
  $('isolate').onclick=()=>focus(state.chosen,true);$('context').onclick=()=>{state.solo=false;scene()};
  $('orientation').onchange=()=>{const pose=poses[$('orientation').value];if(pose){renderer.home(...pose);schedule()}};
  $('fit').onclick=()=>{renderer.home();$('orientation').value='anterior';schedule()};
  function zoom(factor){renderer.zoom=Math.min(24,Math.max(.14,renderer.zoom*factor));schedule()}
  $('larger').onclick=()=>zoom(1.28);$('smaller').onclick=()=>zoom(1/1.28);
  $('save-render').onclick=async()=>{
    if(!loaded)return;const btn=$('save-render');btn.disabled=true;btn.textContent='Rendering…';
    try{await new Promise(resolve=>requestAnimationFrame(resolve));const title=$('view-title').textContent,which=$('orientation').selectedOptions[0].text;
      await renderer.savePNG(title,'MedRig · '+refName()+' reference · '+which,'MedRig-'+state.sex+'-'+(state.solo?parts[state.chosen].id:state.layer)+'-4K.png')}
    catch(err){$('loading').hidden=false;$('loading').textContent=err.message}
    finally{btn.textContent='Save 4K PNG';btn.disabled=!loaded}
  };
  $('index-filter').onchange=()=>{state.filter=$('index-filter').value;gallery(true)};
  $('search').oninput=()=>{state.query=$('search').value;gallery(true)};
  $('previous').onclick=()=>{state.page--;gallery()};$('next').onclick=()=>{state.page++;gallery()};
  $('open-sources').onclick=()=>{$('sources').open=true;$('sources').scrollIntoView({block:'start'});$('sources').querySelector('summary').focus({preventScroll:true})};
  $('schematics').ontoggle=()=>{if($('schematics').open&&!$('schematic-frame').firstChild){
    const iframe=document.createElement('iframe');iframe.title='MedRig teaching schematics';iframe.srcdoc=JSON.parse($('schematic-doc').textContent);$('schematic-frame').append(iframe)
  }};
  const vp=$('viewport'),pointers=new Map();
  let drag=null;
  function gesture(){
    const a=Array.from(pointers.values());
    return {x:a.reduce((s,p)=>s+p.x,0)/a.length,y:a.reduce((s,p)=>s+p.y,0)/a.length,dist:a.length>1?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0};
  }
  function startGesture(pan=false,moved=false){
    const p=gesture();drag={...p,yaw:renderer.yaw,pitch:renderer.pitch,zoom:renderer.zoom,panX:renderer.panX,panY:renderer.panY,pan,moved};
  }
  vp.onpointerdown=e=>{if(!loaded)return;vp.focus({preventScroll:true});vp.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});startGesture(e.shiftKey||e.button===2,pointers.size>1)};
  vp.onpointermove=e=>{
    if(!drag||!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const p=gesture(),dx=p.x-drag.x,dy=p.y-drag.y;if(Math.hypot(dx,dy)>3)drag.moved=true;
    if(pointers.size>1||drag.pan){
      renderer.panX=drag.panX+dx/vp.clientWidth;renderer.panY=drag.panY+dy/vp.clientHeight;
      if(p.dist&&drag.dist)renderer.zoom=Math.max(.14,Math.min(24,drag.zoom*p.dist/drag.dist));
    }else if(drag.moved){
      renderer.yaw=drag.yaw+dx*.009;renderer.pitch=Math.max(-1.52,Math.min(1.52,drag.pitch+dy*.009));$('orientation').value='custom';
    }
    if(drag.moved)schedule(true);
  };
  function endGesture(e,cancel){
    if(!pointers.has(e.pointerId))return;
    if(!cancel&&loaded&&pointers.size===1&&drag&&!drag.moved&&!drag.pan){
      const i=renderer.pick(e.clientX,e.clientY);if(i>=0&&i<parts.length)focus(i,state.solo);
    }
    pointers.delete(e.pointerId);if(pointers.size)startGesture(false,true);else drag=null;schedule();
  }
  vp.onpointerup=e=>endGesture(e,false);vp.onpointercancel=e=>endGesture(e,true);vp.oncontextmenu=e=>e.preventDefault();
  vp.addEventListener('wheel',e=>{if(loaded){e.preventDefault();zoom(Math.exp(-Math.max(-300,Math.min(300,e.deltaY))*.002))}},{passive:false});
  vp.onkeydown=e=>{
    if(!loaded)return;const move={ArrowLeft:[-.17,0],ArrowRight:[.17,0],ArrowUp:[0,-.14],ArrowDown:[0,.14]}[e.key];
    if(move){e.preventDefault();renderer.yaw+=move[0];renderer.pitch=Math.max(-1.52,Math.min(1.52,renderer.pitch+move[1]));$('orientation').value='custom';schedule()}
    else if(['+','=','-','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')$('fit').click();else zoom(e.key==='-'?1/1.2:1.2)}
  };
  if(typeof ResizeObserver==='function')new ResizeObserver(()=>schedule()).observe(vp);else addEventListener('resize',()=>schedule());
  openModel(state.sex);
})();
