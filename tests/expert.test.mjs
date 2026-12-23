// Expert extension tests
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { Library, rank, diagnosticQuery } from '../lib/expert/library.js';

test('Only skill documents and declared plugin knowledge are searchable. Changes invalidate IDs', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'expert-src-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function put(name, content) {
    const path = join(root, name);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
  const skill =
    '---\nname: tensor-loader\ndescription: >-\n  Warpgroup swizzle\n  descriptor shapes\n---\nRead this first.';
  put('local/one/SKILL.md', skill);
  put('local/one/private.md', 'private-excluded-content');
  put('local/two/SKILL.md', '---\nname: optout\ndisable-model-invocation: true\n---\nprivate-excluded-content');
  put('local/three/README.md', 'private-excluded-content');
  if (process.platform !== 'win32')
    symlinkSync(join(root, 'local/one/SKILL.md'), join(root, 'local/three/SKILL.md'));
  put('package/package.json', '{"name":"random-package"}');
  put('package/README.md', 'private-excluded-content');
  put('demo/plugin.json', '{"name":"layout-plugin"}');
  put('demo/README.md', 'Layout reference');
  put('demo/skills/gemm/SKILL.md', skill.replace('tensor-loader', 'tensor-gemm'));
  put('profile/package.json', '{"dependencies":{"registered":"1"}}');
  put('profile/node_modules/registered/package.json', '{"name":"registered","dsh":{"bundle":{}}}');
  put('profile/node_modules/registered/README.md', 'Profile plugin reference');
  const lib = new Library({
    skills: [join(root, 'local')],
    plugins: [join(root, 'demo'), join(root, 'package')],
    profile: join(root, 'profile'),
  });
  const entries = await lib.load();
  assert.equal(entries.length, 4);
  assert.doesNotMatch(JSON.stringify(entries), /private-excluded-content/);
  const best = rank(entries, 'tensor-loader')[0].entry;
  assert.match(best.description, /swizzle descriptor/);
  assert.equal(best.name, 'tensor-loader');
  assert.equal(rank(entries, 'tensor-gemm')[0].entry.source, 'plugin:layout-plugin');
  assert.deepEqual(rank(entries, 'why is this not working'), []);
  put('local/one/SKILL.md', skill + ' changed');
  assert.equal(
    (await lib.load(true)).some((x) => x.id === best.id),
    false,
  );
});

test('A traceback cannot load a deployment skill from incidental manifest and directory matches', () => {
  const trace = `[stderr]
Traceback (most recent call last):
  File "<stdin>", line 65, in <module>
KeyError: '2104'
wc: manifest.md: open: No such file or directory
head: manifest.md: No such file or directory
[exit code: 1]`;
  const unrelated = {name:'trtllm-test-script-builder', description:'Write a manifest in the output directory', body:'line module call head open last KeyError'};
  const relevant = {name:'python-diagnostics', description:'Diagnose KeyError', body:''};
  const query = diagnosticQuery(trace);
  assert.equal(query, 'keyerror');
  assert.deepEqual(rank([unrelated, relevant], query, true).filter(x=>x.confident).map(x=>x.entry), [relevant]);
  assert.equal(rank([unrelated], diagnosticQuery('manifest.md: No such file or directory'), true).some(x=>x.confident), false);
});

test('Patch mismatches do not use the rejected source as a diagnostic', () => {
  assert.equal(diagnosticQuery('cannot patch "notes.md": hunk at patch line 3 (oldLines) does not match — CuTe SM90 GMMA'), '');
  assert.equal(diagnosticQuery('apply_patch verification failed: Failed to find expected lines in kernel.cpp: WGMMA TMA'), '');
  assert.equal(diagnosticQuery('novacore tile shape'), 'novacore tile shape');
});

test('A failing status probe cannot turn stdout filenames into a skill query', () => {
  const listing = '--- core mtimes ---\nDec 22 2026 63258 hopper_kb/03_ptx_isa_hopper.md\ntriton-kernels.py';
  assert.equal(diagnosticQuery(listing + '\n[exit code: 1]', true), '');
  assert.equal(diagnosticQuery(listing + '\n[stderr]\nnovacore tile shape\n[exit code: 1]', true), 'novacore tile shape');
  assert.equal(diagnosticQuery(listing + '\nptxas fatal: invalid register\n[exit code: 1]', true), 'ptxas fatal invalid register');
});
