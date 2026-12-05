'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {DATA_FILES,validatePaths}=require('../scripts/check-cti-publish-paths.cjs');

test('CTI publishing is restricted to the five committed JSON contracts',()=>{
  assert.equal(DATA_FILES.size,5);
  assert.equal(validatePaths([]),true);
  assert.equal(validatePaths([...DATA_FILES]),true);
  for(const file of ['index.html','app.js','README.md','data/.env','data/secret.json',
    'data/../sw.js','assets/readme-telemetry/quality.json']){
    assert.throws(()=>validatePaths([file]),/Refusing unexpected generated file/);
  }
});

test('scheduled CTI always passes full CI before explicitly pushing main',()=>{
  const workflow=readFileSync('.github/workflows/update-data.yml','utf8');
  assert.match(workflow,/on:\n\s+schedule:/);
  assert.ok(workflow.includes('run: npm run ci'));
  assert.ok(workflow.includes('if: github.ref == \'refs/heads/main\''));
  assert.ok(workflow.includes('node scripts/check-cti-publish-paths.cjs'));
  assert.ok(workflow.indexOf('run: npm run ci')<workflow.indexOf('git commit -m'));
  assert.ok(workflow.includes('git push origin HEAD:refs/heads/main'));
  assert.ok(!workflow.includes('git pull origin main --rebase'));
  assert.ok(!workflow.includes('git push --force'));
});
