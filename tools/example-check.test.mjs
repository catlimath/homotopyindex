import test from 'node:test';
import assert from 'node:assert/strict';
import {checkExamples} from './example-check.mjs';
for (const role of ['primary','computation']) {
  const text = '$$a=b$$ {.'+role+'}';
  test('reject '+role+' in named, plural, and whole-record examples',()=>{
    for (const heading of ['Example','Example. Lines','Examples']) {
      assert.throws(()=>checkExamples({blocks:[{heading,text}]},false,'entry'), /examples cannot/);
    }
    assert.throws(()=>checkExamples({result:text},true,'entry'), /examples cannot/);
    checkExamples({result:text,blocks:[{heading:'Example',text:'$$a=b$$'}]},false,'entry');
  });
}

import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

test('examples suppress inferred first-formula and map highlights in Chromium', t=>{
  const script = `
import shutil, sys
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit(77)
if not shutil.which('chromium'):
    sys.exit(77)
with sync_playwright() as w:
    b = w.chromium.launch(executable_path=shutil.which('chromium'))
    p = b.new_page()
    p.set_content("""<section class="ref-section"><div class="record">
      <div class="result-statement"><div class="formula">Control</div></div>
      <div class="section example-block"><div class="formula map-display">Map</div></div>
      <div class="result-statement example-block"><div class="formula">Lead</div></div>
      </div><div class="record example-block">
      <div class="result-statement"><div class="formula map-display">Whole</div></div>
      </div></section>""")
    p.add_style_tag(path=sys.argv[1])
    for prop, clear in [('borderLeftWidth','0px'), ('backgroundColor','rgba(0, 0, 0, 0)')]:
        styles = p.locator('.formula').evaluate_all('(els,k)=>els.map(el=>getComputedStyle(el)[k])',prop)
        assert styles[0]!=clear and styles[1:]==[clear]*3, styles
    b.close()
`;
  const result=spawnSync('python3',['-c',script,fileURLToPath(new URL('../reference.css',import.meta.url))],{encoding:'utf8',timeout:30000});
  if(result.status===77 || result.error?.code==='ENOENT')return t.skip('Requires Python Playwright and Chromium');
  assert.equal(result.status,0,result.stderr);
});
