const browseById = new Map(catalog.browseGroups.map(group => [group.id,group]));
const browsePages = new Map([...subjects,[sphereSubject.id,sphereSubject]]);
const areaForPage = new Map(catalog.browseGroups.flatMap(group => group.pages.map(id => [id,group])));
const oldBrowseGroups = {
  'Coefficient rings and orientations':'groups', 'Height one and the image of J':'groups',
  'Finite spectra and periodic families':'groups', 'Classifying spaces and power operations':'homology',
  'Cooperations and homology comodules':'operations', 'Stabilizer groups and local spheres':'local',
  'Picard groups and duality':'functors', 'Elliptic cohomology and modular forms':'groups',
  'Characters, transfers and change of height':'maps', 'Algebraic K-theory and the cyclotomic trace':'trace',
};
function browseURL(area,object) {
  const params=new URLSearchParams();
  if(area)params.set('area',area);
  if(object)params.set('object',object);
  return params.size?'#browse?'+params:'#browse';
}
function browseCrumb(parent,pageId){
  const group=areaForPage.get(pageId);
  const div=tag('div','browse-crumb');
  div.append(link('#browse','','Browse'));
  if(group)div.append(' / ',typeset(link(browseURL(group.id)),group.label));
  parent.append(div);
}
function objectOption(o){
  // Native select options are plain text; full names distinguish close symbols.
  const symbol=o.symbol.replaceAll('E_n','Eₙ').replaceAll('BCp','BCₚ').replaceAll('CP∞','ℂP∞').replaceAll('HP∞','ℍP∞');
  return symbol+' — '+o.name;
}
const alphabetical = new Intl.Collator('en',{numeric:true,sensitivity:'variant'});
const sortedObjects=[...objects.values()].sort((a,b)=>alphabetical.compare(objectOption(a),objectOption(b)));
function browseControls(area,object){
  const filters=tag('div','browse-filters');
  const label=tag('label','','Object');label.htmlFor='browse-object';
  const select=tag('select','groups');select.id='browse-object';
  select.append(new Option('All objects',''));
  for(const o of sortedObjects)select.append(new Option(objectOption(o),o.id));
  select.value=object?.id||'';
  select.onchange=()=>{location.hash=browseURL(area?.id,select.value);};
  filters.append(label,select);
  if(object)filters.append(typeset(link(uri('object',object.id),'browse-profile'),'Calculations and maps for '+object.display));
  if(area||object)filters.append(link('#browse','clear-filters','Clear filters'));
  main.append(filters);
}
function browseMatches(pageId,object){
  if(pageId==='spheres')return !object||object.id==='sphere'?[recordById.get('sphere-third-stem')]:[];
  const records=recordsIn(browsePages.get(pageId));
  return object?records.filter(e=>e.objects.includes(object.id)):records;
}
function referenceItem(id,records,showMatches){
  const page=browsePages.get(id), row=tag('li','browse-item');
  row.append(typeset(link(overviewURL(page),'browse-ref'),page.title));
  if(showMatches && id!=='spheres'){
    const lines=tag('div','browse-matches');
    for(const record of records)lines.append(typeset(link(recordURL(record),'browse-section'),recordLabel(record)));
    row.append(lines);
  }
  return row;
}
function subjectSelector(area,object){
  const nav=tag('nav','area-links');nav.setAttribute('aria-label','Subjects');
  for(const [id,label] of [['','All subjects'],...catalog.browseGroups.map(g=>[g.id,g.label])]){
    const a=typeset(link(browseURL(id,object?.id)),label);
    if((area?.id||'')===id)a.setAttribute('aria-current','page');
    nav.append(a);
  }
  main.append(nav);
}
function browsePage(params){
  // A bookmark to the retired subject should still list all twelve original pages.
  const legacy=params.get('area')==='local' ? new Set([
    'local-sphere-homotopy','chromatic-splitting','height-one-moore-spectrum','height-two-finite-spectra',
    'morava-stabilizer-groups','morava-stabilizer-actions','morava-stabilizer-cyclic','morava-e-homotopy-fixed-points',
    'local-picard-groups','tmf-picard-groups','gross-hopkins-duality','chromatic-tate-fixed-points'
  ]) : null;
  const area=browseById.get(params.get('area')), object=objects.get(params.get('object'));
  main.append(heading('Browse'));
  if((params.has('area')&&!area&&!legacy)||(params.has('object')&&!object))main.append(tag('p','coverage','This link names a subject or object that is not indexed.'));
  browseControls(area,object);
  if(legacy)main.append(tag('p','scope','The pages formerly under “Local homotopy and duality” now appear under these subjects.'));
  const overview=!area&&!object&&!legacy;
  if(!overview)subjectSelector(area,object);
  if(object){
    const links=tag('div','browse-map-links');
    for(const [key,stem] of [['to','Maps into'],['from','Maps out of']]){
      if(allResults.some(e=>e.arrows?.some(a=>a.role==='named' && a[key]===object.id)))links.append(typeset(link(searchURL(stem+' '+object.symbol)),stem+' '+object.display));
    }
    if(links.childElementCount)main.append(links);
  }
  const panels=tag('div',overview?'browse-grid':'browse-results');
  let any=false;
  for(const group of area?[area]:catalog.browseGroups){
    // Each heading starts at a specific page and continues to the next heading.
    // Assign it before filtering so that hiding the first page preserves the group.
    let headingText='';
    const pages=group.pages.map(id=>{
      headingText=group.headings?.[id]??headingText;
      return {id,headingText,records:browseMatches(id,object)};
    }).filter(p=>p.records.length&&(!legacy||legacy.has(p.id)));
    if(!pages.length)continue;
    any=true;
    const sec=tag('section','browse-area'), h=tag('h2');
    const label=typeset(link(browseURL(group.id,object?.id),'browse-category'),group.label);
    h.append(label);sec.append(h);
    const visible=overview?(group.previews?pages.filter(p=>group.previews.includes(p.id)):pages.slice(0,3)):pages;
    const showHeadings=!overview&&(!object||pages[0].headingText!==pages.at(-1).headingText);
    let list,previous;
    for(const {id,records,headingText} of visible){
      if(!list||(showHeadings&&headingText!==previous)){
        if(showHeadings&&headingText)sec.append(rich('h3','browse-subheading',headingText));
        list=tag('ul','browse-list');
        sec.append(list);
        previous=headingText;
      }
      list.append(referenceItem(id,records,!!object));
    }
    if(overview)sec.append(link(browseURL(group.id),'browse-all',pages.length===1?'View subject':'All '+pages.length+' pages'));
    panels.append(sec);
  }
  main.append(panels);
  // A page has one place on the shelf. A section may answer a different kind
  // of question, e.g. the operations computed on the KU-homology page for BU.
  if(area){
    const related=catalog.browseRelated[area.id].map(id=>recordById.get(id)).filter(e=>!object||e.objects.includes(object.id));
    if(related.length){
      any=true;const sec=tag('section','browse-crosslist');sec.append(tag('h2','','On other pages'));
      const list=tag('ul','browse-list');
      for(const hit of related){const li=tag('li','browse-item');li.append(typeset(link(recordURL(hit),'browse-related'),recordLabel(hit)),rich('span','browse-parent',subjectByRecord.get(hit.id).title));list.append(li);}
      sec.append(list);main.append(sec);
    }
  }
  if(!any){
    const empty=tag('p','empty','Nothing indexed here. ');
    if(area&&object)empty.append(typeset(link(browseURL('',object.id)),'Every subject for '+object.display),' · ',typeset(link(browseURL(area.id)),'Every object in '+area.label));
    else empty.append(link('#browse','','All subjects'));
    main.append(empty);
  }
}
