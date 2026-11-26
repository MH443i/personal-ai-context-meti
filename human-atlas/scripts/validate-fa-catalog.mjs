// Catalog completeness check: every UI string in app/i18n.ts must be a
// non-empty Persian string (or function), and the anatomy dictionary in
// app/anatomy-fa.ts must cover at least the major concepts of atlas.json.
import {readFile} from 'node:fs/promises';
import {execSync} from 'node:child_process';
import assert from 'node:assert/strict';

const ts = (p) => execSync(`node --experimental-strip-types -e "
import('./${p}').then(m=>console.log(JSON.stringify(m)))"`, {cwd: new URL('..', import.meta.url), encoding: 'utf8'});

const mod = JSON.parse(ts('app/i18n.ts'));
const fa = mod.fa ?? mod.default ?? mod;
delete fa.__proto__;
for (const [k, v] of Object.entries(fa)) {
  assert.ok(k && (typeof v === 'string' ? v.trim().length > 0 : typeof v === 'function'), `empty i18n key: ${k}`);
  if (typeof v === 'string') assert.ok(/[\u0600-\u06FF]/.test(v), `non-Persian i18n value for ${k}`);
}

const {translateAnatomy} = await import(new URL('../app/anatomy-fa.ts', import.meta.url));
const atlas = JSON.parse(await readFile(new URL('../public/models/atlas.json', import.meta.url), 'utf8'));
const majors = atlas.concepts.filter(c=>c.elements.length>=20);
const covered = majors.filter(c=>translateAnatomy(c.name)!==c.name);
assert.ok(covered.length / majors.length >= 0.7,
  `Persian coverage of major concepts too low: ${covered.length}/${majors.length}`);
console.log(`fa catalog: ${Object.keys(fa).length} UI strings, ${covered.length}/${majors.length} major concepts translated (>=70% required). Passed.`);
