// Pointer, touch and keyboard orbit controls for both MedRig anatomy viewers.
function medRigOrbit(viewport, renderer, {ready, draw, rotated, fit, pick}) {
  const pointers = new Map();
  let drag = null;
  const limitZoom = value => Math.min(24, Math.max(.14, value));
  const limitPitch = value => Math.min(1.52, Math.max(-1.52, value));
  function zoom(factor) {
    if (!ready()) return;
    renderer.zoom = limitZoom(renderer.zoom * factor);
    draw();
  }
  function gesture() {
    const points = [...pointers.values()];
    return {x: points.reduce((n, p) => n + p.x, 0) / points.length,
      y: points.reduce((n, p) => n + p.y, 0) / points.length,
      dist: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0};
  }
  function start(pan, moved) {
    drag = {...gesture(), yaw: renderer.yaw, pitch: renderer.pitch, zoom: renderer.zoom,
      panX: renderer.panX, panY: renderer.panY, pan, moved};
  }
  viewport.onpointerdown = e => {
    if (!ready()) return;
    viewport.focus({preventScroll: true});
    viewport.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
    start(e.shiftKey || e.button === 2, pointers.size > 1);
  };
  viewport.onpointermove = e => {
    if (!ready() || !drag || !pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
    const g = gesture(), dx = g.x - drag.x, dy = g.y - drag.y;
    if (Math.hypot(dx, dy) > 3) drag.moved = true;
    if (pointers.size > 1 || drag.pan) {
      renderer.panX = drag.panX + dx / viewport.clientWidth;
      renderer.panY = drag.panY + dy / viewport.clientHeight;
      if (g.dist && drag.dist) renderer.zoom = limitZoom(drag.zoom * g.dist / drag.dist);
    } else if (drag.moved) {
      renderer.yaw = drag.yaw + dx * .009; renderer.pitch = limitPitch(drag.pitch + dy * .009);
      rotated();
    }
    if (drag.moved) draw(true);
  };
  function end(e, cancel) {
    if (!pointers.has(e.pointerId)) return;
    if (!cancel && ready() && pointers.size === 1 && drag && !drag.moved && !drag.pan) {
      const index = renderer.pick(e.clientX, e.clientY);
      if (index >= 0) pick(index);
    }
    pointers.delete(e.pointerId);
    if (pointers.size) start(false, true); else drag = null;
    draw();
  }
  viewport.onpointerup = e => end(e, false);
  viewport.onpointercancel = viewport.onlostpointercapture = e => end(e, true);
  viewport.oncontextmenu = e => e.preventDefault();
  viewport.addEventListener('wheel', e => {
    if (!ready()) return;
    e.preventDefault(); zoom(Math.exp(-Math.max(-300, Math.min(300, e.deltaY)) * .002));
  }, {passive: false});
  viewport.onkeydown = e => {
    if (!ready() || e.altKey || e.metaKey || e.ctrlKey) return;
    const move = {ArrowLeft: [-.17, 0], ArrowRight: [.17, 0], ArrowUp: [0, -.14], ArrowDown: [0, .14]}[e.key];
    if (move) {
      e.preventDefault();renderer.yaw += move[0];renderer.pitch = limitPitch(renderer.pitch + move[1]);rotated();draw();
    } else if (['+', '=', '-', 'Home'].includes(e.key)) {
      e.preventDefault(); if (e.key === 'Home') fit(); else zoom(e.key === '-' ? 1 / 1.2 : 1.2);
    }
  };
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => draw()).observe(viewport);
  else window.addEventListener('resize', () => draw());
  return zoom;
}
