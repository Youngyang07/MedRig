// Existing single-reference links open their corresponding high-detail atlas in this project.
// A separately saved legacy page can still run its original embedded viewer.
(() => {
  const from=new URL(location.href);
  if(from.searchParams.has('legacy')||window.top!==window.self)return;
  const target=new URL('../MedRig-Study-Room.html',from);
  target.search=from.search;target.hash=from.hash;
  target.searchParams.set('body',/female\.html$/i.test(from.pathname)?'female':'male');
  if(!target.searchParams.has('room'))target.searchParams.set('room',/study|lesson|atlas/.test(from.hash)?'study':'atlas');
  location.replace(target.href);
})();
