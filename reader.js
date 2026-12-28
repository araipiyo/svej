"use strict";
const doc = document.getElementById("doc");
const toc = document.getElementById("toc");
const query = document.getElementById("query");
const status = document.getElementById("status");
let original = "";
let marks = [];
let current = -1;
function node(tag, text) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
}
function inline(parent, text) {
  const re = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|\x60[^\x60\n]+\x60|https?:\/\/[^\s<>\u3000]+)/gu;
  let pos = 0;
  for (const m of text.matchAll(re)) {
    parent.append(document.createTextNode(text.slice(pos, m.index)));
    const v = m[0];
    if (v.startsWith("**")) parent.append(node("strong", v.slice(2, -2)));
    else if (v.startsWith("*")) parent.append(node("em", v.slice(1, -1)));
    else if (v.charCodeAt(0) === 96) parent.append(node("code", v.slice(1,-1)));
    else {
      const url = v.replace(/[。、「」）.,;]+$/u, "");
      const a = node("a",url);
      a.href=url; a.rel="noopener noreferrer";
      parent.append(a,document.createTextNode(v.slice(url.length)));
    }
    pos=m.index+v.length;
  }
  parent.append(document.createTextNode(text.slice(pos)));
}
function cellText(row) {
  return row.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(s=>s.trim());
}
function render(md) {
  doc.replaceChildren();
  toc.replaceChildren();
  const lines = md.replace(/\r\n/g,"\n").split("\n");
  let i=0, seq=0;
  const isStart = s => !s.trim() || /^#{1,6}\s|^---+$|^\s*\||^>\s?|^\s*[-*]\s+|^\s*\d+\.\s+/.test(s);
  while(i<lines.length) {
    let s=lines[i];
    if (!s.trim()) {i++;continue;}
    const h=s.match(/^(#{1,6})\s+(.+)$/);
    if(h) {
      const e=node("h"+h[1].length);
      e.id="section-"+(++seq);
      inline(e,h[2]); doc.append(e);
      if(h[1].length<=3 && seq>2) {
        const a=node("a",h[2]);
        a.href="#"+e.id;
        if(h[1].length===3)a.className="subnav";
        toc.append(a);
      }
      i++;continue;
    }
    if(/^---+$/.test(s)){doc.append(node("hr"));i++;continue;}
    if(s.trim().startsWith("|") && i+1<lines.length && /^\s*\|?[\s:|-]+\|\s*$/.test(lines[i+1])) {
      const wrap=node("div");wrap.className="table-scroll";
      const table=node("table"), thead=node("thead"), tbody=node("tbody"), tr=node("tr");
      for(const c of cellText(s)){const th=node("th");th.scope="col";inline(th,c);tr.append(th);}
      thead.append(tr);table.append(thead,tbody);i+=2;
      while(i<lines.length&&lines[i].trim().startsWith("|")){
        const r=node("tr");for(const c of cellText(lines[i])){const td=node("td");inline(td,c);r.append(td);}tbody.append(r);i++;
      }
      wrap.append(table);doc.append(wrap);continue;
    }
    if(/^>\s?/.test(s)){const b=node("blockquote"),p=node("p");while(i<lines.length&&/^>\s?/.test(lines[i])){inline(p,lines[i].replace(/^>\s?/,""));i++;if(i<lines.length&&/^>\s?/.test(lines[i]))p.append(node("br"));}b.append(p);doc.append(b);continue;}
    const listType = /^\s*[-*]\s+/.test(s)?"ul": /^\s*\d+\.\s+/.test(s)?"ol":"";
    if(listType){const l=node(listType);const pattern=listType==="ul"?/^\s*[-*]\s+/:/^\s*\d+\.\s+/;while(i<lines.length&&pattern.test(lines[i])){const li=node("li");inline(li,lines[i++].replace(pattern,""));l.append(li);}doc.append(l);continue;}
    const p=node("p");inline(p,s.trim());i++;
    while(i<lines.length&&!isStart(lines[i])){p.append(node("br"));inline(p,lines[i++].trim());}
    doc.append(p);
  }
}
function search() {
  doc.querySelectorAll("mark").forEach(m=>m.replaceWith(document.createTextNode(m.textContent)));
  doc.normalize();marks=[];current=-1;
  const q=query.value.trim();
  if(!q){status.textContent="";return;}
  const walk=document.createTreeWalker(doc,NodeFilter.SHOW_TEXT);
  let t;const texts=[];
  while((t=walk.nextNode()))if(!t.parentElement.closest("script,style"))texts.push(t);
  const needle=q.toLocaleLowerCase();
  for(const t of texts){
    const value=t.nodeValue,lower=value.toLocaleLowerCase();
    let start=0,hit=lower.indexOf(needle);
    if(hit<0)continue;
    const frag=document.createDocumentFragment();
    while(hit>=0){
      frag.append(document.createTextNode(value.slice(start,hit)));
      const m=node("mark",value.slice(hit,hit+q.length));marks.push(m);frag.append(m);
      start=hit+q.length;hit=lower.indexOf(needle,start);
    }
    frag.append(document.createTextNode(value.slice(start)));t.replaceWith(frag);
  }
  status.textContent=marks.length?marks.length+" 件（Enterで次へ）":"一致なし";
}
query.addEventListener("input",search);
query.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&marks.length){
    e.preventDefault();current=(current+(e.shiftKey?-1:1)+marks.length)%marks.length;
    marks[current].scrollIntoView({block:"center",behavior:"smooth"});
    status.textContent=(current+1)+" / "+marks.length+" 件";
  }
});
fetch("SVEBOK_v0.1_ja.md").then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.text();}).then(md=>{
  original=md;render(original);search();
  if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView();}
}).catch(()=>{doc.replaceChildren(node("p","本文を読み込めませんでした。"));const a=node("a","Markdown原文を開く");a.href="SVEBOK_v0.1_ja.md";doc.append(a);});
