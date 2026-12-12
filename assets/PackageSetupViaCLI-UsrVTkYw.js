import{Ct as e,E as t,Ft as n,Rt as r,St as i,T as a,Wt as o,_t as s,gt as c,ht as l,in as u,m as d,n as f,wt as p}from"./app-I5gWTzQU.js";import{t as m}from"./package-install-targets-BdS6c33n.js";import{t as h}from"./es-B5_qG4hB.js";var g={class:`theme-default-content custom`},_=[`innerHTML`],v=p({__name:`PackageSetupViaCLI`,props:{name:{type:String,default:``},version:{type:String,default:``}},setup(p){let{t:v}=d(),y=p,b=l(()=>`# ${f(v(`install-openupm-cli`))}
npm install -g openupm-cli

# ${f(v(`go-to-unity-project`))}
cd YOUR_UNITY_PROJECT_DIR

# ${f(v(`install-package`))}: ${y.name}
${m(y.name,y.version)}`),x=l(()=>`<pre><code class="hljs sh">${h.highlight(b.value,{language:`sh`}).value}</code></pre>`),S=l(()=>`modal-commandlinetool`),C=l(()=>({link:a(),text:v(`nodejs-link-text`)})),w=l(()=>({link:t(),text:`openupm-cli`}));return(t,a)=>{let l=r(`AutoLink`),d=r(`Modal`);return n(),s(d,{id:S.value},{title:o(()=>[i(u(t.$capitalize(t.$t(`install-via-command-line-interface`))),1)]),body:o(()=>[c(`p`,null,[i(u(t.$capitalize(t.$t(`prerequisites`)))+` : `,1),e(l,{item:C.value},null,8,[`item`]),i(` `+u(t.$t(`and`))+` `,1),e(l,{item:w.value},null,8,[`item`]),a[0]||=i(`. `,-1)]),c(`div`,g,[c(`div`,{class:`language-sh`,innerHTML:x.value},null,8,_)])]),_:1},8,[`id`])}}});export{v as default};