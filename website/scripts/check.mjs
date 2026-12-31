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
  const zhRoute=file.replace(/^en\//,'').replace(/index\.html$/,'');
  if(file!=='404.html'){
    const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    assert.deepEqual(alts.map(m=>m[1]),['zh-CN','en','x-default'],file);
    assert.equal(alts[0][2],'https://whitemo0623.github.io/LinkMath/'+zhRoute,file);
    assert.equal(alts[1][2],'https://whitemo0623.github.io/LinkMath/en/'+zhRoute,file);
    assert.equal(alts[2][2],alts[0][2],file);
  }
  if(file.includes('download/'))assert.ok(html.includes(release.file)&&html.includes(release.sha),file);
  assert.ok(html.includes(file.startsWith('en/')?'Tip the developer':'打赏开发者'),file);
  assert.ok(!html.includes('支持开发'),file);
  if(file.includes('sponsor/')) {
    assert.ok(html.includes('support/wechat.png') && html.includes('support/alipay.jpg'),file);
  }
  if(file.includes('changelog/'))assert.ok(html.includes('/releases/tag/'+release.tag),file);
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
