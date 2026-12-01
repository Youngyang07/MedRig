const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = file => readFileSync(path.join(__dirname, '..', 'atlas', file), 'utf8');

test('every lesson has one course home, including each guided 3D lesson', () => {
  const scripts = ['courses.js', 'physiology-data.js', 'curriculum.js'].map(source);
  const {courses, lessons} = vm.runInNewContext(scripts.join('\n') + '\n({ courses: MedRigCourses, lessons: MedRigLessons })');
  assert.deepEqual(Object.keys(courses), ['mbbs', 'biochemistry', 'genetics', 'biotechnology', 'nursing']);
  const ids = new Set();
  const guides = new Set();
  for (const lesson of lessons) {
    assert.ok(Object.hasOwn(courses, lesson.course), lesson.title);
    assert.ok(lesson.id && !ids.has(lesson.id), 'Duplicate or empty lesson ID for ' + lesson.title);
    ids.add(lesson.id);
    if (lesson.atlasTopic) {
      assert.equal(courses[lesson.course].guides[lesson.atlasTopic], lesson.title);
      assert.ok(!guides.has(lesson.atlasTopic), 'Repeated guided topic ' + lesson.atlasTopic);
      guides.add(lesson.atlasTopic);
    } else {
      assert.equal(typeof lesson.body, 'function', lesson.title);
    }
  }
  for (const id of Object.keys(courses)) assert.ok(lessons.some(lesson => lesson.course === id), id);
});

test('former study-room bookmarks resolve to their course or requested anatomy view', () => {
  const base = 'https://example.org/MedRig/';
  for (const [from, to] of [
    ['MedRig-Study-Room.html?room=study&body=female', 'index.html'],
    ['MedRig-Study-Room.html?room=study&topic=genetics', 'MedRig-Atlas.html?topic=genetics'],
    ['MedRig-Study-Room.html?room=atlas&body=male&part=sample', 'MedRig-Atlas.html?body=male&part=sample'],
    ['MedRig-Study-Room.html#physiology', 'index.html?course=mbbs'],
    ['MedRig-Study-Room.html#division', 'index.html?course=genetics'],
    ['MedRig-Study-Room.html#science-lab', 'index.html'],
    ['female.html#whole', 'MedRig-Atlas.html?body=female&system=whole'],
    ['Your-MedRig-Atlas.html', 'MedRig-Atlas.html?body=male'],
    ['index.html?room=anatomy&body=male&organ=heart', 'anatomy/index.html?body=male&organ=heart'],
    ['index.html#anatomy', 'anatomy/index.html'],
    ['female.html?organ=uterus', 'anatomy/index.html?organ=uterus&body=female']
  ]) {
    let target;
    const location = {href: new URL(from, base).href, replace: href => {target = href}};
    const frame = {};
    vm.runInNewContext(source('entry.js'), {URL, location, window: {self: frame, top: frame}});
    assert.equal(target, new URL(to, base).href, from);
  }
});
