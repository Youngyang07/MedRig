(() => {
  const get = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const courseId = params.get('course');
  const course = Object.hasOwn(MedRigCourses, courseId) ? MedRigCourses[courseId] : null;
  const text = (tag, value) => Object.assign(document.createElement(tag), {textContent: value});
  const courseUrl = id => 'index.html?' + new URLSearchParams({course: id});

  function arrow() {
    const el = text('span', '→');
    el.className = 'arrow';
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  function directory() {
    for (const [id, info] of Object.entries(MedRigCourses)) {
      const link = document.createElement('a');
      link.href = courseUrl(id);
      const total = MedRigLessons.filter(lesson => lesson.course === id).length;
      const count = text('span', total + ' lessons');
      count.className = 'row-count';
      link.append(text('strong', info.name), text('span', info.focus), count, arrow());
      const item = document.createElement('li');
      item.append(link);
      get('course-list').append(item);
    }
  }

  function lessonLink(lesson) {
    const link = document.createElement('a');
    if (lesson.atlasTopic) {
      const query = new URLSearchParams({course: courseId, topic: lesson.atlasTopic});
      link.href = 'MedRig-Atlas.html?' + query;
    } else {
      link.href = courseUrl(courseId) + '&lesson=' + encodeURIComponent(lesson.id);
    }
    link.append(text('span', lesson.title), arrow());
    return link;
  }

  function showCourse(lessons) {
    document.title = course.name + ' lessons · MedRig';
    get('course-page').hidden = false;
    get('course-title').textContent = course.name;
    get('course-focus').textContent = course.focus;
    const search = get('lesson-search');
    function filter() {
      const query = search.value.trim().toLowerCase();
      const groups = new Map();
      const matches = lessons.filter(lesson =>
        [lesson.title, lesson.section, lesson.keywords].join(' ').toLowerCase().includes(query)
      );
      for (const lesson of matches) {
        if (!groups.has(lesson.section)) groups.set(lesson.section, []);
        groups.get(lesson.section).push(lesson);
      }
      const list = get('lesson-list');
      list.replaceChildren();
      get('lesson-count').textContent = matches.length + (matches.length === 1 ? ' lesson' : ' lessons');
      if (!matches.length) list.append(text('p', 'No lessons match this search in ' + course.name + '.'));
      for (const [heading, entries] of groups) {
        const group = document.createElement('details');
        group.className = 'lesson-group';
        group.open = Boolean(query) || lessons.length <= 12 || groups.size === 1 || heading === 'Guided atlas lessons';
        const summary = document.createElement('summary');
        summary.append(text('h2', heading), text('small', String(entries.length)));
        const links = document.createElement('ul');
        for (const entry of entries) {
          const item = document.createElement('li');
          item.append(lessonLink(entry));
          links.append(item);
        }
        group.append(summary, links);
        list.append(group);
      }
    }
    search.addEventListener('input', filter);
    filter();
  }

  function showLesson(lesson) {
    document.title = lesson.title + ' · ' + course.name + ' · MedRig';
    get('reader').hidden = false;
    get('back-to-course').href = courseUrl(courseId);
    get('back-to-course').textContent = '← ' + course.name + ' lessons';
    get('lesson-section').textContent = lesson.section;
    get('lesson-title').textContent = lesson.title;
    get('lesson-content').replaceChildren(...lesson.body());
    for (const frame of get('lesson-content').querySelectorAll('iframe')) {
      frame.addEventListener('load', () => {
        // Local file previews may isolate the frame. Its own scrolling still works.
        const body = frame.contentDocument?.body;
        if (!body) return;
        new ResizeObserver(() => {
          frame.style.height = Math.ceil(body.getBoundingClientRect().height) + 'px';
        }).observe(body);
      });
    }
  }

  function notice(message) {
    get('route-notice').textContent = message;
    get('route-notice').hidden = false;
  }

  if (!course) {
    if (courseId) notice('Course unavailable. Choose a course below.');
    directory();
    return;
  }

  get('directory').hidden = true;
  get('atlas-link').href = 'MedRig-Atlas.html?' + new URLSearchParams({course: courseId});
  const lessons = MedRigLessons.filter(lesson => lesson.course === courseId);
  const selected = lessons.find(lesson => lesson.id === params.get('lesson'));
  if (selected?.atlasTopic) {
    location.replace(lessonLink(selected).href);
  } else if (selected) {
    showLesson(selected);
    get('atlas-link').href += '&lesson=' + encodeURIComponent(selected.id);
  } else {
    if (params.has('lesson')) notice('Lesson unavailable in ' + course.name + '. Choose a lesson below.');
    showCourse(lessons);
  }
})();
