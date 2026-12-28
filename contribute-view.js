// Routes and feedback drafts stay local. No submission, API key or repository is required.
const feedbackTypes = new Map([
  ['result', {label:'Missing computation', intro:'If you think a page is missing a computation, or there’s a computation you’d like to see on its own page, please let me know', request:'In your request, please make sure to provide a reference (e.g. a link to the paper and a theorem or page number).', prompts:['Suggested topic:', 'Reference:']}],
  ['correction', {label:'Corrections & edits', intro:'If you spot a mistake or have a suggestion about the writing, organization, or formatting of a page, please let me know', request:'In your request, please state which page and which section needs to be edited, as well as what you’d change. For a mathematical correction, please include a reference (e.g. a link to the paper and a theorem or page number).', prompts:['Suggested change:', 'Reference (for corrections):']}],
  ['search', {label:'Search problem', intro:'If you know a result is in the database but it didn’t come up when you searched for it, please let me know', request:'In your request, please include your search terms and what you expected to find.', prompts:['What I expected to find:']}],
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
function emailContact(){
  const {email}=catalog.contact;
  const line=tag('p','feedback-email'), group=tag('span','email-address');
  const address=link('mailto:'+email,'email-text',email), copy=tag('button','copy-email');
  copy.type='button';
  copy.setAttribute('aria-label','Copy email address');
  copy.title='Copy email address';
  const copyIcon='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';
  const checkIcon='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12 5 5L20 6"/></svg>';
  copy.innerHTML=copyIcon;
  const status=tag('span','email-status');
  status.setAttribute('role','status');
  let timer;
  copy.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(email);
      copy.innerHTML=checkIcon;
      status.textContent='Copied!';
    }catch{
      if(!address.isConnected)return;
      window.getSelection()?.selectAllChildren(address);
      copy.innerHTML=copyIcon;
      status.textContent='Copy the address manually';
    }
    clearTimeout(timer);
    copy.removeAttribute('title');
    timer=setTimeout(()=>{
      status.textContent='';
      copy.innerHTML=copyIcon;
      copy.title='Copy email address';
    },1800);
  };
  group.append(address,'.',copy,status);
  line.append(catalog.repository.url?'Issues are public. You can also email me directly at ':'Email me directly at ',group);
  return line;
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
  const contactMethod=catalog.repository.url?' via GitHub or email.':' by email.';
  box.append(tag('p','',details.intro+contactMethod),tag('p','',details.request));
  if(catalog.repository.url){
    const params=new URLSearchParams({title:data.subject,body:data.body});
    const actions=tag('div','feedback-actions');
    actions.append(githubLink('/issues/new?'+params,'Open a GitHub issue','feedback-issue'));
    box.append(actions);
  }
  box.append(emailContact());
  article.append(box);
  const guide=tag('section','contributor-instructions');
  guide.append(tag('h2','','Writing up a computation'));
  const tip=tag('p');
  tip.append('If you’ve already written something up, feel free to email it to me as it is. Please include a reference or an argument. There’s also a ',guideDownload('template','result-template.md','worked example in Markdown'),' if you’d like to use the site’s format.');
  guide.append(tip);
  article.append(guide);
  if(catalog.repository.url){
    const branch=catalog.repository.branch.split('/').map(encodeURIComponent).join('/');
    const pr=tag('p');
    pr.append('To propose an edit on GitHub, use “Edit this section” below the result or ',githubLink('/compare','open a pull request'),' from your fork.');
    guide.append(pr);
    const resources=tag('section','contributor-resources');
    const list=tag('dl');
    for(const [path,title,description] of [
      ['/blob/'+branch+'/CONTRIBUTING.md','Contributor guide','How to edit a page or add a calculation on GitHub, step by step.'],
      ['/blob/'+branch+'/editorial/README.md','Using my skills','How to draft and review an entry with the agent skills I used for this site.'],
      ['/issues','Issues','Browse requests for computations and reports of errors.'],
      ['/pulls','Pull requests','Read and comment on proposed changes to the Index.'],
      ['','Repository','Browse the source files for the website and its entries.'],
    ]){
      const term=tag('dt');
      term.append(githubLink(path,title));
      list.append(term,tag('dd','',description));
    }
    resources.append(tag('h2','','More resources'),list);
    article.append(resources);
  }else guide.append(guideDownload('guide','README.md','Download the contributor guide'));
  main.append(article);
}
