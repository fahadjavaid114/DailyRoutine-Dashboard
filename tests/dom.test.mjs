import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const tick = () => new Promise(resolve => setTimeout(resolve, 30));
async function dashboard() {
  const dom = new JSDOM('<div id="root"></div>', {runScripts:'outside-only', url:'http://localhost/'});
  const bundle = readdirSync('dist/assets').find(name => name.endsWith('.js'));
  dom.window.eval(readFileSync('dist/assets/' + bundle, 'utf8'));
  await tick();
  return dom;
}
async function type(dom, input, text) {
  Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set.call(input, text);
  input.dispatchEvent(new dom.window.Event('input', { bubbles:true }));
  await tick();
}
test('React dashboard accepts nonblank tasks, completes them and removes them', async () => {
  const dom = await dashboard();
  try {
    const d = dom.window.document;
    const input = d.querySelector('#task-entry');
    const add = d.querySelector('#tasks button');
    assert.equal(add.disabled, true);
    await type(dom, input, '  ');
    assert.equal(add.disabled, true);
    await type(dom, input, 'Demo task');
    assert.equal(add.disabled, false);
    add.click();
    await tick();
    const box = d.querySelector('#tasks input[type=checkbox]');
    assert.ok(box);
    box.click();
    await tick();
    assert.match(d.querySelector('#tasks').textContent, /1 of 1 complete/);
    d.querySelector('#tasks button[aria-label="Remove Demo task"]').click();
    await tick();
    assert.equal(d.querySelector('#tasks input[type=checkbox]'), null);
  } finally { dom.window.close(); }
});
test('React dashboard toggles habits and routine cards', async () => {
  const dom = await dashboard();
  try {
    const d = dom.window.document;
    d.querySelector('#habits input').click();
    await tick();
    assert.match(d.querySelector('#habits').textContent, /1 of 3 complete/);
    const button = d.querySelector('[aria-label="Toggle Deep Work"]');
    button.click(); await tick();
    assert.equal(button.getAttribute('aria-pressed'), 'true');
    button.click(); await tick();
    assert.equal(button.getAttribute('aria-pressed'), 'false');
    assert.equal(d.querySelector('a[href="#routines"]').textContent, 'Daily Routine');
  } finally { dom.window.close(); }
});
test('static prototype treats HTML-like task input as text', () => {
  const dom = new JSDOM(readFileSync('legacy/index.html', 'utf8'), {runScripts:'dangerously'});
  try {
    const d = dom.window.document;
    d.querySelector('#taskInput').value = '<b>example</b>';
    dom.window.addTask();
    assert.equal(d.querySelector('#taskList span').textContent, '<b>example</b>');
    assert.equal(d.querySelector('#taskList b'), null);
    d.querySelector('#taskList input').click();
    assert.match(d.querySelector('#taskList').textContent, /Done/);
  } finally { dom.window.close(); }
});
