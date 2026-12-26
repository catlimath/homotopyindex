// Discover pages and results from disk. No catalog JavaScript is imported or executed.
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseYaml } from './yaml.mjs';
import { readResult } from './result-format.mjs';
import { readSpheres } from './spheres.mjs';
import { checkSearchFields, searchKeys } from './search-metadata.mjs';
const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const list=(x)=>Array.isArray(x)&&x.every(v=>typeof v==='string')&&new Set(x).size===x.length;
const sortBy=(ids,items)=>{const rank=new Map(ids.map((v,i)=>[v,i]));return items.sort((a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity));};
function checked(condition,label,reason){if(!condition)throw Error(`${label}: ${reason}`);}
function manifest(path){
  const p=parseYaml(readFileSync(path,'utf8'),path);
  checked(p&&typeof p==='object'&&!Array.isArray(p),path,'expected a page manifest');
  const pageKeys = ['title','description','area','aliases','browseOrder','sectionOrder','sectionGroups','sectionIntroductions','introduction','subsections','collection','rowNotes', ...searchKeys];
  for (const key of Object.keys(p)) checked(pageKeys.includes(key), path, 'unknown field '+key);
  checkSearchFields(p, path);
  for(const key of ['title','description','area'])checked(typeof p[key]==='string'&&p[key].trim(),path,'missing '+key);
  for(const key of ['sectionOrder','aliases'])if(p[key]!==undefined)checked(list(p[key]),path,'invalid or duplicate '+key);
  if(p.browseOrder!==undefined)checked(Number.isSafeInteger(p.browseOrder),path,'browseOrder must be an integer');
  if(p.collection!==undefined)checked(typeof p.collection==='boolean',path,'collection must be true or false');
  return p;
}
export function readContent(root){
  root=resolve(root);
  const config=name=>{const path=join(root,'_data',name+'.json');try{return JSON.parse(readFileSync(path,'utf8'));}catch(e){throw Error(path+': '+e.message);}};
  const objects=config('objects'), browseGroups=config('browse'), kindsToAreas=config('result-kinds'), searchExamples=config('search-examples');
  const retiredMapPages=config('redirects'), mergedResults=config('merged-results'), oldRecordPages=config('old-record-pages');
  const legacyOrder=config('legacy-order'), repository=config('repository'), contact=config('contact');
  const hints=Array.isArray(searchExamples) && searchExamples.flatMap(x=>
    typeof x==='string' ? [x] : x && Object.keys(x).length===2 ? [x.query,x.compact] : [null]);
  checked(list(hints) && hints.length>0 && hints.every(q=>q.trim()===q && q.length>0 && !/[\r\n]/.test(q)),'content/_data/search-examples.json','expected a nonempty list of distinct plain-text search hints');
  checked(contact && Object.keys(contact).length===1 && typeof contact.email==='string' && /^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(contact.email),'content/_data/contact.json','expected one plain email address in email');
  checked(repository && typeof repository==='object' && !Array.isArray(repository) && Object.keys(repository).every(k=>['url','branch'].includes(k)),'repository.json','expected {} or url and branch');
  if(Object.keys(repository).length){
    checked(typeof repository.url==='string' && /^https:\/\/github\.com\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(repository.url),'repository.json','expected https://github.com/OWNER/REPO');
    checked(typeof repository.branch==='string' && /^[a-zA-Z0-9._/-]+$/.test(repository.branch) && repository.branch.split('/').every(s=>s && s!=='.'&&s!=='..'),'repository.json','expected a branch name');
  }
  const groupById=new Map(browseGroups.map(g=>[g.id,g]));
  checked(groupById.size===browseGroups.length,'browse.json','duplicate subject');
  for(const [kind,area] of Object.entries(kindsToAreas))checked(kind.trim()&&(area===null||groupById.has(area)),'content/_data/result-kinds.json','unknown area for '+kind);
  for(const group of browseGroups)group.pages=[];
  const refs=[],entries=[],proposals=[],pagesMeta=new Map(),ids=new Set();let spherePage;
  for(const folder of readdirSync(root,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'en'))){
    if(folder.name==='_data'||folder.name.startsWith('.'))continue;
    checked(folder.isDirectory()&&slug.test(folder.name),root+'/'+folder.name,'expected a page directory named with lowercase words and hyphens');
    const id=folder.name,dir=join(root,id),path=join(dir,'page.yml'),p=manifest(path);
    checked(groupById.has(p.area),path,'unknown browse area '+p.area);
    pagesMeta.set(id,p);groupById.get(p.area).pages.push(id);
    const page={id,title:p.title,description:p.description,...(p.aliases?{aliases:p.aliases}:{}),...(p.collection?{collection:true}:{}),sections:[]};
    for (const key of searchKeys) if (p[key] !== undefined) page[key] = p[key];
    const files=readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'en'));
    const tables=new Set(),csvFiles=[];
    for(const file of files){
      if(file.name==='page.yml'||file.name.startsWith('.'))continue;
      checked(file.isFile(),dir+'/'+file.name,'expected a regular file');
      if(id==='spheres' && ['sources.json','stable-stems.csv','unstable-groups.csv'].includes(file.name))continue;
      if(file.name.endsWith('.csv')){csvFiles.push(file.name);continue;}
      checked(file.name.endsWith('.md'),dir+'/'+file.name,'expected a result .md or a referenced .csv table');
      const resultId=file.name.slice(0,-3),filePath=join(dir,file.name);
      checked(slug.test(resultId)&&!ids.has(resultId),filePath,'invalid or duplicate result ID '+resultId);
      ids.add(resultId);const {record,legacy}=readResult(filePath);
      checked(record.id===resultId,filePath,'ID must equal the filename');
      if(record.kind)checked(Object.hasOwn(kindsToAreas,record.kind),filePath,'unknown kind '+record.kind+'; see content/_data/result-kinds.json');
      if(record.table)tables.add(resultId+'.csv');
      (legacy==='proposal'?proposals:entries).push(record);
      page.sections.push({id:resultId,title:record.sectionTitle,members:[resultId]});
    }
    for(const filename of csvFiles)checked(tables.has(filename),join(dir,filename),'table has no corresponding Markdown result');
    checked(page.sections.length||id==='spheres',path,'page has no results');
    const sectionIds=new Set(page.sections.map(s=>s.id));
    for(const name of p.sectionOrder||[])checked(sectionIds.has(name),path,'unknown result in sectionOrder: '+name);
    sortBy(p.sectionOrder||[],page.sections);
    if(p.introduction!==undefined){
      checked(typeof p.introduction==='string' && p.introduction.trim(),path,'expected an introduction');
      page.introduction=p.introduction;
    }
    if(p.subsections!==undefined){
      checked(p.collection && list(p.subsections),path,'expected a list of subsections in a collection');
      for(const name of p.subsections){
        const at=page.sections.findIndex(s=>s.id===name);
        checked(at>0,path,'expected a preceding section for '+name);
        page.sections[at].subsection=true;
      }
    }
    // Group adjacent results. Only a collection has no privileged lead result.
    // Membership, ordering and permanent URLs come from the files and sectionOrder.
    if(p.sectionGroups!==undefined){
      checked(id!=='spheres' && p.sectionGroups && typeof p.sectionGroups==='object' && !Array.isArray(p.sectionGroups),path,'sectionGroups must be a mapping on a reference page');
      for(const [title,members] of Object.entries(p.sectionGroups)){
        checked(title.trim() && list(members) && members.length,path,'sectionGroups: expected a heading and a nonempty list of unique result IDs');
        const start=page.sections.findIndex(s=>s.id===members[0]);
        checked(start>=(p.collection?0:1) && members.every((name,i)=>page.sections[start+i]?.id===name && !page.sections[start+i].group),path,'sectionGroups: results must be consecutive, disjoint, and follow the main computation unless this is a collection: '+title);
        for(let i=0;i<members.length;i++)page.sections[start+i].group=title;
      }
    }
    if(p.sectionIntroductions!==undefined){
      const intros=p.sectionIntroductions;
      checked(intros && typeof intros==='object' && !Array.isArray(intros),path,'sectionIntroductions must map group titles to introductory sentences');
      for(const [title,intro] of Object.entries(intros)){
        const group=page.sections.filter(s=>s.group===title);
        checked(group.length>1 && typeof intro==='string' && intro.trim(),path,'expected an introduction for a group with at least two sections: '+title);
        group[0].groupIntro=intro;
      }
    }
    if(id==='spheres'){spherePage=page;spherePage.rowNotes=p.rowNotes||{};}
    else {checked(!p.rowNotes,path,'rowNotes is only for sphere tables');refs.push(page);}
  }
  checked(spherePage,'content/spheres','missing sphere page');
  // A former displayed title is an overview query, unlike an ordinary page alias which
  // may be a formula shared with an object, an individual record or a numerical lookup.
  const formerTitles=config('former-page-titles'), titlePath='content/_data/former-page-titles.json';
  checked(formerTitles && typeof formerTitles==='object' && !Array.isArray(formerTitles),titlePath,'expected page IDs with their former displayed titles');
  const pages=new Map([...refs,spherePage].map(page=>[page.id,page]));
  for(const [id,names] of Object.entries(formerTitles)){
    const page=pages.get(id);
    checked(page && list(names) && names.length && names.every(s=>s.trim() && (s===page.title || page.aliases?.includes(s))),titlePath,'unknown page or former title not in its aliases: '+id);
    page.formerTitles=names;
  }
  for(const group of browseGroups)group.pages.sort((a,b)=>(pagesMeta.get(a).browseOrder??Infinity)-(pagesMeta.get(b).browseOrder??Infinity));
  // Preserve old search tie breaks; newly discovered records need no registry entry.
  sortBy(legacyOrder.results,entries);sortBy(legacyOrder.results,proposals);sortBy(legacyOrder.pages,refs);
  const spheres=readSpheres(join(root,'spheres'));
  for(const [id,row] of Object.entries(spherePage.rowNotes)){
    const keys=Object.keys(row||{}).sort().join(',');
    const valid=keys==='stem'?spheres.stableStems.some(x=>x.stem===row.stem):keys==='degree,dimension'&&spheres.unstableGroups.some(x=>x.degree===row.degree&&x.dimension===row.dimension);
    checked(spherePage.sections.some(s=>s.id===id)&&valid,'content/spheres/page.yml','rowNotes: unknown section or table row '+id);
  }
  checked(mergedResults && typeof mergedResults==='object' && !Array.isArray(mergedResults),'content/_data/merged-results.json','expected old ID → current ID');
  for(const [from,to] of Object.entries(mergedResults))checked(slug.test(from)&&!ids.has(from)&&ids.has(to),'content/_data/merged-results.json','invalid or conflicting consolidation: '+from+' → '+to);
  checked(oldRecordPages && typeof oldRecordPages==='object' && !Array.isArray(oldRecordPages),'content/_data/old-record-pages.json','expected a record of historical page IDs');
  for(const [id,pages] of Object.entries(oldRecordPages))checked((ids.has(id)||Object.hasOwn(mergedResults,id))&&list(pages)&&pages.length&&pages.every(page=>slug.test(page)),'content/_data/old-record-pages.json','unknown record or invalid page list: '+id);
  const {pageDefaults,titleSections}=config('section-landings');
  for(const [id,at] of Object.entries(pageDefaults)) checked(pages.get(id)?.sections.some(s=>s.id===at),'section-landings.json','default section is not on page '+id);
  for(const [title,at] of Object.entries(titleSections)) {
    const page=[...pages.values()].find(p=>p.sections.some(s=>s.id===at));
    checked(page?.formerTitles?.includes(title),'section-landings.json','historical title must belong to the page of its section: '+title);
  }
  return {objects,entries,proposals,mergedResults,oldRecordPages,pageDefaults,titleSections,references:refs,spherePage,spheres,
    browseGroups,kindsToAreas,searchExamples,retiredMapPages,repository,contact};
}
