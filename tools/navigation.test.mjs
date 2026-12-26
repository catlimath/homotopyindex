import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';

test('Back and Forward restore each visit including disclosures and search',t=>{
  const result=spawnSync('python3',['-c',`
import shutil,sys,threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit(77)
if not shutil.which('chromium'):
    sys.exit(77)
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page()
    def settle():
        p.evaluate("async()=>{await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}")
    def check(y,opened):
        settle()
        assert p.evaluate('scrollY')==y,(p.url,p.evaluate('scrollY'),y)
        assert p.locator('details.explanation').first.evaluate('d=>d.open')==opened
    bu='#reference/cohomology-bu'
    p.goto(f'http://127.0.0.1:{server.server_port}/'+bu)
    check(0,False)
    p.locator('details.explanation').first.evaluate('d=>d.open=true')
    p.evaluate('scrollTo(0,2100)')
    p.evaluate('location.hash="reference/cohomology-bu?at=bu-whitney"')
    settle()
    assert p.evaluate('scrollY')>0
    p.evaluate('scrollTo(0,2400)')
    p.evaluate('url=>location.hash=url',bu)
    check(0,False)
    p.evaluate('scrollTo(0,900)')
    p.go_back()
    check(2400,False)
    p.go_back()
    check(2100,True)
    p.go_forward()
    check(2400,False)
    p.go_forward()
    check(900,False)
    p.evaluate('scrollTo(0,0)')
    p.locator('input[type=search]').first.fill('BU')
    p.locator('input[type=search]').first.fill('BSU')
    p.evaluate('scrollTo(0,200)')
    y=p.evaluate('scrollY')
    p.evaluate('url=>location.hash=url',bu)
    check(0,False)
    p.go_back()
    settle()
    assert p.locator('#search').input_value()=='BSU' and p.evaluate('scrollY')==y
    p.go_back()
    check(0,False)
    b.close()
`],{encoding:'utf8',timeout:30000});
  if(result.status===77 || result.error?.code==='ENOENT')return t.skip('Requires Python Playwright and Chromium');
  assert.equal(result.status,0,result.stderr);
});

test('Reference headings share their Contents destinations across the catalog',t=>{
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
    p.route('http://localhost/**',lambda r:r.fulfill(body=html,content_type='text/html'))
    p.goto('http://localhost/#reference/lnf-and-tn-localization')
    for width in (1280,390):
        p.set_viewport_size({'width':width,'height':850})
        for page,heads in [('kn-localization',['chromatic-vanishing','bp-module-localization']),('ln-localization',['ln-localization','chromatic-fracture','ln-cech']),('lnf-and-tn-localization',['finite-type-localization','telescope-completion'])]:
            p.evaluate("page=>location.hash='reference/'+page",page)
            p.wait_for_selector('[data-section="'+heads[0]+'"]')
            assert p.locator('.contents-list[open]').count()==1
            nav=p.locator('.contents-list a.contents-group')
            titles=p.locator('.ref-body :is(h2.section-title,h2.group-title) > .heading-link')
            assert nav.count()==titles.count()==len(heads)
            assert titles.evaluate_all("els=>new Set(els.map(a=>getComputedStyle(a).fontSize)).size")==1
            def open_nav():
                if width==390:p.locator('.contents-toggle').click()
            for i,section in enumerate(heads):
                open_nav()
                href=nav.nth(i).get_attribute('href')
                assert href==titles.nth(i).get_attribute('href')
                assert 'at='+section in href
                if page=='lnf-and-tn-localization':
                    assert href.endswith('&part=group')
                    child=p.locator('.contents-list a.contents-child[href$="at='+section+'"]')
                    style='e=>[parseFloat(getComputedStyle(e).paddingInlineStart),Number(getComputedStyle(e).fontWeight),getComputedStyle(e).fontSize]'
                    top=nav.nth(i).evaluate(style)
                    sub=child.evaluate(style)
                    assert top[1]>=600 and sub[0]>top[0] and sub[1]<top[1]
                nav.nth(i).click()
                p.wait_for_function("href=>location.hash===href",arg=href)
                p.wait_for_function("""i=>{
                    const el=document.querySelectorAll('.ref-body :is(h2.section-title,h2.group-title) > .heading-link')[i];
                    return el && el.getBoundingClientRect().top>=0 && el.getBoundingClientRect().top<90
                }""",arg=i,timeout=2500)
                assert p.locator('.contents-list [aria-current]').count()==1
                assert nav.nth(i).get_attribute('aria-current')=='location'
                p.evaluate('window.scrollBy(0,200)')
                open_nav()
                nav.nth(i).click()
                assert titles.nth(i).bounding_box()['y']<90
        open_nav()
        p.locator('.contents-child[href$="at=finite-localization"]').click()
        p.wait_for_selector('.contents-child[aria-current]',state='attached')
        assert p.locator('[data-section="finite-localization"]').bounding_box()['y']<90
        p.evaluate('location.hash="reference/lnf-and-tn-localization"')
        p.wait_for_function("()=>!document.querySelector('.contents-list [aria-current]')")
    p.evaluate("""()=>{
      for(const page of subjects.values()){
        main.replaceChildren();
        referencePage(page,new URLSearchParams());
        const nav=main.querySelector('.contents-list');
        const links=new Set(Array.from(nav?.querySelectorAll('a')||[],a=>a.hash));
        for(const h of main.querySelectorAll('.group-title,.section-title,.block-title')){
          const a=h.querySelector(':scope > a.heading-link');
          if(!a)throw Error('Missing heading link on '+page.id);
          const params=new URLSearchParams(a.hash.split('?')[1]);
          const id=params.get('at');
          const record=recordById.get(id);
          if(!record || subjectByRecord.get(id)!==page)throw Error(a.hash);
          if(h.matches('.block-title') && params.get('part')!=='presentations'){
            if(!record.blocks.some(b=>b.heading===params.get('heading')))throw Error(a.hash);
          }else if(nav && !links.has(a.hash))throw Error('Missing Contents link '+a.hash);
          if(h.matches('.group-title') && params.get('part')!=='group')throw Error(a.hash);
        }
      }
    }""")
    p.evaluate("location.hash='reference/cohomology-bcp'")
    p.locator('.compact-examples .group-title a').click()
    p.wait_for_selector('.contents-group[aria-current]',state='attached')
    assert p.locator('.compact-examples .group-title').bounding_box()['y']<80
    p.evaluate("location.hash='reference/spheres?table=stable&stem=3'")
    p.locator('.section-title a.heading-link').first.click()
    p.wait_for_selector('[data-record="sphere-third-stem"].selected-record')
    assert 'stem=3' in p.url
    b.close()
`],{encoding:'utf8',timeout:90000});
  if(result.status===77 || result.error?.code==='ENOENT')return t.skip('Requires Python Playwright and Chromium');
  assert.equal(result.status,0,result.stderr);
});
