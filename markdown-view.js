// A small Markdown subset for result bodies: paragraphs with soft wraps, - * + and 1. 1)
// lists (nested by indentation), **strong**, *emphasis*, `code`, [text](https://...) and
// [text](#internal). Author text is never parsed as HTML: every node is built with
// createElement/textContent. TeX is replaced by private-use placeholders before anything
// else, with the same pattern as typeset(), so nothing inside $...$ or $$...$$ is read as
// Markdown. Underscores are always literal.
const mdMathPattern=/\$\$[\s\S]*?\$\$(?:[ \t]+\{\.(primary|computation)\})?|\$[^$]+?\$/g, mdFirst=0xE000, mdLast=0xF8FF;
const mdIsHole=ch=>ch!==undefined&&ch.charCodeAt(0)>=mdFirst&&ch.charCodeAt(0)<=mdLast;
function mdProtect(text){
  const math=[];
  const body=String(text).replace(/\r\n?/g,'\n').replace(new RegExp(mdMathPattern.source+'|[\\uE000-\\uF8FF]','g'),(source,role)=>{
    if(source.length===1&&mdIsHole(source))return '\uFFFD'; // a stray private-use character, not a formula
    if(mdFirst+math.length>mdLast)throw new Error('Too many formulas in one Markdown body');
    // A primary computation also supplies the search excerpt. Keep both
    // display modifiers out of the TeX used for typesetting and copying.
    if(role)source=source.slice(0,source.lastIndexOf('{')).trimEnd();
    math.push({source,role,display:source.startsWith('$$')});return String.fromCharCode(mdFirst+math.length-1);
  }).replace(/\t/g,'    ');
  return {body,math};
}
function mdItem(line){
  const m=/^( {0,3})([-+*]|(\d{1,9})([.)]))( +)(\S.*)$/.exec(line);if(!m)return null;
  const spaces=m[5].length>4?1:m[5].length;
  return {ordered:m[3]!==undefined,mark:m[4]||m[2],start:m[3]===undefined?1:Number(m[3]),content:m[6],contentIndent:m[1].length+m[2].length+spaces};
}
function mdBlocks(lines){
  const out=[];
  for(let i=0;i<lines.length;){
    if(!lines[i].trim()){i++;continue;}
    if(mdItem(lines[i])){const [list,next]=mdList(lines,i);out.push(list);i=next;continue;}
    const para=[lines[i++].trim()];
    // As in CommonMark, only a bullet or an item numbered 1 interrupts a paragraph.
    while(i<lines.length&&lines[i].trim()){const item=mdItem(lines[i]);if(item&&item.start===1)break;para.push(lines[i++].trim());}
    out.push({type:'p',text:para.join('\n')});
  }
  return out;
}
function mdList(lines,i){
  const first=mdItem(lines[i]),list={type:'list',ordered:first.ordered,start:first.start,loose:false,items:[]};
  const sibling=line=>{const m=mdItem(line);return m&&m.ordered===first.ordered&&m.mark===first.mark?m:null;};
  let item;
  while(i<lines.length&&(item=sibling(lines[i]))){
    const body=[item.content];let blank=false;i++;
    while(i<lines.length){
      const line=lines[i];
      if(!line.trim()){blank=true;body.push('');i++;continue;}
      if(line.match(/^ */)[0].length>=item.contentIndent){body.push(line.slice(item.contentIndent));blank=false;i++;continue;}
      if(blank||mdItem(line))break;
      body.push(line.trim());i++; // lazy continuation of a soft-wrapped item
    }
    let trailing=0;while(!body[body.length-1].trim()){body.pop();trailing++;}
    if(body.includes(''))list.loose=true;
    list.items.push(mdBlocks(body));
    if(trailing){if(i<lines.length&&sibling(lines[i]))list.loose=true;else break;}
  }
  return [list,i];
}
// Closing backtick run of exactly n, not crossing a formula; -1 if none.
function mdTicks(s,from,n){
  for(let j=from;j<s.length;){
    if(mdIsHole(s[j]))return -1;
    if(s[j]!=='`'){j++;continue;}
    let k=j;while(s[k]==='`')k++;
    if(k-j===n)return j;j=k;
  }
  return -1;
}
function mdHref(dest){
  if(/^#[\w.~\/?=&%+:-]*$/.test(dest))return {href:dest,external:false};
  if(/^https?:\/\/[^\s<>"'`\\\u0000-\u001f\u007f-\u009f\uE000-\uF8FF]+$/i.test(dest)){
    try{const u=new URL(dest);if(['http:','https:'].includes(u.protocol)&&u.hostname&&!u.username&&!u.password)return {href:u.href,external:true};}catch{}
  }
  return null;
}
// [label](destination) starting at s[i]==='['; null if the brackets do not form a link.
function mdLink(s,i){
  let depth=0,j=i;
  for(;j<s.length;j++){
    const c=s[j];
    if(c==='\\'){j++;continue;}
    if(c==='`'){let k=j;while(s[k]==='`')k++;const close=mdTicks(s,k,k-j);if(close>=0)j=close+(k-j)-1;else j=k-1;continue;}
    if(c==='[')depth++;
    else if(c===']'&&--depth===0)break;
  }
  if(j>=s.length||s[j+1]!=='(')return null;
  let k=j+2,parens=0;
  for(;k<s.length;k++){
    const c=s[k];
    if(/\s/.test(c))return null; // titles and spaces in destinations are not supported
    if(c==='(')parens++;
    else if(c===')'){if(!parens)break;parens--;}
  }
  if(k>=s.length)return null;
  const dest=s.slice(j+2,k),target=mdHref(dest);
  return {end:k+1,node:{t:'link',dest,href:target?.href??null,external:!!target?.external,c:mdInline(s.slice(i+1,j),true)}};
}
const mdSpace=ch=>ch===undefined||/\s/.test(ch), mdPunct=ch=>ch!==undefined&&/[\p{P}\p{S}]/u.test(ch);
function mdInline(s,inLink=false){
  const items=[];let text='';
  const flush=()=>{if(text)items.push({t:'text',v:text});text='';};
  for(let i=0;i<s.length;){
    const c=s[i];
    if(mdIsHole(c)){flush();items.push({t:'math',i:c.charCodeAt(0)-mdFirst});i++;continue;}
    if(c==='\\'&&/[!-\/:-@\[-`{-~]/.test(s[i+1]??'')){text+=s[i+1];i+=2;continue;}
    if(c==='`'){
      let k=i;while(s[k]==='`')k++;
      const close=mdTicks(s,k,k-i);
      if(close<0){text+=s.slice(i,k);i=k;continue;}
      let v=s.slice(k,close).replace(/\n/g,' ');if(v.length>2&&v.startsWith(' ')&&v.endsWith(' ')&&v.trim())v=v.slice(1,-1);
      flush();items.push({t:'code',v});i=close+(k-i);continue;
    }
    if(c==='['&&!inLink){const found=mdLink(s,i);if(found){flush();items.push(found.node);i=found.end;continue;}}
    if(c==='*'){
      let k=i;while(s[k]==='*')k++;
      const before=s[i-1],after=s[k];
      const open=!mdSpace(after)&&(!mdPunct(after)||mdSpace(before)||mdPunct(before));
      const close=!mdSpace(before)&&(!mdPunct(before)||mdSpace(after)||mdPunct(after));
      flush();items.push({t:'delim',n:k-i,length:k-i,open,close});i=k;continue;
    }
    text+=c;i++;
  }
  flush();return mdEmphasis(items);
}
// CommonMark's delimiter algorithm, for * only.
function mdEmphasis(items){
  for(let k=0;k<items.length;k++){
    const closer=items[k];
    if(closer.t!=='delim'||!closer.close||!closer.n)continue;
    let o=k-1;
    for(;o>=0;o--){
      const op=items[o];
      if(op.t!=='delim'||!op.open||!op.n)continue;
      if(((op.open&&op.close)||(closer.open&&closer.close))&&(op.length+closer.length)%3===0&&(op.length%3||closer.length%3))continue;
      break;
    }
    if(o<0)continue;
    const op=items[o],use=op.n>=2&&closer.n>=2?2:1;
    op.n-=use;closer.n-=use;
    items.splice(o+1,k-o-1,{t:use===2?'strong':'em',c:items.slice(o+1,k)});
    k=o+1; // the closer follows the new node; revisit it if it has delimiters left
  }
  return mdFinish(items);
}
// Leftover delimiters become literal asterisks; adjacent text merges.
function mdFinish(items){
  const out=[];
  for(const x of items){
    const y=x.t==='delim'?{t:'text',v:'*'.repeat(x.n)}:x.t==='strong'||x.t==='em'?{...x,c:mdFinish(x.c)}:x;
    if(y.t==='text'&&!y.v)continue;
    if(y.t==='text'&&out.at(-1)?.t==='text')out.at(-1).v+=y.v;else out.push(y);
  }
  return out;
}
function markdownTree(text){const {body,math}=mdProtect(text);return {blocks:mdBlocks(body.split('\n')),math};}
// A paragraph's text split at display formulas, which always render as blocks.
function mdRuns(text,math){
  const runs=[];let current='';
  const flush=()=>{const inline=mdInline(current.trim());if(inline.length)runs.push({inline});current='';};
  for(const ch of text){
    if(mdIsHole(ch)&&math[ch.charCodeAt(0)-mdFirst].display){flush();runs.push({display:ch.charCodeAt(0)-mdFirst});}
    else current+=ch;
  }
  flush();return runs;
}
function mdAppendInline(el,nodes,math){
  for(const n of nodes){
    if(n.t==='text')el.append(document.createTextNode(n.v));
    else if(n.t==='math')typeset(el,math[n.i].source);
    else if(n.t==='code')el.append(tag('code','md-code',n.v));
    else if(n.t==='strong'||n.t==='em')mdAppendInline(el.appendChild(tag(n.t)),n.c,math);
    else if(n.t==='link'&&!n.href)mdAppendInline(el,n.c,math); // unsafe destination: keep only the label
    else if(n.t==='link'){const a=link(n.href);if(n.external){a.target='_blank';a.rel='noopener noreferrer';}mdAppendInline(a,n.c,math);el.append(a);}
  }
}
function mdAppendBlocks(el,blocks,math,wrap=true){
  for(const b of blocks){
    if(b.type==='p'){
      for(const run of mdRuns(b.text,math)){
        if(run.display!==undefined){
          const {source,role}=math[run.display];
          typeset(el,source);
          if(role)el.lastElementChild.classList.add('computation');
        }
        else if(wrap){const p=tag('p');mdAppendInline(p,run.inline,math);
          const lead=p.firstChild;if(lead?.nodeName==='STRONG'&&/^Examples?\.$/.test(lead.textContent))lead.classList.add('example-label');
          el.append(p);}
        else mdAppendInline(el,run.inline,math);
      }
    }else{
      const list=tag(b.ordered?'ol':'ul','md-list');
      if(b.ordered&&b.start!==1)list.start=b.start;
      for(const item of b.items){const li=tag('li');mdAppendBlocks(li,item,math,b.loose);list.append(li);}
      el.append(list);
    }
  }
}
function markdown(el,text){const {blocks,math}=markdownTree(text);mdAppendBlocks(el,blocks,math);return el;}
// The build and browser use the same parser for excerpt sentences, including TeX and Markdown links.
function exampleTitle(title){return /^(Examples?)(?:\.\s*(.*)|$)/.exec(title);}
globalThis.ExcerptMarkdown = { exampleTitle, protect:mdProtect, inline:mdInline, first:mdFirst };
// Plain text of a body for search: TeX kept as written, markup and link destinations dropped.
function markdownText(text){
  const {blocks,math}=markdownTree(text);
  const inline=nodes=>nodes.map(n=>n.t==='text'||n.t==='code'?n.v:n.t==='math'?math[n.i].source:inline(n.c)).join('');
  const block=b=>b.type==='p'?mdRuns(b.text,math).map(r=>r.display!==undefined?math[r.display].source:inline(r.inline)).join(' '):b.items.map(item=>item.map(block).join(' ')).join(' ');
  return blocks.map(block).join(' ');
}
