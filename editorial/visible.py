"""Check a reader's actual landing in the local Index build. Offline only."""
from pathlib import Path
import argparse, hashlib, json, os, re
from urllib.parse import urlencode
from playwright.sync_api import sync_playwright

p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--site',type=Path,required=True)
p.add_argument('page')
p.add_argument('record')
p.add_argument('--heading')
p.add_argument('--contains',action='append',default=[],help='visible prose fragment or exact TeX fragment')
p.add_argument('--first',help='prose in the opening of the record')
p.add_argument('--screenshot',type=Path,help='private directory')
args=p.parse_args()
if os.environ.get('CODEX_SANDBOX') == 'seatbelt':
    p.error('Rerun visible.py with require_escalated. Chromium crashes inside the Codex macOS sandbox.')
if not all(re.fullmatch('[a-z0-9-]+',s) for s in (args.record,args.page)):
    p.error('Invalid page or record ID')
html=(args.site/'index.html').read_text()
origin="http://localhost/"
params={'at':args.record}
if args.heading: params['heading']=args.heading
url=origin+'#reference/'+args.page+'?'+urlencode(params)
print('Build',hashlib.sha256(html.encode()).hexdigest()[:16],url)
problems=[]
with sync_playwright() as runner:
    browser=runner.chromium.launch()
    tab=browser.new_page(service_workers='block')
    tab.on('pageerror',lambda e:problems.append(str(e)))
    tab.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.url==origin and r.request.is_navigation_request() else r.abort())
    tab.goto(url)
    sel='[data-record="'+args.record+'"]'
    loc=tab.locator(sel)
    loc.wait_for(state='visible')
    for width in (1280,390):
        tab.set_viewport_size({'width':width,'height':880})
        tab.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}")
        if tab.locator('.katex-error').count(): problems.append('TeX errors')
        if tab.evaluate('document.documentElement.scrollWidth>window.innerWidth'): problems.append('Page overflow')
        # Use actual layout to ignore collapsed details. Replace duplicate KaTeX
        # layers with a single TeX annotation, leaving visible prose untouched.
        data=loc.evaluate(r"""e=>{
          function text(n) {
            if (n.nodeType===3) return n.textContent;
            if (n.nodeType!==1||!n.getClientRects().length||getComputedStyle(n).visibility==='hidden') return '';
            if (n.matches('.katex')) return '$'+(n.querySelector('annotation')?.textContent||n.innerText)+'$';
            return [...n.childNodes].map(text).join('')+(getComputedStyle(n).display==='block'?' ':'');
          }
          const clean=n=>text(n).replace(/\s+/g,' ').trim();
          const first=e.querySelector(':scope > .scope,:scope > .result-statement')||e;
          return {full:clean(e),first:clean(first).slice(0,240),anchor:!!e.querySelector('[data-search-anchor]')};
        }""")
        print(width,data['first'])
        if args.heading and not data['anchor']: problems.append('Missing heading landing')
        if args.first and args.first not in data['first']: problems.append('Opening absent: '+args.first)
        for needle in args.contains:
            if needle not in data['full']: problems.append('Not visible: '+needle)
        if args.screenshot:
            args.screenshot.mkdir(exist_ok=True,parents=True)
            tab.screenshot(path=args.screenshot/(args.record+str(width)+'.png'))
    browser.close()
if problems: raise SystemExit('\n'.join(sorted(set(problems))))
