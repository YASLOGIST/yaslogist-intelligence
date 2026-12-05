'use strict';
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');

const DATA_FILES=new Set([
 'data/intel_wire.json',
 'data/middle_east_cves.json',
 'data/target_intensity.json',
 'data/meta.json',
 'data/signal_timeline.json'
]);

function validatePaths(paths){
  assert.ok(Array.isArray(paths),'Expected staged file list');
  for(const path of paths){
    assert.ok(DATA_FILES.has(path),'Refusing unexpected generated file: '+path);
  }
  return true;
}

if(require.main===module){
  const buf=execFileSync('git',['diff','--cached','--name-only','-z']);
  const files=buf.toString('utf8').split('\0').filter(Boolean);
  validatePaths(files);
  console.log('PASS CTI publication allowlist: '+files.length+' staged data files, no code changes');
}
module.exports={DATA_FILES,validatePaths};
