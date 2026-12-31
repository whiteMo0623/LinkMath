import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const out='public/runtime/';
fs.mkdirSync(out,{recursive:true});
const deploy = process.env.LINKMATH_PUBLISH === 'true';
const version=JSON.parse(fs.readFileSync('../package.json')).version;
const repo='whiteMo0623/LinkMath';
const movie='LinkMath-1080p60.mp4';
const hash = path => createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const gh=(...args)=>execFileSync('gh',args,{encoding:'utf8',maxBuffer:2e6});
let tag='v'+version;
let file='LinkMath-macOS-'+tag+'-arm64.zip';
let meta={tag,file,bytes:0,sha:'',date:'',film:false};
if(deploy){
  const latest=JSON.parse(gh('api','repos/'+repo+'/releases/latest'));
  tag=latest.tag_name;
  if(!/^v[0-9]+\.[0-9]+\.[0-9]+$/.test(tag))throw Error('Invalid release');
  file='LinkMath-macOS-'+tag+'-arm64.zip';
  const find=name=>latest.assets.find(a=>a.name===name);
  const zip=find(file);
  if(!zip || !find(file+'.sha256')) throw Error('Missing arm64 package');
  const sha=gh('release','download',tag,'-R',repo,'-p',file+'.sha256','-O','-').trim().split(/\s+/)[0];
  if(!/^[a-f0-9]{64}$/.test(sha)||zip.digest!=='sha256:'+sha)throw Error('Checksum mismatch');
  meta={tag,file,bytes:zip.size,sha,date:latest.published_at.slice(0,10),film:true};
  const film=JSON.parse(gh('api','repos/'+repo+'/releases/tags/v2.0.0'));
  gh('release','download','v2.0.0','-R',repo,'-p',movie,'-D',out,'--clobber');
  if('sha256:'+hash(out+movie)!==film.assets.find(a=>a.name===movie)?.digest)throw Error('Film checksum mismatch');
}else{
  if(fs.existsSync('../dist/'+file)){
    meta.sha=hash('../dist/'+file);meta.bytes=fs.statSync('../dist/'+file).size;
  }
  if(fs.existsSync('../film/release/'+movie)){
    fs.copyFileSync('../film/release/'+movie,out+movie);
    meta.film=true;
  }
}
fs.writeFileSync(out+'release.json',JSON.stringify(meta));
for (const name of ['mathlive.min.js','MathLive-LICENSE.txt','KaTeX-LICENSE.txt','fonts']) {
  fs.cpSync('../src/web/'+name, out+name, {recursive:true});
}
fs.copyFileSync('../macos/AppIcon.svg',out+'icon.svg');
fs.copyFileSync('../assets/branding/preview.jpg',out+'poster.jpg');
fs.copyFileSync('../assets/screenshots/editor.png',out+'editor.png');
const captions=fs.readFileSync('../film/release/LinkMath.zh-Hans.srt','utf8').replace(/(\d\d:\d\d:\d\d),(\d+)/g,'$1.$2');
fs.writeFileSync(out+'zh.vtt','WEBVTT\n\n'+captions);
