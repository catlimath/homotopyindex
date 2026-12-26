"""Private review of text in a built Homotopy Index page, or draft Markdown/YAML.
Read only. Python 3.9+. Exit 1 for hard errors, 2 for unusable input.
"""
import argparse, hashlib, json, re, sys
from itertools import chain
from pathlib import Path
from rules import findings

RULES = {
 "map": (r"\b(?:corresponding (?:classes|generators)|identifies (?:the )?(?:two |corresponding )?(?:classes|generators)|"
         r"generators? (?:go|goes|map|maps|are sent) to (?:the |their )?corresponding|"
         r"(?:kernel|image|cokernel) of (?:the )?(?:above|previous|aforementioned) map)\b",
         "Check the source, target, and actual images at this landing."),
 "referent": (r"\b(?:these (?:two |three )?(?:steps|things)|the expected (?:answer|orders?|result)|"
              r"(?:as (?:noted|discussed)|mentioned) (?:above|earlier)|the (?:previously introduced|aforementioned) (?:classes|parameters))\b",
              "Is the antecedent present at the point of use?"),
 "filler": (r"\b(?:gives? (?:us )?a (?:handle|hold) on|(?:unlocks?|sheds? light on) (?:the |this )?|"
            r"interplay between|interact well|interesting (?:structure|complexity)|gives? rise to interesting|"
            r"we (?:give|present) conditions (?:for|under)|we can also compute the completion on homotopy groups)\b",
            "Does this sentence supply the mathematical connection or just announce one?"),
}

def construction_wording(src, loc):
    """Check notation in mathematics and flag planning questions in prose."""
    if '@' in loc or '/metadata/' in loc or loc.endswith('/link'):
        return
    # Keep offsets so the review excerpt still shows the original mathematics.
    src=' '.join(src.split())
    grade=re.search(r'[_^]\s*\{\s*[-−]\s*(?:\*|\\ast)\s*\}',src)
    if grade:
        yield 'error','negative-star',(
            r'Write \pi_* and E^* for graded objects. Keep signs on specific degrees such as E^{-q}.'
        ),src[max(0,grade.start()-45):grade.end()+50]
    prose=re.sub(r'\]\([^)]*\)|https?://\S+|\\\[.*?\\\]|\\\(.*?\\\)|\$\$.*?\$\$|\$[^$]*\$',
                 lambda m: ' '*len(m[0]), src)
    match=re.search(r"""\?(?=$|[\s”’"'])|\b(?:we (?:now |may |might )?ask|one (?:may|might) (?:ask|wonder)|"""
                    r"""(?:it is|it's) natural to ask|(?:raises?|leads to) the question|the question (?:is|arises))\b""",
                    prose, re.I)
    if match:
        issue='intro-question' if loc=='page/intro' else 'prose-question'
        yield 'review',issue,(
            'If this is a planning question, state the mathematical point or let the calculation answer it. '
            'Keep a question when it is itself the subject.'
        ),src[max(0,match.start()-80):match.end()+50]

def computation_wording(text, loc):
    """Prompt on directives, including a convention after a short qualifier."""
    if '@' in loc or '/metadata/' in loc or loc.endswith('/link'):
        return
    if loc == 'page/intro':
        text = re.sub(r"""^introduction:\s*['"]?""", '', text)
    prose = re.sub(r'\]\([^)]*\)|https?://\S+|\\\[.*?\\\]|\\\(.*?\\\)|\$\$.*?\$\$|\$[^$]*\$',
                   lambda m: '·' * len(m[0]), text, flags=re.S)
    match = re.search(r'(?m)(?:^\s*|[.!?]\s+)Use\b(?! of\b)|'
                      r'(?:,\s+|\b(?:For|In|At|With)\s+·+\s+)use\b', prose)
    if match:
        yield 'review', 'imperative-use', (
            'State the convention directly. For notation, consider “write” or “denote”.'
        ), ' '.join(text[max(0,match.start()-50):match.end()+85].split())

def read_catalog(path):
    text=path.read_text(encoding="utf-8")
    raw=text.split('id="catalog">',1)
    if len(raw)!=2: raise ValueError("No Index catalog. Build the site first.")
    return json.loads(raw[1].split('</script>',1)[0])

def strings(obj):
    if isinstance(obj,str): yield obj
    elif isinstance(obj,list):
        for v in obj: yield from strings(v)
    elif isinstance(obj,dict):
        for v in obj.values(): yield from strings(v)

def units(c,requested,include_intro=False):
    records={r['id']:r for r in c['entries']+c['proposals']}
    pages={p['id']:p for p in c['references']}
    pages[c['spherePage']['id']]=c['spherePage']
    unknown=set(requested)-set(pages)
    if unknown: raise ValueError('Unknown page '+str(sorted(unknown)))
    for pid in requested or pages:
        page=pages[pid]
        yield pid,'overview',page['title'],page.get('description','')
        if include_intro and page.get('introduction'):
            yield pid,'page/intro','',page['introduction']
        if pid==c['spherePage']['id']:
            for k,v in c['spheres'].items():
                if k=='sphereSources': continue
                yield pid,'table',k,'\n'.join(strings(v))
            continue
        last=None
        for s in page['sections']:
            if s.get('group') and last!=s['group'] and not s.get('groupIntro'):
                yield pid,'group/'+s['id'],s['group'],''
            last=s.get('group')
            if s.get('groupIntro'):
                yield pid,'intro/'+s['id'],s['group'],s['groupIntro']
            if s.get('title') and all(s['title']!=records[r].get('sectionTitle') for r in s['members']):
                yield pid,'heading/'+s['id'],s['title'],''
            for rid in s['members']:
                r=records[rid]
                title=r.get('sectionTitle') or r['title']
                text='\n'.join(t for k in ('scope','result','table') for t in strings(r.get(k)))
                yield pid,rid,title,text
                for field in ('summary','answer','coverage','mapDisplay','degreeTable'):
                    if r.get(field): yield pid,rid+'/metadata/'+field,field,'\n'.join(strings(r[field]))
                if r.get('crossReferenceTitle') and r['crossReferenceTitle']!=title:
                    yield pid,rid+'/link',r['crossReferenceTitle'],''
                for i,ref in enumerate(r.get('sources',[]),1):
                    if ref.get('detail'): yield pid,rid+'@'+str(i),'Source note',ref['detail']
                for i,b in enumerate(r.get('blocks',[]),1):
                    title=b.get('heading','')
                    if re.match(r'^(Proof|Verification|Explanation)\b',title) and not b.get('explanation'): title='### '+title
                    yield pid,rid+('#proof' if b.get('explanation') else '#')+str(i),title,b.get('text','')

def drafts(paths,include_intro=False):
    for file in paths:
        text=Path(file).read_text(encoding='utf-8')
        if file.endswith(('.yml','.yaml')):
            include=intro=False
            for i,line in enumerate(text.splitlines(),1):
                if line and not line[0].isspace():
                    field=line.split(':')[0]
                    intro=include_intro and field=='introduction'
                    include=intro or field in ('sectionIntroductions','sectionGroups','description','title','display','group','crossReferenceTitle')
                if include and line.strip() and not line.strip().startswith('#'):
                    if intro:
                        yield file,'page/intro',f'line {i}',line
                    else:
                        yield file,str(i),'',line
            continue
        if text.startswith('---\n') and '\n---\n' in text:
            meta,body=text[4:].split('\n---\n',1)
            text='\n'.join(x if re.match(r'^(title|description|display|crossReferenceTitle):',x) else '' for x in meta.splitlines())
            text='\n'+text+'\n\n'+body
        if '## Sources\n' in text:
            body,refs=text.split('## Sources\n',1)
            for i,ref in enumerate(refs.splitlines(),body.count('\n')+2):
                if ' — ' in ref: yield file,str(i),'Source note',ref.split(' — ',1)[1]
        for m in re.finditer(r'(?ms)^[ \t]*\S.*?(?=\n\s*\n|\Z)',text.split('## Sources\n')[0]):
            yield file,str(1+text.count('\n',0,m.start())),'',m.group()

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("pages",nargs="*",help="page IDs, or paths with --draft")
    p.add_argument("--site",type=Path,default=Path('.'),help="site root with index.html")
    p.add_argument("--draft",action="store_true",help="check files before building")
    p.add_argument("--construction",action="store_true",help="include page introductions and review possible planning questions throughout construction articles")
    p.add_argument("--computation",action="store_true",help="include page introductions and review imperative wording in computation articles")
    p.add_argument('--strict',action='store_true',help='return 1 for review prompts too, useful for regression tests')
    p.add_argument("--justify",nargs=2,action="append",default=[],metavar=("ID","REASON"),
                   help="record why a particular flagged expression should stay")
    p.add_argument("--all",action="store_true",help="check the entire built catalog")
    p.add_argument('--keep',action='append',default=[],help='exact approved text required in this scope, repeatable')
    p.add_argument('--heading',nargs=2,action='append',default=[],metavar=('SECTION_ID','TITLE'),
                   help='require the exact title of a section in one built construction page')
    p.add_argument('--first',nargs=2,action='append',default=[],metavar=('ID','TEXT'),
                   help='require text in the opening paragraph of this record')
    p.add_argument('--result',nargs=2,action='append',default=[],metavar=('ID','TEXT'),
                   help='require literal text in the specified record’s main result')
    p.add_argument('--opening',action='append',default=[],help='require a prose opening at this record or intro/ID, repeatable')
    p.add_argument('--expect',help='reviewed text fingerprint, reject silent changes since review')
    p.add_argument('--previous',type=Path,help='prior site root, list carried-over text for review')
    p.add_argument("--inventory",action="store_true",help="include every section and its first lines")
    args=p.parse_args()
    if (not args.pages)==(not args.all) or (args.all and args.draft):
        p.error('Specify page IDs, --all, or --draft with files')
    if not args.draft:
        index=args.site/'index.html'
        inputs=[f for f in (args.site/'content').rglob('*') if f.suffix in ('.md','.yml','.csv')]
        inputs+=list(args.site.glob('*.js'))+list(args.site.glob('*.mjs'))+list(args.site.glob('*.css'))
        if (args.site/'template.html').is_file(): inputs.append(args.site/'template.html')
        if inputs and max(f.stat().st_mtime_ns for f in inputs)>index.stat().st_mtime_ns:
            print('Warning: source newer than index.html. Rebuild before relying on this report.', file=sys.stderr)
    if args.result and (args.draft or args.all or len(args.pages)!=1):
        p.error('--result requires one built page')
    if args.heading and (not args.construction or args.computation or args.draft or args.all or len(args.pages)!=1):
        p.error('--heading requires one built construction page')
    include_intro=args.construction or args.computation
    if args.draft:
        source=drafts(args.pages,include_intro)
    else:
        catalog=read_catalog(args.site/'index.html')
        source=units(catalog,args.pages,include_intro)
    if args.draft and (args.previous or args.opening): p.error('--previous and --opening need a built site')
    previous={(pg,key):(title,t) for pg,key,title,t in units(read_catalog(args.previous/'index.html'),args.pages,include_intro)} if args.previous else {}
    seen=set(); count=hits=errors=0
    if not args.draft:
        for page in catalog['references']:
            if not args.all and page['id'] not in args.pages:
                continue
            if page.get('introduction') and not page.get('collection'):
                print('[error first section heading]', page['id'],
                      'Set collection: true in page.yml to show the first heading below the introduction.')
                errors+=1
                hits+=1
    if args.heading:
        titles={s['id']:s.get('title') for p in catalog['references'] if p['id']==args.pages[0]
                for s in p['sections']}
        for section,expected in args.heading:
            if titles.get(section)!=expected:
                actual=titles.get(section) or '(missing)'
                print(f'[error section heading] {section} expected {expected!r}, found {actual!r}')
                errors+=1
                hits+=1
    if args.first and (args.draft or args.all or len(args.pages)!=1):
        p.error('--first requires one built page')
    first=set(map(tuple,args.first))
    required=set(map(tuple,args.result))
    if required:
        data={x['id']: x.get('result','') for x in catalog['entries']+catalog['proposals']}
    missing=set(args.keep)
    need=set(args.opening)
    visited=set()
    decisions=dict(args.justify)
    if len(decisions)!=len(args.justify) or any(not reason.strip() for reason in decisions.values()):
        p.error("Give one nonempty justification per finding.")
    digest=hashlib.sha256()
    for page,loc,title,text in source:
        seen.add(page);count+=1
        digest.update(json.dumps([page,loc,title,text],ensure_ascii=False).encode())
        where=f'{page} / {loc} {title}'
        if args.inventory: print(where,'\n  ',' '.join(text.split())[:190])
        visited.add((page,loc))
        if required and loc in data:
            required={(key,s) for key,s in required if key!=loc or s not in data[loc]}
        visible=not any(x in loc for x in ('/metadata/','#proof','@','/link')) and loc!='overview'
        if loc in need and visible and text.strip() and not text.lstrip().startswith(('$$','\\[','#','|')):
            need.discard(loc)
        if (page,loc) in previous and text and previous[page,loc][1]==text and title!='Source note':
            print('Unchanged, still review:',where)
        if visible and first:
            opening=re.split(r'\n\s*\n',text.strip(),maxsplit=1)[0]
            first={(key,s) for key,s in first if key!=loc or s not in opening}
        if visible or args.draft: missing={s for s in missing if s not in title+'\n'+text}
        src=title+'\n'+text
        construction=construction_wording(src,loc) if args.construction and title!='Source note' else ()
        wording=computation_wording(text,loc) if args.computation and title!='Source note' else ()
        for level,issue,why,sample in chain(construction,wording,findings(src,RULES)):
            if level=='decision':
                # Bind a decision to the page, location, rule and complete passage.
                key=hashlib.sha256(json.dumps([page,loc,issue,src,sample]).encode()).hexdigest()[:12]
                if key in decisions:
                    print(f'[justified {issue} {key}] {where}\n  {sample}\n  {decisions[key]}')
                    continue
                level='error'
                why+=f' Revise or add @justify {key} REASON to the page notes.'
            errors+=level=='error'
            hits+=1
            print(f'[{level} {issue}] {where}\n  {sample}\n  {why}')
    for pg,loc in sorted(previous.keys()-visited):
        if '@' not in loc: print('Prior destination absent. Check move or omission:',pg,loc)
    for key,s in sorted(first):
        print('[error missing opening wording]',key,s)
    for key,s in sorted(required):
        print('[error missing main result wording]',key,s)
    for s in sorted(need): print('[error missing requested opening]',s)
    for s in sorted(missing):
        print('[error missing approved wording]',s)
    errors+=len(missing)+len(need)+len(first)+len(required)
    if args.expect and digest.hexdigest()[:16]!=args.expect:
        print('[error changed since review] inspect the changed text before delivery')
        errors+=1
        hits+=1
    if not count: raise ValueError('No input text')
    print(f'{len(seen)} pages/files, {count} passages, {errors} errors, {hits+len(missing)+len(need)+len(first)-errors} prompts. Text {digest.hexdigest()[:16]}. Independent review still required for whole pages.')
    return int(errors>0 or (args.strict and hits>0))

if __name__=='__main__':
    try: sys.exit(main())
    except (OSError,KeyError,ValueError) as exc:
        print('Check failed:',exc,file=sys.stderr);sys.exit(2)
