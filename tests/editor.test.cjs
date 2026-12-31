const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = path => fs.readFileSync('src/web/'+path,'utf8');

test('all templates have offline previews', () => {
  const groups = vm.runInNewContext(read('palette.js')+'\n'+read('previews.js')+
    '\nObject.values(groups).flat().map(i=>previews.has(i.preview)&&!!i.latex)');
  assert.equal(groups.length,269);
  assert.ok(groups.every(Boolean));
});
test('ribbon commands and double click are connected', () => {
  const ctx=vm.createContext({});
  vm.runInContext(read('main.js'),ctx);
  for (const [,name] of read('ribbon.xml').matchAll(/(?:onAction|onLoad)="([^"]+)"/g))
    assert.equal(typeof ctx[name],'function');
  assert.equal(typeof ctx.beforeEquationDoubleClick,'function');
});
test('reject protected documents, revisions and changed selections', () => {
  const ctx=vm.createContext({});
  vm.runInContext(read('main.js'),ctx);
  const doc={ProtectionType:-1,FullName:'local.docx'};
  const app={ActiveDocument:doc, Selection:{Range:{Start:0,End:1,Text:'x'},StoryType:1,Type:2}};
  const snap=ctx.getEquationSelection(app,true);
  ctx.assertSameSelection(app,snap);
  for(const key of ['ReadOnly','TrackRevisions']){
    doc[key]=true;assert.throws(()=>ctx.assertSameSelection(app,snap));doc[key]=false;
  }
  app.Selection.Range.Text='y';
  assert.throws(()=>ctx.assertSameSelection(app,snap));
});
test('mixed conversions use the original coordinates, right to left',async()=>{
  const writes=[];
  const ctx=vm.createContext({});
  vm.runInContext(read('main.js'),ctx);
  Object.assign(ctx,{
    getEquationSelection:()=>({start:0,end:20,doc:{Range:()=>({InsertXML(){}})}}),
    assertSameSelection(){},
    selectionObjects:()=>({warnings:[],edits:[{start:6,end:10,payload:'ole'}]}),
    textSpans:()=>({spans:[{text:'$x$'}],unmapped:0}),
    planReplacements:()=>({skipped:0,edits:[{start:0,end:3,options:{}},{start:11,end:14,options:{}}]}),
    requestJSON:async path=>({'/api/session':{},'/api/scan':{matches:[{},{}]},'/api/render':{results:[{xml:'a'},{xml:'b'}]},'/api/decode':{results:[{latex:'y'}]}}[path]),
    insertEquation:(_,e,s)=>writes.push([e.start,s]),insertLatexText:(_,e,r)=>writes.push([e.start,r.latex])
  });
  await ctx.toggleSelection({});
  assert.deepEqual(writes,[[11,'b'],[6,'y'],[0,'a']]);
});

test('read the object run half-points or request legacy preview sizing', () => {
  const ctx=vm.createContext({});
  vm.runInContext(read('main.js'),ctx);
  const word='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const sz={namespaceURI:word,localName:'sz',getAttributeNS:()=> '33'};
  const props={namespaceURI:word,localName:'rPr',children:[sz]};
  const run={namespaceURI:word,localName:'r',children:[props]};
  const shape={getAttribute:()=> 'height:38.4pt;width:49pt;'};
  const ole={parentElement:{parentElement:run,getElementsByTagNameNS:()=>[shape]}};
  const edit={};
  ctx.readEquationSize(ole,edit);
  assert.deepEqual(edit,{size:16.5});
  run.children=[];
  const old={};
  ctx.readEquationSize(ole,old);
  assert.deepEqual({...old.legacyBox},{width:49,height:38.4});
});

test('IME commit cannot reuse the initial x and save cannot trigger addRowAfter', () => {
  const document = new EventTarget(), field = new EventTarget();
  const keys = ['x'];
  field._mathfield = {flushInlineShortcutBuffer(){ keys.length = 0; }};
  const stub = Object.assign(new EventTarget(), {append(){}});
  document.getElementById = id => id === 'field' ? field : stub;
  document.querySelector = () => stub;
  document.createElement = () => ({setAttribute(){}});
  const ctx = vm.createContext({document, window: new EventTarget(), groups:{}, setInterval(){}});
  // Install real editor event handlers, leaving the WPS host connection out.
  vm.runInContext(read('editor.js').replace('loadEquation().catch', 'Promise.resolve().catch'), ctx);
  field.dispatchEvent(new Event('compositionstart'));
  keys.push('x');
  assert.equal(keys.join(''), 'x');
  let saved=0;
  ctx.saveEquation=()=>saved++;
  const chord = (args) => {
    const e = new Event('keydown',{cancelable:true});
    Object.assign(e,{key:'Enter'},args);
    document.dispatchEvent(e);
    return [e.defaultPrevented, e.cancelBubble];
  };
  assert.deepEqual(chord({metaKey:true}),[true,true]);
  assert.deepEqual(chord({ctrlKey:true}),[true,true]);
  assert.deepEqual(chord({metaKey:true,isComposing:true}),[false,false]);
  assert.deepEqual(chord({altKey:true}),[false,false]);
  assert.deepEqual(chord({}),[false,false]);
  assert.equal(saved,2);
});
