// Resolve bookmarks from the former study room and the two reference exports.
(() => {
  const source = new URL(location.href);
  const params = source.searchParams;
  if (window.top !== window.self || params.has('legacy')) return;

  const file = source.pathname.split('/').pop().toLowerCase();
  const oldRoom = file === 'medrig-study-room.html';
  const oldModel = ['female.html', 'your-medrig-atlas.html'].includes(file);
  const hash = source.hash.slice(1).toLowerCase();
  if (params.has('organ') || params.get('room') === 'anatomy' || hash === 'anatomy') {
    const target = new URL('anatomy/index.html', source);
    for (const key of ['body', 'organ']) if (params.has(key)) target.searchParams.set(key, params.get(key));
    if (oldModel && !target.searchParams.has('body')) target.searchParams.set('body', file === 'female.html' ? 'female' : 'male');
    location.replace(target.href);
    return;
  }
  const modelState = ['system', 'part'].some(key => params.has(key));
  const guided = params.has('topic') && params.get('topic') !== 'survey';
  // The former science lab spanned three courses, so its bookmark opens the directory.
  const sections = {physiology: 'mbbs', division: 'genetics', 'science-lab': '', 'global-curriculum': ''};
  const librarySection = Object.hasOwn(sections, hash);
  const atlas = !librarySection && (guided || modelState || params.get('room') === 'atlas' ||
    ['whole', 'atlas', 'schematics', 'sources', 'gallery'].includes(hash) ||
    (params.get('room') !== 'study' && (params.has('body') || oldModel && !['study', 'lesson'].includes(hash))));
  if (!oldRoom && !oldModel && !atlas && !params.has('room') && !librarySection) return;

  const target = new URL(atlas ? 'MedRig-Atlas.html' : 'index.html', source);
  if (atlas) {
    for (const key of ['body', 'system', 'part', 'topic', 'course']) {
      if (params.has(key)) target.searchParams.set(key, params.get(key));
    }
    if (oldModel) target.searchParams.set('body', file === 'female.html' ? 'female' : 'male');
    if (hash === 'whole' && !modelState) target.searchParams.set('system', 'whole');
    if (['schematics', 'sources', 'gallery'].includes(hash)) target.hash = hash;
  } else {
    const course = librarySection ? sections[hash] : params.get('course');
    if (course) target.searchParams.set('course', course);
  }
  location.replace(target.href);
})();
