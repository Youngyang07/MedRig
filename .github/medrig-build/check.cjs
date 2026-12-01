const fs = require('node:fs');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const vm = require('node:vm');
const path = require('node:path');
const sharp = require('sharp');
const {chromium} = require('playwright-core');
const Model = require('../../anatomy/model.js');
const root = process.cwd();

function rebuildBodyNavigation() {
  const file = 'MedRig-Atlas.html', layout = fs.readFileSync('atlas/layout.html', 'utf8');
  const code = fs.readFileSync('atlas/app.js', 'utf8');
  const prior = code.replace("    $('organ-library').href='anatomy/index.html?body='+state.sex;\n", '');
  const nav = /<nav class="rooms" aria-label="Main navigation">[\s\S]*?<\/nav>/;
  const fresh = layout.match(nav)[0];
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(fresh.includes('id="organ-library"'));
  assert.notEqual(code, prior);
  assert.equal(html.split(prior).length, 2);
  const result = html.replace(nav, () => fresh).replace(prior, () => code);
  assert.ok(result.includes(fresh) && result.includes(code));
  fs.writeFileSync(file, result);
}

async function verifyFiles() {
  const catalog = vm.runInNewContext(fs.readFileSync('anatomy/catalog.js', 'utf8') + '\nMedRigOrgans;');
  const members = JSON.parse(fs.readFileSync('anatomy/membership.json')).organs;
  const expected = JSON.parse(fs.readFileSync('.github/medrig-build/models.json'));
  assert.equal(catalog.length, Object.keys(expected).length);
  for (const sex of ['female', 'male']) {
    const entries = catalog.filter(e => e.sex === sex);
    assert.equal(entries.length, members.filter(e => e[sex]).length);
    assert.equal(entries.length, sex === 'female' ? 58 : 64);
    for (const entry of entries) {
      const stem = 'anatomy/' + sex + '/' + entry.id;
      const bytes = fs.readFileSync(stem + '.glb');
      const hash = crypto.createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
      assert.equal(hash, expected[stem + '.glb'], stem + ' GLB differs from the validated export');
      const glb = Model.read(bytes), surfaces = Model.surfaces(glb);
      assert.equal(glb.doc.extras.reference, sex);
      assert.equal(glb.doc.extras.organ, entry.name);
      assert.equal(surfaces.length, entry.surfaces);
      assert.ok(surfaces.every(p => typeof p.group === 'string' && p.faces.length > 0));
      assert.equal(surfaces.reduce((sum, p) => sum + p.faces.length / 3, 0), entry.triangles);
      const file = sharp(stem + '.png'), metadata = await file.metadata();
      assert.deepEqual([metadata.format, metadata.width, metadata.height, metadata.hasAlpha], ['png', 1920, 1920, true]);
      const channel = (await file.stats()).channels[3];
      assert.ok(channel.min === 0 && channel.max === 255 && channel.mean > 0, stem + ' is blank');
    }
    console.log('Verified ' + entries.length + ' models and PNGs for ' + sex);
  }
}

async function verifyBrowser() {
  const server = require('node:http').createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const filename = path.resolve(root, '.' + (url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname));
    if (!filename.startsWith(root + path.sep) || !fs.existsSync(filename)) {res.writeHead(404).end();return;}
    const type = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.png':'image/png','.webp':'image/webp'}[path.extname(filename)];
    res.writeHead(200, {'Content-Type':type || 'application/octet-stream'});
    fs.createReadStream(filename).on('error', () => res.destroy()).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome', headless: true,
      args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader']});
    const page = await browser.newPage();
    const errors = [];page.on('pageerror', error => errors.push(error.message));
    const ready = () => page.waitForFunction(() => document.getElementById('stage-status')?.textContent.includes('Drag to rotate'));
    await page.goto(url + '/?room=anatomy&body=female&organ=uterus');await ready();
    assert.equal(await page.locator('#model-title').innerText(), 'Uterus');
    assert.ok(await page.locator('#structure option').count() > 1);
    await page.selectOption('#structure', '0');
    assert.ok((await page.locator('#metrics').innerText()).includes('HRAF'));
    await page.click('#male');await ready();
    await page.fill('#search', 'prostate');await page.locator('#items button').click();await ready();
    assert.equal(await page.locator('#model-title').innerText(), 'Prostate');
    assert.match(await page.locator('#body-atlas').getAttribute('href'), /MedRig-Atlas\.html\?body=male/);
    const glb = await page.request.get(url + '/anatomy/male/prostate.glb');
    assert.equal((await glb.body()).subarray(0,4).toString(), 'glTF');
    await page.selectOption('#orientation', 'posterior');await page.click('#fit');
    await page.goto(url + '/index.html');assert.equal(await page.locator('#course-list li').count(), 5);
    await page.locator('nav a[href="anatomy/index.html"]').click();await ready();
    assert.equal(await page.locator('#model-title').innerText(), 'Heart');
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const software = await browser.newPage();
    await software.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(kind, ...args) {return kind === 'webgl2' ? null : get.call(this, kind, ...args);};
    });
    await software.goto(url + '/anatomy/index.html?body=male&organ=prostate');
    await software.waitForFunction(() => !document.querySelector('#software').hidden && document.querySelector('#stage-status').textContent.includes('Drag to rotate'));
    assert.ok(await software.locator('#software').evaluate(c => c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((x,i) => i%4===3 && x>0)));
    assert.deepEqual(errors, []);
    console.log('Verified both references, catalog navigation, source-surface isolation, downloads, mobile layout and software rendering.');
  } finally {
    if (browser) await browser.close();
    server.closeAllConnections();await new Promise(resolve => server.close(resolve));
  }
}
(async () => {rebuildBodyNavigation();await verifyFiles();await verifyBrowser();})().catch(e => {console.error(e);process.exitCode = 1;});
