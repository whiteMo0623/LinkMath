import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
const files=fs.readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('.html'));
assert.equal(files.length,13);
const release=JSON.parse(fs.readFileSync('dist/runtime/release.json'));
if (process.env.LINKMATH_PUBLISH) {
  assert.match(release.sha,/^[\da-f]{64}$/);
  assert.ok(release.film && release.bytes>0);
}
for (const file of files) {
  const html=fs.readFileSync(path.join('dist',file),'utf8');
  assert.ok(html.includes('lang="'+(file.startsWith('en/')?'en':'zh-CN')+'"'),file);
  assert.ok(html.includes('<title>') && html.includes('name="description"'),file);
  if(file.includes('download/'))assert.ok(html.includes(release.file)&&html.includes(release.sha),file);
  if(!file.includes('sponsor/'))assert.ok(!html.includes('support/wechat.png'),file);
  for(const [,link] of html.matchAll(/\s(?:src|href|poster)="([^"]+)"/g)){
    if(!link.startsWith('/'))continue;
    assert.ok(link.startsWith('/LinkMath/'),link);
    const [route,hash]=link.slice('/LinkMath/'.length).split('#');
    const target='dist/'+route+(!route||route.endsWith('/')?'index.html':'');
    assert.ok(fs.existsSync(target),file+' => '+target);
    if(hash)assert.ok(fs.readFileSync(target,'utf8').includes('id="'+hash+'"'),link);
  }
}
console.log('Verified',files.length,'pages and local resources for',release.tag);
