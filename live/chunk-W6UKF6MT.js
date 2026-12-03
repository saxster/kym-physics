import{a as I,b as G,c as j,e as ot}from"./chunk-J3HHUW2Z.js";function Ot(e,s,f,{mountBoard:l,subject:$="maths",cssText:a=""}={}){if(!e||typeof e.register!="function"||typeof l!="function")return;function i(){if(!a||typeof document>"u"||document.getElementById("kym-atlas-board-css"))return;let d=document.createElement("style");d.id="kym-atlas-board-css",d.textContent=a,document.head.appendChild(d)}e.register(s,(d,n={})=>{let o=String(n.board||n.boardId||n.id||"").trim(),c=f&&o?f[o]:null;if(!c){d.textContent="";let w=document.createElement("p");return w.className="board-missing",w.textContent=`Interactive board "${o||"unknown"}" could not be found.`,d.appendChild(w),{destroy(){}}}i();let r=n.variant||(c.kind==="mistake"?"micro":"full"),h=r==="micro"||c.kind==="mistake",y=n.openLabel||c.ctaLabel||(h?"See why it breaks":"Play the board"),F=h?"Hide check":"Hide the board",p=document.createElement("div");p.className="kym-board-disclosure";let x=document.createElement("div");x.className="kym-board-disclosure-bar";let u=document.createElement("button");u.type="button",u.className="kym-board-toggle",u.setAttribute("aria-expanded","true"),u.textContent=F;let m=document.createElement("span");m.className="kym-board-disclosure-hint",m.textContent=c.title||"",x.append(u,m);let M=document.createElement("div");M.className="kym-board-stage-slot",M.hidden=!1,p.append(x,M),d.textContent="",d.appendChild(p);let k=null,b=!1;function L(w){b=!!w,u.setAttribute("aria-expanded",String(b)),u.textContent=b?F:y,M.hidden=!b,b&&!k?k=l(M,c,{subject:n.subject||c.subject||$,variant:r}):!b&&k&&k.pause?.()}let z=()=>L(!b);return u.addEventListener("click",z),n.collapsed!==!0&&L(!0),{destroy(){u.removeEventListener("click",z);try{k?.destroy?.()}catch{}k=null}}})}var ge=Object.freeze([.75,1,1.25,1.5]),Re=Object.freeze({maths:Object.freeze({legend:Object.freeze([{role:"given",label:"Starting numbers"},{role:"moves",label:"What changes"},{role:"stays",label:"What stays the same"}]),variantLabel:"New numbers",textModeLabel:"Text solution",diagramAriaLabel:"Mathematical diagram"}),physics:Object.freeze({legend:Object.freeze([{role:"given",label:"Given quantities"},{role:"moves",label:"What changes"},{role:"stays",label:"What is conserved"}]),variantLabel:"New conditions",textModeLabel:"Text solution",diagramAriaLabel:"Physics diagram"}),chemistry:Object.freeze({legend:Object.freeze([{role:"given",label:"Starting substances"},{role:"moves",label:"What shifts"},{role:"stays",label:"Conserved atoms & charge"}]),variantLabel:"New conditions",textModeLabel:"Text walkthrough",diagramAriaLabel:"Chemistry diagram"}),biology:Object.freeze({legend:Object.freeze([{role:"given",label:"Structure & starting state"},{role:"moves",label:"Active process"},{role:"stays",label:"Living rule"}]),variantLabel:"New specimen",textModeLabel:"Text walkthrough",diagramAriaLabel:"Biology diagram"})}),it=Object.freeze({rightleftharpoons:"\u21CC",rightarrow:"\u2192",leftarrow:"\u2190",Delta:"\u0394",lambda:"\u03BB",Omega:"\u03A9",mu:"\u03BC",theta:"\u03B8",pi:"\u03C0",rho:"\u03C1",Phi:"\u03A6",phi:"\u03C6",alpha:"\u03B1",beta:"\u03B2",gamma:"\u03B3",delta:"\u03B4",Psi:"\u03A8",uparrow:"\u2191",downarrow:"\u2193",quad:"  ",cdot:"\xB7",cdots:"\u22EF",times:"\xD7",circ:"\xB0",neq:"\u2260",approx:"\u2248",sim:"\u223C",propto:"\u221D",perp:"\u22A5",gg:"\u226B",ll:"\u226A",pm:"\xB1"}),xt=/^\d*[+−-]$/,Z=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Oe=Object.freeze({given:"given",blue:"given",moves:"moves",red:"moves",stays:"stays",amber:"stays",yellow:"stays",proven:"proven",green:"proven"});function ce(e,s){if(e[s]!=="{")return null;let f=1,l=s+1;for(;l<e.length&&f>0;)e[l]==="{"?f++:e[l]==="}"&&f--,l++;return f!==0?null:{content:e.slice(s+1,l-1),nextIndex:l}}function We(e){return Z(e).replace(/&lt;=&gt;/g,"\u21CC").replace(/&lt;-&gt;/g,"\u21CC").replace(/&lt;=/g,"\u2264").replace(/&gt;=/g,"\u2265").replace(/!=/g,"\u2260").replace(/-&gt;/g,"\u2192").replace(/\+-/g,"\xB1")}function nt(e){return We(e).replace(/-/g,"\u2212")}function Y(e){let s=String(e??""),f="",l=0;for(;l<s.length;){if(s.startsWith("\\frac{",l)){let a=ce(s,l+5);if(a&&s[a.nextIndex]==="{"){let i=ce(s,a.nextIndex);if(i){f+=`<span class="ab-frac"><span class="ab-num">${Y(a.content)}</span><span class="ab-den">${Y(i.content)}</span></span>`,l=i.nextIndex;continue}}}if(s.startsWith("\\sqrt{",l)){let a=ce(s,l+5);if(a){f+=`<span class="ab-sqrt"><span class="ab-sqrt-sign" aria-hidden="true">\u221A</span><span class="ab-rad">${Y(a.content)}</span></span>`,l=a.nextIndex;continue}}if(s.startsWith("\\text{",l)){let a=ce(s,l+5);if(a){f+=`<span class="ab-text">${Y(a.content)}</span>`,l=a.nextIndex;continue}}if(s.startsWith("\\xrightarrow{",l)){let a=ce(s,l+12);if(a){f+=`<span class="ab-xarrow"><span class="ab-xarrow-lbl">${Y(a.content)}</span><span class="ab-xarrow-sym" aria-hidden="true">\u2192</span></span>`,l=a.nextIndex;continue}}if(s.startsWith("\\xrightleftharpoons{",l)){let a=ce(s,l+19);if(a){f+=`<span class="ab-xarrow ab-eq-arrow"><span class="ab-xarrow-lbl">${Y(a.content)}</span><span class="ab-xarrow-sym" aria-hidden="true">\u21CC</span></span>`,l=a.nextIndex;continue}}if(s.startsWith("\\%",l)){f+="%",l+=2;continue}if(s.startsWith("\\&",l)){f+="&amp;",l+=2;continue}if(s.startsWith("\\;",l)||s.startsWith("\\,",l)){f+=" ",l+=2;continue}if(s.startsWith("\\{",l)){f+="{",l+=2;continue}if(s.startsWith("\\}",l)){f+="}",l+=2;continue}if(s.startsWith("\\mid",l)&&!/[A-Za-z]/.test(s[l+4]||"")){f+='<span class="ab-mid">|</span>',l+=4;continue}if(s.startsWith("\\not<",l)){f+="\u226E",l+=5;continue}if(s.startsWith("\\not>",l)){f+="\u226F",l+=5;continue}if(s.startsWith("\\not=",l)){f+="\u2260",l+=5;continue}if(s[l]==="\\"){let a=/^\\([A-Za-z]+)/.exec(s.slice(l));if(a&&Object.prototype.hasOwnProperty.call(it,a[1])){f+=it[a[1]],l+=a[0].length;continue}}if(s[l]==="{"){let a=s.indexOf(":",l+1);if(a>l+1&&a-l<=10){let i=s.slice(l+1,a).toLowerCase(),d=Oe[i];if(d){let n=ce(s,l);if(n){let o=n.content.slice(a-l);f+=`<span class="ab-byrne ab-byrne-${d}" data-byrne="${d}">${Y(o)}</span>`,l=n.nextIndex;continue}}}}if(s[l]==="^")if(s[l+1]==="{"){let a=ce(s,l+1);if(a){let i=a.content.trim();xt.test(i)?f+=`<sup class="ab-sup ab-charge">${nt(i)}</sup>`:f+=`<sup class="ab-sup">${Y(a.content)}</sup>`,l=a.nextIndex;continue}}else{let a=/^(\d*[+−-])(?![0-9])/.exec(s.slice(l+1));if(a){f+=`<sup class="ab-sup ab-charge">${nt(a[1])}</sup>`,l+=1+a[1].length;continue}let i=/^([−-]?\d+|[A-Za-z])/.exec(s.slice(l+1));if(i){f+=`<sup class="ab-sup">${We(i[1])}</sup>`,l+=1+i[1].length;continue}}if(s[l]==="_")if(s[l+1]==="{"){let a=ce(s,l+1);if(a){f+=`<sub class="ab-sub">${Y(a.content)}</sub>`,l=a.nextIndex;continue}}else{let a=/^(\d+|[A-Za-z])/.exec(s.slice(l+1));if(a){f+=`<sub class="ab-sub">${We(a[1])}</sub>`,l+=1+a[1].length;continue}}let $=l+1;for(;$<s.length&&s[$]!=="{"&&s[$]!=="\\"&&s[$]!=="^"&&s[$]!=="_";)$++;f+=We(s.slice(l,$)),l=$}return f}function $e(e,s={}){let f=s?.subject==="chemistry"?" reacts to form ":" gives ",l=String(e??""),$="";for(;l!==$;)$=l,l=l.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1 over $2").replace(/\\sqrt\{([^{}]+)\}/g,"square root of $1").replace(/\\text\{([^{}]*)\}/g,"$1").replace(/\\xrightleftharpoons\{([^{}]*)\}/g," ($1) is in equilibrium with ").replace(/\\xrightarrow\{([^{}]*)\}/g," ($1) to ").replace(/\\rightleftharpoons(?![A-Za-z])/g," is in equilibrium with ").replace(/\\rightarrow(?![A-Za-z])/g,f).replace(/\\leftarrow(?![A-Za-z])/g," pulls left from ").replace(/\\Delta(?![A-Za-z])/g,"delta ").replace(/\\delta(?![A-Za-z])/g,"partial ").replace(/\\Psi(?![A-Za-z])/g,"water potential ").replace(/\\uparrow(?![A-Za-z])/g," increases ").replace(/\\downarrow(?![A-Za-z])/g," decreases ").replace(/\\quad(?![A-Za-z])/g,", ").replace(/\\;|\\,/g," ").replace(/\\\{|\\\}/g,"").replace(/\{,\}/g,",").replace(/\\lambda(?![A-Za-z])/g,"lambda ").replace(/\\Omega(?![A-Za-z])/g," ohms").replace(/\\mu(?![A-Za-z])/g,"micro").replace(/\\theta(?![A-Za-z])/g,"theta ").replace(/\\pi(?![A-Za-z])/g,"pi").replace(/\\rho(?![A-Za-z])/g,"rho ").replace(/\\Phi(?![A-Za-z])/g,"flux ").replace(/\\phi(?![A-Za-z])/g,"threshold ").replace(/\\alpha(?![A-Za-z])/g,"alpha ").replace(/\\beta(?![A-Za-z])/g,"beta ").replace(/\\gamma(?![A-Za-z])/g,"gamma ").replace(/\\cdots(?![A-Za-z])/g," and so on ").replace(/\\cdot(?![A-Za-z])/g," ").replace(/\\times(?![A-Za-z])/g," times ").replace(/\\circ(?![A-Za-z])/g," degrees").replace(/\\neq(?![A-Za-z])/g," does not equal ").replace(/\\approx(?![A-Za-z])/g," is about ").replace(/\\sim(?![A-Za-z])/g," about ").replace(/\\propto(?![A-Za-z])/g," is proportional to ").replace(/\\perp(?![A-Za-z])/g," is perpendicular to ").replace(/\\gg(?![A-Za-z])/g," is much greater than ").replace(/\\ll(?![A-Za-z])/g," is much less than ").replace(/\\pm(?![A-Za-z])/g," plus or minus ").replace(/\\&/g," and ").replace(/\\%/g,"%").replace(/\\mid(?![A-Za-z])/g," given ").replace(/\\not</g," is not less than ").replace(/\\not>/g," is not greater than ").replace(/\\not=/g," does not equal ").replace(/\{(?:given|blue|moves|red|stays|amber|yellow|proven|green):([^{}]*)\}/gi,"$1");for(l=l.replace(/([a-z])([A-Z])(?=[A-Za-z0-9]*[_^])/g,"$1 $2").replace(/([A-Z])([A-Z])(?=[_^])/g,"$1 $2"),l=l.replace(/\bm\s*s\^\{?[−-]2\}?(?![A-Za-z0-9])/g,"metres per second squared").replace(/\bm\/s\^\{?2\}?(?![A-Za-z0-9])/g,"metres per second squared").replace(/\bm\s*s\^\{?[−-]1\}?(?![A-Za-z0-9])/g,"metres per second").replace(/\bmol\s*dm\^\{?[−-]3\}?(?![A-Za-z0-9])/g,"moles per decimetre cubed").replace(/\bmol\/dm\^\{?3\}?(?![A-Za-z0-9])/g,"moles per decimetre cubed"),l=l.replace(/\^\{(\d*)([+−-])\}/g,(a,i,d)=>` ${i?`${i} `:""}${d==="+"?"plus":"minus"}`).replace(/\^(\d*)([+−-])(?![0-9])/g,(a,i,d)=>` ${i?`${i} `:""}${d==="+"?"plus":"minus"}`),l=l.replace(/\^\{([^{}]+)\}/g,(a,i)=>i==="2"?" squared":i==="3"?" cubed":` to the power of ${i}`).replace(/\^([−-]?\d+|[A-Za-z])/g,(a,i)=>i==="2"?" squared":i==="3"?" cubed":` to the power of ${i}`).replace(/_\{([^{}]+)\}(?=[A-Z])/g," $1 ").replace(/_\{([^{}]+)\}/g," $1").replace(/_(\d+|[A-Za-z])(?=[A-Z])/g," $1 ").replace(/_(\d+|[A-Za-z])/g," $1"),$="";l!==$;)$=l,l=l.replace(/\{(?:given|blue|moves|red|stays|amber|yellow|proven|green):([^{}]*)\}/gi,"$1");return l.replace(/<=>|<->|⇌/g," is in equilibrium with ").replace(/->|→/g,f).replace(/!=/g," does not equal ").replace(/<=/g," is at most ").replace(/>=/g," is at least ").replace(/\+-/g," plus or minus ").replace(/\s+/g," ").trim()}function Ae(e){let s=Math.max(0,Math.floor(Number(e)||0)),f=Math.floor(s/60),l=s%60;return`${f}:${String(l).padStart(2,"0")}`}function Ge(e=[]){let s=Array.isArray(e)?e:[],f=[],l=0;for(let $=0;$<s.length;$++){let a=s[$]||{},i=Math.max(.2,Number(a.duration)||2.2),d=Math.max(0,a.pause===void 0?.9:Number(a.pause)||0),n=l,o=n+i,c=o+d,r=a.kind==="mistake"?"mistake":a.kind==="answer"?"answer":a.kind==="predict-gate"?"predict-gate":"step",h=a.predict&&Array.isArray(a.predict.choices)&&a.predict.choices.length>=2?{prompt:String(a.predict.prompt||a.label||"Predict what happens next"),choices:a.predict.choices.map((y,F)=>({id:String(y?.id||`c-${F+1}`),label:String(y?.label||""),role:Oe[String(y?.role||"").toLowerCase()]||"given",isCorrect:!!y?.isCorrect,feedback:String(y?.feedback||"")}))}:null;f.push({index:$,id:String(a.id||`step-${$+1}`),label:String(a.label||`Step ${$+1}`),math:String(a.math||""),reason:String(a.reason||""),caption:String(a.caption||a.reason||a.label||""),kind:r,predict:h,duration:i,pause:d,start:n,activeEnd:o,end:c,data:a.data||null}),l=c}return{beats:f,count:f.length,totalDuration:l}}function ie(e,s=0){let f=e?.beats||[],l=Math.max(0,Number(e?.totalDuration)||0);if(!f.length||l<=0)return{t:0,duration:0,progress:0,stepIndex:0,step:null,localT:0,stepProgress:0,eased:0,visibleCount:0,caption:"",isComplete:!0};let $=G(Number(s)||0,0,l),a=f.length-1;for(let o=0;o<f.length;o++)if($<f[o].end-1e-9){a=o;break}let i=f[a],d=G($-i.start,0,i.end-i.start),n=I(d/i.duration);return{t:$,duration:l,progress:l>0?$/l:0,stepIndex:a,step:i,localT:d,stepProgress:n,eased:ot(n),visibleCount:a+1,caption:i.caption,isComplete:$>=l-1e-6}}function Ne(e,s){let f=e?.beats||[];if(!f.length)return 0;let l=G(Math.floor(Number(s)||0),0,f.length-1);return f[l].start}function ve(e,s){let f=e?.beats||[];if(!f.length)return 0;let l=G(Math.floor(Number(s)||0),0,f.length-1);return f[l].activeEnd}function bt(e={},s=null){let l=(s||Ge(e.steps||[])).beats.map(a=>{let i=a.kind==="mistake"?"ab-text-step is-mistake":a.kind==="answer"?"ab-text-step is-answer":a.kind==="predict-gate"?"ab-text-step is-predict":"ab-text-step",d=a.kind==="mistake"?"Watch out":a.kind==="predict-gate"?"Predict first":`Step ${a.index+1}`;if(a.kind==="predict-gate"&&a.predict){let n=a.predict.choices.find(c=>c.isCorrect),o=a.predict.choices.map(c=>Z($e(c.label))).join(" \xB7 ");return`<li class="${i}" data-step-index="${a.index}">  <div class="ab-text-head">    <span class="ab-step-badge">${Z(d)}</span>    <strong class="ab-text-label">${Z(a.predict.prompt)}</strong>  </div>  <p class="ab-text-reason">Choices: ${o}</p>  <details class="ab-text-predict"><summary>Check the prediction</summary>`+(n?`<p class="ab-text-reason"><strong>${Y(n.label)}</strong> \u2014 ${Y(n.feedback)}</p>`:"")+"  </details></li>"}return`<li class="${i}" data-step-index="${a.index}">  <div class="ab-text-head">    <span class="ab-step-badge">${Z(d)}</span>    <strong class="ab-text-label">${Z(a.label)}</strong>  </div>`+(a.math?`  <div class="ab-math-line">${Y(a.math)}</div>`:"")+(a.reason?`  <p class="ab-text-reason">${Y(a.reason)}</p>`:"")+"</li>"}).join(`
`),$=e.sayBack?`<aside class="ab-sayback"><span class="ab-kicker">Say it back</span><p>${Y(e.sayBack)}</p></aside>`:"";return`<ol class="ab-text-list">${l}</ol>${$}`}function Vt(e,s={},f={}){if(!e||typeof document>"u")return null;let l=typeof s.makeVariant=="function"&&Number(s.variantCount)>1?Math.floor(Number(s.variantCount)):1,$=l>1?(Math.floor(Number(f.initialVariant)||0)%l+l)%l:0,a=l>1?s.makeVariant($):s,i=Ge(a.steps||[]),d=!!(f.reducedMotion??(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)),n=!!f.renderOnly,o=f.initialMode==="text"?"text":"board",c=ge.includes(Number(f.initialSpeed))?Number(f.initialSpeed):1,r=f.captions!==!1,h=!!f.voiceSync,y=!1,F=!1,p=G(Number(f.initialTime??(d?ve(i,0):0))||0,0,i.totalDuration),x=!!(f.autoplay&&!d&&!n),u=!1,m=-1,M=0,k=0,b=0,L=!1,z=new Map,w=document.createElement("section"),v=f.variant||(a.kind==="mistake"?"micro":"full"),C=()=>{let g=String(a.subject||s.subject||f.subject||"maths").toLowerCase();return Object.prototype.hasOwnProperty.call(Re,g)?g:"maths"},q=()=>Re[C()]||Re.maths;w.className=v==="micro"?"ab-board is-micro":"ab-board",w.dataset.subject=C(),w.setAttribute("aria-label",a.title||"Worked example board"),w.tabIndex=0;let R,X,D,O,U,pe,xe,re,we,Pe,Ce,rt,Q,je,He,Ie,Fe,Me,st,Te=[],Se=[],ue=[],De=[],Ze=[];function Ve(){let g=q();w.dataset.subject=C();let W=Array.isArray(a.legend)&&a.legend.length?a.legend:g.legend,A=i.beats.map(B=>{let fe=B.kind==="mistake"?" is-mistake":B.kind==="answer"?" is-answer":B.kind==="predict-gate"?" is-predict":"",Ee=B.kind==="mistake"?"!":B.kind==="predict-gate"?"?":String(B.index+1);return`<button type="button" class="ab-line${fe}" data-ab-step="${B.index}" aria-current="false">  <span class="ab-line-num" aria-hidden="true">${Z(Ee)}</span>  <span class="ab-line-body">    <span class="ab-line-label">${Z(B.label)}</span>`+(B.math?`    <span class="ab-math-line">${Y(B.math)}</span>`:"")+(B.reason?`    <span class="ab-line-reason">${Y(B.reason)}</span>`:"")+"  </span></button>"}).join(`
`),T=i.beats.map(B=>{let fe=i.totalDuration>0?B.start/i.totalDuration*100:0;return`<button type="button" class="${B.kind==="predict-gate"?"ab-tick is-predict":"ab-tick"}" data-ab-tick="${B.index}" style="left:${fe.toFixed(2)}%" title="Jump to step ${B.index+1}: ${Z(B.label)}" aria-label="Jump to step ${B.index+1}: ${Z(B.label)}"></button>`}).join(""),E=i.beats.map(B=>{let fe=B.kind==="mistake"?"!":B.kind==="predict-gate"?"?":String(B.index+1);return`<button type="button" class="ab-step-pill${B.kind==="mistake"?" is-mistake":B.kind==="predict-gate"?" is-predict":""}" data-ab-pill="${B.index}" aria-current="false" aria-label="Step ${B.index+1}: ${Z(B.label)}">${Z(fe)}</button>`}).join(""),ae=W.map(B=>`<span class="ab-key-item"><span class="ab-dot ab-dot-${Oe[String(B.role||"").toLowerCase()]||"given"}" aria-hidden="true"></span>${Z(B.label)}</span>`).join(""),J=ge.map(B=>`<button type="button" class="ab-speed-opt" data-ab-speed="${B}" aria-pressed="${B===c}">${B}\xD7</button>`).join(""),oe=a.variantLabel||s.variantLabel||g.variantLabel,_=a.textModeLabel||s.textModeLabel||g.textModeLabel,be=a.diagramAlt||a.title||g.diagramAriaLabel,pt=l>1?`<button type="button" class="ab-ctl-btn ab-variant-btn" data-ab-variant aria-label="${Z(oe)}, set ${$+1} of ${l}">${Z(oe)} (${$+1}/${l})</button>`:"";w.setAttribute("aria-label",a.title||"Worked example board"),w.innerHTML=['<header class="ab-head">','  <div class="ab-head-text">',a.kicker?`    <span class="ab-kicker">${Z(a.kicker)}</span>`:"",`    <h2 class="ab-title">${Z(a.title||"Worked example")}</h2>`,a.prompt?`    <p class="ab-prompt">${Y(a.prompt)}</p>`:"","  </div>",'  <div class="ab-head-actions">',pt,'    <div class="ab-mode-bar" role="group" aria-label="Explanation format">',`      <button type="button" class="ab-mode-btn" data-ab-mode="board" aria-pressed="${o==="board"}">Play the board</button>`,`      <button type="button" class="ab-mode-btn" data-ab-mode="text" aria-pressed="${o==="text"}">${Z(_)}</button>`,"    </div>","  </div>","</header>",`<div class="ab-board-pane" data-ab-pane="board"${o!=="board"?" hidden":""}>`,`  <div class="ab-stage-grid${typeof a.renderDiagram=="function"?" has-diagram":""}">`,typeof a.renderDiagram=="function"?`    <div class="ab-diagram-card"><div class="ab-diagram-head"><span class="ab-kicker">Picture</span><div class="ab-key">${ae}</div></div><div class="ab-diagram-slot" data-ab-diagram role="img" aria-label="${Z(be)}"></div></div>`:"",`    <div class="ab-steps-card${F?" is-steps-expanded":""}" data-ab-steps-card>`,`      <div class="ab-steps-head"><span class="ab-kicker">Step by step</span><div class="ab-step-pills" role="group" aria-label="Jump to step">${E}</div><div class="ab-steps-meta"><span class="ab-step-counter" data-ab-counter>1 / ${Math.max(1,i.count)}</span><button type="button" class="ab-steps-toggle" data-ab-steps-toggle aria-expanded="${F}">${F?"Hide steps \u25B4":`All ${Math.max(1,i.count)} steps \u25BE`}</button></div></div>`,`      <div class="ab-lines" data-ab-lines>${A}</div>`,"    </div>","  </div>",'  <div class="ab-predict-slot" data-ab-predict-slot hidden></div>',`  <div class="ab-caption-bar" data-ab-caption-bar${r?"":" hidden"} aria-live="polite">`,'    <span class="ab-caption-step" data-ab-caption-step>Step 1</span>','    <p class="ab-caption-text" data-ab-caption></p>',"  </div>",'  <div class="ab-transport" role="region" aria-label="Board playback controls">','    <div class="ab-transport-main">',`      <button type="button" class="ab-play-btn" data-ab-play aria-pressed="${x}">${x?"Pause":"Play"}</button>`,'      <button type="button" class="ab-ctl-btn" data-ab-prev aria-label="Previous step">\u2190</button>','      <button type="button" class="ab-ctl-btn" data-ab-next aria-label="Next step">\u2192</button>',`      <button type="button" class="ab-ctl-btn ab-speed-cycle" data-ab-speed-cycle aria-label="Playback speed ${c}\xD7">${c}\xD7</button>`,'      <button type="button" class="ab-ctl-btn ab-replay-btn" data-ab-replay aria-label="Replay from start">Replay</button>','      <div class="ab-scrub-wrap">',`        <div class="ab-ticks" aria-hidden="false">${T}</div>`,`        <input type="range" class="ab-scrub" data-ab-scrub min="0" max="${i.totalDuration.toFixed(3)}" step="0.01" value="${p.toFixed(3)}" aria-label="Board timeline">`,"      </div>",`      <output class="ab-time" data-ab-time>${Ae(p)} / ${Ae(i.totalDuration)}</output>`,"    </div>",'    <div class="ab-transport-meta">',`      <div class="ab-speed-group" role="group" aria-label="Playback speed"><span class="ab-speed-label">Speed</span>${J}</div>`,`      <button type="button" class="ab-ctl-btn ab-cc-btn" data-ab-cc aria-pressed="${r}">Captions</button>`,"    </div>","  </div>","</div>",`<div class="ab-text-pane" data-ab-pane="text"${o!=="text"?" hidden":""}>`,bt(a,i),"</div>"].filter(Boolean).join(`
`),R=w.querySelector('[data-ab-pane="board"]'),X=w.querySelector('[data-ab-pane="text"]'),D=w.querySelector("[data-ab-diagram]"),O=w.querySelector("[data-ab-counter]"),U=w.querySelector("[data-ab-caption-bar]"),pe=w.querySelector("[data-ab-caption-step]"),xe=w.querySelector("[data-ab-caption]"),re=w.querySelector("[data-ab-predict-slot]"),we=w.querySelector("[data-ab-play]"),Pe=w.querySelector("[data-ab-prev]"),Ce=w.querySelector("[data-ab-next]"),rt=w.querySelector("[data-ab-replay]"),Q=w.querySelector("[data-ab-scrub]"),je=w.querySelector("[data-ab-time]"),He=w.querySelector("[data-ab-cc]"),Ie=w.querySelector("[data-ab-steps-card]"),Fe=w.querySelector("[data-ab-steps-toggle]"),Me=w.querySelector("[data-ab-speed-cycle]"),st=w.querySelector("[data-ab-variant]"),Te=[...w.querySelectorAll("[data-ab-step]")],Se=[...w.querySelectorAll("[data-ab-tick]")],ue=[...w.querySelectorAll("[data-ab-pill]")],De=[...w.querySelectorAll("[data-ab-mode]")],Ze=[...w.querySelectorAll("[data-ab-speed]")]}Ve(),e.innerHTML="",e.appendChild(w);function se(g){u||(u=!0,f.onAssisted?.({source:g,boardId:a.id||s.id||""}))}function le(){b&&(clearTimeout(b),b=0)}function _e(g){if(n)return-1;for(let W=0;W<Math.min(g,i.beats.length);W++){let A=i.beats[W];if(A.kind==="predict-gate"&&A.predict&&!z.has(A.id))return W}return-1}function me(g){return!n&&g?.step?.kind==="predict-gate"&&!!g.step.predict&&!z.has(g.step.id)}function te(g){let W=g||ie(i,p);f.onPlaybackStateChange?.({boardId:a.id||s.id||"",playing:x,stepIndex:W.stepIndex,isComplete:W.isComplete,waitingForPredict:me(W)})}function Ye(g){let W=g||ie(i,p),A=W.step,T=C(),E={subject:T};return{boardId:a.id||s.id||"",subject:T,title:a.title||"",variantIndex:$,variantCount:l,stepIndex:W.stepIndex,stepCount:i.count,label:A?.label||"",math:A?.math||"",plainMath:$e(A?.math||"",E),reason:A?.reason||"",plainReason:$e(A?.reason||"",E),plainCaption:$e(W.caption||"",E),sayBack:$e(a.sayBack||"",E),kind:A?.kind||"step",waitingForPredict:me(W),predictPrompt:A?.predict?$e(A.predict.prompt,E):""}}function lt(g){if(!re)return;let W=g.step;if(!W||W.kind!=="predict-gate"||!W.predict){re.hidden=!0,re.innerHTML="";return}let A=z.get(W.id)||null,T=W.predict.choices.map((J,oe)=>{let _="";return A&&A.choiceId===J.id?_=J.isCorrect?" is-chosen-right":" is-chosen-wrong":A&&J.isCorrect&&(_=" is-reveal-right"),`<button type="button" class="ab-predict-choice ab-role-${J.role}${_}" data-ab-predict-choice="${Z(J.id)}" data-ab-predict-step="${Z(W.id)}" aria-pressed="${A?.choiceId===J.id}">  <span class="ab-predict-key" aria-hidden="true">${oe+1}</span>  <span class="ab-predict-label">${Y(J.label)}</span></button>`}).join(""),E="";if(A){let J=W.predict.choices.find(_=>_.id===A.choiceId),oe=A.skipped?"Skipped \u2014 watch how the proof settles it.":J?.feedback||"";E=oe?`<p class="ab-predict-feedback ${A.isCorrect?"is-right":"is-nudge"}" role="status">${Y(oe)}</p>`:""}let ae=A?"":`<button type="button" class="ab-predict-skip" data-ab-predict-skip="${Z(W.id)}">Skip &amp; reveal</button>`;re.hidden=!1,re.innerHTML=`<div class="ab-predict-card" role="group" aria-label="Predict before the reveal">  <div class="ab-predict-head">    <span class="ab-kicker">Predict first</span>    ${ae}  </div>  <p class="ab-predict-prompt">${Y(W.predict.prompt)}</p>  <div class="ab-predict-choices">${T}</div>  ${E}</div>`}function K(){let g=ie(i,p),W=me(g);if(O&&(O.textContent=`${g.stepIndex+1} / ${Math.max(1,i.count)}`),pe&&g.step&&(pe.textContent=g.step.kind==="mistake"?"Watch out":g.step.kind==="predict-gate"?`Predict \xB7 ${g.step.label}`:`Step ${g.stepIndex+1} \xB7 ${g.step.label}`),xe&&(xe.innerHTML=Y(g.caption)),U&&(U.hidden=!r),Q){Q.max=i.totalDuration.toFixed(3),Q.value=g.t.toFixed(3);let A=i.totalDuration>0?g.t/i.totalDuration*100:0;Q.style.setProperty("--ab-fill",`${A.toFixed(2)}%`)}je&&(je.textContent=`${Ae(g.t)} / ${Ae(i.totalDuration)}`),we&&(we.setAttribute("aria-pressed",String(x)),we.textContent=x?"Pause":g.isComplete?"Replay":"Play"),Pe&&(Pe.disabled=g.stepIndex<=0&&g.localT<=.05),Ce&&(Ce.disabled=g.stepIndex>=i.count-1&&g.stepProgress>=1||W);for(let A=0;A<Te.length;A++){let T=Te[A],E=A===g.stepIndex,ae=A<g.stepIndex,J=A>g.stepIndex;T.classList.toggle("is-active",E),T.classList.toggle("is-done",ae),T.classList.toggle("is-future",J),T.setAttribute("aria-current",E?"step":"false")}for(let A=0;A<Se.length;A++)Se[A].classList.toggle("is-active",A===g.stepIndex),Se[A].classList.toggle("is-done",A<g.stepIndex);for(let A=0;A<ue.length;A++)ue[A].classList.toggle("is-active",A===g.stepIndex),ue[A].classList.toggle("is-done",A<g.stepIndex),ue[A].setAttribute("aria-current",A===g.stepIndex?"step":"false");return lt(g),D&&typeof a.renderDiagram=="function"&&(D.innerHTML=a.renderDiagram(g,a)),g.stepIndex!==m&&(m=g.stepIndex,f.onStepChange?.(g.stepIndex,g.step,{...g,...Ye(g)})),g}function ee(){M&&(cancelAnimationFrame(M),M=0),k=0}function he(g){if(L||!x){ee();return}let W=k?Math.min(.05,Math.max(0,(g-k)/1e3)):0;k=g;let A=ie(i,p),T=G(p+W*c,0,i.totalDuration);if(!n&&A.step?.kind==="predict-gate"&&A.step.predict&&!z.has(A.step.id)&&T>=A.step.activeEnd){p=A.step.activeEnd,x=!1,y=!1;let ae=K();ee(),te(ae);return}if(h&&A.step&&T>=A.step.activeEnd){p=A.step.activeEnd,y=!0,K(),ee();return}p=T;let E=K();if(E.isComplete){x=!1,y=!1,K(),ee(),te(E);return}M=requestAnimationFrame(he)}function ye(){if(n||L)return;le(),se("play");let g=ie(i,p);if(me(g)){re?.querySelector(".ab-predict-choice")?.focus?.(),te(g);return}p>=i.totalDuration-1e-4&&(z.clear(),p=0,m=-1),x=!0,y=!1;let W=K();te(W),ee(),M=requestAnimationFrame(he)}function Le(){le(),x=!1,y=!1,ee();let g=K();te(g)}function Xe(g){le();let W=G(Number(g)||0,0,i.totalDuration);if(!n){let A=ie(i,W),T=_e(A.stepIndex);T>=0&&(W=ve(i,T))}return p=W,K()}function de(g,{settled:W=!1}={}){le(),x=!1,y=!1,ee();let A=G(Math.floor(Number(g)||0),0,Math.max(0,i.count-1)),T=_e(A);T>=0&&(A=T,W=!0),p=W?ve(i,A):Ne(i,A);let E=K();return te(E),E}function dt(g){h=!!g,y=!1,!h&&x&&!M&&(M=requestAnimationFrame(he))}function Je(){if(L||!h||!x)return!1;let g=ie(i,p);if(me(g))return x=!1,y=!1,te(g),!1;if(g.stepIndex>=i.count-1){p=i.totalDuration,x=!1,y=!1,ee();let T=K();return te(T),!1}let W=g.stepIndex+1;p=Ne(i,W),y=!1;let A=K();return te(A),ee(),d?(p=ve(i,W),K()):M=requestAnimationFrame(he),!0}function Be(g,W,A=!1){let T=i.beats.find(_=>_.id===g);if(!T||!T.predict)return;let E=A?null:T.predict.choices.find(_=>_.id===W);if(!A&&!E)return;z.set(T.id,{choiceId:E?.id||null,isCorrect:!!E?.isCorrect,skipped:A});let ae=K();f.onPredict?.({boardId:a.id||s.id||"",stepId:T.id,choiceId:E?.id||"",isCorrect:!!E?.isCorrect,skipped:A,feedbackPlain:E?$e(E.feedback,{subject:C()}):""});let J=Math.min(i.count-1,T.index+1);if(h){x=!0,A&&Je();return}le(),b=setTimeout(()=>{if(b=0,!L&&J>T.index)if(d)de(J,{settled:!0});else{p=Ne(i,J),x=!0;let _=K();te(_),ee(),M=requestAnimationFrame(he)}},A||d?0:650)}function Ke(g){if(l<=1||typeof s.makeVariant!="function")return $;le(),x=!1,y=!1,ee(),z.clear(),$=(Math.floor(Number(g)||0)%l+l)%l,a=s.makeVariant($),i=Ge(a.steps||[]),p=d?ve(i,0):0,m=-1,Ve();let W=K();return f.onVariantChange?.({boardId:a.id||s.id||"",variantIndex:$,variantCount:l,totalDuration:i.totalDuration}),te(W),$}function Ue(g){o=g==="text"?"text":"board",o==="text"&&(se("text"),Le()),R&&(R.hidden=o!=="board"),X&&(X.hidden=o!=="text");for(let W of De)W.setAttribute("aria-pressed",String(W.dataset.abMode===o))}function qe(g){let W=Number(g);if(!(!Number.isFinite(W)||W<=0)){c=W;for(let A of Ze)A.setAttribute("aria-pressed",String(Number(A.dataset.abSpeed)===c));Me&&(Me.textContent=`${c}\xD7`,Me.setAttribute("aria-label",`Playback speed ${c}\xD7`)),f.onSpeedChange?.(c)}}function ct(g){F=!!g,Ie&&Ie.classList.toggle("is-steps-expanded",F),Fe&&(Fe.setAttribute("aria-expanded",String(F)),Fe.textContent=F?"Hide steps \u25B4":`All ${Math.max(1,i.count)} steps \u25BE`)}let Qe=g=>{let W=g.target.closest("[data-ab-predict-choice]");if(W){Be(W.dataset.abPredictStep,W.dataset.abPredictChoice,!1);return}let A=g.target.closest("[data-ab-predict-skip]");if(A){Be(A.dataset.abPredictSkip,null,!0);return}if(g.target.closest("[data-ab-variant]")){Ke(($+1)%l);return}let T=g.target.closest("[data-ab-mode]");if(T){Ue(T.dataset.abMode);return}let E=g.target.closest("[data-ab-speed]");if(E){qe(Number(E.dataset.abSpeed));return}if(g.target.closest("[data-ab-speed-cycle]")){let _=ge.indexOf(c),be=ge[(_+1)%ge.length];qe(be);return}if(g.target.closest("[data-ab-steps-toggle]")){ct(!F);return}if(g.target.closest("[data-ab-play]")){x?Le():ye();return}if(g.target.closest("[data-ab-prev]")){let _=ie(i,p),be=_.localT>.35?_.stepIndex:Math.max(0,_.stepIndex-1);de(be,{settled:d});return}if(g.target.closest("[data-ab-next]")){se("step");let _=ie(i,p),be=Math.min(i.count-1,_.stepIndex+1);de(be,{settled:!0});return}if(g.target.closest("[data-ab-replay]")){le(),z.clear(),p=0,m=-1,d?K():ye();return}if(g.target.closest("[data-ab-cc]")){r=!r,He&&He.setAttribute("aria-pressed",String(r)),K();return}let ae=g.target.closest("[data-ab-step]");if(ae){se("line"),de(Number(ae.dataset.abStep),{settled:!0});return}let J=g.target.closest("[data-ab-tick]");if(J){se("tick"),de(Number(J.dataset.abTick),{settled:!0});return}let oe=g.target.closest("[data-ab-pill]");oe&&(se("pill"),de(Number(oe.dataset.abPill),{settled:!0}))},et=g=>{g.target===Q&&(se("scrub"),x=!1,y=!1,ee(),Xe(Number(Q.value)),te())},tt=g=>{if(g.target===Q&&typeof Q.setPointerCapture=="function")try{Q.setPointerCapture(g.pointerId)}catch{}},ze=g=>{if(g.target===Q&&typeof Q.releasePointerCapture=="function")try{Q.releasePointerCapture(g.pointerId)}catch{}},at=g=>{if(g.target.closest?.("input, textarea, select")||o!=="board")return;let W=ie(i,p),A=me(W);if(A&&(g.key==="1"||g.key==="2"||g.key==="3")){let T=W.step.predict.choices[Number(g.key)-1];T&&(g.preventDefault(),Be(W.step.id,T.id,!1));return}g.key===" "?(g.preventDefault(),A?re?.querySelector(".ab-predict-choice")?.focus?.():x?Le():ye()):g.key==="ArrowRight"?(g.preventDefault(),A?re?.querySelector(".ab-predict-choice")?.focus?.():(se("step"),de(Math.min(i.count-1,W.stepIndex+1),{settled:!0}))):g.key==="ArrowLeft"?(g.preventDefault(),se("step"),de(Math.max(0,W.stepIndex-1),{settled:!0})):(g.key==="r"||g.key==="R")&&(g.preventDefault(),le(),z.clear(),p=0,m=-1,d?K():ye())};return w.addEventListener("click",Qe),w.addEventListener("input",et),w.addEventListener("pointerdown",tt),w.addEventListener("pointerup",ze),w.addEventListener("pointercancel",ze),w.addEventListener("keydown",at),K(),x&&(M=requestAnimationFrame(he)),{root:w,get timeline(){return i},getTimeline:()=>i,seek:Xe,play:ye,pause:Le,setStep:de,setMode:Ue,setSpeed:qe,setVariant:Ke,setVoiceSync:dt,advanceFromVoice:Je,getActiveStepContext:()=>Ye(),getPose:()=>ie(i,p),destroy(){L=!0,le(),ee(),w.removeEventListener("click",Qe),w.removeEventListener("input",et),w.removeEventListener("pointerdown",tt),w.removeEventListener("pointerup",ze),w.removeEventListener("pointercancel",ze),w.removeEventListener("keydown",at)}}}var Xt=`/* engine/board.css \u2014 Quiet paper, loud proof: Byrne-coloured animated mathematical board.
   Honors KymMaths / Atlas tokens (--paper, --sheet, --ink, --muted, --faint, --proton, --electron, --neutron, --green),
   single filled primary button per card, >=44px touch targets, hover-gated states, and prefers-reduced-motion. */

:root,
:root[data-theme="light"] {
  --paper: #f6f4ec;
  --sheet: #fbfaf5;
  --surface: #fbfaf5;
  --ink: #1d2422;
  --muted: #5d6c66;
  --faint: rgba(29, 36, 34, 0.16);
  --proton: #c83e37;
  --moves: #c83e37;
  --electron: #1d5b8c;
  --given: #1d5b8c;
  --neutron: #8a6200;
  --stays: #8a6200;
  --stays-fill: #e5ad16;
  --green: #1e7a50;
  --proven: #1e7a50;
  --ab-font-scale: 1;
}

:root[data-theme="dark"] {
  --paper: #16181f;
  --sheet: #1e212b;
  --surface: #1e212b;
  --ink: #f1efe8;
  --muted: #a6a39a;
  --faint: rgba(241, 239, 232, 0.16);
  --proton: #ff7a70;
  --moves: #ff7a70;
  --electron: #78b7f7;
  --given: #78b7f7;
  --neutron: #f3c44d;
  --stays: #f3c44d;
  --stays-fill: #f3c44d;
  --green: #52d193;
  --proven: #52d193;
}

.ab-board {
  --ab-paper: var(--paper, #f6f4ec);
  --ab-surface: var(--surface, var(--sheet, #fbfaf5));
  --ab-ink: var(--ink, var(--strong, #1d2422));
  --ab-muted: var(--muted, #5d6c66);
  --ab-faint: var(--faint, rgba(29, 36, 34, 0.16));
  --ab-given: var(--given, var(--electron, #1d5b8c));
  --ab-moves: var(--moves, var(--proton, #c83e37));
  --ab-stays: var(--stays, var(--neutron, #8a6200));
  --ab-stays-fill: var(--stays-fill, #e5ad16);
  --ab-proven: var(--proven, var(--green, #1e7a50));
  --ab-serif: var(--serif, "New York", Georgia, "Times New Roman", serif);
  --ab-sans: var(--sans, -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif);
  --ab-mono: var(--mono, ui-monospace, SFMono-Regular, Menlo, monospace);

  container-type: inline-size;
  background: var(--ab-surface);
  color: var(--ab-ink);
  border: 1px solid var(--ab-faint);
  border-radius: 14px;
  padding: 18px;
  font-family: var(--ab-sans);
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
  outline: none;
}

.ab-board:focus-visible {
  box-shadow: 0 0 0 2px var(--ab-ink);
}

/* Compact inline misconception micro-board (Step 7 "See why it breaks") */
.ab-board.is-micro {
  padding: 12px 14px;
  border-left: 3px solid var(--ab-moves);
}

.ab-board.is-micro .ab-head {
  padding-bottom: 8px;
  gap: 8px 12px;
}

.ab-board.is-micro .ab-title {
  font-size: 17px;
}

.ab-board.is-micro .ab-prompt {
  display: none;
}

.ab-board.is-micro .ab-diagram-slot {
  min-height: 168px;
  padding: 4px;
}

.ab-board.is-micro .ab-diagram-slot svg {
  max-height: 210px;
}

.ab-board.is-micro .ab-transport-meta {
  display: none;
}

.ab-board *,
.ab-board *::before,
.ab-board *::after {
  box-sizing: border-box;
}

/* Header */
.ab-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ab-faint);
}

.ab-head-text {
  flex: 1 1 260px;
  min-width: 0;
}

.ab-kicker {
  display: inline-block;
  font: 600 11px/1.2 var(--ab-mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--ab-muted);
}

.ab-title {
  margin: 4px 0 0;
  font: 600 22px/1.24 var(--ab-serif);
  letter-spacing: -0.015em;
  color: var(--ab-ink);
}

.ab-prompt {
  margin: 6px 0 0;
  font: 400 16px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

/* Mode toggle (Play the board | Text solution) */
.ab-mode-bar {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-radius: 999px;
}

.ab-mode-btn {
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--ab-muted);
  font: 600 13px/1 var(--ab-sans);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.ab-mode-btn[aria-pressed="true"] {
  background: var(--ab-surface);
  color: var(--ab-ink);
  border-color: var(--ab-faint);
}

/* Stage grid */
.ab-stage-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 16px;
}

@container (min-width: 800px) {
  .ab-stage-grid.has-diagram {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: stretch;
  }
}

.ab-diagram-card,
.ab-steps-card {
  display: flex;
  flex-direction: column;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-radius: 10px;
  padding: 14px;
  min-width: 0;
}

.ab-diagram-head,
.ab-steps-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.ab-key {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font: 500 11.5px/1.2 var(--ab-sans);
  color: var(--ab-muted);
}

.ab-key-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ab-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  display: inline-block;
}

.ab-dot-given { background: var(--ab-given); }
.ab-dot-moves { background: var(--ab-moves); }
.ab-dot-stays { background: var(--ab-stays-fill); border: 1px solid var(--ab-ink); }
.ab-dot-proven { background: var(--ab-proven); }

.ab-diagram-slot {
  flex: 1 1 auto;
  display: grid;
  place-items: center;
  min-height: 220px;
  background: var(--ab-surface);
  border: 1px solid var(--ab-faint);
  border-radius: 8px;
  padding: 8px;
  overflow: hidden;
}

.ab-diagram-slot svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 310px;
}

.ab-step-counter {
  font: 600 12px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ab-muted);
}

.ab-steps-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ab-steps-toggle,
.ab-speed-cycle,
.ab-step-pills {
  display: none;
}

.ab-step-pills {
  align-items: center;
  gap: 6px;
}

.ab-step-pill {
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid var(--ab-faint);
  background: var(--ab-surface);
  color: var(--ab-muted);
  font: 600 13px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: transform 100ms ease;
}

.ab-step-pill.is-done {
  border-color: var(--ab-proven);
  color: var(--ab-proven);
}

.ab-step-pill.is-active {
  background: var(--ab-ink);
  border-color: var(--ab-ink);
  color: var(--ab-surface);
}

.ab-step-pill.is-mistake.is-active {
  background: var(--ab-stays-fill);
  border-color: var(--ab-ink);
  color: var(--ab-ink);
}

.ab-steps-toggle {
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--ab-faint);
  border-radius: 999px;
  background: var(--ab-surface);
  color: var(--ab-ink);
  font: 600 12px/1 var(--ab-sans);
  cursor: pointer;
}

/* Stacked Byrne derivation lines */
.ab-lines {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-line {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  text-align: left;
  padding: 10px 12px;
  background: var(--ab-surface);
  color: var(--ab-ink);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: opacity 180ms ease, border-color 180ms ease, transform 180ms ease;
}

.ab-line.is-future {
  opacity: 0.32;
}

.ab-line.is-done {
  opacity: 0.86;
  border-left-color: var(--ab-proven);
}

.ab-line.is-active {
  opacity: 1;
  border-color: var(--ab-ink);
  border-left: 3px solid var(--ab-moves);
}

.ab-line.is-mistake.is-active,
.ab-line.is-mistake.is-done {
  border-left-color: var(--ab-stays-fill);
}

.ab-line-num {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  display: inline-grid;
  place-items: center;
  border-radius: 5px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  font: 600 11px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ab-muted);
}

.ab-line.is-active .ab-line-num {
  background: var(--ab-ink);
  border-color: var(--ab-ink);
  color: var(--ab-surface);
}

.ab-line-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ab-line-label {
  font: 600 12.5px/1.25 var(--ab-sans);
  color: var(--ab-muted);
}

.ab-line.is-active .ab-line-label {
  color: var(--ab-ink);
}

.ab-math-line {
  display: block;
  font: 500 19px/1.4 var(--ab-serif);
  color: var(--ab-ink);
  font-variant-numeric: lining-nums tabular-nums;
  word-break: break-word;
}

.ab-line-reason {
  display: block;
  font: 400 13.5px/1.4 var(--ab-serif);
  color: var(--ab-muted);
}

/* Byrne semantic inks & stacked math typography */
.ab-byrne-given { color: var(--ab-given); font-weight: 600; }
.ab-byrne-moves { color: var(--ab-moves); font-weight: 600; }
.ab-byrne-stays { color: var(--ab-stays); font-weight: 600; }
.ab-byrne-proven { color: var(--ab-proven); font-weight: 600; }

.ab-frac {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
  margin: 0 3px;
  line-height: 1.1;
  font-size: 0.88em;
}

.ab-num {
  padding: 0 4px 2px;
  border-bottom: 1.5px solid currentColor;
}

.ab-den {
  padding: 2px 4px 0;
}

.ab-sqrt {
  display: inline-flex;
  align-items: baseline;
}

.ab-sqrt-sign {
  font-size: 1.05em;
  margin-right: 1px;
}

.ab-text {
  font-family: var(--ab-sans);
  font-size: 0.86em;
  font-weight: 500;
}

.ab-mid {
  margin: 0 3px;
  color: var(--ab-muted);
}

.ab-xarrow {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
  margin: 0 5px;
  line-height: 0.95;
}

.ab-xarrow-lbl {
  font-family: var(--ab-mono);
  font-size: 0.65em;
  margin-bottom: -2px;
}

.ab-xarrow-sym {
  font-size: 0.95em;
}

.ab-eq-arrow .ab-xarrow-sym {
  font-size: 1.05em;
  letter-spacing: -0.02em;
}

.ab-rad {
  border-top: 1.5px solid currentColor;
  padding: 0 3px;
}

.ab-sup,
.ab-sub {
  font-size: 0.72em;
  line-height: 0;
}

.ab-charge {
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-left: 1px;
}

/* Live synced caption strip */
.ab-caption-bar {
  margin-top: 14px;
  padding: 12px 14px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid var(--ab-given);
  border-radius: 8px;
}

.ab-caption-step {
  display: block;
  font: 600 11px/1.2 var(--ab-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ab-muted);
  margin-bottom: 4px;
}

.ab-caption-text {
  margin: 0;
  font: 400 16px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

/* Transport controls */
.ab-transport {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--ab-faint);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-transport-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ab-transport-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* The single filled primary button on the board */
.ab-play-btn {
  min-height: 44px;
  min-width: 84px;
  padding: 0 16px;
  border: 1.5px solid var(--ab-ink);
  border-radius: 999px;
  background: var(--ab-ink);
  color: var(--ab-surface);
  font: 600 13.5px/1 var(--ab-sans);
  cursor: pointer;
  transition: opacity 140ms ease, transform 120ms ease;
}

.ab-ctl-btn {
  min-height: 44px;
  min-width: 44px;
  padding: 0 12px;
  border: 1px solid var(--ab-faint);
  border-radius: 999px;
  background: var(--ab-paper);
  color: var(--ab-ink);
  font: 600 13px/1 var(--ab-sans);
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
}

.ab-ctl-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.ab-cc-btn[aria-pressed="true"] {
  border-color: var(--ab-ink);
  background: var(--ab-surface);
}

/* Scrubber + step markers */
.ab-scrub-wrap {
  position: relative;
  flex: 1 1 180px;
  min-width: 140px;
  height: 44px;
  display: flex;
  align-items: center;
}

.ab-ticks {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 4px;
  height: 12px;
  pointer-events: none;
}

.ab-tick {
  position: absolute;
  top: 0;
  width: 10px;
  height: 10px;
  transform: translateX(-50%);
  padding: 0;
  border-radius: 999px;
  border: 1.5px solid var(--ab-muted);
  background: var(--ab-surface);
  pointer-events: auto;
  cursor: pointer;
}

/* Generous 44\xD744px invisible tap target around each step tick for iPad finger & Apple Pencil */
.ab-tick::after {
  content: "";
  position: absolute;
  inset: -17px;
}

.ab-tick.is-done {
  border-color: var(--ab-proven);
  background: var(--ab-proven);
}

.ab-tick.is-active {
  border-color: var(--ab-moves);
  background: var(--ab-moves);
}

.ab-scrub {
  width: 100%;
  margin: 12px 0 0;
  accent-color: var(--ab-ink);
  touch-action: none;
  cursor: pointer;
}

.ab-time {
  font: 600 12px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ab-muted);
  min-width: 78px;
  text-align: right;
}

/* Speed selector */
.ab-speed-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ab-speed-label {
  font: 600 11px/1 var(--ab-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ab-muted);
  margin-right: 4px;
}

.ab-speed-opt {
  min-height: 44px;
  min-width: 44px;
  padding: 0 8px;
  border: 1px solid var(--ab-faint);
  border-radius: 8px;
  background: var(--ab-paper);
  color: var(--ab-muted);
  font: 600 12px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.ab-speed-opt[aria-pressed="true"] {
  border-color: var(--ab-ink);
  background: var(--ab-surface);
  color: var(--ab-ink);
}

/* Text solution pane */
.ab-text-pane {
  margin-top: 16px;
}

.ab-text-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-text-step {
  padding: 12px 14px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid var(--ab-given);
  border-radius: 8px;
}

.ab-text-step.is-answer {
  border-left-color: var(--ab-proven);
}

.ab-text-step.is-mistake {
  border-left-color: var(--ab-stays-fill);
}

.ab-text-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 4px;
}

.ab-step-badge {
  font: 600 11px/1 var(--ab-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ab-muted);
}

.ab-text-label {
  font: 600 14px/1.3 var(--ab-sans);
  color: var(--ab-ink);
}

.ab-text-reason {
  margin: 4px 0 0;
  font: 400 15px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

.ab-sayback {
  margin-top: 14px;
  padding: 12px 14px;
  background: var(--ab-surface);
  border: 1px solid var(--ab-ink);
  border-radius: 8px;
}

.ab-sayback p {
  margin: 4px 0 0;
  font: italic 16px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

@media (hover: hover) and (pointer: fine) {
  .ab-play-btn:hover { opacity: 0.9; }
  .ab-ctl-btn:hover:not(:disabled),
  .ab-speed-opt:hover,
  .ab-steps-toggle:hover,
  .ab-step-pill:hover,
  .ab-line:hover { border-color: var(--ab-ink); }
  .ab-mode-btn:hover { color: var(--ab-ink); }
}

.ab-play-btn:active,
.ab-ctl-btn:active:not(:disabled),
.ab-step-pill:active,
.ab-steps-toggle:active {
  transform: scale(0.97);
}

/* iPad Landscape (e.g. 1180x820) compact vertical pacing so the full 2-column spread + transport fits in 820px height */
@media (min-width: 840px) and (max-height: 860px) {
  .ab-board {
    padding: 14px 16px;
  }
  .ab-head {
    padding-bottom: 10px;
  }
  .ab-stage-grid {
    margin-top: 10px;
    gap: 12px;
  }
  .ab-diagram-card,
  .ab-steps-card {
    padding: 10px 12px;
  }
  .ab-lines {
    gap: 5px;
  }
  .ab-line {
    padding: 7px 10px;
  }
  .ab-line:not(.is-active) .ab-line-reason {
    display: none;
  }
  .ab-math-line {
    font-size: 17.5px;
    line-height: 1.3;
  }
  .ab-caption-bar {
    margin-top: 10px;
    padding: 9px 12px;
  }
  .ab-caption-text {
    font-size: 15px;
  }
  .ab-transport {
    margin-top: 10px;
    padding-top: 10px;
    gap: 6px;
  }
}

/* iPad Reading Column, iPad Portrait (820x1180 / 744x1133) & 50% Split View (540px - 799px):
   Large full-width diagram, 1-tap numbered step pill ribbon, active Byrne spotlight + drawer, single-row iPad dock. */
@container (min-width: 540px) and (max-width: 799px) {
  .ab-head {
    gap: 10px 14px;
    padding-bottom: 12px;
  }

  .ab-title {
    font-size: 21px;
  }

  .ab-prompt {
    font-size: 15px;
  }

  .ab-stage-grid {
    gap: 12px;
    margin-top: 12px;
  }

  .ab-diagram-card {
    background: transparent;
    border: 0;
    padding: 0;
    gap: 8px;
  }

  .ab-diagram-head {
    order: 2;
    margin: 0;
    justify-content: center;
  }

  .ab-diagram-head .ab-kicker {
    display: none;
  }

  .ab-diagram-slot {
    order: 1;
    min-height: 220px;
    padding: 6px 10px;
  }

  .ab-diagram-slot svg {
    max-height: 270px;
  }

  .ab-steps-card {
    padding: 10px 12px;
    gap: 8px;
  }

  .ab-steps-head {
    margin-bottom: 2px;
    gap: 8px;
  }

  .ab-steps-head .ab-kicker,
  .ab-step-counter {
    display: none;
  }

  .ab-step-pills {
    display: inline-flex;
    flex-wrap: wrap;
  }

  .ab-steps-toggle {
    display: inline-flex;
    align-items: center;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line:not(.is-active) {
    display: none;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line.is-active .ab-line-reason {
    display: none;
  }

  .ab-caption-bar {
    margin-top: 10px;
    padding: 10px 12px;
  }

  .ab-caption-step {
    display: none;
  }

  .ab-transport {
    margin-top: 12px;
    padding-top: 10px;
    gap: 0;
  }

  .ab-transport-main {
    flex-wrap: nowrap;
    gap: 5px;
  }

  .ab-play-btn {
    min-width: 68px;
    padding: 0 12px;
  }

  .ab-ctl-btn[data-ab-prev],
  .ab-ctl-btn[data-ab-next] {
    padding: 0;
  }

  .ab-speed-cycle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 48px;
    padding: 0 6px;
    font-family: var(--ab-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
  }

  .ab-replay-btn {
    padding: 0 10px;
    font-size: 12.5px;
  }

  .ab-scrub-wrap {
    flex: 1 1 140px;
    min-width: 112px;
  }

  .ab-time {
    min-width: 68px;
    font-size: 11.5px;
  }

  .ab-transport-meta {
    display: none;
  }
}

/* Compact mobile & iPad Slide Over theater layout (< 540px):
   Keeps header, full-width diagram, active Byrne step + caption, and scrub/play controls above the fold on 390x844. */
@media (max-width: 539px) {
  .ab-board {
    padding: 10px;
    border-radius: 12px;
  }
}

@container (max-width: 539px) {
  .ab-head {
    gap: 8px;
    padding-bottom: 8px;
  }

  .ab-title {
    font-size: 18px;
    line-height: 1.2;
  }

  .ab-prompt {
    display: none;
  }

  .ab-mode-bar {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .ab-mode-btn {
    width: 100%;
    padding: 0 10px;
    font-size: 13px;
  }

  .ab-stage-grid {
    gap: 8px;
    margin-top: 8px;
  }

  /* Remove nested double-box chrome so the SVG spans full mobile width */
  .ab-diagram-card {
    background: transparent;
    border: 0;
    padding: 0;
    gap: 5px;
  }

  .ab-diagram-head {
    order: 2;
    margin: 0;
    justify-content: flex-start;
  }

  .ab-diagram-head .ab-kicker {
    display: none;
  }

  .ab-key {
    gap: 4px 10px;
    font-size: 11px;
  }

  .ab-diagram-slot {
    order: 1;
    min-height: 168px;
    padding: 2px 4px;
  }

  .ab-diagram-slot svg {
    max-height: 196px;
  }

  /* Focused active-step card with expandable "All N steps" drawer */
  .ab-steps-card {
    padding: 6px 10px 8px;
    gap: 4px;
  }

  .ab-steps-head {
    margin-bottom: 2px;
  }

  .ab-steps-toggle {
    display: inline-flex;
    align-items: center;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line:not(.is-active) {
    display: none;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line.is-active .ab-line-reason {
    display: none;
  }

  .ab-line {
    padding: 7px 10px;
    gap: 8px;
  }

  .ab-line-label {
    font-size: 12px;
  }

  .ab-math-line {
    font-size: 17px;
    line-height: 1.3;
  }

  /* Tight live caption bar directly beneath the active Byrne equation */
  .ab-caption-bar {
    margin-top: 6px;
    padding: 7px 10px;
  }

  .ab-caption-step {
    display: none;
  }

  .ab-caption-text {
    font-size: 14px;
    line-height: 1.38;
  }

  /* Thumb-friendly two-row dock: Scrubber row on top, single balanced action row below */
  .ab-transport {
    margin-top: 8px;
    padding-top: 6px;
    gap: 4px;
  }

  .ab-transport-main {
    display: grid;
    grid-template-columns: minmax(76px, 1fr) 44px 44px 54px auto;
    grid-template-areas:
      "scrub scrub scrub scrub time"
      "play  prev  next  speed replay";
    align-items: center;
    gap: 6px;
  }

  .ab-scrub-wrap {
    grid-area: scrub;
    min-width: 0;
    height: 44px;
  }

  .ab-time {
    grid-area: time;
    min-width: 0;
    font-size: 11px;
    white-space: nowrap;
  }

  .ab-play-btn {
    grid-area: play;
    min-width: 0;
    width: 100%;
    padding: 0 12px;
  }

  .ab-ctl-btn[data-ab-prev] {
    grid-area: prev;
    padding: 0;
  }

  .ab-ctl-btn[data-ab-next] {
    grid-area: next;
    padding: 0;
  }

  .ab-speed-cycle {
    grid-area: speed;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 6px;
    font-family: var(--ab-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
  }

  .ab-replay-btn {
    grid-area: replay;
    padding: 0 10px;
    font-size: 12.5px;
  }

  .ab-transport-meta {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-line,
  .ab-play-btn,
  .ab-ctl-btn,
  .ab-mode-btn,
  .ab-predict-choice {
    transition: none;
  }
}

/* Head action cluster (New numbers + mode switch) */
.ab-head-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ab-variant-btn {
  min-height: 44px;
  padding: 0 12px;
  font: 600 calc(13px * var(--ab-font-scale, 1))/1 var(--ab-sans);
  border-radius: 999px;
  border: 1px solid var(--ab-faint);
  background: var(--ab-paper);
  color: var(--ab-ink);
  white-space: nowrap;
}

/* Dynamic Type scaling on reading & math typography */
.ab-title {
  font-size: calc(22px * var(--ab-font-scale, 1));
}

.ab-prompt {
  font-size: calc(16px * var(--ab-font-scale, 1));
}

.ab-caption-text {
  font-size: calc(15px * var(--ab-font-scale, 1));
}

.ab-math-line {
  font-size: calc(19px * var(--ab-font-scale, 1));
}

.ab-line-label {
  font-size: calc(12.5px * var(--ab-font-scale, 1));
}

.ab-line-reason {
  font-size: calc(13.5px * var(--ab-font-scale, 1));
}

/* iPad WKWebView gesture coexistence: vertical page scroll on cards, isolated horizontal drag on scrubber */
.ab-diagram-card,
.ab-steps-card {
  touch-action: pan-y;
}

.ab-scrub-wrap,
.ab-scrub {
  touch-action: none;
}

/* Predict-Then-Play active retrieval gate */
.ab-predict-slot {
  margin-top: 12px;
}

.ab-predict-card {
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid var(--ab-stays-fill);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-predict-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ab-predict-prompt {
  margin: 0;
  font: 600 calc(16px * var(--ab-font-scale, 1))/1.38 var(--ab-serif);
  color: var(--ab-ink);
}

.ab-predict-choices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ab-predict-choice {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1.5px solid var(--ab-faint);
  background: var(--ab-surface);
  color: var(--ab-ink);
  font: 500 calc(14px * var(--ab-font-scale, 1))/1.25 var(--ab-sans);
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease, transform 120ms ease;
}

.ab-predict-choice.ab-role-given { border-color: color-mix(in srgb, var(--ab-given) 45%, var(--ab-faint)); }
.ab-predict-choice.ab-role-moves { border-color: color-mix(in srgb, var(--ab-moves) 45%, var(--ab-faint)); }
.ab-predict-choice.ab-role-stays { border-color: color-mix(in srgb, var(--ab-stays) 55%, var(--ab-faint)); }
.ab-predict-choice.ab-role-proven { border-color: color-mix(in srgb, var(--ab-proven) 45%, var(--ab-faint)); }

@media (hover: hover) and (pointer: fine) {
  .ab-predict-choice:hover {
    border-color: var(--ab-ink);
    background: var(--ab-paper);
  }
  .ab-variant-btn:hover {
    border-color: var(--ab-ink);
  }
}

.ab-predict-choice:active {
  transform: scale(0.985);
}

.ab-predict-choice.is-chosen-right,
.ab-predict-choice.is-reveal-right {
  border-color: var(--ab-proven);
  background: color-mix(in srgb, var(--ab-proven) 12%, var(--ab-surface));
}

.ab-predict-choice.is-chosen-wrong {
  border-color: var(--ab-stays);
  background: color-mix(in srgb, var(--ab-stays-fill) 16%, var(--ab-surface));
}

.ab-predict-key {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  font: 600 11px/1 var(--ab-mono);
  color: var(--ab-muted);
  flex: 0 0 auto;
}

.ab-predict-feedback {
  margin: 0;
  font: 500 calc(14px * var(--ab-font-scale, 1))/1.42 var(--ab-sans);
  color: var(--ab-ink);
}

.ab-predict-feedback.is-right {
  color: var(--ab-proven);
}

.ab-predict-feedback.is-nudge {
  color: var(--ab-stays);
}

.ab-predict-skip {
  min-height: 44px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: var(--ab-muted);
  font: 500 12.5px/1 var(--ab-sans);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.ab-text-predict {
  margin-top: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
}

.ab-text-predict summary {
  cursor: pointer;
  font: 600 13px/1.3 var(--ab-sans);
  color: var(--ab-given);
}

.ab-line.is-predict .ab-line-num,
.ab-step-pill.is-predict {
  border-color: var(--ab-stays-fill);
}
`;var t=Object.freeze({ink:"var(--ab-ink, #1d2422)",muted:"var(--ab-muted, #5d6c66)",faint:"var(--ab-faint, rgba(29,36,34,0.18))",given:"var(--ab-given, #1d5b8c)",moves:"var(--ab-moves, #c83e37)",stays:"var(--ab-stays-fill, #e5ad16)",staysText:"var(--ab-stays, #8a6200)",proven:"var(--ab-proven, #1e7a50)",surf:"var(--ab-surface, #fbfaf5)",paper:"var(--ab-paper, #f6f4ec)"}),mt={given:t.given,blue:t.given,moves:t.moves,red:t.moves,stays:t.stays,amber:t.stays,yellow:t.stays,proven:t.proven,green:t.proven,ink:t.ink,muted:t.muted},P=(e,s=t.given)=>mt[String(e||"").toLowerCase()]||s,ne=e=>{if(typeof e!="number"||!Number.isFinite(e))return String(e??"");let s=Math.abs(e-Math.round(e))<1e-9?Math.round(e):Number(e.toFixed(2));return s<0?`\u2212${Math.abs(s)}`:String(s)},S=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),H=`paint-order:stroke;stroke:${t.surf};stroke-width:5px;stroke-linejoin:round`;function N(e,s,f,l,$=[],a=""){let i=l?`<text x="18" y="22" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8" fill="${t.muted}">${S(l)}</text>`:"",d=18,n=($||[]).map(o=>{let c=P(o.role,t.ink),r=Math.max(82,Math.min(e-d-16,String(o.text||"").length*7.2+24)),h=`<rect x="${d}" y="31" width="${r.toFixed(0)}" height="23" rx="11.5" fill="none" stroke="${c}" stroke-width="1.5"/><text x="${(d+r/2).toFixed(1)}" y="46.5" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${o.role==="stays"?t.ink:c}">${S(o.text)}</text>`;return d+=r+8,h}).join("");return`<svg viewBox="0 0 ${e} ${s}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${S(f)}">${i}${n}${a}</svg>`}function ht(e={},s={eased:1}){let a=I(s?.eased??1),i=e.min??-10,d=e.max??10,n=m=>34+(m-i)/Math.max(1e-6,d-i)*372,o=e.ticks||[i,Math.round((i+d)/2),d],c=new Set(e.highlightTicks||[0]),r=o.map(m=>{let M=n(m),k=c.has(m),b=m===e.provenTick?t.proven:m===e.movesTick?t.moves:k?t.ink:t.muted;return`<line x1="${M.toFixed(1)}" y1="${158-(k?8:5)}" x2="${M.toFixed(1)}" y2="${158+(k?8:5)}" stroke="${k?t.ink:t.muted}" stroke-width="${k?2:1.2}"/><text x="${M.toFixed(1)}" y="182" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="${k?700:500}" fill="${b}" style="${H}">${m>0&&e.plusSign?`+${ne(m)}`:ne(m)}</text>`}).join(""),h="";if(e.ray){let m=n(e.ray.from),M=j(m,e.ray.dir>0?416:24,a),k=P(e.ray.role,t.moves);h=`<line x1="${m.toFixed(1)}" y1="136" x2="${M.toFixed(1)}" y2="136" stroke="${k}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${m.toFixed(1)}" cy="136" r="6" fill="${e.ray.closed?k:t.surf}" stroke="${k}" stroke-width="2.2"/>`}let y=(e.hops||[]).map((m,M,k)=>{let b=I(a*k.length-M);if(b<=.01)return"";let L=n(m.from),z=n(m.to),w=(L+z)/2,v=P(m.role,t.moves);return`<path d="M ${L.toFixed(1)} 150 Q ${w.toFixed(1)} 120 ${z.toFixed(1)} 150" fill="none" stroke="${v}" stroke-width="2.2" opacity="${(.3+.7*b).toFixed(2)}"/>`+(m.label?`<text x="${w.toFixed(1)}" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${v}" opacity="${b.toFixed(2)}">${S(m.label)}</text>`:"")}).join(""),F="";if(e.arrow){let m=n(e.arrow.origin??0),M=j(e.arrow.fromLen??e.arrow.len??0,e.arrow.len??0,a),k=j(e.arrow.fromDeg??e.arrow.deg??0,e.arrow.deg??0,a),b=k*Math.PI/180,L=Math.abs(M)*(372/Math.max(1e-6,d-i)),z=m+Math.cos(b)*L,w=158-Math.sin(b)*L,v=P(e.arrow.role,t.given),C=10,q=z-C*Math.cos(b-.42),R=w+C*Math.sin(b-.42),X=z-C*Math.cos(b+.42),D=w+C*Math.sin(b+.42),O=L,U="";if(e.arrow.showArcs&&O>12){let pe=I(k/180),xe=I((k-180)/180);pe>.02&&(U+=`<path d="M ${(m+O).toFixed(1)} 158 A ${O.toFixed(1)} ${O.toFixed(1)} 0 0 0 ${(m+O*Math.cos(Math.PI*pe)).toFixed(1)} ${(158-O*Math.sin(Math.PI*pe)).toFixed(1)}" fill="none" stroke="${t.moves}" stroke-width="2" stroke-dasharray="5 3"/>`),xe>.02&&(U+=`<path d="M ${(m-O).toFixed(1)} 158 A ${O.toFixed(1)} ${O.toFixed(1)} 0 0 0 ${(m+O*Math.cos(Math.PI+Math.PI*xe)).toFixed(1)} ${(158-O*Math.sin(Math.PI+Math.PI*xe)).toFixed(1)}" fill="none" stroke="${t.moves}" stroke-width="2" stroke-dasharray="5 3"/>`)}F=`${U}<line x1="${m.toFixed(1)}" y1="158" x2="${z.toFixed(1)}" y2="${w.toFixed(1)}" stroke="${v}" stroke-width="4" stroke-linecap="round"/><polygon points="${z.toFixed(1)},${w.toFixed(1)} ${q.toFixed(1)},${R.toFixed(1)} ${X.toFixed(1)},${D.toFixed(1)}" fill="${v}"/><circle cx="${m.toFixed(1)}" cy="158" r="4.5" fill="${t.ink}"/>`}let p=(e.points||[]).map(m=>{let M=n(j(m.from??m.at,m.at,a)),k=P(m.role,t.given),b=158-(e.hops?.length||e.ray?34:16);return`<circle cx="${M.toFixed(1)}" cy="158" r="6.5" fill="${k}" stroke="${t.surf}" stroke-width="1.8"/>`+(m.label?`<text x="${M.toFixed(1)}" y="${b}" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${k}" style="${H}">${S(m.label)}</text>`:"")}).join(""),u=`${e.note?`<rect x="18" y="64" width="404" height="32" rx="8" fill="none" stroke="${P(e.noteRole,t.stays)}" stroke-width="1.5" stroke-dasharray="5 3"/><text x="220" y="84" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" fill="${t.ink}">${S(e.note)}</text>`:""}<line x1="24" y1="158" x2="416" y2="158" stroke="${t.ink}" stroke-width="2"/>${r}${h}${y}${F}${p}`;return N(440,260,e.ariaLabel||"Number line diagram",e.banner,e.badges,u)}function ft(e={},s={eased:1}){let $=I(s?.eased??1),a=e.nodes||[],i=e.edges||[],d=new Map(a.map(r=>[r.id,r])),n=i.map(r=>{let h=d.get(r.from),y=d.get(r.to);if(!h||!y)return"";let F=r.animate?$:r.visible===!1?0:1;return F<=.01?"":`<line x1="${h.x}" y1="${h.y}" x2="${j(h.x,y.x,F).toFixed(1)}" y2="${j(h.y,y.y,F).toFixed(1)}" stroke="${t.ink}" stroke-width="2"/>`}).join(""),o=a.map(r=>{let h=r.animate?$:r.visible===!1?0:1;if(h<=.01)return"";let y=r.prime?19:21,F=r.prime?t.proven:P(r.role,t.given),p=r.prime?`<circle cx="${r.x}" cy="${r.y}" r="${y+4}" fill="none" stroke="${t.proven}" stroke-width="1.4" stroke-dasharray="3 2" opacity="${h.toFixed(2)}"/>`:"";return`<g opacity="${h.toFixed(2)}">${p}<circle cx="${r.x}" cy="${r.y}" r="${y}" fill="${t.surf}" stroke="${F}" stroke-width="${r.active?2.8:2.1}"/><text x="${r.x}" y="${r.y+5}" text-anchor="middle" font-family="Georgia, serif" font-size="15.5" font-weight="700" fill="${r.prime?t.proven:t.ink}">${S(r.label)}</text></g>`}).join(""),c=e.callout?`<g opacity="${$.toFixed(2)}"><rect x="18" y="180" width="154" height="76" rx="8" fill="${t.surf}" stroke="${P(e.callout.role,t.proven)}" stroke-width="1.8"/><text x="95" y="201" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${P(e.callout.role,t.proven)}">${S(e.callout.kicker||"CHECK")}</text><text x="95" y="223" text-anchor="middle" font-family="Georgia, serif" font-size="14.5" font-weight="700" fill="${t.ink}">${S(e.callout.main)}</text><text x="95" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${S(e.callout.sub||"")}</text></g>`:"";return N(440,276,e.ariaLabel||"Factor tree diagram",e.banner,e.badges,`${n}${o}${c}`)}function ut(e){let s=2166136261;for(let f=0;f<e.length;f++)s^=e.charCodeAt(f),s=Math.imul(s,16777619);return(s>>>0).toString(36)}function yt(e={},s={eased:1}){let $=I(s?.eased??1),a=166,i=250,d=148,n=68,o=`ab-v-clip-${ut(`${e.clipId||""}|${e.labelA||""}|${e.labelB||""}|${e.onlyA??""}|${e.both??""}|${e.onlyB??""}`)}`,c=e.highlight==="both"||e.highlight==="union",r=e.highlight==="left"||e.highlight==="union",h=e.highlight==="right"||e.highlight==="union",y=[r?`<circle cx="${a}" cy="${d}" r="${n}" fill="${t.given}" opacity="${(.14*$).toFixed(2)}"/>`:"",h?`<circle cx="${i}" cy="${d}" r="${n}" fill="${t.moves}" opacity="${(.14*$).toFixed(2)}"/>`:"",c?`<clipPath id="${o}"><circle cx="${a}" cy="${d}" r="${n}"/></clipPath><circle cx="${i}" cy="${d}" r="${n}" clip-path="url(#${o})" fill="${P(e.bothRole,t.proven)}" opacity="${(.24*$).toFixed(2)}"/>`:""].join(""),F=String(e.both??""),p=F.length>4?12.5:F.length>2?15:18,x=`
    <rect x="28" y="60" width="384" height="178" rx="10" fill="none" stroke="${t.faint}" stroke-width="1.5"/>
    ${e.universalLabel?`<text x="398" y="224" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.muted}">${S(e.universalLabel)}</text>`:""}
    ${y}
    <circle cx="${a}" cy="${d}" r="${n}" fill="none" stroke="${t.given}" stroke-width="2.4"/>
    <circle cx="${i}" cy="${d}" r="${n}" fill="none" stroke="${t.moves}" stroke-width="2.4"/>
    <text x="${a-44}" y="${d-74}" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${t.given}">${S(e.labelA||"Set A")}</text>
    <text x="${i+44}" y="${d-74}" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${t.moves}">${S(e.labelB||"Set B")}</text>
    <text x="${a-32}" y="${d+5}" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="${t.given}">${S(e.onlyA??"")}</text>
    <text x="${(a+i)/2}" y="${d+2}" text-anchor="middle" font-family="Georgia, serif" font-size="${p}" font-weight="700" fill="${P(e.bothRole,t.proven)}" style="${H}">${S(F)}</text>
    ${e.bothSub?`<text x="${(a+i)/2}" y="${d+22}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${P(e.bothRole,t.proven)}">${S(e.bothSub)}</text>`:""}
    <text x="${i+32}" y="${d+5}" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="${t.moves}">${S(e.onlyB??"")}</text>
    ${e.outside!=null?`<text x="44" y="224" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="${t.muted}">Outside: ${S(e.outside)}</text>`:""}
  `;return N(440,264,e.ariaLabel||"Venn diagram",e.banner,e.badges,x)}function gt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.bars||[],i=e.badges?.length?74:52,d=a.length>2?56:74,n=112,o=304,c=a.map((r,h)=>{let y=i+h*d,F=34,p=r.segments||[],x=p.reduce((b,L)=>b+Math.max(.01,L.weight??1),0),u=(r.scale??1)*o,m=n,M=p.map((b,L)=>{let z=(b.weight??1)/x*u,w=b.animate?j(0,z,$):z,v=P(b.role,t.given),C=b.muted?.08:b.active?.28:.16,q=w<46?10:w<68?11.5:13,R=`<rect x="${m.toFixed(1)}" y="${y}" width="${Math.max(1,w).toFixed(1)}" height="${F}" rx="3" fill="${v}" fill-opacity="${C}" stroke="${v}" stroke-width="${b.active?2.4:1.7}"/>`+(w>22&&b.label?`<text x="${(m+w/2).toFixed(1)}" y="${y+21}" text-anchor="middle" font-family="Georgia, serif" font-size="${q}" font-weight="700" fill="${t.ink}" style="${H}">${S(b.label)}</text>`:""),X="";if(b.subdivide>1)for(let D=1;D<b.subdivide;D++){let O=m+w*D/b.subdivide;X+=`<line x1="${O.toFixed(1)}" y1="${y}" x2="${O.toFixed(1)}" y2="${y+F}" stroke="${t.moves}" stroke-width="1.4" stroke-dasharray="3 2" opacity="${$.toFixed(2)}"/>`}return m+=z,R+X}).join(""),k=r.totalLabel?`<text x="${(n+u/2).toFixed(1)}" y="${y+F+16}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${P(r.totalRole,t.muted)}">${S(r.totalLabel)}</text>`:"";return`<text x="${n-10}" y="${y+21}" text-anchor="end" font-family="Georgia, serif" font-size="12" font-weight="700" fill="${t.ink}">${S(r.label||"")}</text>${M}${k}`}).join("");return N(440,264,e.ariaLabel||"Singapore bar model",e.banner,e.badges,c)}function vt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.cols||[{label:"x",weight:1.5},{label:"+3",weight:1}],i=e.rows||[{label:"x",weight:1.5},{label:"+5",weight:1}],d=e.cells||[],n=92,o=76,c=290,r=154,h=a.reduce((b,L)=>b+(L.weight??1),0),y=i.reduce((b,L)=>b+(L.weight??1),0),F=n,p=a.map(b=>{let L=(b.weight??1)/h*c,z={...b,x:F,w:L};return F+=L,z}),x=o,u=i.map(b=>{let L=(b.weight??1)/y*r,z={...b,y:x,h:L};return x+=L,z}),m=p.map(b=>`<text x="${(b.x+b.w/2).toFixed(1)}" y="${o-10}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${P(b.role,t.given)}">${S(b.label)}</text>`).join(""),M=u.map(b=>`<text x="${n-12}" y="${(b.y+b.h/2+5).toFixed(1)}" text-anchor="end" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${P(b.role,t.moves)}">${S(b.label)}</text>`).join(""),k=[];for(let b=0;b<u.length;b++)for(let L=0;L<p.length;L++){let z=u[b],w=p[L],v=d[b*p.length+L]||{},C=P(v.role,t.given),q=v.animate?$:v.hidden?.12:1,R=v.crossed?.06:v.active?.26*q:.14*q,X=v.shiftX?v.shiftX*$:0,D=v.shiftY?v.shiftY*$:0;k.push(`<g transform="translate(${X.toFixed(1)},${D.toFixed(1)})"><rect x="${w.x.toFixed(1)}" y="${z.y.toFixed(1)}" width="${w.w.toFixed(1)}" height="${z.h.toFixed(1)}" fill="${C}" fill-opacity="${R.toFixed(2)}" stroke="${v.active?C:t.ink}" stroke-width="${v.active?2.4:1.5}" ${v.dashed?'stroke-dasharray="5 3"':""}/>`+(v.crossed?`<line x1="${w.x.toFixed(1)}" y1="${z.y.toFixed(1)}" x2="${(w.x+w.w).toFixed(1)}" y2="${(z.y+z.h).toFixed(1)}" stroke="${t.moves}" stroke-width="2" opacity="${$.toFixed(2)}"/>`:"")+(v.label?`<text x="${(w.x+w.w/2).toFixed(1)}" y="${(z.y+z.h/2+5).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="700" fill="${v.active?C:t.ink}" opacity="${q.toFixed(2)}">${S(v.label)}</text>`:"")+"</g>")}return N(440,264,e.ariaLabel||"Area box model",e.banner,e.badges,`${m}${M}${k.join("")}`)}function kt(e={},s={eased:1}){let $=I(s?.eased??1),a=j(e.fromTilt??0,e.tilt??0,$),i=220,d=174,n=122,o=a*Math.PI/180,c=i-Math.cos(o)*n,r=d-Math.sin(o)*n,h=i+Math.cos(o)*n,y=d+Math.sin(o)*n,F=(x=[],u,m)=>{let M=u-(x.length-1)*34/2;return x.map((k,b)=>{let L=M+b*34,z=k.removing?-28*$:0,w=k.removing?1-.85*$:1,v=P(k.role,t.given);return`<g opacity="${w.toFixed(2)}" transform="translate(0,${z.toFixed(1)})"><rect x="${(L-14).toFixed(1)}" y="${(m-34).toFixed(1)}" width="28" height="28" rx="5" fill="${v}" fill-opacity="0.2" stroke="${v}" stroke-width="2"/><text x="${L.toFixed(1)}" y="${(m-15).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${t.ink}">${S(k.label)}</text></g>`}).join("")},p=`
    <polygon points="${i-24},232 ${i+24},232 ${i},${d}" fill="${t.paper}" stroke="${t.ink}" stroke-width="2"/>
    <line x1="${c.toFixed(1)}" y1="${r.toFixed(1)}" x2="${h.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${t.ink}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${i}" cy="${d}" r="5.5" fill="${t.ink}"/>
    <rect x="${(c-58).toFixed(1)}" y="${(r-6).toFixed(1)}" width="116" height="8" rx="4" fill="${t.ink}"/>
    <rect x="${(h-58).toFixed(1)}" y="${(y-6).toFixed(1)}" width="116" height="8" rx="4" fill="${t.ink}"/>
    ${F(e.leftItems,c,r)}
    ${F(e.rightItems,h,y)}
    <text x="${c.toFixed(1)}" y="${(r+24).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${t.given}">${S(e.leftLabel||"")}</text>
    <text x="${h.toFixed(1)}" y="${(y+24).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${t.proven}">${S(e.rightLabel||"")}</text>
    <text x="${i}" y="${d-26}" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${Math.abs(a)<1?t.proven:t.moves}">${Math.abs(a)<1?"=":"\u2260"}</text>
  `;return N(440,264,e.ariaLabel||"Balance scale equation model",e.banner,e.badges,p)}function wt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.bars||[],i=224,d=48,n=350,o=132,c=a.reduce((p,x)=>p+(x.width??1),0)||1,r=e.maxVal??Math.max(1,...a.map(p=>p.value??0)),h=d,y=a.map((p,x)=>{let u=(p.width??1)/c*n,m=(p.value??0)/r*o*(p.animate?$:1),M=P(p.role,t.given),k=e.touching?0:4,b=Math.max(4,u-k),L=`<rect x="${h.toFixed(1)}" y="${(i-m).toFixed(1)}" width="${b.toFixed(1)}" height="${m.toFixed(1)}" fill="${M}" fill-opacity="${p.active?.28:.16}" stroke="${M}" stroke-width="${p.active?2.2:1.6}"/>`+(p.topLabel?`<text x="${(h+b/2).toFixed(1)}" y="${(i-m-7).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${M}">${S(p.topLabel)}</text>`:"")+(p.insideLabel&&m>22?`<text x="${(h+b/2).toFixed(1)}" y="${(i-m/2+4).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${t.ink}">${S(p.insideLabel)}</text>`:"")+(p.bottomLabel?`<text x="${(h+b/2).toFixed(1)}" y="${i+16}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${S(p.bottomLabel)}</text>`:""),z="";if(p.mirrorVal){let w=p.mirrorVal/r*o,v=j(i-m-w-24,i-m-w,$);z=`<rect x="${h.toFixed(1)}" y="${v.toFixed(1)}" width="${b.toFixed(1)}" height="${w.toFixed(1)}" fill="${t.moves}" fill-opacity="${(.2*$).toFixed(2)}" stroke="${t.moves}" stroke-width="1.6" stroke-dasharray="4 2" opacity="${$.toFixed(2)}"/>`}return h+=u,L+z}).join(""),F=`<line x1="${d-8}" y1="${i}" x2="${d+n+10}" y2="${i}" stroke="${t.ink}" stroke-width="2"/><line x1="${d}" y1="${i}" x2="${d}" y2="${i-o-14}" stroke="${t.ink}" stroke-width="1.6"/>`+(e.yLabel?`<text x="${d-6}" y="${i-o-20}" text-anchor="start" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${t.muted}">${S(e.yLabel)}</text>`:"")+y;return N(440,264,e.ariaLabel||"Staircase and bar chart diagram",e.banner,e.badges,F)}function Ft(e={},s={eased:1}){let $=I(s?.eased??1),a=e.xMin??-1,i=e.xMax??6,d=e.yMin??-1,n=e.yMax??10,o=48,c=24,r=62,h=34,y=v=>o+(v-a)/Math.max(1e-6,i-a)*(440-o-c),F=v=>264-h-(v-d)/Math.max(1e-6,n-d)*(264-r-h),p=y(G(0,a,i)),x=F(G(0,d,n)),u=e.xTicks||[],m=e.yTicks||[],M=[...u.map(v=>`<line x1="${y(v).toFixed(1)}" y1="${r}" x2="${y(v).toFixed(1)}" y2="${264-h}" stroke="${t.faint}" stroke-width="1"/><text x="${y(v).toFixed(1)}" y="${264-h+15}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${ne(v)}</text>`),...m.map(v=>`<line x1="${o}" y1="${F(v).toFixed(1)}" x2="${440-c}" y2="${F(v).toFixed(1)}" stroke="${t.faint}" stroke-width="1"/><text x="${o-8}" y="${(F(v)+3.5).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${ne(v)}</text>`)].join(""),k=(e.rects||[]).map(v=>{let C=y(v.x0),q=y(v.x1),R=F(0),X=F(v.y*(v.animate?$:1)),D=Math.min(R,X),O=Math.abs(X-R),U=P(v.role,t.given);return`<rect x="${C.toFixed(1)}" y="${D.toFixed(1)}" width="${Math.max(1,q-C).toFixed(1)}" height="${O.toFixed(1)}" fill="${U}" fill-opacity="0.2" stroke="${U}" stroke-width="1.3"/>`}).join(""),b=(e.curves||[]).map(v=>{let C=v.points||[];if(C.length<2)return"";let q=v.animate?Math.max(2,Math.round(j(2,C.length,$))):C.length,R=C.slice(0,q).map(([D,O],U)=>`${U===0?"M":"L"} ${y(D).toFixed(1)} ${F(O).toFixed(1)}`).join(" "),X=P(v.role,t.given);return`<path d="${R}" fill="none" stroke="${X}" stroke-width="${v.width||2.6}" ${v.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round" stroke-linejoin="round"/>`}).join(""),L="";if(e.slopeTri){let v=e.slopeTri,C=y(v.x1),q=F(v.y1),R=y(j(v.fromX2??v.x2,v.x2,$)),X=F(j(v.fromY2??v.y2,v.y2,$)),D=R>372,O=D?R-8:R+8,U=D?"end":"start";L=`<line x1="${C.toFixed(1)}" y1="${q.toFixed(1)}" x2="${R.toFixed(1)}" y2="${q.toFixed(1)}" stroke="${t.staysText}" stroke-width="2" stroke-dasharray="4 2"/><line x1="${R.toFixed(1)}" y1="${q.toFixed(1)}" x2="${R.toFixed(1)}" y2="${X.toFixed(1)}" stroke="${t.moves}" stroke-width="2.2" stroke-dasharray="4 2"/>`+(v.runLabel?`<text x="${((C+R)/2).toFixed(1)}" y="${(q+14).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.staysText}" style="${H}">${S(v.runLabel)}</text>`:"")+(v.riseLabel?`<text x="${O.toFixed(1)}" y="${((q+X)/2+4).toFixed(1)}" text-anchor="${U}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}" style="${H}">${S(v.riseLabel)}</text>`:"")}let z=(e.points||[]).map(v=>{let C=y(j(v.fromX??v.x,v.x,$)),q=F(j(v.fromY??v.y,v.y,$)),R=P(v.role,t.moves);return`<circle cx="${C.toFixed(1)}" cy="${q.toFixed(1)}" r="5.5" fill="${R}" stroke="${t.surf}" stroke-width="1.6"/>`+(v.label?`<text x="${(C+(v.dx??8)).toFixed(1)}" y="${(q+(v.dy??-8)).toFixed(1)}" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${R}" style="${H}">${S(v.label)}</text>`:"")}).join(""),w=`<line x1="${o}" y1="${x.toFixed(1)}" x2="${440-c}" y2="${x.toFixed(1)}" stroke="${t.ink}" stroke-width="1.8"/><line x1="${p.toFixed(1)}" y1="${r}" x2="${p.toFixed(1)}" y2="${264-h}" stroke="${t.ink}" stroke-width="1.8"/>`;return N(440,264,e.ariaLabel||"Coordinate graph",e.banner,e.badges,`${M}${k}${w}${b}${L}${z}`)}function Mt(e={},s={eased:1}){let $=I(s?.eased??1),a=(e.lines||[]).map(o=>{let c=o.animate?j(o.x1,o.x2,$):o.x2,r=o.animate?j(o.y1,o.y2,$):o.y2,h=P(o.role,t.ink);return`<line x1="${o.x1}" y1="${o.y1}" x2="${c.toFixed(1)}" y2="${r.toFixed(1)}" stroke="${h}" stroke-width="${o.width||2.2}" ${o.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round"/>`}).join(""),i=(e.arcs||[]).map(o=>{let c=o.startDeg??0,r=o.animate?j(c,o.endDeg??90,$):o.endDeg??90,h=o.r??30,y=c*Math.PI/180,F=r*Math.PI/180,p=o.cx+Math.cos(y)*h,x=o.cy+Math.sin(y)*h,u=o.cx+Math.cos(F)*h,m=o.cy+Math.sin(F)*h,M=Math.abs(r-c)>180?1:0,k=r>=c?1:0,b=P(o.role,t.moves),L=(c+r)/2*(Math.PI/180),z=o.cx+Math.cos(L)*(h+17),w=o.cy+Math.sin(L)*(h+17);return`<path d="M ${p.toFixed(1)} ${x.toFixed(1)} A ${h} ${h} 0 ${M} ${k} ${u.toFixed(1)} ${m.toFixed(1)}" fill="none" stroke="${b}" stroke-width="2.6"/>`+(o.label?`<text x="${z.toFixed(1)}" y="${(w+4).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${b}" style="${H}">${S(o.label)}</text>`:"")}).join(""),d=(e.circles||[]).map(o=>{let c=P(o.role,t.given);return`<circle cx="${o.cx}" cy="${o.cy}" r="${(o.animate?j(4,o.r,$):o.r).toFixed(1)}" fill="none" stroke="${c}" stroke-width="1.8" ${o.dashed?'stroke-dasharray="5 3"':""}/>`}).join(""),n=(e.labels||[]).map(o=>`<text x="${o.x}" y="${o.y}" text-anchor="${o.anchor||"middle"}" font-family="${o.mono?"ui-monospace, monospace":"Georgia, serif"}" font-size="${o.size||13}" font-weight="700" fill="${P(o.role,t.ink)}" style="${H}">${S(o.text)}</text>`).join("");return N(440,264,e.ariaLabel||"Angle and bearing diagram",e.banner,e.badges,`${d}${a}${i}${n}`)}function St(e={},s={eased:1}){let $=I(s?.eased??1),a=(e.polygons||[]).map(o=>{let c=o.points.map(([h,y],F)=>o.fromPoints&&o.fromPoints[F]?`${j(o.fromPoints[F][0],h,$).toFixed(1)},${j(o.fromPoints[F][1],y,$).toFixed(1)}`:`${h},${y}`).join(" "),r=P(o.role,t.given);return`<polygon points="${c}" fill="${r}" fill-opacity="${o.fillOpacity??.16}" stroke="${r}" stroke-width="${o.width||2.2}" ${o.dashed?'stroke-dasharray="5 3"':""}/>`}).join(""),i=(e.circles||[]).map(o=>{let c=P(o.role,t.given);return`<circle cx="${o.cx}" cy="${o.cy}" r="${o.r}" fill="${o.fill?c:"none"}" fill-opacity="${o.fillOpacity??.12}" stroke="${c}" stroke-width="${o.width||2}" ${o.dashed?'stroke-dasharray="4 3"':""}/>`}).join(""),d=(e.lines||[]).map(o=>{let c=o.animate?j(o.x1,o.x2,$):o.x2,r=o.animate?j(o.y1,o.y2,$):o.y2,h=P(o.role,t.ink);return`<line x1="${o.x1}" y1="${o.y1}" x2="${c.toFixed(1)}" y2="${r.toFixed(1)}" stroke="${h}" stroke-width="${o.width||2}" ${o.dashed?'stroke-dasharray="4 3"':""}/>`}).join(""),n=(e.labels||[]).map(o=>`<text x="${o.x}" y="${o.y}" text-anchor="${o.anchor||"middle"}" font-family="${o.mono?"ui-monospace, monospace":"Georgia, serif"}" font-size="${o.size||13.5}" font-weight="700" fill="${P(o.role,t.ink)}" style="${H}">${S(o.text)}</text>`).join("");return N(440,264,e.ariaLabel||"Geometric shape diagram",e.banner,e.badges,`${i}${a}${d}${n}`)}function Lt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.nodes||[],i=e.edges||[],d=new Map(a.map(c=>[c.id,c])),n=i.map(c=>{let r=d.get(c.from),h=d.get(c.to);if(!r||!h)return"";let y=c.animate?$:1,F=P(c.role,c.highlight?t.moves:t.muted),p=(r.x+h.x)/2,x=(r.y+h.y)/2;return`<line x1="${r.x}" y1="${r.y}" x2="${j(r.x,h.x,y).toFixed(1)}" y2="${j(r.y,h.y,y).toFixed(1)}" stroke="${F}" stroke-width="${c.highlight?2.8:1.7}"/>`+(c.label?`<text x="${p.toFixed(1)}" y="${(x+(c.dy??-6)).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${F}" style="${H}">${S(c.label)}</text>`:"")}).join(""),o=a.map(c=>{let r=P(c.role,t.given),h=c.w||74,y=28;return`<rect x="${(c.x-h/2).toFixed(1)}" y="${(c.y-y/2).toFixed(1)}" width="${h}" height="${y}" rx="7" fill="${t.surf}" stroke="${r}" stroke-width="${c.highlight?2.4:1.6}"/><text x="${c.x}" y="${c.y+4.5}" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="${t.ink}">${S(c.label)}</text>`}).join("");return N(440,264,e.ariaLabel||"Probability and sampling tree",e.banner,e.badges,`${n}${o}`)}function zt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.ox??190,i=e.oy??186,d=e.scale??34,n=(p,x)=>[a+p*d,i-x*d],o=[];for(let p=-4;p<=6;p++){let[x]=n(p,0);x>=28&&x<=416&&o.push(`<line x1="${x}" y1="62" x2="${x}" y2="244" stroke="${t.faint}" stroke-width="1"/>`)}for(let p=-2;p<=4;p++){let[,x]=n(0,p);x>=62&&x<=244&&o.push(`<line x1="28" y1="${x}" x2="416" y2="${x}" stroke="${t.faint}" stroke-width="1"/>`)}let c="";if(e.parallelogram){let[p,x]=e.parallelogram.i,[u,m]=e.parallelogram.j,M=[j(1,p,$),j(0,x,$)],k=[j(0,u,$),j(1,m,$)],b=n(0,0),L=n(M[0],M[1]),z=n(M[0]+k[0],M[1]+k[1]),w=n(k[0],k[1]);c=`<polygon points="${b[0]},${b[1]} ${L[0]},${L[1]} ${z[0]},${z[1]} ${w[0]},${w[1]}" fill="${t.stays}" fill-opacity="0.22" stroke="${t.staysText}" stroke-width="1.8" stroke-dasharray="4 2"/>`}let r=(e.vectors||[]).map(p=>{let x=p.from?.[0]??0,u=p.from?.[1]??0,m=j(p.fromTo?.[0]??p.to[0],p.to[0],$),M=j(p.fromTo?.[1]??p.to[1],p.to[1],$),[k,b]=n(x,u),[L,z]=n(m,M),w=Math.atan2(b-z,L-k),v=10,C=L-v*Math.cos(w-.42),q=z+v*Math.sin(w-.42),R=L-v*Math.cos(w+.42),X=z+v*Math.sin(w+.42),D=P(p.role,t.given);return`<line x1="${k.toFixed(1)}" y1="${b.toFixed(1)}" x2="${L.toFixed(1)}" y2="${z.toFixed(1)}" stroke="${D}" stroke-width="3" ${p.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round"/><polygon points="${L.toFixed(1)},${z.toFixed(1)} ${C.toFixed(1)},${q.toFixed(1)} ${R.toFixed(1)},${X.toFixed(1)}" fill="${D}"/>`+(p.label?`<text x="${((k+L)/2+(p.dx??10)).toFixed(1)}" y="${((b+z)/2+(p.dy??-8)).toFixed(1)}" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${D}" style="${H}">${S(p.label)}</text>`:"")}).join(""),h=(e.eigenAxes||[]).map(p=>{let[x,u]=p.dir||[1,0],m=Math.hypot(x,u)||1,M=x/m*5.2,k=u/m*5.2,[b,L]=n(-M,-k),[z,w]=n(M,k),v=P(p.role,t.proven);return`<line x1="${b.toFixed(1)}" y1="${L.toFixed(1)}" x2="${z.toFixed(1)}" y2="${w.toFixed(1)}" stroke="${v}" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.72"/>`+(p.label?`<text x="${n(M*.65,k*.65)[0].toFixed(1)}" y="${(n(M*.65,k*.65)[1]-6).toFixed(1)}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${v}" style="${H}">${S(p.label)}</text>`:"")}).join(""),y="";if(e.dotAngle){let[p,x]=e.dotAngle.a||[1,0],[u,m]=e.dotAngle.b||[0,1],M=Math.hypot(p,x)||1,k=Math.hypot(u,m)||1,b=.45,L=n(p/M*b,x/M*b),z=n((p/M+u/k)*b,(x/M+m/k)*b),w=n(u/k*b,m/k*b),v=P(e.dotAngle.role,t.proven);y=`<polyline points="${L[0].toFixed(1)},${L[1].toFixed(1)} ${z[0].toFixed(1)},${z[1].toFixed(1)} ${w[0].toFixed(1)},${w[1].toFixed(1)}" fill="none" stroke="${v}" stroke-width="2"/>`+(e.dotAngle.label?`<text x="${(z[0]+10).toFixed(1)}" y="${(z[1]-4).toFixed(1)}" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${v}" style="${H}">${S(e.dotAngle.label)}</text>`:"")}let F=`<line x1="28" y1="${i}" x2="416" y2="${i}" stroke="${t.ink}" stroke-width="1.6"/><line x1="${a}" y1="62" x2="${a}" y2="244" stroke="${t.ink}" stroke-width="1.6"/><circle cx="${a}" cy="${i}" r="4" fill="${t.ink}"/>`;return N(440,264,e.ariaLabel||"Vector and matrix grid diagram",e.banner,e.badges,`${o.join("")}${h}${c}${F}${y}${r}`)}function At(e={},s={eased:1}){let $=I(s?.eased??1),a=e.cols||["P","Q","P \u2192 Q"],i=e.rows||[],d=26,n=66,c=388/Math.max(1,a.length),r=Math.min(36,Math.floor(172/Math.max(1,i.length+1))),h=a.map((p,x)=>{let u=d+x*c,m=x===a.length-1,M=m?t.stays:t.paper;return`<rect x="${u.toFixed(1)}" y="${n}" width="${c.toFixed(1)}" height="${r}" fill="${M}" fill-opacity="${m?"0.24":"1"}" stroke="${t.faint}" stroke-width="1.2"/><text x="${(u+c/2).toFixed(1)}" y="${(n+r/2+4.5).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.ink}">${S(p)}</text>`}).join(""),y=i.map((p,x)=>{let u=Array.isArray(p)?p:p.cells||[],m=!Array.isArray(p)&&!!p.highlight,M=Array.isArray(p)?null:p.role,k=n+(x+1)*r,b=x===i.length-1?(.35+.65*$).toFixed(2):"1",L=m?P(M,t.proven):t.surf;return`<g opacity="${b}">`+u.map((z,w)=>{let v=d+w*c,C=String(z).toUpperCase()==="F",q=m&&w===u.length-1?P(M,t.proven):C?t.moves:t.ink;return`<rect x="${v.toFixed(1)}" y="${k}" width="${c.toFixed(1)}" height="${r}" fill="${L}" fill-opacity="${m?"0.14":"1"}" stroke="${m?L:t.faint}" stroke-width="${m?"1.8":"1.1"}"/><text x="${(v+c/2).toFixed(1)}" y="${(k+r/2+4.5).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="${m?"700":"600"}" fill="${q}">${S(z)}</text>`}).join("")+"</g>"}).join(""),F=e.note?`<text x="${440/2}" y="250" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.given}">${S(e.note)}</text>`:"";return N(440,264,e.ariaLabel||"Truth table diagram",e.banner,e.badges,`${h}${y}${F}`)}function Wt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.A||[76,214],i=e.B||[330,214],d=e.C||[330,92],n=e.rightAt??"B",o=`<polygon points="${a[0]},${a[1]} ${i[0]},${i[1]} ${d[0]},${d[1]}" fill="${t.given}" fill-opacity="0.08"/>`,r=[{from:a,to:i,label:e.adjLabel,role:e.adjRole||"given",dx:0,dy:20},{from:i,to:d,label:e.oppLabel,role:e.oppRole||"moves",dx:14,dy:4,anchor:"start"},{from:a,to:d,label:e.hypLabel,role:e.hypRole||"stays",dx:-14,dy:-10,anchor:"end"}].map((b,L)=>{let z=P(b.role,t.ink),w=L===2?.4+.6*$:1,v=j(b.from[0],b.to[0],w),C=j(b.from[1],b.to[1],w),q=(b.from[0]+b.to[0])/2+b.dx,R=(b.from[1]+b.to[1])/2+b.dy;return`<line x1="${b.from[0]}" y1="${b.from[1]}" x2="${v.toFixed(1)}" y2="${C.toFixed(1)}" stroke="${z}" stroke-width="3" stroke-linecap="round"/>`+(b.label?`<text x="${q.toFixed(1)}" y="${R.toFixed(1)}" text-anchor="${b.anchor||"middle"}" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${b.role==="stays"?t.staysText:z}" style="${H}">${S(b.label)}</text>`:"")}).join(""),h="";n==="B"&&(h=`<polyline points="${i[0]-16},${i[1]} ${i[0]-16},${i[1]-16} ${i[0]},${i[1]-16}" fill="none" stroke="${t.ink}" stroke-width="1.8"/>`);let y=Math.atan2(a[1]-d[1],d[0]-a[0]),F=34,p=a[0]+F,x=a[1],u=a[0]+F*Math.cos(y),m=a[1]-F*Math.sin(y),M=e.angleLabel?`<path d="M ${p.toFixed(1)} ${x.toFixed(1)} A ${F} ${F} 0 0 0 ${u.toFixed(1)} ${m.toFixed(1)}" fill="none" stroke="${t.moves}" stroke-width="2.2"/><text x="${(a[0]+F+14).toFixed(1)}" y="${(a[1]-10).toFixed(1)}" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.moves}" style="${H}">${S(e.angleLabel)}</text>`:"",k=e.ratioText?`<rect x="26" y="64" width="164" height="30" rx="8" fill="${t.surf}" stroke="${t.proven}" stroke-width="1.6"/><text x="108" y="83" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="${t.proven}">${S(e.ratioText)}</text>`:"";return N(440,264,e.ariaLabel||"Trigonometry triangle diagram",e.banner,e.badges,`${o}${h}${M}${r}${k}`)}function Pt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.counts||[1,6,15,20,15,6,1],i=e.labels||a.map((k,b)=>String(b)),d=Math.max(1,...a),n=Math.min(6,Math.max(0,Number(e.pegRows??4))),o=42,c=398,r=232,h=n>0?86:136,y="";if(n>0)for(let k=0;k<n;k++){let b=74+k*17;for(let L=0;L<=k;L++){let z=220+(L-k/2)*26;y+=`<circle cx="${z.toFixed(1)}" cy="${b.toFixed(1)}" r="3.2" fill="${t.given}" opacity="0.72"/>`}}let F=(c-o)/Math.max(1,a.length),p=Math.max(14,F-8),x=[],u=a.map((k,b)=>{let L=o+(b+.5)*F,z=k/d*h*(.2+.8*$),w=r-z;x.push([L,w]);let v=e.highlightIndex===b,C=v?t.moves:t.given;return`<rect x="${(L-p/2).toFixed(1)}" y="${w.toFixed(1)}" width="${p.toFixed(1)}" height="${z.toFixed(1)}" rx="3" fill="${C}" fill-opacity="${v?"0.28":"0.16"}" stroke="${C}" stroke-width="${v?"2.2":"1.4"}"/><text x="${L.toFixed(1)}" y="${(w-5).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${C}">${S(k)}</text><text x="${L.toFixed(1)}" y="${r+15}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${S(i[b]??b)}</text>`}).join(""),m=e.showCurve!==!1&&x.length>=3?`<polyline points="${x.map(k=>`${k[0].toFixed(1)},${k[1].toFixed(1)}`).join(" ")}" fill="none" stroke="${t.proven}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`:"",M=`<line x1="${o-8}" y1="${r}" x2="${c+8}" y2="${r}" stroke="${t.ink}" stroke-width="1.5"/>`;return N(440,264,e.ariaLabel||"Pegboard and bell distribution diagram",e.banner,e.badges,`${y}${M}${u}${m}`)}function Ct(e={},s={eased:1}){let $=I(s?.eased??1),a=(e.arcs||[]).map(n=>{let o=P(n.role,t.given),c=n.r??60,r=n.dashed!==!1?'stroke-dasharray="5 3"':"";return`<circle cx="${n.cx}" cy="${n.cy}" r="${(c*(n.animate?$:1)).toFixed(1)}" fill="${n.fill?o:"none"}" fill-opacity="0.08" stroke="${o}" stroke-width="1.8" ${r}/>`}).join(""),i=(e.segments||[]).map(n=>{let o=P(n.role,t.ink),c=n.animate?$:1,r=j(n.x1,n.x2,c),h=j(n.y1,n.y2,c);return`<line x1="${n.x1}" y1="${n.y1}" x2="${r.toFixed(1)}" y2="${h.toFixed(1)}" stroke="${o}" stroke-width="${n.width??2.4}" ${n.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round"/>`+(n.label?`<text x="${((n.x1+n.x2)/2+(n.dx??0)).toFixed(1)}" y="${((n.y1+n.y2)/2+(n.dy??-8)).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${o}" style="${H}">${S(n.label)}</text>`:"")}).join(""),d=(e.points||[]).map(n=>{let o=P(n.role,t.ink);return`<circle cx="${n.x}" cy="${n.y}" r="${n.r??4.5}" fill="${o}"/>`+(n.label?`<text x="${(n.x+(n.dx??9)).toFixed(1)}" y="${(n.y+(n.dy??-7)).toFixed(1)}" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${o}" style="${H}">${S(n.label)}</text>`:"")}).join("");return N(440,264,e.ariaLabel||"Compass and locus diagram",e.banner,e.badges,`${a}${i}${d}`)}function jt(e={},s={eased:1}){let $=I(s?.eased??1),a=e.ox??220,i=e.oy??156,d=e.scale??22,n=(u,m)=>[a+u*d,i-m*d],o=[];for(let u=-8;u<=8;u++){let[m]=n(u,0);m>=26&&m<=414&&o.push(`<line x1="${m}" y1="62" x2="${m}" y2="246" stroke="${t.faint}" stroke-width="1"/>`)}for(let u=-4;u<=4;u++){let[,m]=n(0,u);m>=62&&m<=246&&o.push(`<line x1="26" y1="${m}" x2="414" y2="${m}" stroke="${t.faint}" stroke-width="1"/>`)}let c=`<line x1="26" y1="${i}" x2="414" y2="${i}" stroke="${t.ink}" stroke-width="1.5"/><line x1="${a}" y1="62" x2="${a}" y2="246" stroke="${t.ink}" stroke-width="1.5"/>`,r="";if(e.mirrorLine){let[u,m]=e.mirrorLine,[M,k]=n(u[0],u[1]),[b,L]=n(m[0],m[1]);r=`<line x1="${M.toFixed(1)}" y1="${k.toFixed(1)}" x2="${b.toFixed(1)}" y2="${L.toFixed(1)}" stroke="${t.staysText}" stroke-width="2.2" stroke-dasharray="6 3"/>`+(e.mirrorLabel?`<text x="${(b-8).toFixed(1)}" y="${(L-6).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.staysText}" style="${H}">${S(e.mirrorLabel)}</text>`:"")}let h=(u,m,M,k=!1)=>{if(!u?.length)return"";let b=u.map(([v,C])=>n(v,C)),L=P(m,t.given),z=b.reduce((v,C)=>v+C[0],0)/b.length,w=b.reduce((v,C)=>v+C[1],0)/b.length;return`<polygon points="${b.map(v=>`${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(" ")}" fill="${L}" fill-opacity="0.16" stroke="${L}" stroke-width="2.2" ${k?'stroke-dasharray="4 3"':""}/>`+(M?`<text x="${z.toFixed(1)}" y="${(w+4).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${L}" style="${H}">${S(M)}</text>`:"")},y=h(e.object,"given",e.objectLabel||"A"),F=e.object&&e.image&&e.object.length===e.image.length?e.object.map((u,m)=>[j(u[0],e.image[m][0],$),j(u[1],e.image[m][1],$)]):e.image,p=h(F,e.imageRole||"moves",e.imageLabel||"A'"),x="";if(e.centre){let[u,m]=n(e.centre[0],e.centre[1]);x=`<circle cx="${u.toFixed(1)}" cy="${m.toFixed(1)}" r="4.5" fill="${t.proven}"/><text x="${(u+8).toFixed(1)}" y="${(m-6).toFixed(1)}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}" style="${H}">${S(e.centreLabel||"Centre")}</text>`}return N(440,264,e.ariaLabel||"Geometric transformation grid",e.banner,e.badges,`${o.join("")}${c}${r}${y}${p}${x}`)}function Ht(e={},s={eased:1}){let $=I(s?.eased??1);if(e.mode==="stem"){let k=e.rows||[],b=112,L=`<line x1="${b}" y1="68" x2="${b}" y2="236" stroke="${t.ink}" stroke-width="2"/><text x="${b-16}" y="80" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.muted}">STEM</text><text x="${b+16}" y="80" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.muted}">LEAVES</text>`;return k.forEach((z,w)=>{let v=108+w*30,C=Array.isArray(z.leaves)?z.leaves.join("   "):String(z.leaves||""),q=z.highlight?t.moves:t.ink;L+=`<text x="${b-16}" y="${v}" text-anchor="end" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${t.given}">${S(z.stem)}</text><text x="${b+16}" y="${v}" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${q}" opacity="${(.35+.65*$).toFixed(2)}">${S(C)}</text>`}),e.keyLabel&&(L+=`<text x="26" y="248" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${t.proven}">${S(e.keyLabel)}</text>`),N(440,264,e.ariaLabel||"Stem and leaf diagram",e.banner,e.badges,L)}let a=e.min??0,i=e.max??100,d=k=>38+(k-a)/Math.max(1e-6,i-a)*364,n=148,o=54,c=d(e.low??10),r=d(e.q1??30),h=d(e.median??50),y=d(e.q3??70),F=d(e.high??90),p=`<line x1="34" y1="212" x2="406" y2="212" stroke="${t.ink}" stroke-width="1.5"/>`+[e.low,e.q1,e.median,e.q3,e.high].filter(k=>k!==void 0).map(k=>`<line x1="${d(k).toFixed(1)}" y1="207" x2="${d(k).toFixed(1)}" y2="217" stroke="${t.ink}" stroke-width="1.4"/><text x="${d(k).toFixed(1)}" y="232" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="${t.muted}">${S(ne(k))}</text>`).join(""),x=Math.max(6,(y-r)*(.25+.75*$)),u=`<line x1="${c.toFixed(1)}" y1="${n}" x2="${r.toFixed(1)}" y2="${n}" stroke="${t.given}" stroke-width="2.2"/><line x1="${y.toFixed(1)}" y1="${n}" x2="${F.toFixed(1)}" y2="${n}" stroke="${t.given}" stroke-width="2.2"/><line x1="${c.toFixed(1)}" y1="${n-14}" x2="${c.toFixed(1)}" y2="${n+14}" stroke="${t.given}" stroke-width="2.2"/><line x1="${F.toFixed(1)}" y1="${n-14}" x2="${F.toFixed(1)}" y2="${n+14}" stroke="${t.given}" stroke-width="2.2"/>`,m=`<rect x="${r.toFixed(1)}" y="${n-o/2}" width="${x.toFixed(1)}" height="${o}" rx="5" fill="${t.proven}" fill-opacity="0.18" stroke="${t.proven}" stroke-width="2.4"/><line x1="${h.toFixed(1)}" y1="${n-o/2}" x2="${h.toFixed(1)}" y2="${n+o/2}" stroke="${t.moves}" stroke-width="2.8"/>`,M=e.iqrLabel?`<text x="${((r+y)/2).toFixed(1)}" y="${n-o/2-12}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="${t.proven}" style="${H}">${S(e.iqrLabel)}</text>`:"";return N(440,264,e.ariaLabel||"Box plot diagram",e.banner,e.badges,`${p}${u}${m}${M}`)}var Kt=Object.freeze({numberLine:ht,factorTree:ft,venn:yt,barModel:gt,areaBox:vt,balanceScale:kt,staircase:wt,coordGraph:Ft,angleDiagram:Mt,shapeGeometry:St,probTree:Lt,vectorMatrix:zt,truthTable:At,rightTriangleTrig:Wt,pegboardBell:Pt,compassLocus:Ct,transformGrid:jt,boxStemPlot:Ht});function ke(e,s,f,l,$,a=9){let i=f-e,d=l-s;if(Math.hypot(i,d)<2)return"";let o=Math.atan2(d,i),c=f-a*Math.cos(o-.42),r=l-a*Math.sin(o-.42),h=f-a*Math.cos(o+.42),y=l-a*Math.sin(o+.42);return`<polygon points="${f.toFixed(1)},${l.toFixed(1)} ${c.toFixed(1)},${r.toFixed(1)} ${h.toFixed(1)},${y.toFixed(1)}" fill="${$}"/>`}function It(e={},s={eased:1}){let $=I(s?.eased??1),a=e.cx??220,i=e.cy??150,d=e.boxW??68,n=e.boxH??44,o="";if(e.surface!==!1){let r=i+n/2+2;o+=`<line x1="48" y1="${r}" x2="392" y2="${r}" stroke="${t.faint}" stroke-width="2" stroke-dasharray="6 4"/>`,e.surfaceLabel&&(o+=`<text x="388" y="${r+15}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${S(e.surfaceLabel)}</text>`)}e.shape==="circle"?o+=`<circle cx="${a}" cy="${i}" r="${(n/2).toFixed(1)}" fill="${t.paper}" stroke="${t.ink}" stroke-width="2.2"/>`:e.shape==="hull"?o+=`<path d="M ${a-46} ${i-10} L ${a+46} ${i-10} L ${a+32} ${i+20} L ${a-32} ${i+20} Z" fill="${t.paper}" stroke="${t.ink}" stroke-width="2.2"/>`:o+=`<rect x="${(a-d/2).toFixed(1)}" y="${(i-n/2).toFixed(1)}" width="${d}" height="${n}" rx="6" fill="${t.paper}" stroke="${t.ink}" stroke-width="2.2"/>`,e.bodyLabel&&(o+=`<text x="${a}" y="${i+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="${t.ink}">${S(e.bodyLabel)}</text>`);let c=r=>{if(typeof r=="number")return r*Math.PI/180;switch(String(r||"right").toLowerCase()){case"left":return Math.PI;case"up":return-Math.PI/2;case"down":return Math.PI/2;default:return 0}};for(let r of e.forces||[]){let h=c(r.dir),y=j(r.fromLen??(r.len??60)*.2,r.len??60,$);if(y<3)continue;let F=r.offsetX??0,p=r.offsetY??0,x=(Math.abs(Math.cos(h))*d+Math.abs(Math.sin(h))*n)*.52,u=a+F+Math.cos(h)*x,m=i+p+Math.sin(h)*x,M=u+Math.cos(h)*y,k=m+Math.sin(h)*y,b=P(r.role,t.given),L=r.dashed?' stroke-dasharray="5 3"':"";if(o+=`<line x1="${u.toFixed(1)}" y1="${m.toFixed(1)}" x2="${M.toFixed(1)}" y2="${k.toFixed(1)}" stroke="${b}" stroke-width="${r.bold?3.4:2.6}" stroke-linecap="round"${L}/>`,o+=ke(u,m,M,k,b,r.bold?10:8.5),r.label){let z=Math.abs(Math.cos(h))>.5,w=z?G((u+M)/2+(r.dx??0),74,366):G(M+Math.cos(h)*10+(r.dx??0),64,376),v=z?G(m-12+(r.dy??0),70,242):G(k+Math.sin(h)*14+(r.dy??0),70,242),C=z?"middle":Math.cos(h)>.35?"start":Math.cos(h)<-.35?"end":"middle";o+=`<text x="${w.toFixed(1)}" y="${v.toFixed(1)}" text-anchor="${C}" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${b}" style="${H}">${S(r.label)}</text>`}}if(e.resultantLabel){let r=P(e.resultantRole,t.proven);o+=`<rect x="112" y="226" width="216" height="24" rx="12" fill="${t.paper}" stroke="${r}" stroke-width="1.5"/><text x="220" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${r}">${S(e.resultantLabel)}</text>`}return N(440,264,e.ariaLabel||"Free-body force diagram",e.banner,e.badges,o)}function Tt(e={},s={eased:1}){let $=I(s?.eased??1),a="";if(e.mode==="sankey"){let i=Math.max(1,Number(e.inputValue)||100),d=88,n=42,o=178,c=326,r=104;a+=`<rect x="${n}" y="${r}" width="26" height="${d}" rx="4" fill="${t.given}" fill-opacity="0.22" stroke="${t.given}" stroke-width="2"/><text x="${n+13}" y="${r-10}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.given}">${S(e.inputLabel||`${ne(i)} J`)}</text>`;let h=r;(e.branches||[]).forEach((F,p)=>{let x=I((Number(F.value)||0)/i),u=Math.max(10,x*d),m=p===0?r-12:r+d-u+22,M=P(F.role,p===0?t.proven:t.moves),k=j(n+26,c,$);a+=`<path d="M ${n+26} ${h.toFixed(1)} C ${o} ${h.toFixed(1)}, ${o} ${m.toFixed(1)}, ${k.toFixed(1)} ${m.toFixed(1)} L ${k.toFixed(1)} ${(m+u).toFixed(1)} C ${o} ${(m+u).toFixed(1)}, ${o} ${(h+u).toFixed(1)}, ${n+26} ${(h+u).toFixed(1)} Z" fill="${M}" fill-opacity="0.24" stroke="${M}" stroke-width="1.8"/>`,a+=`<text x="${c+8}" y="${(m+u/2+4).toFixed(1)}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${M}" style="${H}">${S(F.label)}</text>`,h+=u})}else{let i=e.stores||[],d=Math.max(1,e.maxVal||Math.max(...i.map(h=>Math.max(h.from??0,h.to??0,1)))),n=216,o=112,c=Math.min(92,376/Math.max(1,i.length)),r=(440-c*i.length)/2;a+=`<line x1="34" y1="${n}" x2="406" y2="${n}" stroke="${t.ink}" stroke-width="1.6"/>`,i.forEach((h,y)=>{let F=j(h.from??h.to??0,h.to??h.from??0,$),p=I(F/d)*o,x=P(h.role,t.given),u=r+y*c+14,m=Math.max(28,c-28);a+=`<rect x="${u.toFixed(1)}" y="${(n-p).toFixed(1)}" width="${m.toFixed(1)}" height="${p.toFixed(1)}" rx="5" fill="${x}" fill-opacity="0.24" stroke="${x}" stroke-width="2.2"/><text x="${(u+m/2).toFixed(1)}" y="${(n-p-8).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${x}" style="${H}">${S(h.valueLabel||`${ne(F)} ${e.unit||"J"}`)}</text><text x="${(u+m/2).toFixed(1)}" y="${n+18}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.ink}">${S(h.label)}</text>`})}return e.totalLabel&&(a+=`<text x="220" y="250" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.proven}">${S(e.totalLabel)}</text>`),N(440,264,e.ariaLabel||"Energy stores and transfers diagram",e.banner,e.badges,a)}function Bt(e={},s={eased:1}){let $=I(s?.eased??1),a=58,i=404,d=216,n=76,o=e.xMin??0,c=e.xMax??10,r=e.yMin??0,h=e.yMax??20,y=x=>a+(x-o)/Math.max(1e-6,c-o)*(i-a),F=x=>d-(x-r)/Math.max(1e-6,h-r)*(d-n),p=`<line x1="${a}" y1="${d}" x2="${i}" y2="${d}" stroke="${t.ink}" stroke-width="1.8"/><line x1="${a}" y1="${d}" x2="${a}" y2="${n}" stroke="${t.ink}" stroke-width="1.8"/><text x="${i}" y="${d+24}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.muted}">${S(e.xLabel||"t (s)")}</text><text x="${a-8}" y="${n-8}" text-anchor="start" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.muted}">${S(e.yLabel||"v (m/s)")}</text>`;for(let x of e.xTicks||[]){let u=y(x);p+=`<line x1="${u.toFixed(1)}" y1="${d-4}" x2="${u.toFixed(1)}" y2="${d+4}" stroke="${t.ink}" stroke-width="1.2"/><text x="${u.toFixed(1)}" y="${d+16}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${S(ne(x))}</text>`}for(let x of e.yTicks||[]){let u=F(x);p+=`<line x1="${a-4}" y1="${u.toFixed(1)}" x2="${a+4}" y2="${u.toFixed(1)}" stroke="${t.ink}" stroke-width="1.2"/><text x="${a-8}" y="${(u+3.5).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${S(ne(x))}</text>`}if(e.shadeArea&&Array.isArray(e.shadeArea.points)&&e.shadeArea.points.length>=2){let x=e.shadeArea.points,u=P(e.shadeArea.role,t.given),m=[`${y(x[0][0]).toFixed(1)},${d}`,...x.map(([M,k])=>`${y(M).toFixed(1)},${F(k).toFixed(1)}`),`${y(x[x.length-1][0]).toFixed(1)},${d}`].join(" ");if(p+=`<polygon points="${m}" fill="${u}" fill-opacity="${(.06+.18*$).toFixed(2)}"/>`,e.shadeArea.label){let M=y((x[0][0]+x[x.length-1][0])*.5),k=d-24;p+=`<text x="${M.toFixed(1)}" y="${k.toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${u}" style="${H}">${S(e.shadeArea.label)}</text>`}}for(let x of e.curves||[]){let u=x.points||[];if(u.length<2)continue;let m=P(x.role,t.given),M=Math.max(2,Math.ceil(j(2,u.length,$))),k=u.slice(0,M).map(([L,z],w)=>`${w===0?"M":"L"} ${y(L).toFixed(1)} ${F(z).toFixed(1)}`).join(" "),b=x.dashed?' stroke-dasharray="5 3"':"";if(p+=`<path d="${k}" fill="none" stroke="${m}" stroke-width="${x.bold?3:2.4}" stroke-linecap="round" stroke-linejoin="round"${b}/>`,x.label){let L=u[u.length-1];p+=`<text x="${G(y(L[0])-6,a+40,i-4).toFixed(1)}" y="${G(F(L[1])-8,n+10,d-12).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${m}" style="${H}">${S(x.label)}</text>`}}if(e.slope){let{xA:x,yA:u,xB:m,yB:M,runLabel:k,riseLabel:b,role:L}=e.slope,z=P(L,t.moves),w=y(x),v=F(u),C=y(m),q=F(M);p+=`<line x1="${w.toFixed(1)}" y1="${v.toFixed(1)}" x2="${C.toFixed(1)}" y2="${v.toFixed(1)}" stroke="${z}" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="${C.toFixed(1)}" y1="${v.toFixed(1)}" x2="${C.toFixed(1)}" y2="${q.toFixed(1)}" stroke="${z}" stroke-width="1.8" stroke-dasharray="4 3"/>`,k&&(p+=`<text x="${((w+C)/2).toFixed(1)}" y="${(v+14).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${z}" style="${H}">${S(k)}</text>`),b&&(p+=`<text x="${(C+6).toFixed(1)}" y="${((v+q)/2+4).toFixed(1)}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${z}" style="${H}">${S(b)}</text>`)}for(let x of e.dots||[]){let u=P(x.role,t.moves),m=y(x.x),M=F(x.y);p+=`<circle cx="${m.toFixed(1)}" cy="${M.toFixed(1)}" r="5" fill="${u}" stroke="${t.surf}" stroke-width="1.8"/>`,x.label&&(p+=`<text x="${G(m+(x.dx??0),72,368).toFixed(1)}" y="${G(M+(x.dy??-12),78,d-10).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${u}" style="${H}">${S(x.label)}</text>`)}return N(440,264,e.ariaLabel||"Motion graph diagram",e.banner,e.badges,p)}function qt(e={},s={eased:1}){let $=I(s?.eased??1),a="",i=e.element||"mirror",d=e.mirrorX??220,n=e.interfaceY??154;if(i==="mirror"){a+=`<line x1="${d}" y1="74" x2="${d}" y2="232" stroke="${t.ink}" stroke-width="3.2"/>`;for(let o=80;o<=226;o+=12)a+=`<line x1="${d}" y1="${o}" x2="${d+8}" y2="${o+6}" stroke="${t.muted}" stroke-width="1.2"/>`;a+=`<line x1="60" y1="154" x2="380" y2="154" stroke="${t.faint}" stroke-width="1.4" stroke-dasharray="5 4"/>`}else i==="interface"?(a+=`<rect x="28" y="${n}" width="384" height="${264-n-20}" rx="4" fill="${t.given}" fill-opacity="0.10"/><line x1="28" y1="${n}" x2="412" y2="${n}" stroke="${t.ink}" stroke-width="2"/><line x1="${d}" y1="74" x2="${d}" y2="240" stroke="${t.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>`,e.topMedium&&(a+=`<text x="38" y="${n-8}" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${S(e.topMedium)}</text>`),e.bottomMedium&&(a+=`<text x="38" y="${n+16}" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.given}">${S(e.bottomMedium)}</text>`)):i==="prism"?a+=`<polygon points="188,214 252,214 220,104" fill="${t.given}" fill-opacity="0.12" stroke="${t.ink}" stroke-width="2.2"/>`:i==="eye"&&(a+=`<circle cx="348" cy="154" r="32" fill="${t.paper}" stroke="${t.ink}" stroke-width="2"/><ellipse cx="320" cy="154" rx="7" ry="18" fill="${t.given}" fill-opacity="0.24" stroke="${t.given}" stroke-width="1.8"/><text x="348" y="200" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.ink}">Eye</text>`);for(let o of e.rays||[]){let c=P(o.role,t.given),r=j(o.x1,o.x2,o.static?1:$),h=j(o.y1,o.y2,o.static?1:$),y=o.dashed?' stroke-dasharray="5 4"':"";if(a+=`<line x1="${o.x1}" y1="${o.y1}" x2="${r.toFixed(1)}" y2="${h.toFixed(1)}" stroke="${c}" stroke-width="${o.width||2.4}" stroke-linecap="round"${y}/>`,!o.noArrow&&$>.25){let F=j(o.x1,r,.65),p=j(o.y1,h,.65);a+=ke(o.x1,o.y1,F,p,c,8)}if(o.label){let F=G(o.lx??(o.x1+o.x2)/2,60,380),p=G(o.ly??(o.y1+o.y2)/2-10,74,248);a+=`<text x="${F.toFixed(1)}" y="${p.toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${c}" style="${H}">${S(o.label)}</text>`}}for(let o of e.markers||[]){let c=P(o.role,t.ink);a+=`<circle cx="${o.x}" cy="${o.y}" r="${o.r||6}" fill="${o.hollow?t.surf:c}" stroke="${c}" stroke-width="2"/>`,o.label&&(a+=`<text x="${o.x}" y="${o.y+(o.dy??18)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${c}" style="${H}">${S(o.label)}</text>`)}return N(440,264,e.ariaLabel||"Optical ray bench diagram",e.banner,e.badges,a)}function Et(e={},s={eased:1}){let $=I(s?.eased??1),a=e.topology==="parallel",i="",d=78,n=362,o=92,c=216,r=154;i+=`<rect x="${d}" y="${o}" width="${n-d}" height="${c-o}" rx="8" fill="none" stroke="${t.ink}" stroke-width="2.2"/>`,a&&(i+=`<line x1="${d+74}" y1="${r}" x2="${n-58}" y2="${r}" stroke="${t.ink}" stroke-width="2.2"/><line x1="${d+74}" y1="${o}" x2="${d+74}" y2="${c}" stroke="${t.ink}" stroke-width="2.2"/><line x1="${n-58}" y1="${o}" x2="${n-58}" y2="${c}" stroke="${t.ink}" stroke-width="2.2"/>`),i+=`<rect x="${d-12}" y="${r-16}" width="24" height="32" fill="${t.surf}"/><line x1="${d-12}" y1="${r-6}" x2="${d+12}" y2="${r-6}" stroke="${t.given}" stroke-width="3.2"/><line x1="${d-7}" y1="${r+6}" x2="${d+7}" y2="${r+6}" stroke="${t.ink}" stroke-width="2"/><text x="${d-18}" y="${r+4}" text-anchor="end" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.given}">${S(e.batteryLabel||"12 V")}</text>`;let h=e.components||[{x:220,y:o,label:"R = 4 \u03A9",role:"moves"}];for(let x of h){let u=P(x.role,t.moves);i+=`<rect x="${x.x-28}" y="${x.y-11}" width="56" height="22" rx="4" fill="${t.surf}" stroke="${u}" stroke-width="2.2"/><text x="${x.x}" y="${x.y+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${u}">${S(x.label)}</text>`}for(let x of e.meters||[]){let u=P(x.role,t.proven);i+=`<circle cx="${x.x}" cy="${x.y}" r="14" fill="${t.surf}" stroke="${u}" stroke-width="2"/><text x="${x.x}" y="${x.y+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${u}">${S(x.label)}</text>`}let y=e.currentDots??8,F=2*(n-d+(c-o)),p=P(e.currentRole,t.stays);for(let x=0;x<y;x++){let u=(x/y+$*.45)%1*F,m=d,M=o,k=n-d,b=c-o;u<k?(m=d+u,M=o):u<k+b?(m=n,M=o+(u-k)):u<2*k+b?(m=n-(u-k-b),M=c):(m=d,M=c-(u-2*k-b)),i+=`<circle cx="${m.toFixed(1)}" cy="${M.toFixed(1)}" r="4" fill="${p}" stroke="${t.ink}" stroke-width="1"/>`}return e.footerLabel&&(i+=`<text x="220" y="248" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.proven}">${S(e.footerLabel)}</text>`),N(440,264,e.ariaLabel||"Electric circuit diagram",e.banner,e.badges,i)}function Rt(e={},s={eased:1}){let $=I(s?.eased??1),a="";if(e.mode==="doppler"){let i=j(195,250,$),d=158;[24,50,76,102].forEach((o,c)=>{let r=i-(c+1)*18;a+=`<circle cx="${r.toFixed(1)}" cy="${d}" r="${o}" fill="none" stroke="${t.given}" stroke-width="1.8" opacity="${(.95-c*.16).toFixed(2)}"/>`}),a+=`<circle cx="${i.toFixed(1)}" cy="${d}" r="8" fill="${t.moves}" stroke="${t.ink}" stroke-width="1.6"/><text x="${(i+64).toFixed(1)}" y="${d-54}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}" style="${H}">${S(e.frontLabel||"Shorter \u03BB \xB7 Higher pitch")}</text><text x="${(i-110).toFixed(1)}" y="${d-54}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.given}" style="${H}">${S(e.backLabel||"Longer \u03BB \xB7 Lower pitch")}</text>`}else{let o=e.amplitude??42,c=e.cycles??2.5,r=e.traveling?-$*Math.PI*1.2:0;a+=`<line x1="36" y1="158" x2="404" y2="158" stroke="${t.faint}" stroke-width="1.5" stroke-dasharray="5 4"/>`;let h=[];for(let x=0;x<=80;x++){let u=x/80,m=36+u*368,M=158-Math.sin(u*c*Math.PI*2+r)*o;h.push(`${x===0?"M":"L"} ${m.toFixed(1)} ${M.toFixed(1)}`)}a+=`<path d="${h.join(" ")}" fill="none" stroke="${t.given}" stroke-width="2.8" stroke-linecap="round"/>`;let y=368/c,F=36+y*.25,p=F+y;if(e.lambdaLabel&&(a+=`<line x1="${F.toFixed(1)}" y1="${158-o-14}" x2="${p.toFixed(1)}" y2="${158-o-14}" stroke="${t.moves}" stroke-width="2"/><line x1="${F.toFixed(1)}" y1="${158-o-20}" x2="${F.toFixed(1)}" y2="${158-o-8}" stroke="${t.moves}" stroke-width="2"/><line x1="${p.toFixed(1)}" y1="${158-o-20}" x2="${p.toFixed(1)}" y2="${158-o-8}" stroke="${t.moves}" stroke-width="2"/><text x="${((F+p)/2).toFixed(1)}" y="${158-o-20}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.moves}" style="${H}">${S(e.lambdaLabel)}</text>`),e.corkX!=null){let x=36+I(e.corkX)*368,u=158-Math.sin(e.corkX*c*Math.PI*2+r)*o;a+=`<line x1="${x.toFixed(1)}" y1="${158-o-6}" x2="${x.toFixed(1)}" y2="${158+o+6}" stroke="${t.stays}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${x.toFixed(1)}" cy="${u.toFixed(1)}" r="7" fill="${t.stays}" stroke="${t.ink}" stroke-width="1.8"/><text x="${x.toFixed(1)}" y="${158+o+22}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.ink}" style="${H}">${S(e.corkLabel||"Water bobs up & down only")}</text>`}}return N(440,264,e.ariaLabel||"Wave diagram",e.banner,e.badges,a)}function Nt(e={},s={eased:1}){let $=I(s?.eased??1),a="";if(e.mode==="orbit"){a+=`<circle cx="220" cy="160" r="64" fill="none" stroke="${t.faint}" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="220" cy="160" r="22" fill="${t.given}" fill-opacity="0.22" stroke="${t.given}" stroke-width="2.2"/><text x="220" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.ink}">${S(e.centerLabel||"Earth")}</text>`;let o=j(-Math.PI*.5,-Math.PI*.05,$),c=220+Math.cos(o)*64,r=160+Math.sin(o)*64;a+=`<circle cx="${c.toFixed(1)}" cy="${r.toFixed(1)}" r="7" fill="${t.moves}" stroke="${t.ink}" stroke-width="1.6"/>`;let h=c+(220-c)*.45,y=r+(160-r)*.45;a+=`<line x1="${c.toFixed(1)}" y1="${r.toFixed(1)}" x2="${h.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${t.moves}" stroke-width="2.6"/>`+ke(c,r,h,y,t.moves,8);let F=c-Math.sin(o)*44,p=r+Math.cos(o)*44;a+=`<line x1="${c.toFixed(1)}" y1="${r.toFixed(1)}" x2="${F.toFixed(1)}" y2="${p.toFixed(1)}" stroke="${t.given}" stroke-width="2.4"/>`+ke(c,r,F,p,t.given,8),e.inwardLabel&&(a+=`<text x="${426 .toFixed(1)}" y="${168 .toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}" style="${H}">${S(e.inwardLabel)}</text>`),e.tangentLabel&&(a+=`<text x="${G(F+8,74,366).toFixed(1)}" y="${G(p-8,76,244).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.given}" style="${H}">${S(e.tangentLabel)}</text>`)}else if(e.mode==="induction"){let i=j(e.magnetStartX??72,e.magnetEndX??162,$),d=158;a+=`<rect x="${i.toFixed(1)}" y="${d-18}" width="44" height="36" rx="4" fill="${t.moves}" fill-opacity="0.22" stroke="${t.moves}" stroke-width="2"/><rect x="${(i+44).toFixed(1)}" y="${d-18}" width="44" height="36" rx="4" fill="${t.given}" fill-opacity="0.22" stroke="${t.given}" stroke-width="2"/><text x="${(i+22).toFixed(1)}" y="${d+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.moves}">S</text><text x="${(i+66).toFixed(1)}" y="${d+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.given}">N</text>`;for(let c=0;c<5;c++){let r=278+c*16;a+=`<ellipse cx="${r}" cy="${d}" rx="9" ry="34" fill="none" stroke="${t.ink}" stroke-width="2.2"/>`}let n=Math.abs((e.magnetEndX??162)-(e.magnetStartX??72))>4,o=n?t.proven:t.muted;a+=`<rect x="272" y="214" width="116" height="26" rx="13" fill="${t.paper}" stroke="${o}" stroke-width="1.8"/><text x="330" y="231" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${o}">${S(e.meterLabel||(n?"Current flows!":"0 A (still)"))}</text>`}else{for(let h=112;h<=204;h+=23){let y=j(70,220,$);a+=`<line x1="46" y1="${h}" x2="${y.toFixed(1)}" y2="${h}" stroke="${t.stays}" stroke-width="2.2"/>`+ke(46,h,y,h,t.stays,7)}e.showTideBulges&&(a+=`<ellipse cx="278" cy="158" rx="62" ry="41" fill="${t.given}" fill-opacity="0.20" stroke="${t.given}" stroke-width="1.8"/>`),a+=`<circle cx="278" cy="158" r="44" fill="${t.paper}" stroke="${t.ink}" stroke-width="2.2"/>`;let o=(e.tiltDeg??23.5)*Math.PI/180,c=Math.sin(o)*62,r=Math.cos(o)*62;a+=`<line x1="${(278-c).toFixed(1)}" y1="${(158+r).toFixed(1)}" x2="${(278+c).toFixed(1)}" y2="${(158-r).toFixed(1)}" stroke="${t.moves}" stroke-width="2.2" stroke-dasharray="5 3"/><text x="48" y="96" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.staysText}">${S(e.rayLabel||"Parallel sunlight")}</text><text x="278" y="234" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.ink}">${S(e.earthLabel||"23.5\xB0 axial tilt")}</text>`}return N(440,264,e.ariaLabel||"Field and orbital geometry diagram",e.banner,e.badges,a)}function Gt(e={},s={eased:1}){let $=I(s?.eased??1),a="";if(e.mode==="photoelectric")a+=`<line x1="48" y1="144" x2="392" y2="144" stroke="${t.stays}" stroke-width="2.2" stroke-dasharray="6 4"/><text x="390" y="137" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.staysText}">${S(e.thresholdLabel||"Threshold hf\u2080 (work function)")}</text>`,(e.photons||[{label:"Bright Red",energy:.68,role:"moves",result:"0 e\u207B"},{label:"Dim Violet",energy:1.32,role:"proven",result:"e\u207B ejected!"}]).forEach((n,o)=>{let c=136+o*168,r=I((n.energy||.5)/1.6)*116*(.25+.75*$),h=220,y=P(n.role,t.given);a+=`<rect x="${c-34}" y="${(h-r).toFixed(1)}" width="68" height="${r.toFixed(1)}" rx="6" fill="${y}" fill-opacity="0.22" stroke="${y}" stroke-width="2.2"/><text x="${c}" y="${(h-r-8).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${y}" style="${H}">${S(n.result)}</text><text x="${c}" y="${h+18}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.ink}">${S(n.label)}</text>`});else{let i=e.bars||[{label:"0 t\xBD",value:100,role:"given"},{label:"1 t\xBD",value:50,role:"moves"},{label:"2 t\xBD",value:25,role:"moves"},{label:"3 t\xBD",value:12.5,role:"proven"}],d=Math.max(1,i[0]?.value||100),n=218,o=122,c=364/Math.max(1,i.length);a+=`<line x1="38" y1="${n}" x2="402" y2="${n}" stroke="${t.ink}" stroke-width="1.6"/>`,i.forEach((r,h)=>{let y=I($*i.length-h*.65),F=r.value/d*o*(.2+.8*y),p=46+h*c,x=Math.max(28,c-18),u=P(r.role,t.given);a+=`<rect x="${p.toFixed(1)}" y="${(n-F).toFixed(1)}" width="${x.toFixed(1)}" height="${F.toFixed(1)}" rx="5" fill="${u}" fill-opacity="0.24" stroke="${u}" stroke-width="2"/><text x="${(p+x/2).toFixed(1)}" y="${(n-F-7).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${u}" style="${H}">${S(r.valueLabel||ne(r.value))}</text><text x="${(p+x/2).toFixed(1)}" y="${n+18}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.ink}">${S(r.label)}</text>`})}return N(440,264,e.ariaLabel||"Quantum and nuclear diagram",e.banner,e.badges,a)}var ea=Object.freeze({freeBody:It,energySankey:Tt,motionGraph:Bt,rayBench:qt,circuitLoop:Et,waveDiagram:Rt,fieldLines:Nt,nuclearSpectrum:Gt});var V=(e,s=2)=>{let f=10**s,l=Math.round(Number(e)*f)/f;return Object.is(l,-0)?0:l},aa=(e,s=2)=>{let f=V(e,s);return f<0?`\u2212${Math.abs(f)}`:String(f)};function oa(e,s){let f=360/s,l=V(e*f,0);return{arcKm:e,angleDeg:s,fractionOfCircle:V(f,2),circumferenceKm:l}}function ia(e,s,f){let l=V(s-e,2),$=V(l/f,2),a=V(.5*(e+s)*f,2);return{u0:e,v1:s,dt:f,dv:l,a:$,dist:a}}function na(e,s,f){let l=V(e-s,2),$=V(l/f,2);return{driveN:e,dragN:s,massKg:f,netN:l,accel:$}}function ra(e,s,f){let l=V(e*s,2),$=V(l/f,2);return{mExhaust:e,vExhaust:s,mRocket:f,p:l,vRocket:$}}function sa(e,s){let f=s*s,l=V(e/f,2);return{g0:e,factor:s,divisor:f,gNew:l}}function la(e,s,f){let l=V(e*s*f,0),$=V(l/1e3,1);return{rho:e,g:s,depthM:f,pascals:l,kPa:$}}function da(e,s){let f=V(s*s,2),l=V(.5*e*f,2),$=V(.5*e*(2*s)**2,2);return{massKg:e,speedMs:s,vSq:f,keJ:l,doubleSpeedKeJ:$,ratio:V($/l,2)}}function ca(e,s){let f=V(e*s,2);return{freqHz:e,lambdaM:s,speedMs:f}}function pa(e,s){let f=V(e/s,2),l=V(e*f,2);return{voltageV:e,resistanceOhm:s,currentA:f,powerW:l}}function xa(e,s){let f=V(e/2**s,2),l=[];for(let $=0;$<=s;$++)l.push({k:$,value:V(e/2**$,2)});return{initialCount:e,halfLives:s,remaining:f,series:l}}export{Ot as a,Vt as b,Xt as c,ht as d,gt as e,vt as f,kt as g,Mt as h,It as i,Tt as j,Bt as k,qt as l,Et as m,Rt as n,Nt as o,Gt as p,aa as q,oa as r,ia as s,na as t,ra as u,sa as v,la as w,da as x,ca as y,pa as z,xa as A};
