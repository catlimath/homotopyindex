import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';

test('reference introductions link to the original sections and old bookmarks follow moved results',t=>{
  const result=spawnSync('python3',['-c',`
import shutil,sys
from pathlib import Path
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit(77)
if not shutil.which('chromium'):
    sys.exit(77)
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page()
    html=Path('index.html').read_text()
    p.route('http://localhost/**',lambda route:route.fulfill(body=html,content_type='text/html'))
    p.goto('http://localhost/#reference/cohomology-symmetric-groups')
    scope=p.locator('[data-record="bsigma-stabilization-cohomology"] .scope')
    for key in ['bsigma-mod2-dyer-lashof','bsigma-mod-odd-dyer-lashof']:
        assert scope.locator('a[href="#reference/homology-symmetric-groups?at='+key+'"]').count()==1
    assert p.locator('details.contents-list[open]').count()==1
    for old,new in [
        ('finite-abelian-mod-p?at=finite-abelian-mod-p-homology','finite-abelian-mod-p-homology'),
        ('homology-symmetric-groups?at=bsigma-mod2-low-arities','bsigma-mod2-dyer-lashof'),
        ('k-theory-finite-abelian-groups?at=ku-b-cp-cp-maps','ku-bg-finite-completion')
    ]:
        p.evaluate("path=>location.hash='reference/'+path",old)
        p.wait_for_selector('[data-record="'+new+'"]',timeout=3000)
        assert not p.locator('.query-notice').count()
    assert p.evaluate("""()=>{
      const r={...recordById.get('bsigma-stabilization-cohomology'),scope:'[Read](#reference/cohomology-bcp)',
        table:{caption:'[See also](#reference/homology-bcp)',columns:['Column'],rows:[]}};
      const area=recordContent(r,false,false,new URLSearchParams());
      return area.querySelector('.scope a')?.hash==='#reference/cohomology-bcp'
        && area.querySelector('caption a')?.hash==='#reference/homology-bcp';
    }""")
    assert p.evaluate("""()=>{
      for(const [old,heading,title,target=old] of movedSubsections){
        const page=subjectByRecord.get(old);
        const params=new URLSearchParams({at:old,heading});
        history.replaceState(null,'',subjectURL(page)+'?'+params);
        render(false);
        const r=route();
        if(r.id!==subjectByRecord.get(target).id || r.params.get('at')!==target ||
           r.params.get('heading')!==title ||
           !document.querySelector(title===null?'.selected-record':'.selected-record [data-search-anchor]'))
          throw Error('Failed bookmark: '+old+' / '+heading);
      }
      return movedSubsections.length;
    }""") >= 31
    p.evaluate("()=>location.hash='reference/ku-bu-power-operations?at=ku-bu-power'")
    p.get_by_text('This entry has been withdrawn for revision.').wait_for(timeout=3000)
    b.close()
`],{encoding:'utf8',timeout:30000});
  if(result.status===77 || result.error?.code==='ENOENT')return t.skip('Requires Python Playwright and Chromium');
  assert.equal(result.status,0,result.stderr);
});
