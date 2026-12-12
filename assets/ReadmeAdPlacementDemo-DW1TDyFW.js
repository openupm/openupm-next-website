import{Ct as e,Ft as t,It as n,Q as r,Yt as i,gt as a,ht as o,in as s,pt as c,tn as l,wt as u,yt as d}from"./app-I5gWTzQU.js";import{t as f}from"./PackageReadmeView-EGvM-aAx.js";var p={class:`readme-ad-placement-demo`},m={class:`demo-tabs`,"aria-label":`README ad placement fixtures`},h=[`onClick`],g={class:`demo-layout`},_={class:`demo-notes`},v={class:`demo-readme`},y=r(u({__name:`ReadmeAdPlacementDemo`,setup(r){let u=e=>`<p>Package README paragraph ${e} describes installation context, examples, compatibility notes, and practical usage details with enough body text to approximate real package documentation density.</p>`,y=(e,t,n)=>`<h2>${e}</h2>${Array.from({length:n},(e,n)=>u(t+n)).join(``)}`,b=[{title:`Balanced Sections`,summary:`Frequent headings with moderate body copy between sections.`,html:`<div>
      <h1>Balanced README</h1>
      ${y(`Install`,1,5)}
      ${y(`Quick Start`,6,7)}
      ${y(`Configuration`,13,8)}
      ${y(`Advanced Usage`,21,9)}
      ${y(`Troubleshooting`,30,5)}
    </div>`},{title:`Long Opening`,summary:`A long introduction before the first useful section heading.`,html:`<div>
      <h1>Long Opening README</h1>
      ${Array.from({length:15},(e,t)=>u(t+1)).join(``)}
      ${y(`Installation`,16,5)}
      ${y(`Examples`,21,7)}
      ${y(`Reference`,28,8)}
    </div>`},{title:`Sparse Headings`,summary:`Long content with only one late section boundary.`,html:`<div>
      <h1>Sparse README</h1>
      ${Array.from({length:22},(e,t)=>u(t+1)).join(``)}
      ${y(`Appendix`,23,4)}
    </div>`},{title:`No Sections`,summary:`Long content without section headings, showing the fallback placement.`,html:`<div>
      <h1>No Section README</h1>
      ${Array.from({length:26},(e,t)=>u(t+1)).join(``)}
    </div>`}],x=i(b[0].title),S=o(()=>b.find(e=>e.title===x.value)||b[0]);return(r,i)=>(t(),d(`div`,p,[a(`nav`,m,[(t(),d(c,null,n(b,e=>a(`button`,{key:e.title,class:l([`btn btn-link demo-tab`,{active:e.title===S.value.title}]),type:`button`,onClick:t=>x.value=e.title},s(e.title),11,h)),64))]),a(`section`,g,[a(`aside`,_,[i[0]||=a(`p`,{class:`demo-label`},`Fixture`,-1),a(`h2`,null,s(S.value.title),1),a(`p`,null,s(S.value.summary),1),i[1]||=a(`dl`,null,[a(`div`,null,[a(`dt`,null,`Package`),a(`dd`,null,`com.openupm.readme-ad-demo`)]),a(`div`,null,[a(`dt`,null,`Renderer`),a(`dd`,null,`PackageReadmeView`)])],-1)]),a(`article`,v,[e(f,{name:`com.openupm.readme-ad-demo`,"readme-html":S.value.html,"is-loading":!1},null,8,[`readme-html`])])])]))}}),[[`__scopeId`,`data-v-7cd82617`]]);export{y as default};