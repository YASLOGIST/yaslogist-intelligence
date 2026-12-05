const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');

const readme=readFileSync('README.md','utf8');
const workflow=readFileSync('.github/workflows/kinetic-readme.yml','utf8');
const branch='automation/intelligence-readme-assets';
const origin='https://raw.githubusercontent.com/YASLOGIST/yaslogist-intelligence/'+branch+'/assets/';
assert.ok(readme.includes(origin+'github-contribution-grid-snake-dark.svg'));
for(const name of ['quality.json','surface.json','site-latency.json']){
 const url=origin+'readme-telemetry/'+name;
 assert.ok(readme.includes(url),'Missing actual latest badge link: '+name);
 assert.ok(readme.includes(url.replaceAll(':','%3A').replaceAll('/','%2F')),'Missing Shields branch url: '+name);
}
assert.ok(!readme.includes('main%2Fassets%2Freadme-telemetry%2F'),'README badges must not read stale main copy');
assert.match(workflow,/if: github\.ref == 'refs\/heads\/main'/);
assert.ok(workflow.includes('git worktree add --detach'));
assert.ok(workflow.includes('git fetch origin "refs/heads/$branch:refs/remotes/origin/$branch"'));
assert.ok(workflow.includes('push origin "HEAD:refs/heads/$branch"'));
assert.ok(!workflow.includes('git push origin "HEAD:$BRANCH"'));
assert.ok(!workflow.includes('--force'),'Generated data must be fast-forward-only');
console.log('PASS: intelligence README updates are isolated from production source');
