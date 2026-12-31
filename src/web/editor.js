'use strict';
const el = id => document.getElementById(id);
const field = el('field'), source = el('source'), save = el('save');
const mode = el('mode'), size = el('size');
let state, busy = false;
function message(text, bad = false) {
  if (el('status').textContent === text && el('status').classList.contains('bad') === bad) return;
  el('status').textContent = text;
  el('status').className = bad ? 'bad' : '';
}
function lock(value) {
  busy = value;
  field.readOnly = value;
  for (const control of document.querySelectorAll('button,select,input,textarea')) {
    if (control.id !== 'cancel') control.disabled = value;
  }
}
// Compare with the last visual serialization, not the user's raw LaTeX.
let lastVisual = '', sourceFrame = 0, diagnosticTimer = 0;
function flushSource() {
  if (!sourceFrame) return;
  cancelAnimationFrame(sourceFrame);
  sourceFrame = 0;
  syncSource();
}
function queueSource() {
  clearTimeout(diagnosticTimer);
  if (!sourceFrame) sourceFrame = requestAnimationFrame(flushSource);
}
function syncVisual() {
  if (busy || !state || sourceFrame) return;
  const latex = field.value;
  if (latex === lastVisual) return;
  lastVisual = latex;
  source.value = latex;
  validate();
}
function syncSource() {
  field.setValue(source.value, { silenceNotifications: true });
  lastVisual = field.value;
  validate();
}
function validate() {
  const error = !source.value.trim() ? '请输入公式。' :
    !size.value || !size.validity.valid ? '字号范围为 6 至 72 pt。' :
    /\\placeholder\b/.test(source.value) ? '请填完公式中的空位。' : '';
  save.disabled = busy || !state || !!error;
  clearTimeout(diagnosticTimer);
  message(error || '⌘ + 回车 保存，Esc 取消', !!error);
  // MathLive reparses the complete expression when errors is read.
  if (!error) diagnosticTimer = setTimeout(() => {
    if (state && !busy && !sourceFrame && field.errors.length) message('请检查预览中的语法提示。');
  }, 220);
}
function resetFormula() {
  cancelAnimationFrame(sourceFrame);
  sourceFrame = 0;
  source.value = state.original.latex;
  mode.value = state.original.display ? 'block' : 'inline';
  size.value = state.size;
  syncSource();
}
async function loadEquation() {
  // Let the WPS read and local decode overlap the MathLive script startup.
  busy = true;
  const ready = new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, {once:true}));
  const app = window.Application;
  const create = location.hash.startsWith('#new-');
  const snap = getEquationSelection(app, true, create);
  const sessionPromise = editorSession.then(session => session || requestJSON('/api/session'));
  let edit, original;
  if (create) {
    if (snap.start !== snap.end || snap.start !== Number(location.hash.slice(5)))
      throw new Error('光标位置已变化，请重新打开插入公式。');
    edit = {start:snap.start, end:snap.end, source:snap.text};
    original = {latex:'', display:false};
    save.textContent = '插入公式';
    el('reset').textContent = '清空';
    source.placeholder = '输入 LaTeX，例如 \\frac{a}{b}';
  } else {
    const { edits, warnings } = selectionObjects(snap, true);
    if (edits.length !== 1 || warnings.length || edits[0].start !== Number(location.hash.slice(1))) {
      throw new Error(warnings[0] || '请重新选中一个 MathType 公式。');
    }
    edit = edits[0];
    const { token } = await sessionPromise;
    const { results } = await requestJSON('/api/decode', {objects:[edit.payload], legacyBox:edit.legacyBox}, token);
    original = results[0];
    if (!original.latex) throw new Error(original.error || '无法读取此公式。');
  }
  const { token } = await sessionPromise;
  await ready;
  assertSameSelection(app, snap);
  const pt = edit.size ?? original.size ?? snap.doc.Range(edit.start, edit.end).Font.Size;
  state = { app, snap, edit, token, original, size: pt >= 6 && pt <= 72 ? pt : 11 };
  lock(false);
  resetFormula();
  setTimeout(warmPalettes, 80);
  if (create) message('直接输入，或选择上方模板。');
  field.focus();
  if (!create) field.position = field.lastOffset;
}
async function saveEquation() {
  if (!state || busy) return;
  flushSource();
  syncVisual();
  validate();
  if (save.disabled) return;
  const { app, snap, edit, token, original } = state;
  const item = {latex:source.value.trim(), display:mode.value === 'block', size:Number(size.value)};
  if (item.latex === original.latex && item.display === original.display && item.size === state.size) {
    window.close();
    return;
  }
  clearTimeout(diagnosticTimer);
  lock(true);
  message('正在生成 MathType 对象…');
  try {
    const { results } = await requestJSON('/api/render', {items:[item]}, token);
    if (!results[0].xml) throw new Error(results[0].error || '公式生成失败。');
    assertSameSelection(app, snap);
    const end = insertEquation(snap.doc, edit, results[0].xml);
    if (edit.start === edit.end) {
      try { app.Selection.SetRange(end, end); } catch (_) { /* The object is already inserted. */ }
    }
    state = null;
    message('公式已保存。');
    window.close();
  } catch (error) {
    lock(false);
    message(String(error.message || error), true);
  }
}
// WPS can send the placeholder's initial keydown and then commit that
// same key through the IME. MathLive replays the commit as a keystroke.
// Reset only pending shortcuts, before the replay, so a single x isn't xx.
field.addEventListener('compositionstart', () => {
  field._mathfield?.flushInlineShortcutBuffer?.();
}, true);

let visualFrame = 0;
function queueVisual() {
  if (!visualFrame) visualFrame = requestAnimationFrame(() => {
    visualFrame = 0;
    syncVisual();
  });
}
for (const event of ['input', 'change', 'keyup', 'compositionend', 'focusout', 'selection-change']) {
  field.addEventListener(event, queueVisual);
}
// Some WPS webviews don't dispatch input on completion of a template slot.
const watchField = setInterval(() => {
  if (field.matches(':focus-within')) syncVisual();
}, 600);
window.addEventListener('pagehide', () => clearInterval(watchField), {once:true});
source.oninput = queueSource;
source.addEventListener('blur', flushSource);
field.addEventListener('focus', flushSource);
size.oninput = validate;
el('reset').onclick = resetFormula;
el('cancel').onclick = () => window.close();
save.onclick = saveEquation;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !e.defaultPrevented) window.close();
});
// MathLive also binds Cmd/Ctrl + Enter to addRowAfter. Intercept save
// before the math-field mutates the expression or expands a matrix.
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.isComposing) return;
  e.preventDefault();
  e.stopPropagation();
  if (!e.repeat) saveEquation();
}, true);
document.addEventListener('DOMContentLoaded', () => {
  lock(true);
  MathfieldElement.fontsDirectory = '/fonts';
  MathfieldElement.soundsDirectory = null;
  field.mathVirtualKeyboardPolicy = 'manual';
  // Keep the built-in editor commands, but omit both swatch menus and colored borders.
  const withoutColor = items => items.filter(item =>
    !['color', 'background-color', 'decoration-red-box', 'decoration-dashed-black-box'].includes(item.id)
  ).map(item => Array.isArray(item.submenu) ? {...item, submenu: withoutColor(item.submenu)} : item);
  field.menuItems = withoutColor(field.menuItems);
  showGroup('常用');
}, {once:true});
loadEquation().catch(error => message(String(error.message || error), true));

function keyButton(name, action) {
  const button = document.createElement('button');
  button.title = name;
  button.setAttribute('aria-label', name);
  button.onmousedown = event => event.preventDefault();
  button.onclick = () => {
    if (!state || busy) return;
    flushSource();
    field.focus();
    try { action(); } finally { syncVisual(); }
  };
  return button;
}
function insertTemplate(title, item) {
  const selection = field.selectionIsCollapsed ? '' : field.getValue(field.selection, 'latex');
  const selected = selection && !/^\\placeholder\{\}$/.test(selection);

  // #0 uses only an explicit selection. #@ would also consume the preceding term.
  let latex = item.latex.replaceAll('#@', '#0');
  const simple = /^(?:[a-zA-Z]|[0-9]+|\\[a-zA-Z]+)$/.test(selection);
  const argument = simple ? '#0' : '\\left(#0\\right)';
  if (/^[_^]/.test(latex)) {
    const before = field.getValue(0, field.position, 'latex');
    if (selected) latex = argument + latex;
    else if (!before || /[+\-=,(*/]$/.test(before) || selection) latex = '#?' + latex;
  } else if (selected) {
    if (title === '函数') latex += '\\left(#0\\right)';
    else if (/^\\begin/.test(latex)) latex = latex.replace('#?', '#0');
    else if (/^\\(?:sum|prod|bigcup|bigcap|lim|i{1,3}nt|oint)(?![a-zA-Z])/.test(latex)) latex += ' ' + argument;
    else if (['斜分式','阶乘','百分数','导数','偏导数','偏导','二阶导数','二阶偏导'].includes(item.name))
      latex = latex.replace('#0', argument);
  }
  field.insert(latex, {format:'latex', selectionMode:'placeholder'});
}
const palettePages = new Map();
let currentGroup;
function showGroup(title) {
  if (currentGroup === title) return;
  const previous = palettePages.get(currentGroup);
  if (previous) {
    previous.hidden = true;
    previous.scrollTop = 0;
  }
  currentGroup = title;
  for (const tab of document.querySelectorAll('nav button')) {
    tab.setAttribute('aria-pressed', String(tab.textContent === title));
  }
  buildPage(title).hidden = false;
}
function buildPage(title) {
  if (palettePages.has(title)) return palettePages.get(title);
  const page = document.createElement('div');
  page.className = 'key-page ' + (title === '矩阵' ? 'matrix' : groups[title].length > 20 ? 'compact' : '');
  page.hidden = true;
  palettePages.set(title, page);
  for (const item of groups[title]) {
    const button = keyButton(item.name, () => insertTemplate(title, item));
    // Only packaged, precompiled markup is used here. Never parse user input as HTML.
    const markup = typeof previews !== 'undefined' && previews.get(item.preview);
    if (markup) {
      button.innerHTML = markup;
    } else {
      const sample = document.createElement('math-span');
      sample.textContent = item.preview;
      button.append(sample);
    }
    page.append(button);
  }
  el('keys').append(page);
  return page;
}
for (const title of Object.keys(groups)) {
  const tab = document.createElement('button');
  tab.textContent = title;
  tab.onmousedown = e => e.preventDefault();
  tab.onclick = () => showGroup(title);
  document.querySelector('nav').append(tab);
}
for (const [label, name, command] of [
  ['↶','撤销','undo'],['↷','重做','redo'],['←','向左','moveToPreviousChar'],
  ['→','向右','moveToNextChar'],['⌫','退格','deleteBackward'],['下一空位','跳至下一个空位','moveToNextPlaceholder']
]) {
  const button = keyButton(name, () => field.executeCommand(command));
  button.textContent = label;
  el('controls').append(button);
}
// Prepare one tab at a time after first paint. Skip work during input.
function warmPalettes() {
  if (!state || busy || !window.requestIdleCallback) return;
  const next = Object.keys(groups).find(title => !palettePages.has(title));
  if (!next) return;
  requestIdleCallback(deadline => {
    if (state && !busy && !visualFrame && !sourceFrame && deadline.timeRemaining() > 6)
      buildPage(next);
    setTimeout(warmPalettes, 45);
  });
}
