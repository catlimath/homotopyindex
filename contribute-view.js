// Routes and feedback drafts stay local. No submission, API key or repository is required.
const feedbackTypes = new Map([
  ['result', {label:'Suggest a computation', request:'What computation would you like to see here? If you know a reference, a theorem or page number would be especially helpful.', prompts:['Suggested computation:', 'Reference (if known):']}],
  ['correction', {label:'Suggest an edit', request:'What would you change? If you’ve spotted a mathematical error, please give a reference or explain the correction if you can.', prompts:['Suggested change:', 'Reference or explanation (if applicable):']}],
  ['search', {label:'Report a search problem', request:'What did you type, and what were you hoping to find?', prompts:['What I expected to find:']}],
]);
function cleanQuery(value){
  return Array.from(String(value||'').toWellFormed().replace(/[\u0000-\u001f\u007f-\u009f]/g,' ').trim()).slice(0,160).join('');
}
function contributeURL(context={}){
  const p=new URLSearchParams();for(const [k,v] of Object.entries(context))if(v!==''&&v!=null)p.set(k,v);
  return '#contribute'+(p.size?'?'+p:'');
}
function feedbackContext(params){
  const kind=feedbackTypes.has(params.get('kind'))?params.get('kind'):'result';
  const pageId=params.get('page'),recordId=params.get('record');
  let page=pageId==='spheres'?sphereSubject:subjects.get(pageId),record=recordById.get(recordId);
  // A page-only draft from a retired subject belongs to the owner of its landing
  // section, but it is still a page draft, not a correction to a particular record.
  if(!recordId && Object.hasOwn(catalog.retiredMapPages,pageId))page=subjectByRecord.get(catalog.retiredMapPages[pageId][0]);
  // A bookmarked draft should keep its subject, but never infer a record from an unrelated page.
  if(kind==='correction' && Object.hasOwn(catalog.oldRecordPages,recordId) && catalog.oldRecordPages[recordId].includes(pageId)){
    const survivor=Object.hasOwn(catalog.mergedResults,recordId)?catalog.mergedResults[recordId]:recordId;
    record=recordById.get(survivor);page=subjectByRecord.get(survivor);
  }
  const validRecord=kind==='correction' && page && record && subjectByRecord.get(record.id)===page;
  const q=kind==='search'?cleanQuery(params.get('q')):'';
  const ctx={kind}, lines=[];let href='',label='',mathematical=false;
  const integer=k=>/^-?\d{1,15}$/.test(params.get(k)||'');
  if(q){ctx.q=q;href=searchURL(q);label='“'+q+'”';lines.push('Search: '+q);}
  else if(page && kind!=='search'){
    ctx.page=page.id;href=overviewURL(page);label=page.title;mathematical=true;
    lines.push('Page: '+page.id);
    if(validRecord){
      ctx.record=record.id;href=recordURL(record);label=recordLabel(record);
      lines.push('Section: '+record.id);
      for(const key of ['degree','residue'])if(integer(key)&&page!==sphereSubject){ctx[key]=params.get(key);href+='&'+key+'='+ctx[key];lines.push(key+': '+ctx[key]);}
    }else if(page===sphereSubject && kind==='correction' && ['stable','unstable'].includes(params.get('table'))){
      const type=params.get('table'),intent={type};ctx.table=type;
      let desc=type==='stable'?'Stable stems':'Unstable groups';
      for(const k of type==='stable'?['stem']:['degree','dimension'])if(integer(k)){intent[k]=Number(params.get(k));ctx[k]=String(intent[k]);desc+=' · '+k+' '+ctx[k];}
      href=sphereHref(intent);label=desc;mathematical=false;lines.push('Table: '+desc);
    }
  }
  // Drafts can be created from a local copy or a preview deployment.
  if(href)lines.push('Site link: https://homotopyindex.org/'+href);
  const details=feedbackTypes.get(kind);
  const subject=siteName+': '+details.label+(ctx.record?' — '+ctx.record:ctx.page?' — '+ctx.page:'');
  const body=[...lines,...(lines.length?['']:[]),...(kind==='search'&&!q?['Search terms:','']:[]),...(kind==='correction'&&!href?['Page or section:','']:[]),...details.prompts.flatMap(s=>[s,''])].join('\r\n');
  return {ctx,details,href,label,mathematical,subject,body};
}
function sendLinks(data){
  const {email}=catalog.contact, actions=tag('div','feedback-actions');
  // Encode the fields independently. The only recipient comes from build-time contact.json.
  const draft='mailto:'+email+'?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(data.body);
  actions.append(link(draft,'feedback-email','Draft an email'));
  if(catalog.repository.url){
    const params=new URLSearchParams({title:data.subject,body:data.body});
    actions.append(githubLink('/issues/new?'+params,'Open a GitHub issue','feedback-issue'));
  }
  return actions;
}
function githubLink(path,text,cls=''){
  const a=link(catalog.repository.url+path,cls,text);
  a.target='_blank';a.rel='noopener noreferrer';return a;
}
function guideDownload(key,name,text){
  const a=link('data:text/markdown;charset=utf-8,'+encodeURIComponent(catalog.contributorFiles[key]),'guide-download',text);a.download=name;return a;
}
function contributePage(params){
  const data=feedbackContext(params), {ctx,details}=data, article=tag('article','contributor-guide');
  article.append(heading('Contribute'));
  const box=tag('section','feedback-panel');
  const choices=tag('nav','feedback-kinds');choices.setAttribute('aria-label','Type of contribution');
  for(const [id,t] of feedbackTypes){
    const linkCtx=id===ctx.kind?ctx:{kind:id,...(ctx.page && id!=='search'?{page:ctx.page}:{})};
    const a=link(contributeURL(linkCtx),'',t.label);if(id===ctx.kind)a.setAttribute('aria-current','page');choices.append(a);
  }
  box.append(choices);
  if(data.href){const context=tag('p','feedback-context');context.append('About: ');const dest=link(data.href);if(data.mathematical)typeset(dest,data.label);else dest.textContent=data.label;context.append(dest);box.append(context);}
  box.append(tag('p','',details.request),sendLinks(data));
  const note=tag('p','feedback-note');
  note.append('You can also email me directly at ',link('mailto:'+catalog.contact.email,'',catalog.contact.email),'.');
  if(catalog.repository.url)note.append(' Issues are public.');
  box.append(note);
  article.append(box);
  const guide=tag('section','contributor-instructions');
  guide.append(tag('h2','','Writing up a computation'));
  const tip=tag('p');
  tip.append('If you’ve already written something up, feel free to ',link('mailto:'+catalog.contact.email,'','email it to me'),' as it is. Please include a reference or an argument. There’s also a ',guideDownload('template','result-template.md','worked example in Markdown'),' if you’d like to use the site’s format.');
  guide.append(tip);
  if(catalog.repository.url){
    const branch=catalog.repository.branch.split('/').map(encodeURIComponent).join('/');
    const pr=tag('p');
    pr.append('To propose an edit on GitHub, use “Edit this section” below the result or ',githubLink('/compare','open a pull request'),' from your fork.');
    guide.append(pr);
    const resources=tag('p','contributor-resources');
    resources.append(githubLink('/blob/'+branch+'/CONTRIBUTING.md','Contributor guide'),' · ',githubLink('/blob/'+branch+'/editorial/README.md','Optional LLM workflows'),' · ',githubLink('/issues','Issues'),' · ',githubLink('/pulls','Pull requests'),' · ',githubLink('','Repository'));
    guide.append(resources);
  }else guide.append(guideDownload('guide','README.md','Download the contributor guide'));
  article.append(guide);main.append(article);
}
