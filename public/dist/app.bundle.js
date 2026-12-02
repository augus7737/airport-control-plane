var st=null;function bl(){return st&&st.isConnected||(st=document.createElement("div"),st.className="fb-toast-zone",st.id="fb-toast-zone",st.setAttribute("aria-live","polite"),document.body.appendChild(st)),st}function me(t,e={}){let s=["ok","info","warn","danger"].includes(e.tone)?e.tone:"info",a=Number.isFinite(e.duration)?Math.max(0,e.duration):3e3,n=bl(),r=document.createElement("div");r.className=`fb-toast fb-tone-${s}`,r.setAttribute("role","status");let o=document.createElement("span");o.className="fb-toast-dot",o.setAttribute("aria-hidden","true");let _=document.createElement("span");_.className="fb-toast-text",_.textContent=String(t??"");let S=document.createElement("button");S.type="button",S.className="fb-toast-close",S.setAttribute("aria-label","\u5173\u95ED\u901A\u77E5"),S.textContent="\xD7",r.append(o,_,S),n.appendChild(r);let P=!1,T=()=>{P||!r.isConnected||(P=!0,r.classList.add("fb-out"),setTimeout(()=>r.remove(),250))};return S.addEventListener("click",T),a>0&&setTimeout(T,a),{dismiss:T,el:r}}function Da(t,e){if(e.key!=="Tab")return;let s=Array.from(t.querySelectorAll("button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));if(!s.length)return;let a=s[0],n=s[s.length-1];e.shiftKey&&document.activeElement===a?(e.preventDefault(),n.focus()):!e.shiftKey&&document.activeElement===n&&(e.preventDefault(),a.focus())}function Ce(t={}){return new Promise(e=>{let s=document.activeElement,a=document.createElement("div");a.className="fb-confirm-backdrop";let n=document.createElement("div");n.className=`fb-confirm${t.danger?" fb-danger":""}`,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1;let r=`fb-confirm-title-${Date.now().toString(36)}`;n.setAttribute("aria-labelledby",r);let o=document.createElement("h3");o.id=r,o.className="fb-confirm-title",o.textContent=String(t.title??"\u786E\u8BA4\u64CD\u4F5C");let _=document.createElement("div");if(_.className="fb-confirm-body",t.message){let E=document.createElement("p");E.textContent=String(t.message),_.appendChild(E)}let S=document.createElement("div");S.className="fb-confirm-actions";let P=document.createElement("button");P.type="button",P.className="fb-confirm-btn",P.textContent=String(t.cancelLabel??"\u53D6\u6D88");let T=document.createElement("button");T.type="button",T.className="fb-confirm-btn fb-confirm-primary",T.textContent=String(t.confirmLabel??"\u786E\u8BA4"),S.append(P,T),n.append(o,_,S),a.appendChild(n),document.body.appendChild(a),document.body.classList.add("fb-lock-scroll");let I=!1,g=E=>{I||(I=!0,document.removeEventListener("keydown",w,!0),a.classList.add("fb-closing"),setTimeout(()=>{a.remove(),document.body.classList.remove("fb-lock-scroll"),s&&s.isConnected&&typeof s.focus=="function"&&s.focus()},200),e(E))},w=E=>{if(E.key==="Escape"){E.preventDefault(),g(!1);return}Da(n,E)};P.addEventListener("click",()=>g(!1)),T.addEventListener("click",()=>g(!0)),a.addEventListener("mousedown",E=>{E.target===a&&g(!1)}),document.addEventListener("keydown",w,!0),requestAnimationFrame(()=>{a.classList.add("fb-open"),T.focus()})})}function Ha(t={}){return new Promise(e=>{let s=document.activeElement,a=document.createElement("div");a.className="fb-confirm-backdrop";let n=document.createElement("div");n.className="fb-confirm",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1;let r=`fb-prompt-title-${Date.now().toString(36)}`;n.setAttribute("aria-labelledby",r);let o=document.createElement("h3");o.id=r,o.className="fb-confirm-title",o.textContent=String(t.title??"\u8F93\u5165");let _=document.createElement("div");if(_.className="fb-confirm-body",t.message){let f=document.createElement("p");f.textContent=String(t.message),_.appendChild(f)}let S=document.createElement("input");S.type=String(t.inputType||"text"),S.className="fb-prompt-input",S.placeholder=String(t.placeholder||""),S.value=String(t.defaultValue??""),S.setAttribute("aria-label",String(t.title??"\u8F93\u5165"));let P=document.createElement("div");P.className="fb-confirm-actions";let T=document.createElement("button");T.type="button",T.className="fb-confirm-btn",T.textContent=String(t.cancelLabel??"\u53D6\u6D88");let I=document.createElement("button");I.type="button",I.className="fb-confirm-btn fb-confirm-primary",I.textContent=String(t.confirmLabel??"\u4FDD\u5B58"),P.append(T,I),n.append(o,_,S,P),a.appendChild(n),document.body.appendChild(a),document.body.classList.add("fb-lock-scroll");let g=!1,w=f=>{g||(g=!0,document.removeEventListener("keydown",C,!0),a.classList.add("fb-closing"),setTimeout(()=>{a.remove(),document.body.classList.remove("fb-lock-scroll"),s&&s.isConnected&&typeof s.focus=="function"&&s.focus()},200),e(f))},E=()=>w(S.value),C=f=>{if(f.key==="Escape"){f.preventDefault(),w(null);return}if(f.key==="Enter"&&(f.target===S||f.target===I)){f.preventDefault(),E();return}Da(n,f)};T.addEventListener("click",()=>w(null)),I.addEventListener("click",E),a.addEventListener("mousedown",f=>{f.target===a&&w(null)}),document.addEventListener("keydown",C,!0),requestAnimationFrame(()=>{a.classList.add("fb-open"),S.focus(),S.select()})})}function je(t){let e=String(t||"new").toLowerCase();return e==="active"||e==="success"||e==="stable"?"\u53EF\u7528":e==="partial"?"\u90E8\u5206\u6210\u529F":e==="queued"?"\u6392\u961F\u4E2D":e==="running"?"\u6267\u884C\u4E2D":e==="disabled"?"\u5DF2\u505C\u7528":e==="exhausted"?"\u5DF2\u7528\u5C3D":e==="degraded"?"\u964D\u7EA7":e==="failed"?"\u5F02\u5E38":e==="expired"?"\u5DF2\u8FC7\u671F":e==="draft"?"\u8349\u7A3F":"\u5F85\u521D\u59CB\u5316"}function Ve(t){let e=String(t||"new").toLowerCase();return e==="active"||e==="success"||e==="stable"?"badge badge-active":e==="partial"||e==="queued"||e==="running"?"badge badge-running":e==="degraded"||e==="failed"||e==="attention"||e==="expired"||e==="disabled"||e==="exhausted"?"badge badge-degraded":"badge badge-new"}function Ss(t){let e=String(t||"idle").toLowerCase();return e==="open"?"\u5DF2\u8FDE\u63A5":e==="starting"||e==="connecting"?"\u5EFA\u7ACB\u4E2D":e==="closed"?"\u5DF2\u5173\u95ED":e==="failed"?"\u8FDE\u63A5\u5931\u8D25":"\u672A\u8FDE\u63A5"}function ws(t){let e=String(t||"idle").toLowerCase();return e==="open"?"badge badge-active":e==="starting"||e==="connecting"?"badge badge-running":e==="failed"?"badge badge-degraded":"badge badge-new"}function Fe(t){let e=new Date(t);if(Number.isNaN(e.getTime()))return"-";let s=e.getTime()-Date.now(),a=s>0,n=Math.max(1,Math.round(Math.abs(s)/6e4));if(n<60)return`${n} \u5206\u949F${a?"\u540E":"\u524D"}`;let r=Math.round(n/60);return r<24?`${r} \u5C0F\u65F6${a?"\u540E":"\u524D"}`:`${Math.round(r/24)} \u5929${a?"\u540E":"\u524D"}`}function vt(t){if(!t)return"-";let e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleDateString("zh-CN")}function Fa(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return t;let e=new Date(t);return Number.isNaN(e.getTime())?"":e.toISOString().slice(0,10)}function dn(t){return t?"\u81EA\u52A8\u7EED\u8D39":"\u624B\u52A8\u7EED\u8D39"}function un(t,e){return t==null&&e==null?"-":t==null?`${e} GB`:e==null?`${t} GB`:`${t} / ${e} GB`}function gt(t){if(!t)return"disabled";let e=String(t.status||"active").toLowerCase();if(e==="disabled"||e==="exhausted")return e;if(t.expires_at){let s=new Date(t.expires_at).getTime();if(!Number.isNaN(s)&&Date.now()>s)return"expired"}return Number.isFinite(t.max_uses)&&t.max_uses!==null&&Number(t.uses||0)>=Number(t.max_uses)?"exhausted":e||"active"}function qa(t){return[...t].sort((e,s)=>{let a=gt(e),n=gt(s);if(a!==n){if(a==="active")return-1;if(n==="active")return 1}return String(s.created_at||"").localeCompare(String(e.created_at||""))})}function yt(t){return String(t||"").trim().replace(/\/+$/,"")}function za(t){return`'${String(t||"").replace(/'/g,`'"'"'`)}'`}function Ga(t){let e=Number(t?.uses||0);return Number.isFinite(t?.max_uses)&&t.max_uses!==null?`${e} / ${t.max_uses}`:`${e}`}function pn(t){let e=String(t||"");return e.length<=10?e||"-":`${e.slice(0,5)}\u2022\u2022\u2022\u2022${e.slice(-4)}`}function Te(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Va(t){return t==="script"?"\u811A\u672C":"\u547D\u4EE4"}function Tt(t){if(!t)return"-";let e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleString("zh-CN",{hour12:!1})}function mn(t){if(Array.isArray(t))return t.map(e=>String(e??"")).join(`
`);if(typeof t=="string")return t;if(t==null)return"";if(typeof t=="object")try{return JSON.stringify(t,null,2)}catch{return String(t)}return String(t)}function Ua(t){if(!t)return null;let s=new Date(t).getTime();return Number.isNaN(s)?null:s}function fn(t,e=null,s=null){if(!t||typeof t!="object")return null;let a=[t.duration_ms,t.durationMs];for(let _ of a){let S=Number(_);if(Number.isFinite(S)&&S>=0)return S}let n=Number(t.duration_seconds);if(Number.isFinite(n)&&n>=0)return Math.round(n*1e3);let r=Ua(t.started_at||t.created_at||e),o=Ua(t.finished_at||s);return r!=null&&o!=null&&o>r?o-r:null}function gn(t){let e=Number(t);if(!Number.isFinite(e)||e<0)return"\u672A\u56DE\u4F20";if(e<1e3)return`${Math.max(1,Math.round(e))} ms`;if(e<6e4){let n=e/1e3;return`${n>=10?n.toFixed(0):n.toFixed(1)} \u79D2`}let s=Math.floor(e/6e4),a=Math.round(e%6e4/1e3);return a===0?`${s} \u5206\u949F`:`${s} \u5206 ${a} \u79D2`}function _l(t){let e=mn(t);if(!e)return null;let s=e.match(/(?:exit(?:[_\s-]?code)?|退出码)\s*[=:：]?\s*(-?\d+)/i);if(!s)return null;let a=Number(s[1]);return Number.isFinite(a)?a:null}function $l(t){if(!t||typeof t!="object")return null;let e=[t.exit_code,t.exitCode];for(let s of e)if(!(s==null||s==="")){if(typeof s=="number"&&Number.isFinite(s))return s;if(typeof s=="string"){let a=s.trim();if(!a)continue;let n=Number(a);return Number.isFinite(n)?n:a}return String(s)}return _l(t.output)}function vn(t){let e=$l(t);return e!=null&&e!==""?String(e):String(t?.status||"").toLowerCase()==="running"?"\u6267\u884C\u4E2D":"\u672A\u56DE\u4F20"}function $s(t,e=null){let s=o=>{if(!o)return null;if(typeof o=="string"){let _=o.trim();return _?_==="ssh-relay"?"SSH \u7ECF\u8DF3\u677F":_==="ssh-proxy"?"SSH \u7ECF\u4EE3\u7406":_==="ssh-relay-tcp-forward"?"SSH \u7ECF\u8DF3\u677F / TCP \u8F6C\u53D1":_==="ssh-relay-exec-nc"?"SSH \u7ECF\u8DF3\u677F / NC \u6865\u63A5":_==="ssh-direct"?"SSH \u76F4\u8FDE":_:null}if(typeof o=="object"){if(o.label)return String(o.label);if(o.kind)return s(o.kind)}return null},a=s(t?.transport_label)||s(t?.transport)||s(t?.transport_kind);if(a)return a;let n=s(e?.transport_label)||s(e?.transport)||s(e?.transport_kind);if(n)return n;let r=t?.management_access_mode||t?.requested_management_access_mode||t?.access_mode;return r==="relay"?t?.transport_label?String(t.transport_label):t?.transport_kind==="ssh-proxy"?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":r==="direct"?"SSH \u76F4\u8FDE":"\u672A\u56DE\u4F20"}function Ka(t){if(!t)return"\u672A\u56DE\u4F20";let e=new Set;if(Array.isArray(t.targets))for(let a of t.targets){let n=$s(a,t);n&&n!=="\u672A\u56DE\u4F20"&&e.add(n)}if(e.size===0)return $s(null,t);let s=[...e];return s.length<=2?s.join(" / "):`${s.slice(0,2).join(" / ")} \u7B49 ${s.length} \u79CD`}function Wa(t){if(!t||!Array.isArray(t.targets)||t.targets.length===0)return"\u672A\u56DE\u4F20";let e=t.targets.map(a=>vn(a)).filter(a=>a&&a!=="\u672A\u56DE\u4F20");if(e.length===0)return"\u672A\u56DE\u4F20";let s=[...new Set(e)];return s.length<=3?s.join(" / "):`${s.slice(0,3).join(" / ")}...`}function Ct(t){if(!t)return null;let e=new Date(t).getTime()-Date.now();return Number.isNaN(e)?null:Math.ceil(e/(1e3*60*60*24))}function yn(t){if(t===""||t==null)return null;let e=Number(t);return Number.isFinite(e)?e:null}var ja={success:"\u5165\u53E3\u53EF\u8FBE\u5DF2\u9A8C\u8BC1",partial:"\u5165\u53E3\u53EF\u8FBE\u90E8\u5206\u901A\u8FC7",failed:"\u5165\u53E3\u53EF\u8FBE\u672A\u901A\u8FC7",skipped:"\u5165\u53E3\u53EF\u8FBE\u672A\u590D\u68C0"};function xs(t){let e=t?.summary&&typeof t.summary=="object"?t.summary:{},s=String(e.reachability_status??t?.verification?.reachability_status??"").toLowerCase();if(!Object.prototype.hasOwnProperty.call(ja,s))return null;let a=Array.isArray(e.reachability_failures)?e.reachability_failures:[],n=[...new Set(a.map(P=>P?.node_id).filter(Boolean))],r=[...new Set(a.map(P=>P?.reason_code).filter(Boolean))],o=r.length?`\uFF08${r.slice(0,3).join(" / ")}${r.length>3?` \u7B49 ${r.length} \u7C7B`:""}\uFF09`:"",_=n.length?`${n.length} \u53F0\u8282\u70B9`:"\u90E8\u5206\u8282\u70B9",S="";return s==="failed"?S=`\u914D\u7F6E\u5DF2\u751F\u6548\uFF0C\u4F46 ${_}\u7684\u4E1A\u52A1\u5165\u53E3\u6CA1\u8FDE\u901A${o}\u3002\u5982\u679C\u662F NAT / LXC \u5C0F\u9E21\uFF0C\u8BF7\u5148\u5230\u670D\u52A1\u5546\u9762\u677F\u786E\u8BA4\u516C\u7F51\u7AEF\u53E3\u5DF2\u6620\u5C04\u5230\u8282\u70B9\u5185\u90E8\u76D1\u542C\u7AEF\u53E3\uFF1B\u4E5F\u53EF\u80FD\u662F\u7AEF\u53E3\u672A\u653E\u884C\u3001\u8282\u70B9\u9632\u706B\u5899\u6216\u63A7\u5236\u9762\u51FA\u53E3\u88AB\u98CE\u63A7\uFF0C\u4E0D\u4E00\u5B9A\u662F\u914D\u7F6E\u95EE\u9898\u3002`:s==="partial"?S=`${_}\u7684\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE\u590D\u68C0\u672A\u786E\u8BA4${o}\uFF0C\u5176\u4F59\u8282\u70B9\u5DF2\u901A\u8FC7\u3002`:s==="skipped"&&(S="\u672C\u6B21\u590D\u68C0\u6CA1\u6709\u8986\u76D6\u4E1A\u52A1\u7AEF\u53E3\uFF0C\u300C\u53EF\u7528\u300D\u53EA\u8868\u793A\u914D\u7F6E\u5DF2\u5728\u8282\u70B9\u751F\u6548\u3002"),{detail:S,label:ja[s],nodeIds:n,reasonCodes:r,status:s,warn:s==="failed"||s==="partial"}}function Ja(t,e=null){let s=Number(t);return Number.isInteger(s)&&s>0&&s<=65535?s:e}function Ye(t){return t?.networking?.access_mode||"direct"}function Sl(t){return t?.management?.access_mode||"direct"}function wl(t){return!!t?.management?.proxy_host}function Gt(t){return t==="relay"?"\u7ECF\u4E2D\u8F6C":"\u76F4\u8FDE"}function hn(t,e=null){let s=e??(t&&typeof t=="object"?t:null);return(s?Sl(s):t)==="relay"?wl(s)?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE"}function De(t){return t?.facts?.hostname||t?.id||"\u672A\u547D\u540D\u8282\u70B9"}function Ya(t){let e=Number(t);if(!Number.isFinite(e)||e<=0)return null;if(e>=1024){let s=e/1024;return`${Number.isInteger(s)?String(s):s.toFixed(1).replace(/\.0$/,"")}G`}return`${e}M`}function Qa(t){let e=Number(t);return!Number.isFinite(e)||e<=0?null:`${Number.isInteger(e)?String(e):e.toFixed(1).replace(/\.0$/,"")}G`}function Vt(t){let e=Number(t?.facts?.cpu_cores),s=Number.isFinite(e)&&e>0?`${e}C`:null,a=Ya(t?.facts?.memory_mb),n=Qa(t?.facts?.disk_gb),r=[s,a,n].filter(Boolean);return r.length>0?r.join(" / "):"-"}function Xa(t){let e=Number(t?.facts?.cpu_cores),s=Ya(t?.facts?.memory_mb),a=Qa(t?.facts?.disk_gb);return[{label:"CPU",short:Number.isFinite(e)&&e>0?`${e}C`:"-",value:Number.isFinite(e)&&e>0?`${e} \u6838`:"-"},{label:"\u5185\u5B58",short:s||"-",value:s?s.replace("G"," GB").replace("M"," MB"):"-"},{label:"\u78C1\u76D8",short:a||"-",value:a?`${a.replace("G"," GB")} \u7CFB\u7EDF\u76D8`:"-"}]}function Za(t){let e=[[t?.facts?.os_name,t?.facts?.os_version].filter(Boolean).join(" "),t?.facts?.arch||null].filter(Boolean);return e.length>0?e.join(" \xB7 "):"\u7CFB\u7EDF\u4FE1\u606F\u5F85\u8865\u5145"}function Kt(t){let e=Ja(t?.management?.ssh_port??t?.facts?.ssh_port,22);return String(e)}function er(t){let e=String(t||"").trim().toLowerCase();return e?e==="cip.cc"?"cip.cc \u63A2\u6D4B":e==="ipify"?"ipify \u63A2\u6D4B":e==="request-peer"?"\u63A7\u5236\u9762\u8BF7\u6C42\u6E90":e==="manual_override"?"\u624B\u5DE5\u8986\u76D6":e==="manual"?"\u624B\u5DE5\u6307\u5B9A":t:"-"}function tr(t){let e=String(t||"").trim();return e?!e.includes(":")||e.length<=18?e:`${e.slice(0,9)}\u2026${e.slice(-6)}`:"-"}function bn(t){return!Array.isArray(t)||t.length===0?null:t.find(e=>e.family==="IPv4")||t[0]}function ks(t){let e=t?.facts||{};return[{family:"IPv4",short:"v4",address:e.public_ipv4||null,location:e.public_ipv4_location||null,owner:e.public_ipv4_owner||null,source:e.public_ipv4_source||null},{family:"IPv6",short:"v6",address:e.public_ipv6||null,location:e.public_ipv6_location||null,owner:e.public_ipv6_owner||null,source:e.public_ipv6_source||null}].filter(s=>s.address)}function sr(t){let e=ks(t);return e.length===0?t?.facts?.private_ipv4?"\u4EC5\u68C0\u6D4B\u5230\u5185\u7F51\u5730\u5740":"\u672A\u63A2\u6D4B\u5230\u516C\u7F51\u5730\u5740":e.map(s=>{let a=[s.location,s.owner].filter(Boolean);return a.length>0?`${s.family} \xB7 ${a.join(" / ")}`:`${s.family} \xB7 \u672A\u8BC6\u522B`}).join("\uFF1B")}function nr(t){return t==null?"\u5F85\u8865\u5145":t<0?`\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u65E5\u5230\u671F":`${t} \u5929`}function ar(t){return t==null?"blue":t<0?"red":t<=7?"yellow":"green"}function rr(t={}){let{documentRef:e=document,windowRef:s=window}=t;function a(S,P){if(!S)return;let T=S.closest("td, th"),I=S.closest("tr"),g=S.closest(".table-shell");T&&T.classList.toggle("cell-hover-host-active",P),I&&I.classList.toggle("cell-hover-row-active",P),g&&g.classList.toggle("cell-hover-shell-active",P)}function n(S){let P=S.closest(".table-shell");if(!P)return{top:12,right:s.innerWidth-12,bottom:s.innerHeight-12,left:12};let T=P.getBoundingClientRect();return{top:Math.max(T.top+8,12),right:Math.min(T.right-8,s.innerWidth-12),bottom:Math.min(T.bottom-8,s.innerHeight-12),left:Math.max(T.left+8,12)}}function r(S){if(!S)return;let P=S.querySelector(".cell-hover-panel");if(!P)return;let T=S.getBoundingClientRect(),I=n(S),g=Math.max(Math.min(Math.floor(I.right-I.left),320),220),w=Math.min(Math.max(P.offsetWidth,P.scrollWidth,0),g),E=Math.max(P.offsetHeight,P.scrollHeight,0),C=I.bottom-(T.bottom+8),f=T.top-8-I.top,h=C>=E||C>=f?"bottom":"top",D=Math.max(h==="bottom"?C:f,140),q=T.left+w>I.right,G=T.right-w>=I.left;S.dataset.panelPlacement=h,S.dataset.panelAlign=q&&G?"right":"left",S.style.setProperty("--cell-hover-max-height",`${Math.max(Math.min(Math.floor(D),360),140)}px`),S.style.setProperty("--cell-hover-max-width",`${g}px`),P.scrollTop=0}function o(S){if(!S||S.dataset.hoverPanelBound==="1")return;let P=()=>{a(S,!0),r(S)},T=I=>{let g=I?.relatedTarget;g&&S.contains(g)||a(S,!1)};S.dataset.hoverPanelBound="1",S.addEventListener("mouseenter",P),S.addEventListener("focusin",P),S.addEventListener("mouseleave",T),S.addEventListener("focusout",T)}function _(S=e){S.querySelectorAll(".cell-hover-card").forEach(o)}return{applyHoverPanelPlacement:r,setupHoverPanels:_}}function _n(t){return t?.probe_type==="full_stack"?"\u7EFC\u5408\u5DE1\u68C0":t?.probe_type==="ssh_auth"?"SSH \u63A5\u7BA1\u63A2\u6D4B":t?.probe_type==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3\u63A2\u6D4B":t?.probe_type==="relay_upstream_tcp"?"\u5165\u53E3\u4E0A\u6E38\u63A2\u6D4B":t?.probe_type==="tcp_ssh"?"SSH TCP \u7AEF\u53E3":t?.probe_type||"\u63A2\u6D4B"}function Xe(t){return String(t||"").trim().toLowerCase()}function Ne(t){let e=Xe(t);return e?e==="ssh_control_ready"?"\u5DF2\u9A8C\u8BC1 SSH \u63A5\u7BA1":e==="business_route_ready"?"\u4E1A\u52A1\u94FE\u8DEF\u5DF2\u5C31\u7EEA":e==="business_entry_ready"?"\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE":e==="relay_upstream_ready"?"\u5165\u53E3\u4E0A\u6E38\u53EF\u8FBE":e==="management_only_ready"?"\u7BA1\u7406\u94FE\u8DEF\u5DF2\u5C31\u7EEA":e==="platform_ssh_key_missing"?"\u5E73\u53F0\u672A\u914D\u7F6E SSH \u79C1\u94A5":e==="platform_ssh_key_invalid"?"\u5E73\u53F0 SSH \u79C1\u94A5\u4E0D\u53EF\u7528":e==="probe_target_missing"?"\u7F3A\u5C11\u53EF\u63A2\u6D4B\u5730\u5740":e==="business_route_unpublished"?"\u5C1A\u65E0\u5DF2\u53D1\u5E03\u4E1A\u52A1\u7EBF\u8DEF":e==="business_entry_target_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u5730\u5740":e==="business_entry_port_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3":e==="entry_endpoint_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u5730\u5740":e==="entry_port_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3":e==="entry_node_missing"?"\u7F3A\u5C11\u5165\u53E3\u8282\u70B9":e==="relay_not_applicable"?"\u5F53\u524D\u7EBF\u8DEF\u65E0\u9700\u4E2D\u8F6C\u63A2\u6D4B":e==="relay_upstream_missing"?"\u7F3A\u5C11\u5165\u53E3\u5230\u843D\u5730\u4E0A\u6E38\u5730\u5740":e==="relay_probe_tool_missing"?"\u5165\u53E3\u673A\u7F3A\u5C11 TCP \u63A2\u6D4B\u5DE5\u5177":e==="relay_upstream_timeout"?"\u5165\u53E3\u5230\u4E0A\u6E38\u94FE\u8DEF\u8D85\u65F6":e==="relay_upstream_probe_failed"?"\u5165\u53E3\u5230\u4E0A\u6E38\u63A2\u6D4B\u5931\u8D25":e==="relay_tcp_forwarding_disabled"?"\u8DF3\u677F\u7981\u7528\u4E86 TCP \u8F6C\u53D1":e==="relay_exec_bridge_missing"?"\u8DF3\u677F\u7F3A\u5C11 NC \u6865\u63A5\u80FD\u529B":e==="relay_target_unreachable_from_jump"?"\u8DF3\u677F\u5230\u76EE\u6807 SSH \u7AEF\u53E3\u4E0D\u901A":e==="relay_jump_auth_failed"?"\u5E73\u53F0\u65E0\u6CD5\u767B\u5F55\u8DF3\u677F":e==="relay_jump_probe_failed"?"\u8DF3\u677F\u80FD\u529B\u9884\u68C0\u5931\u8D25":e==="relay_tcp_forward_probe_failed"?"\u8DF3\u677F TCP \u8F6C\u53D1\u9884\u68C0\u5931\u8D25":e==="tcp_only_requested"?"\u4EC5\u6267\u884C TCP \u63A2\u6D4B":e==="tcp_only_success"?"TCP \u5DF2\u8FDE\u901A":e==="tcp_unreachable"?"TCP \u672A\u8FDE\u901A":e==="tcp_connection_refused"||e==="econnrefused"?"\u7AEF\u53E3\u62D2\u7EDD":e==="tcp_timeout"?"TCP \u8D85\u65F6":e==="tcp_host_unreachable"||e==="ehostunreach"?"\u4E3B\u673A\u4E0D\u53EF\u8FBE":e==="tcp_network_unreachable"||e==="enetunreach"?"\u7F51\u7EDC\u4E0D\u53EF\u8FBE":e==="tcp_connection_reset"||e==="econnreset"?"\u8FDE\u63A5\u88AB\u91CD\u7F6E":e==="ssh_permission_denied"?"SSH \u516C\u94A5\u8BA4\u8BC1\u5931\u8D25":e==="ssh_timeout"?"SSH \u63E1\u624B\u8D85\u65F6":e==="ssh_connection_refused"?"SSH \u8FDE\u63A5\u88AB\u62D2\u7EDD":e==="ssh_no_route"?"SSH \u8DEF\u7531\u4E0D\u53EF\u8FBE":e==="ssh_dns_failed"?"SSH \u76EE\u6807\u89E3\u6790\u5931\u8D25":e==="ssh_host_key_failed"?"SSH \u4E3B\u673A\u6821\u9A8C\u5931\u8D25":e==="ssh_connection_closed"?"SSH \u8FDE\u63A5\u88AB\u8FDC\u7AEF\u5173\u95ED":e==="ssh_handshake_failed"?"SSH \u63E1\u624B\u5931\u8D25":e==="ssh_probe_failed"?"SSH \u63A2\u6D4B\u5931\u8D25":t||"\u672A\u77E5\u72B6\u6001":"\u672A\u77E5\u72B6\u6001"}function Et(t){return t===!1}function xl(t){let e=Wt(t);return e?` \xB7 ${e}`:""}function It(t){return t?.stages?.management_tcp||t?.stages?.tcp||null}function Ts(t){return t?.stages?.business_entry_tcp||null}function Cs(t){return t?.stages?.relay_upstream_tcp||null}function ir(t){let e=Xe(t);return e?e==="management_tcp"?"\u7BA1\u7406\u94FE\u8DEF TCP \u9884\u68C0":e==="management_ssh_e2e"?"\u7BA1\u7406\u94FE\u8DEF SSH \u7AEF\u5230\u7AEF":e==="ssh_auth"?"SSH \u8BA4\u8BC1":e==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3 TCP":e==="relay_upstream_tcp"?"\u5165\u53E3\u5230\u4E0A\u6E38 TCP":e==="relay_direct_tcp_skipped"?"\u4E2D\u8F6C\u76F4\u8FDE\u9884\u68C0":t:""}function at(t){return t?.stages?.ssh||null}function kl(t){let e=Xe(t);return e==="management_tcp"?"\u7BA1\u7406 TCP":e==="management_ssh_e2e"?"SSH \u7AEF\u5230\u7AEF":e==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3":e==="relay_upstream_tcp"?"\u5165\u53E3\u4E0A\u6E38":"\u63A2\u6D4B"}function Tl(t){return t?.latency_source?t.latency_source:t?.probe_type==="business_entry_tcp"?"business_entry_tcp":t?.probe_type==="relay_upstream_tcp"?"relay_upstream_tcp":t?.probe_type==="ssh_auth"&&at(t)?.latency_ms!=null?"management_ssh_e2e":Ts(t)?.latency_ms!=null?"business_entry_tcp":Cs(t)?.latency_ms!=null?"relay_upstream_tcp":at(t)?.latency_ms!=null?"management_ssh_e2e":It(t)?.latency_ms!=null?"management_tcp":null}function Wt(t){return t?.latency_ms==null?"":`${kl(Tl(t))} ${t.latency_ms}ms`}function or(t){if(!t)return"\u5C1A\u672A\u63A2\u6D4B";let e=It(t),s=at(t),a=e?.latency_ms!=null?{latency_ms:e.latency_ms,latency_source:"management_tcp"}:s?.latency_ms!=null?{latency_ms:s.latency_ms,latency_source:"management_ssh_e2e"}:null;return Jt(a?{...t,...a}:t)}function Es(t){if(!t)return"";let e=[],s=It(t),a=at(t),n=Ts(t),r=Cs(t);return s?.latency_ms!=null&&e.push(`\u7BA1\u7406 TCP ${s.latency_ms}ms`),a?.latency_ms!=null&&e.push(`SSH \u7AEF\u5230\u7AEF ${a.latency_ms}ms`),n?.latency_ms!=null&&e.push(`\u4E1A\u52A1\u5165\u53E3 ${n.latency_ms}ms`),r?.latency_ms!=null&&e.push(`\u5165\u53E3\u4E0A\u6E38 ${r.latency_ms}ms`),e.join(" / ")}function Cl(t){let e=It(t),s=at(t),a=Xe(s?.skipped_reason||s?.error_message||t?.reason_code||t?.error_message);return e?.success?t?.control_ready?"\u7BA1\u7406 SSH \u5DF2\u901A":s?.attempted&&!s.success?`\u7BA1\u7406 ${Ne(s.error_message)}`:a==="platform_ssh_key_missing"?"\u7BA1\u7406\u5F85\u914D\u79C1\u94A5":a==="platform_ssh_key_invalid"?"\u7BA1\u7406\u79C1\u94A5\u5F02\u5E38":"\u7BA1\u7406 TCP \u5DF2\u901A":`\u7BA1\u7406 ${Ne(e?.error_message||t?.error_message)}`}function Jt(t){if(!t)return"\u5C1A\u672A\u63A2\u6D4B";let e=xl(t);if(t.probe_type==="full_stack"){let n=[t.control_ready?"\u7BA1\u7406\u5DF2\u901A":"\u7BA1\u7406\u5F02\u5E38"];return t.business_ready===!0?n.push("\u5165\u53E3\u5DF2\u901A"):Et(t.business_ready)&&n.push("\u5165\u53E3\u5F02\u5E38"),t.relay_upstream_ready===!0?n.push("\u4E0A\u6E38\u5DF2\u901A"):Et(t.relay_upstream_ready)&&n.push("\u4E0A\u6E38\u5F02\u5E38"),`${n.join(" / ")}${e}`}if(t.probe_type==="business_entry_tcp")return t.success?`\u5165\u53E3\u5DF2\u901A${e}`:e?`${Ne(t.reason_code||t.error_message)}${e}`:Ne(t.reason_code||t.error_message);if(t.probe_type==="relay_upstream_tcp")return t.success?`\u4E0A\u6E38\u5DF2\u901A${e}`:e?`${Ne(t.reason_code||t.error_message)}${e}`:Ne(t.reason_code||t.error_message);if(t.control_ready){let n=Wt(t);return n?`\u53EF\u63A5\u7BA1 \xB7 ${n}`:"\u53EF\u63A5\u7BA1"}let s=Xe(t.reason_code||t.error_message);if(!t.success){let n=Wt(t);return n?`${Ne(s)} \xB7 ${n}`:Ne(s)}if(["platform_ssh_key_missing","platform_ssh_key_invalid","tcp_only_success","tcp_only_requested"].includes(s)){let n=Wt(t);return n?`TCP \u5DF2\u901A \xB7 ${n}`:"TCP \u5DF2\u901A"}let a=Wt(t);return a?`\u5DF2\u8FDE\u901A \xB7 ${a}`:"\u5DF2\u8FDE\u901A"}function $n(t){if(!t)return"\u7B49\u5F85\u9996\u6B21\u63A2\u6D4B";if(t.summary){let e=Es(t);return e?`${t.summary} \u5206\u6BB5\u5EF6\u8FDF\uFF1A${e}\u3002`:t.summary}return t.success?t.probe_type==="full_stack"?"\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u4E0E relay \u4E0A\u6E38\u5747\u5DF2\u5B8C\u6210\u672C\u8F6E\u63A2\u6D4B\u3002":t.probe_type==="business_entry_tcp"?"\u5E73\u53F0\u5DF2\u786E\u8BA4\u5F53\u524D\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE\u3002":t.probe_type==="relay_upstream_tcp"?"\u5E73\u53F0\u5DF2\u786E\u8BA4\u5165\u53E3\u8282\u70B9\u5230\u843D\u5730\u4E0A\u6E38\u94FE\u8DEF\u53EF\u8FBE\u3002":t.control_ready?"\u5E73\u53F0\u5DF2\u9A8C\u8BC1 SSH \u63A5\u7BA1\u80FD\u529B\u3002":"\u5E73\u53F0\u5DF2\u786E\u8BA4 TCP \u8FDE\u901A\u6027\u3002":`\u63A2\u6D4B\u5931\u8D25\uFF1A${Ne(t.reason_code||t.error_message)}\u3002`}function Sn(t){if(!t)return"\u5F85\u9A8C\u8BC1";if(t.probe_type==="full_stack"){let n=Xe(t.access_mode)==="relay";if(t.control_ready&&t.business_ready===!0&&(!n||t.relay_upstream_ready===!0))return"\u5168\u94FE\u8DEF\u5C31\u7EEA";if(Et(t.business_ready))return"\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38";if(Et(t.relay_upstream_ready))return"\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38";if(t.control_ready)return"\u5DF2\u9A8C\u8BC1\u63A5\u7BA1"}if(t.probe_type==="business_entry_tcp")return t.success?"\u5165\u53E3\u53EF\u8FBE":"\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38";if(t.probe_type==="relay_upstream_tcp")return t.success?"\u4E0A\u6E38\u53EF\u8FBE":"\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38";let e=It(t),s=at(t),a=Xe(s?.skipped_reason||t.reason_code||t.error_message);return t.control_ready?"\u5DF2\u9A8C\u8BC1\u63A5\u7BA1":s?.attempted&&!s.success?"\u63A5\u7BA1\u5931\u8D25":e?.success?a==="platform_ssh_key_missing"?"\u5F85\u914D\u79C1\u94A5":a==="platform_ssh_key_invalid"?"\u79C1\u94A5\u5F02\u5E38":"\u4EC5\u7BA1\u7406 TCP":"\u672A\u901A\u8FC7"}function wn(t){if(!t)return"\u5F85\u9996\u6B21\u63A2\u6D4B";if(t.probe_type==="full_stack"){let a=Ts(t),n=Cs(t),r=[Cl(t)];return t.business_ready===!0?r.push("\u5165\u53E3\u5DF2\u901A"):Et(t.business_ready)&&r.push(`\u5165\u53E3 ${Ne(a?.error_message||t.reason_code)}`),t.relay_upstream_ready===!0?r.push("\u4E0A\u6E38\u5DF2\u901A"):Et(t.relay_upstream_ready)&&r.push(`\u4E0A\u6E38 ${Ne(n?.error_message||t.reason_code)}`),r.join(" / ")}let e=It(t),s=at(t);if(t.probe_type==="business_entry_tcp"){let a=Ts(t);return a?.success?"\u5165\u53E3 TCP \u5DF2\u901A":Ne(a?.error_message||t.error_message)}if(t.probe_type==="relay_upstream_tcp"){let a=Cs(t);return a?.success?"\u5165\u53E3\u5230\u4E0A\u6E38\u5DF2\u901A":Ne(a?.error_message||t.error_message)}return e?.success?t.control_ready?"TCP \u5DF2\u901A / SSH \u53EF\u63A5\u7BA1":s?.attempted&&!s.success?`TCP \u5DF2\u901A / ${Ne(s.error_message)}`:s?.skipped_reason&&!["tcp_only_requested","tcp_only_success"].includes(Xe(s.skipped_reason))?`TCP \u5DF2\u901A / ${Ne(s.skipped_reason)}`:"TCP \u5DF2\u901A":Ne(e?.error_message||t.error_message)}var Is=[{key:"management",label:"\u7BA1\u7406\u94FE\u8DEF"},{key:"business",label:"\u4E1A\u52A1\u5165\u53E3"},{key:"relay_upstream",label:"relay \u4E0A\u6E38"}],El={ready:"\u901A",unreachable:"\u4E0D\u901A",not_applicable:"\u4E0D\u9002\u7528",unknown:"\u672A\u53D6\u8BC1"};function xn(t){return El[String(t||"").toLowerCase()]||"\u672A\u53D6\u8BC1"}function lr(t){let e=t?.layer_status,s=Is.find(r=>r.key===e?.failed_layer);if(!s||s.key==="management")return"";let a=e[s.key]?.reason_code,n=a?Ne(a):"";return n?`${s.label}\u4E0D\u901A \xB7 ${n}`:`${s.label}\u4E0D\u901A`}function Ls(t){let e=t?.layer_status;return e?Is.map(s=>`${s.label} ${xn(e[s.key]?.state)}`).join(" / "):""}function kn(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ns(t){return String(t||"").trim().toLowerCase()}function _e({value:t,code:e,english:s,country:a,coord:n=null,aliases:r=[]}){let o=[...new Set([t,e,s,a,...r].map(_=>String(_||"").trim()).filter(Boolean))];return{value:t,code:e,english:s,country:a,coord:Array.isArray(n)&&n.length===2&&n.every(_=>Number.isFinite(Number(_)))?[Number(n[0]),Number(n[1])]:null,aliases:o,searchTokens:o.map(_=>Ns(_))}}var Il=[_e({value:"\u4E2D\u56FD\u5927\u9646",code:"CN",english:"Mainland China",country:"\u4E2D\u56FD\u5927\u9646",coord:[103.82,35.72],aliases:["\u4E2D\u56FD","Mainland China","CN"]}),_e({value:"\u9999\u6E2F",code:"HK",english:"Hong Kong",country:"\u4E2D\u56FD\u9999\u6E2F",coord:[114.1694,22.3193],aliases:["HKG","HK","\u4E2D\u56FD\u9999\u6E2F","Hong Kong"]}),_e({value:"\u65E5\u672C",code:"JP",english:"Japan",country:"\u65E5\u672C",coord:[138.2529,36.2048],aliases:["Japan","JP","Tokyo","TYO","NRT","TOK","Narita","Osaka","OSA","\u4E1C\u4EAC","\u5927\u962A"]}),_e({value:"\u65B0\u52A0\u5761",code:"SG",english:"Singapore",country:"\u65B0\u52A0\u5761",coord:[103.8198,1.3521],aliases:["SIN","SG","Singapore"]}),_e({value:"\u9A6C\u6765\u897F\u4E9A",code:"MY",english:"Malaysia",country:"\u9A6C\u6765\u897F\u4E9A",coord:[101.9758,4.2105],aliases:["Malaysia","MY","Kuala Lumpur","KUL","\u5409\u9686\u5761"]}),_e({value:"\u8D8A\u5357",code:"VN",english:"Vietnam",country:"\u8D8A\u5357",coord:[108.2772,14.0583],aliases:["Vietnam","VN","Ho Chi Minh","SGN","HCMC","Hanoi","HAN","\u80E1\u5FD7\u660E","\u6CB3\u5185"]}),_e({value:"\u6CF0\u56FD",code:"TH",english:"Thailand",country:"\u6CF0\u56FD",coord:[100.9925,15.87],aliases:["Thailand","TH","Bangkok","BKK","\u66FC\u8C37"]}),_e({value:"\u5370\u5EA6\u5C3C\u897F\u4E9A",code:"ID",english:"Indonesia",country:"\u5370\u5EA6\u5C3C\u897F\u4E9A",coord:[113.9213,-.7893],aliases:["Indonesia","ID","Jakarta","CGK","\u96C5\u52A0\u8FBE"]}),_e({value:"\u83F2\u5F8B\u5BBE",code:"PH",english:"Philippines",country:"\u83F2\u5F8B\u5BBE",coord:[121.774,12.8797],aliases:["Philippines","PH","Manila","MNL","\u9A6C\u5C3C\u62C9"]}),_e({value:"\u97E9\u56FD",code:"KR",english:"South Korea",country:"\u97E9\u56FD",coord:[127.7669,35.9078],aliases:["South Korea","KR","Seoul","SEL","ICN","Incheon","\u9996\u5C14","\u9996\u5C14\u4EC1\u5DDD"]}),_e({value:"\u4E2D\u56FD\u53F0\u6E7E",code:"TW",english:"Taiwan",country:"\u4E2D\u56FD\u53F0\u6E7E",coord:[121,23.7],aliases:["Taiwan","TW","TPE","Taipei","\u53F0\u6E7E","\u53F0\u5317"]}),_e({value:"\u7F8E\u56FD",code:"US",english:"United States",country:"\u7F8E\u56FD",coord:[-98.5795,39.8283],aliases:["United States","US","Los Angeles","LAX","San Jose","SJC","Santa Clara","Seattle","SEA","New York","NYC","JFK","New Jersey","EWR","Washington","IAD","Chicago","ORD","Dallas","DFW","Atlanta","ATL","Miami","MIA","Boston","BOS","Denver","DEN","Phoenix","PHX","\u6D1B\u6749\u77F6","\u5723\u4F55\u585E","\u7845\u8C37","\u897F\u96C5\u56FE","\u7EBD\u7EA6","\u65B0\u6CFD\u897F","\u534E\u76DB\u987F","\u829D\u52A0\u54E5","\u8FBE\u62C9\u65AF","\u4E9A\u7279\u5170\u5927","\u8FC8\u963F\u5BC6","\u6CE2\u58EB\u987F","\u4E39\u4F5B","\u83F2\u5C3C\u514B\u65AF"]}),_e({value:"\u5FB7\u56FD",code:"DE",english:"Germany",country:"\u5FB7\u56FD",coord:[10.4515,51.1657],aliases:["Germany","DE","Frankfurt","FRA","Nuremberg","NBG","\u6CD5\u5170\u514B\u798F","\u7EBD\u4F26\u5821"]}),_e({value:"\u82AC\u5170",code:"FI",english:"Finland",country:"\u82AC\u5170",coord:[25.7482,61.9241],aliases:["Finland","FI","Helsinki","HEL","\u8D6B\u5C14\u8F9B\u57FA"]}),_e({value:"\u82F1\u56FD",code:"GB",english:"United Kingdom",country:"\u82F1\u56FD",coord:[-3.436,55.3781],aliases:["United Kingdom","UK","GB","London","LON","\u4F26\u6566"]}),_e({value:"\u8377\u5170",code:"NL",english:"Netherlands",country:"\u8377\u5170",coord:[5.2913,52.1326],aliases:["Netherlands","NL","Amsterdam","AMS","\u963F\u59C6\u65AF\u7279\u4E39"]}),_e({value:"\u6CD5\u56FD",code:"FR",english:"France",country:"\u6CD5\u56FD",coord:[2.2137,46.2276],aliases:["France","FR","Paris","PAR","\u5DF4\u9ECE"]}),_e({value:"\u6FB3\u5927\u5229\u4E9A",code:"AU",english:"Australia",country:"\u6FB3\u5927\u5229\u4E9A",coord:[133.7751,-25.2744],aliases:["Australia","AU","Sydney","SYD","\u6089\u5C3C"]}),_e({value:"\u52A0\u62FF\u5927",code:"CA",english:"Canada",country:"\u52A0\u62FF\u5927",coord:[-106.3468,56.1304],aliases:["Canada","CA","Toronto","YYZ","Vancouver","YVR","\u591A\u4F26\u591A","\u6E29\u54E5\u534E"]}),_e({value:"\u897F\u73ED\u7259",code:"ES",english:"Spain",country:"\u897F\u73ED\u7259",coord:[-3.7492,40.4637],aliases:["Spain","ES","Madrid","MAD","\u9A6C\u5FB7\u91CC"]}),_e({value:"\u610F\u5927\u5229",code:"IT",english:"Italy",country:"\u610F\u5927\u5229",coord:[12.5674,41.8719],aliases:["Italy","IT","Milan","MXP","Rome","ROM","\u7C73\u5170","\u7F57\u9A6C"]}),_e({value:"\u6CE2\u5170",code:"PL",english:"Poland",country:"\u6CE2\u5170",coord:[19.1451,51.9194],aliases:["Poland","PL","Warsaw","WAW","\u534E\u6C99"]}),_e({value:"\u745E\u5178",code:"SE",english:"Sweden",country:"\u745E\u5178",coord:[18.6435,60.1282],aliases:["Sweden","SE","Stockholm","ARN","\u65AF\u5FB7\u54E5\u5C14\u6469"]}),_e({value:"\u5370\u5EA6",code:"IN",english:"India",country:"\u5370\u5EA6",coord:[78.9629,20.5937],aliases:["India","IN","Mumbai","BOM","Delhi","DEL","\u5B5F\u4E70","\u5FB7\u91CC"]}),_e({value:"\u963F\u8054\u914B",code:"AE",english:"United Arab Emirates",country:"\u963F\u8054\u914B",coord:[53.8478,23.4241],aliases:["UAE","United Arab Emirates","AE","Dubai","DXB","\u8FEA\u62DC"]})],Ll=[_e({value:"\u4E2D\u56FD\u5927\u9646",code:"CN",english:"Mainland China",country:"\u4E2D\u56FD\u5927\u9646",coord:[103.82,35.72],aliases:["\u4E2D\u56FD","Mainland China"]}),_e({value:"\u9999\u6E2F",code:"HK",english:"Hong Kong",country:"\u4E2D\u56FD\u9999\u6E2F",coord:[114.1694,22.3193],aliases:["HKG","HK","\u4E2D\u56FD\u9999\u6E2F","Hong Kong"]}),_e({value:"\u53F0\u6E7E",code:"TW",english:"Taiwan",country:"\u4E2D\u56FD\u53F0\u6E7E",coord:[121,23.7],aliases:["\u4E2D\u56FD\u53F0\u6E7E","Taiwan","TPE"]}),_e({value:"\u65E5\u672C",code:"JP",english:"Japan",country:"\u65E5\u672C",coord:[138.2529,36.2048],aliases:["Japan"]}),_e({value:"\u97E9\u56FD",code:"KR",english:"South Korea",country:"\u97E9\u56FD",coord:[127.7669,35.9078],aliases:["South Korea"]}),_e({value:"\u65B0\u52A0\u5761",code:"SG",english:"Singapore",country:"\u65B0\u52A0\u5761",coord:[103.8198,1.3521],aliases:["Singapore"]}),_e({value:"\u9A6C\u6765\u897F\u4E9A",code:"MY",english:"Malaysia",country:"\u9A6C\u6765\u897F\u4E9A",coord:[101.9758,4.2105],aliases:["Malaysia","MY","KUL","\u5409\u9686\u5761"]}),_e({value:"\u8D8A\u5357",code:"VN",english:"Vietnam",country:"\u8D8A\u5357",coord:[108.2772,14.0583],aliases:["Vietnam","VN","SGN","HAN","\u80E1\u5FD7\u660E","\u6CB3\u5185"]}),_e({value:"\u6CF0\u56FD",code:"TH",english:"Thailand",country:"\u6CF0\u56FD",coord:[100.9925,15.87],aliases:["Thailand","TH","BKK","\u66FC\u8C37"]}),_e({value:"\u7F8E\u56FD\u897F\u6D77\u5CB8",code:"USW",english:"US West Coast",country:"\u7F8E\u56FD",coord:[-122.3321,47.6062],aliases:["US West Coast","\u897F\u6D77\u5CB8"]}),_e({value:"\u6B27\u6D32",code:"EU",english:"Europe",country:"\u6B27\u6D32",coord:[10,50],aliases:["Europe"]})];function Ke(t="region"){return t==="entry"?Ll:Il}function Pl(t,e){let s=Ns(e);if(!s)return 1;let a=0;for(let n of t.searchTokens)n===s?a=Math.max(a,120):n.startsWith(s)?a=Math.max(a,96):n.includes(s)&&(a=Math.max(a,72));return Ns(t.value).includes(s)&&(a=Math.max(a,102)),a}function Nl(t){let e=String(t||"").trim();if(!e)return{value:"",code:"--",english:"",country:"\u672A\u8BC6\u522B",coord:null,aliases:[]};let s=e.replace(/[^A-Za-z0-9]/g,"").slice(0,3).toUpperCase();return{value:e,code:s||"--",english:"",country:e,coord:null,aliases:[e]}}function Cn(t,e={}){let s=e.scope||"region",a=Ns(t);if(!a)return null;for(let n of Ke(s))if(n.searchTokens.includes(a))return n;return a.includes("\u9999\u6E2F")||a.includes("hong kong")?Ke(s).find(n=>n.value==="\u9999\u6E2F")||null:a.includes("\u4E2D\u56FD\u5927\u9646")||a==="\u4E2D\u56FD"||a.includes("mainland")?Ke(s).find(n=>n.value==="\u4E2D\u56FD\u5927\u9646")||null:a.includes("\u53F0\u6E7E")?Ke(s).find(n=>n.value===(s==="entry"?"\u53F0\u6E7E":"\u4E2D\u56FD\u53F0\u6E7E"))||null:a.includes("\u65E5\u672C")?Ke(s).find(n=>n.value==="\u65E5\u672C")||null:a.includes("\u65B0\u52A0\u5761")?Ke(s).find(n=>n.value==="\u65B0\u52A0\u5761")||null:a.includes("\u97E9\u56FD")?Ke(s).find(n=>n.value==="\u97E9\u56FD")||null:a.includes("\u9A6C\u6765")||a.includes("malaysia")?Ke(s).find(n=>n.value==="\u9A6C\u6765\u897F\u4E9A")||null:a.includes("\u8D8A\u5357")||a.includes("vietnam")?Ke(s).find(n=>n.value==="\u8D8A\u5357")||null:(a.includes("\u6CF0\u56FD")||a.includes("thailand"))&&Ke(s).find(n=>n.value==="\u6CF0\u56FD")||null}function we(t,e={}){let s=String(t||"").trim();return s?Cn(s,e)?.value||s:null}function Yt(t,e={}){let s=Cn(t,e);return s||Nl(t)}function Le(t,e={}){let s=e.fallback??"-",a=String(t||"").trim();if(!a)return s;let n=Yt(a,e),r=e.style||"compact";return r==="name"?n.value||a:r==="full"?n.english&&n.code&&n.value!==a?`${n.value} / ${n.english} \xB7 ${n.code}`:n.english&&n.code?`${n.value} / ${n.english} \xB7 ${n.code}`:n.code&&n.code!==a&&n.code!=="--"?`${n.value} \xB7 ${n.code}`:n.value||a:n.code&&n.code!==a&&n.code!=="--"?`${n.value} \xB7 ${n.code}`:n.value||a}function En(t,e={}){return Yt(t,e).country}function ht(t,e={}){return Yt(t,e).code}function Lt(t,e={}){let s=Yt(t,e).coord;return Array.isArray(s)?[...s]:null}function cr(t,e={}){let s=e.scope||"region",a=Number.isInteger(e.limit)?e.limit:8;return Ke(s).map(r=>({preset:r,score:Pl(r,t)})).filter(r=>r.score>0).sort((r,o)=>o.score-r.score||r.preset.value.localeCompare(o.preset.value,"zh-Hans-CN")).slice(0,a).map(({preset:r})=>r)}function dr(t="region"){return[...Ke(t)]}function Ps(t){let e=t?.querySelector(".location-suggestion-panel");e&&(e.hidden=!0,e.innerHTML="",t.classList.remove("location-suggestion-open"))}function Al(t,e){let s=t.querySelector(".location-suggestion-panel");return s||(s=e.createElement("div"),s.className="location-suggestion-panel",s.hidden=!0,t.append(s),s)}function Tn({field:t,input:e,panel:s,suggestions:a,activeIndex:n,scope:r,onSelect:o}){if(!a.length){Ps(t);return}s.hidden=!1,t.classList.add("location-suggestion-open"),s.innerHTML=a.map((_,S)=>{let P=S===n?" is-active":"",T=r==="entry"?_.english:`${_.english}${_.country?` \xB7 ${_.country}`:""}`;return`
        <button
          class="location-suggestion-item${P}"
          type="button"
          data-location-value="${kn(_.value)}"
          data-location-index="${S}"
        >
          <span class="location-suggestion-main">${kn(Le(_.value,{scope:r,style:"compact"}))}</span>
          <span class="location-suggestion-sub">${kn(T)}</span>
        </button>
      `}).join(""),s.querySelectorAll("[data-location-value]").forEach(_=>{_.addEventListener("mousedown",S=>{S.preventDefault();let P=_.getAttribute("data-location-value"),T=a.find(I=>I.value===P);T&&(o(T),e.focus())})})}function Ml(t,e={}){let s=e.documentRef||document,a=t.dataset.locationScope||"region";if(t.dataset.locationAutocompleteBound==="1")return;t.dataset.locationAutocompleteBound="1",t.setAttribute("autocomplete","off"),t.removeAttribute("list");let n=t.closest(".field");if(!n)return;n.classList.add("location-autocomplete-field");let r=Al(n,s),o={activeIndex:0,suggestions:[]};function _(){let T=we(t.value,{scope:a});T?t.value=T:String(t.value||"").trim()||(t.value="")}function S(T){t.value=T.value,o.activeIndex=0,Ps(n)}function P(){o.suggestions=cr(t.value,{scope:a}),o.activeIndex=Math.min(o.activeIndex,Math.max(o.suggestions.length-1,0)),Tn({field:n,input:t,panel:r,suggestions:o.suggestions,activeIndex:o.activeIndex,scope:a,onSelect:S})}t.addEventListener("focus",()=>{P()}),t.addEventListener("input",()=>{o.activeIndex=0,P()}),t.addEventListener("keydown",T=>{if(o.suggestions.length){if(T.key==="ArrowDown"){T.preventDefault(),o.activeIndex=(o.activeIndex+1)%o.suggestions.length,Tn({field:n,input:t,panel:r,suggestions:o.suggestions,activeIndex:o.activeIndex,scope:a,onSelect:S});return}if(T.key==="ArrowUp"){T.preventDefault(),o.activeIndex=(o.activeIndex-1+o.suggestions.length)%o.suggestions.length,Tn({field:n,input:t,panel:r,suggestions:o.suggestions,activeIndex:o.activeIndex,scope:a,onSelect:S});return}if(T.key==="Enter"&&o.suggestions.length>0){T.preventDefault(),S(o.suggestions[o.activeIndex]||o.suggestions[0]);return}T.key==="Escape"&&Ps(n)}}),t.addEventListener("blur",()=>{window.setTimeout(()=>{_(),Ps(n)},120)})}function ur(t={}){let{documentRef:e=document}=t;function s(a=e){a.querySelectorAll("[data-location-scope]").forEach(n=>{Ml(n,{documentRef:e})})}return{bindLocationAutocomplete:s,findLocationPreset:Cn,formatLocationDisplay:Le,getLocationCode:ht,getLocationCountry:En,getLocationMeta:Yt,getLocationSuggestions:cr,normalizeLocationValue:we}}function Qt(t,e=[]){let s=t?.networking?.relay_node_id;return s&&e.find(a=>a.id===s)||null}function Xt(t,e=[]){let s=Qt(t,e);return s?De(s):t?.networking?.relay_label||t?.networking?.relay_node_id||"\u672A\u6307\u5B9A\u4E2D\u8F6C\u673A"}function Pt(t){let e=we(t,{scope:"region"});return e?{country:En(e,{scope:"region"}),code:ht(e,{scope:"region"})}:{country:"\u672A\u8BC6\u522B",code:"--"}}function mr(t){return we(t?.networking?.entry_region,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646"}function Nt(t){return Pt(t?.labels?.country||t?.labels?.region).country}function Bl(t){return Pt(t?.labels?.country||t?.labels?.region).code}function pr(t){return Pt(t).code}function Zt(t,e=[]){let s=t?.networking||{},a=Le(s.entry_region||"\u4E2D\u56FD\u5927\u9646",{scope:"entry",style:"name"});if(s.access_mode==="relay"){let n=Xt(t,e),r=s.relay_region?` (${Le(s.relay_region,{scope:"region",style:"compact"})})`:"";return`${a} -> ${n}${r} -> ${De(t)}`}return`${a} -> ${De(t)}`}function Ln(t=[]){let e=[],s=new Map;for(let a of t.filter(n=>Ye(n)==="relay")){let n=a.networking?.relay_node_id||a.networking?.relay_label||`unassigned:${a.id}`;if(!s.has(n)){let r=Qt(a,t),o=we(a.networking?.relay_region||r?.labels?.region,{scope:"region"}),_={key:n,relayNode:r,relayLabel:r?De(r):Xt(a,t),relayRegionValue:o,relayRegion:Le(o,{scope:"region",style:"compact"})||"-",entryRegion:mr(a),members:[]};s.set(n,_),e.push(_)}s.get(n).members.push(a)}return e.sort((a,n)=>n.members.length-a.members.length),e}function Pn(t=[]){let e=new Map;for(let s of t){let a=Nt(s),n=e.get(a)||{country:a,code:Bl(s),total:0,direct:0,relay:0,providers:new Set,regions:new Set};n.total+=1,Ye(s)==="relay"?n.relay+=1:n.direct+=1;let r=String(s.labels?.provider||"").trim().toLowerCase();r&&n.providers.add(r);let o=we(s.labels?.region,{scope:"region"});o&&n.regions.add(o),e.set(a,n)}return[...e.values()].map(s=>({...s,providers:s.providers.size,regions:s.regions.size})).sort((s,a)=>a.total-s.total||s.country.localeCompare(a.country))}function Rl(t){return!!Lt(t,{scope:"region"})}function At(t=[]){let e=t.filter(s=>Rl(s.country));return{mapped:e,unmappedCount:t.length-e.length}}function In(t=[],e){if(t.length===0)return[];if(t.length===1)return[{...t[0],x:e,y:50}];let s=18,n=(82-s)/(t.length-1);return t.map((r,o)=>({...r,x:e,y:Number((s+n*o).toFixed(2))}))}function fr(t,e){let s=t.x+(e.x-t.x)*.34,a=t.x+(e.x-t.x)*.66;return`M ${t.x} ${t.y} C ${s} ${t.y}, ${a} ${e.y}, ${e.x} ${e.y}`}function gr(t=[]){let e=Ln(t),s=t.filter(g=>Ye(g)!=="relay"),a=new Map,n=new Map,r=new Map,o=[];for(let g of e){let w=`entry:${g.entryRegion}`,E=`relay:${g.key}`,C=a.get(w)||{key:w,label:g.entryRegion,code:Pt(g.entryRegion).code,count:0,type:"entry"};C.count+=g.members.length,a.set(w,C);let f=n.get(E)||{key:E,label:g.relayLabel,code:Pt(g.relayRegion).code,count:0,type:"relay",meta:g.relayRegion||"\u672A\u6807\u8BB0\u533A\u57DF"};f.count+=g.members.length,n.set(E,f),o.push({from:w,to:E,weight:g.members.length,type:"relay"});let h=new Map;for(let D of g.members){let q=Nt(D);h.set(q,(h.get(q)||0)+1)}for(let[D,q]of h){let G=`country:${D}`,Y=r.get(G)||{key:G,label:D,code:pr(D),count:0,direct:0,relay:0,type:"country"};Y.count+=q,Y.relay+=q,r.set(G,Y),o.push({from:E,to:G,weight:q,type:"relay"})}}let _=new Map;for(let g of s){let w=mr(g),E=Nt(g),C=`${w}::${E}`;_.set(C,(_.get(C)||0)+1);let f=`entry:${w}`,h=a.get(f)||{key:f,label:w,code:Pt(w).code,count:0,type:"entry"};h.count+=1,a.set(f,h);let D=`country:${E}`,q=r.get(D)||{key:D,label:E,code:pr(E),count:0,direct:0,relay:0,type:"country"};q.count+=1,q.direct+=1,r.set(D,q)}for(let[g,w]of _){let[E,C]=g.split("::");o.push({from:`entry:${E}`,to:`country:${C}`,weight:w,type:"direct"})}let S=In([...a.values()].sort((g,w)=>w.count-g.count),14),P=In([...n.values()].sort((g,w)=>w.count-g.count),49),T=In([...r.values()].sort((g,w)=>w.count-g.count),84),I=new Map([...S,...P,...T].map(g=>[g.key,g]));return{entryNodes:S,relayNodes:P,countryNodes:T,lines:o,nodeIndex:I}}function vr(t,e=[],s=a=>a){return t?s(e.filter(a=>a.node_id===t.id)):[]}function Nn(t,e=[],s=a=>a){return t?s(e.filter(a=>a.node_id===t.id)):[]}function An(t,e=[],s=a=>a){return t?s(e.filter(a=>a.node_id===t.id)):[]}function yr(t,e=[]){return e.find(s=>s.id===t.node_id)||null}function Mn(t){return t?.title?t.title:t?.type==="init_alpine"?"\u521D\u59CB\u5316 Alpine":t?.type==="restart_service"?"\u91CD\u542F\u670D\u52A1":t?.type==="panel_enroll"?"\u540C\u6B65\u5230\u9762\u677F":t?.type==="probe_node"?t?.trigger==="bootstrap_auto_probe"?"\u81EA\u52A8\u9996\u63A2":t?.trigger==="scheduled_probe"?"\u5468\u671F\u5DE1\u68C0":t?.trigger==="manual_probe"?"\u624B\u52A8\u590D\u63A2":"\u8282\u70B9\u5065\u5EB7\u63A2\u6D4B":t?.type==="node_diagnostic"?String(t?.payload?.profile||"").toLowerCase()==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD":"\u8F7B\u91CF\u8BCA\u65AD":t?.type||"\u5E73\u53F0\u4EFB\u52A1"}function Bn(t){return t?.note?t.note:Array.isArray(t?.log_excerpt)&&t.log_excerpt.length>0?t.log_excerpt[t.log_excerpt.length-1]:"\u7B49\u5F85\u5E73\u53F0\u8C03\u5EA6\u6267\u884C\u3002"}var Rn={init_alpine:"\u521D\u59CB\u5316",probe_node:"\u5DE1\u68C0",apply_system_template:"\u5E94\u7528\u7CFB\u7EDF\u6A21\u677F",apply_system_users:"\u5E94\u7528\u8282\u70B9\u8D26\u53F7",publish_proxy_config:"\u53D1\u5E03\u534F\u8BAE\u6A21\u677F",full_stack:"\u6574\u673A\u90E8\u7F72",restart_service:"\u91CD\u542F\u670D\u52A1",panel_enroll:"\u540C\u6B65\u5230\u9762\u677F",node_diagnostic:"\u8282\u70B9\u8BCA\u65AD"};function es(t){let e=String(t?.type||"").toLowerCase();return Rn[e]||e||"\u4EFB\u52A1"}var Ol={new:"\u5F85\u6267\u884C",queued:"\u6392\u961F\u4E2D",running:"\u6267\u884C\u4E2D",success:"\u5DF2\u6210\u529F",failed:"\u5931\u8D25",partial:"\u90E8\u5206\u6210\u529F"};function Mt(t){let e=String(t||"new").toLowerCase();return Ol[e]||e}function As(t){let e=String(t||"new").toLowerCase();return e==="success"?"badge badge-active":e==="failed"?"badge badge-degraded":e==="running"?"badge badge-running":"badge badge-new"}function Ms(t){return t?.scheduled_at||t?.created_at||null}function On(t){let e=Number(t?.attempt??0);return e>0?`\u7B2C ${e} \u8F6E`:"\u5C1A\u672A\u6267\u884C"}var Bs=typeof window<"u"&&window.location?window.location.origin:"",Dl=Object.freeze({status:"missing",available:!1,bootstrap_ready:!1,source:"missing",private_key_path:null,public_key:null,note:"\u5E73\u53F0\u8FD8\u6CA1\u6709\u53EF\u7528 SSH \u79C1\u94A5\u3002",can_generate:!0}),Hl=Object.freeze({enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]});function hr(){return{...Dl}}function Dn(){return{...Hl,supported_platforms:[]}}function Ul(t={}){let e=t?.sing_box_distribution||t?.singbox_distribution||t?.distribution?.sing_box||t?.distribution||{};return e&&typeof e=="object"?e:{}}function br(t=Bs){return{request_origin:t,bootstrap_base_url:t,detected_lan_ipv4:null,detected_lan_base_url:null,source:"browser",ssh_key:hr(),sing_box_distribution:Dn(),probe_scheduler:{enabled:!1,running:!1,interval_ms:0,batch_size:0,min_probe_gap_ms:0,jitter_ms:0,next_run_at:null,last_run_at:null,last_finished_at:null,last_run_summary:null,last_error:null}}}var Hn={onBootstrapStateChange:null},ne={operatorSession:null,nodes:[],tasks:[],probes:[],diagnostics:[],operations:[],tokens:[],accessUsers:[],systemUsers:[],systemTemplates:[],proxyProfiles:[],nodeGroups:[],providers:[],configReleases:[],systemTemplateReleases:[],systemUserReleases:[],dataHealth:{sources:{}},costs:{summary:null,nodes:[],providers:[],releases:[],accessUsers:[]},metrics:{buckets:[],samples:[],failures:[],scheduler:null,autoRefresh:!0,isRefreshing:!1,isCollecting:!1,lastCollectedAt:null,lastCollectMessage:null,_refreshTimer:null},platform:br(),assetEditor:{targetNodeId:null},filters:{query:"",status:"all",provider:"",region:"",renewal:"all",expiry:"all",source:"all",accessMode:"all"},tokenConsole:{lastCreatedToken:null},taskCenter:{query:"",status:"all",type:"all",onlyActionable:!1,selectedTaskId:null,pendingActionTaskIds:new Set,operationOutputExpanded:!1,autoRefresh:!0,isRefreshing:!1,lastRefreshedAt:null,message:null},nodeDetail:{initTemplateValue:"",applyTemplateId:"",pendingAction:null,message:null},terminal:{mode:"command",title:"",command:"apk update && apk add --no-cache curl openssh bash",script_name:"Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316\uFF08\u542B sing-box \u51C6\u5907\uFF09",script_body:`#!/bin/sh
set -eu

# Alpine \u8F7B\u91CF\u8282\u70B9\u521D\u59CB\u5316\uFF08\u53EF\u91CD\u590D\u6267\u884C\uFF0C\u542B sing-box best-effort \u9884\u88C5\uFF09
export PATH="/usr/sbin:/usr/bin:/sbin:/bin:\${PATH}"

retry_command() {
  ATTEMPTS="$1"
  DELAY_SECONDS="$2"
  shift 2
  COUNT=1

  while [ "$COUNT" -le "$ATTEMPTS" ]; do
    if "$@"; then
      return 0
    fi

    if [ "$COUNT" -lt "$ATTEMPTS" ]; then
      sleep "$DELAY_SECONDS"
    fi

    COUNT=$((COUNT + 1))
  done

  return 1
}

run_with_timeout() {
  TIMEOUT_SECONDS="$1"
  shift

  if command -v timeout >/dev/null 2>&1; then
    timeout "$TIMEOUT_SECONDS" "$@"
    return $?
  fi

  if command -v busybox >/dev/null 2>&1; then
    busybox timeout "$TIMEOUT_SECONDS" "$@"
    return $?
  fi

  "$@"
}

ensure_sshd_setting() {
  KEY="$1"
  VALUE="$2"
  FILE=/etc/ssh/sshd_config

  if [ ! -f "$FILE" ]; then
    return 0
  fi

  if grep -Eq "^[#[:space:]]*$KEY[[:space:]]+" "$FILE"; then
    sed -i "s|^[#[:space:]]*$KEY[[:space:]].*|$KEY $VALUE|" "$FILE" || true
  else
    printf '%s %s\\n' "$KEY" "$VALUE" >>"$FILE"
  fi
}

install_sing_box() {
  if command -v sing-box >/dev/null 2>&1; then
    echo "[init] sing-box \u5DF2\u5B58\u5728\uFF0C\u8DF3\u8FC7\u5B89\u88C5"
    return 0
  fi

  if pgrep -x apk >/dev/null 2>&1; then
    echo "[init] \u68C0\u6D4B\u5230 apk \u6B63\u5728\u8FD0\u884C\uFF0C\u6682\u65F6\u8DF3\u8FC7 sing-box \u81EA\u52A8\u5B89\u88C5" >&2
    return 1
  fi

  rm -f /lib/apk/db/lock >/dev/null 2>&1 || true

  if run_with_timeout 60 apk add --no-cache sing-box sing-box-openrc >/dev/null 2>&1; then
    echo "[init] sing-box \u5DF2\u901A\u8FC7\u5F53\u524D\u955C\u50CF\u5B89\u88C5"
    return 0
  fi

  if run_with_timeout 60 apk add --no-cache sing-box >/dev/null 2>&1; then
    echo "[init] sing-box \u5DF2\u901A\u8FC7\u5F53\u524D\u955C\u50CF\u5B89\u88C5"
    return 0
  fi

  REPO_FILE=/tmp/airport-apk-repositories
  cat >"$REPO_FILE" <<'EOF_REPOS'
https://dl-cdn.alpinelinux.org/alpine/v3.22/main
https://dl-cdn.alpinelinux.org/alpine/v3.22/community
https://dl-cdn.alpinelinux.org/alpine/edge/main
https://dl-cdn.alpinelinux.org/alpine/edge/community
EOF_REPOS

  if ! run_with_timeout 20 apk --repositories-file "$REPO_FILE" update >/dev/null 2>&1; then
    echo "[init] sing-box \u4ED3\u5E93\u7D22\u5F15\u5237\u65B0\u5931\u8D25\uFF0C\u7EE7\u7EED\u5C1D\u8BD5\u76F4\u63A5\u5B89\u88C5" >&2
  fi

  if run_with_timeout 60 apk --repositories-file "$REPO_FILE" add --no-cache sing-box sing-box-openrc >/dev/null 2>&1; then
    echo "[init] sing-box \u5DF2\u901A\u8FC7\u5B98\u65B9\u4ED3\u5E93\u5B89\u88C5"
    return 0
  fi

  if run_with_timeout 60 apk --repositories-file "$REPO_FILE" add --no-cache sing-box >/dev/null 2>&1; then
    echo "[init] sing-box \u5DF2\u901A\u8FC7\u5B98\u65B9\u4ED3\u5E93\u5B89\u88C5"
    return 0
  fi

  echo "[init] sing-box \u5B89\u88C5\u5931\u8D25\uFF0C\u5DF2\u8DF3\u8FC7\uFF0C\u4E0D\u963B\u65AD\u6574\u4F53\u521D\u59CB\u5316" >&2
  return 1
}

ensure_sing_box_service() {
  if ! command -v sing-box >/dev/null 2>&1; then
    return 1
  fi

  install -d -m 755 /etc/sing-box /var/lib/sing-box /var/log/sing-box

  if [ ! -f /etc/sing-box/config.json ]; then
    cat >/etc/sing-box/config.json <<'EOF_SINGBOX_CONFIG'
{
  "log": {
    "level": "warn"
  },
  "outbounds": [
    {
      "type": "direct",
      "tag": "direct"
    }
  ]
}
EOF_SINGBOX_CONFIG
  fi

  if [ ! -x /etc/init.d/sing-box ]; then
    SINGBOX_BIN="$(command -v sing-box)"
    cat >/etc/init.d/sing-box <<EOF_SINGBOX_INIT
#!/sbin/openrc-run
description="sing-box service"
command="$SINGBOX_BIN"
command_args="run -c /etc/sing-box/config.json"
command_background="yes"
pidfile="/run/\${RC_SVCNAME}.pid"

depend() {
  need net
}
EOF_SINGBOX_INIT
    chmod 755 /etc/init.d/sing-box
  fi

  rc-update add sing-box default >/dev/null 2>&1 || true
  return 0
}

echo "[init] \u5F00\u59CB\u521D\u59CB\u5316"
if ! retry_command 3 2 apk update; then
  echo "[init] apk update \u5931\u8D25\uFF0C\u7EE7\u7EED\u5C1D\u8BD5\u4F7F\u7528\u73B0\u6709\u7D22\u5F15\u5B89\u88C5\u4F9D\u8D56" >&2
fi
retry_command 3 2 apk add --no-cache bash curl ca-certificates tzdata openssh iproute2 iputils bind-tools

# \u57FA\u7840\u65F6\u533A\u4E0E\u8BA1\u5212\u4EFB\u52A1
cp /usr/share/zoneinfo/Asia/Shanghai /etc/localtime || true
echo "Asia/Shanghai" > /etc/timezone || true
rc-update add crond default >/dev/null 2>&1 || true
rc-service crond start >/dev/null 2>&1 || true
mkdir -p /run/sshd /var/run/sshd
ssh-keygen -A >/dev/null 2>&1 || true
ensure_sshd_setting "AllowTcpForwarding" "yes"
ensure_sshd_setting "PermitOpen" "any"
rc-update add sshd default >/dev/null 2>&1 || true
if pgrep -x sshd >/dev/null 2>&1; then
  rc-service sshd restart >/dev/null 2>&1 || true
else
  rc-service sshd start >/dev/null 2>&1 || sshd >/dev/null 2>&1 || /usr/sbin/sshd >/dev/null 2>&1 || true
fi

# \u5E73\u53F0\u76EE\u5F55\u4E0E\u73AF\u5883\u6587\u4EF6\uFF08\u6309\u9700\u66FF\u6362\uFF09
install -d -m 755 /opt/airport/bin /opt/airport/log /etc/airport /etc/sing-box /var/lib/sing-box /var/log/sing-box
cat >/etc/airport/node.env <<'EOF'
NODE_ROLE=edge
PANEL_ENDPOINT=https://example.com
PANEL_TOKEN=replace_me
SING_BOX_CONFIG=/etc/sing-box/config.json
EOF
chmod 600 /etc/airport/node.env

# sing-box \u9884\u88C5\uFF08best effort\uFF0C\u4E0D\u963B\u65AD\u6574\u4F53\u521D\u59CB\u5316\uFF09
install_sing_box || true

if ensure_sing_box_service; then
  sing-box version >/dev/null 2>&1 || true
  echo "[init] sing-box \u5DF2\u5B8C\u6210\u9884\u88C5\u51C6\u5907"
else
  echo "[init] sing-box \u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u53EF\u540E\u7EED\u624B\u52A8\u8865\u88C5" >&2
fi

echo "[init] \u521D\u59CB\u5316\u5B8C\u6210"`,selectedNodeIds:[],activeOperationId:null,message:null,pollTimer:null,isPolling:!1,lastPolledSignature:null},nodeTerminal:{command:"uname -a && uptime",activeOperationId:null,message:null,history:[],historyIndex:-1,sessionId:null,sessionStatus:"idle",sessionTransportLabel:"\u672A\u5EFA\u7ACB\u4F1A\u8BDD",sessionTransportNote:"\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5C1D\u8BD5\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002",sessionOutput:"",sessionUpdatedAt:null,sessionClosedAt:null}};function _r(){typeof Hn.onBootstrapStateChange=="function"&&Hn.onBootstrapStateChange()}function $r(t={}){Hn.onBootstrapStateChange=t.onBootstrapStateChange||null}function rt(t,{ok:e,error:s=null,now:a=new Date}={}){let n=a.toISOString(),r=ne.dataHealth.sources[t];ne.dataHealth.sources[t]={status:e?"ok":"error",error:e?null:String(s||"unknown_error"),checked_at:n,ok_at:e?n:r?.ok_at||null}}function Rs(t){return ne.dataHealth.sources[t]||null}function Un(t){ne.tokens=qa(t),_r()}function bt(t){let e=Ul(t),s=ne.platform?.sing_box_distribution||Dn(),a=Object.prototype.hasOwnProperty.call(e,"mirror_base_url"),n=Array.isArray(e.supported_platforms)?e.supported_platforms:s.supported_platforms;ne.platform={...ne.platform,...t,ssh_key:{...ne.platform.ssh_key,...t?.ssh_key||{}},sing_box_distribution:{...Dn(),...s,...e,mirror_base_url:a?yt(e?.mirror_base_url):s.mirror_base_url||"",supported_platforms:Array.isArray(n)?[...n]:[]},probe_scheduler:{...ne.platform.probe_scheduler||{},...t?.probe_scheduler||{}},request_origin:yt(t?.request_origin)||Bs,bootstrap_base_url:yt(t?.bootstrap_base_url)||yt(ne.platform.bootstrap_base_url)||Bs,detected_lan_base_url:yt(t?.detected_lan_base_url)||null},_r()}function ts(){return yt(ne.platform?.bootstrap_base_url)||Bs}function Sr(){return`${ts()}/bootstrap.sh`}function jn(t){let e=[...ne.tokens],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Un(e)}function Fn(){return ne.tokens.find(t=>gt(t)==="active")||null}function Os(){return ne.platform?.ssh_key||hr()}function qn(){return ne.platform?.probe_scheduler||br().probe_scheduler}function jl(t){return[...t].sort((e,s)=>String(s.registered_at).localeCompare(String(e.registered_at)))}function Bt(t){ne.nodes=jl(t),ne.terminal.selectedNodeIds.length===0&&ne.nodes.length>0?ne.terminal.selectedNodeIds=ne.nodes.slice(0,Math.min(2,ne.nodes.length)).map(e=>e.id):ne.terminal.selectedNodeIds.length>0&&(ne.terminal.selectedNodeIds=ne.terminal.selectedNodeIds.filter(e=>ne.nodes.some(s=>s.id===e)))}function zn(t){return[...t].sort((e,s)=>String(s.scheduled_at||s.created_at||"").localeCompare(String(e.scheduled_at||e.created_at||"")))}function Rt(t){ne.tasks=zn(t)}function Ds(t){return[...t].sort((e,s)=>String(s.observed_at||"").localeCompare(String(e.observed_at||"")))}function _t(t){ne.probes=Ds(t)}function Hs(t){return[...t].sort((e,s)=>String(s.started_at||s.created_at||"").localeCompare(String(e.started_at||e.created_at||"")))}function Ot(t){ne.diagnostics=Hs(t)}function $t(t){ne.operations=[...t].sort((e,s)=>String(s.created_at).localeCompare(String(e.created_at))),!ne.terminal.activeOperationId&&ne.operations.length>0&&(ne.terminal.activeOperationId=ne.operations[0].id)}function Fl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Gn(t){ne.accessUsers=Fl(t)}function ql(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Vn(t){ne.systemUsers=ql(t)}function zl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Kn(t){ne.systemTemplates=zl(t)}function Gl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Wn(t){ne.proxyProfiles=Gl(t)}function Vl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Jn(t){ne.nodeGroups=Vl(t)}function Kl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Yn(t){ne.providers=Kl(t)}function ss(t){ne.costs.summary=t&&typeof t=="object"?{...t}:null}function Qn(t){ne.costs.nodes=Array.isArray(t)?[...t]:[]}function Xn(t){ne.costs.providers=Array.isArray(t)?[...t]:[]}function Zn(t){ne.costs.releases=Array.isArray(t)?[...t]:[]}function ea(t){ne.costs.accessUsers=Array.isArray(t)?[...t]:[]}function wr(t){let e=t&&typeof t=="object"?t:{};ne.metrics.buckets=Array.isArray(e.buckets)?[...e.buckets]:[],ne.metrics.samples=Array.isArray(e.samples)?[...e.samples]:[],ne.metrics.failures=Array.isArray(e.failures)?[...e.failures]:[],ne.metrics.scheduler=e.scheduler&&typeof e.scheduler=="object"?{...e.scheduler}:null}function Wl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function ta(t){ne.configReleases=Wl(t)}function Jl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function sa(t){ne.systemTemplateReleases=Jl(t)}function Yl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function na(t){ne.systemUserReleases=Yl(t)}function aa(t){let e=[...ne.nodes],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Bt(e)}function xr(t){let e=[...ne.tasks],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Rt(e)}function kr(t){let e=[...ne.diagnostics],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Ot(e)}var ia="/login.html",Ql="/api/v1/auth/session";var Xl="/api/v1/auth/logout";var Us=null,ra=0,Dt=null;function Tr(){return Date.now()}function Er(){Us=null,ra=0,Dt=null}function as(t){return t&&t.location?t:window}function Ir(t=window){let e=as(t),{pathname:s="/",search:a="",hash:n=""}=e.location||{};return`${s}${a}${n}`}function Zl(t=window){return as(t).location?.pathname===ia}function ec(t,e=window){let s=as(e);if(!t)return"/";try{let a=new URL(String(t),s.location.origin);if(a.origin!==s.location.origin)return"/";let n=`${a.pathname}${a.search}${a.hash}`||"/";return!n.startsWith("/")||n.startsWith(ia)?"/":n}catch{return"/"}}function oa(t,e=window){let s=as(e),a=new URL(ia,s.location.origin),n=ec(t||Ir(s),s);return n&&n!=="/"&&a.searchParams.set("next",n),`${a.pathname}${a.search}${a.hash}`}function Lr({nextPath:t,windowRef:e=window,replace:s=!1}={}){let a=as(e);if(Zl(a))return;let n=oa(t||Ir(a),a);if(s){a.location.replace(n);return}a.location.assign(n)}function tc(t){return!t||typeof t!="object"?null:t.operator||t.user||t.admin||t.session?.operator||null}function Cr(t){return!t||typeof t!="object"?!1:typeof t.authenticated=="boolean"?t.authenticated:typeof t.logged_in=="boolean"?t.logged_in:!!(t.session||t.operator||t.user||t.admin)}function ns({authenticated:t=!1,enabled:e=!0,reason:s="unknown",operator:a=null,payload:n={},status:r=200,message:o=""}={}){return{authenticated:t,enabled:e,reason:s,operator:a,payload:n,status:r,message:o}}function la(t){let e=t?.operator;return!e||typeof e!="object"?t?.authenticated?"\u7BA1\u7406\u5458\u4F1A\u8BDD":"\u672A\u767B\u5F55":e.display_name||e.nickname||e.name||e.username||e.email||"\u7BA1\u7406\u5458\u4F1A\u8BDD"}function St(t){return t?.code==="UNAUTHORIZED"||t?.status===401||t?.status===403}function sc(t,e){let s=new Error(e?.details?.join("\uFF0C")||e?.message||e?.error||"\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002");return s.code="UNAUTHORIZED",s.status=t.status,s.payload=e,s}async function ca(t){return t.json().catch(()=>({}))}async function nc(t=window){let e=await fetch(Ql,{headers:{accept:"application/json"},credentials:"same-origin"});if(e.status===404)return ns({authenticated:!1,enabled:!1,reason:"unavailable",status:404,message:"\u63A7\u5236\u9762\u5C1A\u672A\u542F\u7528\u767B\u5F55\u63A5\u53E3\u3002"});if(e.status===401||e.status===403)return ns({authenticated:!1,enabled:!0,reason:"unauthorized",status:e.status,message:"\u5F53\u524D\u4F1A\u8BDD\u672A\u767B\u5F55\u6216\u5DF2\u8FC7\u671F\u3002"});let s=await ca(e);return e.ok?ns({authenticated:Cr(s),enabled:!0,reason:Cr(s)?"authenticated":"unauthorized",operator:tc(s),payload:s,status:e.status,message:s?.message||""}):ns({authenticated:!1,enabled:!0,reason:"error",payload:s,status:e.status,message:s?.message||s?.error||`HTTP ${e.status}`})}async function ac({force:t=!1,windowRef:e=window}={}){return!t&&Us&&Tr()-ra<15e3?Us:(!t&&Dt||(Dt=nc(e).catch(s=>ns({authenticated:!1,enabled:!1,reason:"network_error",status:0,message:s?.message||"\u4F1A\u8BDD\u68C0\u6D4B\u5931\u8D25"})).then(s=>(Us=s,ra=Tr(),Dt=null,s))),Dt)}async function Pr({windowRef:t=window}={}){let e=await ac({force:!0,windowRef:t});return e.reason==="unauthorized"?(Lr({windowRef:t,replace:!0}),null):e}async function lt(t,e={},s={}){let{redirectOnUnauthorized:a=!0,windowRef:n=window}=s,r=await fetch(t,{credentials:"same-origin",...e});if(r.status===401||r.status===403){Er();let o=await ca(r.clone()),_=sc(r,o);throw a&&Lr({windowRef:n}),_}return r}async function Nr(){let t=await fetch(Xl,{method:"POST",headers:{accept:"application/json"},credentials:"same-origin"}),e=await ca(t);return Er(),e}var Ar=typeof window<"u"&&window.location?window.location.origin:"",rc=Object.freeze([]);function js(t){return String(t).replace(/^\/api\/v1\//,"").replace(/\//g,".")}function ic(){return{request_origin:Ar,bootstrap_base_url:Ar,detected_lan_ipv4:null,detected_lan_base_url:null,source:"browser",ssh_key:{status:"missing",available:!1,bootstrap_ready:!1,source:"missing",private_key_path:null,public_key:null,note:"\u5E73\u53F0\u8FD8\u6CA1\u6709\u53EF\u7528 SSH \u79C1\u94A5\u3002",can_generate:!0},sing_box_distribution:{enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]},probe_scheduler:{enabled:!1,running:!1,interval_ms:0,batch_size:0,min_probe_gap_ms:0,jitter_ms:0,next_run_at:null,last_run_at:null,last_finished_at:null,last_run_summary:null,last_error:null}}}async function Ae(t){let e=js(t);try{let s=await lt(t);if(!s.ok)throw new Error(`HTTP ${s.status}`);let a=await s.json();if(!Array.isArray(a?.items))throw new Error(`HTTP ${s.status} \u54CD\u5E94\u7F3A\u5C11 items \u6570\u7EC4`);return rt(e,{ok:!0}),a.items}catch(s){if(St(s))throw s;return rt(e,{ok:!1,error:s?.message}),rc}}async function xe(t,e={}){let s=await lt(t,e),a=await s.json().catch(()=>({}));if(!s.ok){let n=new Error(a?.details?.join("\uFF0C")||a?.message||`HTTP ${s.status}`);throw n.payload=a,n.status=s.status,n}return a}function Be(t,e="POST"){return{method:e,headers:{"content-type":"application/json"},body:JSON.stringify(t)}}function He(t,e=[]){for(let s of e)if(t&&t[s])return t[s];return null}function Fs(){return Ae("/api/v1/nodes")}function qs(){return Ae("/api/v1/tasks")}function zs(){return Ae("/api/v1/probes")}function Mr(){return Ae("/api/v1/diagnostics")}function da(){return Ae("/api/v1/operations")}function oc(){return Ae("/api/v1/bootstrap-tokens")}function Br(){return Ae("/api/v1/access-users")}function Rr(){return Ae("/api/v1/system-users")}function Or(){return Ae("/api/v1/system-templates")}function Dr(){return Ae("/api/v1/proxy-profiles")}function Hr(){return Ae("/api/v1/node-groups")}function Ur(){return Ae("/api/v1/providers")}function jr(){return Ae("/api/v1/config-releases")}async function Gs(){let t=js("/api/v1/costs/summary");try{let e=await lt("/api/v1/costs/summary");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!s?.summary||typeof s.summary!="object")throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 summary \u5BF9\u8C61`);return rt(t,{ok:!0}),s.summary}catch(e){if(St(e))throw e;return rt(t,{ok:!1,error:e?.message}),null}}function Fr(){return Ae("/api/v1/costs/nodes")}function qr(){return Ae("/api/v1/costs/providers")}function zr(){return Ae("/api/v1/costs/releases")}function Gr(){return Ae("/api/v1/costs/access-users")}async function lc(){let t=js("/api/v1/metrics");try{let e=await lt("/api/v1/metrics");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!Array.isArray(s?.buckets)||!Array.isArray(s?.samples))throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 buckets/samples`);return rt(t,{ok:!0}),{buckets:s.buckets,samples:s.samples,failures:Array.isArray(s.failures)?s.failures:[],scheduler:s.scheduler||null}}catch(e){if(St(e))throw e;return rt(t,{ok:!1,error:e?.message}),{buckets:[],samples:[],failures:[],scheduler:null}}}async function Vr(t=[]){return xe("/api/v1/metrics/collect",Be({node_ids:t}))}function Kr(){return Ae("/api/v1/system-template-releases")}function Wr(){return Ae("/api/v1/system-user-releases")}async function Vs(){let t=js("/api/v1/platform-context");try{let e=await lt("/api/v1/platform-context");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!s?.probe_scheduler)throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 probe_scheduler`);return rt(t,{ok:!0}),s}catch(e){if(St(e))throw e;return rt(t,{ok:!1,error:e?.message}),ic()}}async function Ze(){let[t,e,s,a,n,r,o,_,S,P,T,I,g,w,E,C,f,h,D,q]=await Promise.all([Fs(),qs(),zs(),Mr(),da(),Br(),Rr(),Or(),Dr(),Hr(),Ur(),jr(),Kr(),Wr(),Gs(),Fr(),qr(),zr(),Gr(),Vs()]);bt(q),Bt(t),Rt(e),_t(s),Ot(a),$t(n),Gn(r),Vn(o),Kn(_),Wn(S),Jn(P),Yn(T),ta(I),sa(g),na(w),ss(E),Qn(C),Xn(f),Zn(h),ea(D)}async function Jr(){let[t,e,s,a,n,r,o,_,S,P,T,I,g,w,E,C,f,h,D,q,G]=await Promise.all([Fs(),qs(),zs(),Mr(),da(),oc(),Vs(),Br(),Rr(),Or(),Dr(),Hr(),Ur(),jr(),Kr(),Wr(),Gs(),Fr(),qr(),zr(),Gr()]);bt(o),Bt(t),Rt(e),_t(s),Ot(a),$t(n),Un(r),Gn(_),Vn(S),Kn(P),Wn(T),Jn(I),Yn(g),ta(w),sa(E),na(C),ss(f),Qn(h),Xn(D),Zn(q),ea(G)}async function ua(){ne.metrics.isRefreshing=!0;try{wr(await lc())}finally{ne.metrics.isRefreshing=!1}}async function Yr(){let t=await da();$t(t)}async function Qr(t,e={}){return xe(`/api/v1/nodes/${encodeURIComponent(t)}/diagnostics`,Be(e))}async function Xr(t){let e=await xe("/api/v1/access-users",Be(t));return He(e,["access_user","user","item"])||e}async function Zr(t,e){let s=await xe(`/api/v1/access-users/${encodeURIComponent(t)}`,Be(e,"PATCH"));return He(s,["access_user","user","item"])||s}async function ei(t){return xe(`/api/v1/access-users/${encodeURIComponent(t)}`,{method:"DELETE"})}async function ti(t){return xe(`/api/v1/access-users/${encodeURIComponent(t)}/share`)}async function si(t){return xe(`/api/v1/access-users/${encodeURIComponent(t)}/share-token/regenerate`,{method:"POST"})}async function ni(t){let e=await xe("/api/v1/proxy-profiles",Be(t));return He(e,["proxy_profile","profile","item"])||e}async function ai(t,e){let s=await xe(`/api/v1/proxy-profiles/${encodeURIComponent(t)}`,Be(e,"PATCH"));return He(s,["proxy_profile","profile","item"])||s}async function ri(t){return xe(`/api/v1/proxy-profiles/${encodeURIComponent(t)}`,{method:"DELETE"})}async function ii(t){let e=await xe("/api/v1/system-users",Be(t));return He(e,["system_user","user","item"])||e}async function oi(t,e){let s=await xe(`/api/v1/system-users/${encodeURIComponent(t)}`,Be(e,"PATCH"));return He(s,["system_user","user","item"])||s}async function li(t){return xe(`/api/v1/system-users/${encodeURIComponent(t)}`,{method:"DELETE"})}async function ci(t){let e=await xe("/api/v1/system-templates",Be(t));return He(e,["system_template","template","item"])||e}async function di(t,e){let s=await xe(`/api/v1/system-templates/${encodeURIComponent(t)}`,Be(e,"PATCH"));return He(s,["system_template","template","item"])||s}async function ui(t){return xe(`/api/v1/system-templates/${encodeURIComponent(t)}`,{method:"DELETE"})}async function pi(t){let e=await xe("/api/v1/node-groups",Be(t));return He(e,["node_group","group","item"])||e}async function mi(t){let e=await xe("/api/v1/providers",Be(t));return He(e,["provider","item"])||e}async function fi(t,e){let s=await xe(`/api/v1/providers/${encodeURIComponent(t)}`,Be(e,"PATCH"));return He(s,["provider","item"])||s}async function gi(t){return xe(`/api/v1/providers/${encodeURIComponent(t)}`,{method:"DELETE"})}async function vi(t,e){let s=await xe(`/api/v1/node-groups/${encodeURIComponent(t)}`,Be(e,"PATCH"));return He(s,["node_group","group","item"])||s}async function yi(t){return xe(`/api/v1/node-groups/${encodeURIComponent(t)}`,{method:"DELETE"})}async function hi(t){let e=await xe("/api/v1/config-releases",Be(t));return{release:He(e,["config_release","release","item"])||e.release||e,task:e.task||null,operation:e.operation||null}}async function bi(t,e={}){let s=await xe(`/api/v1/config-releases/${encodeURIComponent(t)}/rollback`,Be(e));return{release:He(s,["config_release","release","item"])||s.release||s,operation:s.operation||null}}async function _i(t){let e=await xe("/api/v1/system-users/apply",Be(t));return{release:He(e,["system_user_release","release","item"])||e.release||e,operation:e.operation||null}}async function $i(t){let e=await xe("/api/v1/system-templates/apply",Be(t));return{release:He(e,["system_template_release","release","item"])||e.release||e,operation:e.operation||null}}async function Si(t){let e=await xe(`/api/v1/proxy-profiles/${encodeURIComponent(t)}/clone`,{method:"POST"});return He(e,["proxy_profile","profile","item"])||e}function wi(t){let{appState:e,documentRef:s=document,fetchImpl:a=fetch,getCurrentNode:n,getDiagnosticsForNode:r=()=>[],getNodeDisplayName:o,getNodeShellAutoLaunchHandled:_=()=>!1,nodeShellHref:S,page:P,refreshRuntimeData:T,runNodeDiagnostic:I,renderCurrentContent:g,setNodeShellAutoLaunchHandled:w=()=>{},setDiagnostics:E,setOperations:C,setProbes:f,sortDiagnostics:h=b=>b,statusText:D,upsertDiagnostic:q,upsertNode:G,upsertTask:Y,windowRef:se=window}=t,te=null;function X(){te&&(se.clearTimeout(te),te=null)}function Z(b){return r(b,e.diagnostics,h)}function re(b){return Z(b).some(v=>["queued","running"].includes(String(v?.status||"").toLowerCase()))}function H(b,v=60){X(),!(v<=0)&&(te=se.setTimeout(async()=>{if(!e.nodes.find(z=>z.id===b)){X();return}await T(),g();let B=e.nodes.find(z=>z.id===b);B&&re(B)?H(b,v-1):X()},5e3))}async function $(b,v={}){let N=e.nodes.find(M=>M.id===b);if(!N)return me("\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u5DF2\u5220\u9664\u3002",{tone:"warn"}),!1;let B="";try{let M=await a(`/api/v1/nodes/${encodeURIComponent(b)}/impact`);if(M.ok){let R=await M.json(),i=R?.cascade||{},l=[];(i.relay_used_by||[]).length>0&&l.push(`\u26A0 ${i.relay_used_by.length} \u53F0\u8282\u70B9\u7ECF\u5B83\u4E2D\u8F6C\uFF08\u5220\u9664\u540E\u8FD9\u4E9B\u8282\u70B9\u7684 relay \u914D\u7F6E\u4F1A\u88AB\u89E3\u7ED1\uFF09`),(i.groups||[]).length>0&&l.push(`\u5C5E\u4E8E\u5206\u7EC4\uFF1A${i.groups.join("\u3001")}`),l.push(`\u8FDE\u5E26\u6E05\u7406\uFF1A\u63A2\u6D4B ${i.probes??0} \u6761\u3001\u4EFB\u52A1 ${i.tasks??0} \u6761\u3001\u8BCA\u65AD ${i.diagnostics??0} \u6761\u3001\u64CD\u4F5C\u8BB0\u5F55 ${i.operations??0} \u6761`),(i.bootstrap_tokens_last_used||0)>0&&l.push(`\u5F15\u7528\u5B83\u7684\u6CE8\u518C\u4EE4\u724C ${i.bootstrap_tokens_last_used} \u4E2A\uFF08\u5F15\u7528\u4F1A\u88AB\u6E05\u9664\uFF09`);let p=R?.warnings?.proxy_profiles||[],u="";p.length>0&&(u=`

\u26A0 \u6CE8\u610F\uFF1A\u6709 ${p.length} \u6761\u534F\u8BAE\u7EBF\u8DEF\u7684\u540D\u79F0/\u5907\u6CE8\u63D0\u5230\u8FD9\u53F0\u673A\u5668\uFF08${p.map(O=>O.name).join("\u3001")}\uFF09\uFF0C\u5B83\u4EEC\u4E0D\u4F1A\u968F\u8282\u70B9\u5220\u9664\u2014\u2014\u8BF7\u624B\u52A8\u786E\u8BA4\u662F\u5426\u4E5F\u8981\u4E0B\u7EBF\u3002`),B=`

${l.join("\uFF1B")}\u3002${u}`}}catch{}if(!await Ce({title:"\u5220\u9664\u8282\u70B9",message:`\u786E\u5B9A\u5220\u9664\u8282\u70B9 ${o(N)} \u5417\uFF1F\u8FD9\u4F1A\u540C\u65F6\u79FB\u9664\u8BE5\u8282\u70B9\u7684\u63A2\u6D4B\u8BB0\u5F55\u3001\u4EFB\u52A1\u8BB0\u5F55\u3001\u5173\u8054\u7EC8\u7AEF\u4F1A\u8BDD\uFF0C\u4EE5\u53CA\u76F8\u5173\u6267\u884C\u5386\u53F2\u4E2D\u7684\u8BE5\u8282\u70B9\u6761\u76EE\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002${B}`,danger:!0}))return!1;try{let M=await a(`/api/v1/nodes/${encodeURIComponent(b)}`,{method:"DELETE"}),R=await M.json();if(!M.ok)throw new Error(R.details?.join("\uFF0C")||R.message||"\u5220\u9664\u5931\u8D25");return v.redirectOnSuccess?(se.location.href="/nodes.html",!0):(await T(),g(),me("\u8282\u70B9\u5DF2\u5220\u9664\uFF0C\u5217\u8868\u4E0E\u5173\u8054\u8BB0\u5F55\u5DF2\u540C\u6B65\u66F4\u65B0\u3002",{tone:"ok"}),!0)}catch(M){return me(M instanceof Error?M.message:"\u5220\u9664\u5931\u8D25",{tone:"danger"}),!1}}function A(){let b=s.getElementById("delete-node");b&&P==="node-detail"&&(b.onclick=async()=>{let v=n(e.nodes);if(!v){me("\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u3002",{tone:"warn"});return}let N=b.textContent;b.disabled=!0,b.textContent="\u5220\u9664\u4E2D...",await $(v.id,{redirectOnSuccess:!0})||(b.disabled=!1,b.textContent=N)}),s.querySelectorAll("[data-delete-node]").forEach(v=>{v.onclick=async()=>{let N=v.getAttribute("data-delete-node");if(!N)return;let B=v.textContent;v.disabled=!0,v.textContent="\u5220\u9664\u4E2D...",await $(N,{redirectOnSuccess:!1})||(v.disabled=!1,v.textContent=B)}})}function d(){return(!e.nodeDetail||typeof e.nodeDetail!="object")&&(e.nodeDetail={initTemplateValue:"",applyTemplateId:"",pendingAction:null,message:null}),e.nodeDetail}function c(b){let v=String(b||"").trim()||"alpine-base";if(v.startsWith("system-template:")){let N=v.slice(16).trim();return N?{system_template_id:N}:{template:"alpine-base"}}return{template:v}}function m(){if(P!=="node-detail")return;let b=n(e.nodes),v=s.getElementById("open-node-shell-shortcut"),N=s.getElementById("probe-node"),B=s.getElementById("run-light-diagnostic"),z=s.getElementById("run-deep-diagnostic"),M=s.getElementById("node-init-template-select"),R=s.getElementById("node-apply-template-select"),i=s.getElementById("run-node-init-template"),l=s.getElementById("run-node-apply-template"),p=s.getElementById("delete-node"),u=d();if(!b)return;re(b)?H(b.id):X();let O=(U={})=>{se.location.href=S(b.id,{autoOpen:U.autoOpen!==!1})};v?.addEventListener("click",()=>{O({autoOpen:!0})}),M?.addEventListener("change",U=>{u.initTemplateValue=String(U.currentTarget.value||"").trim(),u.message=null,g()}),R?.addEventListener("change",U=>{u.applyTemplateId=String(U.currentTarget.value||"").trim(),u.message=null,g()});let K=new URLSearchParams(se.location.search);if(K.get("focus")==="shell"&&!_()){w(!0),O({autoOpen:K.get("auto_open_shell")==="1"});let U=new URL(se.location.href);U.searchParams.delete("focus"),U.searchParams.delete("auto_open_shell"),se.history.replaceState({},"",`${U.pathname}${U.search}${U.hash}`)}N?.addEventListener("click",async()=>{let U=N.textContent;N.disabled=!0,N.textContent="\u63A2\u6D4B\u4E2D...";try{let x=await a(`/api/v1/nodes/${encodeURIComponent(b.id)}/probe`,{method:"POST"}),L=await x.json();if(!x.ok)throw new Error(L.details?.join("\uFF0C")||L.message||"\u63A2\u6D4B\u5931\u8D25");L.node&&G(L.node),L.task&&Y(L.task),L.probe?f([L.probe,...e.probes.filter(y=>y.id!==L.probe.id)]):await T(),g(),me(L.summary||`\u624B\u52A8\u590D\u63A2\u5B8C\u6210\uFF1A${D(L.node?.status)} / \u5065\u5EB7\u5206 ${L.node?.health_score??"-"}`,{tone:"ok"})}catch(x){N.disabled=!1,N.textContent=U,me(x instanceof Error?x.message:"\u63A2\u6D4B\u5931\u8D25",{tone:"danger"})}});let W=(U,x)=>{U?.addEventListener("click",async()=>{let L=U.textContent;U.disabled=!0,U.textContent=x==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u4E2D...":"\u8F7B\u91CF\u8BCA\u65AD\u4E2D...";try{let y=await I(b.id,{profile:x});y.task&&Y(y.task),y.diagnostic&&(q(y.diagnostic),E([y.diagnostic,...e.diagnostics.filter(j=>j.id!==y.diagnostic.id)])),g(),H(b.id),me(x==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u5DF2\u63D0\u4EA4\uFF0C\u63A7\u5236\u9762\u4F1A\u5148\u505A\u8D44\u6E90\u4FDD\u62A4\u9884\u68C0\uFF0C\u518D\u5C1D\u8BD5\u751F\u6210\u7F51\u7EDC\u8D28\u91CF\u62A5\u544A\u3002":"\u8F7B\u91CF\u8BCA\u65AD\u5DF2\u63D0\u4EA4\uFF0C\u63A7\u5236\u9762\u4F1A\u5C1D\u8BD5\u751F\u6210\u786C\u4EF6\u548C IP \u8D28\u91CF\u62A5\u544A\u3002",{tone:"ok"})}catch(y){U.disabled=!1,U.textContent=L,me(y instanceof Error?y.message:"\u8BCA\u65AD\u63D0\u4EA4\u5931\u8D25",{tone:"danger"})}})};W(B,"light"),W(z,"deep"),s.querySelectorAll("[data-node-detail-command]").forEach(U=>{U.addEventListener("click",()=>{let x=U.getAttribute("data-node-detail-command");if(x){if(x==="open-shell"){v?.click();return}if(x==="probe"){N?.click();return}if(x==="retry-init"){i?.click();return}if(x==="edit-asset"){s.querySelector(`[data-open-asset-modal="${b.id}"]`)?.click();return}x==="delete"&&p?.click()}})}),i?.addEventListener("click",async()=>{let U=String(M?.value||u.initTemplateValue||"alpine-base").trim()||"alpine-base",x=String(M?.selectedOptions?.[0]?.textContent||U).trim()||U;u.initTemplateValue=U,u.pendingAction="init",u.message=null,g();try{let L=await a(`/api/v1/nodes/${encodeURIComponent(b.id)}/init`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(c(U))}),y=await L.json();if(!L.ok)throw new Error(y.details?.join("\uFF0C")||y.message||"\u91CD\u65B0\u521D\u59CB\u5316\u5931\u8D25");await T(),u.pendingAction=null,u.message={type:"success",text:`${x} \u5DF2\u5F00\u59CB\u6267\u884C\uFF0C\u5F53\u524D\u4EFB\u52A1\u72B6\u6001\uFF1A${D(y.task?.status||y.node?.status)}`},g()}catch(L){u.pendingAction=null,u.message={type:"error",text:L instanceof Error?L.message:"\u91CD\u65B0\u521D\u59CB\u5316\u5931\u8D25"},g()}}),l?.addEventListener("click",async()=>{let U=String(R?.value||u.applyTemplateId||"").trim();if(!U){u.message={type:"error",text:"\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u53EF\u4E0B\u53D1\u7684\u7CFB\u7EDF\u6A21\u677F\u3002"},g();return}let x=String(R?.selectedOptions?.[0]?.textContent||U).trim()||U;u.applyTemplateId=U,u.pendingAction="apply",u.message=null,g();try{let L=await a("/api/v1/system-templates/apply",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({template_id:U,node_ids:[b.id],title:`${o(b)} \xB7 ${x}`})}),y=await L.json();if(!L.ok)throw new Error(y.details?.join("\uFF0C")||y.message||"\u6A21\u677F\u4E0B\u53D1\u5931\u8D25");await T(),u.pendingAction=null,u.message={type:"success",text:`${x} \u5DF2\u5F00\u59CB\u4E0B\u53D1${y.operation?.id?`\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${y.operation.id}`:"\u3002"}`},g()}catch(L){u.pendingAction=null,u.message={type:"error",text:L instanceof Error?L.message:"\u6A21\u677F\u4E0B\u53D1\u5931\u8D25"},g()}})}return{deleteManagedNode:$,setupNodeDeleteActions:A,setupNodeDetailActions:m}}var cc=new Intl.NumberFormat("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});function dc(t){return Array.isArray(t?.totals_by_currency)?t.totals_by_currency:Array.isArray(t?.estimated_totals_by_currency)?t.estimated_totals_by_currency:Number.isFinite(Number(t?.total_monthly_cost))?[{currency:String(t?.effective_currency||t?.currency||"").trim(),amount:Number(t.total_monthly_cost)}]:Number.isFinite(Number(t?.estimated_monthly_cost))?[{currency:String(t?.currency||"").trim(),amount:Number(t.estimated_monthly_cost)}]:Array.isArray(t)?t:[]}function Re(t,e="\u5F85\u8865"){let s=dc(t).map(a=>{let n=Number(a?.amount),r=String(a?.currency||"").trim();return!Number.isFinite(n)||!r?null:`${r} ${cc.format(n)}`}).filter(Boolean);return s.length>0?s.join(" / "):e}function rs(t,e="\u5F85\u8865"){switch(String(t||"").trim().toLowerCase()){case"ok":return"\u5DF2\u5C31\u7EEA";case"incomplete":return"\u6210\u672C\u7F3A\u5931";case"unlinked_provider":return"\u672A\u7ED1\u5B9A\u5382\u5546";case"invalid_cycle":return"\u5468\u671F\u5F02\u5E38";case"invalid_once_amortization":return"\u6298\u65E7\u7F3A\u5931";default:return e}}function Ks(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.provider_id===e)||null}function xi(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.release_id===e)||null}function pa(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.access_user_id===e)||null}function ki(t={}){let{daysUntil:e,escapeHtml:s,formatAccessMode:a,formatDate:n,formatExpiryCountdown:r,formatProbeCapability:o,formatProbeLatencyBreakdown:_,formatProbeLongSummary:S,formatProbeStageCompact:P,formatProbeSummary:T,formatNodeStatusProbeSummary:I,formatProbeType:g,formatRelativeTime:w,formatRenewal:E,formatRouteSummary:C,formatTraffic:f,getAccessMode:h,getExpiryTone:D,getLatestProbeForNode:q,getNodeCountry:G,getNodeCostSnapshot:Y,getNodeDisplayName:se,getProbeSchedulerState:te,getRouteNodes:X,nodeDetailHref:Z,nodeShellHref:re,renderNodeConfigurationCell:H,renderPublicIpCell:$,statusClassName:A,statusText:d}=t;function c(M){let R=q(M),i=typeof te=="function"?te():null,l=lr(M),p=R&&typeof I=="function"?I(R):R?T(R):"\u5F85\u9996\u68C0",u=typeof _=="function"?_(R):"",O=R?.observed_at?w(R.observed_at):M.last_probe_at?w(M.last_probe_at):"\u5C1A\u672A\u63A2\u6D4B",K=String(M?.status||"new").toLowerCase(),W=!!i?.enabled,U=W&&["active","degraded","failed"].includes(K)&&M.last_probe_at&&Number.isFinite(Number(i?.interval_ms))?new Date(Date.parse(M.last_probe_at)+Number(i.interval_ms)).toISOString():null;return`
      <div class="cell-hover-card status-cell-card">
        <div class="status-cell-compact">
          <span class="${A(M.status)}">${d(M.status)}</span>
          ${l?`<span class="status-layer-alert">${s(l)}</span>`:""}
          <span class="status-subline">${s(p)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title-row">
            <div class="cell-hover-title">\u6700\u8FD1\u63A2\u6D4B</div>
            <span class="${A(M.status)}">${d(M.status)}</span>
          </div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u63A2\u6D4B\u7C7B\u578B</span>
              <strong>${s(R?g(R):"\u6682\u65E0\u8BB0\u5F55")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5DE1\u68C0\u72B6\u6001</span>
              <strong>${s(o(R))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5206\u5C42\u53D6\u8BC1</span>
              <strong>${s(Ls(M)||"\u6682\u65E0\u5206\u5C42\u8BB0\u5F55")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u9636\u6BB5\u6458\u8981</span>
              <strong>${s(P(R))}</strong>
            </div>
            ${u?`
                  <div class="cell-hover-row">
                    <span>\u5EF6\u8FDF\u62C6\u5206</span>
                    <strong>${s(u)}</strong>
                  </div>
                `:""}
            <div class="cell-hover-row">
              <span>\u8BE6\u7EC6\u8BF4\u660E</span>
              <strong>${s(S(R))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6700\u8FD1\u65F6\u95F4</span>
              <strong>${s(O)}</strong>
            </div>
            ${W?`
                  <div class="cell-hover-row">
                    <span>\u5DE1\u68C0\u8C03\u5EA6</span>
                    <strong>${s(i.running?"\u672C\u8F6E\u6267\u884C\u4E2D":"\u5DF2\u5F00\u542F")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u4E0B\u4E00\u8F6E\u9884\u8BA1</span>
                    <strong>${s(U?w(U):i.next_run_at?w(i.next_run_at):"\u7B49\u5F85\u8C03\u5EA6")}</strong>
                  </div>
                `:""}
          </div>
        </div>
      </div>
    `}function m(M,R={}){let i=R.variant||"ledger",l=M.labels?.provider||"\u672A\u6807\u8BB0",p=Le(M.labels?.region,{scope:"region",style:"compact"}),u=a(h(M)),O=i==="preview"?`${l} / ${p} \xB7 ${u}`:M.id;return`
      <div class="node-meta">
        <a class="node-name" href="/node.html?id=${encodeURIComponent(M.id)}">${s(se(M))}</a>
        <span class="node-id ${i==="preview"?"":"mono"}">${s(O)}</span>
      </div>
    `}function b(M){let R=M.labels?.provider||"\u672A\u6807\u8BB0\u5382\u5546",i=Le(M.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0\u56FD\u5BB6"}),l=a(h(M)),p=G(M),u=C(M,X()),O=M?.facts?.public_ipv4||"-",K=M?.facts?.public_ipv6||"-",W=M?.facts?.private_ipv4||"-",U=v(M);return`
      <div class="cell-hover-card placement-cell-card">
        <div class="node-meta node-meta-placement">
          <span class="node-name">${s(R)}</span>
          <span class="node-id">${s(`${i} \xB7 ${l}`)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u63A5\u5165\u5F52\u5C5E</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u4E91\u5382\u5546</span>
              <strong>${s(R)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6807\u7B7E\u56FD\u5BB6</span>
              <strong>${s(i)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u843D\u5730\u56FD\u5BB6</span>
              <strong>${s(p)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u63A5\u5165\u65B9\u5F0F</span>
              <strong>${s(l)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u94FE\u8DEF\u6458\u8981</span>
              <strong>${s(u)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u516C\u7F51 IPv4</span>
              <strong class="mono">${s(O)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u516C\u7F51 IPv6</span>
              <strong class="mono">${s(K)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5185\u7F51 IPv4</span>
              <strong class="mono">${s(W)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u914D\u7F6E\u6458\u8981</span>
              <strong>${s(U)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function v(M){let R=M?.facts?.cpu_cores?`${M.facts.cpu_cores}C`:null,i=Number.isFinite(Number(M?.facts?.memory_mb))&&Number(M.facts.memory_mb)>0?`${Math.round(Number(M.facts.memory_mb)/1024)}G`:null,l=Number.isFinite(Number(M?.facts?.disk_gb))&&Number(M.facts.disk_gb)>0?`${Math.round(Number(M.facts.disk_gb))}G`:null;return[R,i,l].filter(Boolean).join(" / ")||"\u5F85\u8865\u914D\u7F6E"}function N(M,R={}){let i=R.compact??!1,l=e(M.commercial?.expires_at),p=D(l),u=r(l),O=E(M.commercial?.auto_renew),K=M.commercial?.bandwidth_mbps?`${M.commercial.bandwidth_mbps} Mbps`:"\u672A\u8BB0\u5F55",W=f(M.commercial?.traffic_used_gb,M.commercial?.traffic_quota_gb),U=typeof Y=="function"?Y(M.id):null,x=U?Re(U,U.problems?.[0]||"\u5F85\u8865"):"\u5F85\u8865",L=rs(U?.cost_status),y=i?O:[O,K].filter(Boolean).join(" \xB7 ");return`
      <div class="cell-hover-card asset-cell-card">
        <div class="asset-cell-inline">
          <span class="asset-expiry-pill tone-${p}">${s(u)}</span>
          <span class="asset-inline-note">${s([y,`\u6708\u6210\u672C ${x}`].filter(Boolean).join(" \xB7 "))}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u8D44\u4EA7\u4FE1\u606F</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u5230\u671F\u65E5\u671F</span>
              <strong>${s(n(M.commercial?.expires_at))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5269\u4F59\u65F6\u95F4</span>
              <strong>${s(u)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u7EED\u8D39\u65B9\u5F0F</span>
              <strong>${s(O)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5E26\u5BBD</span>
              <strong>${s(K)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6D41\u91CF</span>
              <strong>${s(W)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6708\u6210\u672C</span>
              <strong>${s(x)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6210\u672C\u72B6\u6001</span>
              <strong>${s(L)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function B(M,R={}){return`
      <div class="table-actions node-table-actions">
        <a class="table-action-primary table-action-shell" href="${re(M.id)}">\u6253\u5F00\u7EC8\u7AEF</a>
        <a class="table-action-inline" href="${Z(M.id)}">\u8BE6\u60C5</a>
        ${R.allowDelete?`
              <details class="node-row-menu node-table-action-menu">
                <summary class="table-action-pill node-table-action-more" aria-label="\u66F4\u591A\u8282\u70B9\u64CD\u4F5C" title="\u66F4\u591A\u64CD\u4F5C">\u22EF</summary>
                <div class="node-row-menu-panel" role="menu" aria-label="\u8282\u70B9\u64CD\u4F5C">
                  <button class="node-row-menu-item danger" type="button" role="menuitem" data-delete-node="${s(M.id)}">\u5220\u9664</button>
                </div>
              </details>
            `:""}
      </div>
    `}function z(M,R={}){let i=R.variant||"ledger",l=R.showPlacement??i!=="preview",p=i==="preview",u=p?`
            <colgroup>
              <col style="width:22%">
              <col style="width:18%">
              <col style="width:18%">
              <col style="width:14%">
              <col style="width:16%">
              <col style="width:12%">
            </colgroup>
          `:`
            <colgroup>
              <col style="width:20%">
              <col style="width:16%">
              <col style="width:26%">
              <col style="width:20%">
              <col style="width:18%">
            </colgroup>
          `,O=M.map(K=>p?`
              <tr>
                <td>${m(K,{variant:i})}</td>
                <td>${c(K)}</td>
                ${l?`<td>${b(K)}</td>`:""}
                <td>${$(K)}</td>
                <td>${H(K)}</td>
                <td>${N(K,{compact:!0})}</td>
                <td>${B(K,{variant:i,allowDelete:R.allowDelete})}</td>
              </tr>
            `:`
              <tr>
                <td>${m(K,{variant:i})}</td>
                <td>${c(K)}</td>
                <td>${b(K)}</td>
                <td>${N(K)}</td>
                <td>${B(K,{variant:i,allowDelete:R.allowDelete})}</td>
              </tr>
            `).join("");return`
      <div class="table-shell">
        <table class="list-table ${i==="preview"?"list-table-preview":"list-table-ledger"}">
          ${u}
          <thead>
            <tr>
              <th>\u8282\u70B9</th>
              <th>\u72B6\u6001</th>
              ${p?`${l?"<th>\u5F52\u5C5E</th>":""}<th>\u516C\u7F51\u5730\u5740</th><th>\u914D\u7F6E</th><th>\u8D44\u4EA7</th>`:"<th>\u5F52\u5C5E\u4E0E\u63A5\u5165</th><th>\u8D44\u4EA7</th>"}
              <th>\u64CD\u4F5C</th>
            </tr>
          </thead>
          <tbody>${O}</tbody>
        </table>
      </div>
    `}return{nodeTable:z,renderNodeAssetCell:N,renderNodeIdentityCell:m,renderNodePlacementCell:b,renderNodeStatusCell:c,renderNodeTableActions:B}}function Ti(t={}){let{getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:a}=t;function n(o,_,S){o.some(P=>P.title===_)||o.push({title:_,description:S})}function r(o,_,S){let P=[],T=S.find(E=>E.type==="init_alpine")||null,I=a(s(_)?.skipped_reason||_?.reason_code||_?.error_message),g=o?.management?.access_mode||e(o),w=!o.commercial?.expires_at||o.commercial?.bandwidth_mbps==null||o.commercial?.traffic_quota_gb==null;return _||n(P,o.source==="bootstrap"?"\u7B49\u5F85\u81EA\u52A8\u9996\u63A2":"\u6267\u884C\u9996\u6B21\u63A2\u6D4B",o.source==="bootstrap"?"\u8282\u70B9\u5B8C\u6210 bootstrap \u540E\uFF0C\u5E73\u53F0\u4F1A\u81EA\u52A8\u8865\u4E00\u8F6E\u9996\u63A2\uFF1B\u5982\u679C\u8FDF\u8FDF\u6CA1\u6709\u7ED3\u679C\uFF0C\u518D\u624B\u52A8\u8865\u8DD1\u3002":"\u5148\u8DD1\u4E00\u8F6E\u771F\u5B9E\u63A2\u6D4B\uFF0C\u628A\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u548C\u4E0A\u6E38\u72B6\u6001\u786E\u8BA4\u4E0B\u6765\u3002"),_?.business_ready===!1&&n(P,"\u68C0\u67E5\u4E1A\u52A1\u5165\u53E3","\u7BA1\u7406\u94FE\u8DEF\u53EF\u80FD\u5DF2\u7ECF\u6062\u590D\uFF0C\u4F46\u5F53\u524D\u4E1A\u52A1\u5165\u53E3\u4ECD\u4E0D\u53EF\u8FBE\uFF0C\u5EFA\u8BAE\u4F18\u5148\u6392\u67E5\u5165\u53E3\u5730\u5740\u3001\u5165\u53E3\u7AEF\u53E3\u4E0E\u53D1\u5E03\u72B6\u6001\u3002"),_?.relay_upstream_ready===!1&&n(P,"\u68C0\u67E5\u5165\u53E3\u5230\u843D\u5730\u94FE\u8DEF","\u5F53\u524D relay \u5165\u53E3\u5230\u843D\u5730\u4E0A\u6E38\u94FE\u8DEF\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u6838\u5BF9\u5165\u53E3\u673A\u51FA\u53E3\u3001IPv6 \u53EF\u8FBE\u6027\u4E0E\u843D\u5730\u7AEF\u76D1\u542C\u72B6\u6001\u3002"),(I==="platform_ssh_key_missing"||I==="platform_ssh_key_invalid")&&n(P,"\u914D\u7F6E\u5E73\u53F0 SSH \u79C1\u94A5","\u5F53\u524D\u53EA\u80FD\u786E\u8BA4\u7AEF\u53E3\u53EF\u8FBE\uFF0C\u8FD8\u6CA1\u6709\u529E\u6CD5\u5B8C\u6210\u771F\u5B9E SSH \u63A5\u7BA1\u9A8C\u8BC1\u3002"),I==="ssh_permission_denied"&&n(P,"\u91CD\u65B0\u5199\u5165\u5E73\u53F0\u516C\u94A5","\u8282\u70B9\u80FD\u8FDE\u901A\uFF0C\u4F46\u5E73\u53F0\u516C\u94A5\u5C1A\u672A\u88AB\u5F53\u524D SSH \u7528\u6237\u63A5\u53D7\uFF0C\u5EFA\u8BAE\u91CD\u65B0\u8DD1 bootstrap \u6216\u8865\u5199 authorized_keys\u3002"),["tcp_connection_refused","tcp_timeout","tcp_host_unreachable","tcp_network_unreachable"].includes(I)&&n(P,"\u68C0\u67E5 SSH \u670D\u52A1","\u5148\u786E\u8BA4\u8282\u70B9 SSH \u76D1\u542C\u662F\u5426\u6B63\u5E38\uFF0C\u518D\u7EE7\u7EED\u521D\u59CB\u5316\u6216\u4E0B\u53D1\u6279\u91CF\u547D\u4EE4\u3002"),["ssh_timeout","ssh_no_route","ssh_connection_closed"].includes(I)&&g==="relay"&&n(P,"\u68C0\u67E5\u7BA1\u7406\u4E2D\u8F6C",o?.management?.proxy_host?"\u5F53\u524D\u8282\u70B9\u9700\u8981\u7ECF SSH \u4EE3\u7406\u63A5\u5165\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u4EE3\u7406\u4E3B\u673A\u5230\u76EE\u6807\u8282\u70B9\u4E4B\u95F4\u7684\u7BA1\u7406\u94FE\u8DEF\u662F\u5426\u7A33\u5B9A\u3002":"\u5F53\u524D\u8282\u70B9\u9700\u8981\u7ECF SSH \u8DF3\u677F\u63A5\u5165\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u5165\u53E3\u673A\u4E0E\u76EE\u6807\u8282\u70B9\u4E4B\u95F4\u7684\u7BA1\u7406\u94FE\u8DEF\u662F\u5426\u7A33\u5B9A\u3002"),I==="relay_tcp_forwarding_disabled"&&n(P,"\u8DF3\u677F\u7981\u7528\u4E86 TCP \u8F6C\u53D1","\u5F53\u524D\u7BA1\u7406\u4E2D\u8F6C\u4ECD\u5728\u5C1D\u8BD5\u6807\u51C6 SSH TCP \u8F6C\u53D1\uFF0C\u5EFA\u8BAE\u628A\u7B56\u7565\u5207\u5230\u81EA\u52A8\u6216 NC \u6865\u63A5\uFF0C\u6216\u5728\u8DF3\u677F\u673A\u653E\u5F00 AllowTcpForwarding\u3002"),I==="relay_exec_bridge_missing"&&n(P,"\u8DF3\u677F\u7F3A\u5C11 NC \u6865\u63A5\u80FD\u529B","\u5F53\u524D\u8DF3\u677F\u65E0\u6CD5\u505A\u547D\u4EE4\u6865\u63A5\uFF0C\u5EFA\u8BAE\u5B89\u88C5 nc / busybox nc\uFF0C\u6216\u6539\u56DE\u652F\u6301 TCP forwarding \u7684\u8DF3\u677F\u7B56\u7565\u3002"),I==="relay_target_unreachable_from_jump"&&n(P,"\u8DF3\u677F\u5230\u76EE\u6807\u7AEF\u53E3\u4E0D\u901A","\u63A7\u5236\u9762\u5DF2\u80FD\u8FDB\u8DF3\u677F\uFF0C\u4F46\u8DF3\u677F\u5230\u76EE\u6807\u8282\u70B9 SSH \u7AEF\u53E3\u4E0D\u901A\uFF0C\u4F18\u5148\u68C0\u67E5\u8DF3\u677F\u51FA\u53E3\u3001\u76EE\u6807\u9632\u706B\u5899\u548C\u76EE\u6807 SSH \u76D1\u542C\u3002"),I==="relay_jump_auth_failed"&&n(P,"\u5E73\u53F0\u8FD8\u4E0D\u80FD\u767B\u5F55\u8DF3\u677F","\u5148\u628A\u5E73\u53F0\u516C\u94A5\u5199\u5165\u8DF3\u677F\u8282\u70B9\uFF0C\u6216\u786E\u8BA4\u8DF3\u677F\u7BA1\u7406\u7528\u6237\u548C\u7AEF\u53E3\u8BBE\u7F6E\u6B63\u786E\uFF0C\u518D\u7EE7\u7EED\u9A8C\u8BC1\u4E2D\u8F6C\u7B56\u7565\u3002"),(o.status==="new"||T&&["new","failed"].includes(String(T.status||"").toLowerCase()))&&n(P,"\u6267\u884C\u521D\u59CB\u5316\u6A21\u677F","\u65B0\u8282\u70B9\u5EFA\u8BAE\u5148\u8865\u9F50\u57FA\u7840\u4F9D\u8D56\u3001\u65F6\u533A\u3001\u8BA1\u5212\u4EFB\u52A1\u548C\u5E73\u53F0\u76EE\u5F55\u3002"),g==="relay"&&!o.management?.relay_node_id&&!o.management?.relay_label&&!o.management?.proxy_host&&!o.management?.proxy_label&&n(P,"\u8865\u5168\u7BA1\u7406\u4E2D\u8F6C","\u5F53\u524D\u8282\u70B9\u5DF2\u6807\u8BB0\u4E3A\u7ECF SSH \u4E2D\u8F6C\uFF0C\u4F46\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u5B9E\u9645\u8DF3\u677F\u8282\u70B9\u6216\u4EE3\u7406\u4E3B\u673A\uFF0C\u540E\u7EED\u6392\u969C\u4F1A\u5F88\u8D39\u52B2\u3002"),w&&n(P,"\u8865\u9F50\u8D44\u4EA7\u53F0\u8D26","\u628A\u5230\u671F\u65F6\u95F4\u3001\u5E26\u5BBD\u548C\u6D41\u91CF\u989D\u5EA6\u8865\u5B8C\u6574\uFF0C\u540E\u7EED\u8282\u70B9\u6DD8\u6C70\u4E0E\u7EED\u8D39\u51B3\u7B56\u4F1A\u66F4\u6E05\u6670\u3002"),P.length<3&&n(P,"\u540C\u6B65\u5230\u9762\u677F","\u5F85\u8282\u70B9\u72B6\u6001\u7A33\u5B9A\u540E\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u628A\u5B83\u63A5\u5165\u4F60\u5DF2\u6709\u7684\u9762\u677F\u6216\u63A7\u5236\u7CFB\u7EDF\u3002"),P.slice(0,4)}return{buildNodeRecommendations:r,pushRecommendation:n}}function Ci(t={}){let{getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:a}=t,{nodeTable:n,renderNodeAssetCell:r,renderNodeIdentityCell:o,renderNodePlacementCell:_,renderNodeStatusCell:S,renderNodeTableActions:P}=ki(t),{buildNodeRecommendations:T,pushRecommendation:I}=Ti({getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:a});return{renderNodeStatusCell:S,renderNodeIdentityCell:o,renderNodePlacementCell:_,renderNodeAssetCell:r,renderNodeTableActions:P,pushRecommendation:I,buildNodeRecommendations:T,nodeTable:n}}function Ei(t){let{assetModalTemplate:e,enrollModalTemplate:s,escapeHtml:a,getPlatformBaseUrl:n,manualModalTemplate:r,navGroups:o,platformSshStatusLabel:_,renderBootstrapCommandPair:S,shouldShowBootstrapHero:P,shouldShowProvisioningChips:T,tokenModalTemplate:I}=t,g={gauge:["M4.8 17.8a8.4 8.4 0 1 1 14.4 0","M12 13.2l3.4-4","M10.8 13.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0"],server:["M5.5 5.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z","M5.5 13.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z","M8 8h.01","M8 16h.01"],terminal:["M5 5.5h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z","m7.5 10 2.5 2.5-2.5 2.5","M13 15h4"],tasks:["M3.5 7h2.2l1.6-2.4L9.7 7","M13 6h7.5","M3.5 13h2.2l1.6-2.4L9.7 13","M13 12h7.5","M3.5 19h2.2l1.6-2.4L9.7 19","M13 18h7.5"],pulse:["M3 12.5h3.5L9 6l3.5 12L15 9.5l1.5 3H21"],key:["M11.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0","M10.6 10.6 19.8 19.8","M14.8 19.8 19.8 14.8"],users:["M8.8 4.6a3.3 3.3 0 1 1 0 6.6a3.3 3.3 0 1 1 0-6.6","M2.8 19.2a6 6 0 0 1 12 0","M15.8 5.6a3.3 3.3 0 0 1 0 4.6","M17.6 19.2a6 6 0 0 0-2.2-4.4"],sliders:["M4.5 7.5h15","M14 5v5","M4.5 12.5h15","M9 10v5","M4.5 17.5h15","M17 15v5"],send:["M20.5 3.5 3.9 10.1a.6.6 0 0 0 .05 1.12l6.5 2.3 2.3 6.5a.6.6 0 0 0 1.12.05z","M10.45 13.55 20.5 3.5"],user:["M15.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0","M4.8 20a7.2 7.2 0 0 1 14.4 0"],layers:["m12 3.8 8.4 4.1-8.4 4.1-8.4-4.1z","m3.6 12 8.4 4.1 8.4-4.1","m3.6 16.1 8.4 4.1 8.4-4.1"],network:["M8.6 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M20.2 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M14.4 17.2a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M7.4 9.4 10.8 15","M16.6 9.4 13.2 15","M9.2 6.8h6.2"],cloud:["M6.8 18.6a4.6 4.6 0 1 1 .9-9.1","M7.7 9.5a6.1 6.1 0 0 1 11.8 1.9","M19.5 11.4a3.6 3.6 0 0 1-.9 7.2","M6.8 18.6h11.8"],settings:["M12 8.8a3.2 3.2 0 1 1 0 6.4a3.2 3.2 0 1 1 0-6.4","M19.4 13.5a7.9 7.9 0 0 0 0-3l2-1.5-2-3.4-2.5 1a8 8 0 0 0-2.6-1.5L14 2.4h-4l-.4 2.7A8 8 0 0 0 7 6.6l-2.5-1-2 3.4 2 1.5a7.9 7.9 0 0 0 0 3l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 2.6 1.5l.4 2.7h4l.4-2.7a8 8 0 0 0 2.6-1.5l2.5 1 2-3.4z"]};function w(f){let h=g[f];return h?`<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${h.map(D=>`<path d="${D}"/>`).join("")}</svg>`:""}function E(f,h=o){return h.map(D=>`
        <div class="nav-group ${D.footer?"nav-group-footer":""}">
          ${D.label?`<div class="nav-label">${D.label}</div>`:""}
          <div class="nav-list">
            ${D.items.map(q=>`
                <a class="nav-item ${q.key===f?"active":""}" href="${q.href}">
                  ${w(q.icon)}
                  <span class="nav-text">${q.label}</span>
                  <span>${q.key==="nodes"?'<span id="nav-node-count">0</span>':""}</span>
                </a>
              `).join("")}
          </div>
        </div>
      `).join("")}function C(f,h){let D=E(h,o.filter(X=>!X.footer)),q=E(h,o.filter(X=>X.footer)),G=f.actions.map(X=>{let Z=X.kind==="primary"?"button primary":"button",re=X.id?` id="${X.id}"`:"";return X.href?`<a class="${Z}" href="${X.href}"${re}>${X.label}</a>`:`<button class="${Z}"${re}>${X.label}</button>`}).join(""),Y=P(),se=T(),te=h==="overview"?[]:['<div class="chip"><span>\u63A7\u5236\u9762</span><strong id="service-state">\u5728\u7EBF</strong></div>','<div class="chip"><span>\u66F4\u65B0\u4E8E</span><strong id="data-updated-at">\u2014</strong></div>'];return se&&(te.push('<div class="chip"><span>\u6CE8\u518C\u4EE4\u724C</span><strong id="current-bootstrap-token">\u672A\u914D\u7F6E</strong></div>'),te.push(`<div class="chip"><span>\u7EB3\u7BA1\u5730\u5740</span><strong id="current-bootstrap-base" title="${a(n())}">${a(n())}</strong></div>`)),`
    <div class="app">
      <aside class="sidebar fade-up">
        <div class="brand">
          <div class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path
                d="M4 12.5 9.2 6a2.2 2.2 0 0 1 3.44 0l1.2 1.48 1.77-2.2a2.2 2.2 0 0 1 3.43 0L20 6.4v11.1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"
                fill="currentColor"
                opacity=".18"
              />
              <path
                d="m6.6 14.2 3.14-3.9a1.2 1.2 0 0 1 1.87 0l1.85 2.27 2.8-3.48"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.8"
              />
            </svg>
          </div>
          <div>
            <h1>\u673A\u573A\u63A7\u5236\u9762</h1>
            <p>\u57FA\u7840\u8BBE\u65BD\u4E0E\u8FD0\u7EF4\u5DE5\u4F5C\u53F0</p>
          </div>
        </div>
        <button
          class="button quiet mobile-nav-toggle"
          id="mobile-nav-toggle"
          type="button"
          aria-controls="sidebar-nav"
          aria-expanded="false"
        >\u83DC\u5355</button>
        <nav class="sidebar-nav" id="sidebar-nav" aria-label="\u4E3B\u5BFC\u822A">
          <div class="sidebar-nav-main">${D}</div>
          <div class="sidebar-nav-footer">${q}</div>
        </nav>
      </aside>
      <main class="content">
        <div class="topbar fade-up">
          <div class="topbar-left">${te.join("")}</div>
          <div class="topbar-actions">
            <div class="topbar-actions-main">${G}</div>
            <div class="topbar-auth" id="operator-session-bar">
              <details class="node-row-menu theme-preference-menu" id="theme-preference-menu">
                <summary
                  class="button quiet"
                  id="theme-preference-trigger"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="\u4E3B\u9898\uFF1A\u6D45\u8272"
                  title="\u4E3B\u9898\uFF1A\u6D45\u8272"
                >
                  <span id="theme-preference-icon" aria-hidden="true">\u2600</span>
                </summary>
                <div class="node-row-menu-panel" role="menu" aria-label="\u4E3B\u9898\u504F\u597D">
                  <button
                    class="node-row-menu-item"
                    type="button"
                    role="menuitemradio"
                    aria-checked="true"
                    data-theme-preference-option="light"
                    title="\u5207\u6362\u5230\u6D45\u8272\u4E3B\u9898"
                  >\u2713 \u6D45\u8272</button>
                  <button
                    class="node-row-menu-item"
                    type="button"
                    role="menuitemradio"
                    aria-checked="false"
                    data-theme-preference-option="dark"
                    title="\u5207\u6362\u5230\u6DF1\u8272\u4E3B\u9898"
                  >\u6DF1\u8272</button>
                  <button
                    class="node-row-menu-item"
                    type="button"
                    role="menuitemradio"
                    aria-checked="false"
                    data-theme-preference-option="system"
                    title="\u5207\u6362\u5230\u8DDF\u968F\u7CFB\u7EDF\u4E3B\u9898"
                  >\u8DDF\u968F\u7CFB\u7EDF</button>
                </div>
              </details>
              <div class="session-indicator" id="operator-session-pill" data-auth-state="pending">
                <span class="session-indicator-dot" aria-hidden="true"></span>
                <span id="operator-session-label">\u4F1A\u8BDD\u6821\u9A8C\u4E2D</span>
              </div>
              <button class="button quiet" id="operator-logout-button" type="button" hidden>
                \u9000\u51FA\u767B\u5F55
              </button>
            </div>
          </div>
        </div>
        <div class="page-titlebar fade-up">
          <h2>${f.title}</h2>
          ${f.subtitle?`<p>${f.subtitle}</p>`:""}
        </div>
        ${Y?`<section class="page-hero fade-up">
          <span class="eyebrow">${f.title}</span>
          <h2>${f.title}</h2>
          <p>${f.subtitle}</p>
          <div class="console">
            <div class="console-head">
              <div class="dots"><span></span><span></span><span></span></div>
              <span>\u9ED8\u8BA4\u7EB3\u7BA1\u6B65\u9AA4</span>
            </div>
            <div id="bootstrap-command">${S(null,{singleScript:!0,compact:!0,mirrorId:"bootstrap-command-mirror",prepareId:"bootstrap-command-prepare",enrollId:"bootstrap-command-enroll"})}</div>
          </div>
        </section>`:""}
        <div id="page-content"></div>
      </main>
    </div>
    ${s()}
    ${r()}
    ${e()}
    ${I()}
  `}return{shellTemplate:C}}function Ii(t={}){let{documentRef:e=document}=t;function s(o,_){o.dataset.escapeBound!=="1"&&(o.dataset.escapeBound="1",e.addEventListener("keydown",S=>{if(!o.classList.contains("open"))return;if(S.key==="Escape"){_();return}if(S.key!=="Tab")return;let P=[...o.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter(g=>g.getClientRects().length>0);if(P.length===0)return;let T=P[0],I=P[P.length-1];S.shiftKey&&e.activeElement===T?(S.preventDefault(),I.focus()):!S.shiftKey&&e.activeElement===I&&(S.preventDefault(),T.focus())}))}function a({modal:o,openButton:_,closeButton:S,form:P,resetButton:T,message:I,open:g,close:w}){_?.addEventListener("click",g),S.addEventListener("click",w),o.addEventListener("click",E=>{E.target===o&&w()}),T?.addEventListener("click",()=>{P.reset(),I.innerHTML=""})}function n({modal:o,closeButton:_,close:S,resetButton:P,fillForm:T}){_.onclick=S,o.onclick=I=>{I.target===o&&S()},P&&(P.onclick=T)}function r({openButton:o,onOpenCurrentNode:_,onOpenFromNodeId:S}){o&&(o.onclick=_),e.body?.dataset.assetModalTriggerBound!=="1"&&(e.body&&(e.body.dataset.assetModalTriggerBound="1"),e.addEventListener("click",P=>{let T=P.target instanceof Element?P.target.closest("[data-open-asset-modal]"):null;T&&S(T.getAttribute("data-open-asset-modal"))}))}return{bindAssetModalCoreEvents:n,bindAssetModalOpenTriggers:r,bindEscapeClose:s,bindManualModalEvents:a}}function Li(t={}){let{toNumberOrNull:e,findNodeById:s=()=>null}=t;function a(g){return g?.name||g?.hostname||g?.facts?.hostname||g?.id||null}function n({nodeId:g,fallbackLabel:w,fallbackRegion:E}){let C=String(g||"").trim()||null,f=C?s(C):null;return{relay_node_id:C,relay_label:a(f)||String(w||"").trim()||null,relay_region:f?we(f.labels?.region,{scope:"region"}):we(E,{scope:"region"})}}function r(g){return String(g||"").trim()||null}function o({externalHost:g,externalPort:w,internalHost:E,internalPort:C,fallback:f=null}){return!g||!w||!C?f:E&&E!==g?"nat":w===C?"direct":"nat"}function _(g){let w=String(g.get("access_mode")||"").trim()||"direct",E=r(g.get("entry_host")),C=e(g.get("entry_port")),f=r(g.get("business_internal_host")),h=e(g.get("business_internal_port")),D=o({externalHost:E,externalPort:C,internalHost:f,internalPort:h}),q=w==="relay"?n({nodeId:g.get("relay_node_id"),fallbackLabel:g.get("relay_label"),fallbackRegion:g.get("relay_region")}):null;return{access_mode:w,entry_region:we(g.get("entry_region"),{scope:"entry"}),route_direction:r(g.get("route_direction")),entry_host:E,entry_port:C,internal_host:f,internal_port:h,topology:D,nat_mode:D==="nat"?"port_mapping":null,relay_node_id:q?.relay_node_id??null,relay_label:q?.relay_label??null,relay_region:q?.relay_region??null,route_note:String(g.get("route_note")||"").trim()||null}}function S(g){let w=String(g.get("management_access_mode")||"").trim()||"direct",E=r(g.get("management_ssh_host")),C=e(g.get("management_ssh_port")),f=r(g.get("management_internal_host")),h=e(g.get("management_internal_port")),D=o({externalHost:E,externalPort:C,internalHost:f,internalPort:h}),q=w==="relay"?n({nodeId:g.get("management_relay_node_id"),fallbackLabel:g.get("management_relay_label"),fallbackRegion:g.get("management_relay_region")}):null;return{access_mode:w,ssh_host:E,ssh_port:C,ssh_internal_host:f,ssh_internal_port:h,topology:D,relay_strategy:w==="relay"?String(g.get("management_relay_strategy")||"").trim()||"auto":null,relay_node_id:q?.relay_node_id??null,relay_label:q?.relay_label??null,relay_region:q?.relay_region??null,proxy_host:w==="relay"&&String(g.get("management_proxy_host")||"").trim()||null,proxy_port:w==="relay"?e(g.get("management_proxy_port")):null,proxy_user:w==="relay"&&String(g.get("management_proxy_user")||"").trim()||null,proxy_label:w==="relay"&&String(g.get("management_proxy_label")||"").trim()||null,ssh_user:String(g.get("management_ssh_user")||"").trim()||null,route_note:String(g.get("management_route_note")||"").trim()||null}}function P(g,{networking:w,management:E}){let C=r(g.get("service_listen_host")),f=e(g.get("service_listen_port"));return{management:{kind:"management",protocol:"ssh",host:E.ssh_host,port:E.ssh_port,external_host:E.ssh_host,external_port:E.ssh_port,internal_host:E.ssh_internal_host,internal_port:E.ssh_internal_port,topology:E.topology,ssh_user:E.ssh_user},business_ingress:{kind:"business_ingress",protocol:null,host:w.entry_host,port:w.entry_port,external_host:w.entry_host,external_port:w.entry_port,internal_host:w.internal_host,internal_port:w.internal_port,topology:w.topology},service_listen:{kind:"service_listen",protocol:null,host:f?C||"0.0.0.0":C,port:f,listen_host:f?C||"0.0.0.0":C,listen_port:f,internal_host:f?C||"0.0.0.0":C,internal_port:f,topology:"internal"}}}function T(g){let w=String(g.get("provider_id")||"").trim()||null,E=String(g.get("provider")||"").trim()||null,C=_(g),f=S(g),h=r(g.get("service_listen_host")),D=e(g.get("service_listen_port"));return{hostname:String(g.get("hostname")||"").trim(),provider_id:w,provider:E||null,region:we(g.get("region"),{scope:"region"}),role:String(g.get("role")||"").trim()||null,public_ipv4:String(g.get("public_ipv4")||"").trim()||null,public_ipv6:String(g.get("public_ipv6")||"").trim()||null,private_ipv4:String(g.get("private_ipv4")||"").trim()||null,ssh_port:f.ssh_internal_port??f.ssh_port??22,memory_mb:e(g.get("memory_mb")),bandwidth_mbps:e(g.get("bandwidth_mbps")),traffic_quota_gb:e(g.get("traffic_quota_gb")),traffic_used_gb:e(g.get("traffic_used_gb")),expires_at:String(g.get("expires_at")||"").trim()||null,billing_cycle:String(g.get("billing_cycle")||"").trim()||null,billing_amount:e(g.get("billing_amount")),billing_currency:String(g.get("billing_currency")||"").trim()||null,amortization_months:e(g.get("amortization_months")),overage_price_per_gb:e(g.get("overage_price_per_gb")),extra_fixed_monthly_cost:e(g.get("extra_fixed_monthly_cost")),billing_started_at:String(g.get("billing_started_at")||"").trim()||null,auto_renew:g.get("auto_renew")==="on",cost_note:String(g.get("cost_note")||"").trim()||null,note:String(g.get("note")||"").trim()||null,service_listen_host:h,service_listen_port:D,os_name:"\u5F85\u8865\u5145",status:"active",networking:C,management:f,endpoints:P(g,{networking:C,management:f})}}function I(g){let w=String(g.get("provider_id")||"").trim()||null,E=_(g),C=S(g),f=r(g.get("service_listen_host")),h=e(g.get("service_listen_port"));return{...C.ssh_internal_port!==null?{ssh_port:C.ssh_internal_port}:{},provider_id:w,provider:String(g.get("provider")||"").trim()||null,region:we(g.get("region"),{scope:"region"}),role:String(g.get("role")||"").trim()||null,public_ipv4:String(g.get("public_ipv4")||"").trim()||null,public_ipv6:String(g.get("public_ipv6")||"").trim()||null,private_ipv4:String(g.get("private_ipv4")||"").trim()||null,billing_cycle:String(g.get("billing_cycle")||"").trim()||null,billing_amount:e(g.get("billing_amount")),billing_currency:String(g.get("billing_currency")||"").trim()||null,amortization_months:e(g.get("amortization_months")),overage_price_per_gb:e(g.get("overage_price_per_gb")),extra_fixed_monthly_cost:e(g.get("extra_fixed_monthly_cost")),billing_started_at:String(g.get("billing_started_at")||"").trim()||null,expires_at:String(g.get("expires_at")||"").trim()||null,auto_renew:g.get("auto_renew")==="on",bandwidth_mbps:e(g.get("bandwidth_mbps")),traffic_quota_gb:e(g.get("traffic_quota_gb")),traffic_used_gb:e(g.get("traffic_used_gb")),cost_note:String(g.get("cost_note")||"").trim()||null,note:String(g.get("note")||"").trim()||null,service_listen_host:f,service_listen_port:h,networking:E,management:C,endpoints:P(g,{networking:E,management:C})}}return{buildAssetPayload:I,buildManualNodePayload:T,collectBusinessRoutePayload:_,collectManagementPayload:S}}var Pi=[["CNY","CNY \xB7 \u4EBA\u6C11\u5E01"],["USD","USD \xB7 \u7F8E\u5143"],["EUR","EUR \xB7 \u6B27\u5143"],["HKD","HKD \xB7 \u6E2F\u5E01"],["SGD","SGD \xB7 \u65B0\u52A0\u5761\u5143"],["JPY","JPY \xB7 \u65E5\u5143"],["KRW","KRW \xB7 \u97E9\u5143"],["BRL","BRL \xB7 \u5DF4\u897F\u96F7\u4E9A\u5C14"],["GBP","GBP \xB7 \u82F1\u9551"],["AUD","AUD \xB7 \u6FB3\u5143"],["CAD","CAD \xB7 \u52A0\u5143"],["MYR","MYR \xB7 \u9A6C\u6765\u897F\u4E9A\u6797\u5409\u7279"],["THB","THB \xB7 \u6CF0\u94E2"],["VND","VND \xB7 \u8D8A\u5357\u76FE"],["IDR","IDR \xB7 \u5370\u5C3C\u76FE"],["PHP","PHP \xB7 \u83F2\u5F8B\u5BBE\u6BD4\u7D22"],["INR","INR \xB7 \u5370\u5EA6\u5362\u6BD4"]];function is(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function Ni(t){return String(t||"").trim().toUpperCase()}function os(t="",e={}){let s=Ni(t),a=e.includeEmpty!==!1,n=String(e.emptyLabel||"\u672A\u586B\u5199"),r=new Set(Pi.map(([_])=>_)),o=s&&!r.has(s)?`<option value="${is(s)}" selected>${is(s)} \xB7 \u5F53\u524D\u503C</option>`:"";return`
    ${a?`<option value="">${is(n)}</option>`:""}
    ${Pi.map(([_,S])=>`
          <option value="${is(_)}"${s===_?" selected":""}>${is(S)}</option>
        `).join("")}
    ${o}
  `}function Ai(t,e){if(!(t instanceof HTMLSelectElement))return;let s=Ni(e);if(!s){t.value="";return}if(![...t.options].some(n=>n.value===s)){let n=new Option(`${s} \xB7 \u5F53\u524D\u503C`,s,!0,!0);t.add(n)}t.value=s}var Mi=[["\u6708\u4ED8","\u6708\u4ED8"],["\u5B63\u4ED8","\u5B63\u4ED8"],["\u5E74\u4ED8","\u5E74\u4ED8"],["\u5468\u4ED8","\u5468\u4ED8"],["\u65E5\u4ED8","\u65E5\u4ED8"],["\u5C0F\u65F6\u4ED8","\u5C0F\u65F6\u4ED8"],["\u4E00\u6B21\u6027","\u4E00\u6B21\u6027"]];function ls(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function ma(t="",e={}){let s=String(t||"").trim(),a=String(e.emptyLabel||"\u672A\u586B\u5199"),n=e.includeEmpty!==!1,r=new Set(Mi.map(([_])=>_)),o=s&&!r.has(s)?`<option value="${ls(s)}" selected>${ls(s)} \xB7 \u5F53\u524D\u503C</option>`:"";return`
    ${n?`<option value="">${ls(a)}</option>`:""}
    ${Mi.map(([_,S])=>`
          <option value="${ls(_)}"${s===_?" selected":""}>${ls(S)}</option>
        `).join("")}
    ${o}
  `}function Bi(){function t(){return`
      <div class="modal-backdrop" id="manual-modal">
        <div class="modal wide asset-editor-modal" role="dialog" aria-modal="true" aria-labelledby="manual-modal-title">
          <div class="modal-body">
            <div class="modal-head">
              <div>
                <h3 id="manual-modal-title">\u624B\u52A8\u5F55\u5165\u8282\u70B9</h3>
                <p>\u5728\u5382\u5546 API \u8FD8\u6CA1\u63A5\u5165\u524D\uFF0C\u5148\u628A\u8282\u70B9\u7684\u7ECF\u8425\u4FE1\u606F\u548C\u6280\u672F\u4FE1\u606F\u624B\u5DE5\u6536\u8FDB\u5E73\u53F0\uFF0C\u540E\u9762\u518D\u9010\u6B65\u5207\u6362\u6210\u81EA\u52A8\u540C\u6B65\u3002</p>
              </div>
              <button class="close" id="close-manual-modal" aria-label="\u5173\u95ED">\xD7</button>
            </div>

            <form id="manual-node-form" class="form-grid node-asset-form">
              <div class="field full section-intro">
                <label>\u8D44\u4EA7\u5F52\u5C5E</label>
                <div class="field-note">\u5148\u5F55\u7A33\u5B9A\u53F0\u8D26\uFF1A\u540D\u79F0\u3001\u5382\u5546\u3001\u56FD\u5BB6\u548C\u57FA\u7840\u516C\u7F51\u4FE1\u606F\uFF1B\u4E1A\u52A1\u5165\u53E3\u4E0E SSH \u8DF3\u677F\u6536\u8FDB\u9AD8\u7EA7\u533A\uFF0C\u907F\u514D\u9996\u6B21\u5F55\u5165\u88AB\u94FE\u8DEF\u5B57\u6BB5\u6DF9\u6CA1\u3002</div>
              </div>
              <div class="field">
                <label for="manual-hostname">\u8282\u70B9\u540D\u79F0</label>
                <input id="manual-hostname" name="hostname" placeholder="\u4F8B\u5982 alpine-hkg-04" required />
              </div>
              <div class="field">
                <label for="manual-provider">\u4E91\u5382\u5546</label>
                <input id="manual-provider" name="provider" placeholder="\u672A\u5EFA\u6863\u5382\u5546\u65F6\u518D\u624B\u586B\u5C55\u793A\u540D" />
              </div>
              <div class="field">
                <label for="manual-provider-id">\u5382\u5546\u53F0\u8D26</label>
                <select id="manual-provider-id" name="provider_id">
                  <option value="">\u672A\u7ED1\u5B9A\u5382\u5546\u53F0\u8D26</option>
                </select>
                <div class="field-note">\u4F18\u5148\u7ED1\u5B9A\u7A33\u5B9A provider_id\uFF0C\u4E91\u5382\u5546\u6587\u672C\u7EE7\u7EED\u4FDD\u7559\u7ED9\u517C\u5BB9\u5C55\u793A\u3002</div>
              </div>
              <div class="field">
                <label for="manual-region">\u56FD\u5BB6</label>
                <input
                  id="manual-region"
                  name="region"
                  data-location-scope="region"
                  placeholder="\u652F\u6301\u8F93\u5165\u56FD\u5BB6\u3001\u82F1\u6587\u6216 ISO\uFF0C\u4F8B\u5982 \u8D8A\u5357 / Vietnam / VN"
                  spellcheck="false"
                />
                <div class="field-note">\u652F\u6301\u4E2D\u6587\u3001\u82F1\u6587\u3001\u673A\u573A\u7801\u548C ISO \u4EE3\u7801\u8054\u60F3\uFF0C\u4FDD\u5B58\u540E\u7EDF\u4E00\u5F52\u4E00\u6210\u56FD\u5BB6\u7EA7\u6807\u7B7E\u3002</div>
              </div>
              <div class="field">
                <label for="manual-role">\u7528\u9014\u6807\u7B7E</label>
                <input id="manual-role" name="role" placeholder="\u4F8B\u5982 edge / backup / test" />
              </div>
              <div class="field">
                <label for="manual-public-ip">\u516C\u7F51 IP</label>
                <input id="manual-public-ip" name="public_ipv4" placeholder="\u4F8B\u5982 203.0.113.88" />
              </div>
              <div class="field">
                <label for="manual-public-ipv6">\u516C\u7F51 IPv6</label>
                <input id="manual-public-ipv6" name="public_ipv6" placeholder="\u4F8B\u5982 2408:xxxx::88" />
              </div>
              <div class="field">
                <label for="manual-private-ip">\u5185\u7F51 IP</label>
                <input id="manual-private-ip" name="private_ipv4" placeholder="\u4F8B\u5982 10.0.0.88" />
              </div>
              <div class="field">
                <label for="manual-memory">\u5185\u5B58 MB</label>
                <input id="manual-memory" name="memory_mb" type="number" min="0" placeholder="\u4F8B\u5982 1024" />
              </div>
              <div class="field full section-intro">
                <label>\u8D26\u5355\u6210\u672C</label>
                <div class="field-note">\u6708\u6210\u672C\u3001\u8D85\u989D\u6210\u672C\u548C\u5382\u5546\u6C47\u603B\u90FD\u4EE5\u8FD9\u91CC\u7684\u539F\u59CB\u8D26\u5355\u5B57\u6BB5\u5B9E\u65F6\u6298\u7B97\u3002</div>
              </div>
              <div class="field">
                <label for="manual-bandwidth">\u5E26\u5BBD Mbps</label>
                <input id="manual-bandwidth" name="bandwidth_mbps" type="number" min="0" placeholder="\u4F8B\u5982 300" />
              </div>
              <div class="field">
                <label for="manual-traffic-quota">\u6D41\u91CF\u603B\u989D GB</label>
                <input id="manual-traffic-quota" name="traffic_quota_gb" type="number" min="0" placeholder="\u4F8B\u5982 2000" />
              </div>
              <div class="field">
                <label for="manual-traffic-used">\u5DF2\u7528\u6D41\u91CF GB</label>
                <input id="manual-traffic-used" name="traffic_used_gb" type="number" min="0" placeholder="\u4F8B\u5982 320" />
              </div>
              <div class="field">
                <label for="manual-expire">\u5230\u671F\u65F6\u95F4</label>
                <input id="manual-expire" name="expires_at" type="date" />
              </div>
              <div class="field">
                <label for="manual-billing">\u8BA1\u8D39\u5468\u671F</label>
                <select id="manual-billing" name="billing_cycle">
                  ${ma()}
                </select>
              </div>
              <div class="field">
                <label for="manual-billing-amount">\u8D26\u5355\u91D1\u989D</label>
                <input id="manual-billing-amount" name="billing_amount" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 12.5" />
              </div>
              <div class="field">
                <label for="manual-billing-currency">\u5E01\u79CD</label>
                <select id="manual-billing-currency" name="billing_currency">
                  ${os("CNY")}
                </select>
              </div>
              <div class="field">
                <label for="manual-amortization-months">\u6298\u65E7\u6708\u6570</label>
                <input id="manual-amortization-months" name="amortization_months" type="number" min="1" step="1" placeholder="\u4E00\u6B21\u6027\u8D26\u5355\u5E38\u7528\uFF0C\u4F8B\u5982 24" />
              </div>
              <div class="field">
                <label for="manual-overage-price">\u8D85\u989D\u5355\u4EF7 / GB</label>
                <input id="manual-overage-price" name="overage_price_per_gb" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 0.8" />
              </div>
              <div class="field">
                <label for="manual-extra-fixed-cost">\u989D\u5916\u6708\u56FA\u5B9A\u6210\u672C</label>
                <input id="manual-extra-fixed-cost" name="extra_fixed_monthly_cost" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 3" />
              </div>
              <div class="field">
                <label for="manual-billing-started-at">\u8D26\u5355\u5F00\u59CB\u65F6\u95F4</label>
                <input id="manual-billing-started-at" name="billing_started_at" type="date" />
              </div>
              <div class="field full">
                <details class="modal-advanced-section" id="manual-routing-advanced">
                  <summary>
                    <span>\u9AD8\u7EA7\u94FE\u8DEF\u914D\u7F6E</span>
                    <span class="tiny">\u4EC5\u5728\u505A\u5165\u53E3\u6216 SSH \u8DF3\u677F\u65F6\u5C55\u5F00</span>
                  </summary>
                  <div class="modal-advanced-grid">
                    <div class="field full">
                      <label>\u4E1A\u52A1\u94FE\u8DEF</label>
                      <div class="field-note">\u53EA\u63CF\u8FF0\u7528\u6237\u6D41\u91CF\u5982\u4F55\u8FDB\u5165\u7EBF\u8DEF\uFF0C\u4F8B\u5982\u76F4\u8FDE\uFF0C\u6216\u201C\u4E2D\u56FD\u5927\u9646 -> \u9999\u6E2F\u5165\u53E3 -> \u7F8E\u56FD\u843D\u5730\u201D\u3002</div>
                    </div>
                    <div class="field">
                      <label for="manual-access-mode">\u4E1A\u52A1\u63A5\u5165\u65B9\u5F0F</label>
                      <select id="manual-access-mode" name="access_mode">
                        <option value="direct">\u76F4\u8FDE</option>
                        <option value="relay">\u7ECF\u4E2D\u8F6C</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="manual-entry-region">\u4E1A\u52A1\u5165\u53E3\u533A\u57DF</label>
                      <input
                        id="manual-entry-region"
                        name="entry_region"
                        data-location-scope="entry"
                        placeholder="\u652F\u6301\u8F93\u5165 \u9999\u6E2F / HK / HKG / Japan"
                        spellcheck="false"
                      />
                    </div>
                    <div class="field">
                      <label for="manual-route-direction">\u7EBF\u8DEF\u65B9\u5411</label>
                      <select id="manual-route-direction" name="route_direction">
                        <option value="">\u81EA\u52A8\u63A8\u65AD</option>
                        <option value="international_egress">\u56FD\u9645\u51FA\u53E3</option>
                        <option value="return_to_china">\u56DE\u56FD\u94FE\u8DEF</option>
                        <option value="regional_transit">\u533A\u57DF\u4E2D\u8F6C</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="manual-entry-host">\u516C\u7F51\u4E1A\u52A1\u5165\u53E3</label>
                      <input id="manual-entry-host" name="entry_host" placeholder="\u57DF\u540D\u6216\u516C\u7F51 IP\uFF1BLXC \u586B\u5BBF\u4E3B\u673A\u6620\u5C04\u5730\u5740" />
                    </div>
                    <div class="field">
                      <label for="manual-entry-port">\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3</label>
                      <input id="manual-entry-port" name="entry_port" type="number" min="1" max="65535" placeholder="\u516C\u7F51\u6620\u5C04\u7AEF\u53E3\uFF0C\u4F8B\u5982 443 / 8443" />
                    </div>
                    <div class="field">
                      <label for="manual-business-internal-host">\u5185\u90E8\u4E1A\u52A1\u5730\u5740</label>
                      <input id="manual-business-internal-host" name="business_internal_host" placeholder="\u4F8B\u5982 10.0.0.12\uFF1B\u666E\u901A VPS \u53EF\u7559\u7A7A" />
                    </div>
                    <div class="field">
                      <label for="manual-business-internal-port">\u5185\u90E8\u4E1A\u52A1\u7AEF\u53E3</label>
                      <input id="manual-business-internal-port" name="business_internal_port" type="number" min="1" max="65535" placeholder="\u5BB9\u5668\u5185\u90E8\u670D\u52A1\u7AEF\u53E3" />
                    </div>
                    <div class="field">
                      <label for="manual-service-listen-host">\u670D\u52A1\u76D1\u542C\u5730\u5740</label>
                      <input id="manual-service-listen-host" name="service_listen_host" placeholder="\u9ED8\u8BA4 0.0.0.0" />
                    </div>
                    <div class="field">
                      <label for="manual-service-listen-port">\u670D\u52A1\u76D1\u542C\u7AEF\u53E3</label>
                      <input id="manual-service-listen-port" name="service_listen_port" type="number" min="1" max="65535" placeholder="sing-box / HY2 \u5185\u90E8\u76D1\u542C\u7AEF\u53E3" />
                    </div>
                    <div class="field" data-business-relay-field>
                      <label for="manual-relay-node-id">\u4E1A\u52A1\u5165\u53E3\u8282\u70B9</label>
                      <select id="manual-relay-node-id" name="relay_node_id">
                        <option value="">\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9</option>
                      </select>
                    </div>
                    <div class="field full" data-business-relay-field>
                      <label for="manual-route-note">\u4E1A\u52A1\u94FE\u8DEF\u8BF4\u660E</label>
                      <textarea id="manual-route-note" name="route_note" placeholder="\u4F8B\u5982\uFF1A\u4E2D\u56FD -> \u9999\u6E2F\u4E2D\u8F6C -> \u65E5\u672C\u843D\u5730\u3002"></textarea>
                    </div>
                    <div class="field full">
                      <label>\u7BA1\u7406\u94FE\u8DEF</label>
                      <div class="field-note">\u8FD9\u91CC\u53EA\u63CF\u8FF0\u63A7\u5236\u9762\u5982\u4F55 SSH \u63A5\u7BA1\u8282\u70B9\u3002\u7BA1\u7406\u5165\u53E3\u586B\u5199\u5E73\u53F0\u771F\u6B63\u8FDE\u63A5\u7684\u4E3B\u673A\u548C\u7AEF\u53E3\uFF1B\u8282\u70B9\u5185\u90E8 sshd \u76D1\u542C\u7AEF\u53E3\u901A\u5E38\u4ECD\u662F 22\uFF0C\u4E0D\u8981\u548C\u5916\u90E8\u6620\u5C04\u7AEF\u53E3\u6DF7\u586B\u3002</div>
                    </div>
                    <div class="field">
                      <label for="manual-management-access-mode">\u7BA1\u7406\u63A5\u5165\u65B9\u5F0F</label>
                      <select id="manual-management-access-mode" name="management_access_mode">
                        <option value="direct">SSH \u76F4\u8FDE</option>
                        <option value="relay">SSH \u7ECF\u4E2D\u8F6C</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="manual-management-ssh-host">\u7BA1\u7406\u5165\u53E3\u4E3B\u673A</label>
                      <input id="manual-management-ssh-host" name="management_ssh_host" placeholder="\u4F8B\u5982 151.242.85.89\uFF1B\u7559\u7A7A\u65F6\u6309\u8282\u70B9\u516C\u7F51/\u5185\u7F51\u81EA\u52A8\u63A8\u5BFC" />
                    </div>
                    <div class="field">
                      <label for="manual-management-ssh-port">\u7BA1\u7406\u5165\u53E3\u7AEF\u53E3</label>
                      <input id="manual-management-ssh-port" name="management_ssh_port" type="number" min="1" max="65535" value="${22}" placeholder="\u666E\u901A VPS \u4E3A 22\uFF1BLXC/NAT \u586B\u5916\u90E8\u6620\u5C04\u7AEF\u53E3" />
                      <div class="field-note">\u8FD9\u91CC\u586B\u63A7\u5236\u9762\u771F\u6B63\u8981\u8FDE\u7684\u5916\u90E8\u7AEF\u53E3\uFF0C\u4E0D\u662F\u5BB9\u5668\u5185 sshd \u76D1\u542C\u7AEF\u53E3\u3002</div>
                    </div>
                    <div class="field">
                      <label for="manual-management-ssh-user">SSH \u7528\u6237</label>
                      <input id="manual-management-ssh-user" name="management_ssh_user" placeholder="\u4F8B\u5982 root / admin" />
                    </div>
                    <div class="field">
                      <label for="manual-management-internal-host">\u5185\u90E8 SSH \u5730\u5740</label>
                      <input id="manual-management-internal-host" name="management_internal_host" placeholder="\u4F8B\u5982 10.0.0.12\uFF1B\u666E\u901A VPS \u53EF\u7559\u7A7A" />
                    </div>
                    <div class="field">
                      <label for="manual-management-internal-port">\u5185\u90E8 sshd \u7AEF\u53E3</label>
                      <input id="manual-management-internal-port" name="management_internal_port" type="number" min="1" max="65535" value="22" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="manual-management-relay-strategy">\u7BA1\u7406\u4E2D\u8F6C\u7B56\u7565</label>
                      <select id="manual-management-relay-strategy" name="management_relay_strategy">
                        <option value="auto">\u81EA\u52A8</option>
                        <option value="tcp_forward">TCP \u8F6C\u53D1</option>
                        <option value="exec_nc">NC \u6865\u63A5</option>
                      </select>
                      <div class="field-note">\u81EA\u52A8\u6A21\u5F0F\u4F1A\u4F18\u5148\u4F7F\u7528\u6807\u51C6 SSH TCP \u8F6C\u53D1\uFF1B\u5982\u679C\u8DF3\u677F\u7981\u7528 tcp forwarding\uFF0C\u4F1A\u81EA\u52A8\u9000\u56DE\u5230 NC \u6865\u63A5\u3002</div>
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="manual-management-relay-node-id">\u7BA1\u7406\u8DF3\u677F\u8282\u70B9</label>
                      <select id="manual-management-relay-node-id" name="management_relay_node_id">
                        <option value="">\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F</option>
                      </select>
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="manual-management-proxy-host">SSH \u4EE3\u7406\u4E3B\u673A</label>
                      <input id="manual-management-proxy-host" name="management_proxy_host" placeholder="\u672A\u7EB3\u7BA1\u4EE3\u7406\u53EF\u586B\u57DF\u540D\u6216 IP\uFF0C\u4F8B\u5982 hk-proxy.example.com" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="manual-management-proxy-port">SSH \u4EE3\u7406\u7AEF\u53E3</label>
                      <input id="manual-management-proxy-port" name="management_proxy_port" type="number" min="1" max="65535" placeholder="\u9ED8\u8BA4 22\uFF0C\u6309\u4EE3\u7406\u673A\u5B9E\u9645\u7AEF\u53E3\u586B\u5199" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="manual-management-proxy-user">SSH \u4EE3\u7406\u7528\u6237</label>
                      <input id="manual-management-proxy-user" name="management_proxy_user" placeholder="\u4F8B\u5982 jump / root" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="manual-management-proxy-label">SSH \u4EE3\u7406\u5907\u6CE8\u540D</label>
                      <input id="manual-management-proxy-label" name="management_proxy_label" placeholder="\u4F8B\u5982 \u9999\u6E2F\u4EE3\u7406 / \u4E1C\u4EAC\u5821\u5792\u673A" />
                    </div>
                    <div class="field full" data-management-relay-field>
                      <label for="manual-management-route-note">\u7BA1\u7406\u94FE\u8DEF\u8BF4\u660E</label>
                      <textarea id="manual-management-route-note" name="management_route_note" placeholder="\u4F8B\u5982\uFF1A\u63A7\u5236\u9762 -> \u9999\u6E2F SSH \u4EE3\u7406 -> \u76EE\u6807\u8282\u70B9\u3002"></textarea>
                    </div>
                  </div>
                </details>
              </div>
              <div class="field full">
                <label>\u7EED\u8D39\u65B9\u5F0F</label>
                <label class="check-row">
                  <input id="manual-auto-renew" name="auto_renew" type="checkbox" />
                  <span>\u5F00\u542F\u81EA\u52A8\u7EED\u8D39</span>
                </label>
              </div>
              <div class="field full">
                <label for="manual-cost-note">\u6210\u672C\u5907\u6CE8</label>
                <textarea id="manual-cost-note" name="cost_note" placeholder="\u4F8B\u5982\uFF1A\u5E74\u4ED8\u6298\u7B97\u3001\u5E26\u5BBD\u5347\u7EA7\u8865\u5DEE\u4EF7\u3001\u6708\u5E95\u624D\u7ED3\u8D85\u989D\u6D41\u91CF\u3002"></textarea>
              </div>
              <div class="field full">
                <label for="manual-note">\u5907\u6CE8</label>
                <textarea id="manual-note" name="note" placeholder="\u4F8B\u5982\uFF1A\u6708\u5E95\u5230\u671F\uFF0C\u5148\u89C2\u5BDF\u8D28\u91CF\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EED\u8D39\u3002"></textarea>
                <div class="field-note">\u8FD9\u4E00\u6B65\u5148\u89E3\u51B3\u201C\u8D26\u76EE\u548C\u8D44\u4EA7\u53F0\u8D26\u201D\u95EE\u9898\uFF0C\u7B49\u63A5\u5165\u5382\u5546 API \u540E\u518D\u505A\u81EA\u52A8\u540C\u6B65\u3002</div>
              </div>
              <div class="field full modal-footer-row">
                <div class="modal-actions">
                  <button class="button primary" type="submit">\u4FDD\u5B58\u5230\u8282\u70B9\u6E05\u5355</button>
                  <button class="button ghost" type="button" id="manual-reset">\u6E05\u7A7A\u8868\u5355</button>
                </div>
                <div id="manual-message" aria-live="polite"></div>
              </div>
            </form>
          </div>
        </div>
      </div>
    `}function e(){return`
      <div class="modal-backdrop" id="asset-modal">
        <div class="modal wide asset-editor-modal">
          <div class="modal-body">
            <div class="modal-head">
              <div>
                <h3>\u7F16\u8F91\u8D44\u4EA7\u4FE1\u606F</h3>
                <p>\u4E3B\u8868\u5355\u53EA\u4FDD\u7559\u8D44\u4EA7\u53F0\u8D26\u3001\u6210\u672C\u548C\u57FA\u7840\u8BC6\u522B\u5B57\u6BB5\uFF1B\u4E1A\u52A1\u94FE\u8DEF\u4E0E SSH \u7BA1\u7406\u94FE\u8DEF\u6536\u8FDB\u9AD8\u7EA7\u533A\uFF0C\u907F\u514D\u8D44\u4EA7\u7F16\u8F91\u88AB\u94FE\u8DEF\u914D\u7F6E\u6DF9\u6CA1\u3002</p>
                <div class="field-note node-summary-pill" id="asset-node-summary">\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A-</div>
              </div>
              <button class="close" id="close-asset-modal" aria-label="\u5173\u95ED">\xD7</button>
            </div>

            <form id="asset-form" class="form-grid node-asset-form">
              <div class="field full section-intro">
                <label>\u8D44\u4EA7\u5F52\u5C5E</label>
                <div class="field-note">\u56FA\u5B9A\u9879\u5C3D\u91CF\u7528\u9009\u62E9\u5668\uFF0C\u5148\u628A\u53F0\u8D26\u8BB0\u6E05\u695A\uFF1B\u56FD\u5BB6\u7EA7\u5F52\u5C5E\u4F18\u5148\uFF0C\u4E0D\u5F3A\u8FEB\u4F60\u73B0\u5728\u5C31\u5F55\u673A\u623F\u57CE\u5E02\u3002</div>
              </div>
              <div class="field">
                <label for="asset-provider-id">\u5382\u5546\u53F0\u8D26</label>
                <select id="asset-provider-id" name="provider_id">
                  <option value="">\u672A\u7ED1\u5B9A\u5382\u5546\u53F0\u8D26</option>
                </select>
                <div class="field-note">\u4F18\u5148\u7ED1\u5B9A\u7A33\u5B9A provider_id\uFF0C\u540E\u7EED\u6C47\u603B\u548C\u9884\u7B97\u624D\u4E0D\u4F1A\u53EA\u9760\u6587\u672C\u540D\u79F0\u5BF9\u9F50\u3002</div>
              </div>
              <div class="field">
                <label for="asset-provider">\u5382\u5546\u5C55\u793A\u540D</label>
                <input id="asset-provider" name="provider" placeholder="\u672A\u5EFA\u6863\u5382\u5546\u65F6\u518D\u624B\u586B\u5C55\u793A\u540D" />
              </div>
              <div class="field">
                <label for="asset-region">\u56FD\u5BB6</label>
                <input
                  id="asset-region"
                  name="region"
                  data-location-scope="region"
                  placeholder="\u652F\u6301\u8F93\u5165\u56FD\u5BB6\u3001\u82F1\u6587\u6216 ISO\uFF0C\u4F8B\u5982 \u9A6C\u6765\u897F\u4E9A / Malaysia / MY"
                  spellcheck="false"
                />
                <div class="field-note">\u652F\u6301\u4E2D\u6587\u3001\u82F1\u6587\u3001\u673A\u573A\u7801\u548C ISO \u4EE3\u7801\u8054\u60F3\uFF1B\u4FDD\u5B58\u540E\u7EDF\u4E00\u6210\u56FD\u5BB6\u7EA7\u6807\u7B7E\u3002</div>
              </div>
              <div class="field">
                <label for="asset-role">\u7528\u9014\u6807\u7B7E</label>
                <input id="asset-role" name="role" placeholder="\u4F8B\u5982 edge / backup / test" />
              </div>
              <div class="field full section-intro">
                <label>\u8D26\u5355\u6210\u672C</label>
                <div class="field-note">\u6708\u6210\u672C\u3001\u8D85\u989D\u6210\u672C\u548C Provider \u6C47\u603B\u90FD\u4EE5\u8FD9\u91CC\u7684\u539F\u59CB\u8D26\u5355\u5B57\u6BB5\u5B9E\u65F6\u6298\u7B97\u3002</div>
              </div>
              <div class="field">
                <label for="asset-billing">\u8BA1\u8D39\u5468\u671F</label>
                <select id="asset-billing" name="billing_cycle">
                  ${ma()}
                </select>
              </div>
              <div class="field">
                <label for="asset-expire">\u5230\u671F\u65F6\u95F4</label>
                <input id="asset-expire" name="expires_at" type="date" />
              </div>
              <div class="field">
                <label for="asset-billing-amount">\u8D26\u5355\u91D1\u989D</label>
                <input id="asset-billing-amount" name="billing_amount" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 12.5" />
              </div>
              <div class="field">
                <label for="asset-billing-currency">\u5E01\u79CD</label>
                <select id="asset-billing-currency" name="billing_currency">
                  ${os()}
                </select>
              </div>
              <div class="field">
                <label for="asset-amortization-months">\u6298\u65E7\u6708\u6570</label>
                <input id="asset-amortization-months" name="amortization_months" type="number" min="1" step="1" placeholder="\u4E00\u6B21\u6027\u8D26\u5355\u5E38\u7528\uFF0C\u4F8B\u5982 24" />
              </div>
              <div class="field">
                <label for="asset-overage-price">\u8D85\u989D\u5355\u4EF7 / GB</label>
                <input id="asset-overage-price" name="overage_price_per_gb" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 0.8" />
              </div>
              <div class="field">
                <label for="asset-extra-fixed-cost">\u989D\u5916\u6708\u56FA\u5B9A\u6210\u672C</label>
                <input id="asset-extra-fixed-cost" name="extra_fixed_monthly_cost" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 3" />
              </div>
              <div class="field">
                <label for="asset-billing-started-at">\u8D26\u5355\u5F00\u59CB\u65F6\u95F4</label>
                <input id="asset-billing-started-at" name="billing_started_at" type="date" />
              </div>
              <div class="field full section-intro">
                <label>\u57FA\u7840\u7F51\u7EDC\u4E0E\u989D\u5EA6</label>
                <div class="field-note">\u8FD9\u91CC\u53EA\u4FDD\u7559 IP \u548C\u8D44\u6E90\u989D\u5EA6\u8FD9\u7C7B\u57FA\u7840\u8BC6\u522B\u4FE1\u606F\uFF1B\u7BA1\u7406\u5165\u53E3\u4E3B\u673A\u548C\u7AEF\u53E3\u653E\u5230\u201C\u7BA1\u7406\u94FE\u8DEF\u201D\u91CC\uFF0C\u907F\u514D\u7EE7\u7EED\u548C\u8282\u70B9\u5185\u90E8 sshd \u76D1\u542C\u7AEF\u53E3\u6DF7\u6DC6\u3002</div>
              </div>
              <div class="field">
                <label for="asset-public-ip">\u516C\u7F51 IPv4</label>
                <input id="asset-public-ip" name="public_ipv4" placeholder="\u4F8B\u5982 203.0.113.88" />
              </div>
              <div class="field">
                <label for="asset-public-ipv6">\u516C\u7F51 IPv6</label>
                <input id="asset-public-ipv6" name="public_ipv6" placeholder="\u4F8B\u5982 2408:xxxx::88" />
              </div>
              <div class="field">
                <label for="asset-private-ip">\u5185\u7F51 IPv4</label>
                <input id="asset-private-ip" name="private_ipv4" placeholder="\u4F8B\u5982 10.0.0.88" />
              </div>
              <div class="field full">
                <label>\u7EED\u8D39\u65B9\u5F0F</label>
                <label class="check-row">
                  <input id="asset-auto-renew" name="auto_renew" type="checkbox" />
                  <span>\u5F00\u542F\u81EA\u52A8\u7EED\u8D39</span>
                </label>
              </div>
              <div class="field">
                <label for="asset-bandwidth">\u5E26\u5BBD Mbps</label>
                <input id="asset-bandwidth" name="bandwidth_mbps" type="number" min="0" placeholder="\u4F8B\u5982 300" />
              </div>
              <div class="field">
                <label for="asset-traffic-quota">\u6D41\u91CF\u603B\u989D GB</label>
                <input id="asset-traffic-quota" name="traffic_quota_gb" type="number" min="0" placeholder="\u4F8B\u5982 2000" />
              </div>
              <div class="field">
                <label for="asset-traffic-used">\u5DF2\u7528\u6D41\u91CF GB</label>
                <input id="asset-traffic-used" name="traffic_used_gb" type="number" min="0" placeholder="\u4F8B\u5982 320" />
              </div>
              <div class="field full">
                <details class="modal-advanced-section" id="asset-routing-advanced">
                  <summary>
                    <span>\u9AD8\u7EA7\u94FE\u8DEF\u914D\u7F6E</span>
                    <span class="tiny">\u4EC5\u5728\u505A\u5165\u53E3\u6216 SSH \u8DF3\u677F\u65F6\u5C55\u5F00</span>
                  </summary>
                  <div class="modal-advanced-grid">
                    <div class="field full">
                      <label>\u4E1A\u52A1\u94FE\u8DEF</label>
                      <div class="field-note">\u53EA\u63CF\u8FF0\u7528\u6237\u5B9E\u9645\u63A5\u5165\u7EBF\u8DEF\uFF0C\u4E0D\u518D\u7ED9 SSH/\u63A2\u6D4B\u590D\u7528\u3002</div>
                    </div>
                    <div class="field">
                      <label for="asset-access-mode">\u4E1A\u52A1\u63A5\u5165\u65B9\u5F0F</label>
                      <select id="asset-access-mode" name="access_mode">
                        <option value="direct">\u76F4\u8FDE</option>
                        <option value="relay">\u7ECF\u4E2D\u8F6C</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="asset-entry-region">\u4E1A\u52A1\u5165\u53E3\u533A\u57DF</label>
                      <input
                        id="asset-entry-region"
                        name="entry_region"
                        data-location-scope="entry"
                        placeholder="\u652F\u6301\u8F93\u5165 \u9999\u6E2F / HK / HKG / Japan"
                        spellcheck="false"
                      />
                    </div>
                    <div class="field">
                      <label for="asset-route-direction">\u7EBF\u8DEF\u65B9\u5411</label>
                      <select id="asset-route-direction" name="route_direction">
                        <option value="">\u81EA\u52A8\u63A8\u65AD</option>
                        <option value="international_egress">\u56FD\u9645\u51FA\u53E3</option>
                        <option value="return_to_china">\u56DE\u56FD\u94FE\u8DEF</option>
                        <option value="regional_transit">\u533A\u57DF\u4E2D\u8F6C</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="asset-entry-host">\u516C\u7F51\u4E1A\u52A1\u5165\u53E3</label>
                      <input id="asset-entry-host" name="entry_host" placeholder="\u57DF\u540D\u6216\u516C\u7F51 IP\uFF1BLXC \u586B\u5BBF\u4E3B\u673A\u6620\u5C04\u5730\u5740" />
                    </div>
                    <div class="field">
                      <label for="asset-entry-port">\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3</label>
                      <input id="asset-entry-port" name="entry_port" type="number" min="1" max="65535" placeholder="\u516C\u7F51\u6620\u5C04\u7AEF\u53E3\uFF0C\u4F8B\u5982 443 / 8443" />
                    </div>
                    <div class="field">
                      <label for="asset-business-internal-host">\u5185\u90E8\u4E1A\u52A1\u5730\u5740</label>
                      <input id="asset-business-internal-host" name="business_internal_host" placeholder="\u4F8B\u5982 10.0.0.12\uFF1B\u666E\u901A VPS \u53EF\u7559\u7A7A" />
                    </div>
                    <div class="field">
                      <label for="asset-business-internal-port">\u5185\u90E8\u4E1A\u52A1\u7AEF\u53E3</label>
                      <input id="asset-business-internal-port" name="business_internal_port" type="number" min="1" max="65535" placeholder="\u5BB9\u5668\u5185\u90E8\u670D\u52A1\u7AEF\u53E3" />
                    </div>
                    <div class="field">
                      <label for="asset-service-listen-host">\u670D\u52A1\u76D1\u542C\u5730\u5740</label>
                      <input id="asset-service-listen-host" name="service_listen_host" placeholder="\u9ED8\u8BA4 0.0.0.0" />
                    </div>
                    <div class="field">
                      <label for="asset-service-listen-port">\u670D\u52A1\u76D1\u542C\u7AEF\u53E3</label>
                      <input id="asset-service-listen-port" name="service_listen_port" type="number" min="1" max="65535" placeholder="sing-box / HY2 \u5185\u90E8\u76D1\u542C\u7AEF\u53E3" />
                    </div>
                    <div class="field" data-business-relay-field>
                      <label for="asset-relay-node-id">\u4E1A\u52A1\u5165\u53E3\u8282\u70B9</label>
                      <select id="asset-relay-node-id" name="relay_node_id">
                        <option value="">\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9</option>
                      </select>
                    </div>
                    <div class="field full" data-business-relay-field>
                      <label for="asset-route-note">\u4E1A\u52A1\u94FE\u8DEF\u8BF4\u660E</label>
                      <textarea id="asset-route-note" name="route_note" placeholder="\u4F8B\u5982\uFF1A\u4E2D\u56FD -> \u9999\u6E2F\u4E2D\u8F6C -> \u65B0\u52A0\u5761\u843D\u5730\u3002"></textarea>
                    </div>
                    <div class="field full">
                      <label>\u7BA1\u7406\u94FE\u8DEF</label>
                      <div class="field-note">\u4E13\u95E8\u63CF\u8FF0\u63A7\u5236\u9762\u600E\u4E48 SSH \u63A5\u7BA1\u8FD9\u53F0\u8282\u70B9\u3002\u7BA1\u7406\u5165\u53E3\u586B\u5199\u5E73\u53F0\u771F\u6B63\u8FDE\u63A5\u7684\u4E3B\u673A\u548C\u7AEF\u53E3\uFF1B\u8282\u70B9\u5185\u90E8 sshd \u76D1\u542C\u7AEF\u53E3\u901A\u5E38\u4ECD\u662F 22\uFF0C\u4E0D\u8981\u548C\u5916\u90E8\u6620\u5C04\u7AEF\u53E3\u6DF7\u586B\u3002</div>
                    </div>
                    <div class="field">
                      <label for="asset-management-access-mode">\u7BA1\u7406\u63A5\u5165\u65B9\u5F0F</label>
                      <select id="asset-management-access-mode" name="management_access_mode">
                        <option value="direct">SSH \u76F4\u8FDE</option>
                        <option value="relay">SSH \u7ECF\u4E2D\u8F6C</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="asset-management-ssh-host">\u7BA1\u7406\u5165\u53E3\u4E3B\u673A</label>
                      <input id="asset-management-ssh-host" name="management_ssh_host" placeholder="\u4F8B\u5982 151.242.85.89\uFF1B\u7559\u7A7A\u65F6\u6309\u8282\u70B9\u516C\u7F51/\u5185\u7F51\u81EA\u52A8\u63A8\u5BFC" />
                    </div>
                    <div class="field">
                      <label for="asset-management-ssh-port">\u7BA1\u7406\u5165\u53E3\u7AEF\u53E3</label>
                      <input id="asset-management-ssh-port" name="management_ssh_port" type="number" min="1" max="65535" placeholder="\u666E\u901A VPS \u4E3A 22\uFF1BLXC/NAT \u586B\u5916\u90E8\u6620\u5C04\u7AEF\u53E3" />
                      <div class="field-note">\u8FD9\u91CC\u586B\u63A7\u5236\u9762\u771F\u6B63\u8981\u8FDE\u7684\u5916\u90E8\u7AEF\u53E3\uFF0C\u4E0D\u662F\u5BB9\u5668\u5185 sshd \u76D1\u542C\u7AEF\u53E3\u3002</div>
                    </div>
                    <div class="field">
                      <label for="asset-management-ssh-user">SSH \u7528\u6237</label>
                      <input id="asset-management-ssh-user" name="management_ssh_user" placeholder="\u4F8B\u5982 root / admin" />
                    </div>
                    <div class="field">
                      <label for="asset-management-internal-host">\u5185\u90E8 SSH \u5730\u5740</label>
                      <input id="asset-management-internal-host" name="management_internal_host" placeholder="\u4F8B\u5982 10.0.0.12\uFF1B\u666E\u901A VPS \u53EF\u7559\u7A7A" />
                    </div>
                    <div class="field">
                      <label for="asset-management-internal-port">\u5185\u90E8 sshd \u7AEF\u53E3</label>
                      <input id="asset-management-internal-port" name="management_internal_port" type="number" min="1" max="65535" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="asset-management-relay-strategy">\u7BA1\u7406\u4E2D\u8F6C\u7B56\u7565</label>
                      <select id="asset-management-relay-strategy" name="management_relay_strategy">
                        <option value="auto">\u81EA\u52A8</option>
                        <option value="tcp_forward">TCP \u8F6C\u53D1</option>
                        <option value="exec_nc">NC \u6865\u63A5</option>
                      </select>
                      <div class="field-note">\u81EA\u52A8\u6A21\u5F0F\u4F1A\u4F18\u5148\u4F7F\u7528\u6807\u51C6 SSH TCP \u8F6C\u53D1\uFF1B\u5982\u679C\u8DF3\u677F\u7981\u7528 tcp forwarding\uFF0C\u4F1A\u81EA\u52A8\u9000\u56DE\u5230 NC \u6865\u63A5\u3002</div>
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="asset-management-relay-node-id">\u7BA1\u7406\u8DF3\u677F\u8282\u70B9</label>
                      <select id="asset-management-relay-node-id" name="management_relay_node_id">
                        <option value="">\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F</option>
                      </select>
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="asset-management-proxy-host">SSH \u4EE3\u7406\u4E3B\u673A</label>
                      <input id="asset-management-proxy-host" name="management_proxy_host" placeholder="\u672A\u7EB3\u7BA1\u4EE3\u7406\u53EF\u586B\u57DF\u540D\u6216 IP\uFF0C\u4F8B\u5982 hk-proxy.example.com" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="asset-management-proxy-port">SSH \u4EE3\u7406\u7AEF\u53E3</label>
                      <input id="asset-management-proxy-port" name="management_proxy_port" type="number" min="1" max="65535" placeholder="\u9ED8\u8BA4 22\uFF0C\u6309\u4EE3\u7406\u673A\u5B9E\u9645\u7AEF\u53E3\u586B\u5199" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="asset-management-proxy-user">SSH \u4EE3\u7406\u7528\u6237</label>
                      <input id="asset-management-proxy-user" name="management_proxy_user" placeholder="\u4F8B\u5982 jump / root" />
                    </div>
                    <div class="field" data-management-relay-field>
                      <label for="asset-management-proxy-label">SSH \u4EE3\u7406\u5907\u6CE8\u540D</label>
                      <input id="asset-management-proxy-label" name="management_proxy_label" placeholder="\u4F8B\u5982 \u9999\u6E2F\u4EE3\u7406 / \u4E1C\u4EAC\u5821\u5792\u673A" />
                    </div>
                    <div class="field full" data-management-relay-field>
                      <label for="asset-management-route-note">\u7BA1\u7406\u94FE\u8DEF\u8BF4\u660E</label>
                      <textarea id="asset-management-route-note" name="management_route_note" placeholder="\u4F8B\u5982\uFF1A\u63A7\u5236\u9762 -> \u9999\u6E2F SSH \u4EE3\u7406 -> \u8282\u70B9\u3002"></textarea>
                    </div>
                  </div>
                </details>
              </div>
              <div class="field full">
                <label for="asset-cost-note">\u6210\u672C\u5907\u6CE8</label>
                <textarea id="asset-cost-note" name="cost_note" placeholder="\u4F8B\u5982\uFF1A\u8D85\u989D\u6D41\u91CF\u8DDF\u968F\u5382\u5546\u6708\u5E95\u7ED3\u7B97\uFF0C\u5E26\u5BBD\u5347\u7EA7\u5355\u72EC\u8BA1\u8D39\u3002"></textarea>
              </div>
              <div class="field full">
                <label for="asset-note">\u5907\u6CE8</label>
                <textarea id="asset-note" name="note" placeholder="\u4F8B\u5982\uFF1A\u5DF2\u81EA\u52A8\u6CE8\u518C\uFF0C\u8D26\u76EE\u4FE1\u606F\u540E\u8865\u3002"></textarea>
                <div class="field-note">\u81EA\u52A8\u6CE8\u518C\u8282\u70B9\u7684\u7CFB\u7EDF\u4FE1\u606F\u7EE7\u7EED\u6765\u81EA bootstrap\uFF0C\u4E0A\u9762\u8FD9\u4E9B\u8D44\u4EA7\u5B57\u6BB5\u5219\u5141\u8BB8\u4F60\u540E\u8865\u548C\u7EF4\u62A4\u3002</div>
              </div>
              <div class="field full modal-footer-row">
                <div class="modal-actions">
                  <button class="button primary" type="submit">\u4FDD\u5B58\u8D44\u4EA7\u4FE1\u606F</button>
                  <button class="button ghost" type="button" id="asset-reset">\u6062\u590D\u5F53\u524D\u503C</button>
                </div>
                <div id="asset-message" aria-live="polite"></div>
              </div>
            </form>
          </div>
        </div>
      </div>
    `}return{assetModalTemplate:e,manualModalTemplate:t}}function Ri(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,formatDateInput:r,getCurrentNode:o,getNodeDisplayName:_,page:S,refreshRuntimeData:P,renderCurrentContent:T,toNumberOrNull:I,upsertNode:g}=t,{assetModalTemplate:w,manualModalTemplate:E}=Bi(),{bindLocationAutocomplete:C}=ur({documentRef:s}),{buildAssetPayload:f,buildManualNodePayload:h}=Li({findNodeById:i=>e.nodes.find(l=>l.id===i)||null,toNumberOrNull:I}),{bindAssetModalCoreEvents:D,bindAssetModalOpenTriggers:q,bindEscapeClose:G,bindManualModalEvents:Y}=Ii({documentRef:s});function se(i=null){e.assetEditor.targetNodeId=i||null}function te(i=null){let l=String(i||"").trim(),p=['<option value="">\u672A\u7ED1\u5B9A\u5382\u5546\u53F0\u8D26</option>',...e.providers.map(u=>{let O=String(u.id||""),K=O===l?" selected":"",W=u.account_name?`${u.name||u.id} \xB7 ${u.account_name}`:u.name||u.id;return`<option value="${a(O)}"${K}>${a(W)}</option>`})];return l&&!e.providers.some(u=>String(u.id||"")===l)&&p.push(`<option value="${a(l)}" selected>${a(`${l} \xB7 \u5F53\u524D\u53F0\u8D26\u5DF2\u4E0D\u5B58\u5728`)}</option>`),p.join("")}function X(i,l){if(!i||!l)return;let p=e.providers.find(u=>u.id===i.value);if(p){l.value=p.name||"",l.readOnly=!0,l.dataset.lockedByProvider="1";return}l.dataset.lockedByProvider==="1"&&(l.value=""),l.readOnly=!1,delete l.dataset.lockedByProvider}function Z(i,l,p){i&&(i.value=we(l,{scope:p})||String(l||"").trim()||"")}function re(i=null,l={}){let p=String(i||"").trim(),u=String(l.excludeNodeId||"").trim(),O=l.placeholder||"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8282\u70B9",K=[...e.nodes].filter(W=>String(W?.id||"")!==u).sort((W,U)=>_(W).localeCompare(_(U),"zh-Hans-CN"));return[`<option value="">${a(O)}</option>`,...K.map(W=>{let U=String(W?.id||""),x=U===p?" selected":"",L=Le(W?.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0\u56FD\u5BB6"}),y=`${_(W)} \xB7 ${L}`;return`<option value="${a(U)}"${x}>${a(y)}</option>`}),...p&&!K.some(W=>String(W?.id||"")===p)?[`<option value="${a(p)}" selected>${a(`${p} \xB7 \u5F53\u524D\u8282\u70B9\u53F0\u8D26\u91CC\u5DF2\u4E0D\u5B58\u5728`)}</option>`]:[]].join("")}function H(i,l={}){if(!i)return;let p=l.businessModeSelector?i.querySelector(l.businessModeSelector):null,u=l.managementModeSelector?i.querySelector(l.managementModeSelector):null;i.querySelectorAll("[data-business-relay-field]").forEach(O=>{O.hidden=p?p.value!=="relay":!1}),i.querySelectorAll("[data-management-relay-field]").forEach(O=>{O.hidden=u?u.value!=="relay":!1})}function $(i={}){let l=I(i.managementPort),p=I(i.managementInternalPort);return!!(String(i.businessMode||"").trim()==="relay"||String(i.managementMode||"").trim()==="relay"||String(i.proxyHost||"").trim()||String(i.routeDirection||"").trim()||String(i.entryHost||"").trim()||String(i.entryPort||"").trim()||String(i.businessInternalHost||"").trim()||String(i.businessInternalPort||"").trim()||String(i.serviceListenHost||"").trim()||String(i.serviceListenPort||"").trim()||String(i.managementHost||"").trim()||l!==null&&l!==22||String(i.managementInternalHost||"").trim()||p!==null&&p!==22)}function A(i,l){let p=s.getElementById(i);p&&(p.value=l??"")}function d(i={}){return i.external_host||i.host||""}function c(i={}){return i.external_port??i.port??null}function m(i={}){return i.internal_host||""}function b(i={}){return i.internal_port??null}function v(i={}){return i.listen_host||i.host||i.internal_host||""}function N(i={}){return i.listen_port??i.port??i.internal_port??null}function B(i,l,p=[]){if(!i||typeof l!="function")return;let u=()=>{$(l())&&(i.open=!0)};p.forEach(O=>{O?.addEventListener("input",u),O?.addEventListener("change",u)})}function z(i=e.nodes){let l=e.assetEditor.targetNodeId;if(l){let p=i.find(u=>u.id===l);if(p)return p}return o(i)}function M(){let i=s.getElementById("manual-modal"),l=s.getElementById("open-manual-modal"),p=s.getElementById("close-manual-modal"),u=s.getElementById("manual-node-form"),O=s.getElementById("manual-reset"),K=s.getElementById("manual-message"),W=s.getElementById("manual-provider-id"),U=s.getElementById("manual-provider"),x=s.getElementById("manual-region"),L=s.getElementById("manual-entry-region"),y=s.getElementById("manual-relay-node-id"),j=s.getElementById("manual-management-relay-node-id"),k=s.getElementById("manual-access-mode"),V=s.getElementById("manual-management-access-mode"),ae=s.getElementById("manual-route-direction"),J=s.getElementById("manual-entry-host"),ce=s.getElementById("manual-entry-port"),F=s.getElementById("manual-business-internal-host"),ue=s.getElementById("manual-business-internal-port"),he=s.getElementById("manual-service-listen-host"),$e=s.getElementById("manual-service-listen-port"),ge=s.getElementById("manual-management-ssh-host"),ee=s.getElementById("manual-management-ssh-port"),Q=s.getElementById("manual-management-internal-host"),ie=s.getElementById("manual-management-internal-port"),oe=s.getElementById("manual-management-proxy-host"),de=s.getElementById("manual-routing-advanced");if(!i||!p||!u||!K||i.dataset.bound==="1")return;i.dataset.bound="1";let fe=()=>({businessMode:k?.value,managementMode:V?.value,proxyHost:oe?.value,routeDirection:ae?.value,entryHost:J?.value,entryPort:ce?.value,businessInternalHost:F?.value,businessInternalPort:ue?.value,serviceListenHost:he?.value,serviceListenPort:$e?.value,managementHost:ge?.value,managementPort:ee?.value,managementInternalHost:Q?.value,managementInternalPort:ie?.value}),ye=()=>{W&&(W.innerHTML=te(W.value||null)),Z(x,x?.value,"region"),Z(L,L?.value,"entry"),y&&(y.innerHTML=re(y.value||null,{placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9"})),j&&(j.innerHTML=re(j.value||null,{placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F"})),X(W,U),H(u,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),de&&(de.open=$(fe()))},Se=()=>{ye(),i.classList.add("open"),p.focus()},be=()=>{i.classList.remove("open"),l?.focus()};Y({modal:i,openButton:l,closeButton:p,form:u,resetButton:O,message:K,open:Se,close:be}),C(i),W?.addEventListener("change",()=>{X(W,U)}),k?.addEventListener("change",()=>{H(u,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),de&&$(fe())&&(de.open=!0)}),V?.addEventListener("change",()=>{H(u,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),de&&$(fe())&&(de.open=!0)}),oe?.addEventListener("input",()=>{de&&$(fe())&&(de.open=!0)}),B(de,fe,[ae,J,ce,F,ue,he,$e,ge,ee,Q,ie,oe]),O?.addEventListener("click",()=>{setTimeout(ye,0)}),u.addEventListener("submit",async ke=>{ke.preventDefault(),K.innerHTML="";let le=new FormData(u),Ee=h(le);try{let Ie=await n("/api/v1/nodes/manual",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Ee)}),Pe=await Ie.json();if(!Ie.ok)throw new Error(Pe.details?.join("\uFF0C")||Pe.message||"\u4FDD\u5B58\u5931\u8D25");g(Pe.node),await P?.(),T(),K.innerHTML='<div class="message success">\u8282\u70B9\u5DF2\u5F55\u5165\u6210\u529F\uFF0C\u5217\u8868\u5DF2\u66F4\u65B0\u3002</div>',setTimeout(()=>{u.reset(),K.innerHTML="",be()},600)}catch(Ie){K.innerHTML=`<div class="message error">${Ie instanceof Error?Ie.message:"\u4FDD\u5B58\u5931\u8D25"}</div>`}}),G(i,be)}function R(){let i=s.getElementById("asset-modal"),l=s.getElementById("open-asset-modal"),p=s.getElementById("close-asset-modal"),u=s.getElementById("asset-form"),O=s.getElementById("asset-reset"),K=s.getElementById("asset-message"),W=s.getElementById("asset-node-summary"),U=s.getElementById("asset-provider-id"),x=s.getElementById("asset-provider"),L=s.getElementById("asset-region"),y=s.getElementById("asset-entry-region"),j=s.getElementById("asset-relay-node-id"),k=s.getElementById("asset-management-relay-node-id"),V=s.getElementById("asset-access-mode"),ae=s.getElementById("asset-management-access-mode"),J=s.getElementById("asset-route-direction"),ce=s.getElementById("asset-entry-host"),F=s.getElementById("asset-entry-port"),ue=s.getElementById("asset-business-internal-host"),he=s.getElementById("asset-business-internal-port"),$e=s.getElementById("asset-service-listen-host"),ge=s.getElementById("asset-service-listen-port"),ee=s.getElementById("asset-management-ssh-host"),Q=s.getElementById("asset-management-ssh-port"),ie=s.getElementById("asset-management-internal-host"),oe=s.getElementById("asset-management-internal-port"),de=s.getElementById("asset-management-proxy-host"),fe=s.getElementById("asset-routing-advanced");if(!i||!p||!u||!K)return;let ye=()=>({businessMode:V?.value,managementMode:ae?.value,proxyHost:de?.value,routeDirection:J?.value,entryHost:ce?.value,entryPort:F?.value,businessInternalHost:ue?.value,businessInternalPort:he?.value,serviceListenHost:$e?.value,serviceListenPort:ge?.value,managementHost:ee?.value,managementPort:Q?.value,managementInternalHost:ie?.value,managementInternalPort:oe?.value}),Se=()=>{let le=z(e.nodes);if(!le){W&&(W.textContent="\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A-");return}let Ee=le.endpoints?.management||{},Ie=le.endpoints?.business_ingress||{},Pe=le.endpoints?.service_listen||{},tt=d(Ee)||le.management?.ssh_host||le.ssh_host||"",ze=c(Ee)??le.management?.ssh_port??le.ssh_port??le.facts?.ssh_port??22,Qe=m(Ee)||le.management?.ssh_internal_host||le.management?.internal_ssh_host||le.management?.internal_host||"",xt=b(Ee)??le.management?.ssh_internal_port??le.management?.internal_ssh_port??le.management?.internal_port??"",dt=d(Ie)||le.networking?.entry_host||"",Ft=c(Ie)??le.networking?.entry_port??"",qt=m(Ie)||le.networking?.internal_host||"",ut=b(Ie)??le.networking?.internal_port??"",We=v(Pe),ve=N(Pe);W&&(W.textContent=`\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A${_(le)} \xB7 ${le.id}`),U&&(U.innerHTML=te(le.provider_id||null)),Z(L,le.labels?.region,"region"),Z(y,le.networking?.entry_region,"entry"),j&&(j.innerHTML=re(le.networking?.relay_node_id||null,{excludeNodeId:le.id,placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9"})),k&&(k.innerHTML=re(le.management?.relay_node_id||null,{excludeNodeId:le.id,placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F"})),s.getElementById("asset-provider").value=le.labels?.provider||"",s.getElementById("asset-role").value=le.labels?.role||"",s.getElementById("asset-public-ip").value=le.facts?.public_ipv4||"",s.getElementById("asset-public-ipv6").value=le.facts?.public_ipv6||"",s.getElementById("asset-private-ip").value=le.facts?.private_ipv4||"",s.getElementById("asset-billing").value=le.commercial?.billing_cycle||"",s.getElementById("asset-billing-amount").value=le.commercial?.billing_amount??"",Ai(s.getElementById("asset-billing-currency"),le.commercial?.billing_currency||""),s.getElementById("asset-amortization-months").value=le.commercial?.amortization_months??"",s.getElementById("asset-overage-price").value=le.commercial?.overage_price_per_gb??"",s.getElementById("asset-extra-fixed-cost").value=le.commercial?.extra_fixed_monthly_cost??"",s.getElementById("asset-billing-started-at").value=r(le.commercial?.billing_started_at),s.getElementById("asset-expire").value=r(le.commercial?.expires_at),s.getElementById("asset-access-mode").value=le.networking?.access_mode||"direct",A("asset-route-direction",le.networking?.route_direction||""),A("asset-entry-host",dt),A("asset-entry-port",Ft),A("asset-business-internal-host",qt),A("asset-business-internal-port",ut),A("asset-service-listen-host",We),A("asset-service-listen-port",ve),A("asset-management-ssh-host",tt),A("asset-management-ssh-port",ze),s.getElementById("asset-management-access-mode").value=le.management?.access_mode||"direct",s.getElementById("asset-management-ssh-user").value=le.management?.ssh_user||"",A("asset-management-internal-host",Qe),A("asset-management-internal-port",xt),s.getElementById("asset-management-relay-strategy").value=le.management?.relay_strategy||"auto",s.getElementById("asset-management-proxy-host").value=le.management?.proxy_host||"",s.getElementById("asset-management-proxy-port").value=le.management?.proxy_port??"",s.getElementById("asset-management-proxy-user").value=le.management?.proxy_user||"",s.getElementById("asset-management-proxy-label").value=le.management?.proxy_label||"",s.getElementById("asset-auto-renew").checked=!!le.commercial?.auto_renew,s.getElementById("asset-bandwidth").value=le.commercial?.bandwidth_mbps??"",s.getElementById("asset-traffic-quota").value=le.commercial?.traffic_quota_gb??"",s.getElementById("asset-traffic-used").value=le.commercial?.traffic_used_gb??"",s.getElementById("asset-route-note").value=le.networking?.route_note||"",s.getElementById("asset-management-route-note").value=le.management?.route_note||"",s.getElementById("asset-cost-note").value=le.commercial?.cost_note||"",s.getElementById("asset-note").value=le.commercial?.note||"",X(U,x),H(u,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&(fe.open=$(ye()))},be=()=>{Se(),K.innerHTML="",i.classList.add("open")},ke=()=>{i.classList.remove("open"),S!=="node-detail"&&se(null)};i.dataset.coreBound!=="1"&&(i.dataset.coreBound="1",C(i),U?.addEventListener("change",()=>{X(U,x)}),V?.addEventListener("change",()=>{H(u,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&$(ye())&&(fe.open=!0)}),ae?.addEventListener("change",()=>{H(u,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&$(ye())&&(fe.open=!0)}),de?.addEventListener("input",()=>{fe&&$(ye())&&(fe.open=!0)}),B(fe,ye,[J,ce,F,ue,he,$e,ge,ee,Q,ie,oe,de]),O?.addEventListener("click",()=>{setTimeout(Se,0)}),D({modal:i,closeButton:p,close:ke,resetButton:O,fillForm:Se}),u.onsubmit=async le=>{le.preventDefault(),K.innerHTML="";let Ee=u.querySelector('button[type="submit"]');if(Ee?.dataset.submitting==="true")return;let Ie=new FormData(u),Pe=z(e.nodes);if(!Pe){K.innerHTML='<div class="message error">\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u3002</div>';return}let tt=f(Ie);Ee&&(Ee.dataset.submitting="true",Ee.disabled=!0);try{let ze=await n(`/api/v1/nodes/${encodeURIComponent(Pe.id)}/assets`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(tt)}),Qe=await ze.json();if(!ze.ok)throw new Error(Qe.details?.join("\uFF0C")||Qe.message||"\u4FDD\u5B58\u5931\u8D25");g(Qe.node),await P?.(),T(),K.innerHTML='<div class="message success">\u8D44\u4EA7\u4FE1\u606F\u5DF2\u66F4\u65B0\u3002</div>',setTimeout(()=>{K.innerHTML="",ke()},500)}catch(ze){K.innerHTML=`<div class="message error">${ze instanceof Error?ze.message:"\u4FDD\u5B58\u5931\u8D25"}</div>`}finally{Ee&&(delete Ee.dataset.submitting,Ee.disabled=!1)}},G(i,ke)),q({openButton:l,onOpenCurrentNode:()=>{let le=o(e.nodes);se(le?.id||null),be()},onOpenFromNodeId:le=>{se(le),be()}})}return{assetModalTemplate:w,manualModalTemplate:E,setupAssetModal:R,setupManualModal:M}}function Oi(t={}){let{getPlatformSshKeyState:e}=t;function s(_=e()){let S=typeof _=="string"?_:_?.status;return S==="ready"?"active":S==="partial"?"degraded":S==="invalid"?"failed":"new"}function a(_=e()){let S=typeof _=="string"?_:_?.status;return S==="ready"?"\u5DF2\u5C31\u7EEA":S==="partial"?"\u7F3A\u5C11\u516C\u94A5":S==="invalid"?"\u79C1\u94A5\u5F02\u5E38":"\u5F85\u751F\u6210"}function n(_=e()){let S=typeof _=="string"?_:_?.source;return S==="env"?"\u73AF\u5883\u53D8\u91CF":S==="managed"?"\u5E73\u53F0\u6258\u7BA1":"\u5C1A\u672A\u914D\u7F6E"}function r(_=e()){return _?.bootstrap_ready?"\u53EF\u81EA\u52A8\u5199\u5165 authorized_keys":_?.available?"\u79C1\u94A5\u53EF\u7528\uFF0C\u4F46\u6682\u65F6\u4E0D\u80FD\u81EA\u52A8\u6CE8\u5165\u516C\u94A5":"\u5C1A\u4E0D\u80FD\u81EA\u52A8\u6CE8\u5165"}function o(_=e()){let S=String(_?.public_key||"").trim();return S?S.length>110?`${S.slice(0,108)}...`:S:"\u5F53\u524D\u8FD8\u6CA1\u6709\u5E73\u53F0\u516C\u94A5"}return{formatPlatformPublicKeyPreview:o,formatPlatformSshBootstrapState:r,formatPlatformSshSource:n,platformSshStatusClass:s,platformSshStatusLabel:a}}function Di(t={}){let{escapeHtml:e,getBootstrapScriptUrl:s,getPlatformBaseUrl:a,getPrimaryBootstrapToken:n,shellQuote:r}=t;function o(){return'command -v apk >/dev/null 2>&1 && { apk update && apk add --no-cache curl openssh ca-certificates; } || echo "\u5F53\u524D\u4E0D\u662F Alpine\uFF0C\u6216 apk \u4E0D\u53EF\u7528" >&2; ssh-keygen -A >/dev/null 2>&1 || true; rc-update add sshd default >/dev/null 2>&1 || true; rc-service sshd start >/dev/null 2>&1 || /usr/sbin/sshd >/dev/null 2>&1 || true'}function _(){return"command -v apk >/dev/null 2>&1 && [ -f /etc/apk/repositories ] && [ ! -f /etc/apk/repositories.airport.bak ] && cp /etc/apk/repositories /etc/apk/repositories.airport.bak 2>/dev/null || true; command -v apk >/dev/null 2>&1 && [ -f /etc/apk/repositories ] && sed -i 's#https\\?://[^ ]*alpinelinux\\.org/alpine#https://mirrors.aliyun.com/alpine#g' /etc/apk/repositories || true"}function S(g=null,w={}){let E=P(g,w);if(!E)return"# \u8BF7\u5148\u521B\u5EFA\u4E00\u4E2A\u53EF\u7528\u7684\u6CE8\u518C\u4EE4\u724C";let C=r(E);return`if command -v curl >/dev/null 2>&1; then curl -fsSL ${C} | sh; elif command -v wget >/dev/null 2>&1; then wget -qO- ${C} | sh; else echo "\u8BF7\u5148\u5B89\u88C5 curl \u6216 wget \u540E\u518D\u6267\u884C\u63A5\u7BA1" >&2; fi`}function P(g=null,w={}){let E=g||n()?.token||"";if(!E)return"";let C=w.sshPort||"22",f=String(w.hostname||"").trim(),h=String(w.publicIpv4||"").trim(),D=String(w.provider||"").trim(),q=String(w.region||"").trim(),G=new URL("/bootstrap/enroll.sh",`${a()}/`);return G.searchParams.set("token",E),G.searchParams.set("ssh_port",C),f&&G.searchParams.set("hostname",f),h&&G.searchParams.set("public_ipv4",h),D&&G.searchParams.set("provider",D),q&&G.searchParams.set("region",q),G.toString()}function T(g=null){let w=_(),E=o(),C=S(g);return`# \u6B65\u9AA4 1\uFF1A\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90
${w}

# \u6B65\u9AA4 2\uFF1A\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6
${E}

# \u6B65\u9AA4 3\uFF1A\u6267\u884C\u4E00\u952E\u63A5\u7BA1
${C}`}function I(g=null,w={}){let E=_(),C=o(),f=S(g),h=w.compact?"bootstrap-command-pair bootstrap-command-pair-compact":"bootstrap-command-pair",D=w.mirrorId?` id="${w.mirrorId}"`:"",q=w.prepareId?` id="${w.prepareId}"`:"",G=w.enrollId?` id="${w.enrollId}"`:"";if(w.singleScript)return`
      <div class="${h}">
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${w.enrollLabel||"\u4E00\u952E"}</span>
            <strong>${w.enrollTitle||"\u6267\u884C\u7EB3\u7BA1\u811A\u672C"}</strong>
            <span>${w.enrollHint||"\u590D\u5236\u5230\u65B0\u8BBE\u5907 root shell \u4E2D\u6267\u884C\u5373\u53EF\u3002"}</span>
          </div>
          <div class="command-box"><code${G}>${e(f)}</code></div>
        </div>
      </div>
    `;let Y=w.mirrorLabel||"\u6B65\u9AA4 1",se=w.mirrorTitle||"\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",te=w.mirrorHint||"\u56FD\u5185 Alpine \u8282\u70B9\u5EFA\u8BAE\u5148\u5207\u5230\u963F\u91CC\u4E91\u955C\u50CF\u3002",X=w.prepareLabel||"\u6B65\u9AA4 2",Z=w.prepareTitle||"\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",re=w.prepareHint||"\u8865\u9F50 curl\u3001openssh \u548C\u8BC1\u4E66\u540E\uFF0C\u518D\u7EE7\u7EED\u63A5\u7BA1\u3002",H=w.enrollLabel||"\u6B65\u9AA4 3",$=w.enrollTitle||"\u6267\u884C\u4E00\u952E\u63A5\u7BA1\u811A\u672C",A=w.enrollHint||"\u524D\u4E24\u6B65\u5B8C\u6210\u540E\uFF0C\u518D\u6267\u884C\u771F\u6B63\u7684\u6CE8\u518C\u63A5\u7BA1\u3002";return`
      <div class="${h}">
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${Y}</span>
            <strong>${se}</strong>
            <span>${te}</span>
          </div>
          <div class="command-box"><code${D}>${e(E)}</code></div>
        </div>
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${X}</span>
            <strong>${Z}</strong>
            <span>${re}</span>
          </div>
          <div class="command-box"><code${q}>${e(C)}</code></div>
        </div>
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${H}</span>
            <strong>${$}</strong>
            <span>${A}</span>
          </div>
          <div class="command-box"><code${G}>${e(f)}</code></div>
        </div>
      </div>
    `}return{getBootstrapCommand:T,getBootstrapEnrollCommand:S,getBootstrapEnrollScriptUrl:P,getBootstrapMirrorCommand:_,getBootstrapPrepareCommand:o,renderBootstrapCommandPair:I}}function Hi(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,getBootstrapScriptUrl:r,getPlatformBaseUrl:o,getPlatformSshKeyState:_,getPrimaryBootstrapToken:S,navigatorRef:P=navigator,page:T,renderCurrentContent:I,shellQuote:g,toNumberOrNull:w,upsertBootstrapToken:E,windowRef:C=window}=t,{getBootstrapCommand:f,getBootstrapEnrollCommand:h,getBootstrapMirrorCommand:D,getBootstrapPrepareCommand:q,renderBootstrapCommandPair:G}=Di({escapeHtml:a,getBootstrapScriptUrl:r,getPlatformBaseUrl:o,getPrimaryBootstrapToken:S,shellQuote:g}),{formatPlatformPublicKeyPreview:Y,formatPlatformSshBootstrapState:se,formatPlatformSshSource:te,platformSshStatusClass:X,platformSshStatusLabel:Z}=Oi({getPlatformSshKeyState:_});function re(){let N=S(),B=o(),z=_(),M=D(),R=h(),i=q();s.querySelectorAll("#bootstrap-command-mirror, #bootstrap-command-inline-mirror, #modal-command-mirror").forEach(O=>{O.textContent=M}),s.querySelectorAll("#bootstrap-command-prepare, #bootstrap-command-inline-prepare, #modal-command-prepare").forEach(O=>{O.textContent=i}),s.querySelectorAll("#bootstrap-command-enroll, #bootstrap-command-inline-enroll, #modal-command-enroll").forEach(O=>{O.textContent=R});let l=s.getElementById("current-bootstrap-token");l&&(l.textContent=N?N.label||N.id:"\u672A\u914D\u7F6E");let p=s.getElementById("current-bootstrap-base");p&&(p.textContent=B);let u=s.getElementById("current-platform-ssh");u&&(u.textContent=Z(z))}function H(N=T){return N==="nodes"}function $(N=T){return["nodes","tokens"].includes(N)}function A(){return`
      <div class="modal-backdrop" id="enroll-modal">
        <div class="modal">
          <div class="modal-body">
            <div class="modal-head">
              <div>
                <h3>\u7EB3\u7BA1\u65B0\u8282\u70B9</h3>
                <p>\u76EE\u6807\u662F\u8BA9\u65B0\u673A\u5668\u81EA\u5DF1\u5B8C\u6210\u767B\u8BB0\uFF0C\u518D\u8FDB\u5165\u5E73\u53F0\u63A7\u5236\u9762\uFF0C\u800C\u4E0D\u662F\u9760\u624B\u5DE5\u5F55\u8868\u3002</p>
              </div>
              <button class="close" id="close-enroll-modal" aria-label="\u5173\u95ED">\xD7</button>
            </div>
            <div class="guide-list">
              <section class="guide-card">
                <span class="guide-step">\u547D\u4EE4\u533A</span>
                <h4>\u590D\u5236\u4E0B\u9762 1 \u6761\u547D\u4EE4\u5230\u65B0\u8BBE\u5907\u6267\u884C</h4>
                <p>\u811A\u672C\u4F1A\u81EA\u52A8\u6362\u6E90\u3001\u8865\u9F50\u4F9D\u8D56\u3001\u542F\u52A8 SSH\uFF0C\u5E76\u628A\u8282\u70B9\u6CE8\u518C\u5230\u63A7\u5236\u9762\u3002</p>
                <form class="form-grid" id="bootstrap-command-options">
                  <div class="field">
                    <label for="bootstrap-option-hostname">\u4E3B\u673A\u540D</label>
                    <input id="bootstrap-option-hostname" name="hostname" placeholder="\u4F8B\u5982 br1" />
                  </div>
                  <div class="field">
                    <label for="bootstrap-option-public-ipv4">\u516C\u7F51 IPv4</label>
                    <input id="bootstrap-option-public-ipv4" name="public_ipv4" placeholder="\u4F8B\u5982 163.176.224.226" />
                  </div>
                  <div class="field">
                    <label for="bootstrap-option-ssh-port">\u5916\u90E8 SSH \u7AEF\u53E3</label>
                    <input id="bootstrap-option-ssh-port" name="ssh_port" value="22" placeholder="LXC \u6620\u5C04\u7AEF\u53E3\uFF0C\u4F8B\u5982 38022" />
                  </div>
                  <div class="field">
                    <label for="bootstrap-option-provider">\u5382\u5546</label>
                    <input id="bootstrap-option-provider" name="provider" placeholder="\u4F8B\u5982 deeprush" />
                  </div>
                  <div class="field">
                    <label for="bootstrap-option-region">\u5730\u533A</label>
                    <input id="bootstrap-option-region" name="region" placeholder="\u4F8B\u5982 BR" />
                  </div>
                </form>
                <div id="modal-bootstrap-commands">${G(null,{singleScript:!0,mirrorId:"modal-command-mirror",prepareId:"modal-command-prepare",enrollId:"modal-command-enroll",mirrorTitle:"\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",mirrorHint:"\u9002\u7528\u4E8E\u4E2D\u56FD\u5927\u9646\u7F51\u7EDC\u73AF\u5883\u7684 Alpine \u8282\u70B9\u3002",prepareTitle:"\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",prepareHint:"\u8865\u9F50 curl\u3001openssh \u548C\u8BC1\u4E66\u540E\u518D\u63A5\u7BA1\u3002",enrollTitle:"\u6267\u884C\u4E00\u952E\u63A5\u7BA1\u811A\u672C",enrollHint:"\u524D\u4E24\u6B65\u5B8C\u6210\u540E\uFF0C\u518D\u6267\u884C\u8FD9\u4E00\u6761\u3002"})}</div>
                <div class="modal-actions">
                  <button class="button primary" id="copy-enroll-command">\u590D\u5236\u4E00\u952E\u63A5\u7BA1\u811A\u672C</button>
                  <button class="button ghost" id="copy-full-bootstrap-command">\u590D\u5236\u4F20\u7EDF\u4E09\u6B65</button>
                  <button class="button ghost" id="copy-mirror-command">\u590D\u5236\u6362\u6E90</button>
                  <button class="button ghost" id="copy-prepare-command">\u590D\u5236\u4F9D\u8D56\u5B89\u88C5</button>
                  <button class="button ghost" id="copy-script-url">\u590D\u5236\u811A\u672C\u5730\u5740</button>
                </div>
              </section>
              <section class="guide-card">
                <span class="guide-step">\u767B\u8BB0\u5B8C\u6210</span>
                <h4>\u81EA\u52A8\u5EFA\u7ACB\u8282\u70B9\u6863\u6848</h4>
                <p>\u6267\u884C\u63A5\u7BA1\u547D\u4EE4\u540E\uFF0C\u5E73\u53F0\u4F1A\u4E3A\u8282\u70B9\u751F\u6210\u552F\u4E00 ID\uFF0C\u5E76\u767B\u8BB0\u7CFB\u7EDF\u4E8B\u5B9E\u4FE1\u606F\u3002</p>
              </section>
              <section class="guide-card">
                <span class="guide-step">\u7EB3\u5165\u5E73\u53F0</span>
                <h4>\u8FDB\u5165\u7EDF\u4E00\u751F\u547D\u5468\u671F</h4>
                <p>\u6CE8\u518C\u5B8C\u6210\u540E\u53EF\u7EE7\u7EED\u8FDB\u5165\u521D\u59CB\u5316\u3001\u63A2\u6D4B\u3001\u8BC4\u5206\u3001\u4FEE\u590D\u3001\u66FF\u6362\u7B49\u6D41\u7A0B\u3002</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    `}function d(){return`
      <div class="modal-backdrop" id="token-modal">
        <div class="modal">
          <div class="modal-body">
            <div class="modal-head">
              <div>
                <h3>\u521B\u5EFA\u6CE8\u518C\u4EE4\u724C</h3>
                <p>\u5148\u5B9A\u4E49\u7528\u9014\uFF0C\u518D\u51B3\u5B9A\u6709\u6548\u671F\u548C\u4F7F\u7528\u4E0A\u9650\u3002\u65B0\u673A\u5668\u6267\u884C\u547D\u4EE4\u65F6\uFF0C\u5C31\u4ECE\u8FD9\u91CC\u9886\u53D6\u4E00\u4E2A\u53EF\u5BA1\u8BA1\u7684\u5165\u53E3\u51ED\u8BC1\u3002</p>
              </div>
              <button class="close" id="close-token-modal" aria-label="\u5173\u95ED">\xD7</button>
            </div>

            <form id="token-form" class="form-grid">
              <div class="field">
                <label for="token-label">\u7528\u9014 / \u8303\u56F4</label>
                <input id="token-label" name="label" placeholder="\u4F8B\u5982 \u9ED8\u8BA4\u8FB9\u7F18\u8282\u70B9 / \u8FC1\u79FB\u6279\u6B21 A / \u8001\u8282\u70B9\u8865\u5F55" required />
              </div>
              <div class="field">
                <label for="token-expire">\u5230\u671F\u65F6\u95F4</label>
                <input id="token-expire" name="expires_at" type="date" />
              </div>
              <div class="field">
                <label for="token-max-uses">\u6700\u5927\u4F7F\u7528\u6B21\u6570</label>
                <input id="token-max-uses" name="max_uses" type="number" min="1" placeholder="\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u5236" />
              </div>
              <div class="field">
                <label for="token-note">\u5907\u6CE8</label>
                <input id="token-note" name="note" placeholder="\u4F8B\u5982 \u7528\u4E8E 4 \u6708\u65B0\u589E\u9999\u6E2F\u4E0E\u65E5\u672C\u8282\u70B9" />
              </div>
              <div class="field full">
                <div class="modal-actions">
                  <button class="button primary" type="submit">\u521B\u5EFA\u4EE4\u724C</button>
                  <button class="button ghost" type="button" id="token-reset">\u6E05\u7A7A\u8868\u5355</button>
                </div>
                <div id="token-message"></div>
              </div>
            </form>
          </div>
        </div>
      </div>
    `}async function c(N){return P.clipboard.writeText(N).then(()=>!0,()=>!1)}function m(N,B){N.dataset.escapeBound!=="1"&&(N.dataset.escapeBound="1",s.addEventListener("keydown",z=>{z.key==="Escape"&&B()}))}function b(){let N=s.getElementById("enroll-modal"),B=s.getElementById("open-enroll-modal"),z=s.getElementById("close-enroll-modal");if(!N||!z||N.dataset.bound==="1")return;N.dataset.bound="1";let M=()=>N.classList.add("open"),R=()=>N.classList.remove("open"),i=()=>({hostname:s.getElementById("bootstrap-option-hostname")?.value||"",publicIpv4:s.getElementById("bootstrap-option-public-ipv4")?.value||"",sshPort:s.getElementById("bootstrap-option-ssh-port")?.value||"22",provider:s.getElementById("bootstrap-option-provider")?.value||"",region:s.getElementById("bootstrap-option-region")?.value||""}),l=()=>{let p=s.getElementById("modal-command-enroll");p&&(p.textContent=h(null,i()))};B?.addEventListener("click",M),z.addEventListener("click",R),N.addEventListener("click",p=>{p.target===N&&R()}),s.getElementById("copy-prepare-command")?.addEventListener("click",async p=>{let u=await c(q());p.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u6B65\u9AA4 2":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-mirror-command")?.addEventListener("click",async p=>{let u=await c(D());p.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u6B65\u9AA4 1":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-enroll-command")?.addEventListener("click",async p=>{l();let u=await c(h(null,i()));p.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u4E00\u952E\u811A\u672C":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-full-bootstrap-command")?.addEventListener("click",async p=>{l();let u=["# \u6B65\u9AA4 1\uFF1A\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",D(),"","# \u6B65\u9AA4 2\uFF1A\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",q(),"","# \u6B65\u9AA4 3\uFF1A\u6267\u884C\u4E00\u952E\u63A5\u7BA1",h(null,i())].join(`
`),O=await c(u);p.currentTarget.textContent=O?"\u5DF2\u590D\u5236\u5B8C\u6574\u4E09\u6B65":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-script-url")?.addEventListener("click",async p=>{let u=await c(r());p.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u5730\u5740":"\u590D\u5236\u5931\u8D25"}),m(N,R),s.querySelectorAll("#bootstrap-command-options input").forEach(p=>p.addEventListener("input",l)),l()}function v(){let N=s.getElementById("token-modal"),B=s.getElementById("open-token-modal"),z=s.getElementById("close-token-modal"),M=s.getElementById("token-form"),R=s.getElementById("token-reset"),i=s.getElementById("token-message");if(!N||!z||!M||!i||N.dataset.bound==="1")return;N.dataset.bound="1";let l=()=>{i.innerHTML=""},p=()=>N.classList.add("open"),u=()=>N.classList.remove("open");B?.addEventListener("click",p),z.addEventListener("click",u),N.addEventListener("click",O=>{O.target===N&&u()}),R?.addEventListener("click",()=>{M.reset(),l()}),M.addEventListener("submit",async O=>{O.preventDefault(),l();let K=new FormData(M),W={label:String(K.get("label")||"").trim(),expires_at:String(K.get("expires_at")||"").trim()||null,max_uses:w(K.get("max_uses")),note:String(K.get("note")||"").trim()||null};try{let U=await n("/api/v1/bootstrap-tokens",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(W)}),x=await U.json();if(!U.ok)throw new Error(x.details?.join("\uFF0C")||x.message||"\u521B\u5EFA\u5931\u8D25");e.tokenConsole.lastCreatedToken=x.token,E(x.token),I();let L=f(x.token.token);i.innerHTML=`
          <div class="message success">
            <strong>\u4EE4\u724C\u5DF2\u521B\u5EFA\u3002</strong><br />
            \u6CE8\u518C\u4EE4\u724C\u9875\u53EA\u4FDD\u7559\u4EE4\u724C\u7BA1\u7406\uFF0C\u4E0D\u518D\u76F4\u63A5\u94FA\u5F00\u7EB3\u7BA1\u6B65\u9AA4\u3002\u9700\u8981\u63A5\u7BA1\u65B0\u673A\u5668\u65F6\uFF0C\u8BF7\u53BB\u8282\u70B9\u6E05\u5355\u6216\u603B\u89C8\u91CC\u7684\u201C\u7EB3\u7BA1\u65B0\u8282\u70B9\u201D\u5165\u53E3\u3002
            <div class="detail-kv" style="margin-top:12px;">
              <div class="kv-row"><span>\u4EE4\u724C\u6807\u7B7E</span><strong>${a(x.token.label||x.token.id)}</strong></div>
              <div class="kv-row"><span>\u4EE4\u724C\u503C</span><strong class="mono">${a(x.token.token||"-")}</strong></div>
            </div>
            <div class="modal-actions" style="margin-top:12px;">
              <button class="button primary" type="button" id="copy-created-bootstrap-command">\u590D\u5236\u63A5\u7BA1\u547D\u4EE4</button>
              <button class="button ghost" type="button" id="copy-created-token">\u590D\u5236\u4EE4\u724C\u503C</button>
              <a class="button ghost" href="/nodes.html">\u53BB\u8282\u70B9\u6E05\u5355</a>
            </div>
          </div>
        `,s.getElementById("copy-created-bootstrap-command")?.addEventListener("click",async y=>{let j=await c(L);y.currentTarget.textContent=j?"\u5DF2\u590D\u5236\u63A5\u7BA1\u547D\u4EE4":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-created-token")?.addEventListener("click",async y=>{let j=await c(x.token.token||"");y.currentTarget.textContent=j?"\u5DF2\u590D\u5236\u4EE4\u724C":"\u590D\u5236\u5931\u8D25"}),me(`\u6CE8\u518C\u4EE4\u724C\u5DF2\u521B\u5EFA\uFF1A${x.token.label||x.token.id}`,{tone:"ok"}),M.reset()}catch(U){let x=U instanceof Error?U.message:"\u521B\u5EFA\u5931\u8D25";i.innerHTML=`<div class="message error">${x}</div>`,me(x,{tone:"danger"})}}),m(N,u)}return{enrollModalTemplate:A,formatPlatformPublicKeyPreview:Y,formatPlatformSshBootstrapState:se,formatPlatformSshSource:te,getBootstrapCommand:f,getBootstrapEnrollCommand:h,getBootstrapMirrorCommand:D,getBootstrapPrepareCommand:q,platformSshStatusClass:X,platformSshStatusLabel:Z,refreshBootstrapCommandDom:re,renderBootstrapCommandPair:G,setupModal:b,setupTokenModal:v,shouldShowBootstrapHero:H,shouldShowProvisioningChips:$,tokenModalTemplate:d}}function Ui({daysUntil:t,escapeHtml:e,formatPlatformSshBootstrapState:s,formatRelativeTime:a,getCostSummary:n,getCountryStats:r,getEffectiveTokenStatus:o,getNodeDisplayName:_,getPlatformBaseUrl:S,getPlatformSshKeyState:P,getProbeSchedulerState:T,getTasks:I,getTokens:g,maskTokenValue:w,nodeDetailHref:E,nodeShellHref:C,nodeTable:f,platformSshStatusLabel:h,renderCountryDistribution:D,statusText:q,windowRef:G=window}){let Y=new Intl.DateTimeFormat("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),se=new Intl.DateTimeFormat("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),te=null,X=!0;function Z(ee){let Q=Date.parse(ee??"");return Number.isFinite(Q)?new Date(Q):null}function re(ee,Q="\u672A\u5B89\u6392"){let ie=Z(ee);return ie?Y.format(ie):Q}function H(ee){let Q=ee.last_seen_at||ee.registered_at,ie=Q?new Date(Q):null;return ie&&!Number.isNaN(ie.getTime())?ie.getTime():0}function $(ee){return String(ee?.status||"new").toLowerCase()}function A(ee){let Q={total:0,active:0,new:0,degraded:0,failed:0,risk:0};return ee.forEach(ie=>{Q.total+=1;let oe=$(ie);oe==="active"?Q.active+=1:oe==="new"?Q.new+=1:oe==="degraded"?Q.degraded+=1:oe==="failed"&&(Q.failed+=1),(oe==="degraded"||oe==="failed")&&(Q.risk+=1)}),Q}let d={degraded:0,failed:1,active:2,new:3};function c(ee){return[...ee].sort((Q,ie)=>{let oe=d[$(Q)]??4,de=d[$(ie)]??4;return oe!==de?oe-de:String(_(Q)).localeCompare(String(_(ie)))})}function m(ee,Q){let ie=fe=>Q.total>0?fe/Q.total*100:0,oe=`<div class="fleet-proportional${ee.length>12?" is-on":""}" role="img" aria-label="\u8230\u961F\u72B6\u6001\u5360\u6BD4\uFF1A\u53EF\u7528 ${Q.active}\u3001\u964D\u7EA7 ${Q.degraded}\u3001\u5931\u8D25 ${Q.failed}\u3001\u5F85\u521D\u59CB\u5316 ${Q.new}"><span class="is-active" style="width:${ie(Q.active).toFixed(1)}%"></span><span class="is-degraded" style="width:${ie(Q.degraded).toFixed(1)}%"></span><span class="is-failed" style="width:${ie(Q.failed).toFixed(1)}%"></span><span class="is-new" style="width:${ie(Q.new).toFixed(1)}%"></span></div>`;if(ee.length>12)return oe;let de=c(ee).map(fe=>{let ye=$(fe),be=`${_(fe)} \xB7 ${q(ye)}`;return`<button type="button" class="fleet-seg is-${ye}" data-scroll-node="${e(fe.id)}" title="${e(be)}" aria-label="${e(`${be}\uFF0C\u6EDA\u52A8\u5230\u706B\u60C5\u961F\u5217`)}"></button>`}).join("");return`<div class="fleet-bar" role="group" aria-label="\u8230\u961F\u72B6\u6001\u5206\u6BB5\u6761\uFF1A\u5171 ${Q.total} \u53F0">${de}</div>${oe}`}function b(ee,Q,ie="",oe=!1){let de=Number(ee)===0;return`<span class="${ie}${de?" fc-zero":""}"><b class="${oe&&!de?"is-big":""}">${ee}</b>${Q!=null?`<span class="fc-den">/${Q}</span>`:""}</span>`}function v(ee){let Q=A(ee);return`
      ${m(ee,Q)}
      <div class="fleet-counts">
        <span class="fc-total">\u8282\u70B9 <b>${Q.total}</b></span>
        <span class="fc-active">\u53EF\u7528 <b>${Q.active}</b></span>
        <span class="fc-warn-wrap">\u964D\u7EA7 ${b(Q.degraded,Q.total,"fc-warn")}</span>
        <span class="fc-fail-wrap">\u5931\u8D25 ${b(Q.failed,null,"fc-fail",!0)}</span>
      </div>
    `}function N(){let ee=typeof T=="function"?T()||{}:{},Q=!!ee.enabled,ie=!!ee.running,oe=Q?ie?"\u8FD0\u884C\u4E2D":"\u5F85\u673A":"\u5DF2\u5173\u95ED",de=Q?ie?"\u672C\u8F6E\u8FDB\u884C\u4E2D":ee.next_run_at?re(ee.next_run_at):"\u7B49\u5F85\u8C03\u5EA6":"\u2014";return{stateLabel:oe,nextLabel:de}}function B(){return(Array.isArray(I?.())?I():[]).filter(Q=>["new","queued","running"].includes(String(Q.status||"new").toLowerCase())).length}function z(){let ee=N();return`\u5DE1\u68C0 <b>${ee.stateLabel}</b>${ee.stateLabel==="\u5DF2\u5173\u95ED"?"":` \xB7 <span class="probe-next-label">\u4E0B\u8F6E</span> <b>${ee.nextLabel}</b>`}`}function M(){return`\u4EFB\u52A1 <b>${B()}</b> \u5728\u9014 <span class="tiny">\uFF08\u672C\u673A\u6240\u89C1\uFF09</span>`}function R(ee){return`
      <div class="cockpit-fleet" id="cockpit-fleet-slot">${v(ee)}</div>
      <div class="cockpit-hearts">
        <span class="heart heart-service"><i class="heart-dot" id="cockpit-ping" aria-hidden="true"></i><span class="heart-label">\u63A7\u5236\u9762</span> <span id="service-state">\u5728\u7EBF</span></span>
        <span class="heart heart-probe" id="hh-probe-slot">${z()}</span>
        <span class="heart heart-tasks" id="hh-tasks-slot">${M()}</span>
        <span class="heart heart-stamp">\u66F4\u65B0\u4E8E <span id="data-updated-at">\u2014</span></span>
      </div>
    `}function i(ee){let Q=new Map,ie=(oe,de,fe,ye,Se)=>{let be=Q.get(oe.id)||{node:oe,priority:de,note:Se,tags:[]},ke=be.priority;be.priority=Math.max(be.priority,de),(!be.note||de>=ke)&&(be.note=Se),be.tags.some(le=>le.label===ye)||be.tags.push({tone:fe,label:ye}),Q.set(oe.id,be)};return ee.forEach(oe=>{let de=String(oe.status||"new").toLowerCase(),fe=t(oe.commercial?.expires_at),ye=Number(oe.health_score);de==="failed"?ie(oe,100,"red","\u521D\u59CB\u5316\u5931\u8D25","\u521D\u59CB\u5316\u6216\u63A5\u7BA1\u6D41\u7A0B\u5931\u8D25\uFF0C\u5EFA\u8BAE\u5148\u6253\u5F00 Web Shell \u6392\u67E5\u3002"):de==="degraded"?ie(oe,90,"red","\u964D\u7EA7","\u6700\u8FD1\u63A2\u6D4B\u6216\u94FE\u8DEF\u8868\u73B0\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u8282\u70B9\u8FDE\u901A\u6027\u3002"):de==="new"&&ie(oe,70,"blue","\u5F85\u521D\u59CB\u5316","\u8282\u70B9\u5DF2\u7ECF\u767B\u8BB0\uFF0C\u4F46\u57FA\u7840\u6A21\u677F\u548C\u521D\u59CB\u5316\u4EFB\u52A1\u8FD8\u6CA1\u6536\u53E3\u3002"),fe!=null&&fe<0?ie(oe,95,"red","\u5DF2\u8FC7\u671F","\u8D44\u4EA7\u8BB0\u5F55\u663E\u793A\u5DF2\u7ECF\u8FC7\u671F\uFF0C\u5EFA\u8BAE\u5C3D\u5FEB\u7EED\u8D39\u6216\u4E0B\u7EBF\u3002"):fe!=null&&fe<=7&&ie(oe,82,"yellow",`${fe} \u5929\u5230\u671F`,"\u8FDB\u5165\u8FD1 7 \u5929\u7EED\u8D39\u7A97\u53E3\uFF0C\u5EFA\u8BAE\u63D0\u524D\u786E\u8BA4\u662F\u5426\u4FDD\u7559\u3002"),Number.isFinite(ye)&&ye<60&&ie(oe,80,ye<40?"red":"yellow",`\u5065\u5EB7 ${Math.round(ye)}`,"\u5065\u5EB7\u5206\u504F\u4F4E\uFF0C\u9002\u5408\u4F18\u5148\u590D\u63A2\u5E76\u786E\u8BA4\u4EE3\u7406\u53EF\u7528\u6027\u3002")}),[...Q.values()].sort((oe,de)=>de.priority-oe.priority||H(de.node)-H(oe.node)).slice(0,6)}let l={ready:"lamp-ok",unreachable:"lamp-fail",not_applicable:"lamp-na"};function p(ee){let Q=ee?.layer_status;return Is.map(ie=>{let oe=String(Q?.[ie.key]?.state||"unknown").toLowerCase(),de=xn(oe);return`<i class="lamp ${l[oe]||"lamp-unknown"}" role="img" title="${e(`${ie.label}\uFF1A${de}`)}" aria-label="${e(`${ie.label}\uFF1A${de}`)}"></i>`}).join("")}function u(ee){let Q=ee?.layer_status?.observed_at;return Q?`<span class="alert-ack" title="\u4E0A\u6B21\u53D6\u8BC1 ${e(re(Q))}">${e(`\u4E0A\u6B21\u786E\u8BA4 ${a(Q)}`)}</span>`:'<span class="alert-ack">\u4E0A\u6B21\u786E\u8BA4 \u2014</span>'}function O(){return P().status==="ready"?"":`
      <div class="cockpit-alert-row is-system" data-alert-system="ssh">
        <span class="alert-name">\u5E73\u53F0</span>
        <span class="alert-pills"><span class="overview-issue-pill yellow">SSH \u5BC6\u94A5\u672A\u751F\u6210</span></span>
        <span class="alert-ack">\u63A5\u7BA1\u672A\u6536\u53E3</span>
        <span class="table-actions">
          <a class="table-action-pill" href="/tokens.html">\u53BB\u6CE8\u518C\u4EE4\u724C</a>
        </span>
      </div>
    `}function K(ee){if(!te)return te={alerts:ee.map(oe=>oe.node.id)},ee;let Q=new Map(te.alerts.map((oe,de)=>[oe,de])),ie=[...ee].sort((oe,de)=>{let fe=Q.has(oe.node.id)?Q.get(oe.node.id):-1,ye=Q.has(de.node.id)?Q.get(de.node.id):-1;return fe===-1&&ye===-1?0:fe===-1?-1:ye===-1?1:fe-ye});return te.alerts=ie.map(oe=>oe.node.id),ie}function W(ee){let Q=K(i(ee)),ie=Q.length?Q.map(de=>{let fe=de.node;return`
              <div class="cockpit-alert-row" data-alert-node="${e(fe.id)}">
                <a class="alert-name" href="${E(fe.id)}">${e(_(fe))}</a>
                <span class="alert-lamps">${p(fe)}</span>
                <span class="alert-pills">
                  ${de.tags.slice(0,2).map(ye=>`<span class="overview-issue-pill ${ye.tone}">${e(ye.label)}</span>`).join("")}
                </span>
                ${u(fe)}
                <span class="table-actions">
                  <a class="table-action-primary" href="${C(fe.id)}">Web Shell</a>
                  <a class="table-action-inline" href="${E(fe.id)}">\u8BE6\u60C5</a>
                </span>
              </div>
            `}).join(""):"",oe=O();return ie?`<div class="cockpit-alert-list">${oe}${ie}</div>`:oe?`<div class="cockpit-alert-list">${oe}</div>`:'<div class="empty">\u5F53\u524D\u6CA1\u6709\u706B\u60C5\u2014\u2014\u72B6\u6001\u5F02\u5E38\u3001\u5230\u671F\u9884\u8B66\u3001\u5065\u5EB7\u5206\u4F4E\u7684\u8282\u70B9\u4F1A\u81EA\u52A8\u9876\u5230\u8FD9\u91CC\u3002</div>'}let U=900*1e3;function x(ee){let Q=[],ie=0;for(;ie<ee.length;){let oe=ee[ie];if(String(oe.type||"").toLowerCase()==="probe_node"){let fe=Ms(oe),ye=fe?Date.parse(fe):Number.NaN;if(Number.isFinite(ye)){let Se=[],be=ie;for(;be<ee.length&&String(ee[be].type||"").toLowerCase()==="probe_node";){let ke=Ms(ee[be]),le=ke?Date.parse(ke):Number.NaN;if(!Number.isFinite(le)||Math.abs(le-ye)>U)break;Se.push(ee[be]),be+=1}if(Se.length>=2){let ke=Se.filter(Pe=>String(Pe.status).toLowerCase()==="failed"),le=Se.filter(Pe=>String(Pe.status).toLowerCase()==="success").length,Ee=Se.length-ke.length-le;ke.forEach(Pe=>Q.push({kind:"task",task:Pe}));let Ie=[`${le} \u901A`];ke.length&&Ie.push(`${ke.length} \u4E0D\u901A`),Ee&&Ie.push(`${Ee} \u8FDB\u884C\u4E2D`),Q.push({kind:"batch",task:Se[0],summary:`\u5DE1\u68C0\u4E00\u8F6E \xB7 ${Se.length} \u53F0 \xB7 ${Ie.join(" ")}`}),ie=be;continue}}}Q.push({kind:"task",task:oe}),ie+=1}return Q}function L(ee){let Q=ee.task,ie=Ms(Q),oe=ie?Date.parse(ie):Number.NaN,de=Number.isFinite(oe)?se.format(new Date(oe)):"--:--:--";if(ee.kind==="batch")return`
        <div class="cockpit-event-row is-batch">
          <span class="ev-time">${e(de)}</span>
          <span class="ev-type">${e(ee.summary)}</span>
        </div>
      `;let fe=String(Q.type||"").toLowerCase(),ye=fe!==""&&Object.prototype.hasOwnProperty.call(Rn,fe);return`
      <div class="cockpit-event-row${String(Q.status||"").toLowerCase()==="failed"?" is-failed":""}">
        <span class="ev-time">${e(de)}</span>
        <span class="ev-type${ye?"":" tone-muted"}">${e(es(Q))}</span>
        <span class="ev-node">${e(Q.node_id||"")}</span>
        <span class="${As(Q.status)}">${e(Mt(Q.status))}</span>
      </div>
    `}function y(){let ee=Array.isArray(I?.())?I():[];return ee.length?`<div class="cockpit-event-list">${x(ee).slice(0,12).map(ie=>L(ie)).join("")}</div>`:`<div class="cockpit-event-list"><div class="empty">${X?"\u6682\u65E0\u4EFB\u52A1\u6D3B\u52A8\u3002":"\u4EFB\u52A1\u8BB0\u5F55\u8BFB\u53D6\u5931\u8D25\uFF0C\u7A0D\u540E\u81EA\u52A8\u91CD\u8BD5\u3002"}</div></div>`}function j(){let ee=P(),ie=(Array.isArray(g?.())?g():[]).filter(fe=>o(fe)==="active"),oe=ie[0]||null,de=typeof S=="function"?S():"";return`
      <div class="kv-row">
        <span class="kv-label">SSH \u5BC6\u94A5</span>
        <span class="kv-value">${e(h(ee))} \xB7 ${e(s(ee))}<a class="table-action-inline" href="/settings.html">\u53BB\u8BBE\u7F6E</a></span>
      </div>
      <div class="kv-row">
        <span class="kv-label">\u6CE8\u518C\u4EE4\u724C\uFF08\u4E3B\uFF09</span>
        <span class="kv-value">${ie.length} \u6761${oe?` \xB7 ${e(w(oe.token))}`:""}<a class="table-action-inline" href="/tokens.html">\u53BB\u6CE8\u518C\u4EE4\u724C</a></span>
      </div>
      <div class="kv-row">
        <span class="kv-label">\u7EB3\u7BA1\u5730\u5740</span>
        <span class="kv-value" title="${e(de)}">${e(de||"\u672A\u914D\u7F6E")}</span>
      </div>
    `}function k(){let ee=typeof n=="function"?n()||{}:{},Q=Number(ee.cost_missing_node_count||0),ie=be=>(Array.isArray(be)?be:[]).map(ke=>`${ke.currency} ${Number(ke.amount).toFixed(2)}`).join(" / "),oe=ie(ee.totals_by_currency)||"\u5F85\u8865",de=ie(ee.idle_totals_by_currency)||"\u5F85\u8865",fe=ie(ee.expiring_7d_totals_by_currency),ye=fe||(Q>0?"\u5F85\u8865":"0"),Se=(be,ke,le)=>`<div class="kv-row"><span class="kv-label">${be}</span><span class="kv-value${le?" is-muted":""}">${e(ke)}</span></div>`;return[Se("\u6708\u603B\u6210\u672C",oe,oe==="\u5F85\u8865"),Se("\u95F2\u7F6E\u6210\u672C",de,de==="\u5F85\u8865"),Se("7 \u5929\u5185\u5230\u671F",ye,ye==="\u5F85\u8865"||ye==="0"),Se("\u6210\u672C\u7F3A\u5931\u8282\u70B9",String(Q),Q===0)].join("")}function V(ee,Q,ie){let oe=Q.filter(de=>de.relay>0).length;return`
      <div class="cockpit-geo-head">
        <span>${Q.length} \u4E2A\u56FD\u5BB6${ie>0?` \xB7 \u672A\u8BC6\u522B ${ie} \u4E2A`:""} \xB7 \u4E2D\u8F6C\u843D\u5730\u56FD\u5BB6 ${oe}</span>
      </div>
      <div class="overview-country-list">${D(ee,{compact:!0,limit:5})}</div>
    `}function ae(){try{return G.matchMedia("(min-width: 721px)").matches?" open":""}catch{return" open"}}function J(ee){te=null;let{mapped:Q,unmappedCount:ie}=At(r(ee)),oe=i(ee).length,de=ae();return`
      <section class="cockpit-strip fade-up" aria-label="\u5168\u5C40\u72B6\u6001\u5E26">
        ${R(ee)}
      </section>
      <section class="overview-focus fade-up">
        <div class="overview-main-stack">
          <article class="panel cockpit-alerts">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u706B\u60C5\u961F\u5217${oe>0?` \xB7 ${oe}`:""}</h3>
                  <p>\u542B\u5230\u671F\u4E0E\u5065\u5EB7\u9884\u8B66\uFF1B\u53F0\u8D26\u72B6\u6001\u5217\u53EF\u80FD\u4ECD\u663E\u793A\u53EF\u7528\u3002</p>
                </div>
              </div>
              <div id="cockpit-alerts-body">${W(ee)}</div>
            </div>
          </article>
          <article class="panel cockpit-events">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u4EFB\u52A1\u6D3B\u52A8</h3>
                  <p>\u6700\u8FD1 12 \u6761\uFF1B\u5DE1\u68C0\u4E00\u8F6E\u6298\u53E0\u6210\u4E00\u884C\u3002</p>
                </div>
                <a class="table-action-pill" href="/tasks.html">\u53BB\u4EFB\u52A1\u4E2D\u5FC3</a>
              </div>
              <div id="cockpit-events-body">${y()}</div>
            </div>
          </article>
        </div>
        <aside class="aside-stack overview-side-stack">
          <article class="panel cockpit-kv">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u63A7\u5236\u9762</h3></div></div>
              <div id="cockpit-control-body">${j()}</div>
            </div>
          </article>
          <details class="panel cockpit-kv cockpit-cost"${de}>
            <summary>
              <div class="panel-body">
                <div class="panel-title"><div><h3>\u6210\u672C\u9A7E\u9A76\u8231</h3></div></div>
              </div>
            </summary>
            <div class="panel-body cockpit-kv-body">
              <div id="cockpit-cost-body">${k()}</div>
            </div>
          </details>
          <details class="panel cockpit-kv cockpit-geo"${de}>
            <summary>
              <div class="panel-body">
                <div class="panel-title"><div><h3>\u56FD\u5BB6\u8986\u76D6</h3></div></div>
              </div>
            </summary>
            <div class="panel-body cockpit-kv-body">
              <div id="cockpit-geo-body">${V(ee,Q,ie)}</div>
            </div>
          </details>
        </aside>
      </section>
      <!-- \u4F1A\u5BA1 P1 \u53BB\u91CD\uFF1A\u539F\u300C\u8282\u70B9\u9884\u89C8\u300D6 \u884C\u8868\u4E0E\u8282\u70B9\u6E05\u5355\u53F0\u8D26\u5B8C\u5168\u540C\u6784\uFF0C\u5220\u9664\uFF1B
           \u4FA7\u680F\u300C\u8282\u70B9\u6E05\u5355\u300D+ \u72B6\u6001\u5E26 + \u706B\u60C5\u961F\u5217\u5DF2\u8986\u76D6\u5176\u5168\u90E8\u804C\u80FD -->
    `}function ce(){let ee=he();return[{id:"cockpit-fleet-slot",html:v(ee)},{id:"hh-probe-slot",html:z()},{id:"hh-tasks-slot",html:M()},{id:"cockpit-alerts-body",html:W(ee)},{id:"cockpit-events-body",html:y()},{id:"cockpit-control-body",html:j()},{id:"cockpit-cost-body",html:k()}]}let F=()=>[];function ue(ee){F=ee}function he(){return Array.isArray(F())?F():[]}function $e(ee){X=!!ee}function ge(){te=null}return{computeFleetCounts:A,getOverviewNodeTimestamp:H,buildOverviewAttentionItems:i,renderOverview:J,renderCockpitSlots:ce,setNodesProvider:ue,setCockpitEventsHealth:$e,resetCockpitFreeze:ge}}function ji({documentRef:t=document,windowRef:e=window,slotsProvider:s,eventsHealthSink:a,beforeManualRefresh:n}){let T=new Intl.DateTimeFormat("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),I=!1,g=null,w=null,E=null,C=0,f=null,h=null,D=null,q=new Map;function G(i){return Math.round(i*(1+(Math.random()*.4-.2)))}function Y(){let i=C>0?Math.min(3e5,6e4*2**Math.min(C,3)):6e4;return G(i)}async function se(i,l=8e3){let p=null;try{return await Promise.race([i,new Promise((u,O)=>{p=e.setTimeout(()=>O(new Error(`${l}ms \u8D85\u65F6`)),l)})])}finally{p&&e.clearTimeout(p)}}function te(){return t.visibilityState==="hidden"}function X(i){i.querySelectorAll(".fleet-counts b").forEach(l=>{l.classList.add("fb-changed"),l.addEventListener("animationend",()=>l.classList.remove("fb-changed"),{once:!0})})}function Z(){if(typeof s!="function")return;for(let l of s()){let p=t.getElementById(l.id);!p||(q.has(l.id)?q.get(l.id):p.innerHTML)===l.html||p.contains(t.activeElement)||(p.innerHTML=l.html,q.set(l.id,l.html),l.id==="cockpit-fleet-slot"&&X(p))}let i=t.getElementById("nav-node-count");i&&(i.textContent=String(ne.nodes.length))}function re(){let i=t.getElementById("data-updated-at");i&&(i.textContent=T.format(new Date),i.classList.remove("is-stale"),i.removeAttribute("title"))}function H(){let i=t.getElementById("data-updated-at");i&&(i.classList.add("is-stale"),i.title="\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF0C\u81EA\u52A8\u9000\u907F\u91CD\u8BD5\u4E2D")}function $(){let i=t.getElementById("cockpit-ping");i&&(i.classList.remove("is-ping"),i.offsetWidth,i.classList.add("is-ping"))}function A(){return(ne.tasks||[]).some(i=>["new","queued","running"].includes(String(i.status||"new").toLowerCase()))}function d(){if(e.clearTimeout(g),te()){g=null;return}g=e.setTimeout(()=>{b().then(()=>d())},Y())}function c(){if(e.clearTimeout(w),te()){w=null;return}w=e.setTimeout(()=>{v().then(()=>c())},G(3e5))}function m(){if(e.clearTimeout(E),te()||!A()){E=null;return}E=e.setTimeout(()=>void N(),G(15e3))}async function b(){if(te())return!1;if(f)return f;f=(async()=>{let[i,l]=await Promise.allSettled([se(Fs()),se(Vs())]),p=0;return i.status==="fulfilled"&&(Bt(i.value),p+=1),l.status==="fulfilled"&&(bt(l.value),p+=1),p>0?(C=0,Z(),re(),$()):(C+=1,H()),A()&&!E&&N(),p>0})();try{return await f}finally{f=null}}async function v(){if(te())return!1;if(h)return h;h=(async()=>{let[i,l]=await Promise.allSettled([se(zs()),se(Gs())]);return i.status==="fulfilled"&&_t(i.value),l.status==="fulfilled"&&ss(l.value),Z(),i.status==="fulfilled"||l.status==="fulfilled"})();try{return await h}finally{h=null}}async function N(){if(te())return!1;if(D)return D;D=(async()=>{try{let l=await se(qs());return Rt(l),typeof a=="function"&&a(!0),Z(),!0}catch{return typeof a=="function"&&a(!1),!1}})();let i;try{i=await D}finally{D=null}return m(),i}function B(){if(te()){e.clearTimeout(g),e.clearTimeout(w),e.clearTimeout(E),g=w=E=null;return}b().then(()=>d()),v(),A()&&!E&&N()}function z(i){let l=i.target?.closest?.("[data-scroll-node]");if(!l)return;let p=t.querySelector(`[data-alert-node="${CSS.escape(l.dataset.scrollNode||"")}"]`);p&&(p.scrollIntoView({behavior:"smooth",block:"center"}),p.classList.remove("is-flash"),p.offsetWidth,p.classList.add("is-flash"),e.setTimeout(()=>p.classList.remove("is-flash"),1200))}function M(){I||(I=!0,t.addEventListener("visibilitychange",B),t.addEventListener("click",z),d(),c())}async function R(i){if(i.dataset.busy==="1")return;i.dataset.busy="1",i.disabled=!0,i.setAttribute("aria-busy","true"),typeof n=="function"&&n(),(await Promise.all([b(),v(),A()?N():Promise.resolve(!0)])).some(Boolean)?(re(),$()):me("\u5237\u65B0\u5931\u8D25\uFF1A\u63A7\u5236\u9762\u6570\u636E\u4E0D\u53EF\u8FBE\uFF0C\u5DF2\u6309\u9000\u907F\u81EA\u52A8\u91CD\u8BD5\u3002",{tone:"danger"}),i.dataset.busy="0",i.disabled=!1,i.removeAttribute("aria-busy")}return{manualRefresh:R,start:M}}function uc(){return{name:"",protocol:"vless",uuid:"",password:"",alter_id:"0",status:"active",expires_at:"",profile_id:"",node_group_ids:[],note:""}}function pc(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(String(t)))return String(t);let e=new Date(t);return Number.isNaN(e.getTime())?"":e.toISOString().slice(0,10)}function ga(t){return typeof t?.credential=="string"?t.credential:String(t?.credential?.uuid||t?.uuid||"")}function Fi(t){return typeof t?.credential=="string"?"":String(t?.credential?.password||t?.password||"")}function va(t){return t?.credential?.alter_id===void 0||t?.credential?.alter_id===null?"":String(t.credential.alter_id)}function qi(t){return String(t||"share").trim().replace(/[^\w.-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80)||"share"}function mc(t){let e=String(t.get("protocol")||"vless").trim()||"vless",s=String(t.get("uuid")||"").trim(),a=String(t.get("password")||"").trim(),n=Number.parseInt(String(t.get("alter_id")||"0").trim()||"0",10),r={};return e==="hysteria2"?a&&(r.password=a):(s&&(r.uuid=s),e==="vmess"&&(r.alter_id=n)),{name:String(t.get("name")||"").trim(),protocol:e,status:String(t.get("status")||"active").trim()||"active",expires_at:String(t.get("expires_at")||"").trim()||null,profile_id:String(t.get("profile_id")||"").trim()||null,node_group_ids:t.getAll("node_group_ids").map(o=>String(o)),note:String(t.get("note")||"").trim()||null,credential:r}}function zi(t){let{appState:e,createAccessUser:s,deleteAccessUser:a,documentRef:n,escapeHtml:r,formatDate:o,formatRelativeTime:_,getAccessUserShare:S,page:P,refreshRuntimeData:T,regenerateAccessUserShareToken:I,renderCurrentContent:g,statusClassName:w,statusText:E,updateAccessUser:C,windowRef:f}=t,h={filter:"",selectedId:null,message:null,shareData:null,shareUserId:null,shareLoading:!1,shareError:null,shareFeedback:null,shareRequestKey:null,queryHydrated:!1,pendingQueryShareUserId:null,createDraft:null};function D(){return e.accessUsers.find(x=>x.id===h.selectedId)||null}function q(x={}){let{preserveData:L=!1,preserveUserId:y=!1}=x;h.shareLoading=!1,h.shareError=null,h.shareFeedback=null,h.shareRequestKey=null,L||(h.shareData=null),y||(h.shareUserId=null)}function G(x){return!x||h.shareUserId!==x.id?null:h.shareData}function Y(x){return x?{name:String(x.name||""),protocol:String(x.protocol||"vless"),uuid:ga(x),password:Fi(x),alter_id:va(x)||"0",status:String(x.status||"active"),expires_at:pc(x.expires_at),profile_id:String(x.profile_id||""),node_group_ids:Array.isArray(x.node_group_ids)?x.node_group_ids:[],note:String(x.note||"")}:h.createDraft||uc()}function se(x){return e.proxyProfiles.find(L=>L.id===x)?.name||"\u672A\u7ED1\u5B9A"}function te(x){return e.nodeGroups.find(L=>L.id===x)?.name||x}function X(){let x=h.filter.trim().toLowerCase();return x?e.accessUsers.filter(L=>[L.id,L.name,L.note,L.profile_id,ga(L),va(L)].join(" ").toLowerCase().includes(x)):e.accessUsers}function Z(){n.getElementById("access-user-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function re(){n.getElementById("access-user-share-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function H(x,L){h.shareFeedback={type:x,text:L},g()}function $(){if(h.queryHydrated)return;h.queryHydrated=!0;let x=new f.URLSearchParams(f.location.search||""),L=String(x.get("user_id")||"").trim(),y=String(x.get("share")||"").trim()==="1";L&&e.accessUsers.some(j=>j.id===L)&&(h.selectedId=L,y&&(h.pendingQueryShareUserId=L))}async function A(x,L={}){let y=e.accessUsers.find(k=>k.id===x)||e.accessUsers.find(k=>k.id===h.selectedId);if(!y||!S)return;let j=`${y.id}:${Date.now()}`;h.selectedId=y.id,h.shareUserId=y.id,h.shareRequestKey=j,h.shareLoading=!0,h.shareError=null,h.shareFeedback=null,L.keepCurrentData||(h.shareData=null),g(),L.scroll!==!1&&re();try{let k=await S(y.id);if(h.shareRequestKey!==j)return;h.shareData=k,h.shareLoading=!1,h.shareError=null,g(),L.scroll!==!1&&re()}catch(k){if(h.shareRequestKey!==j)return;h.shareLoading=!1,h.shareError=k instanceof Error?k.message:"\u52A0\u8F7D\u5206\u4EAB\u4FE1\u606F\u5931\u8D25",g(),L.scroll!==!1&&re()}}async function d(){let x=D();if(!(!x||!I||!await Ce({title:"\u91CD\u7F6E\u8BA2\u9605\u4EE4\u724C",message:`\u786E\u8BA4\u91CD\u7F6E\u201C${x.name||x.id}\u201D\u7684\u8BA2\u9605\u4EE4\u724C\u5417\uFF1F\u65E7\u8BA2\u9605\u94FE\u63A5\u4F1A\u7ACB\u5373\u5931\u6548\u3002`,confirmLabel:"\u91CD\u7F6E",danger:!0})))try{await I(x.id),await T(),await A(x.id,{keepCurrentData:!1,scroll:!0}),h.message={type:"success",text:"\u8BA2\u9605\u4EE4\u724C\u5DF2\u91CD\u7F6E\uFF0C\u65B0\u7684\u805A\u5408\u8BA2\u9605\u4E0E\u8282\u70B9\u8BA2\u9605\u5DF2\u5237\u65B0\u3002"},g(),re()}catch(y){H("error",y instanceof Error?y.message:"\u91CD\u7F6E\u8BA2\u9605\u4EE4\u724C\u5931\u8D25")}}async function c(x){let L=e.accessUsers.find(j=>j.id===x);if(!(!L||!await Ce({title:"\u5220\u9664\u63A5\u5165\u7528\u6237",message:`\u786E\u8BA4\u5220\u9664\u63A5\u5165\u7528\u6237\u201C${L.name||L.id}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0})))try{await a(L.id),h.selectedId===L.id&&(h.selectedId=null),h.shareUserId===L.id&&q(),h.message={type:"success",text:`\u5DF2\u5220\u9664\u63A5\u5165\u7528\u6237\uFF1A${L.name||L.id}`},me(`\u5DF2\u5220\u9664\u63A5\u5165\u7528\u6237\uFF1A${L.name||L.id}`,{tone:"ok"}),await T(),g()}catch(j){h.message={type:"error",text:j instanceof Error?j.message:"\u5220\u9664\u63A5\u5165\u7528\u6237\u5931\u8D25"},g()}}function m(x=[]){return x.length?`
      <div class="ops-chip-list">
        ${x.slice(0,3).map(L=>`<span class="pill">${r(te(L))}</span>`).join("")}
        ${x.length>3?`<span class="pill">+${x.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u8282\u70B9\u7EC4</span>'}function b(x){let{title:L,description:y,value:j,qrSvg:k,copyKind:V,tone:ae="neutral",targetIndex:J="",emptyText:ce="\u5F53\u524D\u6682\u65E0\u53EF\u7528\u94FE\u63A5\u3002"}=x,F=j||"",ue=!!F,he=!!k,$e=J===""?"":` data-target-index="${J}"`;return`
      <section class="share-link-block share-link-block-${r(ae)}">
        <div class="share-link-head">
          <strong>${r(L)}</strong>
          ${y?`<span class="tiny">${r(y)}</span>`:""}
        </div>
        <textarea class="share-readonly mono" readonly rows="${V==="aggregate_subscription"?3:2}">${r(ue?F:ce)}</textarea>
        <div class="ops-table-actions share-action-row">
          <button class="button ghost" type="button" data-share-copy="${r(V)}"${$e}${ue?"":" disabled"}>\u590D\u5236\u94FE\u63A5</button>
          <button class="button ghost" type="button" data-share-download-qr="${r(V)}"${$e}${he?"":" disabled"}>\u4E0B\u8F7D\u4E8C\u7EF4\u7801</button>
          ${ue?`<a class="button ghost" href="${r(F)}" target="_blank" rel="noreferrer">\u6253\u5F00</a>`:'<button class="button ghost" type="button" disabled>\u6253\u5F00</button>'}
        </div>
        <div class="share-qr-shell">
          ${he?`<div class="share-qr-svg">${k}</div>`:`<div class="share-qr-empty">${r(ce)}</div>`}
        </div>
      </section>
    `}function v(x){return String(x||"direct").trim().toLowerCase()==="relay"?"relay":"direct"}function N(x){return v(x)==="relay"?{key:"relay",badgeLabel:"\u4E2D\u8F6C",badgeDescription:"\u4E2D\u8F6C\u5165\u53E3",sectionTitle:"\u4E2D\u8F6C\u8BA2\u9605\u4E0E\u4E8C\u7EF4\u7801",sectionDescription:"\u8FD9\u7EC4\u7EBF\u8DEF\u4F1A\u628A\u7528\u6237\u5165\u53E3\u56FA\u5B9A\u5230\u5165\u53E3\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u4E0D\u518D\u628A\u843D\u5730\u8282\u70B9\u5730\u5740\u76F4\u63A5\u53D1\u7ED9\u7528\u6237\u3002",subscriptionTitle:"\u4E2D\u8F6C\u8BA2\u9605\u94FE\u63A5",subscriptionDescription:"\u8282\u70B9\u7EA7\u8BA2\u9605\u4F1A\u8FD4\u56DE\u8FD9\u6761\u4E2D\u8F6C\u7EBF\u8DEF\u5F53\u524D\u751F\u6548\u7684\u5165\u53E3\u5730\u5740\u3002",shareTitle:"\u4E2D\u8F6C\u5206\u4EAB\u94FE\u63A5",shareDescription:"\u5BA2\u6237\u7AEF\u76F4\u8FDE\u5165\u53E3\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5E94\u4E8C\u7EF4\u7801\u4E5F\u6309\u4E2D\u8F6C\u5165\u53E3\u751F\u6210\u3002"}:{key:"direct",badgeLabel:"\u76F4\u8FDE",badgeDescription:"\u843D\u5730\u76F4\u8FDE",sectionTitle:"\u76F4\u8FDE\u8BA2\u9605\u4E0E\u4E8C\u7EF4\u7801",sectionDescription:"\u8FD9\u7EC4\u7EBF\u8DEF\u76F4\u63A5\u4F7F\u7528\u843D\u5730\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5E94\u8BA2\u9605\u548C\u4E8C\u7EF4\u7801\u4F1A\u4FDD\u6301\u76F4\u8FDE\u5165\u53E3\u8BED\u4E49\u3002",subscriptionTitle:"\u76F4\u8FDE\u8BA2\u9605\u94FE\u63A5",subscriptionDescription:"\u8282\u70B9\u7EA7\u8BA2\u9605\u4F1A\u8FD4\u56DE\u8FD9\u6761\u76F4\u8FDE\u7EBF\u8DEF\u5F53\u524D\u751F\u6548\u7684\u843D\u5730\u5165\u53E3\u3002",shareTitle:"\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5",shareDescription:"\u76F4\u63A5\u6295\u7ED9\u5BA2\u6237\u7AEF\u7684\u5355\u6761 vless:// / vmess://\uFF0C\u5165\u53E3\u5C31\u662F\u843D\u5730\u8282\u70B9\u672C\u8EAB\u3002"}}function B(x,L){return x>0&&L>0?{key:"mixed",label:"\u6DF7\u5408\u7EBF\u8DEF",description:"\u5F53\u524D\u7528\u6237\u540C\u65F6\u62E5\u6709\u4E2D\u8F6C\u5165\u53E3\u548C\u843D\u5730\u76F4\u8FDE\u4E24\u79CD\u53D1\u5E03\u7ED3\u679C\uFF0C\u9002\u5408\u5E76\u6392\u6BD4\u5BF9\u53EF\u7528\u5165\u53E3\u3002"}:x>0?{key:"relay",label:"\u5168\u91CF\u4E2D\u8F6C",description:"\u5F53\u524D\u7528\u6237\u6240\u6709\u53EF\u53D1\u5E03\u7EBF\u8DEF\u90FD\u7ECF\u7531\u5165\u53E3\u8282\u70B9\u5BF9\u5916\u66B4\u9732\uFF0C\u5206\u4EAB\u5730\u5740\u4E0D\u4F1A\u76F4\u63A5\u66B4\u9732\u843D\u5730\u8282\u70B9\u3002"}:L>0?{key:"direct",label:"\u5168\u91CF\u76F4\u8FDE",description:"\u5F53\u524D\u7528\u6237\u6240\u6709\u53EF\u53D1\u5E03\u7EBF\u8DEF\u90FD\u76F4\u63A5\u4F7F\u7528\u843D\u5730\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5916\u5165\u53E3\u6CA1\u6709\u989D\u5916\u4E2D\u8F6C\u5C42\u3002"}:{key:"empty",label:"\u6682\u65E0\u7EBF\u8DEF",description:"\u5F53\u524D\u8FD8\u6CA1\u6709\u56DE\u6EAF\u5230\u4EFB\u4F55\u53EF\u53D1\u5E03\u7EBF\u8DEF\uFF0C\u5148\u5237\u65B0\u5206\u4EAB\u7ED3\u679C\u6216\u68C0\u67E5\u53D1\u5E03\u72B6\u6001\u3002"}}function z(x){let{label:L,value:y,note:j="",tone:k="neutral"}=x;return`
      <div class="share-summary-card share-summary-card-${r(k)}">
        <span>${r(L)}</span>
        <strong>${r(y)}</strong>
        ${j?`<small>${r(j)}</small>`:""}
      </div>
    `}function M(x,L){let y=N(x.access_mode),j=x.route_label||x.node_name||x.node_id||"\u672A\u547D\u540D\u7EBF\u8DEF",k=[];x.node_name&&x.node_name!==j&&k.push(x.node_name),x.node_id&&k.push(x.node_id);let V=k.join(" \xB7 ")||"\u5F53\u524D\u7EBF\u8DEF\u672A\u9644\u5E26\u8282\u70B9\u6807\u8BC6";return`
      <article class="share-target-card share-target-card-${r(y.key)}">
        <div class="share-target-head">
          <div class="share-target-title">
            <strong>${r(j)}</strong>
            <span class="tiny">${r(V)}</span>
            <p class="share-target-caption">${r(y.badgeDescription)} \xB7 \u7528\u6237\u5165\u53E3 ${r(x.endpoint_host?`${x.endpoint_host}:${x.endpoint_port||"-"}`:"\u6682\u672A\u8BC6\u522B")}</p>
          </div>
          <div class="ops-chip-list">
            <span class="pill share-mode-pill share-mode-pill-${r(y.key)}" title="${r(y.badgeDescription)}">${r(y.badgeLabel)}</span>
            <span class="pill">${r(String(x.protocol||"vless").toUpperCase())}</span>
            <span class="pill">${r(String(x.security||"none").toUpperCase())}</span>
            <span class="pill">${r(String(x.transport||"tcp").toUpperCase())}</span>
          </div>
        </div>

        <div class="share-target-meta">
          <div><span>\u7EBF\u8DEF</span><strong>${r(x.route_label||x.node_name||"-")}</strong></div>
          <div><span>\u533A\u57DF</span><strong>${r(x.region||"\u672A\u6807\u8BB0")}</strong></div>
          <div><span>\u5382\u5546</span><strong>${r(x.provider||"\u672A\u6807\u8BB0")}</strong></div>
          <div><span>\u4E1A\u52A1\u5165\u53E3</span><strong class="mono">${r(x.endpoint_host?`${x.endpoint_host}:${x.endpoint_port||"-"}`:"\u672A\u8BC6\u522B")}</strong></div>
          <div><span>\u751F\u6548\u53D1\u5E03</span><strong>${r(x.latest_release_id||"-")}</strong></div>
        </div>

        <div class="share-link-grid">
          ${b({title:`${y.badgeLabel} Clash / Mihomo \u8BA2\u9605`,description:"\u8FD4\u56DE\u6807\u51C6 YAML \u914D\u7F6E\uFF0C\u9002\u7528\u4E8E Mihomo\u3001Clash Verge \u7B49\u652F\u6301 VLESS \u7684\u5BA2\u6237\u7AEF\u3002",value:x.clash_subscription_url,qrSvg:x.clash_subscription_qr_svg,copyKind:"target_clash_subscription",tone:y.key,targetIndex:L,emptyText:"\u5F53\u524D\u6682\u65E0 Clash / Mihomo \u8BA2\u9605\u94FE\u63A5\u3002"})}
          ${b({title:`${y.badgeLabel} V2Ray \u8BA2\u9605`,description:"\u8FD4\u56DE Base64 \u7F16\u7801\u94FE\u63A5\u5217\u8868\uFF0C\u9002\u7528\u4E8E v2rayN\u3001v2rayNG \u7B49\u5BA2\u6237\u7AEF\u3002",value:x.v2ray_subscription_url,qrSvg:x.v2ray_subscription_qr_svg,copyKind:"target_v2ray_subscription",tone:y.key,targetIndex:L,emptyText:"\u5F53\u524D\u6682\u65E0 V2Ray \u8BA2\u9605\u94FE\u63A5\u3002"})}
          ${b({title:y.shareTitle,description:y.shareDescription,value:x.share_url,qrSvg:x.share_qr_svg,copyKind:"target_share",tone:y.key,targetIndex:L,emptyText:"\u5F53\u524D\u6A21\u677F\u53C2\u6570\u4E0D\u8DB3\uFF0C\u6682\u65E0\u6CD5\u751F\u6210\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5\u3002"})}
        </div>
      </article>
    `}function R(x){let{title:L,description:y,mode:j,items:k}=x;return!Array.isArray(k)||k.length===0?"":`
      <section class="share-target-section share-target-section-${r(j)}">
        <div class="share-target-section-head">
          <div>
            <h4>${r(L)}</h4>
            <p>${r(y)}</p>
          </div>
          <span class="pill share-target-section-count">${r(String(k.length))} \u6761</span>
        </div>
        <div class="share-target-list">
          ${k.map(({target:V,index:ae})=>M(V,ae)).join("")}
        </div>
      </section>
    `}function i(x){let L=G(x),y=Array.isArray(L?.warnings)?L.warnings:[],j=Array.isArray(L?.targets)?L.targets:[],k=j.map((F,ue)=>({target:F,index:ue})),V=k.filter(({target:F})=>v(F.access_mode)==="relay"),ae=k.filter(({target:F})=>v(F.access_mode)==="direct"),J=B(V.length,ae.length),ce=L?Number(L.aggregate?.target_count??0):0;return x?`
      <article class="panel share-panel" id="access-user-share-panel">
        <div class="panel-body share-panel-body">
          <div class="panel-title">
            <div>
              <h3>\u8BA2\u9605\u4E0E\u5206\u4EAB\u5DE5\u4F5C\u533A</h3>
              <p>\u6309\u201C\u5F53\u524D\u5404\u8282\u70B9\u6700\u8FD1\u4E00\u6B21\u6210\u529F\u53D1\u5E03\u201D\u56DE\u6EAF\u8FD9\u4E2A\u7528\u6237\u7684\u771F\u5B9E\u751F\u6548\u7ED3\u679C\uFF0C\u4E0D\u6309\u7406\u8BBA\u8282\u70B9\u7EC4\u731C\u6D4B\u3002</p>
            </div>
            <div class="ops-table-actions">
              <button class="button ghost" type="button" id="access-user-share-refresh">\u5237\u65B0\u7ED3\u679C</button>
              <button class="button ghost" type="button" id="access-user-share-regenerate">\u91CD\u7F6E\u4EE4\u724C</button>
            </div>
          </div>

          ${h.shareFeedback?`<div class="message ${r(h.shareFeedback.type)}">${r(h.shareFeedback.text)}</div>`:""}
          ${h.shareError?`<div class="message error">${r(h.shareError)}</div>`:""}

          ${h.shareLoading?`
                <div class="share-empty-card">
                  <strong>\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u7ED3\u679C</strong>
                  <p>\u540E\u7AEF\u6B63\u5728\u56DE\u6EAF\u805A\u5408\u8BA2\u9605\u3001\u8282\u70B9\u8BA2\u9605\u548C\u5206\u4EAB\u4E8C\u7EF4\u7801\uFF0C\u8BF7\u7A0D\u5019\u7247\u523B\u3002</p>
                </div>
              `:L?`
                  <div class="share-workspace-shell">
                    <section class="share-overview-card">
                      <div class="share-overview-head">
                        <div class="share-overview-copy">
                          <span class="mini-label">\u5F53\u524D\u8BA2\u9605\u5BF9\u8C61</span>
                          <h4>${r(x.name||x.id)}</h4>
                          <p>${r(J.description)}</p>
                        </div>
                        <span class="pill share-mix-pill share-mix-pill-${r(J.key)}">${r(J.label)}</span>
                      </div>

                      <div class="share-summary-strip">
                        ${z({label:"\u5F53\u524D\u6A21\u677F",value:se(x.profile_id),note:String(x.protocol||"vless").toUpperCase()})}
                        ${z({label:"\u5F53\u524D\u751F\u6548\u8282\u70B9",value:String(ce),note:"\u6309\u6700\u8FD1\u6210\u529F\u53D1\u5E03\u56DE\u6EAF"})}
                        ${z({label:"\u4E2D\u8F6C\u7EBF\u8DEF",value:String(V.length),note:V.length?"\u5165\u53E3\u8282\u70B9\u5BF9\u5916\u66B4\u9732":"\u5F53\u524D\u6CA1\u6709\u4E2D\u8F6C\u7EBF\u8DEF",tone:V.length?"relay":"neutral"})}
                        ${z({label:"\u76F4\u8FDE\u7EBF\u8DEF",value:String(ae.length),note:ae.length?"\u843D\u5730\u8282\u70B9\u76F4\u63A5\u5BF9\u5916":"\u5F53\u524D\u6CA1\u6709\u76F4\u8FDE\u7EBF\u8DEF",tone:ae.length?"direct":"neutral"})}
                      </div>
                    </section>

                    <div class="share-link-grid">
                      ${b({title:"Clash / Mihomo \u805A\u5408\u8BA2\u9605",description:`\u6807\u51C6 YAML \u914D\u7F6E\uFF0C\u5305\u542B\u5F53\u524D ${ce} \u4E2A\u751F\u6548\u8282\u70B9\uFF1B\u9002\u7528\u4E8E\u652F\u6301 VLESS \u7684 Mihomo \u5185\u6838\u5BA2\u6237\u7AEF\u3002`,value:L.aggregate?.clash_subscription_url,qrSvg:L.aggregate?.clash_subscription_qr_svg,copyKind:"aggregate_clash_subscription",tone:"aggregate",emptyText:"\u5F53\u524D\u6682\u65E0 Clash / Mihomo \u805A\u5408\u8BA2\u9605\u3002"})}
                      ${b({title:"V2Ray \u805A\u5408\u8BA2\u9605",description:`Base64 \u7F16\u7801\u94FE\u63A5\u5217\u8868\uFF0C\u5305\u542B\u5F53\u524D ${ce} \u4E2A\u751F\u6548\u8282\u70B9\uFF1B\u9002\u7528\u4E8E v2rayN\u3001v2rayNG\u3002`,value:L.aggregate?.v2ray_subscription_url,qrSvg:L.aggregate?.v2ray_subscription_qr_svg,copyKind:"aggregate_v2ray_subscription",tone:"aggregate",emptyText:"\u5F53\u524D\u6682\u65E0 V2Ray \u805A\u5408\u8BA2\u9605\u3002"})}
                    </div>
                  </div>

                  ${y.length?`
                        <div class="share-warning-list">
                          ${y.map(F=>`<div class="share-warning-item">${r(String(F))}</div>`).join("")}
                        </div>
                      `:""}

                  ${j.length?`
                        <div class="share-route-sections">
                          ${R({title:N("relay").sectionTitle,description:N("relay").sectionDescription,mode:"relay",items:V})}
                          ${R({title:N("direct").sectionTitle,description:N("direct").sectionDescription,mode:"direct",items:ae})}
                        </div>
                      `:`
                        <div class="share-empty-card">
                          <strong>\u5F53\u524D\u6CA1\u6709\u53EF\u5C55\u793A\u7684\u7EBF\u8DEF</strong>
                          <p>\u8FD9\u4E2A\u63A5\u5165\u7528\u6237\u6682\u65F6\u6CA1\u6709\u4EFB\u4F55\u751F\u6548\u8282\u70B9\uFF0C\u6240\u4EE5\u8FD8\u4E0D\u4F1A\u751F\u6210\u8282\u70B9\u7EA7\u8BA2\u9605\u7ED3\u679C\u3002</p>
                        </div>
                      `}
                `:`
                  <div class="share-empty-card">
                    <strong>\u8FD8\u6CA1\u52A0\u8F7D\u5F53\u524D\u8BA2\u9605\u7ED3\u679C</strong>
                    <p>\u70B9\u51FB\u4E0B\u9762\u6309\u94AE\u540E\uFF0C\u540E\u7AEF\u4F1A\u7EDF\u4E00\u751F\u6210\u805A\u5408\u8BA2\u9605\u3001\u8282\u70B9\u8BA2\u9605\u3001\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5\u548C\u4E8C\u7EF4\u7801\u3002</p>
                    <div class="ops-action-row">
                      <button class="button primary" type="button" id="access-user-share-load">\u52A0\u8F7D\u5206\u4EAB\u7ED3\u679C</button>
                    </div>
                  </div>
                `}
        </div>
      </article>
    `:`
        <article class="panel share-panel" id="access-user-share-panel">
          <div class="panel-body share-panel-body">
            <div class="panel-title">
              <div>
                <h3>\u8BA2\u9605\u4E0E\u5206\u4EAB\u5DE5\u4F5C\u533A</h3>
                <p>\u9009\u4E2D\u4E00\u4E2A\u63A5\u5165\u7528\u6237\u540E\uFF0C\u8FD9\u91CC\u4F1A\u5C55\u793A\u805A\u5408\u8BA2\u9605\u3001\u7EBF\u8DEF\u5206\u7EC4\u548C\u5B9E\u9645\u53EF\u4EA4\u4ED8\u7684\u4E8C\u7EF4\u7801\u7ED3\u679C\u3002</p>
              </div>
            </div>
            <div class="share-empty-card">
              <strong>\u8FD8\u6CA1\u6709\u6253\u5F00\u4EFB\u4F55\u8BA2\u9605\u5BF9\u8C61</strong>
              <p>\u5148\u4ECE\u5DE6\u4FA7\u9009\u62E9\u4E00\u4E2A\u63A5\u5165\u7528\u6237\uFF0C\u6216\u8005\u70B9\u51FB\u5217\u8868\u91CC\u7684\u201C\u8BA2\u9605\u201D\u6309\u94AE\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u5207\u6362\u6210\u5B8C\u6574\u7684\u8BA2\u9605\u5DE5\u4F5C\u533A\u3002</p>
            </div>
          </div>
        </article>
      `}function l(x,L){let y=G(D());if(!y)return"";if(x==="aggregate_clash_subscription")return String(y.aggregate?.clash_subscription_url||"");if(x==="aggregate_v2ray_subscription")return String(y.aggregate?.v2ray_subscription_url||"");let j=Array.isArray(y.targets)?y.targets[L]:null;return j?x==="target_clash_subscription"?String(j.clash_subscription_url||""):x==="target_v2ray_subscription"?String(j.v2ray_subscription_url||""):x==="target_share"?String(j.share_url||""):"":""}function p(x,L){let y=G(D());if(!y)return"";if(x==="aggregate_clash_subscription")return String(y.aggregate?.clash_subscription_qr_svg||"");if(x==="aggregate_v2ray_subscription")return String(y.aggregate?.v2ray_subscription_qr_svg||"");let j=Array.isArray(y.targets)?y.targets[L]:null;return j?x==="target_clash_subscription"?String(j.clash_subscription_qr_svg||""):x==="target_v2ray_subscription"?String(j.v2ray_subscription_qr_svg||""):x==="target_share"?String(j.share_qr_svg||""):"":""}function u(x,L){let y=D(),j=G(y),k=qi(y?.name||y?.id||"access-user");if(x==="aggregate_clash_subscription")return`${k}-clash-subscription.svg`;if(x==="aggregate_v2ray_subscription")return`${k}-v2ray-subscription.svg`;let V=Array.isArray(j?.targets)?j.targets[L]:null,ae=qi(V?.node_name||V?.node_id||`target-${L+1}`);return x==="target_clash_subscription"?`${k}-${ae}-clash-subscription.svg`:x==="target_v2ray_subscription"?`${k}-${ae}-v2ray-subscription.svg`:`${k}-${ae}-share.svg`}async function O(x,L){let y=l(x,L);if(!y){H("error","\u5F53\u524D\u6CA1\u6709\u53EF\u590D\u5236\u7684\u94FE\u63A5\u3002");return}if(!f.navigator?.clipboard?.writeText){H("error","\u5F53\u524D\u6D4F\u89C8\u5668\u73AF\u5883\u4E0D\u652F\u6301\u526A\u8D34\u677F\u590D\u5236\u3002");return}try{await f.navigator.clipboard.writeText(y),H("success","\u94FE\u63A5\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002"),re()}catch(j){H("error",j instanceof Error?j.message:"\u590D\u5236\u94FE\u63A5\u5931\u8D25")}}function K(x,L){let y=p(x,L);if(!y){H("error","\u5F53\u524D\u6CA1\u6709\u53EF\u4E0B\u8F7D\u7684\u4E8C\u7EF4\u7801\u3002");return}if(!f.URL?.createObjectURL){H("error","\u5F53\u524D\u6D4F\u89C8\u5668\u73AF\u5883\u4E0D\u652F\u6301\u4E0B\u8F7D\u4E8C\u7EF4\u7801\u3002");return}let j=new f.Blob([y],{type:"image/svg+xml;charset=utf-8"}),k=f.URL.createObjectURL(j),V=n.createElement("a");V.href=k,V.download=u(x,L),n.body.appendChild(V),V.click(),V.remove(),f.setTimeout(()=>{f.URL.revokeObjectURL(k)},0),H("success","\u4E8C\u7EF4\u7801 SVG \u5DF2\u5F00\u59CB\u4E0B\u8F7D\u3002"),re()}function W(){$();let x=D(),L=x?pa(e.costs.accessUsers,x.id):null,y=Y(x),j=X(),k=e.accessUsers.filter(F=>String(F.status||"active")==="active").length,V=e.accessUsers.filter(F=>{if(!F.expires_at)return!1;let ue=new Date(F.expires_at).getTime()-Date.now();return Number.isFinite(ue)&&ue>0&&ue<=10080*60*1e3}).length,ae=new Set(e.accessUsers.map(F=>F.profile_id).filter(Boolean)).size,J=e.costs.accessUsers.filter(F=>F.cost_status==="ok").length,ce=j.length?j.map(F=>{let ue=ga(F),he=Fi(F),$e=va(F),ge=F.name||F.id,ee=pa(e.costs.accessUsers,F.id),Q=ee?Re(ee.estimated_totals_by_currency,ee.problems?.[0]||"\u5F85\u53D1\u5E03"):"\u5F85\u53D1\u5E03",ie=ee&&Object.keys(ee.estimated_totals_by_currency||{}).length>0?Q:"\u5F85\u53D1\u5E03";return`
              <tr
                class="${h.selectedId===F.id?"is-selected":""}"
                data-access-user-select="${r(F.id)}"
              >
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(ge)}</span>
                    <span class="node-id mono">${r(F.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(se(F.profile_id))}</strong>
                    <span class="tiny">\u534F\u8BAE ${r(String(F.protocol||"vless").toUpperCase())} \xB7 \u4F30\u7B97 ${r(ie)}</span>
                  </div>
                </td>
                <td>${m(F.node_group_ids)}</td>
                <td><span class="${w(F.status)}">${E(F.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(F.expires_at)}</strong>
                    <span class="tiny">${F.expires_at?F.updated_at?`\u66F4\u65B0\u4E8E ${_(F.updated_at)}`:"\u5DF2\u8BBE\u7F6E\u5230\u671F":"\u672A\u8BBE\u7F6E\u5230\u671F"}</span>
                  </div>
                </td>
                <td title="${r(he||ue||"\u672A\u586B\u5199\u51ED\u8BC1")}">
                  <div class="ops-inline-meta">
                    <span class="mono">${r(String(F.protocol||"vless").toLowerCase()==="hysteria2"?he?`${he.slice(0,8)}...${he.slice(-6)}`:"-":ue?`${ue.slice(0,8)}...${ue.slice(-6)}`:"-")}</span>
                    ${String(F.protocol||"vless").toLowerCase()==="hysteria2"?'<span class="tiny">Password</span>':String(F.protocol||"vless").toLowerCase()==="vmess"?`<span class="tiny">alterId ${r($e||"0")}</span>`:'<span class="tiny">UUID</span>'}
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-access-user-edit="${r(F.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-access-user-share="${r(F.id)}">\u8BA2\u9605</button>
                    <button class="button ghost" type="button" data-access-user-delete="${r(F.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">\u8FD8\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u63A5\u5165\u7528\u6237\u3002\u5148\u5EFA\u4E00\u4E2A\u5185\u90E8\u7528\u6237\uFF0C\u518D\u7ED9\u5B83\u6302\u6A21\u677F\u548C\u8282\u70B9\u7EC4\u3002</div>
          </td>
        </tr>
      `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u63A5\u5165\u7528\u6237</div><div class="stat-value">${e.accessUsers.length}</div><div class="stat-foot">\u5185\u90E8\u7BA1\u7406\u89C6\u89D2\u7684\u4EE3\u7406\u63A5\u5165\u8EAB\u4EFD\u53F0\u8D26\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u53EF\u7528</div><div class="stat-value">${k}</div><div class="stat-foot">\u72B6\u6001\u4E3A\u53EF\u7528\uFF0C\u4E14\u53EF\u7EE7\u7EED\u53C2\u4E0E\u53D1\u5E03\u7684\u7528\u6237\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">7 \u5929\u5185\u5230\u671F</div><div class="stat-value">${V}</div><div class="stat-foot">\u9002\u5408\u63D0\u524D\u505A\u7EED\u671F\u6216\u66FF\u6362\uFF0C\u907F\u514D\u53D1\u5E03\u540E\u5F88\u5FEB\u5931\u6548\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u53EF\u4F30\u7B97\u6210\u672C</div><div class="stat-value">${J}</div><div class="stat-foot">\u5DF2\u6709\u6700\u65B0\u6210\u529F\u53D1\u5E03\u3001\u53EF\u505A\u6708\u6210\u672C\u5206\u644A\u7684\u63A5\u5165\u7528\u6237\u6570\u91CF\u3002</div></div></article>
      </section>

      <section class="workspace fade-up ops-page-grid">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u63A5\u5165\u7528\u6237\u5217\u8868</h3>
                <p>\u5148\u628A\u53EF\u53D1\u5E03\u7684\u903B\u8F91\u7528\u6237\u5EFA\u597D\uFF0C\u540E\u9762\u6A21\u677F\u5207\u6362\u548C\u6279\u91CF\u53D1\u5E03\u624D\u4F1A\u66F4\u7A33\u3002</p>
              </div>
              <div class="ops-toolbar">
                <div class="field ops-inline-field">
                  <label for="access-user-filter">\u7B5B\u9009</label>
                  <input id="access-user-filter" value="${r(h.filter)}" placeholder="\u540D\u79F0 / UUID / \u5907\u6CE8 / \u7ED1\u5B9A\u6A21\u677F" />
                </div>
                <button class="button primary" type="button" id="access-user-create-empty">\u65B0\u5EFA\u7A7A\u767D\u7528\u6237</button>
              </div>
            </div>
            <div class="table-shell">
              <table class="access-user-ledger">
                <colgroup>
                  <col style="width:17%">
                  <col style="width:15%">
                  <col style="width:12%">
                  <col style="width:9%">
                  <col style="width:13%">
                  <col style="width:14%">
                  <col style="width:20%">
                </colgroup>
                <thead>
                  <tr><th>\u7528\u6237</th><th>\u534F\u8BAE\u6A21\u677F</th><th>\u8282\u70B9\u8303\u56F4</th><th>\u72B6\u6001</th><th>\u5230\u671F</th><th>\u51ED\u8BC1</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${ce}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack">
          <article class="panel" id="access-user-form-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${x?"\u7F16\u8F91\u63A5\u5165\u7528\u6237":"\u65B0\u5EFA\u63A5\u5165\u7528\u6237"}</h3>
                  <p>${x?"\u76F4\u63A5\u8C03\u6574\u5230\u671F\u3001\u72B6\u6001\u3001\u6A21\u677F\u548C\u6295\u653E\u8282\u70B9\u7EC4\u3002":"\u7B2C\u4E00\u7248\u5148\u670D\u52A1\u5185\u90E8\u8FD0\u7EF4\uFF0C\u4E0D\u505A\u5957\u9910\u548C\u8BA1\u8D39\u3002"} </p>
                </div>
                ${x?`<span class="pill mono">${r(x.id)}</span>`:""}
              </div>
              ${x?`
                    <div class="detail-kv" style="margin-bottom:14px;">
                      <div class="kv-row"><span>\u5F53\u524D\u5F52\u5C5E\u53D1\u5E03</span><strong>${r(L?.current_release_title||L?.current_release_id||"\u6682\u65E0\u6700\u65B0\u6210\u529F\u53D1\u5E03")}</strong></div>
                      <div class="kv-row"><span>\u5F53\u524D\u4F30\u7B97\u6708\u6210\u672C</span><strong>${r(Re(L?.estimated_totals_by_currency,L?.problems?.[0]||"\u5F85\u53D1\u5E03"))}</strong></div>
                      <div class="kv-row"><span>\u5206\u644A\u53E3\u5F84</span><strong>${r(L?.active_access_user_count?`\u6309 ${L.active_access_user_count} \u4E2A\u6D3B\u8DC3\u7528\u6237\u5747\u644A`:"\u7B49\u5F85\u53EF\u7528\u53D1\u5E03")}</strong></div>
                    </div>
                  `:""}

              <form id="access-user-form" class="ops-form-grid">
                <div class="field">
                  <label for="access-user-name">\u540D\u79F0</label>
                  <input id="access-user-name" name="name" value="${r(y.name)}" placeholder="\u4F8B\u5982\uFF1AHK-Core-A" />
                </div>
                <div class="field">
                  <label for="access-user-status">\u72B6\u6001</label>
                  <select id="access-user-status" name="status">
                    <option value="active"${y.status==="active"?" selected":""}>\u53EF\u7528</option>
                    <option value="disabled"${y.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    <option value="expired"${y.status==="expired"?" selected":""}>\u5DF2\u8FC7\u671F</option>
                  </select>
                </div>
                <div class="field">
                  <label for="access-user-protocol">\u534F\u8BAE</label>
                  <select id="access-user-protocol" name="protocol">
                    <option value="vless"${y.protocol==="vless"?" selected":""}>VLESS</option>
                    <option value="vmess"${y.protocol==="vmess"?" selected":""}>VMess</option>
                    <option value="hysteria2"${y.protocol==="hysteria2"?" selected":""}>Hysteria2</option>
                  </select>
                </div>
                <div class="field">
                  <label for="access-user-expires-at">\u5230\u671F\u65F6\u95F4</label>
                  <input id="access-user-expires-at" name="expires_at" type="date" value="${r(y.expires_at)}" />
                </div>
                <div class="field full" id="access-user-uuid-field">
                  <label for="access-user-uuid">UUID</label>
                  <input id="access-user-uuid" name="uuid" value="${r(y.uuid)}" placeholder="\u4F8B\u5982\uFF1Ac8c4516d-bf1b-4aa0-bfd9-..." />
                </div>
                <div class="field full" id="access-user-password-field">
                  <label for="access-user-password">Hysteria2 \u5BC6\u7801</label>
                  <input id="access-user-password" name="password" value="${r(y.password)}" type="password" placeholder="\u7559\u7A7A\u5219\u7531\u670D\u52A1\u7AEF\u751F\u6210" />
                </div>
                <div class="field" id="access-user-alter-id-field">
                  <label for="access-user-alter-id">alterId</label>
                  <input id="access-user-alter-id" name="alter_id" value="${r(y.alter_id)}" placeholder="VMess \u5E38\u7528 0" />
                </div>
                <div class="field full">
                  <label for="access-user-profile-id">\u534F\u8BAE\u6A21\u677F</label>
                  <select id="access-user-profile-id" name="profile_id">
                    <option value="">\u6682\u4E0D\u7ED1\u5B9A</option>
                    ${e.proxyProfiles.map(F=>`
                          <option value="${r(F.id)}"${y.profile_id===F.id?" selected":""}>
                            [${r(String(F.protocol||"vless").toUpperCase())}] ${r(F.name||F.id)}
                          </option>
                        `).join("")}
                  </select>
                </div>
                <div class="field full">
                  <label for="access-user-note">\u5907\u6CE8</label>
                  <textarea id="access-user-note" name="note" placeholder="\u8BB0\u5F55\u7528\u9014\u3001\u6765\u6E90\u3001\u7528\u6237\u5F52\u5C5E\u6216\u8FC1\u79FB\u8BA1\u5212\u3002">${r(y.note)}</textarea>
                </div>
                <div class="field full">
                  <label>\u6295\u653E\u8282\u70B9\u7EC4</label>
                  <div class="ops-check-grid">
                    ${e.nodeGroups.length?e.nodeGroups.map(F=>`
                                <label class="ops-check-card">
                                  <input
                                    type="checkbox"
                                    name="node_group_ids"
                                    value="${r(F.id)}"
                                    ${y.node_group_ids.includes(F.id)?"checked":""}
                                  />
                                  <span>
                                    <strong>${r(F.name||F.id)}</strong>
                                    <span class="tiny">${Array.isArray(F.node_ids)?F.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                  </span>
                                </label>
                              `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\u3002\u53EF\u4EE5\u5148\u5230\u53D1\u5E03\u4E2D\u5FC3\u521B\u5EFA\u9759\u6001\u8282\u70B9\u7EC4\u3002</div>'}
                  </div>
                </div>
                <div class="ops-action-row">
                  <button class="button primary" type="submit">${x?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7528\u6237"}</button>
                  <button class="button" type="button" id="access-user-form-reset">\u91CD\u7F6E</button>
                  ${x?'<button class="button ghost" type="button" id="access-user-delete-current">\u5220\u9664\u5F53\u524D\u7528\u6237</button>':""}
                </div>
              </form>

              ${h.message?`<div class="message ${h.message.type}" aria-live="polite">${r(h.message.text)}</div>`:""}
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u5185\u7BA1\u89C4\u5219</h3>
                  <p>\u8FD9\u5C42\u662F\u7EDF\u4E00\u914D\u7F6E\u4E0B\u53D1\u7684\u5165\u53E3\uFF0C\u4E0D\u662F\u7EC8\u7AEF\u7528\u6237\u9762\u677F\u3002</p>
                </div>
              </div>
              <div class="event-list">
                <div class="event"><strong>\u5148\u5EFA\u63A5\u5165\u8EAB\u4EFD</strong><p>\u628A UUID\u3001\u6709\u6548\u671F\u3001\u542F\u505C\u72B6\u6001\u548C\u5907\u6CE8\u7EDF\u4E00\u8BB0\u5F55\uFF1BVMess \u53EF\u989D\u5916\u7EF4\u62A4 alterId\u3002</p></div>
                <div class="event"><strong>\u518D\u6302\u534F\u8BAE\u6A21\u677F</strong><p>\u628A\u534F\u8BAE\u53C2\u6570\u7EDF\u4E00\u4ECE\u6A21\u677F\u7EE7\u627F\uFF0C\u907F\u514D\u9010\u53F0\u8282\u70B9\u624B\u5199\u3002</p></div>
                <div class="event"><strong>\u6700\u540E\u8D70\u53D1\u5E03</strong><p>\u7528\u6237\u3001\u6A21\u677F\u548C\u8282\u70B9\u7EC4\u7EC4\u5408\u5B8C\u6210\u540E\uFF0C\u518D\u53BB\u53D1\u5E03\u4E2D\u5FC3\u7EDF\u4E00\u4E0B\u53D1\u3002</p></div>
              </div>
            </div>
          </article>
        </aside>
      </section>

      ${i(x)}
    `}function U(){if(P!=="access-users")return;let x=()=>{let y=String(n.getElementById("access-user-protocol")?.value||"vless").toLowerCase(),j=n.getElementById("access-user-uuid-field"),k=n.getElementById("access-user-password-field"),V=n.getElementById("access-user-alter-id-field");j&&(j.style.display=y==="hysteria2"?"none":""),k&&(k.style.display=y==="hysteria2"?"":"none"),V&&(V.style.display=y==="vmess"?"":"none")};n.getElementById("access-user-protocol")?.addEventListener("change",x),x();let L=()=>{h.selectedId=null,h.createDraft=null,h.message=null,q(),g(),Z()};if(n.getElementById("access-user-create-empty")?.addEventListener("click",L),n.getElementById("focus-access-user-form")?.addEventListener("click",L),n.getElementById("access-user-filter")?.addEventListener("input",y=>{h.filter=y.currentTarget.value,clearTimeout(h._filterTimer),h._filterTimer=setTimeout(()=>{g();let j=n.getElementById("access-user-filter");if(j){j.focus();let k=Math.min(h.filter.length,j.value.length);j.setSelectionRange(k,k)}},260)}),n.getElementById("access-user-form-reset")?.addEventListener("click",()=>{h.selectedId=null,h.createDraft=null,h.message=null,q(),g()}),n.querySelectorAll("[data-access-user-edit]").forEach(y=>{y.addEventListener("click",j=>{let k=j.currentTarget.dataset.accessUserEdit||null;h.selectedId!==k&&q(),h.selectedId=k,h.createDraft=null,h.message=null,g(),Z()})}),n.querySelectorAll("[data-access-user-select]").forEach(y=>{y.addEventListener("click",j=>{if((j.target instanceof Element?j.target:null)?.closest("button, a, input, select, textarea, label"))return;let V=y.dataset.accessUserSelect||null;V&&(h.selectedId!==V&&q(),h.selectedId=V,h.message=null,g(),Z())})}),n.querySelectorAll("[data-access-user-share]").forEach(y=>{y.addEventListener("click",j=>{let k=j.currentTarget.dataset.accessUserShare||"";A(k,{scroll:!0})})}),n.querySelectorAll("[data-access-user-delete]").forEach(y=>{y.addEventListener("click",j=>{c(j.currentTarget.dataset.accessUserDelete||"")})}),n.getElementById("access-user-delete-current")?.addEventListener("click",()=>{h.selectedId&&c(h.selectedId)}),n.getElementById("access-user-share-load")?.addEventListener("click",()=>{h.selectedId&&A(h.selectedId,{scroll:!0})}),n.getElementById("access-user-share-refresh")?.addEventListener("click",()=>{h.selectedId&&A(h.selectedId,{scroll:!0,keepCurrentData:!0})}),n.getElementById("access-user-share-regenerate")?.addEventListener("click",()=>{d()}),n.querySelectorAll("[data-share-copy]").forEach(y=>{y.addEventListener("click",()=>{let j=y.dataset.shareCopy||"",k=Number.parseInt(y.dataset.targetIndex||"-1",10);O(j,Number.isInteger(k)&&k>=0?k:null)})}),n.querySelectorAll("[data-share-download-qr]").forEach(y=>{y.addEventListener("click",()=>{let j=y.dataset.shareDownloadQr||"",k=Number.parseInt(y.dataset.targetIndex||"-1",10);K(j,Number.isInteger(k)&&k>=0?k:null)})}),n.getElementById("access-user-form")?.addEventListener("submit",async y=>{y.preventDefault();let j=y.currentTarget,k=new FormData(j),V=mc(k);if(!V.name){me("\u8BF7\u5148\u586B\u5199\u63A5\u5165\u7528\u6237\u540D\u79F0\u3002",{tone:"danger"});return}if(V.protocol!=="hysteria2"&&V.protocol==="vmess"&&(!Number.isInteger(V.credential.alter_id)||V.credential.alter_id<0)){me("alterId \u5FC5\u987B\u662F\u5927\u4E8E\u7B49\u4E8E 0 \u7684\u6574\u6570\u3002",{tone:"danger"});return}let ae=j.querySelector('button[type="submit"]');ae&&(ae.disabled=!0);let J=!!h.selectedId,ce=h.shareUserId;try{let F=J?await C(h.selectedId,V):await s(V);h.message={type:"success",text:J?"\u63A5\u5165\u7528\u6237\u5DF2\u4FDD\u5B58\u3002":"\u63A5\u5165\u7528\u6237\u5DF2\u521B\u5EFA\u3002"},await T(),F?.id&&(h.selectedId=F.id),h.createDraft=null;let ue=F?.id||h.selectedId;ue&&ce===ue?await A(ue,{keepCurrentData:!1,scroll:!1}):q(),g(),Z()}catch(F){h.createDraft={name:V.name,protocol:V.protocol,uuid:V.credential.uuid||"",password:V.credential.password||"",alter_id:String(V.credential.alter_id??0),status:V.status,expires_at:V.expires_at||"",profile_id:V.profile_id||"",node_group_ids:V.node_group_ids,note:V.note||""},h.message={type:"error",text:F instanceof Error?F.message:"\u4FDD\u5B58\u63A5\u5165\u7528\u6237\u5931\u8D25"},g(),Z()}}),h.pendingQueryShareUserId){let y=h.pendingQueryShareUserId;h.pendingQueryShareUserId=null,A(y,{scroll:!1})}}return{renderAccessUsersPage:W,setupAccessUsersPage:U}}function Gi(t={}){let{escapeHtml:e,formatIpSourceLabel:s,formatNodeConfigMeta:a,formatNodeConfigSpecs:n,formatNodeConfiguration:r,formatNodeSshPort:o,getPrimaryPublicIpRecord:_,getPublicIpRecords:S,shortenIpAddress:P}=t;function T(g){let w=n(g),E=a(g),C=g?.facts?.kernel_version||"-",f=o(g),h=r(g);return`
      <div class="cell-hover-card">
        <div class="compact-inline-summary" aria-label="${e(E)}">
          ${e(h)}
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u57FA\u7840\u914D\u7F6E</div>
          <div class="cell-hover-grid">
            ${w.map(D=>`
                  <div class="cell-hover-row">
                    <span>${D.label}</span>
                    <strong>${e(D.value)}</strong>
                  </div>
                `).join("")}
            <div class="cell-hover-row">
              <span>\u7CFB\u7EDF</span>
              <strong>${e(E)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5185\u6838</span>
              <strong>${e(C)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>SSH</span>
              <strong>${e(f)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function I(g){let w=S(g),E=g?.facts?.private_ipv4||null,C=Le(g?.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0"}),f=_(w),h=f?w.filter(Y=>Y.address!==f.address):[],D=h.length>0?h.map(Y=>`+${Y.short}`).join(" "):"",q=f?`
            <div class="compact-ip-inline">
              <span class="compact-ip-tag">${f.short}</span>
              <span class="compact-ip-address mono">${e(P(f.address))}</span>
            </div>
            ${D?`<span class="compact-inline-stack">${e(D)}</span>`:""}
          `:E?'<span class="compact-empty-tag">\u4EC5\u5185\u7F51</span>':'<span class="compact-empty-tag">\u5F85\u63A2\u6D4B</span>',G=w.length>0?w.map(Y=>`
                <div class="ip-detail-block">
                  <div class="cell-hover-row">
                    <span>${Y.family}</span>
                    <strong class="mono">${e(Y.address)}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u5F52\u5C5E</span>
                    <strong>${e(Y.location||"-")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u8FD0\u8425\u5546</span>
                    <strong>${e(Y.owner||"-")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u6765\u6E90</span>
                    <strong>${e(s(Y.source))}</strong>
                  </div>
                </div>
              `).join(""):`
            <div class="ip-detail-block">
              <div class="cell-hover-row">
                <span>\u516C\u7F51\u5730\u5740</span>
                <strong>\u672A\u63A2\u6D4B\u5230</strong>
              </div>
            </div>
          `;return`
      <div class="cell-hover-card cell-hover-card-ip">
        <div class="compact-ip-main">${q}</div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u516C\u7F51\u5730\u5740\u4E0E\u5F52\u5C5E</div>
          <div class="cell-hover-grid">
            ${G}
            <div class="cell-hover-row">
              <span>\u6807\u7B7E\u56FD\u5BB6</span>
              <strong>${e(C)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5185\u7F51 IPv4</span>
              <strong class="mono">${e(E||"-")}</strong>
            </div>
          </div>
        </div>
      </div>
    `}return{renderNodeConfigurationCell:T,renderPublicIpCell:I}}function _a(t,e=0){return Number.isFinite(t)?Math.max(0,Math.min(100,Math.round(t))):e}function fc(t){let e=t.last_seen_at||t.registered_at,s=e?new Date(e):null;return!s||Number.isNaN(s.getTime())?null:Math.max(0,Math.round((Date.now()-s.getTime())/6e4))}function cs(t,e,s="-"){let a=String(t||"").trim(),n=Number(e);if(!a)return s;let r=a.includes(":")?`[${a}]`:a;return Number.isInteger(n)&&n>0?`${r}:${n}`:r}function gc(t){return{international_egress:"\u56FD\u9645\u51FA\u53E3",return_to_china:"\u56DE\u56FD\u94FE\u8DEF",regional_transit:"\u533A\u57DF\u4E2D\u8F6C"}[String(t||"").trim()]||"\u81EA\u52A8\u5224\u65AD"}function vc(t){return t==="\u5168\u94FE\u8DEF\u5C31\u7EEA"?{value:"\u5168\u901A",percent:100,tone:"green",foot:"\u7BA1\u7406\u4E0E\u4E1A\u52A1\u5747\u6B63\u5E38"}:t==="\u5DF2\u9A8C\u8BC1\u63A5\u7BA1"?{value:"SSH",percent:88,tone:"green",foot:"\u7BA1\u7406\u94FE\u8DEF\u5DF2\u9A8C\u8BC1"}:t==="\u5165\u53E3\u53EF\u8FBE"?{value:"\u5165\u53E3",percent:82,tone:"green",foot:"\u4E1A\u52A1\u5165\u53E3\u5F53\u524D\u53EF\u8FBE"}:t==="\u4E0A\u6E38\u53EF\u8FBE"?{value:"\u4E0A\u6E38",percent:78,tone:"blue",foot:"\u5165\u53E3\u5230\u843D\u5730\u5DF2\u901A"}:t==="\u4EC5\u7BA1\u7406 TCP"?{value:"TCP",percent:68,tone:"blue",foot:"\u4EC5\u7BA1\u7406\u7AEF\u53E3\u5DF2\u901A"}:t==="\u5F85\u914D\u79C1\u94A5"?{value:"\u5F85\u914D",percent:54,tone:"yellow",foot:"\u8865\u5E73\u53F0\u79C1\u94A5"}:t==="\u79C1\u94A5\u5F02\u5E38"?{value:"\u79C1\u94A5",percent:38,tone:"red",foot:"\u5E73\u53F0\u79C1\u94A5\u4E0D\u53EF\u7528"}:t==="\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38"?{value:"\u5165\u53E3",percent:30,tone:"red",foot:"\u4E1A\u52A1\u5165\u53E3\u4E0D\u53EF\u8FBE"}:t==="\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38"?{value:"\u4E0A\u6E38",percent:24,tone:"red",foot:"\u5165\u53E3\u5230\u843D\u5730\u5F02\u5E38"}:t==="\u63A5\u7BA1\u5931\u8D25"?{value:"\u5931\u8D25",percent:28,tone:"red",foot:"\u8BA4\u8BC1\u6216\u94FE\u8DEF\u5F02\u5E38"}:t==="\u672A\u901A\u8FC7"?{value:"\u5F02\u5E38",percent:16,tone:"red",foot:"\u5F53\u524D\u4E0D\u53EF\u63A5\u7BA1"}:{value:"\u5F85\u5224",percent:40,tone:"blue",foot:"\u7B49\u5F85\u66F4\u591A\u63A2\u6D4B"}}function yc(t,e){return t==null?{value:"\u5F85\u8865",percent:24,tone:"blue",foot:"\u6682\u65E0\u4E0A\u62A5\u65F6\u95F4"}:t<=30?{value:"\u5728\u7EBF",percent:100,tone:"green",foot:e}:t<=180?{value:"\u6D3B\u8DC3",percent:78,tone:"green",foot:e}:t<=720?{value:"\u5E73\u7A33",percent:58,tone:"yellow",foot:e}:t<=1440?{value:"\u504F\u6162",percent:42,tone:"yellow",foot:e}:{value:"\u9648\u65E7",percent:18,tone:"red",foot:e}}function hc(t,e){return t==null?{value:"\u5F85\u8865",percent:24,tone:"blue",foot:"\u8865\u8D44\u4EA7\u5230\u671F\u65F6\u95F4"}:t<0?{value:"\u8FC7\u671F",percent:100,tone:"red",foot:e}:t<=7?{value:`${t} \u5929`,percent:100,tone:"red",foot:e}:t<=30?{value:`${t} \u5929`,percent:_a(t/30*100,42),tone:"yellow",foot:e}:{value:`${t} \u5929`,percent:_a(Math.min(t,90)/90*100,100),tone:"green",foot:e}}function ya(t,e){return e.map(([s,a])=>`
        <div class="kv-row">
          <span>${t(s)}</span>
          <strong>${t(a)}</strong>
        </div>
      `).join("")}function Vi(t,e){return e.map(([s,a])=>`
        <div class="node-detail-meta-item">
          <span>${t(s)}</span>
          <strong>${t(a)}</strong>
        </div>
      `).join("")}function bc(t){let e=String(t?.title||"");return e.includes("\u521D\u59CB\u5316")?{command:"retry-init",label:"\u7ACB\u5373\u6267\u884C",tone:"blue",hint:"\u521D\u59CB\u5316"}:e.includes("\u8D44\u4EA7")||e.includes("\u5230\u671F")||e.includes("\u5E26\u5BBD")||e.includes("\u6D41\u91CF")?{command:"edit-asset",label:"\u7F16\u8F91\u8D44\u4EA7",tone:"yellow",hint:"\u53F0\u8D26"}:e.includes("\u63A2\u6D4B")||e.includes("SSH")||e.includes("\u4E2D\u8F6C")||e.includes("\u516C\u94A5")||e.includes("\u79C1\u94A5")?{command:"probe",label:"\u7ACB\u5373\u590D\u63A2",tone:"green",hint:"\u6392\u969C"}:{command:"open-shell",label:"\u8FDB\u5165\u7EC8\u7AEF",tone:"blue",hint:"\u540E\u7EED"}}function _c(t,e){return e.map(s=>{let a=bc(s);return`
        <article class="node-detail-recommendation tone-${a.tone}">
          <div class="node-detail-recommendation-body">
            <span class="node-detail-recommendation-hint">${t(a.hint)}</span>
            <strong>${t(s.title)}</strong>
            <p>${t(s.description)}</p>
          </div>
          <button
            class="button ghost node-detail-inline-action"
            type="button"
            data-node-detail-command="${t(a.command)}"
          >
            ${t(a.label)}
          </button>
        </article>
      `}).join("")}function Ki(t,e){return e.map(([s,a])=>`
        <div class="node-detail-diagnostic-item">
          <span>${t(s)}</span>
          <strong>${t(a)}</strong>
        </div>
      `).join("")}function Wi(t,e,s,a="value"){return e.map(n=>{let r=String(n?.[a]||"");return`<option value="${t(r)}"${r===s?" selected":""}>${t(n.label||r)}</option>`}).join("")}function $c(t){return["queued","running"].includes(String(t||"").toLowerCase())}function Ji(t,e){return t.find(s=>String(s?.profile||"").toLowerCase()===e)||null}function ha(t){let e=[...Array.isArray(t?.guard?.static_blockers)?t.guard.static_blockers:[],...Array.isArray(t?.guard?.runtime_blockers)?t.guard.runtime_blockers:[]];return e.length>0?e.join(" / "):null}function $a(t){let e=String(t||"").trim().toLowerCase();return e==="auto"?"\u81EA\u52A8":e==="tcp_forward"?"TCP \u8F6C\u53D1":e==="exec_nc"?"NC \u6865\u63A5":e?t:"\u672A\u914D\u7F6E"}function Sc(t,e){if((t.management?.access_mode||"direct")!=="relay")return"\u65E0\u9700\u4E2D\u8F6C";let s=$a(t.management?.relay_strategy||"auto"),a=e?.management_strategy_used||(e?.transport_kind==="ssh-relay-exec-nc"?"exec_nc":e?.transport_kind==="ssh-relay-tcp-forward"||e?.transport_kind==="ssh-relay"?"tcp_forward":null);if(!a)return s==="\u81EA\u52A8"?"\u7B49\u5F85\u81EA\u52A8\u9009\u62E9":`\u7B49\u5F85\u6309 ${s} \u9A8C\u8BC1`;let n=$a(a);return(t.management?.relay_strategy||"auto")==="auto"?`\u81EA\u52A8 -> ${n}`:n}function ba(t,e,s,a,n){return!s||!e?{title:t,statusClass:"badge badge-new",statusText:"\u672A\u6267\u884C",summary:"\u8FD8\u6CA1\u6709\u8BCA\u65AD\u8BB0\u5F55\u3002",reportUrl:null,happenedAt:null}:{title:t,statusClass:a(e.status||s.status||"new"),statusText:n(e.status||s.status||"new"),summary:e.summary||s.summary||"\u5DF2\u751F\u6210\u62A5\u544A\u3002",reportUrl:e.report_url||null,happenedAt:s.finished_at||s.started_at||s.created_at||null}}function Yi({buildNodeRecommendations:t,daysUntil:e,formatAccessMode:s,formatDate:a,formatManagementAccessMode:n,formatNodeConfiguration:r,formatNodeIpOwnershipSummary:o,formatNodeSshPort:_,formatProbeCapability:S,formatProbeLatencyBreakdown:P,formatProbeLongSummary:T,formatProbeStageCompact:I,formatProbeSummary:g,formatProbeType:w,formatRelativeTime:E,formatRenewal:C,formatRouteSummary:f,formatTaskRound:h,formatTraffic:D,getAccessMode:q,getDiagnostics:G,getDiagnosticsForNode:Y,getNodeDisplayName:se,getNodeCostSnapshot:te,getPrimaryPublicIpRecord:X,getProbes:Z,getProbesForNode:re,getPublicIpRecords:H,getRelayDisplayName:$,getSystemTemplateReleases:A,getTaskDisplayTitle:d,getTasks:c,getTaskSummary:m,getTasksForNode:b,node:v,nodeDetailState:N,nodes:B,resolveRelayNode:z,sortDiagnostics:M,sortProbes:R,sortTasks:i,statusClassName:l,statusText:p,systemTemplates:u}){let O=z(v,B),K=O?se(O):$(v,B),W=v.management?.access_mode||"direct",U=v.management?.relay_node_id&&B.find(pe=>pe.id===v.management.relay_node_id)||null,x=W==="relay"?U?se(U):v.management?.proxy_label||v.management?.proxy_host||v.management?.relay_label||v.management?.relay_node_id||"\u672A\u6307\u5B9A\u4E2D\u8F6C":"\u65E0\u9700\u4E2D\u8F6C",L=b(v,c(),i),y=L.slice(0,4),j=re(v,Z(),R).slice(0,4),k=Y(v,G(),M).slice(0,8),V=Ji(k,"light"),ae=Ji(k,"deep"),J=k.find(pe=>$c(pe?.status))||null,ce=j[0]||null,F=j.find(pe=>["full_stack","ssh_auth"].includes(String(pe?.probe_type||"")))||ce,ue=t(v,ce,L),he=q(v),$e=s(he),ge=_(v),ee=H(v),Q=X(ee),ie=se(v),oe=v.source==="bootstrap"?"\u81EA\u52A8\u6CE8\u518C":"\u624B\u5DE5\u5F55\u5165",de=[v.facts?.os_name,v.facts?.os_version].filter(Boolean).join(" ")||"-",fe=r(v),ye=E(v.last_seen_at||v.registered_at),Se=v.last_probe_at?E(v.last_probe_at):"\u5C1A\u672A\u63A2\u6D4B",be=e(v.commercial?.expires_at),ke=a(v.commercial?.expires_at),le=be==null?"\u8D44\u4EA7\u4FE1\u606F\u5F85\u8865\u5145":be<0?`\u5DF2\u8FC7\u671F ${Math.abs(be)} \u5929`:be===0?"\u4ECA\u5929\u5230\u671F":`\u5269\u4F59 ${be} \u5929`,Ee=v.health_score!=null?String(v.health_score):"\u5F85\u8BC4\u4F30",Ie=I(ce),Pe=S(ce),tt=ce?g(ce):"\u5C1A\u672A\u63A2\u6D4B",ze=T(ce),Qe=typeof P=="function"?P(ce):"",xt=W==="relay"?$a(v.management?.relay_strategy||"auto"):"\u65E0\u9700\u4E2D\u8F6C",dt=Sc(v,F),Ft=W==="relay"?F?T(F):"\u5C1A\u672A\u6267\u884C\u7BA1\u7406\u4E2D\u8F6C\u8BCA\u65AD":"\u65E0\u9700\u4E2D\u8F6C",qt=ee.length>0?ee.map(pe=>`${pe.family} ${pe.address}${pe.location?` \xB7 ${pe.location}`:""}`).join(" / "):"\u672A\u63A2\u6D4B\u5230\u516C\u7F51 IP",ut=Q?[Q.address,Q.location||Q.owner].filter(Boolean).join(" \xB7 "):"\u672A\u63A2\u6D4B\u5230\u516C\u7F51\u5165\u53E3",We=Number.isFinite(Number(v.health_score))?Number(v.health_score):null,ve=fc(v),Ge=vc(Pe),pt=yc(ve,ye),mt=hc(be,le),hs=f(v,B),Yo=[{label:"\u5065\u5EB7",value:We==null?"\u5F85\u8BC4":String(Math.round(We)),percent:_a(We,ce?46:24),tone:We==null?"blue":We>=80?"green":We>=55?"yellow":"red",foot:v.status?p(v.status):"\u5F85\u786E\u8BA4"},{label:"\u63A5\u7BA1",value:Ge.value,percent:Ge.percent,tone:Ge.tone,foot:Ge.foot},{label:"\u5230\u671F",value:mt.value,percent:mt.percent,tone:mt.tone,foot:mt.foot},{label:"\u6D3B\u8DC3",value:pt.value,percent:pt.percent,tone:pt.tone,foot:pt.foot}],Qo=[...j.map(pe=>({badgeClass:pe.success?"badge badge-active":"badge badge-degraded",badgeText:w(pe),title:g(pe),summary:pe.target||qt,detail:T(pe),at:pe.observed_at,sortTime:new Date(pe.observed_at||0).getTime()||0})),...y.map(pe=>({badgeClass:l(pe.status),badgeText:p(pe.status),title:d(pe),summary:m(pe),detail:`${Mt(pe.status)} / ${h(pe)}`,at:pe.started_at||pe.scheduled_at||pe.created_at,sortTime:new Date(pe.started_at||pe.scheduled_at||pe.created_at||0).getTime()||0}))].sort((pe,hl)=>hl.sortTime-pe.sortTime).slice(0,5),Xo=[["\u7CFB\u7EDF\u7248\u672C",de],["\u7CFB\u7EDF\u67B6\u6784",v.facts?.arch||"-"],["\u5185\u6838\u7248\u672C",v.facts?.kernel_version||"-"],["\u91C7\u96C6\u6765\u6E90",oe],["\u57FA\u7840\u914D\u7F6E",fe]],Zo=[["\u516C\u7F51 IPv4",v.facts?.public_ipv4||"-"],["\u516C\u7F51\u5165\u53E3",Q?.address||"\u672A\u63A2\u6D4B"],["SSH \u7AEF\u53E3",ge],["IP \u5F52\u5C5E",o(v)],["\u6700\u8FD1\u4E0A\u62A5",ye]],el=ue.length?ue:[{title:"\u5F53\u524D\u6CA1\u6709\u5FC5\u987B\u7ACB\u523B\u5904\u7406\u7684\u52A8\u4F5C",description:"\u6700\u8FD1\u63A2\u6D4B\u4E0E\u4EFB\u52A1\u6CA1\u6709\u66B4\u9732\u65B0\u7684\u963B\u585E\u9879\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u89C2\u5BDF\uFF0C\u6216\u8FDB\u5165\u7EC8\u7AEF\u9875\u505A\u66F4\u7EC6\u7684\u786E\u8BA4\u3002"}],tl=[{label:"\u4E91\u5382\u5546",value:v.labels?.provider||"\u672A\u6807\u8BB0"},{label:"\u56FD\u5BB6",value:v.labels?.region||"-"},{label:"\u63A5\u5165\u65B9\u5F0F",value:$e},{label:"\u57FA\u7840\u914D\u7F6E",value:fe},{label:"\u516C\u7F51\u5165\u53E3",value:Q?.address||"\u672A\u63A2\u6D4B"},{label:"SSH",value:ge}],sl=[{label:"\u5065\u5EB7\u5206",value:Ee},{label:"\u5DE1\u68C0\u72B6\u6001",value:Pe},{label:"\u6700\u8FD1\u63A2\u6D4B",value:Se}],ft=Array.isArray(u)?u.filter(pe=>String(pe?.status||"active").toLowerCase()==="active"):[],zt=[...ft.filter(pe=>String(pe?.category||"").toLowerCase()==="baseline").map(pe=>({value:`system-template:${pe.id}`,label:pe.name||pe.id,meta:pe.note||pe.script_name||"\u4F7F\u7528\u7CFB\u7EDF\u6A21\u677F\u6267\u884C\u521D\u59CB\u5316\u94FE\u8DEF\u3002"})),{value:"alpine-base",label:"\u5185\u7F6E Alpine \u521D\u59CB\u5316",meta:"\u63A7\u5236\u9762\u7684\u515C\u5E95\u57FA\u7EBF\u6A21\u677F\uFF0C\u6A21\u677F\u4E2D\u5FC3\u5F02\u5E38\u65F6\u4ECD\u53EF\u76F4\u63A5\u6267\u884C\u3002"}],Ba=zt.some(pe=>pe.value===N?.initTemplateValue)?N.initTemplateValue:zt[0]?.value||"alpine-base",nl=zt.find(pe=>pe.value===Ba)||zt[0]||null,al=ft.find(pe=>String(pe?.category||"").toLowerCase()!=="baseline")||ft[0]||null,bs=ft.some(pe=>pe.id===N?.applyTemplateId)?N.applyTemplateId:al?.id||"",rl=ft.find(pe=>pe.id===bs)||null,_s=(Array.isArray(A?.())?A():[]).filter(pe=>Array.isArray(pe?.node_ids)&&pe.node_ids.includes(v.id))[0]||null,il=_s?ft.find(pe=>pe.id===_s.template_id)?.name||_s.template_id||"\u672A\u77E5\u6A21\u677F":null,Je=typeof te=="function"?te(v.id):null,kt=Number(v?.facts?.memory_mb??0),ln=Number(v?.facts?.disk_gb??0),ol=Number.isFinite(kt)&&kt>0&&kt<256,cn=Number.isFinite(kt)&&kt>0&&kt<1024||Number.isFinite(ln)&&ln>0&&ln<5,Ra=J?.summary||ae?.summary||V?.summary||"\u8F7B\u91CF\u8BCA\u65AD\u9ED8\u8BA4\u4EE5\u5FEB\u901F\u6A21\u5F0F\u751F\u6210\u786C\u4EF6 / IP \u62A5\u544A\uFF0C\u6DF1\u5EA6\u8BCA\u65AD\u53EA\u5728\u624B\u52A8\u89E6\u53D1\u65F6\u8FD0\u884C\u3002",Oa=ha(J)||ha(ae)||ha(V)||null,ll={lightDisabled:!!J||ol,deepDisabled:!!J||cn,lightLabel:J?.profile==="light"?"\u8F7B\u91CF\u8BCA\u65AD\u4E2D...":"\u8FD0\u884C\u8F7B\u91CF\u8BCA\u65AD",deepLabel:J?.profile==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u4E2D...":"\u8FD0\u884C\u6DF1\u5EA6\u8BCA\u65AD",foot:J?`\u5F53\u524D\u6B63\u5728\u6267\u884C${J.profile==="deep"?"\u6DF1\u5EA6":"\u8F7B\u91CF"}\u8BCA\u65AD`:cn?"\u6DF1\u5EA6\u8BCA\u65AD\u9700\u8981\u81F3\u5C11 1GB \u5185\u5B58\u548C 5GB \u78C1\u76D8":"\u6DF1\u5EA6\u8BCA\u65AD\u4F1A\u5148\u505A\u8D44\u6E90\u4FDD\u62A4\u9884\u68C0\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u6267\u884C"},cl=[["\u6700\u8FD1\u8F7B\u91CF",V?E(V.started_at||V.created_at):"\u5C1A\u672A\u6267\u884C"],["\u6700\u8FD1\u6DF1\u5EA6",ae?E(ae.started_at||ae.created_at):"\u5C1A\u672A\u6267\u884C"],["\u5F53\u524D\u72B6\u6001",J?"\u6267\u884C\u4E2D":"\u7A7A\u95F2"],["\u8D44\u6E90\u4FDD\u62A4",cn?"\u6DF1\u5EA6\u8BCA\u65AD\u5DF2\u9884\u9501\u5B9A":"\u8FD0\u884C\u524D\u52A8\u6001\u6821\u9A8C"]],dl=[ba("\u786C\u4EF6\u62A5\u544A",V?.reports?.hardware,V,l,p),ba("IP \u8D28\u91CF",V?.reports?.ip,V,l,p),ba("\u7F51\u7EDC\u8D28\u91CF",ae?.reports?.net,ae,l,p)],ul=[["\u7BA1\u7406\u63A5\u5165",n(v)],["\u5916\u90E8\u7BA1\u7406\u5165\u53E3",cs(v.endpoints?.management?.external_host||v.endpoints?.management?.host||v.management?.ssh_host||Q?.address,v.endpoints?.management?.external_port||v.endpoints?.management?.port||ge)],["\u5185\u90E8\u7BA1\u7406\u5165\u53E3",cs(v.endpoints?.management?.internal_host||v.facts?.private_ipv4,v.endpoints?.management?.internal_port)],["\u7BA1\u7406\u4E2D\u8F6C",x],["\u7B56\u7565\u914D\u7F6E",xt],["\u751F\u6548\u7B56\u7565",dt],["\u6700\u8FD1\u4E2D\u8F6C\u63A2\u6D4B",Ft],["\u7BA1\u7406\u5907\u6CE8",v.management?.route_note||"-"]],pl=[["\u4E1A\u52A1\u94FE\u8DEF",$e],["\u94FE\u8DEF\u65B9\u5411",gc(v.networking?.route_direction)],["\u4E1A\u52A1\u5165\u53E3\u533A\u57DF",v.networking?.entry_region||"\u4E2D\u56FD\u5927\u9646"],["\u516C\u5171\u4E1A\u52A1\u5165\u53E3",cs(v.endpoints?.business_ingress?.external_host||v.endpoints?.business_ingress?.host||v.networking?.entry_host||Q?.address,v.endpoints?.business_ingress?.external_port||v.endpoints?.business_ingress?.port||v.networking?.entry_port,"\u8DDF\u968F\u4EE3\u7406\u914D\u7F6E")],["\u5185\u90E8\u4E1A\u52A1\u5165\u53E3",cs(v.endpoints?.business_ingress?.internal_host,v.endpoints?.business_ingress?.internal_port)],["\u670D\u52A1\u76D1\u542C",cs(v.endpoints?.service_listen?.host,v.endpoints?.service_listen?.port,"\u672A\u663E\u5F0F\u914D\u7F6E")],["\u4E1A\u52A1\u4E2D\u8F6C\u8282\u70B9",he==="relay"?K:"\u65E0\u9700\u4E2D\u8F6C"],["\u4E1A\u52A1\u4E2D\u8F6C\u533A\u57DF",he==="relay"&&(v.networking?.relay_region||O?.labels?.region)||"-"],["\u94FE\u8DEF\u6458\u8981",hs],["\u4E1A\u52A1\u5907\u6CE8",v.networking?.route_note||"-"]],ml=[["\u5230\u671F\u65F6\u95F4",ke],["\u7EED\u8D39\u65B9\u5F0F",C(v.commercial?.auto_renew)],["\u8BA1\u8D39\u5468\u671F",v.commercial?.billing_cycle||"-"],["\u8D26\u5355\u91D1\u989D",Je?.billing_amount!=null?`${Je.billing_amount} ${Je.billing_currency||""}`.trim():"-"],["\u5E26\u5BBD",v.commercial?.bandwidth_mbps?`${v.commercial.bandwidth_mbps} Mbps`:"-"],["\u6D41\u91CF",D(v.commercial?.traffic_used_gb,v.commercial?.traffic_quota_gb)],["\u603B\u6708\u6210\u672C",Je?Re(Je,Je.problems?.[0]||"-"):"-"],["\u6210\u672C\u72B6\u6001",rs(Je?.cost_status,"-")],["\u5907\u6CE8",v.commercial?.note||"-"]],fl=W==="relay"?`${x} \xB7 ${dt}`:"\u63A7\u5236\u9762\u5C06\u76F4\u63A5\u63A5\u5165\u5F53\u524D\u8282\u70B9",gl=he==="relay"?`${hs} \xB7 \u5165\u53E3\u4E0E\u843D\u5730\u5DF2\u62C6\u5206`:`${hs} \xB7 \u5F53\u524D\u76F4\u63A5\u4EE5\u843D\u5730\u8282\u70B9\u4F5C\u4E3A\u5165\u53E3`,vl=Je?`${Re(Je,Je.problems?.[0]||"-")} \xB7 ${le}`:`${rs(Je?.cost_status,"\u5F85\u8865\u6210\u672C\u5B57\u6BB5")} \xB7 ${le}`,yl=[["\u5206\u5C42\u53D6\u8BC1",Ls(v)||"\u6682\u65E0\u5206\u5C42\u8BB0\u5F55"],["\u63A2\u6D4B\u9636\u6BB5",Ie],["\u5EF6\u8FDF\u62C6\u5206",Qe||"-"],["\u516C\u7F51\u5165\u53E3",Q?.address||"\u672A\u63A2\u6D4B"],["\u5165\u53E3\u5F52\u5C5E",Q?.location||Q?.owner||"\u5F85\u8BC6\u522B"],["\u6700\u8FD1\u63A2\u6D4B",Se]];return{activityItems:Qo,costOverview:ml,dashboardCards:Yo,diagnosticActionMeta:ll,diagnosticOverviewRows:cl,diagnosticReportCards:dl,diagnosticSummaryMeta:Oa?`${Ra} \xB7 ${Oa}`:Ra,healthOverviewRows:yl,healthSummaryMeta:`${Se} \xB7 ${ut}`,healthSummaryText:ze,heroChips:tl,heroHighlights:sl,managementOverview:ul,managementSummaryText:fl,networkOverviewRows:Zo,node:v,nodeName:ie,nodeStatusClass:l(v.status),nodeStatusText:p(v.status),probeLongSummary:ze,probeSummaryText:tt,recommendationItems:el,routeSummaryText:hs,selectedApplyTemplate:rl,selectedApplyTemplateId:bs,selectedInitTemplate:nl,selectedInitTemplateValue:Ba,sourceText:oe,systemOverviewRows:Xo,systemTemplateActionHref:`/system-templates.html?node_id=${encodeURIComponent(v.id)}${bs?`&template_id=${encodeURIComponent(bs)}`:""}`,systemTemplateApplyOptions:ft.map(pe=>({id:pe.id,label:pe.name||pe.id,meta:pe.note||pe.script_name||"\u4E0B\u53D1\u540E\u4F1A\u5199\u5165\u7CFB\u7EDF\u6A21\u677F\u53D1\u5E03\u8BB0\u5F55\u3002"})),systemTemplateInitOptions:zt,systemTemplateLatestReleaseAt:_s?.created_at||null,systemTemplateLatestReleaseName:il,systemTemplateMessage:N?.message||null,systemTemplatePendingAction:N?.pendingAction||null,systemText:de,trafficOverview:pl,trafficSummaryText:gl,costSummaryText:vl}}function Qi({escapeHtml:t,viewModel:e}){let{heroChips:s,heroHighlights:a,node:n,nodeName:r,nodeStatusClass:o,nodeStatusText:_,sourceText:S,systemText:P}=e;return`
    <section class="node-detail-hero fade-up">
      <div class="node-detail-hero-head">
        <div class="node-detail-hero-copy">
          <div class="node-detail-hero-caption">
            <span>\u8282\u70B9\u63A7\u5236\u53F0</span>
            <span class="provider-pill">${t(n.id)}</span>
            <span>${t(S)}</span>
          </div>
          <div class="node-detail-hero-title-row">
            <h3>${t(r)}</h3>
            <span class="${o}">${_}</span>
          </div>
          <p class="node-detail-hero-subtitle">${t(`${n.labels?.provider||"\u672A\u6807\u8BB0"} / ${n.labels?.region||"-"} \xB7 ${P}`)}</p>
        </div>
        <div class="topbar-actions node-detail-hero-actions">
          <button class="button primary" type="button" id="open-node-shell-shortcut">\u8FDB\u5165\u7EC8\u7AEF</button>
          <button class="button" type="button" id="probe-node">\u7ACB\u5373\u590D\u63A2</button>
          <button class="button ghost" type="button" data-open-asset-modal="${t(n.id)}">\u7F16\u8F91\u8D44\u4EA7</button>
          <button class="button ghost node-detail-danger-button" type="button" id="delete-node">\u5220\u9664\u8282\u70B9</button>
        </div>
      </div>
      <div class="node-detail-hero-status-list">
        ${a.map(T=>`
              <div class="node-detail-hero-status-item">
                <span>${t(T.label)}</span>
                <strong>${t(T.value)}</strong>
              </div>
            `).join("")}
      </div>
      <div class="node-detail-chip-row">
        ${s.map(T=>`
              <div class="node-detail-chip">
                <span>${t(T.label)}</span>
                <strong>${t(T.value)}</strong>
              </div>
            `).join("")}
      </div>
    </section>
  `}function wc({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{selectedApplyTemplate:a,selectedApplyTemplateId:n,selectedInitTemplate:r,selectedInitTemplateValue:o,systemTemplateActionHref:_,systemTemplateApplyOptions:S,systemTemplateInitOptions:P,systemTemplateLatestReleaseAt:T,systemTemplateLatestReleaseName:I,systemTemplateMessage:g,systemTemplatePendingAction:w}=s,E=!o||w==="init",C=!n||w==="apply",f=T?`\u6700\u8FD1\u4E00\u6B21\u6A21\u677F\u4E0B\u53D1\uFF1A${I||"\u672A\u77E5\u6A21\u677F"} \xB7 ${e(T)}`:"\u4E0B\u53D1\u8BB0\u5F55\u4F1A\u540C\u6B65\u6C89\u6DC0\u5230\u7CFB\u7EDF\u6A21\u677F\u53D1\u5E03\u5386\u53F2\u4E0E\u7EC8\u7AEF\u56DE\u663E\u3002";return`
    <section class="node-detail-section" id="node-detail-templates">
      <div class="node-detail-section-head">
        <div>
          <h4>\u6A21\u677F\u52A8\u4F5C</h4>
          <p>\u628A\u521D\u59CB\u5316\u548C\u8FD0\u7EF4\u811A\u672C\u6536\u53E3\u5230\u540C\u4E00\u5904\uFF0C\u907F\u514D\u8BE6\u60C5\u9875\u9876\u90E8\u5806\u6309\u94AE\u3002</p>
        </div>
      </div>
      ${g?`<div class="message ${t(g.type||"success")}">${t(g.text||"")}</div>`:""}
      <div class="node-detail-template-stack">
        <article class="node-detail-template-card">
          <div class="node-detail-template-card-head">
            <div>
              <span class="node-detail-template-kicker">\u521D\u59CB\u5316\u6A21\u677F</span>
              <strong>${t(r?.label||"\u9009\u62E9\u521D\u59CB\u5316\u6A21\u677F")}</strong>
            </div>
            <span class="provider-pill">Init</span>
          </div>
          <p>${t(r?.meta||"\u4F1A\u6CBF\u7528\u521D\u59CB\u5316\u4EFB\u52A1\u94FE\u8DEF\uFF0C\u5B8C\u6210\u540E\u56DE\u5199\u8282\u70B9\u72B6\u6001\u3002")}</p>
          <div class="node-detail-template-action-row">
            <select id="node-init-template-select">
              ${Wi(t,P,o)}
            </select>
            <button class="button" type="button" id="run-node-init-template"${E?' disabled aria-busy="true"':""}>${w==="init"?"\u521D\u59CB\u5316\u4E2D...":"\u6267\u884C\u521D\u59CB\u5316"}</button>
          </div>
        </article>
        <article class="node-detail-template-card">
          <div class="node-detail-template-card-head">
            <div>
              <span class="node-detail-template-kicker">\u8FD0\u7EF4\u6A21\u677F</span>
              <strong>${t(a?.name||a?.label||"\u9009\u62E9\u4E0B\u53D1\u6A21\u677F")}</strong>
            </div>
            <span class="provider-pill">Ops</span>
          </div>
          <p>${t(a?.note||a?.script_name||"\u76F4\u63A5\u5BF9\u5F53\u524D\u8282\u70B9\u6267\u884C\u4E00\u6B21\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u3002")}</p>
          <div class="node-detail-template-action-row">
            <select id="node-apply-template-select"${S.length>0?"":" disabled"}>
              ${S.length>0?Wi(t,S,n,"id"):'<option value="">\u6682\u65E0\u53EF\u4E0B\u53D1\u6A21\u677F</option>'}
            </select>
            <button class="button ghost" type="button" id="run-node-apply-template"${C?' disabled aria-busy="true"':""}>${w==="apply"?"\u4E0B\u53D1\u4E2D...":"\u7ACB\u5373\u4E0B\u53D1"}</button>
          </div>
          <div class="node-detail-template-foot">
            <span>${t(f)}</span>
            <a class="button ghost" href="${t(_)}">\u8FDB\u5165\u6A21\u677F\u4E2D\u5FC3</a>
          </div>
        </article>
      </div>
    </section>
  `}function Xi({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{activityItems:a,costOverview:n,costSummaryText:r,dashboardCards:o,managementOverview:_,managementSummaryText:S,networkOverviewRows:P,probeLongSummary:T,probeSummaryText:I,systemOverviewRows:g,trafficOverview:w,trafficSummaryText:E}=s;return`
    <article class="stack node-detail-main">
      <section class="node-detail-section" id="node-detail-overview">
        <div class="node-detail-section-head">
          <div>
            <h4>\u8FD0\u884C\u6982\u89C8</h4>
            <p>\u5148\u770B\u53EF\u7528\u6027\u3001\u5165\u53E3\u548C\u65F6\u6548\uFF0C\u518D\u51B3\u5B9A\u4E0B\u4E00\u6B65\u5904\u7406\u52A8\u4F5C\u3002</p>
          </div>
        </div>
        <div class="node-detail-overview-grid">
          <div class="node-detail-overview-strip">
            ${o.map(C=>`
                  <article class="node-detail-overview-card tone-${C.tone}">
                    <div class="node-detail-overview-card-head">
                      <span>${t(C.label)}</span>
                      <strong>${t(C.value)}</strong>
                    </div>
                    <div class="node-detail-overview-card-bar">
                      <span style="width:${C.percent}%;"></span>
                    </div>
                    <p>${t(C.foot)}</p>
                  </article>
                `).join("")}
          </div>
          <div class="node-detail-overview-meta-grid">
            <article class="node-detail-meta-group">
              <div class="node-detail-meta-group-label">\u7CFB\u7EDF\u4E8B\u5B9E</div>
              <div class="node-detail-meta-list">
                ${Vi(t,g)}
              </div>
            </article>
            <article class="node-detail-meta-group">
              <div class="node-detail-meta-group-label">\u7F51\u7EDC\u5165\u53E3</div>
              <div class="node-detail-meta-list">
                ${Vi(t,P)}
              </div>
            </article>
          </div>
        </div>
        <div class="node-detail-overview-brief">
          <span>\u6700\u65B0\u63A2\u6D4B</span>
          <strong>${t(I)}</strong>
          <p>${t(T)}</p>
        </div>
      </section>
      <section class="node-detail-section" id="node-detail-assets">
        <div class="node-detail-section-head">
          <div>
            <h4>\u7BA1\u7406 / \u4E1A\u52A1 / \u6210\u672C</h4>
            <p>\u6309\u8FD0\u7EF4\u52A8\u4F5C\u6765\u5206\u533A\uFF0C\u4E0D\u518D\u628A\u4E0D\u540C\u8BED\u4E49\u7684\u5B57\u6BB5\u786C\u585E\u8FDB\u540C\u4E00\u5F20\u8868\u91CC\u3002</p>
          </div>
        </div>
        <div class="node-detail-service-grid">
          <article class="node-detail-subsection">
            <div class="node-detail-subsection-label">\u7BA1\u7406\u63A5\u5165</div>
            <div class="node-detail-subsection-copy">
              <span>\u63A7\u5236\u9762\u94FE\u8DEF</span>
              <strong>${t(S)}</strong>
              <p>\u8FD9\u91CC\u5355\u72EC\u63CF\u8FF0\u7EB3\u7BA1 SSH\uFF0C\u4E0D\u548C\u4E1A\u52A1\u8F6C\u53D1\u8BED\u4E49\u6DF7\u7528\u3002</p>
            </div>
            <div class="detail-kv node-detail-compact-kv">
              ${ya(t,_)}
            </div>
          </article>
          <article class="node-detail-subsection">
            <div class="node-detail-subsection-label">\u4E1A\u52A1\u94FE\u8DEF</div>
            <div class="node-detail-subsection-copy">
              <span>\u5165\u53E3\u5230\u843D\u5730</span>
              <strong>${t(E)}</strong>
              <p>\u7528\u6237\u8BA2\u9605\u3001\u5165\u53E3\u8F6C\u53D1\u548C\u843D\u5730\u94FE\u8DEF\u7EDF\u4E00\u5728\u8FD9\u91CC\u67E5\u770B\u3002</p>
            </div>
            <div class="detail-kv node-detail-compact-kv">
              ${ya(t,w)}
            </div>
          </article>
          <article class="node-detail-subsection">
            <div class="node-detail-subsection-label">\u8D44\u4EA7\u6210\u672C</div>
            <div class="node-detail-subsection-copy">
              <span>\u53F0\u8D26\u4E0E\u6210\u672C</span>
              <strong>${t(r)}</strong>
              <p>\u628A\u8D44\u4EA7\u5230\u671F\u3001\u5E26\u5BBD\u6D41\u91CF\u548C\u6708\u6210\u672C\u7EDF\u4E00\u6536\u53E3\uFF0C\u51CF\u5C11\u6765\u56DE\u5207\u6362\u3002</p>
            </div>
            <div class="detail-kv node-detail-compact-kv">
              ${ya(t,n)}
            </div>
          </article>
        </div>
      </section>
      <section class="node-detail-section" id="node-detail-activity">
        <div class="node-detail-section-head">
          <div>
            <h4>\u6700\u8FD1\u6D3B\u52A8</h4>
            <p>\u53EA\u4FDD\u7559\u6700\u8FD1\u7684\u63A2\u6D4B\u4E0E\u4EFB\u52A1\uFF0C\u65B9\u4FBF\u5FEB\u901F\u626B\u4E00\u773C\u3002</p>
          </div>
        </div>
        <div class="node-detail-timeline">
          ${a.length>0?a.map(C=>`
                      <article class="node-detail-timeline-item">
                        <span class="node-detail-timeline-time">${t(e(C.at))}</span>
                        <div class="node-detail-timeline-body">
                          <div class="node-detail-timeline-head">
                            <strong>${t(C.title)}</strong>
                            <span class="${C.badgeClass}">${t(C.badgeText)}</span>
                          </div>
                          <p>${t(C.summary)}</p>
                          <p class="tiny">${t(C.detail)}</p>
                        </div>
                      </article>
                    `).join(""):`
                <article class="node-detail-timeline-item">
                  <div class="node-detail-timeline-body">
                    <strong>\u6682\u65E0\u6700\u8FD1\u6D3B\u52A8</strong>
                    <p>\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u63A2\u6D4B\u6216\u4EFB\u52A1\u8BB0\u5F55\uFF0C\u540E\u7EED\u521D\u59CB\u5316\u3001\u590D\u63A2\u548C\u811A\u672C\u6267\u884C\u90FD\u4F1A\u5728\u8FD9\u91CC\u4E32\u8D77\u6765\u3002</p>
                  </div>
                </article>
              `}
        </div>
      </section>
    </article>
  `}function Zi({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{diagnosticActionMeta:a,diagnosticOverviewRows:n,diagnosticReportCards:r,diagnosticSummaryMeta:o,healthOverviewRows:_,healthSummaryMeta:S,healthSummaryText:P,recommendationItems:T}=s;return`
    <aside class="aside-stack node-detail-side">
      <section class="node-detail-section" id="node-detail-health">
        <div class="node-detail-section-head">
          <div>
            <h4>\u7BA1\u7406\u63A5\u5165\u8BCA\u65AD</h4>
            <p>\u53EA\u770B\u63A7\u5236\u9762\u7EB3\u7BA1\u94FE\u8DEF\uFF0C\u4F18\u5148\u5B9A\u4F4D SSH \u5165\u53E3\u3001\u8BA4\u8BC1\u548C\u4E2D\u8F6C\u963B\u585E\u70B9\u3002</p>
          </div>
        </div>
        <div class="node-detail-diagnostic-grid">
          ${Ki(t,_)}
        </div>
        <div class="event">
          <strong>\u5F53\u524D\u5224\u65AD</strong>
          <p>${t(P)}</p>
          <p class="tiny">${t(S)}</p>
        </div>
      </section>
      <section class="node-detail-section" id="node-detail-external-diagnostics">
        <div class="node-detail-section-head">
          <div>
            <h4>\u5916\u90E8\u62A5\u544A</h4>
            <p>\u8F7B\u91CF\u8BCA\u65AD\u9ED8\u8BA4\u8DD1\u786C\u4EF6 / IP\uFF0C\u6DF1\u5EA6\u8BCA\u65AD\u53EA\u5728\u624B\u52A8\u89E6\u53D1\u65F6\u8FD0\u884C\u7F51\u7EDC\u8D28\u91CF\u4F53\u68C0\u3002</p>
          </div>
        </div>
        <div class="node-detail-diagnostic-grid">
          ${Ki(t,n)}
        </div>
        <div class="node-detail-template-action-row">
          <button class="button" type="button" id="run-light-diagnostic"${a.lightDisabled?' disabled aria-busy="true"':""}>${t(a.lightLabel)}</button>
          <button class="button ghost" type="button" id="run-deep-diagnostic"${a.deepDisabled?' disabled aria-busy="true"':""}>${t(a.deepLabel)}</button>
        </div>
        <div class="event">
          <strong>\u8BCA\u65AD\u8BF4\u660E</strong>
          <p>${t(o)}</p>
          <p class="tiny">${t(a.foot)}</p>
        </div>
        <div class="node-detail-template-stack">
          ${r.map(I=>`
                <article class="node-detail-template-card">
                  <div class="node-detail-template-card-head">
                    <div>
                      <span class="node-detail-template-kicker">\u8BCA\u65AD\u62A5\u544A</span>
                      <strong>${t(I.title)}</strong>
                    </div>
                    <span class="${I.statusClass}">${t(I.statusText)}</span>
                  </div>
                  <p>${t(I.summary)}</p>
                  <div class="node-detail-template-foot">
                    <span>${t(I.happenedAt?e(I.happenedAt):"\u6682\u65E0\u8BB0\u5F55")}</span>
                    ${I.reportUrl?`<a class="button ghost" href="${t(I.reportUrl)}" target="_blank" rel="noreferrer">\u6253\u5F00\u62A5\u544A</a>`:'<span class="button ghost" aria-disabled="true">\u6682\u65E0\u62A5\u544A</span>'}
                  </div>
                </article>
              `).join("")}
        </div>
      </section>
      ${wc({escapeHtml:t,formatRelativeTime:e,viewModel:s})}
      <section class="node-detail-section">
        <div class="node-detail-section-head">
          <div>
            <h4>\u5F85\u5904\u7406\u52A8\u4F5C</h4>
            <p>\u53EA\u4FDD\u7559\u5F53\u524D\u6700\u503C\u5F97\u505A\u7684\u4E0B\u4E00\u6B65\uFF0C\u8BA9\u8BE6\u60C5\u9875\u66F4\u50CF\u64CD\u4F5C\u53F0\u3002</p>
          </div>
        </div>
        <div class="node-detail-recommendations">
          ${_c(t,T)}
        </div>
      </section>
    </aside>
  `}function eo({appState:t,buildNodeRecommendations:e,daysUntil:s,escapeHtml:a,formatAccessMode:n,formatDate:r,formatManagementAccessMode:o,formatNodeConfiguration:_,formatNodeIpOwnershipSummary:S,formatNodeSshPort:P,formatProbeCapability:T,formatProbeLongSummary:I,formatProbeStageCompact:g,formatProbeSummary:w,formatProbeType:E,formatRelativeTime:C,formatRenewal:f,formatRouteSummary:h,formatTaskRound:D,formatTraffic:q,getAccessMode:G,getCurrentNode:Y,getNodeCostSnapshot:se,getDiagnostics:te,getDiagnosticsForNode:X,getNodeDisplayName:Z,getPrimaryPublicIpRecord:re,getProbes:H,getProbesForNode:$,getPublicIpRecords:A,getRelayDisplayName:d,getSystemTemplateReleases:c,getTaskDisplayTitle:m,getTasks:b,getTaskSummary:v,getTasksForNode:N,resolveRelayNode:B,sortDiagnostics:z,sortProbes:M,sortTasks:R,statusClassName:i,statusText:l}){function p(u){let O=Y(u);if(!O)return`<div class="empty">${u.length>0?"\u6CA1\u6709\u627E\u5230\u8BE5\u8282\u70B9\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u6216\u94FE\u63A5\u6709\u8BEF\u3002\u8FD4\u56DE\u8282\u70B9\u6E05\u5355\u91CD\u65B0\u9009\u62E9\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u53EF\u67E5\u770B\u8BE6\u60C5\u3002\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002"}</div>`;let K=Yi({buildNodeRecommendations:e,daysUntil:s,formatAccessMode:n,formatDate:r,formatManagementAccessMode:o,formatNodeConfiguration:_,formatNodeIpOwnershipSummary:S,formatNodeSshPort:P,formatProbeCapability:T,formatProbeLongSummary:I,formatProbeStageCompact:g,formatProbeSummary:w,formatProbeType:E,formatRelativeTime:C,formatRenewal:f,formatRouteSummary:h,formatTaskRound:D,formatTraffic:q,getAccessMode:G,getNodeDisplayName:Z,getNodeCostSnapshot:se,getDiagnostics:te,getDiagnosticsForNode:X,getPrimaryPublicIpRecord:re,getProbes:H,getProbesForNode:$,getPublicIpRecords:A,getRelayDisplayName:d,getSystemTemplateReleases:c,getTaskDisplayTitle:m,getTasks:b,getTaskSummary:v,getTasksForNode:N,node:O,nodeDetailState:t.nodeDetail,nodes:u,resolveRelayNode:B,sortDiagnostics:z,sortProbes:M,sortTasks:R,statusClassName:i,statusText:l,systemTemplates:t.systemTemplates});return`
      ${Qi({escapeHtml:a,viewModel:K})}
      <section class="workspace fade-up">
        ${Xi({escapeHtml:a,formatRelativeTime:C,viewModel:K})}
        ${Zi({escapeHtml:a,formatRelativeTime:C,viewModel:K})}
      </section>
    `}return{renderNodeDetail:p}}function to(t={}){let{appState:e,escapeHtml:s,formatNodeSshPort:a,formatRelativeTime:n,getCurrentNode:r,getNodeDisplayName:o,getNodeOperations:_,nodeDetailHref:S,nodeShellHref:P,renderNodeTerminalSection:T,shellStatusClassName:I,shellStatusText:g}=t;function w(C,f){let h=_(C,f),D=h[0]||null,q=a(C),G=e.nodeTerminal.sessionStatus;return`
      <section class="node-detail-shell-cta fade-up">
        <div class="node-detail-shell-cta-head">
          <div>
            <h4>\u5B9E\u65F6\u7EC8\u7AEF</h4>
            <p>\u9700\u8981\u4EA4\u4E92\u6392\u969C\u65F6\uFF0C\u76F4\u63A5\u8FDB\u5165\u72EC\u7ACB Web Shell\uFF0C\u4E0D\u628A\u7EC8\u7AEF\u8F93\u51FA\u585E\u8FDB\u8BE6\u60C5\u9875\u6B63\u6587\u3002</p>
          </div>
          <div class="topbar-actions node-detail-shell-cta-actions">
            <span class="${I(G)}">${s(g(G))}</span>
            <a class="button primary" href="${P(C.id)}">\u6253\u5F00\u7EC8\u7AEF\u9875</a>
          </div>
        </div>
        <div class="node-detail-shell-meta">
          <div class="pill"><span>\u8282\u70B9</span><strong>${s(o(C))}</strong></div>
          <div class="pill"><span>SSH</span><strong>${s(q)}</strong></div>
          <div class="pill"><span>\u6700\u8FD1\u4EFB\u52A1</span><strong>${h.length} \u6761</strong></div>
          <div class="pill"><span>\u6700\u540E\u6267\u884C</span><strong>${D?n(D.created_at):"-"}</strong></div>
        </div>
      </section>
    `}function E(C,f){let h=r(C);return h?`
      <section class="shell-page-head fade-up">
        <div class="tiny shell-page-breadcrumb">
          <a href="/nodes.html">\u8282\u70B9\u6E05\u5355</a>
          <span>/</span>
          <a href="${S(h.id)}">${s(o(h))}</a>
          <span>/</span>
          <strong>Web Shell</strong>
        </div>
        <div class="shell-page-head-main">
          <div>
            <h3>${s(o(h))}</h3>
            <p>\u5355\u8282\u70B9\u72EC\u7ACB\u7EC8\u7AEF\u9875\u53EA\u4FDD\u7559\u4F1A\u8BDD\u5165\u53E3\u548C\u94FE\u8DEF\u4E0A\u4E0B\u6587\uFF0C\u8BA9\u7EC8\u7AEF\u672C\u8EAB\u6210\u4E3A\u684C\u9762\u9996\u5C4F\u7684\u4E3B\u8981\u5DE5\u4F5C\u533A\u3002</p>
          </div>
          <div class="shell-page-head-actions">
            <a class="button ghost" href="${S(h.id)}">\u8FD4\u56DE\u8282\u70B9\u8BE6\u60C5</a>
            <a class="button ghost" href="/terminal.html">\u6279\u91CF\u7EC8\u7AEF</a>
          </div>
        </div>
      </section>
      ${T(h,C,f)}
    `:`<div class="empty">${C.length>0?"\u6CA1\u6709\u627E\u5230\u8BE5\u8282\u70B9\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u6216\u94FE\u63A5\u6709\u8BEF\u3002\u8FD4\u56DE\u8282\u70B9\u6E05\u5355\u91CD\u65B0\u9009\u62E9\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u53EF\u6253\u5F00\u7EC8\u7AEF\u7684\u8282\u70B9\u3002\u5148\u5B8C\u6210\u8282\u70B9\u7EB3\u7BA1\uFF0C\u518D\u8FDB\u5165\u72EC\u7ACB\u7EC8\u7AEF\u9875\u3002"}</div>`}return{renderNodeShellEntry:w,renderNodeShellPage:E}}function us(t){if(!Number.isFinite(t))return"\u2014";let e=["B","KB","MB","GB","TB"],s=Math.max(0,t),a=0;for(;s>=1024&&a<e.length-1;)s/=1024,a+=1;return`${a===0||s>=10?String(Math.round(s)):s.toFixed(1)} ${e[a]}`}function so(t){return Number.isFinite(t)?us(t*1024*1024):"\u2014"}function Ht(t,e=1){return Number.isFinite(t)?t.toFixed(e):"\u2014"}function ct(t,e){return!Number.isFinite(t)||!Number.isFinite(e)||e<=0?null:Math.max(0,Math.min(100,t/e*100))}function no(t){return t===null?"":t>=90?"tone-danger":t>=75?"tone-warn":""}function ds(t){let e=String(t||"");return e.length>=13?`${e.slice(11,13)} \u65F6`:e}function ao(t){let{appState:e,collectNodeMetrics:s,documentRef:a,escapeHtml:n,formatRelativeTime:r,getCollectionHealth:o=()=>null,getNodeDisplayName:_=d=>d?.id||"",nodeDetailHref:S=d=>`/node.html?id=${encodeURIComponent(d)}`,page:P,refreshMetrics:T,renderCurrentContent:I,statusClassName:g,statusText:w,windowRef:E}=t;function C(d){return e.metrics.samples.find(c=>c.node_id===d)||null}function f(d){return e.metrics.failures.find(c=>c.node_id===d)||null}function h(d){return e.metrics.buckets.filter(c=>c.node_id===d)}function D(d,c,m,b){let v=c===null;return`
      <div class="metric-meter${v?" meter-unknown":""}">
        <div class="metric-meter-head">
          <span class="stat-label">${n(d)}</span>
          <strong>${n(m)}</strong>
        </div>
        <div class="bar" role="img" aria-label="${n(`${d} ${m}`)}">
          <span class="${no(c)}" style="width:${v?0:Math.round(c)}%"></span>
        </div>
        <div class="metric-meter-foot">${n(b)}</div>
      </div>
    `}function q(d){if(d.length===0)return"";let c=z=>Number.isFinite(z.cpu_used_pct_max)?z.cpu_used_pct_max:z.cpu_used_pct_avg,m=d.map(c).filter(z=>Number.isFinite(z)),b=m.length?Math.max(...m):0,v=d.map(z=>{let M=c(z),R=ct(M,Number.isFinite(z.cpu_quota_pct)?z.cpu_quota_pct:100),i=!Number.isFinite(M)||M<=0?0:Math.max(12,Math.min(100,M/b*100));return`<i class="${no(R)}" style="height:${Math.round(i)}%" title="${n(`${ds(z.hour)} CPU ${Ht(M)}% / \u5185\u5B58 ${Ht(ct(z.mem_used_max_bytes,z.mem_limit_bytes))}%`)}"></i>`}).join(""),N=ds(d[0].hour),B=ds(d[d.length-1].hour);return`
      <div class="metric-spark">
        <div class="metric-spark-head">
          <span class="tiny muted">CPU \u8D8B\u52BF\uFF08\u6309\u7A97\u53E3\u5CF0\u503C\u5F52\u4E00\uFF09</span>
          <span class="tiny mono">\u5CF0\u503C ${n(Ht(b))}%</span>
        </div>
        <div class="metric-spark-bars" aria-hidden="true">${v}</div>
        <div class="metric-spark-axis"><span>${n(N)}</span><span>${n(B)}</span></div>
      </div>
    `}function G(d){let c=Array.isArray(d?.listeners)?d.listeners:[];if(c.length===0)return"";let m=R=>/sing-box|sshd|systemd\b.*ssh/.test(`${R?.address||""} ${R?.process||""}`.toLowerCase()),b=R=>String(R.address||"").match(/:(\d+)$/)?.[1]||R.address,v=R=>String(R.process||"").replace(/^\d+\//,"").split(/\s/)[0].split("/").pop().replace(/-+$/,"")||"?",N=[...new Set(c.map(b))],B=c.filter(R=>!m(R)),z=[...new Set(B.map(b))];if(z.length===0)return`
        <div class="metric-listeners ok">\u76D1\u542C ${N.length} \u4E2A\u7AEF\u53E3\uFF08${n(N.join("\u3001"))}\uFF09\uFF0C\u5168\u90E8\u7531\u5E73\u53F0\u670D\u52A1\u6301\u6709\u3002</div>
      `;let M=[...new Map(B.map(R=>[b(R),v(R)])).entries()].map(([R,i])=>`<span class="metric-port mono">${n(`${R} \xB7 ${i}`)}</span>`).join("");return`
      <div class="metric-listeners warn">
        <span>\u5916\u6765\u76D1\u542C ${z.length}/${N.length} \u4E2A\u7AEF\u53E3\uFF1A${z.length} \u4E2A\u4E0D\u662F\u5E73\u53F0\u8D77\u7684\u8FDB\u7A0B</span>
        <div class="metric-listener-pills">${M}</div>
      </div>
    `}function Y(d){let c=v=>Date.parse(`${String(v).slice(0,13)}:00:00Z`),m=c(d[d.length-1]?.hour),b=c(d[0]?.hour);return!Number.isFinite(m)||!Number.isFinite(b)?null:Math.max(1,Math.round((b-m)/36e5)+1)}function se(d,c){let m=c[0]||null,b=c[c.length-1]||null,v=Y(c),N=v===null?"":` \xB7 \u8FD1 ${v} \u5C0F\u65F6`,B=[],z=p=>{let u=Number(m?.[p]),O=Number(b?.[p]);return Number.isFinite(u)&&Number.isFinite(O)?Math.max(0,u-O):0},M=z("cpu_nr_throttled_max");M>0&&B.push(`<span class="metric-chip warn" title="\u7D2F\u8BA1 ${Number(m?.cpu_nr_throttled_max)||0} \u6B21">CPU \u9650\u6D41 +${M} \u6B21${N}</span>`);let R=z("mem_events_max");R>0&&B.push(`<span class="metric-chip warn" title="\u7D2F\u8BA1 ${Number(m?.mem_events_max)||0} \u6B21">\u5185\u5B58\u89E6\u9876 +${R} \u6B21${N}</span>`);let i=c.find(p=>p.oom_kill_seen);i&&B.push(`<span class="metric-chip danger">${n(ds(i.hour))}\u53D1\u751F\u8FC7 OOM Kill</span>`);let l=c.reduce((p,u)=>p+Number(u.failed_count||0),0);return l>0&&B.push(`<span class="metric-chip danger">\u91C7\u96C6\u5931\u8D25 ${l} \u6B21${N}</span>`),B.length?`<div class="metric-alerts">${B.join("")}</div>`:""}function te(d){let c=C(d.id),m=h(d.id),b=f(d.id),v=c?.metrics||{},N=c?.summary||{},B=_(d),z=c?.hostname||d.id,M=`${d.labels?.provider||"\u672A\u6807\u8BB0"} / ${d.labels?.region||"-"}`,R=Number.isFinite(N.cpu_quota_pct)?N.cpu_quota_pct:null,i=ct(N.cpu_used_pct,R??100),l=ct(N.mem_current_bytes,N.mem_max_bytes),p=ct(N.disk_used_mb,N.disk_total_mb),u=m[0]||null,O=m.find(U=>U.net_rx_bytes!==null||U.net_tx_bytes!==null)||null,K=O?`\u2193 ${us(O.net_rx_bytes)} \xB7 \u2191 ${us(O.net_tx_bytes)}`:"\u2193 \u2014 \xB7 \u2191 \u2014",W=c?`
        <div class="metric-meters">
          ${D("CPU",i,`${Ht(N.cpu_used_pct)}%`,R===null?"\u914D\u989D\u672A\u77E5\uFF0C\u6309 1 \u6838\u6298\u7B97":`\u914D\u989D ${Ht(R/100,2)} \u6838`)}
          ${D("\u5185\u5B58",l,l===null?"\u2014":`${Math.round(l)}%`,`${us(N.mem_current_bytes)} / ${us(N.mem_max_bytes)}`)}
          ${D("\u78C1\u76D8 /",p,p===null?"\u2014":`${Math.round(p)}%`,`${so(N.disk_used_mb)} / ${so(N.disk_total_mb)}`)}
        </div>
        <div class="metric-facts">
          <div class="metric-fact"><span>\u8D1F\u8F7D 1m</span><strong>${Ht(N.loadavg_1m,2)}</strong></div>
          <div class="metric-fact"><span>\u8FDB\u7A0B</span><strong>${Number.isFinite(N.proc_total)?N.proc_total:"\u2014"}</strong></div>
          <div class="metric-fact"><span>${O&&O.hour!==u?.hour?`${ds(O.hour)}\u6D41\u91CF`:"\u672C\u5C0F\u65F6\u6D41\u91CF"}</span><strong>${n(K)}</strong></div>
          <div class="metric-fact"><span>\u672C\u5C0F\u65F6\u91C7\u6837</span><strong>${u?.sample_count??0} \u6B21</strong></div>
        </div>
        ${se(c,m)}
        ${q([...m].slice(0,12).reverse())}
        ${G(c)}
        <div class="metric-card-foot">
          <span class="tiny muted">\u91C7\u96C6\u4E8E ${n(r(c.collected_at))} \xB7 ${n(c.transport_label||c.transport_kind||"-")}${Number.isFinite(c.duration_ms)?` \xB7 ${Math.round(c.duration_ms/100)/10}s`:""}</span>
          <button class="button quiet" type="button" data-metric-collect="${n(d.id)}"${e.metrics.isCollecting?" disabled":""}>\u91C7\u96C6\u8FD9\u53F0</button>
        </div>
        ${b?`<div class="metric-card-failure tiny">\u6700\u8FD1\u4E00\u6B21\u91C7\u96C6\u5931\u8D25\uFF1A${n(b.error||"\u672A\u77E5\u539F\u56E0")}</div>`:""}
      `:`
        <div class="metric-card-empty">
          <div class="empty">${b?`\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u53EF\u7528\u6570\u636E\uFF1A${n(b.error||"\u91C7\u96C6\u5931\u8D25")}\u3002`:"\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u91C7\u96C6\u8BB0\u5F55\u3002\u8C03\u5EA6\u5668\u6BCF\u8F6E\u4F1A\u81EA\u52A8\u91C7\u4E00\u6B21\uFF0C\u4E5F\u53EF\u4EE5\u624B\u52A8\u89E6\u53D1\u3002"}</div>
          ${b&&/缺少可用执行通道|unavailable|通道/i.test(`${b.error||""} ${b.status||""}`)?`<div class="metric-empty-actions">
                  <a class="button ghost" href="/settings.html">\u914D\u7F6E\u5E73\u53F0 SSH \u901A\u9053</a>
                  <a class="table-action-pill" href="/node.html?id=${encodeURIComponent(d.id)}">\u67E5\u770B\u8282\u70B9\u8BE6\u60C5</a>
                </div>`:`<button class="button ghost" type="button" data-metric-collect="${n(d.id)}">\u7ACB\u5373\u91C7\u96C6</button>`}
        </div>
      `;return`
      <article class="panel metric-card">
        <div class="panel-body">
          <div class="metric-card-head">
            <div class="node-meta">
              <a class="node-name" href="${n(S(d.id))}" title="${n(z)}">${n(B)}</a>
              <span class="node-id" title="${n(M)}">${n(M)}</span>
            </div>
            <span class="${g(d.status)}">${n(w(d.status))}</span>
          </div>
          ${W}
        </div>
      </article>
    `}function X(){let d=e.metrics.scheduler,c=o("metrics");if(!d)return`
        <div class="kv-row"><span>\u8C03\u5EA6\u72B6\u6001</span><strong>${c?.status==="error"?"\u8BFB\u53D6\u5931\u8D25":"\u672A\u77E5"}</strong></div>
        ${c?.status==="error"?`<div class="tiny muted">\u76D1\u63A7\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${n(c.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684\u7A7A\u767D\u4E0D\u4EE3\u8868\u8282\u70B9\u6CA1\u6709\u8DD1\u3002</div>`:""}
      `;let m=d.last_run_summary||null,b=m?m.skipped_reason==="no_nodes"?"\u53F0\u8D26\u4E3A\u7A7A\uFF0C\u672C\u8F6E\u8DF3\u8FC7":`\u6210\u529F ${m.success} / \u5931\u8D25 ${m.failed} / \u5171 ${m.total}`:"\u8FD8\u6CA1\u6709\u8DD1\u8FC7";return`
      <div class="detail-kv">
        <div class="kv-row"><span>\u81EA\u52A8\u91C7\u96C6</span><strong>${d.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}</strong></div>
        <div class="kv-row"><span>\u5468\u671F</span><strong>${Math.round((d.interval_ms||0)/6e4)} \u5206\u949F</strong></div>
        <div class="kv-row"><span>\u4E0B\u4E00\u8F6E</span><strong>${n(d.next_run_at?r(d.next_run_at):"\u2014")}</strong></div>
        <div class="kv-row"><span>\u4E0A\u4E00\u8F6E</span><strong>${n(d.last_run_at?r(d.last_run_at):"\u2014")}</strong></div>
        <div class="kv-row"><span>\u4E0A\u4E00\u8F6E\u7ED3\u679C</span><strong>${n(b)}</strong></div>
        ${d.last_error?`<div class="kv-row"><span>\u8C03\u5EA6\u9519\u8BEF</span><strong>${n(d.last_error)}</strong></div>`:""}
      </div>
    `}function Z(){let d=e.metrics.failures;return d.length===0?'<div class="empty">\u6700\u8FD1\u6CA1\u6709\u91C7\u96C6\u5931\u8D25\u3002</div>':`<div class="event-list">${d.reduce((m,b)=>{let v=`${b.node_id}||${b.error||b.status||"unknown"}`,N=m.get(v);return N?(N.count+=1,new Date(b.collected_at||0)>new Date(N.item.collected_at||0)&&(N.item=b)):m.set(v,{item:b,count:1}),m},new Map).values().map(({item:m,count:b})=>{let v=e.nodes.find(N=>N.id===m.node_id);return`
          <div class="event">
            <strong>${n(v?_(v):m.node_id)}${b>1?` <span class="provider-pill">\xD7${b}</span>`:""}</strong>
            <p>${n(m.error||"\u672A\u77E5\u539F\u56E0")}</p>
            <p class="tiny muted">${n(r(m.collected_at))} \xB7 ${n(m.status||"-")}${Number.isFinite(m.duration_ms)?` \xB7 ${Math.round(m.duration_ms/100)/10}s`:""}</p>
            ${m.raw_excerpt?`<pre class="metric-raw">${n(m.raw_excerpt)}</pre>`:""}
          </div>
        `}).join("")}</div>`}function re(){let d=e.nodes,c=e.metrics,m=o("metrics"),b=new Set(c.samples.map(M=>M.node_id)),v=new Set(c.failures.map(M=>M.node_id)),N=M=>{let R=C(M.id)?.summary;if(!R)return!1;let i=ct(R.mem_current_bytes,R.mem_max_bytes),l=ct(R.disk_used_mb,R.disk_total_mb),p=ct(R.cpu_used_pct,R.cpu_quota_pct??100);return[i,l,p].some(u=>u!==null&&u>=90)},B=d.filter(M=>v.has(M.id)||N(M)||b.has(M.id)&&(C(M.id)?.summary?.foreign_listener_count??0)>0).length,z=d.length?d.map(M=>te(M)).join(""):`
        <div class="empty">${m?.status==="error"?`\u76D1\u63A7\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${n(m.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684\u7A7A\u4E0D\u4EE3\u8868\u8282\u70B9\u5DF2\u505C\u3002`:"\u53F0\u8D26\u91CC\u8FD8\u6CA1\u6709\u8282\u70B9\u3002\u5148\u628A\u673A\u5668\u7EB3\u7BA1\u4E0A\u6765\uFF0C\u76D1\u63A7\u4F1A\u81EA\u52A8\u5F00\u59CB\u91C7\u6837\u3002"}</div>
      `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6709\u91C7\u6837\u8282\u70B9</div><div class="stat-value">${d.filter(M=>b.has(M.id)).length} / ${d.length}</div><div class="stat-foot">\u5DF2\u62FF\u5230\u81F3\u5C11\u4E00\u6B21\u6210\u529F\u91C7\u6837\u7684\u8282\u70B9\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5C0F\u65F6\u6876</div><div class="stat-value">${c.buckets.length}</div><div class="stat-foot">\u6309\u8282\u70B9\u3001\u6309\u5C0F\u65F6\u805A\u5408\uFF0C\u4FDD\u7559 30 \u5929\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u91C7\u96C6\u5931\u8D25</div><div class="stat-value">${c.failures.length}</div><div class="stat-foot">\u5931\u8D25\u4F1A\u7559\u75D5\uFF0C\u907F\u514D"\u6CA1\u6570\u636E"\u548C"\u8282\u70B9\u79BB\u7EBF"\u6DF7\u6210\u4E00\u56DE\u4E8B\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9700\u5173\u6CE8</div><div class="stat-value">${B}</div><div class="stat-foot">\u914D\u989D\u7528\u5230 90% \u4EE5\u4E0A\u3001\u6709\u5931\u8D25\u8BB0\u5F55\uFF0C\u6216\u7AEF\u53E3\u88AB\u975E\u5E73\u53F0\u8FDB\u7A0B\u76D1\u542C\u3002</div></div></article>
      </section>
      <section class="workspace fade-up metrics-workspace">
        <article class="panel metrics-list-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u8282\u70B9\u8D44\u6E90\u5360\u7528</h3>
                <p>\u6570\u503C\u53D6\u81EA\u8282\u70B9\u81EA\u8EAB\u7684 cgroup \u914D\u989D\uFF0C\u4E0D\u662F\u5BBF\u4E3B\u673A\u603B\u91CF\uFF1BLXC \u91CC\u770B\u5230\u7684 /proc/meminfo \u662F\u5047\u7684\u3002</p>
              </div>
              <label class="metric-auto"><input id="metrics-auto-refresh" type="checkbox"${c.autoRefresh?" checked":""} /> \u81EA\u52A8\u5237\u65B0</label>
            </div>
            ${c.lastCollectMessage?`<div class="metric-collect-note">${n(c.lastCollectMessage)}</div>`:""}
            <div class="metric-card-grid">${z}</div>
          </div>
        </article>
        <aside class="aside-stack">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u91C7\u96C6\u8C03\u5EA6</h3><p>\u63A7\u5236\u9762\u5B9A\u65F6 SSH \u4E0A\u53BB\u8DD1\u4E00\u6BB5\u53EA\u8BFB\u811A\u672C\uFF0C\u4E0D\u5728\u8282\u70B9\u88C5\u5E38\u9A7B agent\u3002</p></div></div>
              ${X()}
            </div>
          </article>
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u91C7\u96C6\u5931\u8D25</h3><p>\u8D85\u65F6\u3001\u65E0\u8F93\u51FA\u3001\u6267\u884C\u901A\u9053\u7F3A\u5931\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\u3002</p></div></div>
              ${Z()}
            </div>
          </article>
        </aside>
      </section>
    `}async function H(d,c){if(!e.metrics.isCollecting){e.metrics.isCollecting=!0,e.metrics.lastCollectMessage=d.length?`\u6B63\u5728\u91C7\u96C6 ${d.length} \u53F0\u8282\u70B9\u2026`:"\u6B63\u5728\u91C7\u96C6\u5168\u90E8\u8282\u70B9\u2026",c&&(c.disabled=!0),I();try{let m=await s(d);e.metrics.lastCollectMessage=`\u91C7\u96C6\u5B8C\u6210\uFF1A\u6210\u529F ${m.success} / \u5931\u8D25 ${m.failed}\u3002`,e.metrics.lastCollectedAt=m.collected_at||new Date().toISOString()}catch(m){e.metrics.lastCollectMessage=`\u91C7\u96C6\u5931\u8D25\uFF1A${m instanceof Error?m.message:"\u672A\u77E5\u539F\u56E0"}`}finally{e.metrics.isCollecting=!1,c&&(c.disabled=!1)}await T(),I()}}function $(){P==="metrics"&&(a.getElementById("metrics-collect-all")?.addEventListener("click",d=>{H([],d.currentTarget)}),a.getElementById("metrics-reload")?.addEventListener("click",async d=>{let c=d.currentTarget;c.disabled=!0,await T(),c.disabled=!1,I()}),a.querySelectorAll("[data-metric-collect]").forEach(d=>{d.addEventListener("click",c=>{H([c.currentTarget.dataset.metricCollect],c.currentTarget)})}),a.getElementById("metrics-auto-refresh")?.addEventListener("change",d=>{e.metrics.autoRefresh=!!d.currentTarget.checked,A()}),A())}function A(){let d=!!e.metrics.autoRefresh;d&&!e.metrics._refreshTimer?e.metrics._refreshTimer=E.setInterval(()=>{!e.metrics.isCollecting&&!e.metrics.isRefreshing&&T().then(()=>{I()})},6e4):!d&&e.metrics._refreshTimer&&(E.clearInterval(e.metrics._refreshTimer),e.metrics._refreshTimer=null)}return{renderMetricsPage:re,setupMetricsPage:$}}function ro(t){let{appState:e,daysUntil:s,documentRef:a,getAccessMode:n,nodeTable:r,page:o,pageMeta:_,renderCurrentContent:S}=t;function P(g){return g.filter(w=>{let E=e.filters.query.trim().toLowerCase(),C=w.labels?.provider||"",f=we(w.labels?.region,{scope:"region"})||"",h=w.facts?.hostname||"",D=[w.facts?.public_ipv4||"",w.facts?.public_ipv6||"",w.facts?.private_ipv4||""].filter(Boolean).join(" "),q=w.source||"bootstrap",G=w.commercial?.auto_renew===!0?"auto":"manual",Y=s(w.commercial?.expires_at),se=n(w),te=String(w.status||"new").toLowerCase();return e.filters.status&&e.filters.status!=="all"&&te!==e.filters.status||E&&![h,D,C,f,Le(f,{scope:"region",style:"full"})].join(" ").toLowerCase().includes(E)||e.filters.provider&&C!==e.filters.provider||e.filters.region&&f!==e.filters.region||e.filters.source!=="all"&&q!==e.filters.source||e.filters.accessMode!=="all"&&se!==e.filters.accessMode||e.filters.renewal!=="all"&&G!==e.filters.renewal?!1:e.filters.expiry==="7"?Y!=null&&Y<=7&&Y>=0:e.filters.expiry==="30"?Y!=null&&Y<=30&&Y>=0:e.filters.expiry==="expired"?Y!=null&&Y<0:!0})}function T(g){let w=[...new Set(g.map(G=>G.labels?.provider).filter(Boolean))],E=[...new Set(g.map(G=>we(G.labels?.region,{scope:"region"})).filter(Boolean))],C=P(g),f=C.filter(G=>{let Y=s(G.commercial?.expires_at);return Y!=null&&Y>=0&&Y<=7}).length,h=C.filter(G=>n(G)==="relay").length,D=C.filter(G=>n(G)!=="relay").length,q=C.filter(G=>{let Y=s(G.commercial?.expires_at);return Y!=null&&Y<0}).length;return`
      <section class="panel nodes-filter-panel fade-up">
        <div class="panel-body">
          <div class="panel-title">
            <h3>\u8282\u70B9\u7B5B\u9009</h3>
            <div class="provider-pill">\u5171 ${C.length} \u53F0</div>
          </div>
          <div class="form-grid nodes-filter-grid">
            <div class="field">
              <label for="filter-query">\u641C\u7D22\u8282\u70B9</label>
              <input id="filter-query" value="${e.filters.query}" placeholder="\u8282\u70B9\u540D / IP / \u5382\u5546" />
            </div>
            <div class="field">
              <label for="filter-status">\u72B6\u6001</label>
              <select id="filter-status">
                <option value="all"${e.filters.status==="all"?" selected":""}>\u5168\u90E8\u72B6\u6001</option>
                <option value="active"${e.filters.status==="active"?" selected":""}>\u53EF\u7528</option>
                <option value="new"${e.filters.status==="new"?" selected":""}>\u521D\u59CB\u5316</option>
                <option value="degraded"${e.filters.status==="degraded"?" selected":""}>\u964D\u7EA7</option>
                <option value="failed"${e.filters.status==="failed"?" selected":""}>\u5931\u8D25</option>
              </select>
            </div>
            <div class="field">
              <label for="filter-expiry">\u5230\u671F</label>
              <select id="filter-expiry">
                <option value="all"${e.filters.expiry==="all"?" selected":""}>\u5168\u90E8</option>
                <option value="7"${e.filters.expiry==="7"?" selected":""}>7 \u5929\u5185\u5230\u671F</option>
                <option value="30"${e.filters.expiry==="30"?" selected":""}>30 \u5929\u5185\u5230\u671F</option>
                <option value="expired"${e.filters.expiry==="expired"?" selected":""}>\u5DF2\u8FC7\u671F</option>
              </select>
            </div>
            <details class="nodes-filter-more" id="filter-more"${e.filters._moreOpen?" open":""}>
              <summary>\u66F4\u591A\u7B5B\u9009<span id="filter-more-count"></span></summary>
              <div class="nodes-filter-more-grid">
                <div class="field">
                  <label for="filter-source">\u7EB3\u7BA1\u6765\u6E90</label>
                  <select id="filter-source">
                    <option value="all"${e.filters.source==="all"?" selected":""}>\u5168\u90E8</option>
                    <option value="bootstrap"${e.filters.source==="bootstrap"?" selected":""}>\u81EA\u52A8\u6CE8\u518C</option>
                    <option value="manual"${e.filters.source==="manual"?" selected":""}>\u624B\u5DE5\u5F55\u5165</option>
                  </select>
                </div>
                <div class="field">
                  <label for="filter-provider">\u4E91\u5382\u5546</label>
                  <select id="filter-provider">
                    <option value="">\u5168\u90E8</option>
                    ${w.map(G=>`<option value="${G}"${e.filters.provider===G?" selected":""}>${G}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="filter-region">\u56FD\u5BB6</label>
                  <select id="filter-region">
                    <option value="">\u5168\u90E8</option>
                    ${E.map(G=>`
                          <option value="${G}"${e.filters.region===G?" selected":""}>
                            ${Le(G,{scope:"region",style:"compact"})}
                          </option>
                        `).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="filter-renewal">\u7EED\u8D39\u65B9\u5F0F</label>
                  <select id="filter-renewal">
                    <option value="all"${e.filters.renewal==="all"?" selected":""}>\u5168\u90E8</option>
                    <option value="auto"${e.filters.renewal==="auto"?" selected":""}>\u81EA\u52A8\u7EED\u8D39</option>
                    <option value="manual"${e.filters.renewal==="manual"?" selected":""}>\u624B\u52A8\u7EED\u8D39</option>
                  </select>
                </div>
                <div class="field">
                  <label for="filter-access-mode">\u63A5\u5165\u65B9\u5F0F</label>
                  <select id="filter-access-mode">
                    <option value="all"${e.filters.accessMode==="all"?" selected":""}>\u5168\u90E8</option>
                    <option value="direct"${e.filters.accessMode==="direct"?" selected":""}>\u76F4\u8FDE</option>
                    <option value="relay"${e.filters.accessMode==="relay"?" selected":""}>\u7ECF\u4E2D\u8F6C</option>
                  </select>
                </div>
              </div>
            </details>
          </div>
          <div class="chips nodes-filter-summary">
            <div class="pill"><span>7 \u5929\u5185\u5230\u671F</span><strong>${f} \u53F0</strong></div>
            <div class="pill"><span>\u5DF2\u8FC7\u671F</span><strong>${q} \u53F0</strong></div>
            <div class="pill"><span>\u76F4\u8FDE</span><strong>${D} \u53F0</strong></div>
            <div class="pill"><span>\u4E2D\u8F6C</span><strong>${h} \u53F0</strong></div>
            <button class="button ghost" type="button" id="reset-filters">\u6E05\u7A7A\u7B5B\u9009</button>
          </div>
        </div>
      </section>
      <section class="panel nodes-table-panel fade-up">
        <div class="panel-body">
          ${C.length>0?r(C,{variant:"ledger",allowDelete:!0}):`<div class="empty">${g.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u8282\u70B9\uFF0C\u8BD5\u8BD5\u6E05\u7A7A\u7B5B\u9009\u6761\u4EF6\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\uFF0C\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002"}</div>`}
        </div>
      </section>
    `}function I(){if(o!=="nodes")return;let g=[["filter-query","query"],["filter-status","status"],["filter-provider","provider"],["filter-region","region"],["filter-renewal","renewal"],["filter-expiry","expiry"],["filter-source","source"],["filter-access-mode","accessMode"]];(()=>{let E=a.getElementById("filter-more-count");if(!E)return;let C=e.filters,f=(C.source&&C.source!=="all"?1:0)+(C.provider?1:0)+(C.region?1:0)+(C.renewal&&C.renewal!=="all"?1:0)+(C.accessMode&&C.accessMode!=="all"?1:0);E.textContent=f>0?` \xB7 ${f}`:""})(),a.getElementById("filter-more")?.addEventListener("toggle",E=>{e.filters._moreOpen=E.currentTarget.open});for(let[E,C]of g){let f=a.getElementById(E);if(!f)continue;let h=E==="filter-query"?"input":"change";f.addEventListener(h,D=>{if(e.filters[C]=D.currentTarget.value,E==="filter-query"){let q=D.currentTarget.selectionStart??e.filters.query.length;e.filters.queryCursor=q,clearTimeout(e.filters._queryTimer),e.filters._queryTimer=setTimeout(()=>{S();let G=a.getElementById("filter-query");if(G){G.focus();let Y=Math.min(e.filters.queryCursor??G.value.length,G.value.length);G.setSelectionRange(Y,Y)}},260);return}S()})}a.getElementById("reset-filters")?.addEventListener("click",()=>{clearTimeout(e.filters._queryTimer),e.filters={query:"",status:"all",provider:"",region:"",renewal:"all",expiry:"all",source:"all",accessMode:"all",queryCursor:0,_moreOpen:!1},S()})}return{applyNodeFilters:P,renderNodesPage:T,setupNodesFilters:I}}function io(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function Sa(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}var Ws="\u672A\u6807\u8BB0";function Js(t=[]){return[...new Set((Array.isArray(t)?t:[t]).map(e=>we(e,{scope:"region"})||String(e||"").trim()).filter(Boolean))]}function oo(t=[]){return Js(t).map(e=>Le(e,{scope:"region",style:"name"})).join(" / ")}function lo(t){let{appState:e,createProvider:s,deleteProvider:a,documentRef:n,escapeHtml:r,formatRelativeTime:o,page:_,refreshRuntimeData:S,renderCurrentContent:P,statusClassName:T,statusText:I,updateProvider:g}=t,w=Object.freeze([]),E={filter:"",selectedId:null,message:null};function C(d){return String(d?.labels?.provider||"").trim()||Ws}function f(d){return we(d?.labels?.region,{scope:"region"})||we(d?.networking?.entry_region,{scope:"entry"})||null}function h(d=e.nodes){let c=new Map;for(let m of Array.isArray(d)?d:w){let b=C(m),v=f(m),N=String(m?.networking?.access_mode||"direct").toLowerCase(),B=String(m?.source||"manual").toLowerCase(),z=String(m?.status||"new").toLowerCase();c.has(b)||c.set(b,{name:b,providerIds:new Set,total:0,active:0,degraded:0,failed:0,pending:0,direct:0,relay:0,bootstrap:0,manual:0,regions:new Set});let M=c.get(b);M.total+=1,m?.provider_id&&M.providerIds.add(m.provider_id),v&&M.regions.add(v),N==="relay"?M.relay+=1:M.direct+=1,B==="bootstrap"?M.bootstrap+=1:M.manual+=1,["active","success","stable"].includes(z)?M.active+=1:z==="degraded"?M.degraded+=1:z==="failed"?M.failed+=1:M.pending+=1}return[...c.values()].map(m=>{let b="new";m.failed>0?b=m.active>0||m.degraded>0||m.pending>0?"degraded":"failed":m.degraded>0?b="degraded":m.active>0&&(b="active");let v="\u624B\u5DE5\u5F55\u5165";return m.bootstrap>0&&m.manual>0?v="\u81EA\u52A8 + \u624B\u5DE5":m.bootstrap>0&&(v="\u81EA\u52A8\u6CE8\u518C"),{...m,provider_id:m.providerIds.size===1?[...m.providerIds][0]:null,health:b,sourceLabel:v,regionList:[...m.regions].sort((N,B)=>N.localeCompare(B,"zh-Hans-CN")).map(N=>Le(N,{scope:N==="\u4E2D\u56FD\u5927\u9646"?"entry":"region",style:"name"}))}}).sort((m,b)=>b.total-m.total||m.name.localeCompare(b.name,"zh-Hans-CN"))}function D(){return e.providers.find(d=>d.id===E.selectedId)||null}function q(d){return d?{name:String(d.name||""),account_name:String(d.account_name||""),website:String(d.website||""),api_endpoint:String(d.api_endpoint||""),regions:Sa(Js(d.regions)),status:String(d.status||"active"),auto_provision_enabled:!!d.auto_provision_enabled,default_currency:String(d.default_currency||""),monthly_budget:d.monthly_budget===void 0||d.monthly_budget===null?"":String(d.monthly_budget),budget_alert_threshold:d.budget_alert_threshold===void 0||d.budget_alert_threshold===null?"":String(d.budget_alert_threshold),default_overage_price_per_gb:d.default_overage_price_per_gb===void 0||d.default_overage_price_per_gb===null?"":String(d.default_overage_price_per_gb),billing_contact:String(d.billing_contact||""),cost_note:String(d.cost_note||""),note:String(d.note||"")}:{name:"",account_name:"",website:"",api_endpoint:"",regions:"",status:"active",auto_provision_enabled:!1,default_currency:"CNY",monthly_budget:"",budget_alert_threshold:"",default_overage_price_per_gb:"",billing_contact:"",cost_note:"",note:""}}function G(){return new Map(h(e.nodes).map(d=>[d.name.trim().toLowerCase(),d]))}function Y(){let d=E.filter.trim().toLowerCase();return d?e.providers.filter(c=>[c.id,c.name,c.account_name,c.website,c.api_endpoint,Sa(c.regions),c.note].join(" ").toLowerCase().includes(d)):e.providers}function se(d){let c=new Set(e.providers.map(m=>String(m.name||"").trim().toLowerCase()).filter(Boolean));return d.filter(m=>m.name!==Ws&&!c.has(m.name.trim().toLowerCase()))}function te(d){return d.find(c=>c.name===Ws)?.total??0}function X(){n.getElementById("provider-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function Z(d){return(Array.isArray(e.nodes)?e.nodes:w).filter(c=>c?.provider_id===d).length}async function re(d){let c=e.providers.find(v=>v.id===d);if(!c)return;let m=Z(c.id);if(await Ce({title:"\u5220\u9664\u4E91\u5382\u5546",message:m>0?`\u786E\u8BA4\u5220\u9664\u4E91\u5382\u5546\u201C${c.name}\u201D\u5417\uFF1F\u8BE5\u5382\u5546\u4E0B\u8FD8\u6709 ${m} \u53F0\u8282\u70B9\uFF0C\u672A\u89E3\u7ED1\u524D\u65E0\u6CD5\u5220\u9664\u3002`:`\u786E\u8BA4\u5220\u9664\u4E91\u5382\u5546\u201C${c.name}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0}))try{await a(c.id),E.selectedId===c.id&&(E.selectedId=null),E.message={type:"success",text:`\u5DF2\u5220\u9664\u4E91\u5382\u5546\uFF1A${c.name}`},await S(),P()}catch(v){let N=v?.payload;if(N?.error==="provider_in_use"){let z=(Array.isArray(N.details?.node_ids)?N.details.node_ids:[]).slice(0,3).join("\u3001");E.message={type:"error",text:`\u5220\u9664\u5931\u8D25\uFF1A\u4E91\u5382\u5546\u201C${c.name}\u201D\u4E0B\u8FD8\u6709\u8282\u70B9\u5728\u7528\uFF0C\u8BF7\u5148\u5728\u8282\u70B9\u4FA7\u89E3\u7ED1\u6216\u5220\u9664\u8FD9\u4E9B\u8282\u70B9\u3002`+(z?`\u793A\u4F8B\u8282\u70B9\uFF1A${z}${N.details?.truncated?" \u7B49":""}\u3002`:"")}}else E.message={type:"error",text:v instanceof Error&&v.message?v.message:"\u5220\u9664\u4E91\u5382\u5546\u5931\u8D25"};P()}}function H(d,c=null){if(!d)return'<span class="tiny">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7ED1\u5B9A\u5230\u8FD9\u4E2A\u5382\u5546\u3002</span>';let m=c?`\u603B\u6708\u6210\u672C ${Re(c,"\u5F85\u8865")} \xB7 \u95F2\u7F6E ${Re(c.idle_totals_by_currency,"0")}`:"\u6210\u672C\u53F0\u8D26\u5F85\u8865";return`
      <div class="ops-inline-meta">
        <strong>${d.total} \u53F0\u8282\u70B9</strong>
        <span class="tiny">\u76F4\u8FDE ${d.direct} / \u4E2D\u8F6C ${d.relay} \xB7 \u53EF\u7528 ${d.active} / \u5F02\u5E38 ${d.failed+d.degraded}</span>
        <span class="tiny">${r(m)}</span>
      </div>
    `}function $(){let d=D(),c=q(d),m=Y(),b=G(),v=h(e.nodes),N=se(v),B=te(v),z=N.length>0?`\u53E6\u6709 ${N.length} \u4E2A\u5382\u5546\u6807\u7B7E\u672A\u5EFA\u6863\u3002`:B>0?`${B} \u53F0\u8282\u70B9\u672A\u6253\u5382\u5546\u6807\u7B7E\u3002`:"\u8282\u70B9\u6807\u7B7E\u4E0E\u5382\u5546\u53F0\u8D26\u5DF2\u57FA\u672C\u5BF9\u9F50\u3002",M=e.providers.filter(L=>L.auto_provision_enabled).length,R=e.providers.filter(L=>String(L.status||"").toLowerCase()==="active").length,i=e.costs.summary||{},l=e.costs.providers.filter(L=>L.budget_alert).length,p=d&&b.get(String(d.name||"").trim().toLowerCase())||null,u=d?Ks(e.costs.providers,d.id):null,O=dr("region").slice(0,12),K=m.length?m.map(L=>{let y=b.get(String(L.name||"").trim().toLowerCase())||null,j=Ks(e.costs.providers,L.id),k=j&&Number.isFinite(j.budget_usage_percent)?`${j.budget_usage_percent}%`:"\u672A\u8BBE\u9884\u7B97";return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(L.name||L.id)}</span>
                    <span class="node-id mono">${r(L.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(L.account_name||"\u672A\u8BBE\u7F6E\u8D26\u53F7")}</strong>
                    <span class="tiny">${r(oo(L.regions)||"\u533A\u57DF\u5F85\u8865\u5145")}</span>
                  </div>
                </td>
                <td>${H(y,j)}</td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${L.auto_provision_enabled?"\u5DF2\u9884\u7559\u81EA\u52A8\u5EFA\u673A":"\u5148\u624B\u5DE5\u7EB3\u7BA1"}</strong>
                    <span class="tiny">${r(L.api_endpoint||L.website||"\u5C1A\u672A\u586B\u5199 API / \u63A7\u5236\u53F0\u5730\u5740")}</span>
                    <span class="tiny">\u9884\u7B97 ${r(k)}${j?.budget_alert?" \xB7 \u5DF2\u89E6\u7EBF":""}</span>
                  </div>
                </td>
                <td><span class="${T(L.status)}">${I(L.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${L.updated_at?o(L.updated_at):"\u521A\u521B\u5EFA"}</strong>
                    <span class="tiny">${L.created_at?r(L.created_at.slice(0,10)):"\u672A\u8BB0\u5F55\u65F6\u95F4"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-provider-edit="${r(L.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-provider-delete="${r(L.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">\u8FD8\u6CA1\u6709\u4E91\u5382\u5546\u53F0\u8D26\u3002\u5148\u5728\u53F3\u4FA7\u5F55\u5165\u4E00\u4E2A\u5382\u5546\u8D26\u53F7\uFF0C\u540E\u9762\u518D\u9010\u6B65\u63A5\u81EA\u52A8\u5EFA\u673A\u3002</div>
          </td>
        </tr>
      `,W=v.map(L=>{let y=e.providers.find(j=>String(j.name||"").trim().toLowerCase()===L.name.trim().toLowerCase());return`
          <article class="mini-card provider-summary-card">
            <div class="provider-summary-head">
              <div>
                <h3>${r(L.name)}</h3>
                <p>${r(L.regionList.join(" / ")||"\u533A\u57DF\u5F85\u8865\u5145")}</p>
              </div>
              <span class="${T(L.health)}">${I(L.health)}</span>
            </div>
            <div class="detail-kv provider-summary-kv">
              <div class="kv-row"><span>\u7EB3\u7BA1\u8282\u70B9</span><strong>${L.total}</strong></div>
              <div class="kv-row"><span>\u94FE\u8DEF\u7ED3\u6784</span><strong>\u76F4\u8FDE ${L.direct} / \u4E2D\u8F6C ${L.relay}</strong></div>
              <div class="kv-row"><span>\u63A5\u5165\u6765\u6E90</span><strong>${r(L.sourceLabel)}</strong></div>
              <div class="kv-row"><span>\u53F0\u8D26\u72B6\u6001</span><strong>${r(y?"\u5DF2\u5EFA\u6863":L.name===Ws?"\u672A\u6253\u5382\u5546\u6807\u7B7E":"\u4EC5\u8282\u70B9\u6807\u7B7E")}</strong></div>
              ${y?`<div class="kv-row"><span>\u603B\u6708\u6210\u672C</span><strong>${r(Re(Ks(e.costs.providers,y.id),"\u5F85\u8865"))}</strong></div>`:""}
            </div>
          </article>
        `}).join(""),U=N.length?`
        <div class="provider-ledger-callout">
          <div>
            <strong>\u8FD8\u6709 ${N.length} \u4E2A\u8282\u70B9\u5382\u5546\u6807\u7B7E\u672A\u5EFA\u6863</strong>
            <p>\u5148\u628A\u8FD9\u4E9B\u5382\u5546\u8865\u6210\u6B63\u5F0F\u53F0\u8D26\uFF0C\u8282\u70B9\u8D44\u4EA7\u3001\u6210\u672C\u548C\u540E\u7EED\u81EA\u52A8\u5316\u5165\u53E3\u624D\u4F1A\u7A33\u5B9A\u5BF9\u9F50\u3002</p>
          </div>
          <div class="provider-inline-tag-row">
            ${N.slice(0,8).map(L=>`<span class="provider-inline-tag">${r(L.name)}</span>`).join("")}
            ${N.length>8?`<span class="provider-inline-tag is-more">\u53E6\u6709 ${N.length-8} \u4E2A\u672A\u5C55\u793A</span>`:""}
          </div>
          ${B>0?`<p>${B} \u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u5382\u5546\u6807\u7B7E\uFF0C\u672A\u8BA1\u5165\u4E0A\u9762\u7684\u6570\u91CF\u3002</p>`:""}
        </div>
      `:"",x=d?[["\u8282\u70B9\u6982\u51B5",p?`${p.total} \u53F0`:"\u5C1A\u672A\u7ED1\u5B9A\u8282\u70B9"],["\u8986\u76D6\u56FD\u5BB6",p?.regionList?.join(" / ")||oo(d?.regions)||"\u5F85\u8865\u5145"],["\u6708\u6210\u672C",Re(u,"\u5F85\u8865")],["\u9884\u7B97\u4F7F\u7528",u&&Number.isFinite(u.budget_usage_percent)?`${u.budget_usage_percent}%`:"\u672A\u8BBE\u7F6E\u9884\u7B97"]]:[["\u5F55\u5165\u76EE\u6807","\u5148\u5EFA\u5382\u5546\u4E3B\u6863"],["\u5EFA\u8BAE\u53E3\u5F84","\u56FD\u5BB6\u4F18\u5148\uFF0C\u4E0D\u5148\u5F55\u57CE\u5E02"],["\u81EA\u52A8\u5316","\u6CA1\u6709 API \u4E5F\u80FD\u5148\u5EFA\u6863"],["\u6210\u672C\u53F0\u8D26","\u540E\u7EED\u8282\u70B9\u4F1A\u7A33\u5B9A\u5BF9\u9F50\u5230 provider_id"]];return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u5EFA\u6863\u5382\u5546</div><div class="stat-value">${e.providers.length}</div><div class="stat-foot">\u73B0\u5728\u53EF\u4EE5\u624B\u5DE5\u5F55\u5165\u3001\u7F16\u8F91\u548C\u7EF4\u62A4\u5382\u5546\u8D26\u53F7\u4FE1\u606F\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6708\u6210\u672C\u603B\u989D</div><div class="stat-value">${r(Re(i,"\u5F85\u8865"))}</div><div class="stat-foot">\u6309\u8282\u70B9\u5B9E\u65F6\u6298\u7B97\uFF0C\u4E0D\u505A\u6C47\u7387\u6362\u7B97\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u95F2\u7F6E\u6210\u672C</div><div class="stat-value">${r(Re(i.idle_totals_by_currency,"0"))}</div><div class="stat-foot">\u5F53\u524D\u4E0D\u5728\u4EFB\u4F55\u6D3B\u8DC3\u53D1\u5E03\u91CC\u7684\u8282\u70B9\u6210\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9884\u7B97\u9884\u8B66</div><div class="stat-value">${l}</div><div class="stat-foot">${M} \u4E2A\u5382\u5546\u5DF2\u9884\u7559\u81EA\u52A8\u5316\uFF1B${z}</div></div></article>
      </section>

      <section class="ops-page-grid fade-up">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u5382\u5546\u53F0\u8D26</h3>
                <p>\u8FD9\u91CC\u662F\u6B63\u5F0F\u7684\u4E91\u5382\u5546\u4E3B\u6570\u636E\uFF0C\u4E0D\u53EA\u662F\u6807\u7B7E\u6C47\u603B\u3002\u5148\u628A\u8D26\u53F7\u548C\u8986\u76D6\u56FD\u5BB6\u5EFA\u597D\uFF0C\u540E\u9762\u518D\u9010\u4E2A\u63A5 API \u4E0E\u81EA\u52A8\u5EFA\u673A\u3002</p>
              </div>
              <div class="provider-pill">\u5171 ${m.length} \u6761</div>
            </div>
            <div class="ops-toolbar">
              <label class="field ops-inline-field">
                <span>\u641C\u7D22\u5382\u5546</span>
                <input id="provider-filter-input" type="search" value="${r(E.filter)}" placeholder="\u6309\u540D\u79F0\u3001\u8D26\u53F7\u3001\u56FD\u5BB6\u6216\u5907\u6CE8\u7B5B\u9009" />
              </label>
            </div>
            ${U}
            <div class="table-shell">
              <table>
                <thead>
                  <tr>
                    <th>\u5382\u5546</th>
                    <th>\u8D26\u53F7 / \u533A\u57DF</th>
                    <th>\u8282\u70B9\u6982\u51B5</th>
                    <th>\u81EA\u52A8\u5316\u5165\u53E3</th>
                    <th>\u72B6\u6001</th>
                    <th>\u66F4\u65B0\u65F6\u95F4</th>
                    <th>\u64CD\u4F5C</th>
                  </tr>
                </thead>
                <tbody>${K}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="panel" id="provider-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${d?"\u7F16\u8F91\u5382\u5546":"\u63A5\u5165\u65B0\u5382\u5546"}</h3>
                <p>${d?"\u66F4\u65B0\u8FD9\u4E2A\u5382\u5546\u7684\u8EAB\u4EFD\u3001\u8986\u76D6\u56FD\u5BB6\u3001\u81EA\u52A8\u5316\u80FD\u529B\u548C\u9884\u7B97\u9ED8\u8BA4\u503C\u3002":"\u5148\u5F55\u5165\u5382\u5546\u8EAB\u4EFD\u548C\u8986\u76D6\u56FD\u5BB6\uFF0C\u540E\u7EED\u8282\u70B9\u8D44\u4EA7\u3001\u6210\u672C\u53F0\u8D26\u548C\u81EA\u52A8\u5316\u5165\u53E3\u5C31\u80FD\u9010\u6B65\u5BF9\u9F50\u3002"}</p>
              </div>
              ${d?'<span class="provider-pill">\u7F16\u8F91\u4E2D</span>':'<span class="provider-pill">\u65B0\u5EFA</span>'}
            </div>
            ${E.message?`<div class="message ${r(E.message.type)}">${r(E.message.text)}</div>`:""}
            <form id="provider-form" class="stack provider-form-shell">
              <div class="provider-form-overview">
                ${x.map(([L,y])=>`
                      <div class="provider-form-overview-card">
                        <span>${r(L)}</span>
                        <strong>${r(String(y||"-"))}</strong>
                      </div>
                    `).join("")}
              </div>
              <section class="provider-form-section">
                <div class="provider-form-section-head">
                  <div>
                    <h4>\u5382\u5546\u8EAB\u4EFD</h4>
                    <p>\u5148\u5EFA\u7ACB\u5382\u5546\u4E3B\u6863\uFF0C\u540E\u7EED\u8282\u70B9\u3001\u6210\u672C\u4E0E\u81EA\u52A8\u5316\u90FD\u56F4\u7ED5\u8FD9\u7EC4\u4E3B\u6570\u636E\u5BF9\u9F50\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <label class="field">
                    <span>\u5382\u5546\u540D\u79F0</span>
                    <input name="name" value="${r(c.name)}" placeholder="\u4F8B\u5982 DMIT / Vultr / Oracle" required />
                  </label>
                  <label class="field">
                    <span>\u8D26\u53F7\u6807\u8BC6</span>
                    <input name="account_name" value="${r(c.account_name)}" placeholder="\u4F8B\u5982 \u4E3B\u8D26\u53F7 / \u9A8C\u6536\u8D26\u53F7 / \u56FD\u9645\u8D44\u6E90\u6C60" />
                  </label>
                  <label class="field">
                    <span>\u63A7\u5236\u53F0\u5730\u5740</span>
                    <input name="website" value="${r(c.website)}" placeholder="https://..." />
                  </label>
                  <label class="field">
                    <span>API \u5165\u53E3</span>
                    <input name="api_endpoint" value="${r(c.api_endpoint)}" placeholder="https://api.example.com" />
                  </label>
                  <label class="field">
                    <span>\u8986\u76D6\u56FD\u5BB6 / \u5E02\u573A</span>
                    <input name="regions" value="${r(c.regions)}" placeholder="\u4F8B\u5982 \u9999\u6E2F, \u8D8A\u5357, \u9A6C\u6765\u897F\u4E9A" />
                    <span class="field-note">\u4F18\u5148\u586B\u5199\u56FD\u5BB6\u6216\u5E02\u573A\u540D\u79F0\uFF1B\u652F\u6301\u4E2D\u6587\u3001\u82F1\u6587\u6216\u4EE3\u7801\uFF0C\u4FDD\u5B58\u65F6\u4F1A\u7EDF\u4E00\u6210\u89C4\u8303\u56FD\u5BB6\u540D\u3002</span>
                  </label>
                  <label class="field">
                    <span>\u72B6\u6001</span>
                    <select name="status">
                      <option value="active"${c.status==="active"?" selected":""}>\u53EF\u7528</option>
                      <option value="disabled"${c.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    </select>
                  </label>
                </div>
                <div class="provider-region-chip-row" aria-label="\u5E38\u7528\u8986\u76D6\u56FD\u5BB6">
                  ${O.map(L=>`
                        <button
                          class="provider-region-chip"
                          type="button"
                          data-provider-region-suggestion="${r(L.value)}"
                        >
                          ${r(L.value)}
                        </button>
                      `).join("")}
                </div>
              </section>
              <section class="provider-form-section">
                <div class="provider-form-section-head">
                  <div>
                    <h4>\u9884\u7B97\u4E0E\u81EA\u52A8\u5316</h4>
                    <p>\u8FD9\u90E8\u5206\u5148\u586B\u9ED8\u8BA4\u53E3\u5F84\uFF0C\u4E0D\u505A\u590D\u6742\u8D22\u52A1\u7CFB\u7EDF\uFF0C\u4F46\u8981\u4FDD\u8BC1\u540E\u7EED\u6210\u672C\u6C47\u603B\u548C\u81EA\u52A8\u8865\u8D27\u6709\u4F9D\u636E\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <label class="field">
                    <span>\u9ED8\u8BA4\u5E01\u79CD</span>
                    <select name="default_currency">
                      ${os(c.default_currency,{emptyLabel:"\u4E0D\u8BBE\u7F6E"})}
                    </select>
                  </label>
                  <label class="field">
                    <span>\u6708\u9884\u7B97</span>
                    <input name="monthly_budget" type="number" min="0" step="0.01" value="${r(c.monthly_budget)}" placeholder="\u4F8B\u5982 500" />
                  </label>
                  <label class="field">
                    <span>\u9884\u7B97\u544A\u8B66\u9608\u503C</span>
                    <input name="budget_alert_threshold" type="number" min="0" step="0.01" value="${r(c.budget_alert_threshold)}" placeholder="\u4F8B\u5982 80 \u6216 0.8" />
                  </label>
                  <label class="field">
                    <span>\u9ED8\u8BA4\u8D85\u989D\u5355\u4EF7 / GB</span>
                    <input name="default_overage_price_per_gb" type="number" min="0" step="0.01" value="${r(c.default_overage_price_per_gb)}" placeholder="\u4F8B\u5982 0.8" />
                  </label>
                  <label class="checkbox" style="grid-column: 1 / -1;">
                    <input type="checkbox" name="auto_provision_enabled"${c.auto_provision_enabled?" checked":""} />
                    <span>\u540E\u7EED\u8981\u63A5\u81EA\u52A8\u5EFA\u673A / \u81EA\u52A8\u8865\u8D27</span>
                  </label>
                </div>
              </section>
              <section class="provider-form-section">
                <div class="provider-form-section-head">
                  <div>
                    <h4>\u8D26\u5355\u4E0E\u5907\u6CE8</h4>
                    <p>\u8865\u9F50\u8054\u7CFB\u4EBA\u548C\u8BF4\u660E\uFF0C\u907F\u514D\u6210\u672C\u89C4\u5219\u53EA\u5B58\u5728\u4E8E\u53E3\u5934\u7EA6\u5B9A\u91CC\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <label class="field">
                    <span>\u8D26\u5355\u8054\u7CFB\u4EBA</span>
                    <input name="billing_contact" value="${r(c.billing_contact)}" placeholder="\u4F8B\u5982 ops@example.com" />
                  </label>
                  <label class="field">
                    <span>\u6210\u672C\u5907\u6CE8</span>
                    <textarea name="cost_note" rows="3" placeholder="\u8BB0\u5F55\u9884\u7B97\u53E3\u5F84\u3001\u6298\u65E7\u89C4\u5219\u3001\u8D85\u989D\u6D41\u91CF\u7ED3\u7B97\u65B9\u5F0F\u3002">${r(c.cost_note)}</textarea>
                  </label>
                  <label class="field" style="grid-column: 1 / -1;">
                    <span>\u5907\u6CE8</span>
                    <textarea name="note" rows="4" placeholder="\u8BB0\u5F55\u8D26\u5355\u65B9\u5F0F\u3001\u6CE8\u610F\u4E8B\u9879\u3001\u540E\u7EED\u662F\u5426\u63A5\u81EA\u52A8\u5EFA\u673A\u7B49\u3002">${r(c.note)}</textarea>
                  </label>
                </div>
              </section>
              <div class="ops-action-row">
                <button class="button primary" type="submit">${d?"\u4FDD\u5B58\u66F4\u65B0":"\u65B0\u589E\u5382\u5546"}</button>
                <button class="button" type="button" id="provider-form-reset">${d?"\u53D6\u6D88\u7F16\u8F91":"\u6E05\u7A7A\u8868\u5355"}</button>
              </div>
            </form>
          </div>
        </aside>
      </section>

      <section class="panel fade-up" style="margin-top:18px;">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u8282\u70B9\u89C6\u89D2\u6C47\u603B</h3>
              <p>\u8FD9\u91CC\u4FDD\u7559\u4F60\u5F53\u524D\u8282\u70B9\u771F\u5B9E\u8DD1\u51FA\u6765\u7684\u5382\u5546\u5206\u5E03\uFF0C\u65B9\u4FBF\u6838\u5BF9\u54EA\u4E9B\u5382\u5546\u5DF2\u7ECF\u5EFA\u6863\uFF0C\u54EA\u4E9B\u8FD8\u53EA\u662F\u8282\u70B9\u6807\u7B7E\u3002</p>
            </div>
            <div class="provider-pill">\u5171 ${v.length} \u4E2A\u6807\u7B7E\u5206\u7EC4${B>0?` \xB7 \u672A\u6807\u8BB0 ${B} \u53F0`:""}</div>
          </div>
          ${W?`<div class="provider-catalog-grid">${W}</div>`:'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u4E0A\u7684\u5382\u5546\u5206\u5E03\u6570\u636E\u3002\u5148\u7EB3\u7BA1\u51E0\u53F0\u673A\u5668\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u6C47\u603B\u3002</div>'}
        </div>
      </section>
    `}function A(){if(_!=="providers")return;n.getElementById("focus-provider-form")?.addEventListener("click",()=>{E.selectedId=null,E.message=null,P(),X()}),n.getElementById("providers-sync-placeholder")?.addEventListener("click",()=>{E.message={type:"info",text:"\u4E91\u5382\u5546 API \u540C\u6B65\u5C1A\u672A\u63A5\u5165\uFF0C\u5F53\u524D\u7248\u672C\u652F\u6301\u624B\u5DE5\u5EFA\u6863\u3002\u540E\u7EED\u63A5\u5165\u5382\u5546 API \u540E\u4F1A\u5728\u8FD9\u91CC\u81EA\u52A8\u62C9\u53D6\u5B9E\u4F8B\u4E0E\u8D26\u5355\u3002"},P(),X()}),n.getElementById("provider-filter-input")?.addEventListener("input",c=>{E.filter=c.target.value;let m=c.target.selectionStart??E.filter.length;P();let b=n.getElementById("provider-filter-input");b?.focus(),typeof b?.setSelectionRange=="function"&&b.setSelectionRange(m,m)}),n.querySelectorAll("[data-provider-edit]").forEach(c=>{c.addEventListener("click",()=>{E.selectedId=c.getAttribute("data-provider-edit"),E.message=null,P(),X()})}),n.querySelectorAll("[data-provider-delete]").forEach(c=>{c.addEventListener("click",()=>{let m=c.getAttribute("data-provider-delete");m&&re(m)})}),n.getElementById("provider-form-reset")?.addEventListener("click",()=>{E.selectedId=null,E.message=null,P(),X()}),n.querySelectorAll("[data-provider-region-suggestion]").forEach(c=>{c.addEventListener("click",()=>{let m=n.querySelector('#provider-form [name="regions"]');if(!(m instanceof HTMLInputElement))return;let b=we(c.getAttribute("data-provider-region-suggestion"),{scope:"region"});if(!b)return;let v=Js([...io(m.value),b]);m.value=Sa(v),m.focus()})}),n.getElementById("provider-form")?.addEventListener("submit",async c=>{c.preventDefault();let m=c.currentTarget,b=m.querySelector('button[type="submit"]');if(b?.dataset.submitting==="true")return;let v=new FormData(m),N={name:String(v.get("name")||"").trim(),account_name:String(v.get("account_name")||"").trim()||null,website:String(v.get("website")||"").trim()||null,api_endpoint:String(v.get("api_endpoint")||"").trim()||null,regions:Js(io(v.get("regions"))),status:String(v.get("status")||"active").trim()||"active",auto_provision_enabled:v.get("auto_provision_enabled")==="on",default_currency:String(v.get("default_currency")||"").trim()||null,monthly_budget:v.get("monthly_budget")===""?null:Number(v.get("monthly_budget")),budget_alert_threshold:v.get("budget_alert_threshold")===""?null:Number(v.get("budget_alert_threshold")),default_overage_price_per_gb:v.get("default_overage_price_per_gb")===""?null:Number(v.get("default_overage_price_per_gb")),billing_contact:String(v.get("billing_contact")||"").trim()||null,cost_note:String(v.get("cost_note")||"").trim()||null,note:String(v.get("note")||"").trim()||null};b&&(b.dataset.submitting="true",b.disabled=!0,b.textContent="\u4FDD\u5B58\u4E2D...");try{let B=D(),z=B?await g(B.id,N):await s(N);E.selectedId=z?.id||B?.id||null,E.message={type:"success",text:B?`\u5DF2\u66F4\u65B0\u4E91\u5382\u5546\uFF1A${N.name}`:`\u5DF2\u65B0\u589E\u4E91\u5382\u5546\uFF1A${N.name}`},await S(),P(),X()}catch(B){E.message={type:"error",text:B instanceof Error?B.message:"\u4FDD\u5B58\u4E91\u5382\u5546\u5931\u8D25"},P(),X()}finally{b&&(delete b.dataset.submitting,b.disabled=!1,b.textContent=D()?"\u4FDD\u5B58\u66F4\u65B0":"\u65B0\u589E\u5382\u5546")}})}return{normalizeNodeProviderName:C,normalizeNodeRegionName:f,renderProvidersPage:$,setupProvidersPage:A,summarizeProviders:h}}function co({appState:t,documentRef:e,fetchImpl:s,hydrateRuntimeStore:a,page:n,pageMeta:r,refreshBootstrapCommandDom:o,refreshMetrics:_,renderAccessUsersPage:S,renderMetricsPage:P,renderNodeDetail:T,renderNodeShellPage:I,renderNodesPage:g,renderOverview:w,renderProvidersPage:E,renderProxyProfilesPage:C,renderReleasesPage:f,renderRoutesPage:h,renderSettingsPage:D,renderSystemTemplatesPage:q,renderSystemUsersPage:G,renderTasksPage:Y,renderTerminalPage:se,renderTokensPage:te,refreshOverview:X,setupAccessUsersPage:Z,setupAssetModal:re,setupManualModal:H,setupMetricsPage:$,setupModal:A,setupNodeDeleteActions:d,setupNodeDetailActions:c,setupNodeTerminal:m,setupNodesFilters:b,setupPlatformKeyActions:v,setupProvidersPage:N,setupProxyProfilesPage:B,setupReleasesPage:z,setupRoutesPage:M,setupSettingsPage:R,setupHoverPanels:i,setupSystemTemplatesPage:l,setupSystemUsersPage:p,setupTasksPage:u,setupTerminalPage:O,setupTokenModal:K,setupTokensPage:W,shellTemplate:U}){let L=null,y=0;async function j(){let ae=e.getElementById("service-state");if(!ae)return;let J=!1;try{J=(await s("/healthz")).ok}catch{J=!1}if(J){y=0,ae.textContent="\u5728\u7EBF",ae.classList.remove("is-offline");return}y+=1,y>=2&&(ae.textContent="\u79BB\u7EBF",ae.classList.add("is-offline"))}function k(){let ae=e.getElementById("nav-node-count");ae&&(ae.textContent=String(t.nodes.length));let J=e.getElementById("page-content");J&&(n==="overview"?J.innerHTML=w(t.nodes):n==="nodes"?J.innerHTML=g(t.nodes):n==="access-users"?J.innerHTML=S():n==="system-users"?J.innerHTML=G():n==="system-templates"?J.innerHTML=q():n==="proxy-profiles"?J.innerHTML=C():n==="releases"?J.innerHTML=f():n==="node-detail"?J.innerHTML=T(t.nodes):n==="shell"?J.innerHTML=I(t.nodes,t.operations):n==="tasks"?J.innerHTML=Y():n==="metrics"?J.innerHTML=P():n==="terminal"?J.innerHTML=se(t.nodes,t.operations):n==="tokens"?J.innerHTML=te():n==="providers"?J.innerHTML=E():n==="routes"?J.innerHTML=h(t.nodes):n==="settings"&&(J.innerHTML=D()),b(),O(),d(),c(),m(),u(),$(),W(),Z(),p(),R(),l(),B(),z(),n==="routes"&&M(t.nodes),v(),N(),i(),o())}async function V(){let ae=e.getElementById("app");if(!ae)return;let J=r[n]||r.overview;ae.innerHTML=U(J,n==="node-detail"||n==="shell"?"nodes":n);let ce=e.getElementById("page-content");ce&&(ce.dataset.rendered="0",ce.innerHTML=`
        <div class="page-loading" role="status" aria-live="polite">
          <div class="page-loading-spinner" aria-hidden="true"></div>
          <p>\u6B63\u5728\u52A0\u8F7D\u63A7\u5236\u53F0\u6570\u636E\u2026</p>
        </div>
      `),await a(),n==="metrics"&&await _(),k();let F=e.getElementById("data-updated-at");F&&(F.textContent=new Date().toLocaleTimeString("zh-CN",{hour12:!1}));let ue=e.getElementById("page-refresh");ue&&ue.dataset.bound!=="true"&&(ue.dataset.bound="true",ue.addEventListener("click",()=>{if(n==="overview"&&typeof X=="function"){X(ue);return}V()})),j(),L||(L=setInterval(()=>void j(),6e4)),ce&&setTimeout(()=>{ce.dataset.rendered="1"},700),A(),H(),re(),K()}return{renderCurrentContent:k,renderPage:V}}function xc(){return{name:"",protocol:"vless",listen_port:"443",transport:"tcp",security:"reality",tls_enabled:!0,reality_enabled:!0,server_name:"",flow:"xtls-rprx-vision",mux_enabled:!1,tag:"",tls_certificate_path:"",tls_key_path:"",tls_alpn:"",tls_min_version:"",tls_max_version:"",reality_private_key_path:"",reality_public_key:"",reality_client_fingerprint:"",reality_short_ids:"",reality_handshake_server:"",reality_handshake_server_port:"443",reality_max_time_difference:"",transport_path:"",transport_host:"",transport_headers:"",http_method:"",grpc_service_name:"",hysteria2_obfs_type:"",hysteria2_obfs_password:"",transport_idle_timeout:"",transport_ping_timeout:"",early_data_header_name:"",max_early_data:"",status:"active",note:"",template:""}}function Ue(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Qs(t){return typeof t!="string"?"":t.trim()}function Me(t){return Qs(t)||null}function wa(t){return[...new Set(String(t||"").split(/[\n,]/).map(e=>e.trim()).filter(Boolean))]}function xa(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function uo(t){let e=Number(t);return!Number.isInteger(e)||e<=0?null:e}function Ut(t){return Ue(t?.sing_box)?t.sing_box:Ue(t)?t:{}}function po(t){let e=Ut(t);return Ue(e.tls)?e.tls:{}}function Ys(t){let e=Ut(t);return Ue(e.reality)?e.reality:{}}function mo(t){let e=Ut(t);return Ue(e.transport)?e.transport:{}}function kc(t){if(!Ue(t))return null;let e={...t};return delete e.Host,delete e.host,Object.keys(e).length>0?e:null}function it(t){if(Array.isArray(t)){let e=t.map(s=>it(s)).filter(s=>s!==null);return e.length>0?e:null}if(Ue(t)){let e={};for(let[s,a]of Object.entries(t)){let n=it(a);n!==null&&(e[s]=n)}return Object.keys(e).length>0?e:null}if(typeof t=="string"){let e=t.trim();return e||null}return t===void 0?null:t}function fo(t,e){let s=Qs(t);if(!s)return null;let a;try{a=JSON.parse(s)}catch{throw new Error(`${e} \u5FC5\u987B\u662F\u5408\u6CD5 JSON \u5BF9\u8C61\u3002`)}if(!Ue(a))throw new Error(`${e} \u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3002`);return a}function Tc(t){if(!t)return"";if(typeof t=="string")return t;try{return JSON.stringify(t,null,2)}catch{return String(t)}}function go(t){let{appState:e,createProxyProfile:s,deleteProxyProfile:a,documentRef:n,escapeHtml:r,formatDate:o,formatRelativeTime:_,page:S,refreshRuntimeData:P,renderCurrentContent:T,statusClassName:I,statusText:g,updateProxyProfile:w,windowRef:E}=t,C={filter:"",selectedId:null,message:null};function f(){return e.proxyProfiles.find(H=>H.id===C.selectedId)||null}function h(H){if(!H)return xc();let $=po(H.template),A=Ys(H.template),d=mo(H.template),c=Ue(A.handshake)?A.handshake:{},m=Ue(d.headers)?d.headers:null,b=Array.isArray(d.host)?d.host:typeof d.host=="string"?[d.host]:[],v=String(H.transport||"tcp").toLowerCase()==="http"?xa(b):Qs(m?.Host||m?.host||"");return{name:String(H.name||""),protocol:String(H.protocol||"vless"),listen_port:String(H.listen_port||"443"),transport:String(H.transport||"tcp"),security:String(H.security||"reality"),tls_enabled:!!H.tls_enabled,reality_enabled:!!H.reality_enabled,server_name:String(H.server_name||""),flow:String(H.flow||""),mux_enabled:!!H.mux_enabled,tag:String(H.tag||""),tls_certificate_path:String($.certificate_path||""),tls_key_path:String($.key_path||""),tls_alpn:xa($.alpn),tls_min_version:String($.min_version||""),tls_max_version:String($.max_version||""),reality_private_key_path:String(A.private_key_path||""),reality_public_key:String(A.public_key||""),reality_client_fingerprint:String(A.client_fingerprint||""),reality_short_ids:xa(A.short_ids??A.short_id),reality_handshake_server:String(c.server||""),reality_handshake_server_port:String(c.server_port||"443"),reality_max_time_difference:String(A.max_time_difference||""),transport_path:String(d.path||""),transport_host:v,transport_headers:m?G(kc(m)):"",http_method:String(d.method||""),grpc_service_name:String(d.service_name||""),hysteria2_obfs_type:String(Ut(H.template).hysteria2?.obfs?.type||""),hysteria2_obfs_password:String(Ut(H.template).hysteria2?.obfs?.password||""),transport_idle_timeout:String(d.idle_timeout||""),transport_ping_timeout:String(d.ping_timeout||""),early_data_header_name:String(d.early_data_header_name||""),max_early_data:d.max_early_data!==void 0&&d.max_early_data!==null?String(d.max_early_data):"",status:String(H.status||"active"),note:String(H.note||""),template:Tc(H.template)}}function D(){let H=C.filter.trim().toLowerCase();return H?e.proxyProfiles.filter($=>[$.id,$.name,$.transport,$.security,$.note,$.tag,$.server_name].join(" ").toLowerCase().includes(H)):e.proxyProfiles}function q(){n.getElementById("proxy-profile-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function G(H){if(!Ue(H))return"";try{return JSON.stringify(H,null,2)}catch{return""}}function Y(H,$){let A=fo(H,"\u9AD8\u7EA7\u6A21\u677F JSON")||{},d=Ue(A?.sing_box),c=d?{...A}:{},m=Ut(A),b=Ue(m)?{...m}:{},v=it({...po(A),certificate_path:Me($.tls_certificate_path),key_path:Me($.tls_key_path),alpn:wa($.tls_alpn),min_version:Me($.tls_min_version),max_version:Me($.tls_max_version)});if($.security!=="none"||v?b.tls=v||{}:delete b.tls,$.security==="reality"){let B=it({...Ys(A),private_key_path:Me($.reality_private_key_path),public_key:Me($.reality_public_key),client_fingerprint:Me($.reality_client_fingerprint),short_ids:wa($.reality_short_ids),handshake:{...Ue(Ys(A).handshake)?Ys(A).handshake:{},server:Me($.reality_handshake_server),server_port:uo($.reality_handshake_server_port)},max_time_difference:Me($.reality_max_time_difference)});b.reality=B||{}}else delete b.reality;if($.protocol==="hysteria2"){let B=Ue(m.hysteria2)?m.hysteria2:{},z=Me($.hysteria2_obfs_type),M=Me($.hysteria2_obfs_password);b.hysteria2=it({...B,obfs:z||M?{type:z,password:M}:null})}else delete b.hysteria2;if($.transport!=="tcp"){let B=mo(A),z=fo($.transport_headers,"\u4F20\u8F93\u5934 JSON")||{},M=$.transport==="ws"||$.transport==="httpupgrade"?it({...Ue(B.headers)?B.headers:{},...z,...Me($.transport_host)?{Host:Me($.transport_host)}:{}}):$.transport==="http"?it({...Ue(B.headers)?B.headers:{},...z}):null,R=it({...Qs(B.type)===$.transport?B:{},type:$.transport,path:["ws","httpupgrade","http"].includes($.transport)?Me($.transport_path):null,headers:M,host:$.transport==="http"?wa($.transport_host):null,method:$.transport==="http"?Me($.http_method):null,service_name:$.transport==="grpc"?Me($.grpc_service_name):null,idle_timeout:["grpc","http"].includes($.transport)?Me($.transport_idle_timeout):null,ping_timeout:["grpc","http"].includes($.transport)?Me($.transport_ping_timeout):null,early_data_header_name:$.transport==="ws"||$.transport==="httpupgrade"?Me($.early_data_header_name):null,max_early_data:$.transport==="ws"||$.transport==="httpupgrade"?uo($.max_early_data):null});b.transport=R||{type:$.transport}}else delete b.transport;let N=it(b);return N?d?(c.sing_box=N,c):N:d?(delete c.sing_box,Object.keys(c).length>0?c:null):null}async function se(H){let $=e.proxyProfiles.find(d=>d.id===H);if(!(!$||!await Ce({title:"\u5220\u9664\u534F\u8BAE\u6A21\u677F",message:`\u786E\u8BA4\u5220\u9664\u534F\u8BAE\u6A21\u677F\u201C${$.name||$.id}\u201D\u5417\uFF1F\u5DF2\u6302\u5728\u8BE5\u6A21\u677F\u4E0A\u7684\u63A5\u5165\u7528\u6237\u4E0B\u6B21\u53D1\u5E03\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u3002`,confirmLabel:"\u5220\u9664",danger:!0})))try{await a($.id),C.selectedId===$.id&&(C.selectedId=null),C.message={type:"success",text:`\u5DF2\u5220\u9664\u534F\u8BAE\u6A21\u677F\uFF1A${$.name||$.id}`},await P(),T()}catch(d){C.message={type:"error",text:d instanceof Error?d.message:"\u5220\u9664\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},T()}}async function te(H){let $=e.proxyProfiles.find(A=>A.id===H);if($)try{let A=await Si($.id);await P(),C.selectedId=A?.id||C.selectedId,C.message={type:"success",text:`\u5DF2\u514B\u9686\u4E3A\u8349\u7A3F\u6A21\u677F\uFF1A${A?.name||$.name||$.id}`},T(),q()}catch(A){C.message={type:"error",text:A instanceof Error?A.message:"\u514B\u9686\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},T()}}function X(){let H=f(),$=h(H),A=D(),d=e.proxyProfiles.filter(p=>String(p.status||"active")==="active").length,c=e.proxyProfiles.filter(p=>p.reality_enabled).length,m=e.proxyProfiles.filter(p=>p.mux_enabled).length,b=H?e.accessUsers.filter(p=>p.profile_id===H.id).length:0,v=H?e.configReleases.filter(p=>p.profile_id===H.id).length:0,N=H?[["\u534F\u8BAE\u6808",`${String(H.protocol||"vless").toUpperCase()} / ${String(H.transport||"tcp").toUpperCase()} / ${String(H.security||"reality").toUpperCase()}`],["\u76D1\u542C\u7AEF\u53E3",String(H.listen_port||"-")],["\u5DF2\u6302\u7528\u6237",`${b} \u4E2A`],["\u5386\u53F2\u53D1\u5E03",`${v} \u6B21`]]:[["\u6A21\u677F\u76EE\u6807","\u7EDF\u4E00\u534F\u8BAE\u4E3B\u6570\u636E"],["\u63A8\u8350\u65B9\u5F0F","\u5148\u7ED3\u6784\u5316\uFF0C\u540E\u8865\u9AD8\u7EA7 JSON"],["\u590D\u7528\u8303\u56F4","\u63A5\u5165\u7528\u6237 / \u53D1\u5E03\u4E2D\u5FC3 / \u5206\u4EAB\u94FE\u8DEF"],["\u7EF4\u62A4\u7B56\u7565","\u4E00\u4E2A\u533A\u57DF\u4E00\u5957\u6A21\u677F\u66F4\u7A33"]],B=H?`\u5F53\u524D\u6A21\u677F\u5DF2\u5173\u8054 ${b} \u4E2A\u63A5\u5165\u7528\u6237\uFF0C\u4FEE\u6539\u540E\u5EFA\u8BAE\u5230\u53D1\u5E03\u4E2D\u5FC3\u91CD\u65B0\u4E0B\u53D1\u3002`:"\u5148\u6536\u53E3\u9AD8\u9891\u534F\u8BAE\u53C2\u6570\uFF0C\u518D\u628A\u8FB9\u89D2\u80FD\u529B\u7559\u7ED9\u9AD8\u7EA7 JSON\uFF0C\u907F\u514D\u6BCF\u6B21\u53D1\u5E03\u90FD\u624B\u5DE5\u62FC\u6A21\u677F\u3002",z=e.configReleases.filter(p=>H?p.profile_id===H.id:!0),M=[...z].sort((p,u)=>new Date(u.created_at||0).getTime()-new Date(p.created_at||0).getTime()).slice(0,6),R=z.length-M.length,i=M.length?M.map(p=>{let u=String(p.status||"").toLowerCase()==="failed"?null:xs(p);return`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${r(p.title||p.id)}</strong>
                  <span class="tiny">${r(p.profile_id===H?.id?"\u5F53\u524D\u6A21\u677F\u5DF2\u53C2\u4E0E\u6B64\u53D1\u5E03":e.proxyProfiles.find(O=>O.id===p.profile_id)?.name||p.profile_id||"\u672A\u6307\u5B9A\u6A21\u677F")}</span>
                  <span class="tiny">${o(p.created_at)} \xB7 ${r(_(p.created_at))}</span>
                  ${u?.detail?`<span class="tiny">${r(u.detail)}</span>`:""}
                </div>
                <div class="ops-table-actions">
                  <span class="${I(p.status)}">${g(p.status)}</span>
                  ${u?.warn?`<span class="badge badge-degraded">${r(u.label)}</span>`:""}
                  ${p.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(p.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:""}
                </div>
              </article>
            `}).join(""):`<div class="empty">${H?"\u5F53\u524D\u6A21\u677F\u8FD8\u6CA1\u6709\u53D1\u5E03\u8BB0\u5F55\u3002":"\u8FD8\u6CA1\u6709\u534F\u8BAE\u6A21\u677F\u53D1\u5E03\u8BB0\u5F55\u3002"}</div>`,l=A.length?A.map(p=>{let u=e.accessUsers.filter(O=>O.profile_id===p.id).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(p.name||p.id)}</span>
                    <span class="node-id mono">${r(p.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-chip-list">
                    <span class="pill">${r(String(p.protocol||"vless").toUpperCase())}</span>
                    <span class="pill">${r(String(p.transport||"tcp").toUpperCase())}</span>
                    <span class="pill">${r(String(p.security||"reality").toUpperCase())}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(String(p.listen_port||"-"))}</strong>
                    <span class="tiny">${p.server_name?r(p.server_name):"\u672A\u8BBE\u7F6E\u57DF\u540D"}</span>
                  </div>
                </td>
                <td><span class="${I(p.status)}">${g(p.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${u}</strong>
                    <span class="tiny">${p.updated_at?`\u66F4\u65B0\u4E8E ${_(p.updated_at)}`:"\u5C1A\u65E0\u63A5\u5165\u7528\u6237"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-proxy-profile-edit="${r(p.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-proxy-profile-clone="${r(p.id)}">\u514B\u9686</button>
                    <button class="button ghost" type="button" data-proxy-profile-delete="${r(p.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">\u8FD8\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u534F\u8BAE\u6A21\u677F\u3002\u5148\u51C6\u5907\u4E00\u5957\u7528\u4E8E\u9996\u6279\u8282\u70B9\u7684\u6A21\u677F\u3002</div>
          </td>
        </tr>
      `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u534F\u8BAE\u6A21\u677F</div><div class="stat-value">${e.proxyProfiles.length}</div><div class="stat-foot">\u7528\u4E8E\u7EDF\u4E00\u7AEF\u53E3\u3001\u4F20\u8F93\u3001\u5B89\u5168\u53C2\u6570\u548C\u8282\u70B9\u4FA7\u914D\u7F6E\u7ED3\u6784\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${d}</div><div class="stat-foot">\u72B6\u6001\u4E3A\u53EF\u7528\uFF0C\u53EF\u7EE7\u7EED\u7ED9\u63A5\u5165\u7528\u6237\u7ED1\u5B9A\u7684\u6A21\u677F\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">Reality \u6A21\u677F</div><div class="stat-value">${c}</div><div class="stat-foot">\u5DF2\u542F\u7528 Reality \u7684\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F00\u542F Mux</div><div class="stat-value">${m}</div><div class="stat-foot">\u5DF2\u5F00\u542F\u590D\u7528\u7684\u6A21\u677F\uFF0C\u9002\u5408\u9AD8\u5E76\u53D1\u573A\u666F\u7EDF\u4E00\u5207\u6362\u3002</div></div></article>
      </section>

      <section class="workspace fade-up ops-control-stage">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u6A21\u677F\u53F0\u8D26</h3>
                <p>\u6A21\u677F\u662F\u534F\u8BAE\u4E3B\u6570\u636E\uFF0C\u4E0D\u53EA\u662F\u7AEF\u53E3\u548C\u57DF\u540D\u7684\u5907\u5FD8\u5F55\u3002\u9996\u5C4F\u5148\u770B\u6E05\u6709\u54EA\u4E9B\u6A21\u677F\u3001\u88AB\u8C01\u590D\u7528\u3001\u6700\u8FD1\u662F\u5426\u8FD8\u5728\u66F4\u65B0\u3002</p>
              </div>
              <div class="ops-toolbar">
                <div class="field ops-inline-field">
                  <label for="proxy-profile-filter">\u7B5B\u9009</label>
                  <input id="proxy-profile-filter" value="${r(C.filter)}" placeholder="\u540D\u79F0 / \u7AEF\u53E3 / \u57DF\u540D / \u6807\u7B7E / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="proxy-profile-create-empty">\u65B0\u5EFA\u7A7A\u767D\u6A21\u677F</button>
              </div>
            </div>
            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u6A21\u677F</th><th>\u534F\u8BAE\u6808</th><th>\u76D1\u542C</th><th>\u72B6\u6001</th><th>\u5DF2\u6302\u7528\u6237</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${l}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${H?"\u5F53\u524D\u6A21\u677F\u7126\u70B9":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${H?"\u5148\u786E\u8BA4\u6A21\u677F\u8BED\u4E49\u548C\u590D\u7528\u9762\uFF0C\u518D\u8FDB\u5165\u5B8C\u6574\u7F16\u8F91\u5668\u3002":"\u9996\u5C4F\u53EA\u4FDD\u7559\u6A21\u677F\u53F0\u8D26\u548C\u4E0A\u4E0B\u6587\uFF0C\u5B8C\u6574\u7F16\u8F91\u5668\u653E\u5230\u4E0B\u4E00\u6BB5\u5355\u72EC\u5C55\u5F00\u3002"} </p>
                </div>
              </div>
              ${H?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u6A21\u677F</span>
                        <strong>${r(H.name||H.id)}</strong>
                        <p class="tiny mono">${r(H.id||"-")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u534F\u8BAE\u6808</span><strong>${r(`${String(H.protocol||"vless").toUpperCase()} / ${String(H.transport||"tcp").toUpperCase()} / ${String(H.security||"reality").toUpperCase()}`)}</strong></div>
                        <div class="kv-row"><span>\u76D1\u542C\u7AEF\u53E3</span><strong>${r(String(H.listen_port||"-"))}</strong></div>
                        <div class="kv-row"><span>\u5DF2\u6302\u7528\u6237</span><strong>${r(String(b))} \u4E2A</strong></div>
                        <div class="kv-row"><span>\u5386\u53F2\u53D1\u5E03</span><strong>${r(String(v))} \u6B21</strong></div>
                      </div>
                      <p class="tiny">${r(B)}</p>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u628A\u9AD8\u9891\u53C2\u6570\u7ED3\u6784\u5316</strong><p>TLS\u3001Reality\u3001\u4F20\u8F93\u5C42\u3001\u76D1\u542C\u7AEF\u53E3\u4F18\u5148\u5199\u6210\u7ED3\u6784\u5316\u5B57\u6BB5\uFF0C\u522B\u628A\u6240\u6709\u89C4\u5219\u90FD\u585E\u8FDB JSON\u3002</p></div>
                      <div class="event"><strong>\u4E00\u5957\u6A21\u677F\u5BF9\u5E94\u4E00\u7C7B\u5165\u53E3</strong><p>\u6309\u533A\u57DF\u3001\u534F\u8BAE\u6808\u6216\u5165\u53E3\u7C7B\u578B\u62C6\u6A21\u677F\uFF0C\u540E\u7EED\u53D1\u5E03\u3001\u5206\u4EAB\u548C\u95EE\u9898\u5B9A\u4F4D\u90FD\u4F1A\u6E05\u695A\u5F88\u591A\u3002</p></div>
                      <div class="event"><strong>\u53D1\u5E03\u524D\u5148\u770B\u590D\u7528\u9762</strong><p>${r(B)}</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-proxy-profile-form">${H?"\u7F16\u8F91\u5F53\u524D\u6A21\u677F":"\u65B0\u5EFA\u6A21\u677F"}</button>
                <a class="button ghost" href="/releases.html">\u53BB\u53D1\u5E03\u4E2D\u5FC3</a>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${H?"\u6700\u8FD1\u5173\u8054\u53D1\u5E03":"\u6700\u8FD1\u6A21\u677F\u53D1\u5E03"}</h3>
                  <p>${H?"\u5148\u770B\u8FD9\u4E2A\u6A21\u677F\u6700\u8FD1\u662F\u5426\u771F\u7684\u88AB\u53D1\u5E03\u8FC7\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u8C03\u6574\u3002":"\u6A21\u677F\u6539\u52A8\u6700\u7EC8\u90FD\u8981\u56DE\u5230\u53D1\u5E03\u4E2D\u5FC3\u505A\u771F\u5B9E\u4E0B\u53D1\u3002"} </p>
                </div>
              </div>
              <div class="ops-soft-list">${i}</div>
              ${R>0?`<p class="tiny">\u53E6\u6709 ${R} \u6761${H?"\u5386\u53F2\u53D1\u5E03":"\u53D1\u5E03\u8BB0\u5F55"}\u672A\u5C55\u793A\uFF0C\u5171 ${z.length} \u6761\u3002</p>`:""}
            </div>
          </article>
        </aside>
      </section>

      <section class="workspace fade-up ops-profile-editor-stage">
        <article class="panel" id="proxy-profile-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${H?"\u7F16\u8F91\u534F\u8BAE\u6A21\u677F":"\u65B0\u5EFA\u534F\u8BAE\u6A21\u677F"}</h3>
                <p>${H?"\u8FD9\u91CC\u4FDD\u7559\u5B8C\u6574\u7F16\u8F91\u5668\uFF0C\u4FBF\u4E8E\u96C6\u4E2D\u5904\u7406\u6A21\u677F\u7ED3\u6784\u548C\u9AD8\u7EA7\u53C2\u6570\u3002":"\u628A\u5B8C\u6574\u7F16\u8F91\u5668\u653E\u5230\u7B2C\u4E8C\u5DE5\u4F5C\u533A\uFF0C\u9996\u5C4F\u53EA\u505A\u53F0\u8D26\u4E0E\u7126\u70B9\u5224\u65AD\u3002"} </p>
              </div>
              ${H?`<span class="pill mono">${r(H.id)}</span>`:""}
            </div>

            <form id="proxy-profile-form" class="stack proxy-profile-form-shell">
              <div class="proxy-profile-form-overview">
                ${N.map(([p,u])=>`
                      <div class="proxy-profile-form-overview-card">
                        <span>${r(p)}</span>
                        <strong>${r(String(u||"-"))}</strong>
                      </div>
                    `).join("")}
              </div>

              <section class="proxy-profile-form-section">
                <div class="proxy-profile-form-section-head">
                  <div>
                    <h4>\u6A21\u677F\u8EAB\u4EFD</h4>
                    <p>\u5148\u5B9A\u4E49\u6A21\u677F\u662F\u8C01\u3001\u7ED9\u8C01\u7528\u3001\u76D1\u542C\u4EC0\u4E48\u7AEF\u53E3\uFF0C\u540E\u7EED\u5176\u5B83\u80FD\u529B\u90FD\u56F4\u7ED5\u8FD9\u7EC4\u4E3B\u6570\u636E\u5C55\u5F00\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <div class="field">
                    <label for="proxy-profile-name">\u6A21\u677F\u540D\u79F0</label>
                    <input id="proxy-profile-name" name="name" value="${r($.name)}" placeholder="\u4F8B\u5982\uFF1AVLESS-REALITY-HK-443" />
                  </div>
                  <div class="field">
                    <label for="proxy-profile-status">\u72B6\u6001</label>
                    <select id="proxy-profile-status" name="status">
                      <option value="active"${$.status==="active"?" selected":""}>\u53EF\u7528</option>
                      <option value="draft"${$.status==="draft"?" selected":""}>\u8349\u7A3F</option>
                      <option value="disabled"${$.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-protocol">\u534F\u8BAE</label>
                    <select id="proxy-profile-protocol" name="protocol">
                      <option value="vless"${$.protocol==="vless"?" selected":""}>VLESS</option>
                      <option value="vmess"${$.protocol==="vmess"?" selected":""}>VMess</option>
                      <option value="hysteria2"${$.protocol==="hysteria2"?" selected":""}>Hysteria2</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-listen-port">\u76D1\u542C\u7AEF\u53E3</label>
                    <input id="proxy-profile-listen-port" name="listen_port" value="${r($.listen_port)}" placeholder="443" />
                  </div>
                  <div class="field">
                    <label for="proxy-profile-tag">\u6A21\u677F\u6807\u7B7E</label>
                    <input id="proxy-profile-tag" name="tag" value="${r($.tag)}" placeholder="hk-primary / cn-relay" />
                  </div>
                  <label class="check-row proxy-profile-check-row">
                    <input id="proxy-profile-mux-enabled" name="mux_enabled" type="checkbox"${$.mux_enabled?" checked":""} />
                    <span>\u5F00\u542F Mux</span>
                  </label>
                  <div class="field full">
                    <label for="proxy-profile-note">\u5907\u6CE8</label>
                    <textarea id="proxy-profile-note" name="note" placeholder="\u8BB0\u5F55\u9002\u7528\u5730\u533A\u3001\u4F2A\u88C5\u7B56\u7565\u3001\u4E0A\u7EBF\u8BA1\u5212\u3002">${r($.note)}</textarea>
                  </div>
                </div>
              </section>

              <section class="proxy-profile-form-section">
                <div class="proxy-profile-form-section-head">
                  <div>
                    <h4>\u4F20\u8F93\u4E0E\u4F2A\u88C5</h4>
                    <p>\u628A\u5165\u53E3\u94FE\u8DEF\u6700\u5E38\u6539\u7684\u4F20\u8F93\u5C42\u3001\u5B89\u5168\u5C42\u548C\u4F2A\u88C5\u57DF\u540D\u653E\u5728\u4E00\u7EC4\u91CC\uFF0C\u4FBF\u4E8E\u684C\u9762\u7AEF\u5FEB\u901F\u626B\u8BFB\u548C\u7EF4\u62A4\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <div class="field">
                    <label for="proxy-profile-transport">\u4F20\u8F93\u5C42</label>
                    <select id="proxy-profile-transport" name="transport">
                      <option value="tcp"${$.transport==="tcp"?" selected":""}>TCP</option>
                      <option value="udp"${$.transport==="udp"?" selected":""}>UDP / QUIC</option>
                      <option value="ws"${$.transport==="ws"?" selected":""}>WebSocket</option>
                      <option value="grpc"${$.transport==="grpc"?" selected":""}>gRPC</option>
                      <option value="http"${$.transport==="http"?" selected":""}>HTTP (H2)</option>
                      <option value="httpupgrade"${$.transport==="httpupgrade"?" selected":""}>HTTP Upgrade</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-security">\u5B89\u5168\u5C42</label>
                    <select id="proxy-profile-security" name="security">
                      <option value="reality"${$.security==="reality"?" selected":""}>Reality</option>
                      <option value="tls"${$.security==="tls"?" selected":""}>TLS</option>
                      <option value="none"${$.security==="none"?" selected":""}>\u65E0</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-server-name">\u4F2A\u88C5\u57DF\u540D / SNI</label>
                    <input id="proxy-profile-server-name" name="server_name" value="${r($.server_name)}" placeholder="cdn.example.com" />
                  </div>
                  <div class="field" data-show-protocol="hysteria2">
                    <label for="proxy-profile-hysteria2-obfs-type">HY2 \u6DF7\u6DC6\u7C7B\u578B</label>
                    <input id="proxy-profile-hysteria2-obfs-type" name="hysteria2_obfs_type" value="${r($.hysteria2_obfs_type)}" placeholder="salamander" />
                  </div>
                  <div class="field" data-show-protocol="hysteria2">
                    <label for="proxy-profile-hysteria2-obfs-password">HY2 \u6DF7\u6DC6\u5BC6\u7801</label>
                    <input id="proxy-profile-hysteria2-obfs-password" name="hysteria2_obfs_password" value="${r($.hysteria2_obfs_password)}" type="password" placeholder="\u53EF\u9009\uFF0C\u4EC5\u542F\u7528 salamander \u65F6\u586B\u5199" />
                  </div>
                  <div class="field" data-show-protocol="vless" data-show-security="tls,reality">
                    <label for="proxy-profile-flow">Flow</label>
                    <input id="proxy-profile-flow" name="flow" value="${r($.flow)}" placeholder="xtls-rprx-vision" />
                    <div class="field-note">VLESS \u5E38\u7528\u8BE5\u5B57\u6BB5\uFF1B\u5982\u679C\u9009\u62E9 VMess\uFF0C\u53D1\u5E03\u65F6\u4F1A\u81EA\u52A8\u5FFD\u7565\u3002</div>
                  </div>
                  <div class="field" data-show-transport="ws,grpc,http,httpupgrade">
                    <label for="proxy-profile-transport-path">\u4F20\u8F93 Path</label>
                    <input id="proxy-profile-transport-path" name="transport_path" value="${r($.transport_path)}" placeholder="/ray / grpc / tunnel" />
                  </div>
                  <div class="field" data-show-transport="ws,http,httpupgrade,grpc">
                    <label for="proxy-profile-transport-host">Host / H2 Host</label>
                    <input id="proxy-profile-transport-host" name="transport_host" value="${r($.transport_host)}" placeholder="cdn.example.com, static.example.com" />
                  </div>
                  <div class="field" data-show-transport="http">
                    <label for="proxy-profile-http-method">HTTP \u65B9\u6CD5</label>
                    <input id="proxy-profile-http-method" name="http_method" value="${r($.http_method)}" placeholder="GET / POST / PUT" />
                  </div>
                  <div class="field" data-show-transport="grpc">
                    <label for="proxy-profile-grpc-service">gRPC \u670D\u52A1\u540D</label>
                    <input id="proxy-profile-grpc-service" name="grpc_service_name" value="${r($.grpc_service_name)}" placeholder="GunService" />
                  </div>
                </div>
              </section>

              <section class="proxy-profile-form-section">
                <div class="proxy-profile-form-section-head">
                  <div>
                    <h4>TLS / Reality \u6750\u6599</h4>
                    <p>\u8BC1\u4E66\u8DEF\u5F84\u3001Reality \u63E1\u624B\u4E0E\u5BA2\u6237\u7AEF\u6307\u7EB9\u96C6\u4E2D\u7BA1\u7406\uFF0C\u4E0D\u8BA9\u5BC6\u94A5\u7C7B\u5B57\u6BB5\u6563\u5728\u6574\u4E2A\u957F\u8868\u5355\u91CC\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <div class="field" data-show-security="tls">
                    <label for="proxy-profile-tls-cert-path">\u8BC1\u4E66\u8DEF\u5F84</label>
                    <input id="proxy-profile-tls-cert-path" name="tls_certificate_path" value="${r($.tls_certificate_path)}" placeholder="/etc/ssl/airport/fullchain.pem" />
                    <div class="field-note">\u63A8\u8350\u914D\u5408\u7CFB\u7EDF\u6A21\u677F\u91CC\u7684 ACME \u8BC1\u4E66\u7533\u8BF7\uFF0C\u628A\u8BC1\u4E66\u7EDF\u4E00\u843D\u5230\u56FA\u5B9A\u8DEF\u5F84\u540E\u518D\u5728\u8FD9\u91CC\u5F15\u7528\u3002</div>
                  </div>
                  <div class="field" data-show-security="tls">
                    <label for="proxy-profile-tls-key-path">\u8BC1\u4E66\u79C1\u94A5\u8DEF\u5F84</label>
                    <input id="proxy-profile-tls-key-path" name="tls_key_path" value="${r($.tls_key_path)}" placeholder="/etc/ssl/airport/privkey.pem" />
                  </div>
                  <div class="field" data-show-security="tls,reality">
                    <label for="proxy-profile-tls-alpn">ALPN</label>
                    <input id="proxy-profile-tls-alpn" name="tls_alpn" value="${r($.tls_alpn)}" placeholder="h2, http/1.1" />
                  </div>
                  <div class="field" data-show-security="tls,reality">
                    <label for="proxy-profile-tls-min-version">TLS \u6700\u4F4E\u7248\u672C</label>
                    <input id="proxy-profile-tls-min-version" name="tls_min_version" value="${r($.tls_min_version)}" placeholder="1.2" />
                  </div>
                  <div class="field" data-show-security="tls,reality">
                    <label for="proxy-profile-tls-max-version">TLS \u6700\u9AD8\u7248\u672C</label>
                    <input id="proxy-profile-tls-max-version" name="tls_max_version" value="${r($.tls_max_version)}" placeholder="1.3" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-key-path">Reality \u79C1\u94A5\u8DEF\u5F84</label>
                    <input id="proxy-profile-reality-key-path" name="reality_private_key_path" value="${r($.reality_private_key_path)}" placeholder="/etc/airport/reality/private.key" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-public-key">Reality \u516C\u94A5</label>
                    <input id="proxy-profile-reality-public-key" name="reality_public_key" value="${r($.reality_public_key)}" placeholder="\u5206\u4EAB\u94FE\u63A5\u9700\u8981\u7684 public key\uFF0C\u53EF\u540E\u8865" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-client-fingerprint">Reality \u5BA2\u6237\u7AEF\u6307\u7EB9</label>
                    <input id="proxy-profile-reality-client-fingerprint" name="reality_client_fingerprint" value="${r($.reality_client_fingerprint)}" placeholder="\u4F8B\u5982 chrome / safari / edge" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-short-ids">Reality Short IDs</label>
                    <input id="proxy-profile-reality-short-ids" name="reality_short_ids" value="${r($.reality_short_ids)}" placeholder="0123abcd, 89ef4567" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-server">Reality \u63E1\u624B\u57DF\u540D</label>
                    <input id="proxy-profile-reality-server" name="reality_handshake_server" value="${r($.reality_handshake_server)}" placeholder="www.cloudflare.com" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-port">Reality \u63E1\u624B\u7AEF\u53E3</label>
                    <input id="proxy-profile-reality-port" name="reality_handshake_server_port" value="${r($.reality_handshake_server_port)}" placeholder="443" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-max-diff">Reality \u65F6\u5DEE\u5BB9\u5FCD</label>
                    <input id="proxy-profile-reality-max-diff" name="reality_max_time_difference" value="${r($.reality_max_time_difference)}" placeholder="1m" />
                  </div>
                  <div class="field-note full" data-show-security="reality">
                    Reality \u79C1\u94A5\u4ECD\u7136\u53EA\u5EFA\u8BAE\u5B58\u8282\u70B9\u672C\u5730\u8DEF\u5F84\uFF1B\u8FD9\u91CC\u65B0\u589E\u7684 public key / \u5BA2\u6237\u7AEF\u6307\u7EB9\u4E3B\u8981\u7528\u4E8E\u540E\u7AEF\u751F\u6210\u8BA2\u9605\u4E0E\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5\u3002
                  </div>
                </div>
              </section>

              <section class="proxy-profile-form-section">
                <div class="proxy-profile-form-section-head">
                  <div>
                    <h4>\u9AD8\u7EA7\u6269\u5C55</h4>
                    <p>\u8D85\u65F6\u3001Early Data\u3001\u8865\u5145\u8BF7\u6C42\u5934\u4E0E\u9AD8\u7EA7 JSON \u653E\u5728\u6700\u540E\uFF0C\u907F\u514D\u628A\u5E38\u7528\u5B57\u6BB5\u6DF9\u6CA1\u5728\u6280\u672F\u7EC6\u8282\u91CC\u3002</p>
                  </div>
                </div>
                <div class="ops-form-grid">
                  <div class="field">
                    <label for="proxy-profile-transport-idle-timeout">\u8FDE\u63A5\u7A7A\u95F2\u8D85\u65F6</label>
                    <input id="proxy-profile-transport-idle-timeout" name="transport_idle_timeout" value="${r($.transport_idle_timeout)}" placeholder="15s" />
                  </div>
                  <div class="field">
                    <label for="proxy-profile-transport-ping-timeout">Ping \u8D85\u65F6</label>
                    <input id="proxy-profile-transport-ping-timeout" name="transport_ping_timeout" value="${r($.transport_ping_timeout)}" placeholder="15s" />
                  </div>
                  <div class="field" data-show-transport="ws">
                    <label for="proxy-profile-early-data-header">Early Data \u8BF7\u6C42\u5934</label>
                    <input id="proxy-profile-early-data-header" name="early_data_header_name" value="${r($.early_data_header_name)}" placeholder="Sec-WebSocket-Protocol" />
                  </div>
                  <div class="field" data-show-transport="ws">
                    <label for="proxy-profile-max-early-data">Early Data \u4E0A\u9650</label>
                    <input id="proxy-profile-max-early-data" name="max_early_data" value="${r($.max_early_data)}" placeholder="2048" />
                  </div>
                  <div class="field full">
                    <label for="proxy-profile-transport-headers">\u4F20\u8F93\u5934 JSON\uFF08\u53EF\u9009\uFF09</label>
                    <textarea id="proxy-profile-transport-headers" name="transport_headers" placeholder='\u4F8B\u5982\uFF1A{"X-Forwarded-For":"cdn","User-Agent":"Mozilla/5.0"}' class="mono">${r($.transport_headers)}</textarea>
                    <div class="field-note">
                      \u7528\u4E8E\u8865\u5145 WS / HTTP(H2) / HTTP Upgrade \u7684\u8BF7\u6C42\u5934\u3002WS / HTTP Upgrade \u7684 Host \u4F1A\u81EA\u52A8\u5199\u5165 <span class="mono">headers.Host</span>\uFF0CHTTP(H2) \u5219\u4F1A\u5199\u5165 <span class="mono">host</span> \u5217\u8868\uFF0C\u8FD9\u91CC\u66F4\u9002\u5408\u653E\u5176\u4ED6\u5934\u3002
                    </div>
                  </div>
                  <div class="field full">
                    <label for="proxy-profile-template">\u9AD8\u7EA7\u6A21\u677F JSON\uFF08\u53EF\u9009\uFF09</label>
                    <textarea id="proxy-profile-template" name="template" placeholder='\u4F8B\u5982\uFF1A{"outbounds":[...],"route":{...},"tls":{"client_auth":{...}}}' class="mono">${r($.template)}</textarea>
                    <div class="field-note">
                      \u4E0A\u9762\u7684\u7ED3\u6784\u5316\u5B57\u6BB5\u4F1A\u4F18\u5148\u8986\u76D6\u8FD9\u91CC\u7684\u540C\u540D\u952E\u3002\u8FD9\u91CC\u66F4\u9002\u5408\u8865\u5145 <span class="mono">outbounds</span>\u3001<span class="mono">route</span>\u3001\u9AD8\u7EA7 <span class="mono">tls</span> / <span class="mono">reality</span> \u9009\u9879\uFF0C\u4EE5\u53CA\u66F4\u7EC6\u7684\u4F20\u8F93\u53C2\u6570\u3002\u79C1\u94A5\u4ECD\u7136\u5EFA\u8BAE\u53EA\u653E\u8282\u70B9\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\uFF0C\u4E0D\u8981\u628A\u771F\u5B9E\u5185\u5BB9\u76F4\u63A5\u8D34\u8FDB JSON\u3002
                    </div>
                    <div class="proxy-profile-preview-actions">
                      <button class="button ghost" type="button" id="proxy-profile-preview">\u6821\u9A8C\u6A21\u677F JSON</button>
                    </div>
                    <pre id="proxy-profile-preview-output" class="proxy-profile-preview-output" hidden></pre>
                  </div>
                </div>
              </section>

              <div class="ops-action-row">
                <button class="button primary" type="submit">${H?"\u4FDD\u5B58\u6A21\u677F":"\u521B\u5EFA\u6A21\u677F"}</button>
                <button class="button" type="button" id="proxy-profile-form-reset">\u91CD\u7F6E</button>
                ${H?'<button class="button ghost" type="button" id="proxy-profile-delete-current">\u5220\u9664\u5F53\u524D\u6A21\u677F</button>':""}
              </div>
            </form>

            ${C.message?`<div class="message ${C.message.type}">${r(C.message.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function Z(){let H=String(n.getElementById("proxy-profile-protocol")?.value||"vless").toLowerCase(),$=String(n.getElementById("proxy-profile-transport")?.value||"tcp").toLowerCase(),A=String(n.getElementById("proxy-profile-security")?.value||"reality").toLowerCase(),d=H==="hysteria2"?"tls":A,c=H==="hysteria2"?"udp":$;n.querySelectorAll("[data-show-protocol], [data-show-transport], [data-show-security]").forEach(m=>{let b=String(m.dataset.showProtocol||"").split(",").map(z=>z.trim()).filter(Boolean),v=String(m.dataset.showTransport||"").split(",").map(z=>z.trim()).filter(Boolean),N=String(m.dataset.showSecurity||"").split(",").map(z=>z.trim()).filter(Boolean),B=!0;b.length&&!b.includes(H)&&(B=!1),v.length&&!v.includes(c)&&(B=!1),N.length&&!N.includes(d)&&(B=!1),m.hidden=!B})}function re(){S==="proxy-profiles"&&(n.getElementById("focus-proxy-profile-form")?.addEventListener("click",()=>{C.message=null,C.selectedId||T(),q()}),n.getElementById("proxy-profile-filter")?.addEventListener("input",H=>{C.filter=H.currentTarget.value,clearTimeout(C._filterTimer),C._filterTimer=setTimeout(()=>{T();let $=n.getElementById("proxy-profile-filter");if($){$.focus();let A=Math.min(C.filter.length,$.value.length);$.setSelectionRange(A,A)}},260)}),["proxy-profile-protocol","proxy-profile-transport","proxy-profile-security"].forEach(H=>{n.getElementById(H)?.addEventListener("change",()=>{Z()})}),Z(),n.getElementById("proxy-profile-create-empty")?.addEventListener("click",()=>{C.selectedId=null,C.message=null,T(),q()}),n.getElementById("proxy-profile-form-reset")?.addEventListener("click",()=>{C.selectedId=null,C.message=null,T()}),n.getElementById("proxy-profile-preview")?.addEventListener("click",()=>{let H=n.getElementById("proxy-profile-template")?.value||"",$=n.getElementById("proxy-profile-preview-output");if(!$)return;let A=String(H).trim();if(!A){$.textContent="\u5F53\u524D\u6CA1\u6709\u586B\u5199\u9AD8\u7EA7\u6A21\u677F JSON\u3002\u7ED3\u6784\u5316\u5B57\u6BB5\u4F1A\u5728\u4FDD\u5B58\u65F6\u81EA\u52A8\u5408\u5E76\u3002",$.classList.remove("is-error"),$.hidden=!1;return}try{let d=JSON.parse(A);$.textContent=`\u6A21\u677F JSON \u8BED\u6CD5\u6B63\u786E\u3002

${JSON.stringify(d,null,2)}`,$.classList.remove("is-error")}catch(d){$.textContent=`\u6A21\u677F JSON \u89E3\u6790\u5931\u8D25\uFF1A${d instanceof Error?d.message:"\u683C\u5F0F\u9519\u8BEF"}`,$.classList.add("is-error")}$.hidden=!1}),n.querySelectorAll("[data-proxy-profile-edit]").forEach(H=>{H.addEventListener("click",$=>{C.selectedId=$.currentTarget.dataset.proxyProfileEdit||null,C.message=null,T(),q()})}),n.querySelectorAll("[data-proxy-profile-clone]").forEach(H=>{H.addEventListener("click",$=>{te($.currentTarget.dataset.proxyProfileClone||"")})}),n.querySelectorAll("[data-proxy-profile-delete]").forEach(H=>{H.addEventListener("click",$=>{se($.currentTarget.dataset.proxyProfileDelete||"")})}),n.getElementById("proxy-profile-delete-current")?.addEventListener("click",()=>{C.selectedId&&se(C.selectedId)}),n.getElementById("proxy-profile-form")?.addEventListener("submit",async H=>{H.preventDefault();let $=H.currentTarget,A=new FormData($),d=String(A.get("security")||"reality").trim()||"reality",c=String(A.get("transport")||"tcp").trim()||"tcp",m=String(A.get("protocol")||"vless").trim()||"vless",b=m==="hysteria2"?"tls":d,v=m==="hysteria2"?"udp":c,N={name:String(A.get("name")||"").trim(),protocol:m,listen_port:Number(A.get("listen_port"))||Number(A.get("listen_port")||0)||null,transport:v,security:b,tls_enabled:b!=="none",reality_enabled:m==="vless"&&b==="reality",mux_enabled:A.get("mux_enabled")==="on",server_name:String(A.get("server_name")||"").trim()||null,flow:m==="vless"&&b!=="none"&&String(A.get("flow")||"").trim()||null,tag:String(A.get("tag")||"").trim()||null,status:String(A.get("status")||"active").trim()||"active",note:String(A.get("note")||"").trim()||null,template:null};if(!N.name){me("\u8BF7\u5148\u586B\u5199\u6A21\u677F\u540D\u79F0\u3002",{tone:"warn"});return}if(!N.listen_port){me("\u8BF7\u5148\u586B\u5199\u76D1\u542C\u7AEF\u53E3\u3002",{tone:"warn"});return}if(m==="vmess"&&b==="reality"){me("VMess \u5F53\u524D\u4EC5\u652F\u6301 TLS \u6216\u65E0\u52A0\u5BC6\uFF0C\u4E0D\u652F\u6301 Reality\u3002",{tone:"warn"});return}try{N.template=Y(A.get("template"),{security:b,protocol:m,transport:v,tls_certificate_path:A.get("tls_certificate_path"),tls_key_path:A.get("tls_key_path"),tls_alpn:A.get("tls_alpn"),tls_min_version:A.get("tls_min_version"),tls_max_version:A.get("tls_max_version"),reality_private_key_path:A.get("reality_private_key_path"),reality_public_key:A.get("reality_public_key"),reality_client_fingerprint:A.get("reality_client_fingerprint"),reality_short_ids:A.get("reality_short_ids"),reality_handshake_server:A.get("reality_handshake_server"),reality_handshake_server_port:A.get("reality_handshake_server_port"),reality_max_time_difference:A.get("reality_max_time_difference"),transport_path:A.get("transport_path"),transport_host:A.get("transport_host"),transport_headers:A.get("transport_headers"),http_method:A.get("http_method"),grpc_service_name:A.get("grpc_service_name"),hysteria2_obfs_type:A.get("hysteria2_obfs_type"),hysteria2_obfs_password:A.get("hysteria2_obfs_password"),transport_idle_timeout:A.get("transport_idle_timeout"),transport_ping_timeout:A.get("transport_ping_timeout"),early_data_header_name:A.get("early_data_header_name"),max_early_data:A.get("max_early_data")})}catch(M){me(M instanceof Error?M.message:"\u9AD8\u7EA7\u6A21\u677F JSON \u89E3\u6790\u5931\u8D25",{tone:"danger"});return}let B=$.querySelector('button[type="submit"]');B&&(B.disabled=!0);let z=!!C.selectedId;try{let M=z?await w(C.selectedId,N):await s(N);await P(),C.selectedId=M?.id||C.selectedId,C.message={type:"success",text:z?"\u534F\u8BAE\u6A21\u677F\u5DF2\u4FDD\u5B58\u3002":"\u534F\u8BAE\u6A21\u677F\u5DF2\u521B\u5EFA\u3002"},!z&&M?.id&&(C.selectedId=M.id),T(),q()}catch(M){C.message={type:"error",text:M instanceof Error?M.message:"\u4FDD\u5B58\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},T(),q()}}))}return{renderProxyProfilesPage:X,setupProxyProfilesPage:re}}function Cc(){return{name:"",note:"",node_ids:[]}}function vo(t){let{appState:e,createConfigRelease:s,createNodeGroup:a,deleteNodeGroup:n,documentRef:r,escapeHtml:o,formatDate:_,formatDateTime:S,formatRelativeTime:P,page:T,refreshRuntimeData:I,renderCurrentContent:g,rollbackConfigRelease:w,statusClassName:E,statusText:C,updateNodeGroup:f}=t,h={filter:"",selectedGroupId:null,releaseMessage:null,groupMessage:null,rollbackBusyId:null};function D(){return e.nodeGroups.find(i=>i.id===h.selectedGroupId)||null}function q(i){return i?{name:String(i.name||""),note:String(i.note||""),node_ids:Array.isArray(i.node_ids)?i.node_ids:[]}:Cc()}function G(i){let l=e.nodes.find(p=>p.id===i);return l?.name||l?.hostname||l?.id||i}function Y(i){return e.proxyProfiles.find(l=>l.id===i)?.name||"\u672A\u6307\u5B9A"}function se(i){return i?.summary&&typeof i.summary=="object"?i.summary:{}}function te(i){return e.accessUsers.find(p=>p.id===i)?.name||i}function X(){let i=new Map;for(let l of e.configReleases)String(l.status||"")!=="success"||!l.profile_id||i.has(l.profile_id)||i.set(l.profile_id,l);return i}function Z(i,l){if(String(i.status||"")!=="success")return!1;let p=l.get(i.profile_id);return!!p&&p.id!==i.id}function re(i,l){let p=Array.isArray(i?.access_user_ids)?i.access_user_ids:[],u=Array.isArray(l?.access_user_ids)?l.access_user_ids:[],O=K=>K.map(W=>te(W));return{lost:O(u.filter(K=>!p.includes(K))),restored:O(p.filter(K=>!u.includes(K)))}}function H(i){let l=String(i||"").trim();return l?l.slice(0,8):"\u672A\u751F\u6210"}function $(i){let l=i.apply_summary||{},p=Number(i.landing_node_count||i.total_nodes||0),u=Number(i.entry_node_count||0);return`${u>0?`\u843D\u5730 ${p} / \u5165\u53E3 ${u}`:`\u8282\u70B9 ${p}`} \xB7 \u6210\u529F ${Number(l.success||0)} / \u5931\u8D25 ${Number(l.failed||0)} / \u5DF2\u5E94\u7528 ${Number(l.applied||0)} / \u4EC5\u6E32\u67D3 ${Number(l.rendered_only||0)}`}function A(i){let l=Array.isArray(i?.deployments)?i.deployments:[];return l.length?`
      <div class="release-deployments">
        ${l.map(p=>{let u=Array.isArray(p.route_roles)?p.route_roles:[],O=p.artifact_engine||p.engine||null,K=p.config_digest||null,W=p.reachability==="failed"||p.reachability==="partial";return`
              <div class="release-deployment-row">
                <div class="release-deployment-main">
                  <strong>${o(p.node_name||p.node_id||"-")}</strong>
                  <span class="${E(p.status)}">${C(p.status)}</span>
                  ${W?'<span class="badge badge-degraded">\u5165\u53E3\u672A\u901A\u8FC7</span>':""}
                  ${O?`<span class="pill">${o(String(O).toUpperCase())}</span>`:""}
                  ${u.length?`<span class="tiny">\u89D2\u8272 ${o(u.join(" / "))}</span>`:""}
                </div>
                <div class="release-deployment-sub">
                  ${K?`<span class="tiny mono">digest ${o(String(K).slice(0,8))}</span>`:""}
                  ${p.config_path?`<span class="tiny mono">${o(p.config_path)}</span>`:""}
                </div>
                ${p.note?`<p class="tiny release-deployment-note">${o(p.note)}</p>`:""}
              </div>
            `}).join("")}
      </div>
    `:'<div class="empty">\u8BE5\u53D1\u5E03\u8BB0\u5F55\u6CA1\u6709\u9010\u8282\u70B9\u660E\u7EC6\u3002</div>'}function d(i,l,p){let u=p.get(i.profile_id)?.id===i.id;return`
      <div class="ops-chip-list">
        <span class="pill">${o(String(l.engine||"managed").toUpperCase())}</span>
        <span class="pill">${o(String(l.action_type||"publish").toUpperCase())}</span>
        ${u?'<span class="pill">\u5F53\u524D\u751F\u6548</span>':""}
        ${Z(i,p)?'<span class="pill" title="\u8FD9\u6761\u8BB0\u5F55\u53EF\u4EE5\u4F5C\u4E3A\u56DE\u6EDA\u76EE\u6807\uFF1A\u884C\u5C3E\u300C\u56DE\u6EDA\u5230\u6B64\u7248\u672C\u300D\u4F1A\u628A\u5B83\u5B58\u50A8\u7684\u914D\u7F6E\u91CD\u65B0\u4E0B\u53D1\u5230\u8282\u70B9\u3002">\u53EF\u56DE\u6EDA</span>':""}
      </div>
    `}function c(i){let l=Array.isArray(i.failed_nodes_sample)?i.failed_nodes_sample:[];return l.length?l.map(p=>`${p.hostname||p.node_id||"unknown"} \xB7 ${p.reason_code||"publish_failed"}`).join("\uFF1B"):""}function m(){let i=h.filter.trim().toLowerCase();if(!i)return e.configReleases;let l={\u6210\u529F:"success",\u53EF\u7528:"success",\u5931\u8D25:"failed",\u5F02\u5E38:"failed",\u6267\u884C\u4E2D:"running",\u6392\u961F:"queued",\u6392\u961F\u4E2D:"queued",\u90E8\u5206:"partial",\u90E8\u5206\u6210\u529F:"partial",\u5DF2\u505C\u7528:"disabled",\u5DF2\u8FC7\u671F:"expired"},p=l[i]?l[i]:i;return e.configReleases.filter(u=>[u.id,u.title,u.status,u.profile_id,u.operation_id,JSON.stringify(u.summary||{})].join(" ").toLowerCase().includes(p))}function b(){r.getElementById("release-builder-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function v(){r.getElementById("node-group-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}async function N(i){let l=e.nodeGroups.find(u=>u.id===i);if(!(!l||!await Ce({title:"\u5220\u9664\u8282\u70B9\u7EC4",message:`\u786E\u8BA4\u5220\u9664\u8282\u70B9\u7EC4\u201C${l.name||l.id}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0})))try{await n(l.id),h.selectedGroupId===l.id&&(h.selectedGroupId=null),h.groupMessage={type:"success",text:`\u5DF2\u5220\u9664\u8282\u70B9\u7EC4\uFF1A${l.name||l.id}`},await I(),g()}catch(u){h.groupMessage={type:"error",text:u instanceof Error?u.message:"\u5220\u9664\u8282\u70B9\u7EC4\u5931\u8D25"},g()}}async function B(i){let l=e.configReleases.find(U=>U.id===i);if(!l||h.rollbackBusyId)return;let p=se(l),u=X().get(l.profile_id)||null,O=re(l,u),K=[`\u76EE\u6807\u53D1\u5E03\uFF1A${l.title||l.id} \xB7 ${S(l.created_at)} \xB7 ${Number(p.landing_node_count||p.total_nodes||0)} \u53F0\u8282\u70B9`,`\u5F53\u524D\u751F\u6548\uFF1A${u?.version||u?.id||"\u65E0"}`];if(O.lost.length&&K.push(`\u6CE8\u610F\uFF1A\u56DE\u6EDA\u540E\u8FD9\u4E9B\u63A5\u5165\u7528\u6237\u4F1A\u6682\u65F6\u62FF\u4E0D\u5230\u914D\u7F6E\uFF1A${O.lost.join("\u3001")}`),O.restored.length&&K.push(`\u56DE\u6EDA\u540E\u4F1A\u91CD\u65B0\u542F\u7528\uFF1A${O.restored.join("\u3001")}`),K.push("\u56DE\u6EDA\u4F1A\u91CD\u65B0\u4E0B\u53D1\u76EE\u6807\u53D1\u5E03\u5B58\u50A8\u7684\u914D\u7F6E\uFF0C\u5E76\u751F\u6210\u4E00\u6761\u65B0\u7684\u53D1\u5E03\u8BB0\u5F55\u3002"),!!await Ce({title:`\u56DE\u6EDA\u5230 ${l.version||l.id}`,message:`\u786E\u8BA4\u628A\u534F\u8BAE\u6A21\u677F\u300C${Y(l.profile_id)}\u300D\u56DE\u6EDA\u5230 ${l.version||l.id}\uFF1F${K.join(" ")}`,confirmLabel:"\u56DE\u6EDA",danger:!0})){h.rollbackBusyId=l.id,g();try{let U=await w(l.id,{operator:"console"});await I();let L=((se(U?.release).rollback_diff||null)?.lost_users||[]).map(y=>y?.name||y?.id).filter(Boolean);h.releaseMessage={type:"success",text:[U?.operation?.id?`\u56DE\u6EDA\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${U.operation.id}`:"\u56DE\u6EDA\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u7B49\u5F85\u6267\u884C\u94FE\u8DEF\u8FD4\u56DE\u3002",L.length?`\u56DE\u6EDA\u540E\u6682\u4E0D\u53EF\u7528\u7684\u63A5\u5165\u7528\u6237\uFF1A${L.join("\u3001")}`:""].filter(Boolean).join(" ")}}catch(U){h.releaseMessage={type:"error",text:U instanceof Error?U.message:"\u89E6\u53D1\u56DE\u6EDA\u5931\u8D25"}}finally{h.rollbackBusyId=null,g(),b()}}}function z(i=[]){return i.length?`
      <div class="ops-chip-list">
        ${i.slice(0,3).map(l=>`<span class="pill">${o(e.nodeGroups.find(p=>p.id===l)?.name||l)}</span>`).join("")}
        ${i.length>3?`<span class="pill">+${i.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u9009\u62E9\u8282\u70B9\u7EC4</span>'}function M(){let i=D(),l=q(i),p=m(),u=e.configReleases.filter(k=>String(k.status||"new")==="running").length,O=new Set(e.nodeGroups.flatMap(k=>Array.isArray(k.node_ids)?k.node_ids:[])).size,K=Array.isArray(i?.node_ids)?i.node_ids.length:0,W=[["\u534F\u8BAE\u6A21\u677F",`${e.proxyProfiles.length} \u5957`],["\u63A5\u5165\u7528\u6237",`${e.accessUsers.length} \u4E2A`],["\u8282\u70B9\u7EC4",`${e.nodeGroups.length} \u4E2A`],["\u8FD0\u884C\u4E2D\u53D1\u5E03",`${u} \u6B21`]],U=i?[["\u5F53\u524D\u8282\u70B9\u7EC4",i.name||i.id],["\u8986\u76D6\u8282\u70B9",`${K} \u53F0`],["\u5907\u6CE8",i.note||"\u672A\u586B\u5199"],["\u9002\u7528\u65B9\u5F0F","\u4F9B\u53D1\u5E03\u4E3B\u6D41\u7A0B\u590D\u7528"]]:[["\u5F53\u524D\u8282\u70B9\u7EC4","\u672A\u9009\u62E9"],["\u8986\u76D6\u8282\u70B9",`${O} \u53F0`],["\u5EFA\u8BAE\u65B9\u5F0F","\u6309\u5165\u53E3 / \u4E2D\u8F6C / \u843D\u5730\u533A\u5206"],["\u9002\u7528\u65B9\u5F0F","\u5148\u5C0F\u7EC4\u8BD5\u53D1\u518D\u653E\u5927"]],x=X(),L=p.length?p.map(k=>{let V=se(k),ae=Z(k,x),J=String(k.status||"").toLowerCase()==="failed"?null:xs(k),ce=V.rollback_diff&&typeof V.rollback_diff=="object"?V.rollback_diff:null,F=Array.isArray(k.access_user_ids)?k.access_user_ids.length:0,ue=Array.isArray(k.node_group_ids)?k.node_group_ids.length:0,he=xi(e.costs.releases,k.id);return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${o(k.title||k.id)}</span>
                    <span class="node-id mono">${o(k.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <span class="${E(k.status)}">${C(k.status)}</span>
                    ${J?.warn?`<span class="badge badge-degraded">${o(J.label)}</span>`:""}
                    ${J?.status==="skipped"?`<span class="pill">${o(J.label)}</span>`:""}
                    <span class="tiny">${o(V.delivery_mode||"snapshot_only")}</span>
                    ${J?.detail?`<span class="tiny">${o(J.detail)}</span>`:""}
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(Y(k.profile_id))}</strong>
                    <span class="tiny">${o(`${F} \u4E2A\u63A5\u5165\u7528\u6237 / ${ue} \u4E2A\u8282\u70B9\u7EC4`)}</span>
                    ${V.change_summary?`<span class="tiny">${o(V.change_summary)}</span>`:""}
                    ${ce?.lost_users?.length?`<span class="tiny">\u56DE\u6EDA\u540E\u6682\u4E0D\u53EF\u7528\uFF1A${o(ce.lost_users.map($e=>$e?.name||$e?.id).filter(Boolean).join("\u3001"))}</span>`:""}
                    <span class="tiny">\u4F30\u7B97\u6708\u6210\u672C ${o(Re(he?.totals_by_currency,he?.incomplete_node_count?"\u90E8\u5206\u8282\u70B9\u6210\u672C\u7F3A\u5931":"\u5F85\u8865"))}</span>
                  </div>
                  ${d(k,V,x)}
                </td>
                <td>
                  ${z(k.node_group_ids)}
                  <div class="ops-inline-meta">
                    <span class="tiny">${o($(V))}</span>
                    <span class="tiny">\u5355\u7528\u6237\u7EA6 ${o(Re(he?.per_user_totals_by_currency,he?.active_access_user_count?"\u5F85\u8865":"\u672A\u53C2\u4E0E\u5206\u644A"))}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(String(k.version||"v1"))}</strong>
                    <span class="tiny">${S(k.created_at)} \xB7 digest ${o(H(V.config_digest_after))}</span>
                    ${V.based_on_release_id?`<span class="tiny">\u57FA\u7EBF ${o(V.based_on_release_id)}</span>`:""}
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-release-toggle="${o(k.id)}">\u9010\u8282\u70B9</button>
                    ${ae?`<button class="button ghost" type="button" data-release-rollback="${o(k.id)}"${h.rollbackBusyId?" disabled":""}>${h.rollbackBusyId===k.id?"\u56DE\u6EDA\u4E2D...":"\u56DE\u6EDA\u5230\u6B64\u7248\u672C"}</button>`:""}
                    ${k.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(k.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                  </div>
                  ${c(V)?`<div class="ops-inline-meta"><span class="tiny">\u5931\u8D25\u6837\u672C\uFF1A${o(c(V))}</span></div>`:""}
                </td>
              </tr>
              <tr class="release-detail-row" id="release-detail-${o(k.id)}" hidden>
                <td colspan="6">
                  <div class="release-detail-body">
                    <div class="release-detail-head">
                      <strong>\u9010\u8282\u70B9\u53D1\u5E03\u660E\u7EC6</strong>
                      <span class="tiny">${Array.isArray(k.deployments)?k.deployments.length:0} \u53F0\u8282\u70B9</span>
                    </div>
                    ${A(k)}
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">${e.configReleases.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u53D1\u5E03\u8BB0\u5F55\u3002":"\u8FD8\u6CA1\u6709\u53D1\u5E03\u8BB0\u5F55\u3002\u5148\u9009\u6A21\u677F\u3001\u7528\u6237\u548C\u8282\u70B9\u7EC4\u53D1\u4E00\u7248\u8BD5\u8BD5\u3002"}</div>
          </td>
        </tr>
      `,y=i?e.configReleases.filter(k=>Array.isArray(k.node_group_ids)&&k.node_group_ids.includes(i.id)).length:0,j=e.nodeGroups.length?e.nodeGroups.map(k=>{let V=Array.isArray(k.node_ids)?k.node_ids.length:0,ae=e.configReleases.filter(J=>Array.isArray(J.node_group_ids)&&J.node_group_ids.includes(k.id)).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${o(k.name||k.id)}</span>
                    <span class="node-id mono">${o(k.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(String(V))} \u53F0\u8282\u70B9</strong>
                    <span class="tiny">${o(V?`${k.node_ids.slice(0,3).map(J=>G(J)).join(" / ")}${V>3?` +${V-3} \u53F0\u672A\u5217\u51FA`:""}`:"\u7B49\u5F85\u7EB3\u5165\u8282\u70B9")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(String(ae))} \u6B21</strong>
                    <span class="tiny">${ae?"\u53D1\u5E03\u4E3B\u6D41\u7A0B\u53EF\u76F4\u63A5\u590D\u7528":"\u5C1A\u672A\u88AB\u53D1\u5E03\u5F15\u7528"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(k.note||"\u672A\u586B\u5199")}</strong>
                    <span class="tiny">\u5EFA\u8BAE\u6309\u5165\u53E3 / \u4E2D\u8F6C / \u843D\u5730\u6216\u6279\u6B21\u62C6\u5206</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-node-group-edit="${o(k.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-node-group-delete="${o(k.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="5">
            <div class="empty">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\u3002\u5EFA\u8BAE\u5148\u6309\u5165\u53E3\u3001\u4E2D\u8F6C\u3001\u843D\u5730\u6216\u4F9B\u5E94\u5546\u6279\u6B21\u5EFA\u7EC4\uFF0C\u518D\u5F00\u59CB\u53D1\u5E03\u3002</div>
          </td>
        </tr>
      `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u53D1\u5E03\u8BB0\u5F55</div><div class="stat-value">${e.configReleases.length}</div><div class="stat-foot">\u6BCF\u6B21\u914D\u7F6E\u4E0B\u53D1\u90FD\u4F1A\u5728\u8FD9\u91CC\u7559\u4E0B\u53EF\u8FFD\u8E2A\u8BB0\u5F55\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6267\u884C\u4E2D</div><div class="stat-value">${u}</div><div class="stat-foot">\u6B63\u5728\u8D70\u4EFB\u52A1 / SSH \u6267\u884C\u94FE\u8DEF\u7684\u53D1\u5E03\u6B21\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u8282\u70B9\u7EC4</div><div class="stat-value">${e.nodeGroups.length}</div><div class="stat-foot">\u5F53\u524D\u7B2C\u4E00\u7248\u5148\u652F\u6301\u9759\u6001\u8282\u70B9\u7EC4\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u8986\u76D6\u8282\u70B9</div><div class="stat-value">${O}</div><div class="stat-foot">\u5F53\u524D\u6240\u6709\u8282\u70B9\u7EC4\u8986\u76D6\u5230\u7684\u552F\u4E00\u8282\u70B9\u6570\u3002</div></div></article>
      </section>

      <section class="workspace fade-up ops-release-primary">
        <div class="stack">
          <article class="panel" id="release-builder-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u53D1\u8D77\u4E00\u6B21\u53D1\u5E03</h3>
                  <p>\u628A\u63A5\u5165\u7528\u6237\u3001\u534F\u8BAE\u6A21\u677F\u548C\u8282\u70B9\u7EC4\u7EC4\u5408\u8D77\u6765\uFF0C\u5F62\u6210\u4E00\u6761\u53EF\u8FFD\u8E2A\u7684\u53D1\u5E03\u52A8\u4F5C\u3002</p>
                </div>
                <span class="pill">\u5185\u90E8\u53D1\u5E03</span>
              </div>
              <div class="field-note">
                \u5F53\u524D\u7B2C\u4E00\u7248\u771F\u5B9E\u53D1\u5E03\u4F1A\u6E32\u67D3 sing-box VLESS \u914D\u7F6E\uFF0C\u81EA\u52A8\u505A\u8282\u70B9\u4FA7\u6821\u9A8C\u3001\u5907\u4EFD\u548C\u91CD\u542F\uFF1B\u82E5\u8282\u70B9\u8FD8\u6CA1\u88C5 sing-box\uFF0C\u5219\u5148\u53EA\u843D\u6E32\u67D3\u4EA7\u7269\u3002
              </div>

              <div class="release-builder-overview">
                ${W.map(([k,V])=>`
                      <div class="release-builder-overview-card">
                        <span>${o(k)}</span>
                        <strong>${o(V)}</strong>
                      </div>
                    `).join("")}
              </div>

              <form id="config-release-form" class="ops-form-grid">
                <div class="field full">
                  <label for="config-release-title">\u53D1\u5E03\u6807\u9898</label>
                  <input id="config-release-title" name="title" placeholder="\u4F8B\u5982\uFF1A\u9999\u6E2F\u5165\u53E3 VLESS \u7528\u6237\u9996\u6279\u4E0B\u53D1" />
                </div>
                <div class="field full">
                  <label for="config-release-profile-id">\u534F\u8BAE\u6A21\u677F</label>
                  <select id="config-release-profile-id" name="profile_id">
                    <option value="">\u8BF7\u9009\u62E9\u6A21\u677F</option>
                    ${e.proxyProfiles.map(k=>`
                          <option value="${o(k.id)}">${o(k.name||k.id)}</option>
                        `).join("")}
                  </select>
                </div>
                <div class="field full">
                  <label>\u63A5\u5165\u7528\u6237</label>
                  <details class="release-picker-section">
                    <summary>\u5171 ${o(String(e.accessUsers.length))} \u4E2A\u63A5\u5165\u7528\u6237\uFF0C\u53EF\u5C55\u5F00\u6EDA\u52A8\u9009\u62E9</summary>
                    <div class="ops-check-grid">
                      ${e.accessUsers.length?e.accessUsers.map(k=>`
                                  <label class="ops-check-card">
                                    <input type="checkbox" name="access_user_ids" value="${o(k.id)}" />
                                    <span>
                                      <strong>${o(k.name||k.id)}</strong>
                                      <span class="tiny">${o(Y(k.profile_id))}</span>
                                    </span>
                                  </label>
                                `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u63A5\u5165\u7528\u6237\uFF0C\u8BF7\u5148\u5230\u201C\u63A5\u5165\u7528\u6237\u201D\u9875\u9762\u521B\u5EFA\u3002</div>'}
                    </div>
                  </details>
                </div>
                <div class="field full">
                  <label>\u8282\u70B9\u7EC4</label>
                  <details class="release-picker-section">
                    <summary>\u5171 ${o(String(e.nodeGroups.length))} \u4E2A\u8282\u70B9\u7EC4\uFF0C\u53EF\u5C55\u5F00\u6EDA\u52A8\u9009\u62E9</summary>
                    <div class="ops-check-grid">
                      ${e.nodeGroups.length?e.nodeGroups.map(k=>`
                                  <label class="ops-check-card">
                                    <input type="checkbox" name="node_group_ids" value="${o(k.id)}" />
                                    <span>
                                      <strong>${o(k.name||k.id)}</strong>
                                      <span class="tiny">${Array.isArray(k.node_ids)?k.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                    </span>
                                  </label>
                                `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u8BF7\u5148\u5728\u53F3\u4FA7\u521B\u5EFA\u3002</div>'}
                    </div>
                  </details>
                </div>
                <div class="field full">
                  <label for="config-release-note">\u53D1\u5E03\u5907\u6CE8</label>
                  <textarea id="config-release-note" name="note" placeholder="\u8BB0\u5F55\u672C\u6B21\u8C03\u6574\u7684\u8303\u56F4\u3001\u98CE\u9669\u70B9\u548C\u56DE\u6EDA\u8BF4\u660E\u3002"></textarea>
                </div>
                <div class="ops-action-row">
                  <button class="button primary" type="submit">\u7ACB\u5373\u53D1\u5E03</button>
                </div>
                <div class="release-builder-links tiny">
                  \u7F3A\u63A5\u5165\u7528\u6237\u6216\u6A21\u677F\u65F6\uFF0C\u53EF\u524D\u5F80
                  <a href="/access-users.html">\u63A5\u5165\u7528\u6237</a>
                  /
                  <a href="/proxy-profiles.html">\u534F\u8BAE\u6A21\u677F</a>
                  \u7EF4\u62A4\u540E\u518D\u56DE\u6765\u53D1\u7248\u3002
                </div>
              </form>

              ${h.releaseMessage?`
                    <div class="message ${h.releaseMessage.type}">
                      <div class="release-message-row">
                        <span>${o(h.releaseMessage.text)}</span>
                        ${h.releaseMessage.href?`<a class="button ghost" href="${o(h.releaseMessage.href)}">${o(h.releaseMessage.actionLabel||"\u67E5\u770B")}</a>`:""}
                      </div>
                    </div>
                  `:""}
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u53D1\u5E03\u8BB0\u5F55</h3>
                  <p>\u5DF2\u7ECF\u89E6\u53D1\u8FC7\u7684\u914D\u7F6E\u53D1\u5E03\u4F1A\u5728\u8FD9\u91CC\u6C89\u6DC0\uFF0C\u5E76\u53EF\u76F4\u63A5\u8DF3\u56DE\u8FD0\u7EF4\u56DE\u663E\u3002</p>
                </div>
                <div class="field ops-inline-field">
                  <label for="release-filter">\u7B5B\u9009</label>
                  <input id="release-filter" value="${o(h.filter)}" placeholder="\u6807\u9898 / \u72B6\u6001 / Operation ID" />
                </div>
              </div>
              <div class="table-shell">
                <table>
                  <thead>
                    <tr><th>\u53D1\u5E03</th><th>\u72B6\u6001</th><th>\u6A21\u677F / \u7528\u6237</th><th>\u8282\u70B9\u7EC4</th><th>\u7248\u672C / \u65F6\u95F4</th><th>\u52A8\u4F5C</th></tr>
                  </thead>
                  <tbody>${L}</tbody>
                </table>
              </div>
            </div>
          </article>
        </div>

        <aside class="aside-stack ops-release-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${i?"\u5F53\u524D\u53D1\u5E03\u7126\u70B9":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${i?"\u5148\u786E\u8BA4\u8282\u70B9\u7EC4\u8BED\u4E49\uFF0C\u518D\u56DE\u5230\u53D1\u7248\u4E3B\u6D41\u7A0B\u53D1\u8D77\u771F\u5B9E\u4E0B\u53D1\u3002":"\u9996\u5C4F\u5148\u770B\u53D1\u5E03\u4E3B\u6D41\u7A0B\uFF0C\u8282\u70B9\u7EC4\u7EF4\u62A4\u653E\u5230\u4E0B\u4E00\u6BB5\u5355\u72EC\u5904\u7406\u3002"} </p>
                </div>
              </div>
              ${i?`
                    <div class="release-focus-summary">
                      <div class="release-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u8282\u70B9\u7EC4</span>
                        <strong>${o(i.name||i.id)}</strong>
                        <p class="tiny mono">${o(i.id||"-")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u8986\u76D6\u8282\u70B9</span><strong>${o(String(K))} \u53F0</strong></div>
                        <div class="kv-row"><span>\u88AB\u5F15\u7528\u53D1\u5E03</span><strong>${o(String(y))} \u6B21</strong></div>
                        <div class="kv-row"><span>\u5907\u6CE8</span><strong>${o(i.note||"\u672A\u586B\u5199")}</strong></div>
                        <div class="kv-row"><span>\u7528\u9014</span><strong>\u53D1\u5E03\u4E3B\u6D41\u7A0B\u590D\u7528</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u7EF4\u62A4\u4E3B\u6570\u636E</strong><p>\u628A\u5165\u53E3\u3001\u4E2D\u8F6C\u3001\u843D\u5730\u8282\u70B9\u5148\u62C6\u6210\u7EC4\uFF0C\u540E\u7EED\u53D1\u5E03\u8303\u56F4\u548C\u56DE\u6EDA\u624D\u7A33\u5B9A\u3002</p></div>
                      <div class="event"><strong>\u518D\u8FDB\u5165\u53D1\u7248</strong><p>\u6A21\u677F\u3001\u63A5\u5165\u7528\u6237\u548C\u8282\u70B9\u7EC4\u90FD\u51C6\u5907\u597D\u540E\uFF0C\u9996\u5C4F\u5C31\u53EA\u505A\u53D1\u5E03\u52A8\u4F5C\uFF0C\u4E0D\u628A\u7F16\u8F91\u8868\u5355\u585E\u5728\u65C1\u8FB9\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-release-builder">\u56DE\u5230\u53D1\u7248\u4E3B\u6D41\u7A0B</button>
                <button class="button ghost" type="button" id="focus-node-group-form">${i?"\u7EE7\u7EED\u7F16\u8F91\u8282\u70B9\u7EC4":"\u65B0\u5EFA\u8282\u70B9\u7EC4"}</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u8282\u70B9\u7EC4\u6982\u89C8</h3>
                  <p>\u9996\u5C4F\u53EA\u4FDD\u7559\u8282\u70B9\u7EC4\u6982\u89C8\u548C\u8DF3\u8F6C\u5165\u53E3\uFF0C\u4E0D\u628A\u6574\u5957\u7F16\u8F91\u6D41\u7A0B\u538B\u5728\u53D1\u5E03\u65C1\u8FB9\u3002</p>
                </div>
                <button class="button" type="button" id="node-group-create-empty">\u65B0\u5EFA\u8282\u70B9\u7EC4</button>
              </div>
              <div class="release-group-overview">
                ${U.map(([k,V])=>`
                      <div class="release-group-overview-card">
                        <span>${o(k)}</span>
                        <strong>${o(String(V||"-"))}</strong>
                      </div>
                    `).join("")}
              </div>
              <div class="release-group-callout">
                <strong>${i?"\u5F53\u524D\u6B63\u5728\u7EF4\u62A4\u9009\u4E2D\u8282\u70B9\u7EC4":"\u5EFA\u8BAE\u5148\u5EFA\u7EC4\u518D\u53D1\u7248"}</strong>
                <p>${o(i?"\u8282\u70B9\u7EC4\u53D8\u66F4\u540E\uFF0C\u540E\u7EED\u53D1\u5E03\u4F1A\u76F4\u63A5\u590D\u7528\u65B0\u7684\u8303\u56F4\uFF0C\u4E0D\u9700\u8981\u91CD\u590D\u624B\u9009\u8282\u70B9\u3002":"\u628A\u5165\u53E3\u3001\u4E2D\u8F6C\u3001\u843D\u5730\u6216\u4F9B\u5E94\u5546\u6279\u6B21\u62C6\u6210\u8282\u70B9\u7EC4\u540E\uFF0C\u53D1\u5E03\u56DE\u6EDA\u548C\u5206\u6279\u9A8C\u8BC1\u90FD\u4F1A\u66F4\u7A33\u3002")}</p>
              </div>
              <div class="ops-soft-list">
                ${e.nodeGroups.length?e.nodeGroups.slice(0,6).map(k=>`
                            <button class="ops-soft-item" type="button" data-node-group-edit="${o(k.id)}">
                              <span class="ops-soft-main">
                                <strong>${o(k.name||k.id)}</strong>
                                <span class="tiny">${Array.isArray(k.node_ids)?k.node_ids.length:0} \u53F0\u8282\u70B9</span>
                              </span>
                              <span class="${E(k.status||"active")}">${C(k.status||"active")}</span>
                            </button>
                          `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u5EFA\u8BAE\u5148\u6309\u5165\u53E3\u5730\u533A\u3001\u4E2D\u8F6C\u7528\u9014\u6216\u4F9B\u5E94\u5546\u6279\u6B21\u5206\u7EC4\u3002</div>'}
                ${e.nodeGroups.length>6?`<div class="tiny release-soft-list-foot">\u8FD8\u6709 ${o(String(e.nodeGroups.length-6))} \u4E2A\u8282\u70B9\u7EC4\u53EF\u5728\u4E0B\u65B9\u7EF4\u62A4\u533A\u67E5\u770B\u3002</div>`:""}
              </div>
            </div>
          </article>

        </aside>
      </section>

      <section class="workspace fade-up ops-release-groups-stage">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u8282\u70B9\u7EC4\u7EF4\u62A4\u533A</h3>
                <p>\u628A\u8282\u70B9\u7EC4\u53F0\u8D26\u548C\u7F16\u8F91\u5668\u653E\u5230\u72EC\u7ACB\u5DE5\u4F5C\u533A\uFF0C\u907F\u514D\u548C\u53D1\u5E03\u8BB0\u5F55\u4E89\u62A2\u9996\u5C4F\u5BBD\u5EA6\u3002</p>
              </div>
            </div>
            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u8282\u70B9\u7EC4</th><th>\u8986\u76D6\u8282\u70B9</th><th>\u88AB\u5F15\u7528\u53D1\u5E03</th><th>\u5907\u6CE8</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${j}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack">
          <article class="panel" id="node-group-form-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${i?"\u7F16\u8F91\u8282\u70B9\u7EC4":"\u65B0\u5EFA\u8282\u70B9\u7EC4"}</h3>
                  <p>${i?"\u8C03\u6574\u7EC4\u5185\u8282\u70B9\u540E\uFF0C\u540E\u7EED\u53D1\u5E03\u4F1A\u76F4\u63A5\u4F7F\u7528\u6700\u65B0\u8303\u56F4\u3002":"\u9759\u6001\u8282\u70B9\u7EC4\u5148\u591F\u7528\uFF0C\u540E\u9762\u518D\u8865\u81EA\u52A8\u89C4\u5219\u3002"} </p>
                </div>
                ${i?`<span class="pill mono">${o(i.id)}</span>`:""}
              </div>

              <form id="node-group-form" class="ops-form-grid">
                <div class="field full">
                  <label for="node-group-name">\u8282\u70B9\u7EC4\u540D\u79F0</label>
                  <input id="node-group-name" name="name" value="${o(l.name)}" placeholder="\u4F8B\u5982\uFF1A\u9999\u6E2F\u5165\u53E3 / \u65E5\u672C\u843D\u5730 / \u9700\u4E2D\u8F6C\u8282\u70B9" />
                </div>
                <div class="field full">
                  <label for="node-group-note">\u5907\u6CE8</label>
                  <textarea id="node-group-note" name="note" placeholder="\u8BB0\u5F55\u7528\u9014\u3001\u5730\u57DF\u6216\u94FE\u8DEF\u89D2\u8272\u3002">${o(l.note)}</textarea>
                </div>
                <div class="field full">
                  <label>\u8282\u70B9\u8303\u56F4</label>
                  <div class="ops-check-grid ops-node-check-grid">
                    ${e.nodes.length?e.nodes.map(k=>`
                                <label class="ops-check-card">
                                  <input
                                    type="checkbox"
                                    name="node_ids"
                                    value="${o(k.id)}"
                                    ${l.node_ids.includes(k.id)?"checked":""}
                                  />
                                  <span>
                                    <strong>${o(k.name||k.hostname||k.id)}</strong>
                                    <span class="tiny">${o(k.labels?.country||k.networking?.entry_region||"\u672A\u6807\u8BB0\u533A\u57DF")}</span>
                                  </span>
                                </label>
                              `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u7EB3\u7BA1\u8282\u70B9\uFF0C\u8282\u70B9\u7EC4\u4F1A\u5728\u63A5\u7BA1\u66F4\u591A\u673A\u5668\u540E\u53D8\u5F97\u66F4\u6709\u7528\u3002</div>'}
                  </div>
                </div>
                <div class="ops-action-row">
                  <button class="button primary" type="submit">${i?"\u4FDD\u5B58\u8282\u70B9\u7EC4":"\u521B\u5EFA\u8282\u70B9\u7EC4"}</button>
                  <button class="button" type="button" id="node-group-form-reset">\u91CD\u7F6E</button>
                  ${i?'<button class="button ghost" type="button" id="node-group-delete-current">\u5220\u9664\u5F53\u524D\u8282\u70B9\u7EC4</button>':""}
                </div>
              </form>

              ${h.groupMessage?`<div class="message ${h.groupMessage.type}">${o(h.groupMessage.text)}</div>`:""}
            </div>
          </article>
        </aside>
      </section>
    `}function R(){T==="releases"&&(r.getElementById("focus-release-builder")?.addEventListener("click",()=>{b()}),r.getElementById("focus-node-group-form")?.addEventListener("click",()=>{h.groupMessage=null,h.selectedGroupId||g(),v()}),r.getElementById("release-filter")?.addEventListener("input",i=>{h.filter=i.currentTarget.value,clearTimeout(h._filterTimer),h._filterTimer=setTimeout(()=>{g();let l=r.getElementById("release-filter");if(l){l.focus();let p=Math.min(h.filter.length,l.value.length);l.setSelectionRange(p,p)}},260)}),r.querySelectorAll("[data-release-toggle]").forEach(i=>{i.addEventListener("click",()=>{let l=i.getAttribute("data-release-toggle"),p=r.getElementById(`release-detail-${l}`);if(!p)return;let u=p.hidden;p.hidden=!u,i.textContent=u?"\u6536\u8D77":"\u9010\u8282\u70B9"})}),r.querySelectorAll("[data-release-rollback]").forEach(i=>{i.addEventListener("click",l=>{B(l.currentTarget.dataset.releaseRollback||"")})}),r.getElementById("node-group-create-empty")?.addEventListener("click",()=>{h.selectedGroupId=null,h.groupMessage=null,g(),v()}),r.querySelectorAll("[data-node-group-edit]").forEach(i=>{i.addEventListener("click",l=>{h.selectedGroupId=l.currentTarget.dataset.nodeGroupEdit||null,h.groupMessage=null,g(),v()})}),r.querySelectorAll("[data-node-group-delete]").forEach(i=>{i.addEventListener("click",l=>{N(l.currentTarget.dataset.nodeGroupDelete||"")})}),r.getElementById("node-group-form-reset")?.addEventListener("click",()=>{h.selectedGroupId=null,h.groupMessage=null,g()}),r.getElementById("node-group-delete-current")?.addEventListener("click",()=>{h.selectedGroupId&&N(h.selectedGroupId)}),r.getElementById("node-group-form")?.addEventListener("submit",async i=>{i.preventDefault();let l=i.currentTarget,p=new FormData(l),u={name:String(p.get("name")||"").trim(),type:"static",node_ids:p.getAll("node_ids").map(W=>String(W)),note:String(p.get("note")||"").trim()||null};if(!u.name){me("\u8BF7\u5148\u586B\u5199\u8282\u70B9\u7EC4\u540D\u79F0\u3002",{tone:"danger"});return}let O=!!h.selectedGroupId,K=O&&e.nodeGroups.find(W=>W.id===h.selectedGroupId)||null;try{let W=O?await f(h.selectedGroupId,u):await a(u);await I(),h.selectedGroupId=W?.id||h.selectedGroupId;let U=K?(Array.isArray(K.node_ids)?K.node_ids:[]).filter(L=>!u.node_ids.includes(L)).length:0,x=U>0&&[...X().values()].find(L=>Array.isArray(L.node_group_ids)&&L.node_group_ids.includes(h.selectedGroupId))||null;x?h.groupMessage={type:"info",text:`\u8282\u70B9\u7EC4\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u5DF2\u79FB\u9664 ${U} \u53F0\u8282\u70B9\uFF0C\u4E14\u8BE5\u7EC4\u4ECD\u88AB\u5F53\u524D\u751F\u6548\u53D1\u5E03 ${x.version||x.id} \u5F15\u7528\uFF1B\u751F\u6548\u62D3\u6251\u4E0E\u8282\u70B9\u7EC4\u4F1A\u4E0D\u4E00\u81F4\uFF0C\u5EFA\u8BAE\u5C3D\u5FEB\u91CD\u65B0\u53D1\u5E03\u3002`}:h.groupMessage={type:"success",text:O?"\u8282\u70B9\u7EC4\u5DF2\u4FDD\u5B58\u3002":"\u8282\u70B9\u7EC4\u5DF2\u521B\u5EFA\u3002"},!O&&W?.id&&(h.selectedGroupId=W.id),g(),v()}catch(W){h.groupMessage={type:"error",text:W instanceof Error?W.message:"\u4FDD\u5B58\u8282\u70B9\u7EC4\u5931\u8D25"},g(),v()}}),r.getElementById("config-release-form")?.addEventListener("submit",async i=>{i.preventDefault();let l=i.currentTarget,p=l.querySelector('button[type="submit"]');if(p?.dataset.submitting==="true")return;let u=new FormData(l),O={title:String(u.get("title")||"").trim(),profile_id:String(u.get("profile_id")||"").trim()||null,access_user_ids:u.getAll("access_user_ids").map(K=>String(K)),node_group_ids:u.getAll("node_group_ids").map(K=>String(K)),note:String(u.get("note")||"").trim()||null,operator:"console"};if(!O.title){me("\u8BF7\u5148\u586B\u5199\u53D1\u5E03\u6807\u9898\u3002",{tone:"danger"});return}if(!O.profile_id){me("\u8BF7\u5148\u9009\u62E9\u534F\u8BAE\u6A21\u677F\u3002",{tone:"danger"});return}if(!O.access_user_ids.length){me("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u63A5\u5165\u7528\u6237\u3002",{tone:"danger"});return}if(!O.node_group_ids.length){me("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u8282\u70B9\u7EC4\u3002",{tone:"danger"});return}p&&(p.dataset.submitting="true",p.disabled=!0,p.textContent="\u53D1\u5E03\u4E2D...");try{let K=await s(O);await I();let W=O.access_user_ids.length===1?O.access_user_ids[0]:null;h.releaseMessage={type:"success",text:K?.operation?.id?`\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${K.operation.id}`:"\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u7B49\u5F85\u6267\u884C\u94FE\u8DEF\u8FD4\u56DE\u3002",actionLabel:W?"\u67E5\u770B\u8BA2\u9605":null,href:W?`/access-users.html?user_id=${encodeURIComponent(W)}&share=1`:null},l.reset(),g(),b()}catch(K){h.releaseMessage={type:"error",text:K instanceof Error?K.message:"\u89E6\u53D1\u53D1\u5E03\u5931\u8D25"},g(),b()}finally{p&&(delete p.dataset.submitting,p.disabled=!1,p.textContent="\u7ACB\u5373\u53D1\u5E03")}}))}return{renderReleasesPage:M,setupReleasesPage:R}}var Ec=typeof document<"u"?document:null,Ic=typeof window<"u"?window:null;function Lc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Pc(t){return we(t?.networking?.entry_region,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646"}function Nc(t){return[...String(t||"")].reduce((e,s)=>e*31+s.charCodeAt(0)>>>0,7)}function Ac(t,e,s=1){if(!Array.isArray(t)||t.length!==2)return null;let a=Nc(e),n=a%360*Math.PI/180,r=1.1+(a%5*.24+.2)*s,o=.56+(Math.floor(a/13)%5*.12+.08)*s;return[Number((t[0]+Math.cos(n)*r).toFixed(4)),Number((t[1]+Math.sin(n)*o).toFixed(4))]}function Xs(t,e,s,a){if(!Number.isFinite(t)||t<=0||!Number.isFinite(e)||e<=0)return s;let n=Math.min(1,t/e);return s+(a-s)*n}function yo(t){let{buildRelayGroups:e,escapeHtml:s=Lc,formatRouteSummary:a,getAccessMode:n,getCountryStats:r,getNodeCountry:o,getNodeDisplayName:_,nodeTable:S,statusClassName:P,statusText:T,documentRef:I=Ec,fetchImpl:g=fetch,windowRef:w=Ic}=t,E=null,C=null,f=!1,h=!1,D=null,q=null,G=null;function Y(R,i){let l=I?.documentElement;return!l||!w?.getComputedStyle?i:w.getComputedStyle(l).getPropertyValue(R).trim()||i}function se(R,i,l){let p=String(R||"").trim(),u=p.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(u){let K=u[1],W=K.length===3?K.split("").map(y=>y+y).join(""):K,U=parseInt(W.slice(0,2),16),x=parseInt(W.slice(2,4),16),L=parseInt(W.slice(4,6),16);return`rgba(${U}, ${x}, ${L}, ${i})`}let O=p.match(/^rgba?\(([^)]+)\)$/i);if(O){let K=O[1].split(",").slice(0,3).map(W=>W.trim());if(K.length===3)return`rgba(${K.join(", ")}, ${i})`}return l}function te(){let R=Y("--cyan","#0a84ff"),i=Y("--yellow","#ff9f0a"),l=Y("--green","#30d158"),p="#f2f2f7",u="rgba(235, 235, 245, 0.62)",O="rgba(84, 84, 88, 0.5)";return{theme:"dark",textColor:p,mutedColor:u,tooltipBackground:"rgba(28, 28, 30, 0.96)",tooltipBorder:O,mapAreaColor:"#2c2c2e",mapBorderColor:O,entryColor:R,relayColor:i,countryColor:l,countryBorderColor:"rgba(235, 235, 245, 0.7)",directLineColor:se(R,.5,"rgba(10, 132, 255, 0.5)"),relayEntryLineColor:se(i,.76,"rgba(255, 159, 10, 0.76)"),relayCountryLineColor:se(l,.68,"rgba(48, 209, 88, 0.68)"),entryShadowColor:se(R,.38,"rgba(10, 132, 255, 0.38)"),relayShadowColor:se(i,.4,"rgba(255, 159, 10, 0.4)"),countryShadowColor:se(l,.28,"rgba(48, 209, 88, 0.28)")}}function X(R,i={}){let l=i.limit??6,p=i.compact??!1,{mapped:u,unmappedCount:O}=At(r(R)),K=Math.max(...u.map(U=>U.total),1),W=O>0?`<div class="country-list-more">\u53E6\u6709 ${O} \u4E2A\u5730\u57DF\u6807\u7B7E\u672A\u80FD\u8BC6\u522B\u6210\u56FD\u5BB6\uFF0C\u672A\u8BA1\u5165\u843D\u5730\u56FD\u5BB6\u3002</div>`:"";return u.length===0?'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u8282\u70B9\u5730\u57DF\u5206\u5E03\uFF0C\u5148\u5728\u8282\u70B9\u8D44\u4EA7\u91CC\u8865\u5168 region \u6216 country\u3002</div>':p?`
        <div class="country-list">
          ${u.slice(0,l).map((U,x)=>`
            <article class="country-list-row">
              <div class="country-list-rank">TOP ${x+1}</div>
              <div class="country-list-main">
                <div class="country-list-head">
                  <strong>${s(U.country)}</strong>
                  <span>${s(U.code)}</span>
                </div>
                <div class="country-list-meta">\u76F4\u8FDE ${U.direct} \xB7 \u4E2D\u8F6C ${U.relay} \xB7 ${U.providers} \u4E2A\u5382\u5546</div>
                <div class="country-bar compact"><span style="width:${Math.max(18,U.total/K*100)}%"></span></div>
              </div>
              <div class="country-list-total">${U.total}<span> \u53F0</span></div>
            </article>
          `).join("")}
          ${u.length>l?`<div class="country-list-more">\u53E6\u6709 ${u.length-l} \u4E2A\u56FD\u5BB6\u672A\u5C55\u793A\u3002</div>`:""}
          ${W}
        </div>
      `:`
      <div class="country-grid">
        ${u.slice(0,l).map((U,x)=>`
          <article class="country-card ${x===0&&!p?"featured":""}">
            <div class="country-card-head">
              <span class="country-code">${s(U.code)}</span>
              <span class="country-rank">TOP ${x+1}</span>
            </div>
            <div class="country-name">${s(U.country)}</div>
            <div class="country-total">${U.total}<span> \u53F0\u8282\u70B9</span></div>
            <div class="country-split">
              <span>\u76F4\u8FDE ${U.direct}</span>
              <span>\u4E2D\u8F6C ${U.relay}</span>
            </div>
            <div class="country-bar"><span style="width:${Math.max(18,U.total/K*100)}%"></span></div>
            <div class="country-note">${U.providers} \u4E2A\u5382\u5546 / ${U.regions} \u4E2A\u533A\u57DF\u6807\u7B7E</div>
          </article>
        `).join("")}
      </div>
      ${u.length>l?`<div class="country-list-more">\u53E6\u6709 ${u.length-l} \u4E2A\u56FD\u5BB6\u672A\u5C55\u793A\u3002</div>`:""}
      ${W}
    `}function Z(R,i="region",l="-"){return Le(R,{scope:i,style:"compact",fallback:l})}function re(R=[]){let i=e(R),l=R.filter(k=>n(k)!=="relay"),p=new Map,u=new Map,O=new Map,K=new Set,W=[],U=new Map;function x(k){let V=String(k||"").trim();V&&K.add(V)}function L(k){let V=we(k,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646",ae=`entry:${V}`,J=p.get(ae);if(J)return J;let ce=Lt(V,{scope:"entry"});ce||x(V);let F={key:ae,kind:"entry",label:V,code:ht(V,{scope:"entry"}),coord:ce,total:0,direct:0,relay:0};return p.set(ae,F),F}function y(k){let V=k.relayNode?.labels?.region||k.relayNode?.labels?.country||k.relayRegionValue||k.members[0]?.networking?.relay_region||null,ae=we(V,{scope:"region"})||V,J=`relay:${k.key}`,ce=u.get(J);if(ce)return ce;let F=ae?Lt(ae,{scope:"region"}):null;F||x(ae||k.relayLabel);let ue={key:J,kind:"relay",label:k.relayLabel,code:ae?ht(ae,{scope:"region"}):"RL",region:ae||"\u672A\u6807\u8BB0\u533A\u57DF",coord:F?Ac(F,k.key,1.18):null,total:0,direct:0,relay:0,nodeId:k.relayNode?.id||null};return u.set(J,ue),ue}function j(k){let V=we(k,{scope:"region"})||k||"\u672A\u8BC6\u522B",ae=`country:${V}`,J=O.get(ae);if(J)return J;let ce=Lt(V,{scope:"region"});ce||x(V);let F={key:ae,kind:"country",label:V,code:ht(V,{scope:"region"}),coord:ce,total:0,direct:0,relay:0};return O.set(ae,F),F}for(let k of i){let V=L(k.entryRegion),ae=y(k);V.total+=k.members.length,V.relay+=k.members.length,ae.total+=k.members.length,ae.relay+=k.members.length,V.coord&&ae.coord&&W.push({type:"relay-entry",weight:k.members.length,fromLabel:V.label,toLabel:ae.label,fromCoord:V.coord,toCoord:ae.coord,count:k.members.length});let J=new Map;for(let ce of k.members){let F=o(ce);J.set(F,(J.get(F)||0)+1)}for(let[ce,F]of J){let ue=j(ce);ue.total+=F,ue.relay+=F,ae.coord&&ue.coord&&W.push({type:"relay-country",weight:F,fromLabel:ae.label,toLabel:ue.label,fromCoord:ae.coord,toCoord:ue.coord,count:F,nodeId:ae.nodeId})}}for(let k of l){let V=Pc(k),ae=o(k),J=L(V),ce=j(ae);J.total+=1,J.direct+=1,ce.total+=1,ce.direct+=1;let F=`${J.key}:${ce.key}`,ue=U.get(F)||{type:"direct",weight:0,fromLabel:J.label,toLabel:ce.label,fromCoord:J.coord,toCoord:ce.coord,count:0};ue.weight+=1,ue.count+=1,U.set(F,ue)}for(let k of U.values())k.fromCoord&&k.toCoord&&W.push(k);return{relayGroups:i,entryPoints:[...p.values()],relayPoints:[...u.values()],countryPoints:[...O.values()],lines:W,unresolvedLabels:[...K]}}function H(R,i={}){let l=Math.max(...R.map(O=>O.weight),1),p=i.color||"rgba(125, 211, 252, 0.66)",u=i.lineType||"solid";return R.map(O=>({coords:[O.fromCoord,O.toCoord],value:O.weight,meta:O,lineStyle:{color:p,width:Number(Xs(O.weight,l,1.2,4.4).toFixed(2)),type:u,opacity:i.opacity??.74,curveness:i.curveness??.22}}))}function $(R){return R.filter(i=>Array.isArray(i.coord)).map(i=>({name:i.label,value:[...i.coord,i.total],meta:i}))}function A(R){let i=R?.data?.meta;if(!i)return"";if(i.type){let u=i.type==="direct"?"\u76F4\u8FDE\u94FE\u8DEF":i.type==="relay-entry"?"\u5165\u53E3\u5230\u4E2D\u8F6C":"\u4E2D\u8F6C\u5230\u843D\u5730";return`
        <div class="route-tooltip">
          <div class="route-tooltip-title">${s(u)}</div>
          <div class="route-tooltip-row"><span>\u8DEF\u5F84</span><strong>${s(`${i.fromLabel} -> ${i.toLabel}`)}</strong></div>
          <div class="route-tooltip-row"><span>\u627F\u8F7D</span><strong>${i.count} \u6761\u94FE\u8DEF</strong></div>
        </div>
      `}let l=i.kind==="entry"?"\u5165\u53E3\u533A\u57DF":i.kind==="relay"?"\u4E2D\u8F6C\u8282\u70B9":"\u843D\u5730\u56FD\u5BB6",p=i.kind==="entry"?`\u76F4\u8FDE ${i.direct} \xB7 \u4E2D\u8F6C ${i.relay}`:i.kind==="relay"?`${i.region} \xB7 \u627F\u8F7D ${i.relay}`:`\u76F4\u8FDE ${i.direct} \xB7 \u4E2D\u8F6C ${i.relay}`;return`
      <div class="route-tooltip">
        <div class="route-tooltip-title">${s(i.label)}</div>
        <div class="route-tooltip-row"><span>\u7C7B\u578B</span><strong>${s(l)}</strong></div>
        <div class="route-tooltip-row"><span>\u4EE3\u7801</span><strong>${s(i.code||"--")}</strong></div>
        <div class="route-tooltip-row"><span>\u8282\u70B9</span><strong>${i.total} \u53F0</strong></div>
        <div class="route-tooltip-row"><span>\u6458\u8981</span><strong>${s(p)}</strong></div>
      </div>
    `}function d(R){let i=R.lines.filter(U=>U.type==="relay-entry"),l=R.lines.filter(U=>U.type==="relay-country"),p=R.lines.filter(U=>U.type==="direct"),u=Math.max(...R.entryPoints.map(U=>U.total),1),O=Math.max(...R.relayPoints.map(U=>U.total),1),K=Math.max(...R.countryPoints.map(U=>U.total),1),W=te();return{backgroundColor:"transparent",animationDuration:700,animationDurationUpdate:400,tooltip:{trigger:"item",confine:!0,borderWidth:1,borderColor:W.tooltipBorder,backgroundColor:W.tooltipBackground,textStyle:{color:W.textColor,fontSize:12},formatter:A},geo:{map:"airport-world",roam:!0,center:[96,28],zoom:1.12,scaleLimit:{min:1,max:5},silent:!0,itemStyle:{areaColor:W.mapAreaColor,borderColor:W.mapBorderColor,borderWidth:.8},emphasis:{disabled:!0}},series:[{name:"\u76F4\u8FDE\u94FE\u8DEF",type:"lines",coordinateSystem:"geo",zlevel:1,effect:{show:!1},data:H(p,{color:W.directLineColor,lineType:"dashed",opacity:.48,curveness:.16})},{name:"\u5165\u53E3\u5230\u4E2D\u8F6C",type:"lines",coordinateSystem:"geo",zlevel:2,effect:{show:i.length>0,constantSpeed:30,trailLength:.2,symbol:"circle",symbolSize:5,color:W.relayColor},data:H(i,{color:W.relayEntryLineColor,curveness:.24})},{name:"\u4E2D\u8F6C\u5230\u843D\u5730",type:"lines",coordinateSystem:"geo",zlevel:2,effect:{show:l.length>0,constantSpeed:34,trailLength:.22,symbol:"circle",symbolSize:5,color:W.countryColor},data:H(l,{color:W.relayCountryLineColor,curveness:.24})},{name:"\u5165\u53E3\u533A\u57DF",type:"effectScatter",coordinateSystem:"geo",zlevel:4,rippleEffect:{scale:3.2,brushType:"stroke"},itemStyle:{color:W.entryColor,shadowBlur:18,shadowColor:W.entryShadowColor},symbolSize(U){return Xs(Number(U?.[2]||0),u,8,18)},data:$(R.entryPoints)},{name:"\u4E2D\u8F6C\u8282\u70B9",type:"effectScatter",coordinateSystem:"geo",zlevel:5,rippleEffect:{scale:2.6,brushType:"stroke"},itemStyle:{color:W.relayColor,shadowBlur:18,shadowColor:W.relayShadowColor},symbolSize(U){return Xs(Number(U?.[2]||0),O,10,20)},data:$(R.relayPoints)},{name:"\u843D\u5730\u56FD\u5BB6",type:"scatter",coordinateSystem:"geo",zlevel:3,itemStyle:{color:W.countryColor,borderColor:W.countryBorderColor,borderWidth:1.2,shadowBlur:12,shadowColor:W.countryShadowColor},symbolSize(U){return Xs(Number(U?.[2]||0),K,7,16)},data:$(R.countryPoints)}]}}async function c(){let R=w.echarts;return R?typeof R.getMap=="function"&&R.getMap("airport-world")?R:(G||(G=g("/vendor/echarts/world.json").then(i=>{if(!i.ok)throw new Error(`world-map-http-${i.status}`);return i.json()}).then(i=>(R.registerMap("airport-world",i),R))),G):null}function m(R){return R.unresolvedLabels.length===0?`
        <div class="route-map-callout is-success">
          <strong>\u5750\u6807\u5DF2\u5C31\u7EEA</strong>
          <span>\u5F53\u524D\u5165\u53E3\u533A\u57DF\u3001\u4E2D\u8F6C\u533A\u57DF\u548C\u843D\u5730\u56FD\u5BB6\u90FD\u80FD\u843D\u5230\u4E16\u754C\u5730\u56FE\u4E0A\u3002</span>
        </div>
      `:`
      <div class="route-map-callout is-warning">
        <strong>\u90E8\u5206\u6807\u7B7E\u6682\u672A\u843D\u56FE</strong>
        <span>${s(R.unresolvedLabels.slice(0,4).join(" / "))}${R.unresolvedLabels.length>4?" ...":""}</span>
      </div>
    `}function b(R){let i=re(R),l=i.lines.filter(L=>L.type==="relay-entry").length,p=i.lines.filter(L=>L.type==="relay-country").length,u=i.lines.filter(L=>L.type==="direct").length,{mapped:O,unmappedCount:K}=At(r(R)),W=[...i.entryPoints].sort((L,y)=>y.total-L.total),U=5,x=Math.max(0,W.length-U);return`
      <div class="route-map-shell">
        <div class="route-map-head">
          <div class="route-map-copy">
            <div class="route-map-kicker">World Routing View</div>
            <h3>\u5168\u7403\u94FE\u8DEF\u56FE</h3>
            <p>\u628A\u5165\u53E3\u533A\u57DF\u3001\u7BA1\u7406\u597D\u7684\u4E2D\u8F6C\u8282\u70B9\u548C\u843D\u5730\u56FD\u5BB6\u6295\u5230\u771F\u5B9E\u4E16\u754C\u5E95\u56FE\u4E0A\u3002\u6A59\u8272\u4EE3\u8868\u5165\u53E3\u5230\u4E2D\u8F6C\uFF0C\u7EFF\u8272\u4EE3\u8868\u4E2D\u8F6C\u5230\u843D\u5730\uFF0C\u84DD\u8272\u865A\u7EBF\u4EE3\u8868\u76F4\u8FDE\u3002\u4E09\u4E2A\u8BA1\u6570\u90FD\u662F\u5730\u70B9\u6570\uFF0C\u4E0D\u662F\u673A\u5668\u6570\u3002</p>
          </div>
          <div class="route-map-badges">
            <span class="route-map-badge is-entry">\u5165\u53E3\u533A\u57DF ${W.length}</span>
            <span class="route-map-badge is-relay">\u4E2D\u8F6C\u8282\u70B9 ${i.relayPoints.length}</span>
            <span class="route-map-badge is-country">\u843D\u5730\u56FD\u5BB6 ${O.length}</span>
            ${K>0?`<span class="route-map-badge is-unmapped">\u672A\u8BC6\u522B\u5730\u57DF ${K}</span>`:""}
          </div>
        </div>
        <div class="route-map-stage">
          <div class="route-map-canvas-wrap">
            <div class="route-world-map" id="routes-world-map" aria-label="\u5168\u7403\u94FE\u8DEF\u56FE"></div>
            <div class="route-map-overlay">
              <div class="route-map-overlay-card">
                <span>\u4E2D\u8F6C\u94FE\u8DEF</span>
                <strong>${l+p}</strong>
                <small>\u5165\u53E3\u6BB5 ${l} \xB7 \u4E0A\u6E38\u6BB5 ${p}</small>
              </div>
              <div class="route-map-overlay-card">
                <span>\u76F4\u8FDE\u94FE\u8DEF</span>
                <strong>${u}</strong>
                <small>\u4E0D\u7ECF\u8FC7\u4E2D\u8F6C\u8282\u70B9\u7684\u5165\u53E3\u5230\u843D\u5730\u94FE\u8DEF</small>
              </div>
              ${m(i)}
            </div>
          </div>
          <aside class="route-map-insights">
            <section class="route-map-sidecard">
              <header>
                <span>\u5165\u53E3\u89C2\u5BDF</span>
                <strong>\u5F53\u524D\u5165\u53E3\u533A\u57DF</strong>
              </header>
              <div class="event-list compact">
                ${i.entryPoints.length>0?W.slice(0,U).map(L=>`
                          <div class="event">
                            <strong>${s(Z(L.label,"entry"))}</strong>
                            <p>\u603B\u94FE\u8DEF ${L.total} \xB7 \u76F4\u8FDE ${L.direct} \xB7 \u4E2D\u8F6C ${L.relay}</p>
                          </div>
                        `).join(""):'<div class="event"><strong>\u6682\u65E0\u5165\u53E3\u533A\u57DF\u6570\u636E</strong><p>\u5F55\u5165\u7ECF\u4E2D\u8F6C\u8282\u70B9\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u7EDF\u8BA1\u4E0D\u540C\u5165\u53E3\u533A\u57DF\u7684\u5206\u5E03\u3002</p></div>'}
              </div>
              ${x>0?`<div class="country-list-more">\u53E6\u6709 ${x} \u4E2A\u5165\u53E3\u533A\u57DF\u672A\u5C55\u793A\u3002</div>`:""}
            </section>
            <section class="route-map-sidecard">
              <header>
                <span>\u843D\u5730\u5206\u5E03</span>
                <strong>\u56FD\u5BB6\u5BC6\u5EA6</strong>
              </header>
              ${X(R,{limit:5,compact:!0})}
            </section>
          </aside>
        </div>
        <div class="route-map-legend">
          <span><i class="swatch entry"></i>\u5165\u53E3\u533A\u57DF</span>
          <span><i class="swatch relay"></i>\u4E2D\u8F6C\u8282\u70B9</span>
          <span><i class="swatch country"></i>\u843D\u5730\u56FD\u5BB6</span>
          <span><i class="swatch line-solid relay-entry"></i>\u5165\u53E3\u5230\u4E2D\u8F6C</span>
          <span><i class="swatch line-solid relay-country"></i>\u4E2D\u8F6C\u5230\u843D\u5730</span>
          <span><i class="swatch line-dashed"></i>\u76F4\u8FDE</span>
        </div>
      </div>
    `}function v(){!E||!C||typeof E.isDisposed=="function"&&E.isDisposed()||(E.setOption(d(C),!0),E.resize())}function N(){if(q!==null)return;let R=()=>{q=null,v()};if(w?.requestAnimationFrame){q=w.requestAnimationFrame(R);return}q=w?.setTimeout?.(R,0)??null,q===null&&R()}function B(){if(h)return;let R=()=>{N()};w?.addEventListener?.("themechange",R),I?.addEventListener?.("themechange",R),!D&&w?.MutationObserver&&I?.documentElement&&(D=new w.MutationObserver(i=>{i.some(l=>l.attributeName==="data-theme")&&N()}),D.observe(I.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),h=!0}async function z(R=[]){if(!I||!w)return;let i=I.getElementById("routes-world-map");if(i){if(!w.echarts){i.innerHTML='<div class="route-map-inline-error">ECharts \u8D44\u6E90\u672A\u52A0\u8F7D\uFF0C\u5168\u7403\u94FE\u8DEF\u56FE\u6682\u65F6\u4E0D\u53EF\u7528\u3002</div>';return}try{let l=await c();if(!l){i.innerHTML='<div class="route-map-inline-error">ECharts \u521D\u59CB\u5316\u5931\u8D25\uFF0C\u65E0\u6CD5\u521B\u5EFA\u5168\u7403\u94FE\u8DEF\u56FE\u3002</div>';return}let p=re(R);E&&E.dispose(),C=p,E=l.init(i,null,{renderer:"canvas"}),E.setOption(d(p),!0),E.off("click"),E.on("click",u=>{let O=u?.data?.meta;O?.nodeId&&(w.location.href=`/node.html?id=${encodeURIComponent(O.nodeId)}`)}),f||(w.addEventListener("resize",()=>{E?.resize()}),f=!0),B()}catch(l){console.error("[routes] failed to initialize world map",l),i.innerHTML='<div class="route-map-inline-error">\u4E16\u754C\u5730\u56FE\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u91CD\u8BD5\u3002</div>'}}}function M(R){let i=R.filter(U=>n(U)==="relay"),l=R.filter(U=>n(U)!=="relay"),p=e(R),{mapped:u,unmappedCount:O}=At(r(R)),K=p.length?p.map(U=>`
            <article class="route-card">
              <div class="panel-title">
                <div>
                  <div class="route-caption">\u5165\u53E3 ${Z(U.entryRegion,"entry")}</div>
                  <h3>${s(U.relayLabel)}</h3>
                  <p>${s(U.relayRegion||"-")} \xB7 \u627F\u8F7D ${U.members.length} \u53F0\u843D\u5730\u8282\u70B9</p>
                </div>
                <div class="provider-pill">${U.relayNode?"\u5DF2\u7ED1\u5B9A\u8282\u70B9":"\u4EC5\u8BB0\u5F55\u6807\u7B7E"}</div>
              </div>
              <div class="route-flow">
                <span class="route-node route-entry">${s(Z(U.entryRegion,"entry"))}</span>
                <span class="route-arrow">\u2192</span>
                <span class="route-node route-relay">${s(U.relayLabel)}</span>
                <span class="route-arrow">\u2192</span>
                <span class="route-node route-exit">\u843D\u5730\u8282\u70B9\u96C6\u7FA4</span>
              </div>
              <div class="route-members">
                ${U.members.map(x=>`
                    <a class="route-member" href="/node.html?id=${x.id}">
                      <div class="route-member-meta">
                        <strong>${s(_(x))}</strong>
                        <span>${s(x.labels?.provider||"\u672A\u6807\u8BB0")} / ${s(Z(x.labels?.region,"region"))}</span>
                      </div>
                      <div class="route-member-extra">
                        <span class="${P(x.status)}">${T(x.status)}</span>
                        <span class="tiny">${s(x.networking?.route_note||a(x,R))}</span>
                      </div>
                    </a>
                  `).join("")}
              </div>
            </article>
          `).join(""):'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u914D\u7F6E\u201C\u7ECF\u4E2D\u8F6C\u201D\u7684\u8282\u70B9\u3002\u540E\u9762\u4F60\u5F55\u5165\u9999\u6E2F\u4E2D\u8F6C\u673A\u548C\u843D\u5730\u673A\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u5F62\u6210\u62D3\u6251\u89C6\u56FE\u3002</div>',W=i.filter(U=>!U.networking?.relay_node_id&&!U.networking?.relay_label).length;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7ECF\u4E2D\u8F6C\u8282\u70B9</div><div class="stat-value">${i.length}</div><div class="stat-foot">\u9700\u8981\u5148\u8D70\u5165\u53E3\u673A\u6216\u9999\u6E2F\u4E2D\u8F6C\u673A\uFF0C\u518D\u8FDB\u5165\u843D\u5730\u8282\u70B9\u7684\u673A\u5668\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u76F4\u8FDE\u8282\u70B9</div><div class="stat-value">${l.length}</div><div class="stat-foot">\u53EF\u76F4\u63A5\u4ECE\u5165\u53E3\u533A\u57DF\u5230\u8FBE\uFF0C\u4E0D\u4F9D\u8D56\u4E2D\u8F6C\u8DF3\u677F\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u4E2D\u8F6C\u5206\u7EC4</div><div class="stat-value">${p.length}</div><div class="stat-foot">\u6309\u4E2D\u8F6C\u673A\u5F52\u5E76\u540E\u7684\u94FE\u8DEF\u7EC4\uFF0C\u4FBF\u4E8E\u89C2\u5BDF\u5355\u70B9\u4F9D\u8D56\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F85\u8865\u5173\u7CFB</div><div class="stat-value">${W}</div><div class="stat-foot">\u5DF2\u6807\u6210\u7ECF\u4E2D\u8F6C\uFF0C\u4F46\u8FD8\u6CA1\u6709\u586B\u5199\u660E\u786E\u4E2D\u8F6C\u673A\u7684\u8282\u70B9\u3002</div></div></article>
      </section>
      <section class="panel fade-up routes-map-panel">
        <div class="panel-body">
          ${b(R)}
        </div>
      </section>
      <section class="panel fade-up" style="margin-top:18px;">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u4E2D\u8F6C\u94FE\u8DEF\u5206\u7EC4</h3>
              <p>\u6309\u4E2D\u8F6C\u673A\u805A\u5408\uFF0C\u628A\u201C\u5165\u53E3\u533A\u57DF -> \u4E2D\u8F6C\u673A -> \u843D\u5730\u8282\u70B9\u201D\u7684\u5173\u7CFB\u62C6\u5F00\u7EC6\u770B\u3002</p>
            </div>
            <div class="provider-pill">\u843D\u5730\u56FD\u5BB6 ${u.length} \u4E2A${O>0?` \xB7 \u672A\u8BC6\u522B ${O} \u4E2A`:""}</div>
          </div>
          <div class="route-topology">${K}</div>
        </div>
      </section>
      <!-- \u4F1A\u5BA1 P1 \u53BB\u91CD\uFF1A\u539F\u300C\u7ECF\u4E2D\u8F6C/\u76F4\u8FDE\u300D\u4E24\u5F20 nodeTable \u6324\u5728 auto-fit 320px \u6805\u683C\uFF0C
           \u6BCF\u683C\u90FD\u5728\u81EA\u5DF1\u9762\u677F\u91CC\u6A2A\u6EDA\uFF1B\u5408\u5E76\u4E3A\u4E00\u5F20\u5168\u5BBD\u53F0\u8D26\uFF0C\u300C\u5F52\u5C5E\u4E0E\u63A5\u5165\u300D\u5217\u5DF2\u533A\u5206\u76F4\u8FDE/\u4E2D\u8F6C -->
      <section class="panel fade-up" style="margin-top:18px;">
        <div class="panel-body">
          <div class="panel-title">
            <div><h3>\u8DEF\u7531\u6D89\u53CA\u8282\u70B9</h3><p>\u76F4\u8FDE\u4E0E\u7ECF\u4E2D\u8F6C\u5408\u5E76\u5C55\u793A\uFF1B\u4E0A\u6E38\u94FE\u8DEF\u5173\u7CFB\u89C1\u4E0A\u65B9\u300C\u4E2D\u8F6C\u94FE\u8DEF\u5206\u7EC4\u300D\uFF0C\u6216\u60AC\u6D6E\u300C\u5F52\u5C5E\u4E0E\u63A5\u5165\u300D\u5355\u5143\u683C\u67E5\u770B\u94FE\u8DEF\u6458\u8981\u3002</p></div>
            <div class="provider-pill">\u5171 ${i.length+l.length} \u53F0</div>
          </div>
          ${i.length+l.length>0?S([...i,...l]):'<div class="empty">\u5F53\u524D\u6CA1\u6709\u53C2\u4E0E\u8DEF\u7531\u7684\u8282\u70B9\u3002</div>'}
        </div>
      </section>
    `}return{renderCountryDistribution:X,renderRouteGraph:b,renderRoutesPage:M,setupRoutesPage:z}}function ho({appState:t,documentRef:e,escapeHtml:s,getOperatorDisplayName:a,platformSshStatusLabel:n,setThemePreference:r,windowRef:o}){function _(T,I="\u5DF2\u542F\u7528",g="\u672A\u542F\u7528"){return T?I:g}function S(){let T=t.operatorSession||{},I=t.platform||{},g=I.ssh_key||{},w=I.probe_scheduler||{},E=I.sing_box_distribution||{},C=a(T),f=T.authenticated?"\u5DF2\u767B\u5F55":T.enabled===!1?"\u672A\u542F\u7528\u9274\u6743":"\u4F1A\u8BDD\u5F02\u5E38";return`
      <section class="metrics-grid settings-metrics fade-up" aria-label="\u5E73\u53F0\u8BBE\u7F6E\u6982\u89C8">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u7BA1\u7406\u5458</div><div class="stat-value">${s(C)}</div><div class="stat-foot">\u63A7\u5236\u9762\u7F51\u9875\u767B\u5F55\u8EAB\u4EFD</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9274\u6743\u72B6\u6001</div><div class="stat-value">${s(f)}</div><div class="stat-foot">\u8D26\u53F7\u7531\u670D\u52A1\u5668\u73AF\u5883\u53D8\u91CF\u7BA1\u7406</div></div></article>
        <!-- \u4F1A\u5BA1 P1 \u53BB\u91CD\uFF1A\u5E73\u53F0 SSH \u72B6\u6001\u5361\u4E0E\u4E0B\u65B9\u300CSSH \u5BC6\u94A5\u300D\u8BBE\u7F6E\u884C\u540C\u9875\u91CD\u590D\uFF0C\u7559\u4FE1\u606F\u66F4\u5168\u7684\u8BBE\u7F6E\u884C -->
        <article class="panel"><div class="panel-body"><div class="stat-label">\u81EA\u52A8\u5DE1\u68C0</div><div class="stat-value">${s(_(w.enabled,"\u5DF2\u542F\u7528","\u672A\u542F\u7528"))}</div><div class="stat-foot">${s(w.running?"\u8C03\u5EA6\u5668\u6B63\u5728\u8FD0\u884C":"\u8C03\u5EA6\u5668\u5F53\u524D\u672A\u8FD0\u884C")}</div></div></article>
      </section>

      <section class="settings-grid fade-up">
        <div class="settings-column">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div><h3>\u63A7\u5236\u9762\u8D26\u53F7</h3><p>\u8FD9\u91CC\u7BA1\u7406\u7F51\u9875\u767B\u5F55\u8EAB\u4EFD\uFF1B\u8282\u70B9\u91CC\u7684 Linux/SSH \u8D26\u53F7\u8BF7\u5230\u201C\u8282\u70B9\u8D26\u53F7\u201D\u3002</p></div>
                <a class="button" href="/system-users.html">\u524D\u5F80\u8282\u70B9\u8D26\u53F7</a>
              </div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">\u5F53\u524D\u7BA1\u7406\u5458</div><div class="settings-row-value"><strong>${s(C)}</strong>\u5F53\u524D\u63A7\u5236\u9762\u4EC5\u652F\u6301\u670D\u52A1\u5668\u914D\u7F6E\u7684\u7BA1\u7406\u5458\u8EAB\u4EFD\u3002</div></div>
                <div class="settings-row"><div class="settings-row-label">\u767B\u5F55\u9274\u6743</div><div class="settings-row-value"><strong>${s(f)}</strong>\u767B\u5F55\u8D26\u53F7\u3001\u5BC6\u7801\u548C\u4F1A\u8BDD\u7B56\u7565\u7531\u670D\u52A1\u7AEF\u73AF\u5883\u914D\u7F6E\u7BA1\u7406\u3002</div></div>
                <div class="settings-row"><div class="settings-row-label">\u591A\u7BA1\u7406\u5458</div><div class="settings-row-value"><strong>\u6682\u672A\u652F\u6301</strong>\u5F53\u524D\u6CA1\u6709\u53EF\u5728\u7F51\u9875\u5185\u65B0\u589E\u540E\u53F0\u7BA1\u7406\u5458\u7684\u63A5\u53E3\u3002</div></div>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u8BBF\u95EE\u5730\u5740</h3><p>\u7528\u4E8E\u786E\u8BA4\u5F53\u524D\u63A7\u5236\u9762\u5730\u5740\u548C\u8282\u70B9\u7EB3\u7BA1\u5165\u53E3\u3002</p></div></div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">\u5F53\u524D\u8BBF\u95EE\u5730\u5740</div><div class="settings-row-value mono">${s(I.request_origin||o.location.origin)}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u8282\u70B9\u7EB3\u7BA1\u5730\u5740</div><div class="settings-row-value mono">${s(I.bootstrap_base_url||"\u672A\u914D\u7F6E")}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u5C40\u57DF\u7F51\u5730\u5740</div><div class="settings-row-value mono">${s(I.detected_lan_base_url||I.detected_lan_ipv4||"\u672A\u68C0\u6D4B\u5230")}</div></div>
              </div>
            </div>
          </article>
        </div>

        <div class="settings-column">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u7F51\u9875\u5916\u89C2</h3><p>\u4E3B\u9898\u504F\u597D\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u4E0D\u5F71\u54CD\u5176\u4ED6\u7BA1\u7406\u5458\u3002</p></div></div>
              <div class="settings-theme-options" role="radiogroup" aria-label="\u7F51\u9875\u4E3B\u9898">
                <button class="button settings-theme-option" type="button" role="radio" aria-checked="false" data-theme-preference-option="light">\u6D45\u8272</button>
                <button class="button settings-theme-option" type="button" role="radio" aria-checked="false" data-theme-preference-option="dark">\u6DF1\u8272</button>
                <button class="button settings-theme-option" type="button" role="radio" aria-checked="false" data-theme-preference-option="system">\u8DDF\u968F\u7CFB\u7EDF</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u5E73\u53F0\u80FD\u529B</h3><p>\u8FD0\u884C\u65F6\u80FD\u529B\u53EA\u8BFB\u5C55\u793A\uFF0C\u4FEE\u6539\u4ECD\u7531\u670D\u52A1\u5668\u914D\u7F6E\u5B8C\u6210\u3002</p></div></div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">SSH \u5BC6\u94A5</div><div class="settings-row-value"><strong>${s(n())}</strong>${s(g.note||"\u7528\u4E8E\u8282\u70B9\u7EB3\u7BA1\u4E0E\u8FD0\u7EF4\u8FDE\u63A5\u3002")}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u5B89\u88C5\u5305\u5206\u53D1</div><div class="settings-row-value"><strong>${s(_(E.enabled))}</strong>${s(E.mode?`\u6A21\u5F0F\uFF1A${E.mode}`:"\u5F53\u524D\u672A\u914D\u7F6E\u5206\u53D1\u6A21\u5F0F\u3002")}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u81EA\u52A8\u5DE1\u68C0</div><div class="settings-row-value"><strong>${s(_(w.enabled))}</strong>${s(w.interval_ms?`\u95F4\u9694 ${Math.round(w.interval_ms/6e4)} \u5206\u949F`:"\u5F53\u524D\u672A\u914D\u7F6E\u5DE1\u68C0\u95F4\u9694\u3002")}</div></div>
              </div>
              <p class="settings-note">\u8FD9\u4E9B\u9879\u76EE\u76EE\u524D\u6CA1\u6709\u7F51\u9875\u5199\u5165\u63A5\u53E3\uFF0C\u56E0\u6B64\u4E0D\u4F1A\u663E\u793A\u5BB9\u6613\u8BEF\u5BFC\u7684\u5F00\u5173\u6216\u4FDD\u5B58\u6309\u94AE\u3002</p>
            </div>
          </article>
        </div>
      </section>
    `}function P(){e.querySelectorAll(".settings-theme-option").forEach(T=>{T.addEventListener("click",()=>{r(T.dataset.themePreferenceOption,{documentRef:e,windowRef:o})})})}return{renderSettingsPage:S,setupSettingsPage:P}}function Mc(){return{name:"",category:"baseline",status:"active",script_name:"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F",script_body:`#!/bin/sh
set -eu

echo "hello from system template"`,tags:"",node_group_ids:[],note:""}}function Zs(){return{title:"",template_id:"",node_group_ids:[],node_ids:[],note:""}}function Bc(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function en(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function bo(t){let{appState:e,applySystemTemplate:s,createSystemTemplate:a,deleteSystemTemplate:n,documentRef:r,escapeHtml:o,formatDateTime:_,formatRelativeTime:S,page:P,refreshRuntimeData:T,renderCurrentContent:I,statusClassName:g,statusText:w,updateSystemTemplate:E,windowRef:C}=t,f={filter:"",selectedId:null,message:null,applyMessage:null,applyDraft:Zs(),queryHydrated:!1};function h(){return e.systemTemplates.find(d=>d.id===f.selectedId)||null}function D(d){return d?{name:String(d.name||""),category:String(d.category||"baseline"),status:String(d.status||"active"),script_name:String(d.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F"),script_body:String(d.script_body||""),tags:en(d.tags),node_group_ids:Array.isArray(d.node_group_ids)?d.node_group_ids:[],note:String(d.note||"")}:Mc()}function q(d){return e.systemTemplates.find(c=>c.id===d)?.name||d||"\u672A\u9009\u62E9\u6A21\u677F"}function G(d){let c=e.nodes.find(m=>m.id===d);return c?.facts?.hostname||c?.name||c?.id||d}function Y(){if(f.queryHydrated)return!1;f.queryHydrated=!0;let d=new URLSearchParams(C.location.search),c=String(d.get("node_id")||"").trim(),m=String(d.get("template_id")||"").trim(),b=!1;return c&&e.nodes.some(v=>v.id===c)&&(f.applyDraft={...f.applyDraft,node_ids:[c],node_group_ids:[]},f.applyMessage={type:"success",text:`\u5DF2\u4ECE\u8282\u70B9\u8BE6\u60C5\u5E26\u5165\u76EE\u6807\u8282\u70B9\uFF1A${G(c)}`},b=!0),m&&e.systemTemplates.some(v=>v.id===m)&&(f.applyDraft={...f.applyDraft,template_id:m},b=!0),b}function se(d=[]){return d.length?`
      <div class="ops-chip-list">
        ${d.map(c=>{let m=e.nodeGroups.find(b=>b.id===c);return`<span class="pill">${o(m?.name||c)}</span>`}).join("")}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u9ED8\u8BA4\u8282\u70B9\u7EC4</span>'}function te(d){let c=Array.isArray(d.node_group_ids)?d.node_group_ids.length:0,m=Array.isArray(d.node_ids)?d.node_ids.length:0;return`${c} \u4E2A\u8282\u70B9\u7EC4 / ${m} \u53F0\u8282\u70B9`}function X(){let d=f.filter.trim().toLowerCase();return d?e.systemTemplates.filter(c=>[c.id,c.name,c.category,c.script_name,c.note,en(c.tags)].join(" ").toLowerCase().includes(d)):e.systemTemplates}function Z(){r.getElementById("system-template-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function re(){r.getElementById("system-template-apply-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}async function H(d){if(!d)return;let c=e.systemTemplates.find(b=>b.id===d);if(!(!c||!await Ce({title:"\u5220\u9664\u7CFB\u7EDF\u6A21\u677F",message:`\u786E\u8BA4\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\u201C${c.name||c.id}\u201D\u5417\uFF1F`,danger:!0})))try{await n(d),f.selectedId=f.selectedId===d?null:f.selectedId,f.message={type:"success",text:`\u5DF2\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\uFF1A${c.name||c.id}`},f.applyDraft.template_id===d&&(f.applyDraft=Zs()),await T(),I()}catch(b){f.message={type:"error",text:b instanceof Error?b.message:"\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\u5931\u8D25"},I()}}function $(){let d=h(),c=D(d),m=X(),b=e.systemTemplates.filter(l=>l.status==="active").length,v=e.systemTemplates.filter(l=>Array.isArray(l.node_group_ids)&&l.node_group_ids.length>0).length,N=e.systemTemplateReleases.slice(0,8),B=Array.isArray(d?.node_group_ids)?d.node_group_ids.length:0,z=en(d?.tags)||"\u672A\u6253\u6807\u7B7E",M=String(d?.script_body||"").split(/\r?\n/).filter(l=>l.trim()).length,R=m.length?m.map(l=>{let p=String(l.script_body||"").split(/\r?\n/).filter(u=>u.trim()).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${o(l.name||l.id)}</span>
                    <span class="node-id mono">${o(l.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(l.category||"baseline")}</strong>
                    <span class="tiny">${o(l.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F")}</span>
                  </div>
                </td>
                <td>${se(l.node_group_ids)}</td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(String(p))} \u884C\u811A\u672C</strong>
                    <span class="tiny">${o(en(l.tags)||"\u65E0\u6807\u7B7E")}</span>
                  </div>
                </td>
                <td><span class="${g(l.status)}">${w(l.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${S(l.updated_at||l.created_at)}</strong>
                    <span class="tiny">${_(l.updated_at||l.created_at)}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-system-template-edit="${o(l.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-system-template-delete="${o(l.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7"><div class="empty">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u6A21\u677F\u3002\u5148\u6C89\u6DC0\u4E00\u4EFD\u6807\u51C6\u521D\u59CB\u5316\u811A\u672C\uFF0C\u518D\u6279\u91CF\u4E0B\u53D1\u3002</div></td>
        </tr>
      `,i=N.length?N.map(l=>`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${o(l.title||l.id)}</strong>
                  <span class="tiny">${o(l.template_name||q(l.template_id))} \xB7 ${o(te(l))}</span>
                  <span class="tiny">${o(`${Number(l.summary?.apply_summary?.success||0)} / ${Number(l.summary?.apply_summary?.total||0)}`)} \xB7 ${_(l.created_at)}</span>
                </div>
                <div class="ops-table-actions">
                  <span class="${g(l.status)}">${w(l.status)}</span>
                  ${l.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(l.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                </div>
              </article>
            `).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u8BB0\u5F55\u3002</div>';return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7CFB\u7EDF\u6A21\u677F</div><div class="stat-value">${e.systemTemplates.length}</div><div class="stat-foot">\u6C89\u6DC0\u6807\u51C6\u521D\u59CB\u5316\u3001\u7CFB\u7EDF\u57FA\u7EBF\u548C\u6279\u91CF\u8FD0\u7EF4\u811A\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${b}</div><div class="stat-foot">\u53EF\u76F4\u63A5\u53C2\u4E0E\u4E0B\u53D1\u7684\u811A\u672C\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9ED8\u8BA4\u8303\u56F4</div><div class="stat-value">${v}</div><div class="stat-foot">\u5DF2\u7ECF\u9884\u7ED1\u5B9A\u8282\u70B9\u7EC4\u7684\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6700\u8FD1\u4E0B\u53D1</div><div class="stat-value">${N.length}</div><div class="stat-foot">\u6700\u8FD1 8 \u6B21\u6A21\u677F\u6267\u884C\u8BB0\u5F55\uFF0C\u53EF\u56DE\u770B\u7EC8\u7AEF\u56DE\u663E\u3002</div></div></article>
      </section>

      <section class="workspace fade-up ops-control-stage">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u7CFB\u7EDF\u6A21\u677F\u5217\u8868</h3>
                <p>\u628A Alpine \u521D\u59CB\u5316\u3001\u5E38\u7528\u4F9D\u8D56\u3001\u786C\u5316\u52A8\u4F5C\u548C\u5E73\u53F0\u811A\u672C\u6C89\u6DC0\u6210\u7EDF\u4E00\u6A21\u677F\u3002</p>
              </div>
              <div class="ops-toolbar">
                <div class="field ops-inline-field">
                  <label for="system-template-filter">\u7B5B\u9009</label>
                  <input id="system-template-filter" value="${o(f.filter)}" placeholder="\u540D\u79F0 / \u5206\u7C7B / \u6807\u7B7E / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="system-template-create-empty">\u65B0\u5EFA\u793A\u4F8B\u6A21\u677F</button>
              </div>
            </div>

            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u6A21\u677F</th><th>\u5206\u7C7B</th><th>\u9ED8\u8BA4\u8303\u56F4</th><th>\u811A\u672C</th><th>\u72B6\u6001</th><th>\u66F4\u65B0\u65F6\u95F4</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${R}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${d?"\u5F53\u524D\u6A21\u677F":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${d?"\u5148\u786E\u8BA4\u6A21\u677F\u8BED\u4E49\u548C\u9ED8\u8BA4\u8303\u56F4\uFF0C\u518D\u8FDB\u5165\u7F16\u8F91\u6216\u4E0B\u53D1\u3002":"\u5148\u4ECE\u6A21\u677F\u5217\u8868\u91CC\u9009\u4E2D\u4E00\u4E2A\u811A\u672C\uFF0C\u6216\u8005\u76F4\u63A5\u65B0\u5EFA\u7A7A\u767D\u6A21\u677F\u3002"} </p>
                </div>
              </div>
              ${d?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u6A21\u677F</span>
                        <strong>${o(d.name||d.id)}</strong>
                        <p class="tiny">${o(d.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F")} / ${o(d.category||"baseline")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u72B6\u6001</span><strong>${w(d.status)}</strong></div>
                        <div class="kv-row"><span>\u9ED8\u8BA4\u8303\u56F4</span><strong>${o(String(B))} \u4E2A\u8282\u70B9\u7EC4</strong></div>
                        <div class="kv-row"><span>\u6807\u7B7E</span><strong>${o(z)}</strong></div>
                        <div class="kv-row"><span>\u811A\u672C\u957F\u5EA6</span><strong>${o(String(M||0))} \u884C</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u628A\u6A21\u677F\u8BED\u4E49\u62C6\u6E05\u695A</strong><p>\u521D\u59CB\u5316\u3001\u57FA\u7EBF\u3001\u52A0\u56FA\u3001\u81EA\u5B9A\u4E49\u811A\u672C\u5206\u5F00\u7EF4\u62A4\uFF0C\u540E\u7EED\u624D\u80FD\u7A33\u5B9A\u590D\u7528\u3002</p></div>
                      <div class="event"><strong>\u4E0B\u53D1\u524D\u786E\u8BA4\u9ED8\u8BA4\u8303\u56F4</strong><p>\u628A\u8282\u70B9\u7EC4\u7ED1\u5B9A\u5230\u6A21\u677F\u4E0A\uFF0C\u771F\u6B63\u6267\u884C\u65F6\u5C31\u4E0D\u9700\u8981\u91CD\u590D\u505A\u5927\u91CF\u52FE\u9009\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-system-template-form">${d?"\u7F16\u8F91\u5F53\u524D\u6A21\u677F":"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F"}</button>
                <button class="button ghost" type="button" id="focus-system-template-apply">\u53BB\u6279\u91CF\u4E0B\u53D1</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u6700\u8FD1\u4E0B\u53D1\u8BB0\u5F55</h3>
                  <p>\u5148\u770B\u6700\u8FD1 8 \u6B21\u6A21\u677F\u6267\u884C\u7ED3\u679C\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u6269\u5927\u8303\u56F4\u3002</p>
                </div>
              </div>
              <div class="ops-soft-list">${i}</div>
            </div>
          </article>
        </aside>
      </section>

      <section class="workspace fade-up ops-editor-stage">
        <article class="panel" id="system-template-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${d?"\u7F16\u8F91\u7CFB\u7EDF\u6A21\u677F":"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F"}</h3>
                <p>${d?"\u4FEE\u6539\u540E\u53EF\u518D\u6B21\u4E0B\u53D1\u8986\u76D6\u5230\u8282\u70B9\u3002":"\u5EFA\u8BAE\u5148\u628A Alpine \u521D\u59CB\u5316\u548C\u5E38\u7528\u786C\u5316\u52A8\u4F5C\u6C89\u6DC0\u6210\u6A21\u677F\u3002"} </p>
              </div>
              ${d?`<span class="pill mono">${o(d.id)}</span>`:""}
            </div>

            <form id="system-template-form" class="ops-form-grid">
              <div class="field">
                <label for="system-template-name">\u6A21\u677F\u540D\u79F0</label>
                <input id="system-template-name" name="name" value="${o(c.name)}" placeholder="\u4F8B\u5982\uFF1AAlpine \u57FA\u7EBF\u521D\u59CB\u5316" />
              </div>
              <div class="field">
                <label for="system-template-script-name">\u811A\u672C\u540D\u79F0</label>
                <input id="system-template-script-name" name="script_name" value="${o(c.script_name)}" placeholder="\u4F8B\u5982\uFF1AAlpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316" />
              </div>
              <div class="field">
                <label for="system-template-category">\u5206\u7C7B</label>
                <select id="system-template-category" name="category">
                  <option value="baseline"${c.category==="baseline"?" selected":""}>\u57FA\u7EBF</option>
                  <option value="bootstrap"${c.category==="bootstrap"?" selected":""}>\u521D\u59CB\u5316</option>
                  <option value="hardening"${c.category==="hardening"?" selected":""}>\u52A0\u56FA</option>
                  <option value="custom"${c.category==="custom"?" selected":""}>\u81EA\u5B9A\u4E49</option>
                </select>
              </div>
              <div class="field">
                <label for="system-template-status">\u72B6\u6001</label>
                <select id="system-template-status" name="status">
                  <option value="active"${c.status==="active"?" selected":""}>\u542F\u7528</option>
                  <option value="draft"${c.status==="draft"?" selected":""}>\u8349\u7A3F</option>
                  <option value="disabled"${c.status==="disabled"?" selected":""}>\u505C\u7528</option>
                </select>
              </div>
              <div class="field full">
                <label for="system-template-tags">\u6807\u7B7E</label>
                <input id="system-template-tags" name="tags" value="${o(c.tags)}" placeholder="\u4F8B\u5982\uFF1Aalpine, baseline, ssh" />
              </div>
              <div class="field full">
                <label>\u9ED8\u8BA4\u8282\u70B9\u7EC4\u8303\u56F4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(l=>`
                              <label class="ops-check-card">
                                <input type="checkbox" name="node_group_ids" value="${o(l.id)}" ${c.node_group_ids.includes(l.id)?"checked":""} />
                                <span>
                                  <strong>${o(l.name||l.id)}</strong>
                                  <span class="tiny">${Array.isArray(l.node_ids)?l.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u53EF\u4EE5\u5148\u53BB\u53D1\u5E03\u4E2D\u5FC3\u521B\u5EFA\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-template-script-body">\u811A\u672C\u5185\u5BB9</label>
                <textarea id="system-template-script-body" name="script_body" placeholder="#!/bin/sh&#10;set -eu">${o(c.script_body)}</textarea>
                <div class="ops-toolbar">
                  <button class="button ghost" type="button" id="system-template-script-check">\u68C0\u67E5\u811A\u672C</button>
                  <span class="tiny">\u7F3A shebang \u65F6\u4E0B\u53D1\u4F1A\u81EA\u52A8\u8865 <span class="mono">#!/bin/sh</span></span>
                </div>
                <pre id="system-template-script-check-output" class="system-template-script-check-output" hidden></pre>
              </div>
              <div class="field full">
                <label for="system-template-note">\u5907\u6CE8</label>
                <textarea id="system-template-note" name="note" placeholder="\u8BB0\u5F55\u6A21\u677F\u7528\u9014\u3001\u9002\u7528\u8282\u70B9\u548C\u6267\u884C\u6CE8\u610F\u4E8B\u9879\u3002">${o(c.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">${d?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u6A21\u677F"}</button>
                <button class="button" type="button" id="system-template-form-reset">\u91CD\u7F6E</button>
                ${d?'<button class="button ghost" type="button" id="system-template-delete-current">\u5220\u9664\u5F53\u524D\u6A21\u677F</button>':""}
              </div>
            </form>

            ${f.message?`<div class="message ${f.message.type}">${o(f.message.text)}</div>`:""}
          </div>
        </article>

        <article class="panel" id="system-template-apply-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u6279\u91CF\u4E0B\u53D1</h3>
                <p>\u628A\u9009\u4E2D\u7684\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u5230\u8282\u70B9\u3002\u672A\u663E\u5F0F\u9009\u62E9\u76EE\u6807\u8303\u56F4\u65F6\uFF0C\u4F1A\u56DE\u843D\u5230\u6A21\u677F\u81EA\u8EAB\u7ED1\u5B9A\u7684\u9ED8\u8BA4\u8282\u70B9\u7EC4\u3002</p>
              </div>
            </div>

            <form id="system-template-apply-form" class="ops-form-grid">
              <div class="field full">
                <label for="system-template-apply-title">\u4E0B\u53D1\u6807\u9898</label>
                <input id="system-template-apply-title" name="title" value="${o(f.applyDraft.title)}" placeholder="\u4F8B\u5982\uFF1A\u6279\u91CF\u6267\u884C Alpine \u57FA\u7EBF\u521D\u59CB\u5316" />
              </div>
              <div class="field full">
                <label for="system-template-apply-template">\u9009\u62E9\u6A21\u677F</label>
                <select id="system-template-apply-template" name="template_id">
                  <option value="">\u8BF7\u9009\u62E9\u7CFB\u7EDF\u6A21\u677F</option>
                  ${e.systemTemplates.map(l=>`<option value="${o(l.id)}"${f.applyDraft.template_id===l.id?" selected":""}>${o(l.name||l.id)} / ${o(l.category||"baseline")}</option>`).join("")}
                </select>
              </div>
              <div class="field full">
                <label>\u76EE\u6807\u8282\u70B9\u7EC4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(l=>`
                              <label class="ops-check-card">
                                <input type="checkbox" data-system-template-apply-group="true" value="${o(l.id)}" ${f.applyDraft.node_group_ids.includes(l.id)?"checked":""} />
                                <span>
                                  <strong>${o(l.name||l.id)}</strong>
                                  <span class="tiny">${Array.isArray(l.node_ids)?l.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u53EF\u76F4\u63A5\u52FE\u9009\u4E0B\u9762\u7684\u5355\u53F0\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label>\u76F4\u63A5\u8282\u70B9</label>
                <div class="ops-check-grid">
                  ${e.nodes.length?e.nodes.map(l=>`
                              <label class="ops-check-card">
                                <input type="checkbox" data-system-template-apply-node="true" value="${o(l.id)}" ${f.applyDraft.node_ids.includes(l.id)?"checked":""} />
                                <span>
                                  <strong>${o(G(l.id))}</strong>
                                  <span class="tiny">${o(l.labels?.region||"-")} / ${o((l.management?.access_mode||"direct")==="relay"?l.management?.proxy_host?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE")}</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u6CA1\u6709\u53EF\u9009\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-template-apply-note">\u5907\u6CE8</label>
                <textarea id="system-template-apply-note" name="note" placeholder="\u8BB0\u5F55\u672C\u6B21\u6267\u884C\u76EE\u7684\u3001\u56DE\u6EDA\u65B9\u5F0F\u548C\u9A8C\u6536\u6807\u51C6\u3002">${o(f.applyDraft.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">\u5F00\u59CB\u4E0B\u53D1</button>
                <button class="button" type="button" id="system-template-apply-reset">\u91CD\u7F6E\u9009\u62E9</button>
              </div>
            </form>

            ${f.applyMessage?`<div class="message ${f.applyMessage.type}">${o(f.applyMessage.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function A(){if(P==="system-templates"){if(Y()){I(),re();return}r.getElementById("focus-system-template-form")?.addEventListener("click",()=>{f.selectedId=null,f.message=null,I(),Z()}),r.getElementById("focus-system-template-apply")?.addEventListener("click",()=>{f.applyMessage=null,I(),re()}),r.getElementById("system-template-filter")?.addEventListener("input",d=>{f.filter=d.currentTarget.value,I()}),r.getElementById("system-template-create-empty")?.addEventListener("click",()=>{f.selectedId=null,f.message=null,I(),Z()}),r.getElementById("system-template-form-reset")?.addEventListener("click",()=>{f.selectedId=null,f.message=null,I()}),r.getElementById("system-template-script-check")?.addEventListener("click",()=>{let d=r.getElementById("system-template-script-body")?.value||"",c=r.getElementById("system-template-script-check-output");if(!c)return;let m=String(d).trim(),b=[],v=[];m?(/^#!/.test(m)||v.push("\u7F3A\u5C11 shebang \u884C\uFF0C\u4E0B\u53D1\u65F6\u4F1A\u81EA\u52A8\u4EE5 #!/bin/sh \u5F00\u5934\u3002"),m.split(`
`).length<2&&v.push("\u811A\u672C\u53EA\u6709\u4E00\u884C\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u5B8C\u6574\u3002"),/\r\n/.test(d)&&v.push("\u5305\u542B CRLF \u6362\u884C\uFF0C\u5EFA\u8BAE\u7EDF\u4E00\u4E3A LF\u3002"),(m.includes("replace_me")||m.includes("PANEL_TOKEN="))&&b.push("\u811A\u672C\u91CC\u4ECD\u5305\u542B replace_me / PANEL_TOKEN \u5360\u4F4D\u7B26\uFF0C\u4E0B\u53D1\u5230\u771F\u5B9E\u8282\u70B9\u524D\u5FC5\u987B\u66FF\u6362\u3002")):b.push("\u811A\u672C\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u4FDD\u5B58\u524D\u9700\u8981\u586B\u5199\u3002");let N=[`\u68C0\u67E5\u7ED3\u679C\uFF1A\u5171 ${m?m.split(`
`).length:0} \u884C`];b.length?(N.push(`\u53D1\u73B0 ${b.length} \u4E2A\u95EE\u9898\uFF1A`),b.forEach(B=>N.push(`- ${B}`))):N.push("\u672A\u53D1\u73B0\u660E\u663E\u95EE\u9898\u3002"),v.forEach(B=>N.push(`- \u63D0\u793A\uFF1A${B}`)),c.textContent=N.join(`
`),c.classList.toggle("is-error",b.length>0),c.hidden=!1}),r.querySelectorAll("[data-system-template-edit]").forEach(d=>{d.addEventListener("click",c=>{let m=c.currentTarget.dataset.systemTemplateEdit||null;f.selectedId=m,f.message=null,m&&(f.applyDraft={...f.applyDraft,template_id:m}),I(),Z()})}),r.querySelectorAll("[data-system-template-delete]").forEach(d=>{d.addEventListener("click",c=>{H(c.currentTarget.dataset.systemTemplateDelete||"")})}),r.getElementById("system-template-delete-current")?.addEventListener("click",()=>{f.selectedId&&H(f.selectedId)}),r.getElementById("system-template-form")?.addEventListener("submit",async d=>{d.preventDefault();let c=d.currentTarget,m=c.querySelector('button[type="submit"]');if(m?.dataset.submitting==="true")return;let b=new FormData(c),v={name:String(b.get("name")||"").trim(),category:String(b.get("category")||"baseline").trim()||"baseline",status:String(b.get("status")||"active").trim()||"active",script_name:String(b.get("script_name")||"").trim()||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F",script_body:String(b.get("script_body")||"").trim(),tags:Bc(b.get("tags")),node_group_ids:b.getAll("node_group_ids").map(B=>String(B)),note:String(b.get("note")||"").trim()||null};if(!v.name){me("\u8BF7\u5148\u586B\u5199\u7CFB\u7EDF\u6A21\u677F\u540D\u79F0\u3002",{tone:"warn"});return}if(!v.script_body){me("\u8BF7\u5148\u586B\u5199\u811A\u672C\u5185\u5BB9\u3002",{tone:"warn"});return}let N=!!f.selectedId;m&&(m.dataset.submitting="true",m.disabled=!0,m.textContent="\u4FDD\u5B58\u4E2D...");try{let B=N?await E(f.selectedId,v):await a(v);f.message={type:"success",text:N?"\u7CFB\u7EDF\u6A21\u677F\u5DF2\u4FDD\u5B58\u3002":"\u7CFB\u7EDF\u6A21\u677F\u5DF2\u521B\u5EFA\u3002"},await T(),B?.id&&(f.selectedId=B.id,f.applyDraft={...f.applyDraft,template_id:f.applyDraft.template_id||B.id}),I(),Z()}catch(B){f.message={type:"error",text:B instanceof Error?B.message:"\u4FDD\u5B58\u7CFB\u7EDF\u6A21\u677F\u5931\u8D25"},I(),Z()}finally{m&&(delete m.dataset.submitting,m.disabled=!1,m.textContent=N?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u6A21\u677F")}}),r.getElementById("system-template-apply-title")?.addEventListener("input",d=>{f.applyDraft={...f.applyDraft,title:d.currentTarget.value}}),r.getElementById("system-template-apply-template")?.addEventListener("change",d=>{f.applyDraft={...f.applyDraft,template_id:d.currentTarget.value}}),r.getElementById("system-template-apply-note")?.addEventListener("input",d=>{f.applyDraft={...f.applyDraft,note:d.currentTarget.value}}),r.querySelectorAll("[data-system-template-apply-group]").forEach(d=>{d.addEventListener("change",c=>{let m=c.currentTarget.value;f.applyDraft={...f.applyDraft,node_group_ids:c.currentTarget.checked?[...new Set([...f.applyDraft.node_group_ids,m])]:f.applyDraft.node_group_ids.filter(b=>b!==m)}})}),r.querySelectorAll("[data-system-template-apply-node]").forEach(d=>{d.addEventListener("change",c=>{let m=c.currentTarget.value;f.applyDraft={...f.applyDraft,node_ids:c.currentTarget.checked?[...new Set([...f.applyDraft.node_ids,m])]:f.applyDraft.node_ids.filter(b=>b!==m)}})}),r.getElementById("system-template-apply-reset")?.addEventListener("click",()=>{f.applyDraft=Zs(),f.applyMessage=null,I(),re()}),r.getElementById("system-template-apply-form")?.addEventListener("submit",async d=>{d.preventDefault();let m=d.currentTarget.querySelector('button[type="submit"]');if(m?.dataset.submitting==="true")return;let b={title:f.applyDraft.title.trim()||null,template_id:f.applyDraft.template_id,node_group_ids:f.applyDraft.node_group_ids,node_ids:f.applyDraft.node_ids,note:f.applyDraft.note.trim()||null};if(!b.template_id){me("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u7CFB\u7EDF\u6A21\u677F\u3002",{tone:"warn"});return}m&&(m.dataset.submitting="true",m.disabled=!0,m.textContent="\u4E0B\u53D1\u4E2D...");try{let v=await s(b);f.applyMessage={type:"success",text:v?.operation?.id?`\u7CFB\u7EDF\u6A21\u677F\u5DF2\u5F00\u59CB\u4E0B\u53D1\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${v.operation.id}`:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u4EFB\u52A1\u5DF2\u521B\u5EFA\u3002"},f.applyDraft={...Zs(),template_id:b.template_id},await T(),I(),re()}catch(v){f.applyMessage={type:"error",text:v instanceof Error?v.message:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u5931\u8D25"},I(),re()}finally{m&&(delete m.dataset.submitting,m.disabled=!1,m.textContent="\u5F00\u59CB\u4E0B\u53D1")}})}}return{renderSystemTemplatesPage:$,setupSystemTemplatesPage:A}}function Rc(){return{name:"",username:"",uid:"",groups:"",sudo_enabled:!1,shell:"/bin/sh",home_dir:"",ssh_authorized_keys:"",status:"active",node_group_ids:[],note:""}}function ka(){return{title:"",system_user_ids:[],node_group_ids:[],node_ids:[],note:""}}function Oc(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function Dc(t){return[...new Set(String(t||"").split(/\r?\n/).map(e=>e.trim()).filter(Boolean))]}function tn(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function _o(t){return Array.isArray(t)?t.filter(Boolean).join(`
`):""}function $o(t){let{appState:e,applySystemUsers:s,createSystemUser:a,deleteSystemUser:n,documentRef:r,escapeHtml:o,formatDateTime:_,formatRelativeTime:S,page:P,refreshRuntimeData:T,renderCurrentContent:I,statusClassName:g,statusText:w,updateSystemUser:E,windowRef:C}=t,f={filter:"",selectedId:null,message:null,applyMessage:null,applyDraft:ka()};function h(){return e.systemUsers.find(c=>c.id===f.selectedId)||null}function D(c){return c?{name:String(c.name||""),username:String(c.username||""),uid:Number.isInteger(c.uid)?String(c.uid):"",groups:tn(c.groups),sudo_enabled:!!c.sudo_enabled,shell:String(c.shell||"/bin/sh"),home_dir:String(c.home_dir||""),ssh_authorized_keys:_o(c.ssh_authorized_keys),status:String(c.status||"active"),node_group_ids:Array.isArray(c.node_group_ids)?c.node_group_ids:[],note:String(c.note||"")}:Rc()}function q(){let c=f.filter.trim().toLowerCase();return c?e.systemUsers.filter(m=>[m.id,m.name,m.username,tn(m.groups),_o(m.ssh_authorized_keys),m.note].join(" ").toLowerCase().includes(c)):e.systemUsers}function G(c){return e.nodeGroups.find(m=>m.id===c)?.name||c}function Y(c){let m=e.nodes.find(b=>b.id===c);return m?.facts?.hostname||m?.name||m?.id||c}function se(c=[]){return c.length?`
      <div class="ops-chip-list">
        ${c.slice(0,3).map(m=>`<span class="pill">${o(G(m))}</span>`).join("")}
        ${c.length>3?`<span class="pill">+${c.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u9ED8\u8BA4\u8282\u70B9\u7EC4</span>'}function te(c){let m=Array.isArray(c?.node_group_ids)?c.node_group_ids.length:0,b=Array.isArray(c?.node_ids)?c.node_ids.length:0;return`${m} \u4E2A\u8282\u70B9\u7EC4 / ${b} \u53F0\u8282\u70B9`}function X(){r.getElementById("system-user-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function Z(){r.getElementById("system-user-apply-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function re(c,m){f.applyDraft={...f.applyDraft,[c]:m}}function H(c,m,b){let v=new Set(Array.isArray(f.applyDraft[c])?f.applyDraft[c]:[]);b?v.add(m):v.delete(m),re(c,[...v])}async function $(c){let m=e.systemUsers.find(v=>v.id===c);if(!(!m||!await Ce({title:"\u5220\u9664\u8282\u70B9\u8D26\u53F7",message:`\u786E\u8BA4\u5220\u9664\u8282\u70B9\u8D26\u53F7\u201C${m.name||m.username||m.id}\u201D\u5417\uFF1F`,danger:!0})))try{await n(m.id),f.selectedId===m.id&&(f.selectedId=null),f.message={type:"success",text:`\u5DF2\u5220\u9664\u8282\u70B9\u8D26\u53F7\uFF1A${m.name||m.username||m.id}`},f.applyDraft={...f.applyDraft,system_user_ids:f.applyDraft.system_user_ids.filter(v=>v!==m.id)},await T(),I()}catch(v){f.message={type:"error",text:v instanceof Error?v.message:"\u5220\u9664\u8282\u70B9\u8D26\u53F7\u5931\u8D25"},I()}}function A(){let c=h(),m=D(c),b=q(),v=e.systemUsers.filter(u=>u.status==="active").length,N=e.systemUsers.filter(u=>u.sudo_enabled).length,B=e.systemUsers.filter(u=>Array.isArray(u.ssh_authorized_keys)&&u.ssh_authorized_keys.length>0).length,z=(c?e.systemUserReleases.filter(u=>Array.isArray(u.system_user_ids)&&u.system_user_ids.includes(c.id)):e.systemUserReleases).slice(0,8),M=Array.isArray(c?.ssh_authorized_keys)?c.ssh_authorized_keys.length:0,R=tn(c?.groups)||"\u65E0\u9644\u52A0\u7EC4",i=Array.isArray(c?.node_group_ids)?c.node_group_ids.length:0,l=b.length?b.map(u=>{let O=Array.isArray(u.ssh_authorized_keys)?u.ssh_authorized_keys.length:0;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${o(u.name||u.username||u.id)}</span>
                    <span class="node-id mono">${o(u.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong class="mono">${o(u.username||"-")}</strong>
                    <span class="tiny">${o(u.shell||"/bin/sh")} / ${u.uid?`UID ${o(String(u.uid))}`:"\u81EA\u52A8 UID"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(tn(u.groups)||"\u65E0\u9644\u52A0\u7EC4")}</strong>
                    <span class="tiny">${u.sudo_enabled?"\u81EA\u52A8 sudo":"\u4E0D\u9644\u5E26 sudo"}</span>
                  </div>
                </td>
                <td>${se(u.node_group_ids)}</td>
                <td><span class="${g(u.status)}">${w(u.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${o(String(O))} \u628A\u5BC6\u94A5</strong>
                    <span class="tiny">${u.updated_at?`\u66F4\u65B0\u4E8E ${S(u.updated_at)}`:"\u6682\u65E0\u66F4\u65B0\u8BB0\u5F55"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-system-user-edit="${o(u.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-system-user-delete="${o(u.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">${e.systemUsers.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9\u8D26\u53F7\u3002":"\u8FD8\u6CA1\u6709\u8282\u70B9\u8D26\u53F7\u3002\u5148\u5EFA\u4E00\u4E2A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\uFF0C\u518D\u6279\u91CF\u4E0B\u53D1\u5230\u8282\u70B9\u3002"}</div>
          </td>
        </tr>
      `,p=z.length?z.map(u=>`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${o(u.title||u.id)}</strong>
                  <span class="tiny">${o(String(u.summary?.system_user_count||0))} \u4E2A\u8282\u70B9\u8D26\u53F7 \xB7 ${o(te(u))}</span>
                  <span class="tiny">${o(`${Number(u.summary?.apply_summary?.success||0)} / ${Number(u.summary?.apply_summary?.total||0)}`)} \xB7 ${_(u.created_at)}</span>
                </div>
                <div class="ops-table-actions">
                  <span class="${g(u.status)}">${w(u.status)}</span>
                  ${u.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(u.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                </div>
              </article>
            `).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u8282\u70B9\u8D26\u53F7\u4E0B\u53D1\u8BB0\u5F55\u3002\u521B\u5EFA\u8D26\u53F7\u540E\u5C31\u53EF\u4EE5\u76F4\u63A5\u6279\u91CF\u5E94\u7528\u5230\u8282\u70B9\u3002</div>';return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u8282\u70B9\u8D26\u53F7</div><div class="stat-value">${e.systemUsers.length}</div><div class="stat-foot">\u8FD9\u91CC\u7BA1\u7406\u8282\u70B9\u5185\u7684 Linux/SSH \u8D26\u53F7\uFF0C\u4E0D\u662F\u7F51\u9875\u767B\u5F55\u7BA1\u7406\u5458\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${v}</div><div class="stat-foot">\u72B6\u6001\u53EF\u76F4\u63A5\u53C2\u4E0E\u6279\u91CF\u4E0B\u53D1\u7684\u8D26\u53F7\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9644\u5E26 sudo</div><div class="stat-value">${N}</div><div class="stat-foot">\u5E73\u53F0\u4F1A\u6309\u9700\u8865\u9F50 sudo \u5E76\u5199\u5165\u514D\u5BC6\u89C4\u5219\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u5E26\u5BC6\u94A5</div><div class="stat-value">${B}</div><div class="stat-foot">\u81F3\u5C11\u914D\u7F6E\u8FC7\u4E00\u628A SSH \u516C\u94A5\u7684\u7CFB\u7EDF\u8D26\u53F7\u6570\u3002</div></div></article>
      </section>

      <section class="workspace fade-up ops-control-stage">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u8282\u70B9\u8D26\u53F7\u5217\u8868</h3>
                <p>\u7EDF\u4E00\u7EF4\u62A4 SSH \u767B\u5F55\u8D26\u53F7\u3001\u9644\u52A0\u7EC4\u3001sudo \u548C\u9ED8\u8BA4\u6295\u653E\u8303\u56F4\uFF0C\u907F\u514D\u6BCF\u53F0\u8282\u70B9\u624B\u5DE5\u5EFA\u53F7\u3002</p>
              </div>
              <div class="ops-toolbar">
                <div class="field ops-inline-field">
                  <label for="system-user-filter">\u7B5B\u9009</label>
                  <input id="system-user-filter" value="${o(f.filter)}" placeholder="\u540D\u79F0 / \u7528\u6237\u540D / \u5206\u7EC4 / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="system-user-create-empty">\u65B0\u5EFA\u7A7A\u767D\u8282\u70B9\u8D26\u53F7</button>
              </div>
            </div>

            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u8282\u70B9\u8D26\u53F7</th><th>\u8D26\u53F7</th><th>\u6743\u9650\u4E0E\u5206\u7EC4</th><th>\u9ED8\u8BA4\u8303\u56F4</th><th>\u72B6\u6001</th><th>SSH</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${l}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${c?"\u5F53\u524D\u7126\u70B9":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${c?"\u5148\u786E\u8BA4\u8D26\u53F7\u8BED\u4E49\u548C\u8303\u56F4\uFF0C\u518D\u8FDB\u5165\u7F16\u8F91\u6216\u6279\u91CF\u4E0B\u53D1\u3002":"\u5148\u4ECE\u5217\u8868\u91CC\u9009\u4E2D\u4E00\u4E2A\u8D26\u53F7\uFF0C\u6216\u8005\u76F4\u63A5\u521B\u5EFA\u65B0\u7684\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u3002"}</p>
                </div>
              </div>
              ${c?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u8D26\u53F7</span>
                        <strong>${o(c.name||c.username||c.id)}</strong>
                        <p class="tiny mono">${o(c.username||"-")} / ${o(c.shell||"/bin/sh")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u72B6\u6001</span><strong>${w(c.status)}</strong></div>
                        <div class="kv-row"><span>\u9644\u52A0\u5206\u7EC4</span><strong>${o(R)}</strong></div>
                        <div class="kv-row"><span>SSH \u516C\u94A5</span><strong>${o(String(M))} \u628A</strong></div>
                        <div class="kv-row"><span>\u9ED8\u8BA4\u8303\u56F4</span><strong>${o(String(i))} \u4E2A\u8282\u70B9\u7EC4</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u5B9A\u4E49\u8D26\u53F7\u8BED\u4E49</strong><p>\u628A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u3001\u53EA\u8BFB\u8D26\u53F7\u3001\u4E34\u65F6\u5E94\u6025\u8D26\u53F7\u62C6\u5F00\uFF0C\u4E0D\u8981\u628A\u6240\u6709\u8282\u70B9\u90FD\u6DF7\u6210\u4E00\u4E2A root \u5165\u53E3\u3002</p></div>
                      <div class="event"><strong>\u628A\u9ED8\u8BA4\u8303\u56F4\u63D0\u524D\u5EFA\u597D</strong><p>\u628A\u5E38\u7528\u8282\u70B9\u7EC4\u548C\u8282\u70B9\u8D26\u53F7\u7ED1\u5B9A\uFF0C\u540E\u7EED\u4E0B\u53D1\u65F6\u5C31\u4E0D\u7528\u6BCF\u6B21\u91CD\u65B0\u52FE\u9009\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-system-user-form">${c?"\u7F16\u8F91\u5F53\u524D\u8D26\u53F7":"\u65B0\u5EFA\u8282\u70B9\u8D26\u53F7"}</button>
                <button class="button ghost" type="button" id="focus-system-user-apply">\u53BB\u6279\u91CF\u4E0B\u53D1</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>\u6700\u8FD1\u4E0B\u53D1\u8BB0\u5F55</h3>
                  <p>\u5148\u770B\u6700\u8FD1 8 \u6B21\u771F\u5B9E\u843D\u5730\u7ED3\u679C\uFF0C\u65B9\u4FBF\u56DE\u653E\u8282\u70B9\u56DE\u663E\u3002</p>
                </div>
              </div>
              <div class="ops-soft-list">${p}</div>
            </div>
          </article>
        </aside>
      </section>

      <section class="workspace fade-up ops-editor-stage">
        <article class="panel" id="system-user-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${c?"\u7F16\u8F91\u8282\u70B9\u8D26\u53F7":"\u65B0\u5EFA\u8282\u70B9\u8D26\u53F7"}</h3>
                <p>${c?"\u4FEE\u6539\u540E\u53EF\u76F4\u63A5\u518D\u6B21\u6279\u91CF\u4E0B\u53D1\u8986\u76D6\u5230\u8282\u70B9\u3002":"\u5EFA\u8BAE\u5148\u4ECE\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u5F00\u59CB\uFF0C\u4F8B\u5982 vell\u3002"} </p>
              </div>
              ${c?`<span class="pill mono">${o(c.id)}</span>`:""}
            </div>

            <form id="system-user-form" class="ops-form-grid">
              <div class="field">
                <label for="system-user-name">\u663E\u793A\u540D\u79F0</label>
                <input id="system-user-name" name="name" value="${o(m.name)}" placeholder="\u4F8B\u5982\uFF1A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7" />
              </div>
              <div class="field">
                <label for="system-user-username">\u7528\u6237\u540D</label>
                <input id="system-user-username" name="username" value="${o(m.username)}" placeholder="\u4F8B\u5982\uFF1Avell" />
              </div>
              <div class="field">
                <label for="system-user-status">\u72B6\u6001</label>
                <select id="system-user-status" name="status">
                  <option value="active"${m.status==="active"?" selected":""}>\u542F\u7528</option>
                  <option value="disabled"${m.status==="disabled"?" selected":""}>\u505C\u7528\u5E76\u9501\u5B9A</option>
                </select>
              </div>
              <div class="field">
                <label for="system-user-uid">UID</label>
                <input id="system-user-uid" name="uid" type="number" min="1" value="${o(m.uid)}" placeholder="\u7559\u7A7A\u5219\u81EA\u52A8\u5206\u914D" />
              </div>
              <div class="field">
                <label for="system-user-shell">Shell</label>
                <input id="system-user-shell" name="shell" value="${o(m.shell)}" placeholder="/bin/sh" />
              </div>
              <div class="field">
                <label for="system-user-home-dir">Home \u76EE\u5F55</label>
                <input id="system-user-home-dir" name="home_dir" value="${o(m.home_dir)}" placeholder="\u4F8B\u5982\uFF1A/home/vell" />
              </div>
              <div class="field full">
                <label for="system-user-groups">\u9644\u52A0\u7528\u6237\u7EC4</label>
                <input id="system-user-groups" name="groups" value="${o(m.groups)}" placeholder="\u4F8B\u5982\uFF1Awheel, docker" />
              </div>
              <div class="field full">
                <label class="checkbox-row">
                  <input id="system-user-sudo-enabled" name="sudo_enabled" type="checkbox"${m.sudo_enabled?" checked":""} />
                  <span>\u542F\u7528 sudo\uFF08\u5E73\u53F0\u4F1A\u6309\u9700\u8865\u9F50 sudo \u5305\u5E76\u5199\u5165\u89C4\u5219\uFF09</span>
                </label>
              </div>
              <div class="field full">
                <label>\u9ED8\u8BA4\u8282\u70B9\u7EC4\u8303\u56F4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(u=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  name="node_group_ids"
                                  value="${o(u.id)}"
                                  ${m.node_group_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${o(u.name||u.id)}</strong>
                                  <span class="tiny">${Array.isArray(u.node_ids)?u.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\u3002\u53EF\u4EE5\u5148\u5230\u53D1\u5E03\u4E2D\u5FC3\u521B\u5EFA\u8282\u70B9\u7EC4\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-user-ssh-authorized-keys">SSH \u516C\u94A5\uFF08\u6BCF\u884C\u4E00\u628A\uFF09</label>
                <textarea id="system-user-ssh-authorized-keys" name="ssh_authorized_keys" placeholder="ssh-ed25519 AAAA...">${o(m.ssh_authorized_keys)}</textarea>
              </div>
              <div class="field full">
                <label for="system-user-note">\u5907\u6CE8</label>
                <textarea id="system-user-note" name="note" placeholder="\u8BB0\u5F55\u8D26\u53F7\u7528\u9014\u3001\u9002\u7528\u8303\u56F4\u548C\u98CE\u63A7\u8BF4\u660E\u3002">${o(m.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">${c?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u8282\u70B9\u8D26\u53F7"}</button>
                <button class="button" type="button" id="system-user-form-reset">\u91CD\u7F6E</button>
                ${c?'<button class="button ghost" type="button" id="system-user-delete-current">\u5220\u9664\u5F53\u524D\u7528\u6237</button>':""}
              </div>
            </form>

            ${f.message?`<div class="message ${f.message.type}">${o(f.message.text)}</div>`:""}
          </div>
        </article>

        <article class="panel" id="system-user-apply-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u6279\u91CF\u4E0B\u53D1</h3>
                <p>\u628A\u8282\u70B9\u8D26\u53F7\u914D\u7F6E\u6279\u91CF\u5199\u5230\u8282\u70B9\u3002\u672A\u663E\u5F0F\u9009\u62E9\u8282\u70B9\u65F6\uFF0C\u4F1A\u56DE\u843D\u5230\u8D26\u53F7\u81EA\u8EAB\u7ED1\u5B9A\u7684\u9ED8\u8BA4\u8282\u70B9\u7EC4\u3002</p>
              </div>
            </div>

            <form id="system-user-apply-form" class="ops-form-grid">
              <div class="field full">
                <label for="system-user-apply-title">\u4E0B\u53D1\u6807\u9898</label>
                <input id="system-user-apply-title" name="title" value="${o(f.applyDraft.title)}" placeholder="\u4F8B\u5982\uFF1A\u7EDF\u4E00\u4E0B\u53D1 vell \u8FD0\u7EF4\u8D26\u53F7" />
              </div>
              <div class="field full">
                <label>\u9009\u62E9\u8282\u70B9\u8D26\u53F7</label>
                <div class="ops-check-grid">
                  ${e.systemUsers.length?e.systemUsers.map(u=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-user="true"
                                  value="${o(u.id)}"
                                  ${f.applyDraft.system_user_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${o(u.name||u.username||u.id)}</strong>
                                  <span class="tiny mono">${o(u.username||"-")}</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u8D26\u53F7\uFF0C\u5148\u5728\u4E0A\u65B9\u521B\u5EFA\u4E00\u4E2A\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label>\u76EE\u6807\u8282\u70B9\u7EC4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(u=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-group="true"
                                  value="${o(u.id)}"
                                  ${f.applyDraft.node_group_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${o(u.name||u.id)}</strong>
                                  <span class="tiny">${Array.isArray(u.node_ids)?u.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u53EF\u76F4\u63A5\u52FE\u9009\u4E0B\u9762\u7684\u5355\u53F0\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label>\u76F4\u63A5\u8282\u70B9</label>
                <div class="ops-check-grid">
                  ${e.nodes.length?e.nodes.map(u=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-node="true"
                                  value="${o(u.id)}"
                                  ${f.applyDraft.node_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${o(Y(u.id))}</strong>
                                  <span class="tiny">${o(u.labels?.region||"-")} / ${o((u.management?.access_mode||"direct")==="relay"?u.management?.proxy_host?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE")}</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u6CA1\u6709\u53EF\u9009\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-user-apply-note">\u5907\u6CE8</label>
                <textarea id="system-user-apply-note" name="note" placeholder="\u8BB0\u5F55\u672C\u6B21\u8D26\u53F7\u8C03\u6574\u3001\u76EE\u6807\u8303\u56F4\u548C\u9A8C\u8BC1\u65B9\u5F0F\u3002">${o(f.applyDraft.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">\u5F00\u59CB\u4E0B\u53D1</button>
                <button class="button" type="button" id="system-user-apply-reset">\u91CD\u7F6E\u9009\u62E9</button>
              </div>
            </form>

            ${f.applyMessage?`<div class="message ${f.applyMessage.type}">${o(f.applyMessage.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function d(){P==="system-users"&&(r.getElementById("focus-system-user-form")?.addEventListener("click",()=>{f.selectedId=null,f.message=null,I(),X()}),r.getElementById("focus-system-user-apply")?.addEventListener("click",()=>{f.applyMessage=null,I(),Z()}),r.getElementById("system-user-filter")?.addEventListener("input",c=>{f.filter=c.currentTarget.value,I()}),r.getElementById("system-user-create-empty")?.addEventListener("click",()=>{f.selectedId=null,f.message=null,I(),X()}),r.getElementById("system-user-form-reset")?.addEventListener("click",()=>{f.selectedId=null,f.message=null,I()}),r.querySelectorAll("[data-system-user-edit]").forEach(c=>{c.addEventListener("click",m=>{let b=m.currentTarget.dataset.systemUserEdit||null;f.selectedId=b,f.message=null,b&&(f.applyDraft={...f.applyDraft,system_user_ids:[b]}),I(),X()})}),r.querySelectorAll("[data-system-user-delete]").forEach(c=>{c.addEventListener("click",m=>{$(m.currentTarget.dataset.systemUserDelete||"")})}),r.getElementById("system-user-delete-current")?.addEventListener("click",()=>{f.selectedId&&$(f.selectedId)}),r.getElementById("system-user-form")?.addEventListener("submit",async c=>{c.preventDefault();let m=c.currentTarget,b=m.querySelector('button[type="submit"]');if(b?.dataset.submitting==="true")return;let v=new FormData(m),N={name:String(v.get("name")||"").trim(),username:String(v.get("username")||"").trim(),uid:String(v.get("uid")||"").trim()?Number.parseInt(String(v.get("uid")).trim(),10):null,groups:Oc(v.get("groups")),sudo_enabled:v.get("sudo_enabled")==="on",shell:String(v.get("shell")||"").trim()||"/bin/sh",home_dir:String(v.get("home_dir")||"").trim()||null,ssh_authorized_keys:Dc(v.get("ssh_authorized_keys")),status:String(v.get("status")||"active").trim()||"active",node_group_ids:v.getAll("node_group_ids").map(z=>String(z)),note:String(v.get("note")||"").trim()||null};if(!N.name){me("\u8BF7\u5148\u586B\u5199\u8282\u70B9\u8D26\u53F7\u540D\u79F0\u3002",{tone:"warn"});return}if(!N.username){me("\u8BF7\u5148\u586B\u5199 Linux \u7528\u6237\u540D\u3002",{tone:"warn"});return}let B=!!f.selectedId;b&&(b.dataset.submitting="true",b.disabled=!0,b.textContent="\u4FDD\u5B58\u4E2D...");try{let z=B?await E(f.selectedId,N):await a(N);f.message={type:"success",text:B?"\u8282\u70B9\u8D26\u53F7\u5DF2\u4FDD\u5B58\u3002":"\u8282\u70B9\u8D26\u53F7\u5DF2\u521B\u5EFA\u3002"},await T(),z?.id&&(f.selectedId=z.id,f.applyDraft={...f.applyDraft,system_user_ids:f.applyDraft.system_user_ids.length?f.applyDraft.system_user_ids:[z.id]}),I(),X()}catch(z){f.message={type:"error",text:z instanceof Error?z.message:"\u4FDD\u5B58\u8282\u70B9\u8D26\u53F7\u5931\u8D25"},I(),X()}finally{b&&(delete b.dataset.submitting,b.disabled=!1,b.textContent=B?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u8282\u70B9\u8D26\u53F7")}}),r.getElementById("system-user-apply-title")?.addEventListener("input",c=>{re("title",c.currentTarget.value)}),r.getElementById("system-user-apply-note")?.addEventListener("input",c=>{re("note",c.currentTarget.value)}),r.querySelectorAll("[data-system-user-apply-user]").forEach(c=>{c.addEventListener("change",m=>{H("system_user_ids",m.currentTarget.value,m.currentTarget.checked)})}),r.querySelectorAll("[data-system-user-apply-group]").forEach(c=>{c.addEventListener("change",m=>{H("node_group_ids",m.currentTarget.value,m.currentTarget.checked)})}),r.querySelectorAll("[data-system-user-apply-node]").forEach(c=>{c.addEventListener("change",m=>{H("node_ids",m.currentTarget.value,m.currentTarget.checked)})}),r.getElementById("system-user-apply-reset")?.addEventListener("click",()=>{f.applyDraft=ka(),f.applyMessage=null,I(),Z()}),r.getElementById("system-user-apply-form")?.addEventListener("submit",async c=>{c.preventDefault();let b=c.currentTarget.querySelector('button[type="submit"]');if(b?.dataset.submitting==="true")return;let v={title:f.applyDraft.title.trim()||null,system_user_ids:f.applyDraft.system_user_ids,node_group_ids:f.applyDraft.node_group_ids,node_ids:f.applyDraft.node_ids,note:f.applyDraft.note.trim()||null};if(!v.system_user_ids.length){me("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u8282\u70B9\u8D26\u53F7\u3002",{tone:"warn"});return}b&&(b.dataset.submitting="true",b.disabled=!0,b.textContent="\u4E0B\u53D1\u4E2D...");try{let N=await s(v);f.applyMessage={type:"success",text:N?.operation?.id?`\u8282\u70B9\u8D26\u53F7\u5DF2\u5F00\u59CB\u4E0B\u53D1\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${N.operation.id}`:"\u8282\u70B9\u8D26\u53F7\u4E0B\u53D1\u4EFB\u52A1\u5DF2\u521B\u5EFA\u3002"},f.applyDraft={...ka(),system_user_ids:v.system_user_ids},await T(),I(),Z()}catch(N){f.applyMessage={type:"error",text:N instanceof Error?N.message:"\u8282\u70B9\u8D26\u53F7\u4E0B\u53D1\u5931\u8D25"},I(),Z()}finally{b&&(delete b.dataset.submitting,b.disabled=!1,b.textContent="\u5F00\u59CB\u4E0B\u53D1")}}))}return{renderSystemUsersPage:A,setupSystemUsersPage:d}}var Hc=`#!/bin/sh
set -eu

# Alpine \u8F7B\u91CF\u8282\u70B9\u521D\u59CB\u5316\uFF08\u53EF\u91CD\u590D\u6267\u884C\uFF09
export PATH="/usr/sbin:/usr/bin:/sbin:/bin:\${PATH}"

retry_command() {
  ATTEMPTS="$1"
  DELAY_SECONDS="$2"
  shift 2
  COUNT=1

  while [ "$COUNT" -le "$ATTEMPTS" ]; do
    if "$@"; then
      return 0
    fi

    if [ "$COUNT" -lt "$ATTEMPTS" ]; then
      sleep "$DELAY_SECONDS"
    fi

    COUNT=$((COUNT + 1))
  done

  return 1
}

echo "[init] \u5F00\u59CB\u521D\u59CB\u5316"
if ! retry_command 3 2 apk update; then
  echo "[init] apk update \u5931\u8D25\uFF0C\u7EE7\u7EED\u5C1D\u8BD5\u4F7F\u7528\u73B0\u6709\u7D22\u5F15\u5B89\u88C5\u4F9D\u8D56" >&2
fi
retry_command 3 2 apk add --no-cache bash curl ca-certificates tzdata openssh iproute2 iputils bind-tools

# \u57FA\u7840\u65F6\u533A\u4E0E\u8BA1\u5212\u4EFB\u52A1
cp /usr/share/zoneinfo/Asia/Shanghai /etc/localtime || true
echo "Asia/Shanghai" > /etc/timezone || true
rc-update add crond default >/dev/null 2>&1 || true
rc-service crond start >/dev/null 2>&1 || true
ssh-keygen -A >/dev/null 2>&1 || true
rc-update add sshd default >/dev/null 2>&1 || true
if ! pgrep -x sshd >/dev/null 2>&1; then
  rc-service sshd start >/dev/null 2>&1 || sshd >/dev/null 2>&1 || /usr/sbin/sshd >/dev/null 2>&1 || true
fi

# \u5E73\u53F0\u76EE\u5F55\u4E0E\u73AF\u5883\u6587\u4EF6\uFF08\u6309\u9700\u66FF\u6362\uFF09
install -d -m 755 /opt/airport/bin /opt/airport/log /etc/airport
cat >/etc/airport/node.env <<'EOF'
NODE_ROLE=edge
# \u6CE8\u610F\uFF1A\u4EE5\u4E0B\u4E24\u4E2A\u5360\u4F4D\u503C\u5FC5\u987B\u66FF\u6362\u4E3A\u771F\u5B9E\u503C\u540E\u518D\u6267\u884C\uFF0C\u4E0D\u8981\u76F4\u63A5\u4E0B\u53D1\u5230\u751F\u4EA7\u8282\u70B9
PANEL_ENDPOINT=
PANEL_TOKEN=
EOF
chmod 600 /etc/airport/node.env

echo "[init] \u521D\u59CB\u5316\u5B8C\u6210"`;function So(t){return t==="system"?"cat /etc/os-release && uname -a && uptime":t==="disk"?"df -h && free -m":t==="network"?"ip a && ss -lntp":t==="proxy"?"rc-service sing-box status || systemctl status sing-box --no-pager || pgrep -a sing-box":""}function Ta(t,e){if(e==="apk"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u5B89\u88C5\u57FA\u7840\u4F9D\u8D56",t.terminal.command="apk update && apk add curl bash ca-certificates";return}if(e==="restart"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u91CD\u542F\u4EE3\u7406\u670D\u52A1",t.terminal.command="rc-service sing-box restart || systemctl restart sing-box";return}if(e==="probe"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u7F51\u7EDC\u81EA\u68C0",t.terminal.command="ping -c 4 1.1.1.1 && ss -lntp";return}e==="bootstrap"&&(t.terminal.mode="script",t.terminal.title="Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316",t.terminal.script_name="Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316",t.terminal.script_body=Hc)}function wo(t){let{appState:e,applyTerminalPreset:s,documentRef:a=document,fetchImpl:n=fetch,getAccessMode:r,getCollectionHealth:o=()=>null,refreshOperations:_,renderCurrentContent:S,setOperations:P,windowRef:T=window}=t,I=new Set(["queued","running"]),g=5e3;function w(){let B=e.terminal.activeOperationId;return B&&e.operations.find(z=>z.id===B)||null}function E(B){return I.has(String(B?.status||"").toLowerCase())}function C(){let B=w();if(!B)return"";let z=Array.isArray(B.targets)?B.targets:[];return[`${B.id}:${B.status}:${B.summary?.total??""}:${B.summary?.success??""}:${B.summary?.failed??""}`,...z.map(M=>{let R=Array.isArray(M?.output)?M.output.length:String(M?.output??"").length;return`${M?.node_id}:${M?.status}:${M?.finished_at??""}:${R}`})].join("|")}function f(B){if(!T?.location||!T?.history?.replaceState)return;let z=new URL(T.location.href);B?z.searchParams.set("operation_id",B):z.searchParams.delete("operation_id"),T.history.replaceState({},"",`${z.pathname}${z.search}${z.hash}`)}function h(){e.terminal.message=null,S()}function D(){e.terminal.pollTimer&&(T.clearInterval(e.terminal.pollTimer),e.terminal.pollTimer=null)}async function q(){if(!E(w())){D();return}if(!(e.terminal.isPolling||a.visibilityState==="hidden")){e.terminal.isPolling=!0;try{let B=e.operations;if(await _(),o("operations")?.status==="error"){P(B);return}let z=C(),M=!E(w());M&&(D(),e.terminal.message={type:"success",text:"\u672C\u8F6E\u6267\u884C\u5DF2\u7ED3\u675F\uFF0C\u4E0B\u65B9\u56DE\u663E\u4E3A\u8282\u70B9\u6700\u7EC8\u56DE\u4F20\u7ED3\u679C\u3002"}),(M||z!==e.terminal.lastPolledSignature)&&(e.terminal.lastPolledSignature=z,S())}finally{e.terminal.isPolling=!1}}}function G(){if(!E(w())){D();return}e.terminal.pollTimer||(e.terminal.lastPolledSignature=C(),e.terminal.pollTimer=T.setInterval(()=>{q()},g))}function Y(B){e.terminal.mode=B,h()}function se(B,z){if(!B)return;let M=new Set(e.terminal.selectedNodeIds);z?M.add(B):M.delete(B),e.terminal.selectedNodeIds=[...M],h()}function te(B){s(e,B),h()}function X(B){e.terminal.activeOperationId=B,f(B),G(),S();let z=a.getElementById("terminal-output-panel");z&&z.scrollIntoView({behavior:"smooth",block:"start"})}function Z(B){e.terminal.title=B}function re(B){e.terminal.command=B}function H(B){e.terminal.script_name=B}function $(B){e.terminal.script_body=B}function A(){e.terminal.selectedNodeIds=e.nodes.filter(B=>String(B.status).toLowerCase()==="active").map(B=>B.id),h()}function d(){e.terminal.selectedNodeIds=e.nodes.filter(B=>r(B)==="relay").map(B=>B.id),h()}function c(){e.terminal.selectedNodeIds=e.nodes.map(B=>B.id),h()}function m(){e.terminal.selectedNodeIds=[],h()}async function b(){await _(),G(),e.terminal.message={type:"success",text:"\u6267\u884C\u8BB0\u5F55\u4E0E\u56DE\u663E\u5DF2\u5237\u65B0\u3002"},S()}function v(){return{mode:e.terminal.mode,title:e.terminal.title.trim()||null,node_ids:e.terminal.selectedNodeIds,command:e.terminal.mode==="command"?e.terminal.command.trim():null,script_name:e.terminal.mode==="script"&&e.terminal.script_name.trim()||null,script_body:e.terminal.mode==="script"?e.terminal.script_body.trim():null}}async function N(){if(e.terminal.submitting)return;if(!e.terminal.selectedNodeIds.length){e.terminal.message={type:"error",text:"\u8BF7\u5148\u81F3\u5C11\u9009\u62E9\u4E00\u53F0\u76EE\u6807\u8282\u70B9\u3002"},S();return}let B=v();if(B.mode==="command"&&!B.command){e.terminal.message={type:"error",text:"\u547D\u4EE4\u6A21\u5F0F\u4E0B\u9700\u8981\u5148\u586B\u5199\u8981\u6267\u884C\u7684\u547D\u4EE4\u3002"},S();return}if(B.mode==="script"&&!B.script_body){e.terminal.message={type:"error",text:"\u811A\u672C\u6A21\u5F0F\u4E0B\u9700\u8981\u5148\u586B\u5199\u8981\u4E0B\u53D1\u7684\u811A\u672C\u5185\u5BB9\u3002"},S();return}e.terminal.submitting=!0,D();try{let z=await n("/api/v1/operations/execute",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(B)}),M=await z.json();if(!z.ok)throw new Error(M.details?.join("\uFF0C")||M.message||"\u6267\u884C\u5931\u8D25");P([M.operation,...e.operations.filter(R=>R.id!==M.operation.id)]),e.terminal.activeOperationId=M.operation.id,f(M.operation.id),e.terminal.message={type:"success",text:`\u4EFB\u52A1\u5DF2\u63D0\u4EA4\uFF0C\u6B63\u5728\u7B49\u5F85\u8282\u70B9\u56DE\u4F20${e.terminal.mode==="script"?"\u811A\u672C":"\u547D\u4EE4"}\u6267\u884C\u7ED3\u679C\u3002`}}catch(z){e.terminal.message={type:"error",text:z instanceof Error?z.message:"\u6267\u884C\u5931\u8D25"}}finally{e.terminal.submitting=!1,G(),S()}}return{applyPreset:te,clearSelectedNodes:m,refreshExecutionRecords:b,selectActiveNodes:A,selectAllNodes:c,selectRelayNodes:d,setActiveOperation:X,setTerminalCommand:re,setTerminalMode:Y,setTerminalScriptBody:$,setTerminalScriptName:H,setTerminalTitle:Z,stopOperationPoll:D,submitExecution:N,syncOperationPoll:G,toggleNodeSelection:se}}function xo(t){let{actions:e,documentRef:s=document}=t;s.querySelectorAll("[data-terminal-mode]").forEach(a=>{a.addEventListener("click",()=>{e.setTerminalMode(a.dataset.terminalMode)})}),s.querySelectorAll("[data-terminal-node-id]").forEach(a=>{a.addEventListener("change",n=>{let r=n.currentTarget.dataset.terminalNodeId;e.toggleNodeSelection(r,!!n.currentTarget.checked)})}),s.querySelectorAll("[data-terminal-preset]").forEach(a=>{a.addEventListener("click",()=>{e.applyPreset(a.dataset.terminalPreset)})}),s.querySelectorAll("[data-operation-id]").forEach(a=>{a.addEventListener("click",()=>{e.setActiveOperation(a.dataset.operationId)})}),s.getElementById("terminal-title")?.addEventListener("input",a=>{e.setTerminalTitle(a.currentTarget.value)}),s.getElementById("terminal-command")?.addEventListener("input",a=>{e.setTerminalCommand(a.currentTarget.value)}),s.getElementById("terminal-script-name")?.addEventListener("input",a=>{e.setTerminalScriptName(a.currentTarget.value)}),s.getElementById("terminal-script-body")?.addEventListener("input",a=>{e.setTerminalScriptBody(a.currentTarget.value)}),s.getElementById("terminal-select-active")?.addEventListener("click",()=>{e.selectActiveNodes()}),s.getElementById("terminal-select-relay")?.addEventListener("click",()=>{e.selectRelayNodes()}),s.getElementById("terminal-select-all")?.addEventListener("click",()=>{e.selectAllNodes()}),s.getElementById("terminal-clear-selection")?.addEventListener("click",()=>{e.clearSelectedNodes()}),s.getElementById("terminal-refresh")?.addEventListener("click",async()=>{await e.refreshExecutionRecords()}),s.getElementById("terminal-form")?.addEventListener("submit",async a=>{a.preventDefault(),await e.submitExecution()})}function ko(t){let{appState:e}=t;function s(_){return _.find(S=>S.id===e.terminal.activeOperationId)||_[0]||null}function a(_,S){return _?S.filter(P=>Array.isArray(P.targets)?P.targets.some(T=>T.node_id===_.id):!1):[]}function n(_,S){return!_||!Array.isArray(_.targets)?null:_.targets.find(P=>P.node_id===S)||null}function r(_,S){let P=a(_,S);return P.find(T=>T.id===e.nodeTerminal.activeOperationId)||P[0]||null}function o(_){return _?_.mode==="command"?_.command||_.title||"Shell \u547D\u4EE4":_.script_name||_.title||"\u811A\u672C\u6267\u884C":"\u672A\u547D\u540D\u64CD\u4F5C"}return{formatOperationSubject:o,getActiveNodeOperation:r,getActiveOperation:s,getNodeOperationTarget:n,getNodeOperations:a}}var Uc=new Set(["pending","queued","running"]);function To(t){let{appState:e,escapeHtml:s,fetchImpl:a=fetch,formatAccessMode:n,formatDateTime:r,formatDuration:o,formatExitCode:_,formatNodeSshPort:S,formatOperationMode:P,formatRelativeTime:T,formatRouteSummary:I,getAccessMode:g,getCollectionHealth:w=()=>null,getNodeDisplayName:E,getRelayDisplayName:C,nodeShellScreenContent:f,nodeShellWritable:h,normalizeOperationOutput:D,page:q,refreshOperations:G,renderCurrentContent:Y,resolveDurationMs:se,resolveRelayNode:te,resolveTransportLabel:X,setOperations:Z,shellStatusClassName:re,shellStatusText:H,statusClassName:$,statusText:A,summarizeOperationExitCode:d,summarizeOperationTransport:c,windowRef:m=window}=t,b=!1,{formatOperationSubject:v,getActiveNodeOperation:N,getActiveOperation:B,getNodeOperationTarget:z,getNodeOperations:M}=ko({appState:e}),R=wo({appState:e,applyTerminalPreset:Ta,documentRef:document,fetchImpl:a,getAccessMode:g,getCollectionHealth:w,refreshOperations:G,renderCurrentContent:Y,setOperations:Z,windowRef:m});function i(O){if(q!=="terminal"||b||!m?.location)return;let K=new URLSearchParams(m.location.search).get("operation_id");if(!K){b=!0;return}let W=O.find(U=>U.id===K);W&&(e.terminal.activeOperationId=W.id,Array.isArray(W.node_ids)&&W.node_ids.length>0&&(e.terminal.selectedNodeIds=W.node_ids.filter(U=>e.nodes.some(x=>x.id===U))),b=!0)}function l(O,K){i(K);let W=new Set(e.terminal.selectedNodeIds),U=O.filter(F=>W.has(F.id)),x=U.filter(F=>String(g(F)||"").toLowerCase()==="relay").length,L=Math.max(U.length-x,0),y=B(K),j=K.filter(F=>F.status==="success").length,k=K.filter(F=>F.status==="partial").length,V=K.filter(F=>["queued","running"].includes(F.status)).length,ae=O.map(F=>`
    <label class="terminal-node-card ${W.has(F.id)?"selected":""}">
      <input
        class="terminal-node-check"
        type="checkbox"
        data-terminal-node-id="${F.id}"
        ${W.has(F.id)?"checked":""}
      />
      <div class="terminal-node-head">
        <div>
          <strong>${s(E(F))}</strong>
          <p>${s(F.labels?.provider||"\u672A\u6807\u8BB0")} / ${s(F.labels?.region||"-")}</p>
        </div>
        <span class="${$(F.status)}">${A(F.status)}</span>
      </div>
      <div class="terminal-node-meta">
        <span>${n(g(F))}</span>
        <span>${s(I(F,O))}</span>
      </div>
    </label>
  `).join(""),J=K.map(F=>{let ue=Number(F.summary?.total??F.targets?.length??0),he=Number(F.summary?.success??0),$e=Number(F.summary?.failed??Math.max(ue-he,0)),ge=o(se(F,F.created_at,F.finished_at)),ee=F.finished_at?r(F.finished_at):"\u672A\u56DE\u4F20";return`
        <button
          class="terminal-run-item ${e.terminal.activeOperationId===F.id?"active":""}"
          type="button"
          data-operation-id="${F.id}"
        >
          <div class="terminal-run-item-head">
            <strong>${s(F.title)}</strong>
            <span class="${$(F.status)}">${A(F.status)}</span>
          </div>
          <p>${P(F.mode)} / ${ue} \u53F0\u8282\u70B9 / ${T(F.created_at)}</p>
          <div class="terminal-run-meta">
            <span>\u4F20\u8F93\uFF1A${s(c(F))}</span>
            <span>\u9000\u51FA\u7801\uFF1A${s(d(F))}</span>
            <span>\u8017\u65F6\uFF1A${s(ge)}</span>
            <span>\u5B8C\u6210\uFF1A${s(ee)}</span>
            <span>\u7ED3\u679C\uFF1A${he} \u6210\u529F / ${$e} \u5931\u8D25</span>
          </div>
        </button>
      `}).join(""),ce=y&&Array.isArray(y.targets)&&y.targets.length>0?y.targets.map(F=>{let ue=D(F.output),he=Uc.has(String(F.status||"").toLowerCase()),$e=o(se(F,y.created_at,F.finished_at||y.finished_at)),ge=F.finished_at||y.finished_at||null,ee=ge?r(ge):"\u672A\u56DE\u4F20",Q=X(F,y),ie=_(F);return`
              <article class="terminal-output-card">
                <div class="panel-title">
                  <div>
                    <h3>${s(F.hostname)}</h3>
                    <p>${s(F.provider||"\u672A\u6807\u8BB0")} / ${s(F.region||"-")} / ${s(Q)}</p>
                  </div>
                  <span class="${$(F.status)}">${A(F.status)}</span>
                </div>
                <div class="terminal-output-meta">
                  <div class="terminal-output-kv"><span>\u4F20\u8F93</span><strong>${s(Q)}</strong></div>
                  <div class="terminal-output-kv"><span>\u9000\u51FA\u7801</span><strong class="mono">${s(ie)}</strong></div>
                  <div class="terminal-output-kv"><span>\u8017\u65F6</span><strong>${s($e)}</strong></div>
                  <div class="terminal-output-kv"><span>\u5B8C\u6210\u65F6\u95F4</span><strong>${s(ee)}</strong></div>
                </div>
                <div class="terminal-window">
                  <div class="terminal-window-head">
                    <span>${s(F.summary||y.title)}</span>
                    <span>${s(y.id)}</span>
                  </div>
                  <pre class="terminal-screen">${s(ue||(he?"\u6267\u884C\u4E2D\uFF1A\u8282\u70B9\u5C1A\u672A\u56DE\u4F20\u8F93\u51FA\uFF0C\u9875\u9762\u6BCF 5 \u79D2\u81EA\u52A8\u5237\u65B0\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u4F1A\u663E\u793A\u56DE\u663E\u3002":"[\u65E0\u8F93\u51FA] \u540E\u7AEF\u672A\u8FD4\u56DE\u6807\u51C6\u8F93\u51FA/\u9519\u8BEF\u8F93\u51FA\u5185\u5BB9\u3002"))}</pre>
                </div>
              </article>
            `}).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u6267\u884C\u8BB0\u5F55\u3002\u5148\u5728\u4E0A\u65B9\u9009\u62E9\u8282\u70B9\uFF0C\u518D\u53D1\u8D77\u4E00\u8F6E\u6279\u91CF\u547D\u4EE4\u6216\u811A\u672C\u3002</div>';return R.syncOperationPoll(),`
    <section class="metrics-grid fade-up">
      <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u9009\u8282\u70B9</div><div class="stat-value">${U.length}</div><div class="stat-foot">\u672C\u8F6E\u51C6\u5907\u6267\u884C\u547D\u4EE4\u6216\u811A\u672C\u7684\u8282\u70B9\u6570\u91CF\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u6267\u884C\u8BB0\u5F55</div><div class="stat-value">${K.length}</div><div class="stat-foot">\u6700\u8FD1\u4FDD\u7559\u7684\u6279\u91CF\u6267\u884C\u5386\u53F2\uFF0C\u53EF\u56DE\u770B\u6BCF\u53F0\u8282\u70B9\u56DE\u663E\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u5168\u90E8\u6210\u529F</div><div class="stat-value">${j}</div><div class="stat-foot">\u6240\u6709\u76EE\u6807\u8282\u70B9\u90FD\u5B8C\u6210\u6267\u884C\u7684\u6279\u6B21\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u90E8\u5206\u6210\u529F</div><div class="stat-value">${k}</div><div class="stat-foot">\u6709\u90E8\u5206\u8282\u70B9\u6267\u884C\u5F02\u5E38\uFF0C\u540E\u7EED\u9002\u5408\u63A5\u81EA\u52A8\u91CD\u8BD5\u6216\u9694\u79BB\u903B\u8F91\u3002</div></div></article>
    </section>
    <section class="workspace fade-up">
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u6279\u91CF\u6267\u884C\u9762\u677F</h3>
              <p>\u50CF\u8FD0\u7EF4\u63A7\u5236\u53F0\u4E00\u6837\uFF0C\u5148\u6311\u8282\u70B9\uFF0C\u518D\u51B3\u5B9A\u53D1\u4E00\u6761\u547D\u4EE4\u8FD8\u662F\u4E00\u6BB5\u811A\u672C\u3002</p>
            </div>
            <div class="provider-pill">\u5F53\u524D\u5DF2\u9009 ${U.length} \u53F0</div>
          </div>
          <div class="terminal-operations-overview">
            <div class="terminal-operation-focus">
              <span>\u5F53\u524D\u5DE5\u4F5C\u6D41</span>
              <strong>${e.terminal.mode==="script"?"\u811A\u672C\u6279\u91CF\u4E0B\u53D1":"\u547D\u4EE4\u6279\u91CF\u6267\u884C"}</strong>
              <p>\u5148\u6574\u7406\u6267\u884C\u76EE\u6807\uFF0C\u518D\u53D1\u547D\u4EE4\u6216\u811A\u672C\uFF1B\u771F\u6B63\u7684\u7EC8\u7AEF\u6DF1\u8272\u53EA\u4FDD\u7559\u7ED9\u65E5\u5FD7\u56DE\u663E\u3002</p>
            </div>
            <div class="terminal-selection-summary">
              <div class="terminal-selection-stat">
                <span>\u6267\u884C\u76EE\u6807</span>
                <strong>${U.length} \u53F0</strong>
                <p>\u5DF2\u9009\u76F4\u8FDE ${L} / \u4E2D\u8F6C ${x}</p>
              </div>
              <div class="terminal-selection-stat">
                <span>\u5F53\u524D\u6A21\u5F0F</span>
                <strong>${e.terminal.mode==="script"?"\u811A\u672C\u6A21\u5F0F":"\u547D\u4EE4\u6A21\u5F0F"}</strong>
                <p>${e.terminal.mode==="script"?"\u9002\u5408\u521D\u59CB\u5316\u4E0E\u91CD\u590D\u8FD0\u7EF4\u52A8\u4F5C":"\u9002\u5408\u5FEB\u901F\u8BCA\u65AD\u548C\u77ED\u547D\u4EE4"}</p>
              </div>
              <div class="terminal-selection-stat">
                <span>\u5728\u9014\u6279\u6B21</span>
                <strong>${V}</strong>
                <p>\u6392\u961F\u6216\u8FD0\u884C\u4E2D\u7684\u6279\u91CF\u6267\u884C\u4EFB\u52A1\u3002</p>
              </div>
            </div>
          </div>
          <form id="terminal-form" class="terminal-form-stack">
            <div class="terminal-composer-grid">
              <section class="terminal-composer-card">
                <div class="terminal-section-head">
                  <div>
                    <h4>\u6267\u884C\u5185\u5BB9</h4>
                    <p>\u5148\u786E\u5B9A\u6A21\u5F0F\u548C\u6807\u9898\uFF0C\u518D\u5199\u547D\u4EE4\u6216\u811A\u672C\u5185\u5BB9\u3002</p>
                  </div>
                </div>
                <div class="mode-toggle">
                  <button class="mode-chip ${e.terminal.mode==="command"?"active":""}" type="button" data-terminal-mode="command">\u547D\u4EE4\u6A21\u5F0F</button>
                  <button class="mode-chip ${e.terminal.mode==="script"?"active":""}" type="button" data-terminal-mode="script">\u811A\u672C\u6A21\u5F0F</button>
                </div>
                <div class="field">
                  <label for="terminal-title">\u4EFB\u52A1\u6807\u9898</label>
                  <input id="terminal-title" name="title" value="${s(e.terminal.title)}" placeholder="\u4F8B\u5982\uFF1A\u6279\u91CF\u5B89\u88C5 curl / \u6279\u91CF\u91CD\u542F sing-box" />
                </div>
                ${e.terminal.mode==="command"?`
                      <div class="field full">
                        <label for="terminal-command">Shell \u547D\u4EE4</label>
                        <textarea id="terminal-command" name="command" placeholder="\u4F8B\u5982\uFF1Aapk update && apk add curl bash">${s(e.terminal.command)}</textarea>
                      </div>
                    `:`
                      <div class="field">
                        <label for="terminal-script-name">\u811A\u672C\u540D\u79F0</label>
                        <input id="terminal-script-name" name="script_name" value="${s(e.terminal.script_name)}" placeholder="\u4F8B\u5982\uFF1AAlpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316\uFF08\u542B\u76EE\u5F55/\u8BA1\u5212\u4EFB\u52A1\uFF09" />
                      </div>
                      <div class="field full">
                        <label for="terminal-script-body">\u811A\u672C\u5185\u5BB9</label>
                        <textarea id="terminal-script-body" name="script_body" placeholder="#!/bin/sh&#10;set -eu">${s(e.terminal.script_body)}</textarea>
                      </div>
                    `}
                <div class="terminal-section-head terminal-section-head-inline">
                  <div>
                    <h4>\u5E38\u7528\u9884\u8BBE</h4>
                    <p>\u628A\u9AD8\u9891\u52A8\u4F5C\u6536\u6210\u6309\u94AE\uFF0C\u51CF\u5C11\u91CD\u590D\u624B\u6572\u3002</p>
                  </div>
                </div>
                <div class="terminal-presets">
                  <button class="button ghost" type="button" data-terminal-preset="apk">\u5B89\u88C5\u57FA\u7840\u4F9D\u8D56</button>
                  <button class="button ghost" type="button" data-terminal-preset="restart">\u91CD\u542F\u4EE3\u7406\u670D\u52A1</button>
                  <button class="button ghost" type="button" data-terminal-preset="probe">\u7F51\u7EDC\u81EA\u68C0</button>
                  <button class="button ghost" type="button" data-terminal-preset="bootstrap">Alpine \u521D\u59CB\u5316\uFF08\u63A8\u8350\uFF09</button>
                </div>
              </section>
              <section class="terminal-composer-card terminal-selection-card">
                <div class="terminal-section-head">
                  <div>
                    <h4>\u6267\u884C\u76EE\u6807</h4>
                    <p>\u5148\u6309\u8282\u70B9\u7C7B\u578B\u7B5B\u4E00\u8F6E\uFF0C\u518D\u786E\u8BA4\u672C\u6B21\u6267\u884C\u8303\u56F4\u3002</p>
                  </div>
                  <span class="provider-pill">\u76F4\u8FDE ${L} / \u4E2D\u8F6C ${x}</span>
                </div>
                <div class="terminal-toolbar">
                  <button class="button ghost" type="button" id="terminal-select-active">\u9009\u62E9\u53EF\u7528\u8282\u70B9</button>
                  <button class="button ghost" type="button" id="terminal-select-relay">\u53EA\u9009\u7ECF\u4E2D\u8F6C</button>
                  <button class="button ghost" type="button" id="terminal-select-all">\u5168\u9009</button>
                  <button class="button ghost" type="button" id="terminal-clear-selection">\u6E05\u7A7A\u9009\u62E9</button>
                </div>
                <div class="terminal-node-grid">${ae}</div>
              </section>
            </div>
            <div class="modal-actions">
              <button class="button primary" type="submit" id="terminal-run-button"${e.terminal.submitting?" disabled":""}>${e.terminal.submitting?"\u6267\u884C\u4E2D...":"\u6279\u91CF\u6267\u884C"}</button>
              <button class="button ghost" type="button" id="terminal-refresh">\u5237\u65B0\u6267\u884C\u8BB0\u5F55</button>
            </div>
            <div id="terminal-message">${e.terminal.message?`<div class="message ${e.terminal.message.type}">${s(e.terminal.message.text)}</div>`:""}</div>
          </form>
        </div>
      </article>
      <aside class="aside-stack">
        <section class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u6267\u884C\u7B56\u7565</h3><p>\u628A\u6279\u91CF\u7EC8\u7AEF\u5F53\u6210\u8FD0\u7EF4\u7F16\u6392\u53F0\u6765\u7528\uFF0C\u4E0D\u53EA\u662F\u4E00\u4E2A\u5927\u6587\u672C\u6846\u3002</p></div></div>
            <div class="terminal-guide-grid">
              <article class="terminal-guide-card"><strong>\u547D\u4EE4\u6A21\u5F0F</strong><p>\u9002\u5408\u5FEB\u901F\u6267\u884C\u8BCA\u65AD\u3001\u91CD\u542F\u670D\u52A1\u3001\u770B\u8FDB\u7A0B\u548C\u5B89\u88C5\u5C11\u91CF\u4F9D\u8D56\u3002</p></article>
              <article class="terminal-guide-card"><strong>\u811A\u672C\u6A21\u5F0F</strong><p>\u9002\u5408\u505A\u521D\u59CB\u5316\u3001\u90E8\u7F72\u6A21\u677F\u548C\u9762\u677F\u63A5\u5165\u52A8\u4F5C\uFF0C\u652F\u6301\u590D\u7528\u540C\u4E00\u4EFD\u6807\u51C6\u811A\u672C\u3002</p></article>
              <article class="terminal-guide-card"><strong>\u5165\u53E3 / \u4E2D\u8F6C\u5206\u6279</strong><p>\u5982\u679C\u540C\u4E00\u6279\u8282\u70B9\u90FD\u6302\u5728\u540C\u4E00\u53F0\u8DF3\u677F\u4E0B\uFF0C\u5EFA\u8BAE\u5206\u6210\u66F4\u5C0F\u7684\u6279\u6B21\u591A\u6B21\u6267\u884C\uFF0C\u907F\u514D\u5355\u6761\u94FE\u8DEF\u8FC7\u8F7D\u3002</p></article>
            </div>
          </div>
        </section>
        <section class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u6700\u8FD1\u6267\u884C</h3><p>\u70B9\u51FB\u4E00\u6761\u8BB0\u5F55\uFF0C\u4E0B\u65B9\u4F1A\u5207\u6362\u5230\u5BF9\u5E94\u7684\u8282\u70B9\u56DE\u663E\u3002</p></div></div>
            <div class="terminal-run-list">
              ${J||'<div class="empty">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>'}
            </div>
          </div>
        </section>
      </aside>
    </section>
    <section class="panel fade-up" id="terminal-output-panel" style="margin-top:18px;scroll-margin-top:24px;">
      <div class="panel-body">
        <div class="panel-title">
          <div>
            <h3>\u7EC8\u7AEF\u56DE\u663E</h3>
            <p>${y?`${P(y.mode)} \xB7 ${s(y.title)} \xB7 ${Number(y.summary?.total??y.targets?.length??0)} \u53F0\u8282\u70B9`:"\u5F53\u524D\u8FD8\u6CA1\u6709\u9009\u4E2D\u7684\u6267\u884C\u8BB0\u5F55"}</p>
          </div>
          ${y?`<span class="${$(y.status)}">${A(y.status)}</span>`:""}
        </div>
        <div class="terminal-output-grid">${ce}</div>
      </div>
    </section>
  `}function p(O,K,W){let U=E(O),L=M(O,W).slice(0,8).map(he=>{let $e=z(he,O.id);return`
        <article class="terminal-run-item">
          <div class="terminal-run-item-head">
            <strong>${s(v(he))}</strong>
            <span class="${$($e?.status||he.status)}">${A($e?.status||he.status)}</span>
          </div>
          <p>${P(he.mode)} / ${s($e?.summary||he.title||"\u5355\u673A\u6267\u884C")} / ${T(he.created_at)}</p>
        </article>
      `}).join(""),y=s(f()),j=H(e.nodeTerminal.sessionStatus),k=e.nodeTerminal.sessionTransportLabel,V=S(O),ae=h(),J=te(O,K),ce=J?E(J):C(O,K),F=g(O)==="relay"?`\u5F53\u524D\u6807\u8BB0\u4E3A\u7ECF\u4E2D\u8F6C\uFF0C\u94FE\u8DEF\u4E3A ${I(O,K)}\u3002`:"\u5F53\u524D\u6807\u8BB0\u4E3A\u76F4\u8FDE\uFF0C\u540E\u7EED\u63A5 SSH \u65F6\u4F1A\u4F18\u5148\u5C1D\u8BD5\u76F4\u8FDE\u5F53\u524D\u8282\u70B9\u3002",ue=e.nodeTerminal.sessionUpdatedAt?T(e.nodeTerminal.sessionUpdatedAt):"-";return`
    <section class="workspace fade-up" id="node-terminal" style="scroll-margin-top:24px;">
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5B9E\u65F6 Web Shell</h3>
              <p>\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u6761\u6301\u7EED\u590D\u7528\u7684\u547D\u4EE4\u4F1A\u8BDD\uFF0C\u94FE\u8DEF\u4FE1\u606F\u538B\u7F29\u5230\u5DE5\u5177\u5E26\u91CC\uFF0C\u8FDB\u5165\u9875\u9762\u5148\u770B\u5230\u7EC8\u7AEF\u672C\u8EAB\u3002</p>
            </div>
            <span class="${re(e.nodeTerminal.sessionStatus)}" id="node-shell-status">${j}</span>
          </div>
          <div class="terminal-shell-toolbar">
            <div class="chips terminal-shell-inline-meta">
              <div class="pill"><span>\u76EE\u6807</span><strong>${s(U)}</strong></div>
              <div class="pill"><span>SSH</span><strong>${s(V)}</strong></div>
              <div class="pill"><span>\u94FE\u8DEF</span><strong>${s(I(O,K))}</strong></div>
            </div>
            <div class="modal-actions terminal-shell-actions">
            <button class="button primary" type="button" id="node-shell-open"${["starting","open"].includes(e.nodeTerminal.sessionStatus)?" disabled":""}>\u6253\u5F00 Web Shell</button>
            <button class="button ghost" type="button" id="node-shell-refresh"${e.nodeTerminal.sessionId?"":" disabled"}>\u5237\u65B0\u4F1A\u8BDD</button>
            <button class="button ghost" type="button" id="node-shell-close"${e.nodeTerminal.sessionId?"":" disabled"}>\u7ED3\u675F\u4F1A\u8BDD</button>
            <button class="button ghost" type="button" id="node-shell-copy-output"${e.nodeTerminal.sessionOutput?"":" disabled"}>\u590D\u5236\u8F93\u51FA</button>
            <a class="button ghost" href="/terminal.html">\u5207\u5230\u6279\u91CF\u7EC8\u7AEF</a>
          </div>
          </div>
          <p class="field-note" id="node-shell-note">${s(e.nodeTerminal.sessionTransportNote)}</p>
          <div id="node-terminal-message">${e.nodeTerminal.message?`<div class="message ${e.nodeTerminal.message.type}">${s(e.nodeTerminal.message.text)}</div>`:""}</div>
          <div class="terminal-window single-terminal-window">
            <div class="terminal-window-head">
              <span id="node-shell-head-left">${s(k)}</span>
              <div class="terminal-window-head-meta">
                <span id="node-shell-transport">${s(k)}</span>
                <span id="node-shell-session-id">${s(e.nodeTerminal.sessionId||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD")}</span>
                <span id="node-shell-updated-at">${s(ue)}</span>
              </div>
            </div>
            <div class="terminal-screen terminal-screen-xterm" id="node-shell-terminal" role="application" aria-label="\u8282\u70B9 Web Shell"></div>
            <pre class="terminal-screen" id="node-shell-screen">${y}</pre>
          </div>
          <div class="single-terminal-direct-bar">
            <div class="single-terminal-direct-copy">
              <strong>\u76F4\u63A5\u4EA4\u4E92</strong>
              <p id="node-shell-input-hint">${ae?"\u70B9\u51FB\u4E0A\u65B9\u7EC8\u7AEF\u540E\u53EF\u76F4\u63A5\u8F93\u5165\uFF0CEnter \u6267\u884C\uFF0CCtrl+C \u4E2D\u65AD\uFF1B\u9884\u8BBE\u547D\u4EE4\u4F1A\u76F4\u63A5\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u3002":e.nodeTerminal.sessionId?"\u4F1A\u8BDD\u6B63\u5728\u5EFA\u7ACB\u4E2D\uFF0C\u7A0D\u5019\u5373\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u8F93\u5165\u3002":"\u8BF7\u5148\u6253\u5F00 Web Shell\uFF0C\u4F1A\u8BDD\u5C31\u7EEA\u540E\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u64CD\u4F5C\u3002"}</p>
            </div>
            <div class="terminal-presets">
              <button class="button ghost" type="button" data-node-terminal-preset="system">\u7CFB\u7EDF\u6982\u89C8</button>
              <button class="button ghost" type="button" data-node-terminal-preset="disk">\u78C1\u76D8\u5BB9\u91CF</button>
              <button class="button ghost" type="button" data-node-terminal-preset="network">\u7F51\u7EDC\u76D1\u542C</button>
              <button class="button ghost" type="button" data-node-terminal-preset="proxy">\u4EE3\u7406\u72B6\u6001</button>
            </div>
          </div>
        </div>
      </article>
      <aside class="aside-stack">
        <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u63A5\u5165\u8BF4\u660E</h3><p>\u5148\u628A\u4F20\u8F93\u65B9\u5F0F\u3001\u94FE\u8DEF\u4F9D\u8D56\u548C\u5F53\u524D\u56DE\u9000\u7B56\u7565\u89E3\u91CA\u6E05\u695A\u3002</p></div></div>
              <div class="detail-kv">
                <div class="kv-row"><span>\u8282\u70B9\u72B6\u6001</span><strong>${A(O.status)}</strong></div>
                <div class="kv-row"><span>\u63A5\u5165\u65B9\u5F0F</span><strong>${n(g(O))}</strong></div>
                <div class="kv-row"><span>SSH \u7AEF\u53E3</span><strong>${s(V)}</strong></div>
                <div class="kv-row"><span>\u4E2D\u8F6C\u8282\u70B9</span><strong>${g(O)==="relay"?ce:"\u65E0\u9700\u4E2D\u8F6C"}</strong></div>
                <div class="kv-row"><span>\u94FE\u8DEF\u6458\u8981</span><strong>${I(O,K)}</strong></div>
              </div>
            <div class="event-list" style="margin-top:14px;">
              <div class="event"><strong>\u4F20\u8F93\u7B56\u7565</strong><p>\u5F53\u524D\u4F1A\u4F18\u5148\u5C1D\u8BD5\u771F\u5B9E SSH\uFF1B\u82E5\u8282\u70B9\u5730\u5740\u6216\u5BC6\u94A5\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5E73\u53F0\u4F1A\u660E\u786E\u63D0\u793A\u539F\u56E0\u5E76\u4F7F\u7528\u672C\u673A\u515C\u5E95\u6A21\u5F0F\u3002</p></div>
              <div class="event"><strong>\u94FE\u8DEF\u63D0\u793A</strong><p>${s(F)}</p></div>
            </div>
          </div>
        </section>
        <section class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u5386\u53F2\u4EFB\u52A1\u56DE\u663E</h3><p>\u8FD9\u91CC\u4FDD\u7559\u5F53\u524D\u8282\u70B9\u8FC7\u53BB\u7684\u521D\u59CB\u5316\u3001\u6279\u91CF\u811A\u672C\u548C\u547D\u4EE4\u8BB0\u5F55\u3002</p></div></div>
            <div class="terminal-run-list">
              ${L||'<div class="empty">\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u5386\u53F2\u4EFB\u52A1\u8BB0\u5F55\u3002\u540E\u7EED\u521D\u59CB\u5316\u3001\u6279\u91CF\u811A\u672C\u548C\u4FEE\u590D\u52A8\u4F5C\u90FD\u4F1A\u6C89\u6DC0\u5728\u8FD9\u91CC\u3002</div>'}
            </div>
          </div>
        </section>
      </aside>
    </section>
  `}function u(){q==="terminal"&&xo({actions:R,documentRef:document})}return{applyTerminalPreset:Ta,formatOperationSubject:v,getActiveNodeOperation:N,getActiveOperation:B,getNodeOperationTarget:z,getNodeOperations:M,getNodeTerminalPresetCommand:So,renderNodeTerminalSection:p,renderTerminalPage:l,setupTerminalPage:u}}var jc=15e3,Fc=3e5;function Co(t){let{appState:e,documentRef:s=document,fetchImpl:a=fetch,getCollectionHealth:n=()=>null,getNodeDisplayName:r=i=>i?.id||"",isUnauthorizedError:o=()=>!1,refreshRuntimeData:_,renderCurrentContent:S,windowRef:P=window}=t;function T(){e.taskCenter.message=null}function I(){if(e.taskCenter.pendingActionTaskIds instanceof Set)return e.taskCenter.pendingActionTaskIds;let i=Array.isArray(e.taskCenter.pendingActionTaskIds)?new Set(e.taskCenter.pendingActionTaskIds):new Set;return e.taskCenter.pendingActionTaskIds=i,i}let g=["data-task-select","data-task-trigger","data-task-init","data-task-operation-toggle"],w={tasks:"\u4EFB\u52A1",nodes:"\u8282\u70B9",probes:"\u63A2\u6D4B","platform-context":"\u5E73\u53F0\u4E0A\u4E0B\u6587"};function E(){return Object.keys(w).filter(i=>n(i)?.status==="error")}function C(i){if(!i||i===s.body)return null;if(i.id)return{attr:"id",value:i.id};for(let l of g){let p=i.getAttribute?.(l);if(p!=null)return{attr:l,value:p}}return null}function f(i){return i?i.attr==="id"?s.getElementById?.(i.value)||null:[...s.querySelectorAll(`[${i.attr}]`)].find(l=>l.getAttribute(i.attr)===i.value)||null:null}function h(){let i=s.querySelector?.(".tasks-table-shell"),l=s.activeElement;return{scrollY:P.scrollY??0,tableScrollLeft:i?i.scrollLeft:0,focusKey:C(l),selectionStart:l?.id&&typeof l.selectionStart=="number"?l.selectionStart:null}}function D(i){let l=s.querySelector?.(".tasks-table-shell");l&&(l.scrollLeft=i.tableScrollLeft);let p=f(i.focusKey);if(p&&(p.focus({preventScroll:!0}),i.selectionStart!=null&&typeof p.setSelectionRange=="function"&&p.value!=null)){let u=Math.min(i.selectionStart,p.value.length);p.setSelectionRange(u,u)}P.scrollTo?.(0,i.scrollY)}function q(){let i=h();S(),D(i)}function G(){q()}function Y(){T(),q()}function se(i){e.taskCenter.query=i,T(),clearTimeout(e.taskCenter._queryTimer),e.taskCenter._queryTimer=setTimeout(()=>{G()},260)}function te(i){e.taskCenter.query=i}function X(i){e.taskCenter.status=i,Y()}function Z(i){e.taskCenter.type=i,Y()}function re(i){e.taskCenter.onlyActionable=i,Y()}function H(i){if(!i)return;let l=e.taskCenter.selectedTaskId;if(e.taskCenter.selectedTaskId=i,e.taskCenter.operationOutputExpanded=!1,l&&l!==i){let p=h();q();let u=s.querySelector?.(".tasks-detail-rail");u&&p.scrollY===P.scrollY&&u.scrollIntoView({block:"nearest"});return}if(q(),!l){let p=s.querySelector?.(".tasks-detail-rail");p&&p.scrollIntoView({block:"nearest"})}}function $(){clearTimeout(e.taskCenter._queryTimer),e.taskCenter.query="",e.taskCenter.status="all",e.taskCenter.type="all",e.taskCenter.onlyActionable=!1,e.taskCenter.operationOutputExpanded=!1,Y()}function A(){e.taskCenter.operationOutputExpanded=!e.taskCenter.operationOutputExpanded,q()}function d(){return e.tasks.some(i=>{let l=String(i.status||"").toLowerCase();return l==="running"||l==="queued"||l==="new"})}function c(){return!!e.platform?.probe_scheduler?.enabled}function m(){let i=e.platform?.probe_scheduler||{};return`${e.tasks.map(p=>`${p.id}:${p.status}:${p.attempt}:${p.finished_at||""}`).join("|")}#${i.last_finished_at||""}#${i.running?1:0}`}async function b({silent:i=!1}={}){if(e.taskCenter.isRefreshing)return;let l=m();e.taskCenter.isRefreshing=!0,i||q();let p=!1;try{if(await _(),e.taskCenter.lastRefreshedAt=new Date().toISOString(),i)l===m()&&(p=!0);else{let u=E();e.taskCenter.message=u.length?{type:"error",text:`\u5DF2\u5237\u65B0\uFF0C\u4F46${u.map(O=>w[O]).join("\u3001")}\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF0C\u8FD9\u91CC\u7684 0 \u4E0D\u4EE3\u8868\u6CA1\u6709\u3002`}:{type:"success",text:"\u4EFB\u52A1\u3001\u8282\u70B9\u548C\u63A2\u6D4B\u6570\u636E\u5DF2\u5237\u65B0\u3002"}}}catch(u){o(u)?e.taskCenter.message={type:"error",text:"\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u91CD\u65B0\u767B\u5F55\u540E\u518D\u5237\u65B0\u624D\u80FD\u770B\u5230\u6700\u65B0\u4EFB\u52A1\u3002"}:e.taskCenter.message={type:"error",text:`\u5237\u65B0\u5931\u8D25\uFF1A${u?.message||"\u672A\u77E5\u539F\u56E0"}\u3002\u5F53\u524D\u5217\u8868\u53EF\u80FD\u5DF2\u7ECF\u4E0D\u662F\u6700\u65B0\u3002`}}finally{e.taskCenter.isRefreshing=!1,p||q()}}function v(){return!!e.taskCenter.autoRefresh&&(d()||c())}function N(){let i=e.taskCenter.lastRefreshedAt;return i?Date.now()-new Date(i).getTime():Number.POSITIVE_INFINITY}function B(){if(!v()){e.taskCenter._pollTimer&&(P.clearInterval(e.taskCenter._pollTimer),e.taskCenter._pollTimer=null);return}e.taskCenter._pollTimer||(e.taskCenter._pollTimer=P.setInterval(()=>{s.visibilityState!=="hidden"&&v()&&(!d()&&N()<Fc||b({silent:!0}))},jc))}function z(i){e.taskCenter.autoRefresh=!!i,B(),q()}function M(i){let l=i?.node_id;if(!l)return null;if(i.type==="init_alpine"){let p=i.template||i.payload?.template||"alpine-base",u=typeof i.payload?.system_template_id=="string"&&i.payload.system_template_id.trim()?i.payload.system_template_id.trim():typeof p=="string"&&p.startsWith("system-template:")&&p.slice(16).trim()||null,O=e.nodes.find(K=>K.id===l);return{label:"\u91CD\u65B0\u521D\u59CB\u5316",successText:"\u5DF2\u91CD\u65B0\u89E6\u53D1\u521D\u59CB\u5316\u4EFB\u52A1\u3002",confirmation:`\u91CD\u65B0\u521D\u59CB\u5316\u4F1A\u5728\u8FD9\u53F0\u8282\u70B9\u4E0A\u91CD\u65B0\u6267\u884C\u88C5\u914D\u811A\u672C\uFF1A\u4F1A\u91CD\u542F sshd \u670D\u52A1\u3001\u91CD\u5199 /etc/airport/node.env\uFF0C\u5E76\u53EF\u80FD\u8986\u76D6\u5DF2\u6709\u914D\u7F6E\u3002

\u8282\u70B9\uFF1A${r(O)}
\u6A21\u677F\uFF1A${u?`\u7CFB\u7EDF\u6A21\u677F ${u}`:p}`,url:`/api/v1/nodes/${encodeURIComponent(l)}/init`,options:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...u?{system_template_id:u,...i.payload?.template_snapshot?{template_snapshot:i.payload.template_snapshot}:{}}:{template:p}})}}}return i.type==="probe_node"?{label:"\u7ACB\u5373\u590D\u63A2",successText:"\u5DF2\u91CD\u65B0\u89E6\u53D1\u8282\u70B9\u590D\u63A2\u3002",url:`/api/v1/nodes/${encodeURIComponent(l)}/probe`,options:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({probe_type:i.payload?.probe_type||"full_stack"})}}:null}async function R(i){if(!i)return;let l=I();if(l.has(i))return;let p=e.tasks.find(O=>O.id===i);if(!p){e.taskCenter.message={type:"error",text:"\u5F53\u524D\u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u66F4\u65B0\u3002"},q();return}let u=M(p);if(!u){e.taskCenter.message={type:"error",text:"\u5F53\u524D\u4EFB\u52A1\u6682\u4E0D\u652F\u6301\u76F4\u63A5\u91CD\u8BD5\uFF0C\u8BF7\u524D\u5F80\u5BF9\u5E94\u8282\u70B9\u5904\u7406\u3002"},q();return}if(!(u.confirmation&&!await Ce({title:u.label||"\u786E\u8BA4\u6267\u884C\u4EFB\u52A1",message:u.confirmation,confirmLabel:"\u6267\u884C",danger:!0}))){l.add(i),T(),q();try{let O=await a(u.url,u.options),K=await O.json().catch(()=>({}));if(!O.ok)throw new Error(K.details?.join("\uFF0C")||K.message||`${u.label}\u5931\u8D25`);await _(),e.taskCenter.lastRefreshedAt=new Date().toISOString(),e.taskCenter.selectedTaskId=K.task?.id||i,e.taskCenter.message={type:"success",text:u.successText},q()}catch(O){e.taskCenter.message={type:"error",text:O instanceof Error?`${u.label}\u5931\u8D25\uFF1A${O.message}`:`${u.label}\u5931\u8D25`}}finally{l.delete(i),q(),B()}}}return{refreshTasksView:b,resetTaskFilters:$,selectTask:H,setAutoRefresh:z,setOnlyActionable:re,setTaskQuery:se,setTaskQueryDraft:te,setTaskStatus:X,setTaskType:Z,syncAutoRefreshPoll:B,toggleOperationOutputExpanded:A,triggerTaskAction:R}}function Eo(t){let{actions:e,documentRef:s=document}=t,a=s.getElementById("task-query");if(a){let n=!1;a.addEventListener("compositionstart",()=>{n=!0}),a.addEventListener("compositionend",r=>{n=!1,e.setTaskQuery(r.currentTarget.value)}),a.addEventListener("input",r=>{if(n){e.setTaskQueryDraft(r.currentTarget.value);return}e.setTaskQuery(r.currentTarget.value)})}s.getElementById("task-status")?.addEventListener("change",n=>{e.setTaskStatus(n.currentTarget.value)}),s.getElementById("task-type")?.addEventListener("change",n=>{e.setTaskType(n.currentTarget.value)}),s.getElementById("task-only-actionable")?.addEventListener("change",n=>{e.setOnlyActionable(!!n.currentTarget.checked)}),s.getElementById("task-auto-refresh")?.addEventListener("change",n=>{e.setAutoRefresh(!!n.currentTarget.checked)}),s.getElementById("task-filters-reset")?.addEventListener("click",()=>{e.resetTaskFilters()}),s.getElementById("task-filters-reset-inline")?.addEventListener("click",()=>{e.resetTaskFilters()}),s.getElementById("task-load-retry")?.addEventListener("click",async()=>{await e.refreshTasksView()}),s.getElementById("task-refresh")?.addEventListener("click",async()=>{await e.refreshTasksView()}),s.querySelectorAll("[data-task-select]").forEach(n=>{let r=n.getAttribute("data-task-select");n.addEventListener("click",()=>{e.selectTask(r)}),n.addEventListener("keydown",o=>{o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),e.selectTask(r))})}),s.querySelectorAll("[data-task-trigger]").forEach(n=>{n.addEventListener("click",async r=>{r.stopPropagation(),!(n.disabled||n.getAttribute("aria-busy")==="true")&&await e.triggerTaskAction(n.getAttribute("data-task-trigger"))})}),s.querySelectorAll("[data-task-init]").forEach(n=>{n.addEventListener("click",async r=>{r.stopPropagation(),!(n.disabled||n.getAttribute("aria-busy")==="true")&&await e.triggerTaskAction(n.getAttribute("data-task-init"))})}),s.querySelectorAll("[data-task-operation-toggle]").forEach(n=>{n.addEventListener("click",()=>{e.toggleOperationOutputExpanded()})})}var Io={failed:0,running:1,queued:2,new:3,partial:4,success:5},qc={access_mode:"\u63A5\u5165\u65B9\u5F0F",business_access_mode:"\u4E1A\u52A1\u94FE\u8DEF",entry_node_id:"\u5165\u53E3\u8282\u70B9",init_task_id:"\u521D\u59CB\u5316\u4EFB\u52A1",management_access_mode:"\u7BA1\u7406\u94FE\u8DEF",node_group_id:"\u8282\u70B9\u7EC4",profile_id:"\u534F\u8BAE\u6A21\u677F",probe_type:"\u63A2\u6D4B\u7C7B\u578B",reason:"\u89E6\u53D1\u539F\u56E0",relay_label:"\u4E2D\u8F6C\u6807\u7B7E",relay_node_id:"\u4E2D\u8F6C\u8282\u70B9",relay_strategy:"\u4E2D\u8F6C\u7B56\u7565",release_id:"\u53D1\u5E03\u8BB0\u5F55",requested_management_access_mode:"\u7533\u8BF7\u7684\u7BA1\u7406\u94FE\u8DEF",route_label:"\u94FE\u8DEF\u6807\u7B7E",ssh_user:"SSH \u7528\u6237",strategy_candidates:"\u5019\u9009\u7B56\u7565",system_template_id:"\u7CFB\u7EDF\u6A21\u677F",template:"\u521D\u59CB\u5316\u6A21\u677F",template_snapshot:"\u6A21\u677F\u5FEB\u7167",target_family:"\u76EE\u6807\u5730\u5740\u65CF",target_host:"\u76EE\u6807\u5730\u5740",target_port:"\u76EE\u6807\u7AEF\u53E3",timeout_ms:"\u8D85\u65F6",upstream_host:"\u4E0A\u6E38\u5730\u5740",upstream_port:"\u4E0A\u6E38\u7AEF\u53E3",user_ids:"\u7528\u6237\u5217\u8868"},zc={direct:"\u76F4\u8FDE",relay:"\u4E2D\u8F6C",full_stack:"\u5168\u94FE\u8DEF",tcp:"TCP",ssh:"SSH",http:"HTTP",https:"HTTPS",ipv4:"IPv4",ipv6:"IPv6",manual_probe:"\u624B\u52A8\u590D\u63A2"},Gc=6,Vc=300;function Lo(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,formatDateTime:r,formatDuration:o,formatRelativeTime:_,formatTaskRound:S,getCollectionHealth:P=()=>null,getNodeDisplayName:T,getTaskDisplayTitle:I,getTaskSummary:g,isUnauthorizedError:w=()=>!1,nodeDetailHref:E=y=>`/node.html?id=${encodeURIComponent(y)}`,page:C,probeReasonLabel:f,probeStageLabel:h,refreshRuntimeData:D,renderCurrentContent:q,resolveDurationMs:G,resolveTaskNode:Y,statusClassName:se,statusText:te,taskStatusClassName:X,taskStatusText:Z,terminalOperationHref:re=y=>`/terminal.html?operation_id=${encodeURIComponent(y)}#terminal-output-panel`,windowRef:H=window}=t,$=Co({appState:e,documentRef:s,fetchImpl:n,getCollectionHealth:P,getNodeDisplayName:T,isUnauthorizedError:w,refreshRuntimeData:D,renderCurrentContent:q,windowRef:H});function A(y){return y?.type==="init_alpine"||y?.type==="probe_node"}function d(y){let j=String(e.taskCenter.query||"").trim().toLowerCase(),k=String(e.taskCenter.status||"all").toLowerCase(),V=String(e.taskCenter.type||"all").toLowerCase(),ae=!!e.taskCenter.onlyActionable;return y.filter(J=>{let ce=Y(J,e.nodes),F=String(J.status||"new").toLowerCase(),ue=String(J.type||"").toLowerCase(),he=[J.id,I(J),g(J),es(J),ce?T(ce):J.node_id||"",J.trigger||""].join(" ").toLowerCase();return!(j&&!he.includes(j)||k!=="all"&&F!==k||V!=="all"&&ue!==V||ae&&!A(J))}).sort((J,ce)=>{let F=Io[String(J.status||"new").toLowerCase()]??9,ue=Io[String(ce.status||"new").toLowerCase()]??9;return F!==ue?F-ue:String(ce.scheduled_at||ce.created_at||"").localeCompare(String(J.scheduled_at||J.created_at||""))})}function c(y){if(y.length===0){e.taskCenter.selectedTaskId=null,e.taskCenter.operationOutputExpanded=!1;return}let j=e.taskCenter.selectedTaskId;j&&y.some(k=>k.id===j)||(e.taskCenter.selectedTaskId=null,e.taskCenter.operationOutputExpanded=!1)}function m(y){let j=e.taskCenter.pendingActionTaskIds;return j instanceof Set?j.has(y):Array.isArray(j)?j.includes(y):!1}function b(y,{fullLabel:j}){let k=m(y.id),V=k?"\u590D\u63A2\u4E2D":j?"\u7ACB\u5373\u590D\u63A2":"\u590D\u63A2";return`<button class="button ghost task-action-button${k?" is-loading":""}" type="button" data-task-trigger="${a(y.id)}"${k?' disabled aria-busy="true"':""}>${V}</button>`}function v(y){return y.type==="probe_node"?b(y,{fullLabel:!1}):y.type==="init_alpine"?'<span class="tiny muted">\u9009\u4E2D\u67E5\u770B\u5904\u7F6E</span>':'<span class="tiny muted">\u65E0\u76F4\u63A5\u52A8\u4F5C</span>'}function N(y){return String(y||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim()}function B(y){return y?.operation_id&&e.operations.find(j=>j.id===y.operation_id)||null}function z(y,j){return!y||!Array.isArray(y.targets)?null:y.targets.find(k=>k.node_id===j?.node_id)||y.targets[0]||null}function M(y){return!y?.id||!Array.isArray(e.probes)?null:e.probes.find(j=>j.task_id===y.id)||null}function R(y){let j=G(y);return j==null?null:o(j)}function i(y){let j=y.scheduled_at||y.created_at;if(!j)return"<span>-</span>";let k=new Date(j),V=Number.isNaN(k.getTime())?"":k.toISOString();return`<time datetime="${a(V)}" title="${a(r(j))}">${a(_(j))}</time>`}function l(y){let j=Number(y||0);return j>0?`\u6BCF\u8F6E ${j} \u53F0`:"\u6BCF\u8F6E\u8986\u76D6\u5168\u90E8\u7B26\u5408\u6761\u4EF6\u8282\u70B9"}function p(y,j){return j?.status==="error"?{tone:"badge badge-degraded",label:"\u5DE1\u68C0\u72B6\u6001\u672A\u77E5",detail:`\u5E73\u53F0\u4E0A\u4E0B\u6587\u8BFB\u53D6\u5931\u8D25\uFF08${j.error||"\u672A\u77E5\u539F\u56E0"}\uFF09\uFF0C\u6B64\u5904\u7684\u542F\u7528\u72B6\u6001\u4E0D\u53EF\u4FE1\u3002${j.ok_at?`\u6700\u8FD1\u6210\u529F\u8BFB\u53D6\uFF1A${_(j.ok_at)}\u3002`:"\u5C1A\u65E0\u6210\u529F\u8BFB\u53D6\u8BB0\u5F55\u3002"}`}:y?.enabled?y.running?{tone:"badge badge-running",label:"\u5DE1\u68C0\u8FDB\u884C\u4E2D",detail:u(y)}:y.last_error?{tone:"badge badge-degraded",label:"\u5DE1\u68C0\u6700\u8FD1\u5F02\u5E38",detail:`${y.last_error}\u3002${u(y)}`}:{tone:"badge badge-active",label:"\u5DE1\u68C0\u7A7A\u95F2",detail:u(y)}:{tone:"badge badge-new",label:"\u5468\u671F\u5DE1\u68C0\u672A\u542F\u7528",detail:`\u5173\u95ED\u72B6\u6001\u4E0B\u4EFB\u52A1\u53EA\u6765\u81EA\u8282\u70B9\u6CE8\u518C\u548C\u4F60\u624B\u52A8\u89E6\u53D1\u7684\u590D\u63A2\u3002${y?.interval_ms?`\uFF08\u8282\u594F ${o(y.interval_ms)}\uFF0C${l(y.batch_size)}\uFF09`:""}`}}function u(y){let j=[];return y?.last_run_summary&&j.push(O(y.last_run_summary)),y?.last_finished_at&&j.push(`\u5B8C\u6210\u4E8E ${_(y.last_finished_at)}`),y?.next_run_at&&j.push(`\u4E0B\u4E00\u8F6E ${_(y.next_run_at)}`),j.length===0?`\u8FD8\u6CA1\u6709\u5468\u671F\u5DE1\u68C0\u8BB0\u5F55\uFF0C${l(y?.batch_size)}\u3002`:`${j.join(" \xB7 ")}\u3002`}function O(y){if(!y||typeof y!="object")return"\u8FD8\u6CA1\u6709\u5468\u671F\u5DE1\u68C0\u8BB0\u5F55";let j=Number(y.total||0),k=Number(y.success||0),V=Number(y.failed||0),ae=Number(y.skipped||0);if(j<=0&&V<=0&&ae<=0)return"\u6700\u8FD1\u4E00\u8F6E\u6CA1\u6709\u53EF\u5DE1\u68C0\u8282\u70B9";let J=[`\u5DE1\u68C0 ${j} \u53F0`,`\u6210\u529F ${k} \u53F0`];return V>0&&J.push(`\u5931\u8D25 ${V} \u53F0`),ae>0&&J.push(`\u8DF3\u8FC7 ${ae} \u53F0`),J.join(" \xB7 ")}function K(y){let j=String(y||"").toLowerCase();return{bootstrap_register:"bootstrap \u6CE8\u518C",bootstrap_refresh:"bootstrap \u5237\u65B0",bootstrap_auto_probe:"\u6CE8\u518C\u540E\u81EA\u52A8\u9996\u63A2",scheduled_probe:"\u5468\u671F\u5DE1\u68C0\u8C03\u5EA6",manual_probe:"\u624B\u52A8\u590D\u63A2",manual:"\u624B\u52A8\u89E6\u53D1",init_alpine:"\u521D\u59CB\u5316\u4EFB\u52A1",publish_proxy_config:"\u4EE3\u7406\u914D\u7F6E\u53D1\u5E03",restart_service:"\u670D\u52A1\u91CD\u542F",system_user_apply:"\u7CFB\u7EDF\u7528\u6237\u4E0B\u53D1",system_template_apply:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1"}[j]||j||"-"}function W(y,j){let k=String(y||"").toLowerCase();if(typeof j=="boolean")return j?"\u662F":"\u5426";if(Array.isArray(j))return j.length>0?j.map(ae=>W(k,ae)).join(" / "):"\u7A7A";if(j!==null&&typeof j=="object")return JSON.stringify(j);let V=String(j??"");return k==="timeout_ms"?o(Number(V)||0):(k.endsWith("access_mode")||k==="probe_type"||k==="reason")&&zc[V.toLowerCase()]||V}function U(y,{escapeHtmlFn:j}){let k=y.reason_code||y.error_message,V=k?f(k):null;return`
      <div class="task-probe-evidence">
        ${[["\u539F\u56E0",V],["\u5931\u8D25\u9636\u6BB5",y.error_stage?h(y.error_stage):null],["\u63A2\u6D4B\u76EE\u6807",y.target||null],["\u8017\u65F6",Number.isFinite(Number(y.latency_ms))?o(Number(y.latency_ms)):null],["\u5065\u5EB7\u5206",y.health_score==null?null:`${y.health_score} / 100`],["\u539F\u59CB\u9519\u8BEF",y.error_message&&f(y.error_message)!==V?y.error_message:null]].filter(([,J])=>J!=null&&J!=="").map(([J,ce])=>`
              <div class="kv-row">
                <span>${j(J)}</span>
                <strong>${j(String(ce))}</strong>
              </div>
            `).join("")}
      </div>
    `}function x(){let y=e.tasks,j=e.platform?.probe_scheduler||null,k=P("tasks"),V=P("platform-context"),ae=p(j,V),J=ve=>String(ve.status||"new").toLowerCase(),ce=y.filter(ve=>J(ve)==="failed").length,F=y.filter(ve=>J(ve)==="running").length,ue=y.filter(ve=>J(ve)==="success").length,he=y.filter(ve=>J(ve)==="new"||J(ve)==="queued").length,$e=d(y);c($e);let ge=$e.find(ve=>ve.id===e.taskCenter.selectedTaskId)||null,ee=$e.length?$e.map(ve=>{let Ge=Y(ve,e.nodes),pt=ge?.id===ve.id,mt=R(ve);return`
              <tr class="${pt?"task-row-selected":""}" data-task-select="${a(ve.id)}" tabindex="0" aria-label="${a(`${I(ve)}\uFF0C${Ge?T(Ge):"\u672A\u5173\u8054\u8282\u70B9"}\uFF0C${Z(ve.status)}${pt?"\uFF0C\u5DF2\u9009\u4E2D":"\uFF0C\u56DE\u8F66\u67E5\u770B\u5904\u7F6E\u8BE6\u60C5"}`)}">
                <td><div class="node-meta"><span class="node-name">${a(I(ve))}</span><span class="node-id mono">${a(ve.id)}</span></div></td>
                <td class="task-node-cell">${a(Ge?T(Ge):ve.node_id||"-")}</td>
                <td><div class="task-status-cell"><span class="${X(ve.status)}">${Z(ve.status)}</span><span class="tiny muted">${a(S(ve))}${mt?` \xB7 ${a(mt)}`:""}</span></div></td>
                <td>${i(ve)}</td>
                <td class="task-summary-cell task-col-summary"><span class="task-summary-text">${a(g(ve))}</span></td>
                <td>${v(ve)}</td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">${y.length>0?'\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u4EFB\u52A1\u3002<button class="button ghost link-like" type="button" id="task-filters-reset-inline">\u6E05\u7A7A\u7B5B\u9009</button>':k?.status==="error"?`\u4EFB\u52A1\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${a(k.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684 0 \u6761\u4E0D\u4EE3\u8868\u6CA1\u6709\u4EFB\u52A1\u3002<button class="button ghost link-like" type="button" id="task-load-retry">\u91CD\u8BD5</button>`:"\u5F53\u524D\u8FD8\u6CA1\u6709\u771F\u5B9E\u4EFB\u52A1\u3002\u4E0B\u4E00\u53F0\u65B0\u8282\u70B9\u5B8C\u6210 bootstrap \u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u51FA\u73B0\u521D\u59CB\u5316\u548C\u9996\u63A2\u4EFB\u52A1\u3002"}</div>
          </td>
        </tr>
      `,Q=ge?Y(ge,e.nodes):null,ie=ge?B(ge):null,oe=ge?M(ge):null,de=ge&&ie?z(ie,ge):null,fe=N(de?.output_text||de?.output?.join(`
`)||""),ye=fe?fe.split(`
`):[],Se=!!e.taskCenter.operationOutputExpanded,be=40,ke=Se||ye.length<=be?fe:ye.slice(-be).join(`
`),le=String(ge?.status||"new").toLowerCase(),Ee=["success","failed","partial"].includes(le),Ie=ge?R(ge):null,Pe=ge?[["\u4EFB\u52A1\u7C7B\u578B",es(ge)],["\u89E6\u53D1\u65B9\u5F0F",K(ge.trigger)],["\u76EE\u6807\u8282\u70B9",Q?T(Q):ge.node_id||"-"],["\u5F53\u524D\u72B6\u6001",Z(ge.status)],["\u6267\u884C\u8F6E\u6B21",S(ge)],["\u8BA1\u5212\u65F6\u95F4",r(ge.scheduled_at||ge.created_at)],Ie?["\u672C\u6B21\u8017\u65F6",Ie]:null,["\u5173\u8054\u6267\u884C",ge.operation_id||"\u65E0"]].filter(Boolean):[],tt=ge?Object.entries(ge.payload||{}).filter(([,ve])=>ve!==null&&ve!==""&&ve!==!1):[],ze=tt.slice(0,Gc*2).map(([ve,Ge])=>[qc[String(ve).toLowerCase()]||ve,W(ve,Ge)]),Qe=Array.isArray(ge?.log_excerpt)?ge.log_excerpt:[],xt=ge?I(ge):null,dt=ie?{title:"\u5173\u8054\u6267\u884C\u56DE\u663E",lead:"\u8FD9\u91CC\u5C55\u793A\u5F53\u524D\u4EFB\u52A1\u7ED1\u5B9A\u7684\u771F\u5B9E\u6267\u884C\u7ED3\u679C\uFF0C\u5B8C\u6574\u89C6\u56FE\u53EF\u8DF3\u5230\u8FD0\u7EF4\u7EC8\u7AEF\u3002"}:oe?{title:"\u63A2\u6D4B\u7ED3\u8BBA",lead:"\u8FD9\u6761\u4EFB\u52A1\u7531\u63A7\u5236\u9762\u76F4\u63A5\u63A2\u6D4B\u5B8C\u6210\uFF0C\u4E0B\u9762\u662F\u63A2\u6D4B\u8BB0\u5F55\u91CC\u7684\u7ED3\u8BBA\u3002"}:le==="running"?{title:"\u6267\u884C\u56DE\u663E",lead:"\u4EFB\u52A1\u6B63\u5728\u6267\u884C\uFF0C\u63A7\u5236\u9762\u4F1A\u5728\u62FF\u5230\u7ED3\u679C\u540E\u5237\u65B0\u8FD9\u4E00\u680F\u3002"}:Ee?{title:"\u6267\u884C\u56DE\u663E",lead:"\u8FD9\u7C7B\u4EFB\u52A1\u7531\u63A7\u5236\u9762\u76F4\u63A5\u6267\u884C\uFF0C\u6CA1\u6709\u751F\u6210\u6267\u884C\u6216\u63A2\u6D4B\u8BB0\u5F55\uFF1B\u5931\u8D25\u539F\u56E0\u770B\u4E0B\u65B9\u4EFB\u52A1\u6458\u8981\u65E5\u5FD7\u3002"}:{title:"\u6267\u884C\u56DE\u663E",lead:"\u4EFB\u52A1\u8FD8\u6CA1\u5F00\u59CB\u6267\u884C\uFF0C\u6682\u65F6\u6CA1\u6709\u53EF\u770B\u7684\u56DE\u663E\u3002"},Ft=ge?`
        <aside class="aside-stack tasks-detail-rail">
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u4EFB\u52A1\u6458\u8981</h3><p>\u628A\u5F53\u524D\u4EFB\u52A1\u7684\u4E0A\u4E0B\u6587\u548C\u5904\u7F6E\u5165\u53E3\u6536\u5728\u4E00\u4FA7\u3002</p></div></div>
              <div class="detail-kv task-detail-kv">
                ${Pe.map(([ve,Ge])=>`
                      <div class="kv-row">
                        <span>${a(ve)}</span>
                        <strong>${a(String(Ge))}</strong>
                      </div>
                    `).join("")}
              </div>
              <div class="task-detail-actions">
                ${Q?`<a class="button ghost" href="${E(Q.id)}">\u524D\u5F80\u8282\u70B9</a>`:""}
                ${ie?`<a class="button ghost" href="${re(ie.id)}">\u67E5\u770B\u5B8C\u6574\u6267\u884C</a>`:""}
                ${ge.type==="probe_node"?b(ge,{fullLabel:!0}):""}
                ${ge.type==="init_alpine"?`<button class="button ghost task-action-button${m(ge.id)?" is-loading":""}" type="button" data-task-init="${a(ge.id)}"${m(ge.id)?' disabled aria-busy="true"':""}>${m(ge.id)?"\u521D\u59CB\u5316\u4E2D...":"\u91CD\u65B0\u521D\u59CB\u5316"}</button>`:""}
              </div>
            </div>
          </section>
          <section class="panel task-operation-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${a(dt.title)}</h3>
                  <p>${a(dt.lead)}</p>
                </div>
                ${ie?`<span class="${se(de?.status||ie.status)}">${te(de?.status||ie.status)}</span>`:oe?`<span class="${oe.success?"badge badge-active":"badge badge-degraded"}">${oe.success?"\u63A2\u6D4B\u901A\u8FC7":"\u63A2\u6D4B\u5931\u8D25"}</span>`:""}
              </div>
              ${ie?`
                    <div class="task-operation-meta">
                      <div class="task-operation-kv"><span>\u6267\u884C\u65B9\u5F0F</span><strong>${a(ie.mode==="script"?"\u811A\u672C":"\u547D\u4EE4")}</strong></div>
                      <div class="task-operation-kv"><span>\u6267\u884C\u8BB0\u5F55</span><strong class="mono">${a(ie.id)}</strong></div>
                      <div class="task-operation-kv"><span>\u76EE\u6807\u56DE\u663E</span><strong>${a(de?.hostname||ge?.node_id||"-")}</strong></div>
                      <div class="task-operation-kv"><span>\u5B8C\u6210\u65F6\u95F4</span><strong>${a(de?.finished_at?_(de.finished_at):ie.finished_at?_(ie.finished_at):"\u672A\u5B8C\u6210")}</strong></div>
                    </div>
                    ${ye.length>be?`
                          <div class="task-operation-toggle-row">
                            <span class="tiny">\u5F53\u524D\u5171\u6709 ${ye.length} \u884C\u56DE\u663E</span>
                            <button class="button ghost" type="button" data-task-operation-toggle="true">
                              ${Se?"\u6536\u8D77\u56DE\u663E":`\u5C55\u5F00\u5168\u90E8\uFF08\u663E\u793A ${ye.length} \u884C\uFF09`}
                            </button>
                          </div>
                        `:""}
                    <div class="task-operation-window">
                      <div class="task-operation-window-head">
                        <span>${a(de?.summary||ie.title||"\u6267\u884C\u56DE\u663E")}</span>
                        <span>${a(de?.transport_label||"-")}</span>
                      </div>
                      <pre class="task-linked-output">${a(ke||"[\u65E0\u5B8C\u6574\u8F93\u51FA] \u5F53\u524D\u6267\u884C\u8BB0\u5F55\u672A\u8FD4\u56DE\u6807\u51C6\u8F93\u51FA\u6216\u9519\u8BEF\u8F93\u51FA\u3002")}</pre>
                    </div>
                  `:oe?U(oe,{escapeHtmlFn:a}):'<div class="empty">\u5F53\u524D\u4EFB\u52A1\u6CA1\u6709\u53EF\u5C55\u793A\u7684\u6267\u884C\u6216\u63A2\u6D4B\u8BB0\u5F55\u3002</div>'}
            </div>
          </section>
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u4EFB\u52A1\u6458\u8981\u65E5\u5FD7</h3><p>\u4EFB\u52A1\u4FA7\u7559\u4E0B\u7684\u6458\u5F55\uFF0C\u901A\u5E38\u662F\u5224\u65AD\u5931\u8D25\u539F\u56E0\u6700\u76F4\u63A5\u7684\u4E00\u624B\u4FE1\u606F\u3002</p></div></div>
              <div class="event-list task-log-list">
                ${Qe.length>0?Qe.map(ve=>`
                            <div class="event">
                              <p>${a(ve)}</p>
                            </div>
                          `).join(""):'<div class="event"><strong>\u6682\u65E0\u4EFB\u52A1\u65E5\u5FD7</strong><p>\u4EFB\u52A1\u5F00\u59CB\u6267\u884C\u540E\uFF0C\u8FD9\u91CC\u4F1A\u7EE7\u7EED\u663E\u793A\u6458\u5F55\u5185\u5BB9\u3002</p></div>'}
              </div>
            </div>
          </section>
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u89E6\u53D1\u53C2\u6570</h3><p>\u786E\u8BA4\u8FD9\u6761\u4EFB\u52A1\u5728\u63A2\u4EC0\u4E48\u3001\u8DD1\u4EC0\u4E48\u3001\u4F1A\u843D\u5230\u54EA\u53F0\u673A\u5668\u4E0A\u3002</p></div></div>
              ${ze.length>0?`
                    <div class="detail-kv task-detail-kv">
                      ${ze.map(([ve,Ge])=>`
                            <div class="kv-row">
                              <span>${a(ve)}</span>
                              <strong>${a(String(Ge))}</strong>
                            </div>
                          `).join("")}
                    </div>
                    ${tt.length>ze.length?`<p class="tiny muted">\u53E6\u6709 ${tt.length-ze.length} \u9879\u7A7A\u503C\u6216\u91CD\u590D\u53C2\u6570\u672A\u5C55\u793A\u3002</p>`:""}
                  `:'<div class="empty">\u5F53\u524D\u4EFB\u52A1\u6CA1\u6709\u989D\u5916\u53C2\u6570\u3002</div>'}
            </div>
          </section>
        </aside>
      `:"";e.taskCenter.lastRefreshedAt||(e.taskCenter.lastRefreshedAt=new Date().toISOString());let qt=r(e.taskCenter.lastRefreshedAt),ut=e.taskCenter.lastRefreshedAt?Math.max(0,Math.round((Date.now()-new Date(e.taskCenter.lastRefreshedAt).getTime())/1e3)):null,We=ut!=null&&ut>Vc;return`
      <section class="panel fade-up tasks-list-panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u4EFB\u52A1\u6C60</h3>
              <p>\u6309\u5904\u7F6E\u4F18\u5148\u7EA7\u6392\u5E8F\uFF1A\u5931\u8D25\u548C\u5728\u6267\u884C\u7684\u4EFB\u52A1\u6392\u5728\u6700\u524D\u3002</p>
            </div>
            <div class="provider-pill">${xt?`\u5DF2\u9009\uFF1A${a(xt)}`:`\u5171 ${$e.length} \u6761${k?.status==="error"?" \xB7 \u672A\u786E\u8BA4":""}`}</div>
          </div>
          <div class="tasks-status-bar">
            <div class="tasks-counts">
              <span class="tasks-count${ce>0?" danger":""}"><span>\u5931\u8D25</span><strong>${ce}</strong></span>
              <span class="tasks-count"><span>\u5F85\u5904\u7406</span><strong>${he}</strong></span>
              <span class="tasks-count${F>0?" running":""}"><span>\u6267\u884C\u4E2D</span><strong>${F}</strong></span>
              <span class="tasks-count${ue>0?" success":""}"><span>\u5DF2\u6210\u529F</span><strong>${ue}</strong></span>
              <span class="tasks-count muted"><span>\u7B5B\u9009\u540E</span><strong>${$e.length} / ${y.length}</strong></span>
            </div>
            <div class="tasks-scheduler-note">
              <span class="${ae.tone}">${a(ae.label)}</span>
              <span class="tiny">${a(ae.detail)}</span>
            </div>
          </div>
          <div class="tasks-filter-toolbar">
            <div class="field tasks-filter-toolbar-search">
              <label for="task-query">\u641C\u7D22\u4EFB\u52A1</label>
              <input id="task-query" value="${a(e.taskCenter.query)}" placeholder="\u4EFB\u52A1\u540D / \u8282\u70B9\u540D / \u4EFB\u52A1 ID / \u89E6\u53D1\u65B9\u5F0F" />
            </div>
            <div class="field tasks-filter-toolbar-field">
              <label for="task-status">\u72B6\u6001</label>
              <select id="task-status">
                <option value="all"${e.taskCenter.status==="all"?" selected":""}>\u5168\u90E8</option>
                <option value="new"${e.taskCenter.status==="new"?" selected":""}>\u5F85\u6267\u884C</option>
                <option value="queued"${e.taskCenter.status==="queued"?" selected":""}>\u6392\u961F\u4E2D</option>
                <option value="running"${e.taskCenter.status==="running"?" selected":""}>\u6267\u884C\u4E2D</option>
                <option value="success"${e.taskCenter.status==="success"?" selected":""}>\u5DF2\u6210\u529F</option>
                <option value="failed"${e.taskCenter.status==="failed"?" selected":""}>\u5931\u8D25</option>
                <option value="partial"${e.taskCenter.status==="partial"?" selected":""}>\u90E8\u5206\u6210\u529F</option>
              </select>
            </div>
            <div class="field tasks-filter-toolbar-field">
              <label for="task-type">\u4EFB\u52A1\u7C7B\u578B</label>
              <select id="task-type">
                <option value="all"${e.taskCenter.type==="all"?" selected":""}>\u5168\u90E8</option>
                <option value="init_alpine"${e.taskCenter.type==="init_alpine"?" selected":""}>\u521D\u59CB\u5316</option>
                <option value="probe_node"${e.taskCenter.type==="probe_node"?" selected":""}>\u5DE1\u68C0</option>
              </select>
            </div>
            <label class="tasks-actionable-toggle">
              <input id="task-only-actionable" type="checkbox"${e.taskCenter.onlyActionable?" checked":""} />
              <span>\u53EA\u770B\u53EF\u91CD\u8BD5\u7684\u4EFB\u52A1</span>
            </label>
            <div class="tasks-filter-toolbar-actions">
              <button class="button ghost" type="button" id="task-filters-reset">\u6E05\u7A7A\u7B5B\u9009</button>
              <button class="button ghost task-refresh-button${e.taskCenter.isRefreshing?" is-loading":""}" type="button" id="task-refresh"${e.taskCenter.isRefreshing?' disabled aria-busy="true"':""}>${e.taskCenter.isRefreshing?"\u5237\u65B0\u4E2D...":"\u5237\u65B0\u4EFB\u52A1"}</button>
            </div>
          </div>
          <div class="tasks-refresh-meta">
            <label class="tasks-auto-refresh-toggle">
              <input id="task-auto-refresh" type="checkbox"${e.taskCenter.autoRefresh?" checked":""} />
              <span>\u6709\u4EFB\u52A1\u672A\u5B8C\u6210\u6216\u5DE1\u68C0\u5728\u8DD1\u65F6\u81EA\u52A8\u5237\u65B0</span>
            </label>
            <span class="tiny muted${We?" is-stale":""}" id="task-data-time">\u6570\u636E\u65F6\u95F4 ${a(qt)}${We?` \xB7 \u5DF2 ${Math.floor(ut/60)} \u5206\u949F\u672A\u5237\u65B0\uFF0C\u53EF\u80FD\u5DF2\u8FC7\u671F`:""}</span>
          </div>
          ${e.taskCenter.message?`<div class="message ${e.taskCenter.message.type}" role="status" aria-live="polite">${a(e.taskCenter.message.text)}</div>`:""}
          <div class="tasks-workspace${ge?" has-selection":""}">
            <div class="table-shell tasks-table-shell">
              <table class="list-table" aria-label="\u4EFB\u52A1\u5217\u8868">
                <colgroup>
                  <col class="task-col-task">
                  <col class="task-col-node">
                  <col class="task-col-status">
                  <col class="task-col-time">
                  <col class="task-col-summary">
                  <col class="task-col-action">
                </colgroup>
                <thead>
                  <tr><th scope="col">\u4EFB\u52A1</th><th scope="col">\u76EE\u6807\u8282\u70B9</th><th scope="col">\u72B6\u6001</th><th scope="col">\u8BA1\u5212\u65F6\u95F4</th><th scope="col" class="task-col-summary">\u8BF4\u660E</th><th scope="col">\u52A8\u4F5C</th></tr>
                </thead>
                <tbody>${ee}</tbody>
              </table>
            </div>
            ${Ft}
          </div>
        </div>
      </section>
    `}function L(){C==="tasks"&&(Eo({actions:$,documentRef:s}),$.syncAutoRefreshPoll())}return{renderTasksPage:x,setupTasksPage:L}}function Po(t){let{appState:e,daysUntil:s,documentRef:a,escapeHtml:n,fetchImpl:r=fetch,formatDate:o,formatRelativeTime:_,formatTokenUsage:S,getBootstrapCommand:P,getEffectiveTokenStatus:T,getPrimaryBootstrapToken:I,maskTokenValue:g,navigatorRef:w,page:E,renderCurrentContent:C,renderPlatformSshPanel:f,renderPlatformSshSummaryPanel:h,statusClassName:D,statusText:q,upsertBootstrapToken:G,windowRef:Y}=t;function se(){let X=e.tokens,Z=X.filter(c=>T(c)==="active"),re=X.filter(c=>T(c)==="disabled"),H=X.filter(c=>{let m=T(c);if(m==="expired"||m==="exhausted")return!0;let b=s(c.expires_at);return b!==null&&b<=7}),$=I(),A=e.tokenConsole.lastCreatedToken,d=X.length?X.map(c=>{let m=T(c),b=m==="disabled"?"\u91CD\u65B0\u542F\u7528":"\u505C\u7528",v=["active","disabled"].includes(m);return`
          <tr>
            <td>
              <div class="node-meta">
                <span class="node-name">${n(c.label||c.id)}</span>
                <span class="node-id mono">${n(c.id)}</span>
              </div>
            </td>
            <td><span class="${D(m)}">${q(m)}</span></td>
            <td>
              <div class="ops-inline-meta">
                <strong>${S(c)}</strong>
                <span class="tiny">${c.last_used_at?`\u6700\u8FD1 ${n(_(c.last_used_at))}`:"\u672A\u4F7F\u7528"}</span>
                ${c.last_used_node_id?`<span class="tiny mono">${n(c.last_used_node_id)}</span>`:""}
              </div>
            </td>
            <td>${o(c.expires_at)}</td>
            <td>${n(c.note||"-")}</td>
            <td>
              <div class="token-actions">
                <button class="button ghost token-table-button" type="button" data-token-copy="${n(c.id)}">\u590D\u5236\u63A5\u7BA1\u547D\u4EE4</button>
                ${v?`<button class="button quiet token-inline-action" type="button" data-token-toggle="${n(c.id)}" data-next-status="${m==="disabled"?"active":"disabled"}">${b}</button>`:`<button class="button quiet token-inline-action" type="button" data-token-edit-limit="${n(c.id)}">\u8C03\u6574\u4E0A\u9650</button>`}
              </div>
              <div class="tiny token-inline-note">${n(g(c.token))}</div>
            </td>
          </tr>
        `}).join(""):`
      <tr>
        <td colspan="6">
          <div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u6CE8\u518C\u4EE4\u724C\u3002\u5148\u521B\u5EFA\u4E00\u6761\uFF0C\u518D\u628A\u7EB3\u7BA1\u547D\u4EE4\u53D1\u5230\u65B0\u673A\u5668\u3002</div>
        </td>
      </tr>
    `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u53EF\u7528\u4EE4\u724C</div><div class="stat-value">${Z.length}</div><div class="stat-foot">\u5F53\u524D\u8FD8\u80FD\u76F4\u63A5\u7528\u4E8E\u8282\u70B9\u7EB3\u7BA1\u7684\u5165\u53E3\u4EE4\u724C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u505C\u7528</div><div class="stat-value">${re.length}</div><div class="stat-foot">\u4EBA\u4E3A\u6536\u56DE\u6216\u6682\u65F6\u51BB\u7ED3\u7684\u4EE4\u724C\uFF0C\u4E0D\u4F1A\u518D\u5141\u8BB8\u65B0\u8282\u70B9\u6CE8\u518C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9700\u5173\u6CE8</div><div class="stat-value">${H.length}</div><div class="stat-foot">\u5DF2\u8FC7\u671F\u3001\u5DF2\u7528\u5C3D\uFF0C\u6216 7 \u5929\u5185\u5230\u671F\u7684\u4EE4\u724C\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7D2F\u8BA1\u6CE8\u518C</div><div class="stat-value">${X.reduce((c,m)=>c+Number(m.uses||0),0)}</div><div class="stat-foot">\u6240\u6709\u4EE4\u724C\u5386\u53F2\u89E6\u53D1\u8FC7\u7684\u7EB3\u7BA1\u6B21\u6570\u3002</div></div></article>
      </section>
      <section class="workspace fade-up tokens-workspace">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u4EE4\u724C\u5217\u8868</h3><p>\u628A\u5165\u53E3\u51ED\u8BC1\u7684\u7528\u9014\u3001\u72B6\u6001\u548C\u4F7F\u7528\u8F68\u8FF9\u6536\u5728\u4E00\u8D77\uFF0C\u907F\u514D\u201C\u8C01\u5728\u968F\u4FBF\u6CE8\u518C\u8282\u70B9\u201D\u8FD9\u4EF6\u4E8B\u5931\u63A7\u3002</p></div></div>
            <div class="table-shell tokens-table-shell">
              <table class="tokens-ledger">
                <colgroup>
                  <col style="width:19%">
                  <col style="width:9%">
                  <col style="width:20%">
                  <col style="width:13%">
                  <col style="width:16%">
                  <col style="width:23%">
                </colgroup>
                <thead>
                  <tr><th>\u7528\u9014 / \u8303\u56F4</th><th>\u72B6\u6001</th><th>\u4F7F\u7528\u8F68\u8FF9</th><th>\u5230\u671F\u65F6\u95F4</th><th>\u5907\u6CE8</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${d}</tbody>
              </table>
            </div>
          </div>
        </article>
        <aside class="aside-stack">
          ${h?h():f()}
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u9ED8\u8BA4\u5165\u53E3\u4EE4\u724C</h3><p>${$?"\u8FD9\u91CC\u4EC5\u4FDD\u7559\u5F53\u524D\u4F18\u5148\u4EE4\u724C\u7684\u72B6\u6001\u6458\u8981\uFF0C\u4E0D\u518D\u628A\u7EB3\u7BA1\u6B65\u9AA4\u94FA\u5728\u4EE4\u724C\u9875\u3002":"\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u4EE4\u724C\uFF0C\u8BF7\u5148\u521B\u5EFA\u4E00\u6761\u53EF\u7528\u5165\u53E3\u3002"} </p></div></div>
              <div class="detail-kv">
                <div class="kv-row"><span>\u4E3B\u4EE4\u724C</span><strong>${$?n($.label||$.id):"\u672A\u914D\u7F6E"}</strong></div>
                <div class="kv-row"><span>\u4EE4\u724C\u503C</span><strong class="mono">${$?n(g($.token)):"-"}</strong></div>
                <div class="kv-row"><span>\u6709\u6548\u671F</span><strong>${$?o($.expires_at):"-"}</strong></div>
                <div class="kv-row"><span>\u7D2F\u8BA1\u4F7F\u7528</span><strong>${$?S($):"-"}</strong></div>
              </div>
              <div class="modal-actions" style="margin-top:12px;">
                <button class="button ghost" type="button" id="copy-primary-token"${$?"":" disabled"}>\u590D\u5236\u4EE4\u724C\u503C</button>
                <a class="button primary" href="/nodes.html">\u53BB\u8282\u70B9\u6E05\u5355\u7EB3\u7BA1</a>
              </div>
            </div>
          </article>
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>${A?"\u6700\u8FD1\u521B\u5EFA":"\u8BBE\u8BA1\u91CD\u70B9"}</h3><p>${A?"\u65B9\u4FBF\u4F60\u9A6C\u4E0A\u628A\u4E09\u6B65\u53D1\u7ED9\u65B0\u673A\u5668\u3002":"\u5148\u628A\u5165\u53E3\u7BA1\u7406\u505A\u597D\uFF0C\u540E\u9762\u7EB3\u7BA1\u624D\u4E0D\u4F1A\u4E71\u3002"} </p></div></div>
              ${A?`
                    <div class="event-list">
                      <div class="event"><strong>${n(A.label||A.id)}</strong><p>\u4EE4\u724C\u503C\uFF1A<span class="mono">${n(A.token)}</span></p></div>
                      <div class="event"><strong>\u63A8\u8350\u7528\u6CD5</strong><p>\u65B0\u673A\u5668\u6267\u884C\u540E\u4F1A\u81EA\u52A8\u767B\u8BB0\u7CFB\u7EDF\u4E8B\u5B9E\u4FE1\u606F\uFF0C\u518D\u8FDB\u5165\u540E\u7EED\u521D\u59CB\u5316\u6D41\u7A0B\u3002</p></div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u6309\u573A\u666F\u53D1\u4EE4\u724C</strong><p>\u6BD4\u5982\u9ED8\u8BA4\u8FB9\u7F18\u8282\u70B9\u3001\u4EBA\u5DE5\u8865\u5F55\u3001\u8FC1\u79FB\u6279\u6B21\u5206\u5F00\u7BA1\u7406\u3002</p></div>
                      <div class="event"><strong>\u5FC5\u987B\u53EF\u5931\u6548</strong><p>\u4EE4\u724C\u6CC4\u9732\u6216\u4EFB\u52A1\u7ED3\u675F\u540E\uFF0C\u8981\u80FD\u7ACB\u5373\u6536\u56DE\u3002</p></div>
                      <div class="event"><strong>\u5FC5\u987B\u6709\u5BA1\u8BA1</strong><p>\u8C01\u521B\u5EFA\u3001\u8C01\u4F7F\u7528\u3001\u5728\u54EA\u53F0\u673A\u5668\u4F7F\u7528\u90FD\u5E94\u8BB0\u5F55\u4E0B\u6765\u3002</p></div>
                    </div>
                  `}
            </div>
          </article>
        </aside>
      </section>
    `}function te(){E==="tokens"&&(a.getElementById("copy-primary-token")?.addEventListener("click",async X=>{let Z=I(),re=X.currentTarget.textContent,H=await w.clipboard.writeText(Z?.token||"").then(()=>!0,()=>!1);X.currentTarget.textContent=H?"\u5DF2\u590D\u5236\u4EE4\u724C":"\u590D\u5236\u5931\u8D25",Y.setTimeout(()=>{X.currentTarget.textContent=re},1600)}),a.querySelectorAll("[data-token-copy]").forEach(X=>{X.addEventListener("click",async Z=>{let re=Z.currentTarget.dataset.tokenCopy,H=e.tokens.find(d=>d.id===re),$=Z.currentTarget.textContent,A=await w.clipboard.writeText(P(H?.token||"")).then(()=>!0,()=>!1);Z.currentTarget.textContent=A?"\u5DF2\u590D\u5236\u4E09\u6B65":"\u590D\u5236\u5931\u8D25",Y.setTimeout(()=>{Z.currentTarget.textContent=$},1600)})}),a.querySelectorAll("[data-token-toggle]").forEach(X=>{X.addEventListener("click",async Z=>{let re=Z.currentTarget.dataset.tokenToggle,H=Z.currentTarget.dataset.nextStatus||"disabled",$=e.tokens.find(A=>A.id===re);if($&&!(H==="disabled"&&!await Ce({title:"\u505C\u7528\u6CE8\u518C\u4EE4\u724C",message:`\u786E\u8BA4\u505C\u7528\u4EE4\u724C\u201C${$.label||$.id}\u201D\u5417\uFF1F\u505C\u7528\u540E\u8BE5\u4EE4\u724C\u65E0\u6CD5\u518D\u6CE8\u518C\u65B0\u8282\u70B9\uFF0C\u5DF2\u6CE8\u518C\u8282\u70B9\u4E0D\u53D7\u5F71\u54CD\u3002`,confirmLabel:"\u505C\u7528",danger:!0}))){Z.currentTarget.disabled=!0;try{let A=await r(`/api/v1/bootstrap-tokens/${encodeURIComponent($.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:H})}),d=await A.json();if(!A.ok)throw new Error(d.details?.join("\uFF0C")||d.message||"\u66F4\u65B0\u5931\u8D25");G(d.token),me(H==="disabled"?`\u5DF2\u505C\u7528\u4EE4\u724C\u201C${$.label||$.id}\u201D`:`\u5DF2\u542F\u7528\u4EE4\u724C\u201C${$.label||$.id}\u201D`,{tone:"ok"}),C()}catch(A){Z.currentTarget.disabled=!1,me(A instanceof Error?A.message:"\u66F4\u65B0\u5931\u8D25",{tone:"danger"})}}})}),a.querySelectorAll("[data-token-edit-limit]").forEach(X=>{X.addEventListener("click",async Z=>{let re=Z.currentTarget.dataset.tokenEditLimit,H=e.tokens.find(c=>c.id===re);if(!H)return;let $=H.max_uses??"",A=await Ha({title:"\u8C03\u6574\u4EE4\u724C\u4F7F\u7528\u4E0A\u9650",message:`\u4EE4\u724C\u201C${H.label||H.id}\u201D\u5F53\u524D\u5DF2\u7528 ${H.uses??0} \u6B21\u3002\u8F93\u5165\u65B0\u7684\u6700\u5927\u4F7F\u7528\u6B21\u6570\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u3002`,inputType:"number",placeholder:"\u7559\u7A7A\u8868\u793A\u4E0D\u9650",defaultValue:String($),confirmLabel:"\u4FDD\u5B58"});if(A===null)return;let d=A.trim()===""?null:Number(A.trim());if(d!==null&&(!Number.isFinite(d)||d<0)){me("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u975E\u8D1F\u6574\u6570\uFF0C\u6216\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u3002",{tone:"warn"});return}Z.currentTarget.disabled=!0;try{let c=await r(`/api/v1/bootstrap-tokens/${encodeURIComponent(H.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({max_uses:d})}),m=await c.json();if(!c.ok)throw new Error(m.details?.join("\uFF0C")||m.message||"\u66F4\u65B0\u5931\u8D25");G(m.token),me("\u4EE4\u724C\u6700\u5927\u4F7F\u7528\u6B21\u6570\u5DF2\u66F4\u65B0",{tone:"ok"}),C()}catch(c){Z.currentTarget.disabled=!1,me(c instanceof Error?c.message:"\u66F4\u65B0\u5931\u8D25",{tone:"danger"})}})}))}return{renderTokensPage:se,setupTokensPage:te}}var Kc=Object.freeze({enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]});function Wc(){return{...Kc,supported_platforms:[]}}function Jc(t={}){let e={...Wc(),...t&&typeof t=="object"?t:{}};return e.enabled=!!e.enabled,e.auto_sync=!!e.auto_sync,e.default_version=String(e.default_version||"").trim(),e.mirror_base_url=String(e.mirror_base_url||"").trim(),e.sync_status=String(e.sync_status||"idle").trim().toLowerCase()||"idle",e.last_sync_message=String(e.last_sync_message||"").trim(),e.artifact_count=Number.isFinite(Number(e.artifact_count))?Number(e.artifact_count):0,e.supported_platforms=Array.isArray(e.supported_platforms)?e.supported_platforms.map(s=>String(s||"").trim()).filter(s=>s):[],e}function Yc(){let t=ne.platform||{},e=t.sing_box_distribution||t.singbox_distribution||t.distribution?.sing_box||t.distribution||{};return Jc(e)}function Qc(t){return t.sync_status==="success"&&t.enabled?"active":t.sync_status==="failed"?"failed":t.enabled&&!t.default_version||t.enabled&&!t.mirror_base_url||t.enabled?"degraded":"new"}function Xc(t){return t.sync_status==="success"&&t.enabled?"\u5DF2\u5C31\u7EEA":t.sync_status==="failed"?"\u540C\u6B65\u5931\u8D25":t.enabled?!t.default_version||!t.mirror_base_url?"\u5F85\u5B8C\u5584":"\u5F85\u540C\u6B65":"\u672A\u542F\u7528"}function Zc(t){return t.enabled?t.auto_sync?"\u81EA\u52A8 + \u624B\u52A8":"\u624B\u52A8":"\u5173\u95ED"}function ed(t){return t.sync_status==="success"?"\u6700\u8FD1\u540C\u6B65\u6210\u529F":t.sync_status==="running"?"\u540C\u6B65\u4E2D":t.sync_status==="failed"?"\u6700\u8FD1\u540C\u6B65\u5931\u8D25":t.sync_status==="never"?"\u672A\u540C\u6B65":"\u7B49\u5F85\u9996\u6B21\u540C\u6B65"}function td(t){let e=new Date(t);return!t||Number.isNaN(e.getTime())?"\u672A\u540C\u6B65":e.toLocaleString("zh-CN",{hour12:!1})}function sd(t){return t.supported_platforms.length?t.supported_platforms.join(" / "):"\u5F85\u914D\u7F6E"}function No(t={}){let{documentRef:e=document,escapeHtml:s,fetchImpl:a=fetch,formatPlatformPublicKeyPreview:n,formatPlatformSshBootstrapState:r,formatPlatformSshSource:o,getPlatformSshKeyState:_,navigatorRef:S=navigator,platformSshStatusClass:P,platformSshStatusLabel:T,renderCurrentContent:I,setPlatformContext:g,windowRef:w=window}=t;function E(){let D=Yc();return`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>sing-box \u5206\u53D1</h3>
              <p>\u914D\u7F6E\u5E73\u53F0\u9ED8\u8BA4\u4E8C\u8FDB\u5236\u5206\u53D1\u53C2\u6570\uFF0C\u4FDD\u5B58\u540E\u53EF\u624B\u52A8\u89E6\u53D1\u4E00\u6B21\u955C\u50CF\u540C\u6B65\u3002</p>
            </div>
            <span class="${Qc(D)}">${Xc(D)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u5206\u53D1\u6A21\u5F0F</span><strong>${Zc(D)}</strong></div>
            <div class="kv-row"><span>\u9ED8\u8BA4\u7248\u672C</span><strong class="mono">${s(D.default_version||"-")}</strong></div>
            <div class="kv-row"><span>\u955C\u50CF\u57FA\u5740</span><strong class="mono">${s(D.mirror_base_url||"-")}</strong></div>
            <div class="kv-row"><span>\u652F\u6301\u5E73\u53F0</span><strong class="mono">${s(sd(D))}</strong></div>
            <div class="kv-row"><span>\u4EA7\u7269\u6570\u91CF</span><strong>${D.artifact_count}</strong></div>
            <div class="kv-row"><span>\u540C\u6B65\u72B6\u6001</span><strong>${ed(D)}</strong></div>
            <div class="kv-row"><span>\u4E0A\u6B21\u540C\u6B65</span><strong>${td(D.last_sync_at)}</strong></div>
          </div>
          <form id="platform-singbox-distribution-form" class="ops-form-grid" style="margin-top:12px;">
            <label class="check-row">
              <input type="checkbox" name="enabled"${D.enabled?" checked":""} />
              <span>\u542F\u7528\u5E73\u53F0\u5206\u53D1</span>
            </label>
            <label class="check-row">
              <input type="checkbox" name="auto_sync"${D.auto_sync?" checked":""} />
              <span>\u542F\u7528\u81EA\u52A8\u540C\u6B65</span>
            </label>
            <div class="field">
              <label for="platform-singbox-default-version">\u9ED8\u8BA4\u7248\u672C</label>
              <input id="platform-singbox-default-version" name="default_version" value="${s(D.default_version)}" placeholder="\u4F8B\u5982\uFF1A1.11.7" />
            </div>
            <div class="field">
              <label for="platform-singbox-mirror-base-url">\u955C\u50CF\u57FA\u5740</label>
              <input id="platform-singbox-mirror-base-url" name="mirror_base_url" value="${s(D.mirror_base_url)}" placeholder="\u4F8B\u5982\uFF1Ahttps://your-panel.example.com/artifacts/sing-box" />
            </div>
          </form>
          ${D.last_sync_message?`<div class="message ${D.sync_status==="failed"?"error":"success"}" style="margin-top:10px;">${s(D.last_sync_message)}</div>`:""}
          <div class="modal-actions" style="margin-top:12px;">
            <button class="button primary" type="button" data-singbox-distribution-save>\u4FDD\u5B58\u914D\u7F6E</button>
            <button class="button ghost" type="button" data-singbox-distribution-sync>\u540C\u6B65\u955C\u50CF</button>
          </div>
        </div>
      </article>
    `}function C(){let D=_(),q=D.can_generate&&D.status!=="ready",G=!!D.public_key;return`${`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5E73\u53F0 SSH \u5BC6\u94A5</h3>
              <p>bootstrap \u6CE8\u5165\u548C\u63A7\u5236\u9762 SSH \u63A5\u7BA1\u5171\u7528\u8FD9\u4E00\u5957\u5BC6\u94A5\uFF0C\u5148\u628A\u5B83\u51C6\u5907\u597D\uFF0C\u8282\u70B9\u624D\u80FD\u771F\u6B63\u8FDB\u5165\u521D\u59CB\u5316\u3002</p>
            </div>
            <span class="${P(D)}">${T(D)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u6765\u6E90</span><strong>${o(D)}</strong></div>
            <div class="kv-row"><span>\u81EA\u52A8\u6CE8\u5165</span><strong>${r(D)}</strong></div>
            <div class="kv-row"><span>\u79C1\u94A5\u8DEF\u5F84</span><strong class="mono">${s(D.private_key_path||"-")}</strong></div>
            <div class="kv-row"><span>\u5F53\u524D\u72B6\u6001</span><strong>${s(D.note||"\u53EF\u7528\u4E8E bootstrap \u4E0E SSH \u63A5\u7BA1\u3002")}</strong></div>
          </div>
          <div class="event-list" style="margin-top:14px;">
            <div class="event">
              <strong>\u5F53\u524D\u516C\u94A5</strong>
              <p class="mono">${s(n(D))}</p>
            </div>
          </div>
          <div class="modal-actions" style="margin-top:12px;">
            ${q?'<button class="button primary" type="button" data-platform-generate-key>\u4E00\u952E\u751F\u6210\u5E73\u53F0\u5BC6\u94A5</button>':""}
            ${G?'<button class="button ghost" type="button" data-platform-copy-public-key>\u590D\u5236\u5E73\u53F0\u516C\u94A5</button>':""}
          </div>
        </div>
      </article>
    `}${E()}`}function f(){let D=_(),q=D.can_generate&&D.status!=="ready";return`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5E73\u53F0\u63A5\u7BA1</h3>
              <p>\u9996\u9875\u5148\u770B\u662F\u5426\u5177\u5907\u63A5\u7BA1\u80FD\u529B\uFF0C\u5B8C\u6574\u5BC6\u94A5\u4FE1\u606F\u653E\u5230\u4EE4\u724C\u9875\u96C6\u4E2D\u7EF4\u62A4\u3002</p>
            </div>
            <span class="${P(D)}">${T(D)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u6765\u6E90</span><strong>${o(D)}</strong></div>
            <div class="kv-row"><span>\u81EA\u52A8\u6CE8\u5165</span><strong>${r(D)}</strong></div>
            <div class="kv-row"><span>\u5F53\u524D\u516C\u94A5</span><strong class="mono">${s(n(D))}</strong></div>
          </div>
          <div class="modal-actions overview-summary-actions">
            ${q?'<button class="button primary" type="button" data-platform-generate-key>\u751F\u6210\u5E73\u53F0\u5BC6\u94A5</button>':""}
            <a class="button ghost" href="/tokens.html">\u53BB\u4EE4\u724C\u9875\u67E5\u770B</a>
          </div>
        </div>
      </article>
    `}function h(){e.querySelectorAll("[data-platform-generate-key]").forEach(D=>{D.addEventListener("click",async q=>{let G=q.currentTarget,Y=G.textContent;G.disabled=!0,G.textContent="\u751F\u6210\u4E2D...";try{let se=await a("/api/v1/platform/ssh-key/generate",{method:"POST"}),te=await se.json();if(!se.ok)throw new Error(te.message||"\u751F\u6210\u5E73\u53F0 SSH \u5BC6\u94A5\u5931\u8D25");te.platform_context&&g(te.platform_context),I(),me(te.message||"\u5E73\u53F0 SSH \u5BC6\u94A5\u5DF2\u751F\u6210\uFF0C\u73B0\u5728\u65B0\u7684 bootstrap \u4F1A\u81EA\u52A8\u628A\u516C\u94A5\u5199\u5165\u8282\u70B9\u3002",{tone:"ok"})}catch(se){G.disabled=!1,G.textContent=Y,me(se instanceof Error?se.message:"\u751F\u6210\u5E73\u53F0 SSH \u5BC6\u94A5\u5931\u8D25",{tone:"danger"})}})}),e.querySelectorAll("[data-platform-copy-public-key]").forEach(D=>{D.addEventListener("click",async q=>{let G=_(),Y=await S.clipboard.writeText(G.public_key||"").then(()=>!0,()=>!1);q.currentTarget.textContent=Y?"\u5DF2\u590D\u5236\u516C\u94A5":"\u590D\u5236\u5931\u8D25"})}),e.querySelectorAll("[data-singbox-distribution-save]").forEach(D=>{D.addEventListener("click",async q=>{let G=q.currentTarget,Y=e.getElementById("platform-singbox-distribution-form");if(!Y)return;let se=G.textContent;G.disabled=!0,G.textContent="\u4FDD\u5B58\u4E2D...";try{let te=new FormData(Y),X={enabled:te.get("enabled")==="on",auto_sync:te.get("auto_sync")==="on",default_version:String(te.get("default_version")||"").trim()||null,mirror_base_url:String(te.get("mirror_base_url")||"").trim()||null},Z=await a("/api/v1/platform/sing-box-distribution",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(X)}),re=await Z.json().catch(()=>({}));if(!Z.ok)throw new Error(re.details?.join("\uFF0C")||re.message||"\u4FDD\u5B58\u5206\u53D1\u914D\u7F6E\u5931\u8D25");re.platform_context?g(re.platform_context):(re.sing_box_distribution||re.singbox_distribution)&&g({sing_box_distribution:re.sing_box_distribution||re.singbox_distribution}),I(),me(re.message||"sing-box \u5206\u53D1\u914D\u7F6E\u5DF2\u4FDD\u5B58\u3002",{tone:"ok"})}catch(te){G.disabled=!1,G.textContent=se,me(te instanceof Error?te.message:"\u4FDD\u5B58\u5206\u53D1\u914D\u7F6E\u5931\u8D25",{tone:"danger"})}})}),e.querySelectorAll("[data-singbox-distribution-sync]").forEach(D=>{D.addEventListener("click",async q=>{let G=q.currentTarget,Y=G.textContent;G.disabled=!0,G.textContent="\u540C\u6B65\u4E2D...";try{let se=await a("/api/v1/platform/sing-box-distribution/sync",{method:"POST"}),te=await se.json().catch(()=>({}));if(!se.ok)throw new Error(te.details?.join("\uFF0C")||te.message||"\u89E6\u53D1\u955C\u50CF\u540C\u6B65\u5931\u8D25");te.platform_context?g(te.platform_context):(te.sing_box_distribution||te.singbox_distribution)&&g({sing_box_distribution:te.sing_box_distribution||te.singbox_distribution}),I(),me(te.message||"\u5DF2\u89E6\u53D1 sing-box \u955C\u50CF\u540C\u6B65\u3002",{tone:"ok"})}catch(se){G.disabled=!1,G.textContent=Y,me(se instanceof Error?se.message:"\u89E6\u53D1\u955C\u50CF\u540C\u6B65\u5931\u8D25",{tone:"danger"})}})})}return{renderPlatformSshPanel:C,renderPlatformSshSummaryPanel:f,setupPlatformKeyActions:h}}function Ao(t={}){let{windowRef:e=window}=t;function s(r){let o=new URLSearchParams(e.location.search),_=o.get("id")||o.get("node_id");return _&&r.find(S=>S.id===_)||null}function a(r){return`/node.html?id=${encodeURIComponent(r)}`}function n(r,o={}){let _=new URL("/shell.html",e.location.origin);return _.searchParams.set("node_id",r),o.autoOpen!==!1&&_.searchParams.set("auto_open_shell","1"),`${_.pathname}${_.search}`}return{getCurrentNode:s,nodeDetailHref:a,nodeShellHref:n}}function Mo(t){let{appState:e,documentRef:s=document,getNodeDisplayName:a,getNodeShellAutoLaunchHandled:n=()=>!1,getNodeTerminalPresetCommand:r,navigatorRef:o=navigator,page:_,renderCurrentContent:S,setNodeShellAutoLaunchHandled:P=()=>{},windowRef:T=window}=t;function I(E){let{clearNodeShellInputState:C,clearNodeShellPolling:f,closeNodeShellSession:h,createNodeShellSession:D,focusNodeShellTerminal:q,loadNodeShellSession:G,node:Y,nodeShellScreenContent:se,nodeShellView:te,nodeShellWritable:X,patchNodeShellDom:Z,queuePresetCommand:re,resetNodeShellState:H,scheduleNodeShellPolling:$}=E;s.querySelectorAll("[data-node-terminal-preset]").forEach(A=>{A.addEventListener("click",async()=>{let d=r(A.dataset.nodeTerminalPreset);if(d){if(!X()){me("\u5F53\u524D\u4F1A\u8BDD\u8FD8\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5148\u6253\u5F00\u6216\u5237\u65B0 Web Shell\u3002",{tone:"warn"}),Z();return}try{await re(d),e.nodeTerminal.history=[d,...e.nodeTerminal.history.filter(c=>c!==d)].slice(0,20),e.nodeTerminal.historyIndex=-1,me(`\u5DF2\u5C06\u201C${A.textContent.trim()}\u201D\u53D1\u9001\u5230 ${a(Y)}\u3002`,{tone:"ok"}),Z(!0),q(),$(200,{resetTracker:!0})}catch(c){me(c instanceof Error?c.message:"\u53D1\u9001\u547D\u4EE4\u5931\u8D25",{tone:"danger"}),Z()}}})}),s.getElementById("node-shell-terminal")?.addEventListener("click",()=>{q()}),s.getElementById("node-shell-open")?.addEventListener("click",async()=>{e.nodeTerminal.sessionStatus="starting",Z(!0),me("\u6B63\u5728\u5EFA\u7ACB\u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019...",{tone:"info"});try{let A=await D(Y.id);me(`\u5DF2\u4E3A ${a(Y)} \u5EFA\u7ACB Web Shell \u4F1A\u8BDD\u3002`,{tone:"ok"}),Z(!0),T.requestAnimationFrame(()=>{q()}),$(A.status==="open"?600:200,{resetTracker:!0})}catch(A){H(),me(A instanceof Error?A.message:"\u521B\u5EFA\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),Z()}}),s.getElementById("node-shell-refresh")?.addEventListener("click",async()=>{if(e.nodeTerminal.sessionId)try{await G(e.nodeTerminal.sessionId,{forceScroll:!0}),me("\u5F53\u524D Web Shell \u4F1A\u8BDD\u5DF2\u5237\u65B0\u3002",{tone:"ok"}),Z(!0),q(),$(600,{resetTracker:!0})}catch(A){me(A instanceof Error?A.message:"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),Z()}}),s.getElementById("node-shell-close")?.addEventListener("click",async()=>{if(!(!e.nodeTerminal.sessionId||!await Ce({title:"\u7ED3\u675F Web Shell \u4F1A\u8BDD",message:"\u4F1A\u8BDD\u4E2D\u6B63\u5728\u8FD0\u884C\u7684\u8FDB\u7A0B\u53EF\u80FD\u88AB\u7EC8\u6B62\u3002",confirmLabel:"\u7ED3\u675F\u4F1A\u8BDD",danger:!0})))try{await h(e.nodeTerminal.sessionId),C(),f(),me("\u5F53\u524D Web Shell \u4F1A\u8BDD\u5DF2\u7ED3\u675F\u3002",{tone:"ok"}),Z(!0)}catch(d){me(d instanceof Error?d.message:"\u5173\u95ED\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),Z()}}),s.getElementById("node-shell-copy-output")?.addEventListener("click",async A=>{let d=te.cleanTerminalScreenOutput(e.nodeTerminal.sessionOutput||se()),c=A.currentTarget.textContent,m=await o.clipboard.writeText(d).then(()=>!0,()=>!1);A.currentTarget.textContent=m?"\u5DF2\u590D\u5236\u8F93\u51FA":"\u590D\u5236\u5931\u8D25",T.setTimeout(()=>{A.currentTarget.textContent=c},1600)})}function g(){let E=new URLSearchParams(T.location.search);if(_==="shell"&&E.get("auto_open_shell")==="1"&&!n()){P(!0),T.setTimeout(()=>{s.getElementById("node-shell-open")?.click()},160);let C=new URL(T.location.href);C.searchParams.delete("auto_open_shell"),T.history.replaceState({},"",`${C.pathname}${C.search}${C.hash}`)}}function w(E,C){let{clearNodeShellPolling:f,focusNodeShellTerminal:h,scheduleNodeShellPolling:D}=C;if(E){D(1200),T.requestAnimationFrame(()=>{h()});return}f()}return{bindNodeShellEvents:I,handleNodeShellAutoOpen:g,handleNodeShellInitialFocus:w}}function Bo(t){let{isWritable:e,getSessionId:s,sendInput:a,onSendSuccess:n=()=>{},onError:r=()=>{},setTimeoutImpl:o=setTimeout,clearTimeoutImpl:_=clearTimeout}=t,S="",P=[],T=null,I=!1;function g(){T&&(_(T),T=null),S="",P=[],I=!1}function w(){S&&(P.push(S),S="")}async function E(){if(I||P.length===0)return;if(!e()){g();return}let f=s();if(!f){g();return}let h=P.shift();if(h){I=!0;try{await a(f,h),n()}catch(D){g(),r(D);return}finally{I=!1}P.length>0&&E()}}function C(f,h={}){return!f||!e()?!1:h.immediate===!0?(w(),P.push(f),E(),!0):(S+=f,T&&_(T),T=o(()=>{T=null,w(),E()},60),!0)}return{clear:g,queue:C}}function Ro(t){let{getSessionId:e,getSessionStatus:s,getSnapshot:a,isContextActive:n,loadSession:r,onError:o=()=>{},setTimeoutImpl:_=setTimeout,clearTimeoutImpl:S=clearTimeout}=t,P=null,T=!1,I=0,g="";function w(){I=0,g=""}function E(){let q=a();return q?q===g?(I+=1,!1):(g=q,I=0,!0):(w(),!1)}function C(){return s()==="starting"?350:900}function f(){let q=s();return q==="starting"?!0:q!=="open"?!1:I<3}function h(){P&&(S(P),P=null),T=!1}function D(q=1200,G={}){if(h(),!n()||!e())return;G.resetTracker===!0&&w();let Y=async()=>{if(T){P=_(Y,C());return}let se=e();if(!se){h();return}T=!0;try{await r(se)}catch(te){o(te),h();return}finally{T=!1}n()&&se===e()&&f()?P=_(Y,C()):P=null};P=_(Y,q)}return{clear:h,recordActivity:E,resetTracker:w,schedule:D}}function Oo(t){let{appState:e,documentRef:s=document,escapeHtml:a,formatRelativeTime:n,isWritable:r,onQueueInput:o,onDisposeTerminal:_=()=>{},page:S,shellStatusClassName:P,shellStatusText:T,windowRef:I=window,getScreenContent:g}=t,w=null,E=null,C=null,f="",h=!1,D=null,q=null,G=0;function Y(A){return String(A||"").replace(/\u001b\[[0-9;?]*[ -/]*[@-~]/g,"")}function se(){return S==="shell"&&typeof I<"u"&&typeof I.Terminal=="function"}function te(){f="",h=!1}function X(){typeof I<"u"&&D&&I.removeEventListener("resize",D),D=null,q?.disconnect(),q=null,G&&(I.cancelAnimationFrame(G),G=0),E=null,_(),w&&w.dispose(),w=null,C=null,te()}function Z(){let A=s.getElementById("node-shell-terminal"),d=A?.closest(".single-terminal-window");if(!A||!se())return d?.classList.remove("shell-xterm-ready"),null;if(w&&C===A)return d?.classList.add("shell-xterm-ready"),w;X();try{w=new I.Terminal({convertEol:!0,disableStdin:!r(),cursorBlink:!0,cursorStyle:"bar",fontFamily:'"SF Mono", "Cascadia Code", "JetBrains Mono", Consolas, monospace',fontSize:13,lineHeight:1.45,scrollback:5e3,scrollOnUserInput:!1,theme:{background:"#000000",foreground:"#f2f2f7",cursor:"#0a84ff",selectionBackground:"rgba(10, 132, 255, 0.24)",black:"#48484a",brightBlack:"#6e6e73",red:"#ff453a",green:"#30d158",yellow:"#ff9f0a",blue:"#0a84ff",magenta:"#bf5af2",cyan:"#64d2ff",white:"#f2f2f7"}}),I.FitAddon?.FitAddon&&(E=new I.FitAddon.FitAddon,w.loadAddon(E)),w.open(A),w.onData(m=>{let b=/[\r\n\u0003\u0004\u0009\u007f\u001b]/.test(m)||m.length>24;o(m,{immediate:b})}),w.attachCustomWheelEventHandler(m=>{let b=A.querySelector(".xterm-viewport");return b?b.scrollHeight>b.clientHeight:!0}),C=A,d?.classList.add("shell-xterm-ready");let c=()=>{G&&I.cancelAnimationFrame(G),G=I.requestAnimationFrame(()=>{G=0,E?.fit()})};return typeof I.ResizeObserver=="function"?(q=new I.ResizeObserver(c),q.observe(A)):(D=c,I.addEventListener("resize",D)),c(),w}catch{return X(),d?.classList.remove("shell-xterm-ready"),null}}function re(A={}){let d=s.getElementById("node-shell-screen"),c=Z(),m=!!e.nodeTerminal.sessionOutput,b=m?String(e.nodeTerminal.sessionOutput):g(),v=m?Y(e.nodeTerminal.sessionOutput):b;if(!c){d&&(d.textContent=v);return}d&&(d.textContent=v);let N=!m;if(!A.forceReset&&!N&&!h&&b.startsWith(f)){let z=b.slice(f.length);z&&c.write(z)}else(b!==f||N!==h)&&(c.reset(),c.write(b));f=b,h=N,A.focusTerminal&&r()&&c.focus(),A.forceScroll&&c.scrollToBottom()}function H(A={}){let d=A.forceScroll===!0,c=e.nodeTerminal.sessionStatus,m=e.nodeTerminal.sessionId,b=r(),v=s.getElementById("node-shell-status"),N=s.getElementById("node-shell-transport"),B=s.getElementById("node-shell-note"),z=s.getElementById("node-shell-session-id"),M=s.getElementById("node-shell-updated-at"),R=s.getElementById("node-shell-head-left"),i=s.getElementById("node-shell-head-right"),l=s.getElementById("node-terminal-message"),p=s.getElementById("node-shell-open"),u=s.getElementById("node-shell-close"),O=s.getElementById("node-shell-refresh"),K=s.getElementById("node-shell-copy-output"),W=s.getElementById("node-shell-input-hint"),U=s.querySelector(".single-terminal-window");v&&(v.className=P(c),v.textContent=T(c)),N&&(N.textContent=e.nodeTerminal.sessionTransportLabel),B&&(B.textContent=e.nodeTerminal.sessionTransportNote),z&&(z.textContent=m||"\u672A\u521B\u5EFA"),M&&(M.textContent=e.nodeTerminal.sessionUpdatedAt?n(e.nodeTerminal.sessionUpdatedAt):"-"),R&&(R.textContent=e.nodeTerminal.sessionTransportLabel),i&&(i.textContent=m||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD"),l&&(l.innerHTML=e.nodeTerminal.message?`<div class="message ${e.nodeTerminal.message.type}">${a(e.nodeTerminal.message.text)}</div>`:""),p&&(p.disabled=c==="starting"||c==="open"),u&&(u.disabled=!m),O&&(O.disabled=!m),K&&(K.disabled=!e.nodeTerminal.sessionOutput&&c!=="open"),W&&(W.textContent=b?"\u70B9\u51FB\u4E0A\u65B9\u7EC8\u7AEF\u540E\u53EF\u76F4\u63A5\u8F93\u5165\uFF0CEnter \u6267\u884C\uFF0CCtrl+C \u4E2D\u65AD\uFF1B\u9884\u8BBE\u547D\u4EE4\u4F1A\u76F4\u63A5\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u3002":m?"\u4F1A\u8BDD\u6B63\u5728\u5EFA\u7ACB\u4E2D\uFF0C\u7A0D\u5019\u5373\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u8F93\u5165\u3002":"\u8BF7\u5148\u6253\u5F00 Web Shell\uFF0C\u4F1A\u8BDD\u5C31\u7EEA\u540E\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u64CD\u4F5C\u3002"),U?.classList.toggle("shell-interactive",b),w&&(w.options.disableStdin=!b),re({forceScroll:d,focusTerminal:b&&d})}function $(){let A=Z();return!A||!r()?!1:(A.focus(),!0)}return{cleanTerminalScreenOutput:Y,disposeTerminal:X,focusTerminal:$,patchDom:H,resetViewportCache:te}}function Do(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,formatRelativeTime:r,getCurrentNode:o,getNodeDisplayName:_,getNodeTerminalPresetCommand:S,getNodeShellAutoLaunchHandled:P=()=>!1,navigatorRef:T=navigator,page:I,renderCurrentContent:g,setNodeShellAutoLaunchHandled:w=()=>{},shellStatusClassName:E,shellStatusText:C,windowRef:f=window}=t,h=null,D=null,q=null,{bindNodeShellEvents:G,handleNodeShellAutoOpen:Y,handleNodeShellInitialFocus:se}=Mo({appState:e,documentRef:s,getNodeDisplayName:_,getNodeShellAutoLaunchHandled:P,getNodeTerminalPresetCommand:S,navigatorRef:T,page:I,renderCurrentContent:g,setNodeShellAutoLaunchHandled:w,windowRef:f});function te(){return e.nodeTerminal.sessionStatus==="open"&&!!e.nodeTerminal.sessionId}function X(){h?.clear()}function Z(){e.nodeTerminal.sessionId=null,e.nodeTerminal.sessionStatus="idle",e.nodeTerminal.sessionTransportLabel="\u672A\u5EFA\u7ACB\u4F1A\u8BDD",e.nodeTerminal.sessionTransportNote="\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5C1D\u8BD5\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002",e.nodeTerminal.sessionOutput="",e.nodeTerminal.sessionUpdatedAt=null,e.nodeTerminal.sessionClosedAt=null,e.nodeTerminal.historyIndex=-1,X(),D?.resetTracker(),q?.resetViewportCache()}function re(l){if(!l){Z();return}e.nodeTerminal.sessionId&&l.id&&e.nodeTerminal.sessionId!==l.id&&(X(),D?.resetTracker(),q?.resetViewportCache()),e.nodeTerminal.sessionId=l.id||null,e.nodeTerminal.sessionStatus=l.status||"idle",e.nodeTerminal.sessionTransportLabel=l.transport_label||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD",e.nodeTerminal.sessionTransportNote=l.transport_note||"\u5F53\u524D\u4F1A\u8BDD\u672A\u8FD4\u56DE\u989D\u5916\u8BF4\u660E\u3002",e.nodeTerminal.sessionOutput=l.output||"",e.nodeTerminal.sessionUpdatedAt=l.updated_at||null,e.nodeTerminal.sessionClosedAt=l.closed_at||null}function H(){return JSON.stringify({sessionId:e.nodeTerminal.sessionId||"",status:e.nodeTerminal.sessionStatus||"idle",updatedAt:e.nodeTerminal.sessionUpdatedAt||"",closedAt:e.nodeTerminal.sessionClosedAt||"",outputLength:String(e.nodeTerminal.sessionOutput||"").length})}function $(){return D?.recordActivity()??!1}function A(){return e.nodeTerminal.sessionOutput?q.cleanTerminalScreenOutput(e.nodeTerminal.sessionOutput):e.nodeTerminal.sessionStatus==="starting"?"\u6B63\u5728\u5EFA\u7ACB Web Shell \u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019...":`\u5F53\u524D\u8FD8\u6CA1\u6709\u6253\u5F00\u5B9E\u65F6 Web Shell\u3002
\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5148\u5C1D\u8BD5 SSH\uFF1B\u5982\u679C\u6682\u65F6\u65E0\u6CD5\u5EFA\u7ACB\u771F\u5B9E\u4F1A\u8BDD\uFF0C\u4F1A\u663E\u793A\u539F\u56E0\u5E76\u56DE\u9000\u5230\u672C\u673A\u515C\u5E95\u6A21\u5F0F\u3002`}function d(l=!1){["node-detail","shell"].includes(I)&&q.patchDom({forceScroll:l})}function c(){D?.clear()}function m(l=1200,p={}){D?.schedule(l,p)}async function b(l,p={}){if(!l)return;let u=await n(`/api/v1/shell/sessions/${encodeURIComponent(l)}`),O=await u.json();if(!u.ok)throw new Error(O.message||O.error||"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25");re(O.session),$(),d(p.forceScroll===!0)}async function v(l){let p=await n("/api/v1/shell/sessions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({node_id:l})}),u=await p.json();if(!p.ok)throw new Error(u.details?.join("\uFF0C")||u.message||"\u521B\u5EFA\u4F1A\u8BDD\u5931\u8D25");return re(u.session),u.session}async function N(l,p){let u=await n(`/api/v1/shell/sessions/${encodeURIComponent(l)}/input`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({data:p})}),O=await u.json();if(!u.ok)throw new Error(O.details?.join("\uFF0C")||O.message||"\u53D1\u9001\u547D\u4EE4\u5931\u8D25");return re(O.session),O.session}async function B(l){let p=await n(`/api/v1/shell/sessions/${encodeURIComponent(l)}`,{method:"DELETE"}),u=await p.json();if(!p.ok)throw new Error(u.message||u.error||"\u5173\u95ED\u4F1A\u8BDD\u5931\u8D25");return re(u.session),u.session}function z(l,p={}){return h?.queue(l,p)??!1}function M(){return q.focusTerminal()}async function R(l){await N(e.nodeTerminal.sessionId,`${l}
`)}h=Bo({getSessionId:()=>e.nodeTerminal.sessionId,isWritable:te,onError:l=>{e.nodeTerminal.message={type:"error",text:l instanceof Error?l.message:"\u53D1\u9001\u8F93\u5165\u5931\u8D25"},d()},onSendSuccess:()=>{d(!0),m(200,{resetTracker:!0})},sendInput:N}),q=Oo({appState:e,documentRef:s,escapeHtml:a,formatRelativeTime:r,getScreenContent:A,isWritable:te,onDisposeTerminal:X,onQueueInput:z,page:I,shellStatusClassName:E,shellStatusText:C,windowRef:f}),D=Ro({getSessionId:()=>e.nodeTerminal.sessionId,getSessionStatus:()=>e.nodeTerminal.sessionStatus,getSnapshot:H,isContextActive:()=>["node-detail","shell"].includes(I),loadSession:b,onError:l=>{e.nodeTerminal.message={type:"error",text:l instanceof Error?l.message:"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25"},d()}});function i(){if(!["node-detail","shell"].includes(I)){c(),X(),q.disposeTerminal();return}let l=o(e.nodes);if(!l){c(),X(),q.disposeTerminal();return}G({clearNodeShellInputState:X,clearNodeShellPolling:c,closeNodeShellSession:B,createNodeShellSession:v,focusNodeShellTerminal:M,loadNodeShellSession:b,node:l,nodeShellScreenContent:A,nodeShellView:q,nodeShellWritable:te,patchNodeShellDom:d,queuePresetCommand:R,resetNodeShellState:Z,scheduleNodeShellPolling:m}),d(!0),Y(),se(!!e.nodeTerminal.sessionId,{clearNodeShellPolling:c,focusNodeShellTerminal:M,scheduleNodeShellPolling:m})}return{nodeShellScreenContent:A,nodeShellWritable:te,setupNodeTerminal:i}}var La="airport-control-plane.themePreference",Ea="light",nn="system",nd=["light","dark",nn],sn={light:"\u6D45\u8272",dark:"\u6DF1\u8272",system:"\u8DDF\u968F\u7CFB\u7EDF"},Ho={light:"\u2600",dark:"\u263E",system:"\u25D0"},Ia=new Set,Ca=null,Uo=!1,jo=!1;function et(){return typeof window>"u"?null:window}function ps(){return typeof document>"u"?null:document}function jt(t){return nd.includes(t)?t:Ea}function ad(t){if(!t)return null;try{return t.getItem(La)}catch(e){return console.warn("theme preference storage read failed",e),null}}function rd(t,e){if(t)try{t.setItem(La,e)}catch(s){console.warn("theme preference storage write failed",s)}}function Pa(t,e){if(e)return e;try{return t?.localStorage||null}catch(s){return console.warn("theme preference storage unavailable",s),null}}function qo(t=et()){return t?.matchMedia&&t.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function id(t=et()){return t?.matchMedia?(Ca||(Ca=t.matchMedia("(prefers-color-scheme: dark)")),Ca):null}function ms({windowRef:t=et(),storageRef:e=null}={}){let s=Pa(t,e);return jt(ad(s))}function od(t=ms(),{windowRef:e=et()}={}){let s=jt(t);return s===nn?qo(e):s}function ld(t,e){if(!t?.head)return;let s=t.querySelector('meta[name="color-scheme"]');s||(s=t.createElement("meta"),s.name="color-scheme",t.head.appendChild(s)),s.content=e==="dark"?"dark light":"light dark"}function cd(t){Ia.forEach(e=>{try{e(t)}catch(s){console.error("theme preference subscriber failed",s)}})}function dd(t,e=et()){!e?.dispatchEvent||typeof e.CustomEvent!="function"||e.dispatchEvent(new e.CustomEvent("themechange",{detail:t}))}function wt(t=ms(),{documentRef:e=ps(),windowRef:s=et(),notify:a=!0}={}){let n=jt(t),r=od(n,{windowRef:s}),o=e?.documentElement;o&&(o.dataset.themePreference=n,o.dataset.theme=r,o.style.colorScheme=r),ld(e,r);let _={preference:n,resolvedTheme:r,systemTheme:qo(s)};return a&&(cd(_),dd(_,s)),_}function Na(t,{documentRef:e=ps(),windowRef:s=et(),storageRef:a=null}={}){let n=jt(t),r=Pa(s,a);return rd(r,n),wt(n,{documentRef:e,windowRef:s})}function ud(t){return typeof t!="function"?()=>{}:(Ia.add(t),()=>{Ia.delete(t)})}function pd({documentRef:t=ps(),windowRef:e=et(),storageRef:s=null}={}){let a=id(e);if(!a||Uo)return;Uo=!0;let n=()=>{let r=ms({windowRef:e,storageRef:s});r===nn&&wt(r,{documentRef:t,windowRef:e})};a.addEventListener?a.addEventListener("change",n):a.addListener&&a.addListener(n)}function md({documentRef:t=ps(),windowRef:e=et(),storageRef:s=null}={}){!e||jo||(jo=!0,e.addEventListener("storage",a=>{if(a.key!==La)return;let n=jt(a.newValue);wt(n,{documentRef:t,windowRef:e})}))}function fd(t,e,s){if(!t)return;let a=sn[s.preference]||sn[Ea],n=sn[s.resolvedTheme]||a,r=s.preference===nn?`\u4E3B\u9898\uFF1A${a}\uFF0C\u5F53\u524D${n}`:`\u4E3B\u9898\uFF1A${a}`;t.setAttribute("aria-label",r),t.setAttribute("title",r),e&&(e.textContent=Ho[s.preference]||Ho[Ea])}function Fo(t,e=null){let s=e||wt(ms(),{documentRef:t,notify:!1}),a=t?.getElementById("theme-preference-trigger"),n=t?.getElementById("theme-preference-icon"),r=t?.getElementById("theme-preference-menu");fd(a,n,s),r&&(r.dataset.themePreference=s.preference),t?.querySelectorAll("[data-theme-preference-option]").forEach(o=>{let _=jt(o.dataset.themePreferenceOption),S=_===s.preference,P=sn[_]||_;o.setAttribute("aria-checked",S?"true":"false"),o.setAttribute("title",`\u5207\u6362\u5230${P}\u4E3B\u9898`),o.textContent=`${S?"\u2713 ":""}${P}`})}function zo({documentRef:t=ps(),windowRef:e=et(),storageRef:s=null}={}){let a=Pa(e,s),n=wt(ms({windowRef:e,storageRef:a}),{documentRef:t,notify:!1,windowRef:e});pd({documentRef:t,windowRef:e,storageRef:a}),md({documentRef:t,windowRef:e,storageRef:a}),Fo(t,n);let r=ud(_=>{Fo(t,_)}),o=t?.getElementById("theme-preference-menu");return!o||o.dataset.bound==="true"||(o.dataset.bound="true",o.addEventListener("toggle",()=>{t.getElementById("theme-preference-trigger")?.setAttribute("aria-expanded",o.open?"true":"false")}),o.addEventListener("click",_=>{let S=_.target.closest("[data-theme-preference-option]");S&&(Na(S.dataset.themePreferenceOption,{documentRef:t,windowRef:e,storageRef:a}),o.open=!1,t.getElementById("theme-preference-trigger")?.focus())}),t.addEventListener("click",_=>{!o.open||o.contains(_.target)||(o.open=!1)}),t.addEventListener("keydown",_=>{_.key!=="Escape"||!o.open||(o.open=!1,t.getElementById("theme-preference-trigger")?.focus())})),r}wt(void 0,{notify:!1});var Oe=document.body.dataset.page||"overview",ot=(t,e={})=>lt(t,e,{windowRef:window}),Go={overview:{title:"\u603B\u89C8",subtitle:"\u5148\u770B\u63A7\u5236\u9762\u5065\u5EB7\u4E0E\u5F02\u5E38\u961F\u5217\uFF0C\u518D\u8FDB\u8282\u70B9\u6E05\u5355\u5904\u7406\u5177\u4F53\u673A\u5668\u3002",actions:[{label:"\u5237\u65B0",kind:"default",id:"page-refresh"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"default",id:"open-manual-modal"},{label:"\u7EB3\u7BA1\u65B0\u8282\u70B9",kind:"primary",id:"open-enroll-modal"}]},nodes:{title:"\u8282\u70B9\u6E05\u5355",subtitle:"\u7EDF\u4E00\u67E5\u770B\u8282\u70B9\u72B6\u6001\u3001\u914D\u7F6E\u89C4\u683C\u3001\u5230\u671F\u4FE1\u606F\u548C\u63A5\u5165\u94FE\u8DEF\u3002",actions:[{label:"\u6279\u91CF\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"default",id:"open-manual-modal"},{label:"\u7EB3\u7BA1\u65B0\u8282\u70B9",kind:"primary",id:"open-enroll-modal"}]},"node-detail":{title:"\u8282\u70B9\u8BE6\u60C5",subtitle:"\u67E5\u770B\u5355\u4E2A\u8282\u70B9\u7684\u4E8B\u5B9E\u4FE1\u606F\u3001\u72B6\u6001\u3001\u6700\u8FD1\u4EFB\u52A1\u548C\u540E\u7EED\u52A8\u4F5C\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"}]},shell:{title:"\u8282\u70B9\u7EC8\u7AEF",subtitle:"\u4E3A\u5355\u53F0\u8282\u70B9\u6253\u5F00\u72EC\u7ACB Web Shell\uFF0C\u4F1A\u8BDD\u3001\u56DE\u663E\u548C\u5FEB\u6377\u64CD\u4F5C\u90FD\u5355\u72EC\u627F\u8F7D\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"},{label:"\u6279\u91CF\u7EC8\u7AEF",kind:"default",href:"/terminal.html"}]},tasks:{title:"\u4EFB\u52A1\u4E2D\u5FC3",subtitle:"\u628A\u521D\u59CB\u5316\u3001\u91CD\u8BD5\u3001\u4FEE\u590D\u3001\u7EB3\u7BA1\u8FD9\u4E9B\u52A8\u4F5C\u53D8\u6210\u53EF\u8FFD\u8E2A\u7684\u4EFB\u52A1\u6D41\u3002",actions:[{label:"\u6279\u91CF\u6267\u884C",kind:"default",href:"/terminal.html"},{label:"\u7BA1\u7406\u7CFB\u7EDF\u6A21\u677F",kind:"default",href:"/system-templates.html"}]},metrics:{title:"\u8282\u70B9\u76D1\u63A7",subtitle:"\u770B\u6BCF\u53F0\u673A\u5668\u5B9E\u9645\u88AB\u914D\u989D\u5361\u5728\u54EA\uFF1ACPU\u3001\u5185\u5B58\u3001\u78C1\u76D8\u3001\u6D41\u91CF\uFF0C\u4EE5\u53CA\u8C01\u5728\u76D1\u542C\u7AEF\u53E3\u3002",actions:[{label:"\u5237\u65B0",kind:"default",id:"metrics-reload"},{label:"\u5168\u90E8\u91C7\u96C6",kind:"primary",id:"metrics-collect-all"}]},terminal:{title:"\u8FD0\u7EF4\u7EC8\u7AEF",subtitle:"\u5728\u4E00\u4E2A\u63A7\u5236\u53F0\u91CC\u6279\u91CF\u6311\u9009\u8282\u70B9\u3001\u4E0B\u53D1\u547D\u4EE4\u6216\u811A\u672C\uFF0C\u5E76\u67E5\u770B\u9010\u53F0\u56DE\u663E\u7ED3\u679C\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"}]},tokens:{title:"\u6CE8\u518C\u4EE4\u724C",subtitle:"\u7528\u53EF\u5BA1\u8BA1\u3001\u53EF\u5931\u6548\u3001\u53EF\u5206\u7EC4\u7684\u4EE4\u724C\u7BA1\u7406\u8282\u70B9\u5165\u7F51\u5165\u53E3\u3002",actions:[{label:"\u521B\u5EFA\u65B0\u4EE4\u724C",kind:"primary",id:"open-token-modal"}]},providers:{title:"\u4E91\u5382\u5546",subtitle:"\u7BA1\u7406\u4F9B\u5E94\u5546\u8D26\u6237\u3001\u533A\u57DF\u3001\u81EA\u52A8\u5EFA\u673A\u80FD\u529B\u548C\u5230\u671F\u4FE1\u606F\u6765\u6E90\u3002",actions:[{label:"\u540C\u6B65\u4E91\u8D44\u6E90",kind:"default",id:"providers-sync-placeholder"},{label:"\u63A5\u5165\u65B0\u5382\u5546",kind:"primary",id:"focus-provider-form"}]},"access-users":{title:"\u63A5\u5165\u7528\u6237",subtitle:"\u96C6\u4E2D\u7EF4\u62A4\u4EE3\u7406\u63A5\u5165\u8EAB\u4EFD\u3001\u6709\u6548\u671F\u3001\u6302\u8F7D\u6A21\u677F\u548C\u6295\u653E\u8303\u56F4\u3002",actions:[{label:"\u67E5\u770B\u53D1\u5E03\u4E2D\u5FC3",kind:"default",href:"/releases.html"},{label:"\u65B0\u5EFA\u63A5\u5165\u7528\u6237",kind:"primary",id:"focus-access-user-form"}]},"system-users":{title:"\u8282\u70B9\u8D26\u53F7",subtitle:"\u96C6\u4E2D\u7EF4\u62A4\u4E0B\u53D1\u5230\u8282\u70B9\u7684 Linux/SSH \u8D26\u53F7\u3001sudo \u6743\u9650\u548C\u9ED8\u8BA4\u6295\u653E\u8303\u56F4\u3002",actions:[{label:"\u67E5\u770B\u8FD0\u7EF4\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u6279\u91CF\u4E0B\u53D1",kind:"default",id:"focus-system-user-apply"},{label:"\u65B0\u5EFA\u8282\u70B9\u8D26\u53F7",kind:"primary",id:"focus-system-user-form"}]},"system-templates":{title:"\u7CFB\u7EDF\u6A21\u677F",subtitle:"\u6C89\u6DC0\u4E00\u952E\u521D\u59CB\u5316\u3001\u7CFB\u7EDF\u57FA\u7EBF\u548C\u6279\u91CF\u8FD0\u7EF4\u811A\u672C\uFF0C\u7EDF\u4E00\u4E0B\u53D1\u5230\u8282\u70B9\u3002",actions:[{label:"\u67E5\u770B\u8FD0\u7EF4\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u6279\u91CF\u4E0B\u53D1",kind:"default",id:"focus-system-template-apply"},{label:"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F",kind:"primary",id:"focus-system-template-form"}]},"proxy-profiles":{title:"\u534F\u8BAE\u6A21\u677F",subtitle:"\u7EF4\u62A4 VLESS \u7B49\u534F\u8BAE\u6A21\u677F\uFF0C\u628A\u7AEF\u53E3\u3001\u4F20\u8F93\u548C\u5B89\u5168\u53C2\u6570\u7EDF\u4E00\u8D77\u6765\u3002",actions:[{label:"\u67E5\u770B\u63A5\u5165\u7528\u6237",kind:"default",href:"/access-users.html"},{label:"\u65B0\u5EFA\u534F\u8BAE\u6A21\u677F",kind:"primary",id:"focus-proxy-profile-form"}]},releases:{title:"\u53D1\u5E03\u4E2D\u5FC3",subtitle:"\u628A\u7528\u6237\u3001\u6A21\u677F\u548C\u8282\u70B9\u7EC4\u62FC\u6210\u4E00\u6B21\u53EF\u8FFD\u8E2A\u7684\u914D\u7F6E\u53D1\u5E03\u52A8\u4F5C\u3002",actions:[{label:"\u7BA1\u7406\u8282\u70B9\u7EC4",kind:"default",id:"focus-node-group-form"},{label:"\u53D1\u8D77\u53D1\u5E03",kind:"primary",id:"focus-release-builder"}]},routes:{title:"\u4E2D\u8F6C\u62D3\u6251",subtitle:"\u628A\u76F4\u8FDE\u8282\u70B9\u548C\u7ECF\u4E2D\u8F6C\u8282\u70B9\u5206\u5F00\u770B\uFF0C\u907F\u514D\u94FE\u8DEF\u5173\u7CFB\u53EA\u7559\u5728\u5907\u6CE8\u91CC\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"primary",id:"open-manual-modal"}]},settings:{title:"\u8BBE\u7F6E",subtitle:"\u67E5\u770B\u63A7\u5236\u9762\u8D26\u53F7\u3001\u7F51\u9875\u5916\u89C2\u3001\u8BBF\u95EE\u5730\u5740\u548C\u5E73\u53F0\u8FD0\u884C\u80FD\u529B\u3002",actions:[]}},an=!1,Aa=null,{getCurrentNode:gs,nodeDetailHref:vs,nodeShellHref:ys}=Ao({windowRef:window});function qe(){return Aa?.renderCurrentContent()}async function gd(){return Aa?.renderPage()}var{assetModalTemplate:vd,manualModalTemplate:yd,setupAssetModal:hd,setupManualModal:bd}=Ri({appState:ne,documentRef:document,escapeHtml:Te,fetchImpl:ot,formatDateInput:Fa,getCurrentNode:gs,getNodeDisplayName:De,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,toNumberOrNull:yn,upsertNode:aa}),{enrollModalTemplate:_d,formatPlatformPublicKeyPreview:$d,formatPlatformSshBootstrapState:Vo,formatPlatformSshSource:Sd,getBootstrapCommand:wd,getBootstrapEnrollCommand:xd,getBootstrapMirrorCommand:kd,getBootstrapPrepareCommand:Td,platformSshStatusClass:Cd,platformSshStatusLabel:on,refreshBootstrapCommandDom:Ko,renderBootstrapCommandPair:Wo,setupModal:Ed,setupTokenModal:Id,shouldShowBootstrapHero:Ld,shouldShowProvisioningChips:Pd,tokenModalTemplate:Nd}=Hi({appState:ne,documentRef:document,escapeHtml:Te,fetchImpl:ot,getBootstrapScriptUrl:Sr,getPlatformBaseUrl:ts,getPlatformSshKeyState:Os,getPrimaryBootstrapToken:Fn,navigatorRef:navigator,page:Oe,renderCurrentContent:qe,shellQuote:za,toNumberOrNull:yn,upsertBootstrapToken:jn,windowRef:window}),{renderNodeConfigurationCell:Ad,renderPublicIpCell:Md}=Gi({escapeHtml:Te,formatIpSourceLabel:er,formatNodeConfigMeta:Za,formatNodeConfigSpecs:Xa,formatNodeConfiguration:Vt,formatNodeSshPort:Kt,getPrimaryPublicIpRecord:bn,getPublicIpRecords:ks,shortenIpAddress:tr}),{renderPlatformSshPanel:Bd,renderPlatformSshSummaryPanel:Rd,setupPlatformKeyActions:Od}=No({documentRef:document,escapeHtml:Te,fetchImpl:ot,formatPlatformPublicKeyPreview:$d,formatPlatformSshBootstrapState:Vo,formatPlatformSshSource:Sd,getPlatformSshKeyState:Os,navigatorRef:navigator,platformSshStatusClass:Cd,platformSshStatusLabel:on,renderCurrentContent:qe,setPlatformContext:bt,windowRef:window}),{buildNodeRecommendations:Dd,nodeTable:Ma}=Ci({daysUntil:Ct,escapeHtml:Te,formatAccessMode:Gt,formatDate:vt,formatExpiryCountdown:nr,formatProbeCapability:Sn,formatProbeLatencyBreakdown:Es,formatProbeLongSummary:$n,formatNodeStatusProbeSummary:or,formatProbeStageCompact:wn,formatProbeSummary:Jt,formatProbeType:_n,formatRelativeTime:Fe,formatRenewal:dn,formatRouteSummary:Zt,formatTraffic:un,getAccessMode:Ye,getExpiryTone:ar,getLatestProbeForNode:t=>Nn(t,ne.probes,Ds)[0]||null,getNodeCountry:Nt,getNodeCostSnapshot:t=>ne.costs.nodes.find(e=>e.node_id===t)||null,getNodeDisplayName:De,getProbeSchedulerState:qn,getProbeSshStage:at,getRouteNodes:()=>ne.nodes,nodeDetailHref:vs,nodeShellHref:ys,normalizeProbeCode:Xe,renderNodeConfigurationCell:Ad,renderPublicIpCell:Md,statusClassName:Ve,statusText:je}),{setupHoverPanels:Hd}=rr({documentRef:document,windowRef:window}),{renderCountryDistribution:Ud,renderRouteGraph:Uf,renderRoutesPage:jd,setupRoutesPage:Fd}=yo({buildCurvePath:fr,buildRelayGroups:Ln,buildRouteGraph:gr,documentRef:document,escapeHtml:Te,formatRouteSummary:Zt,getAccessMode:Ye,getCountryStats:Pn,getNodeCountry:Nt,getNodeDisplayName:De,nodeTable:Ma,statusClassName:Ve,statusText:je,windowRef:window}),{renderTokensPage:qd,setupTokensPage:zd}=Po({appState:ne,daysUntil:Ct,documentRef:document,escapeHtml:Te,fetchImpl:ot,formatDate:vt,formatRelativeTime:Fe,formatTokenUsage:Ga,getBootstrapCommand:wd,getBootstrapEnrollCommand:xd,getBootstrapMirrorCommand:kd,getBootstrapPrepareCommand:Td,getEffectiveTokenStatus:gt,getPrimaryBootstrapToken:Fn,maskTokenValue:pn,navigatorRef:navigator,page:Oe,renderBootstrapCommandPair:Wo,renderCurrentContent:qe,renderPlatformSshPanel:Bd,renderPlatformSshSummaryPanel:Rd,statusClassName:Ve,statusText:je,upsertBootstrapToken:jn,windowRef:window}),{renderNodesPage:Gd,setupNodesFilters:Vd}=ro({appState:ne,daysUntil:Ct,documentRef:document,getAccessMode:Ye,nodeTable:Ma,page:Oe,pageMeta:Go,renderCurrentContent:qe}),{renderTasksPage:Kd,setupTasksPage:Wd}=Lo({appState:ne,documentRef:document,escapeHtml:Te,fetchImpl:ot,formatDateTime:Tt,formatDuration:gn,formatRelativeTime:Fe,formatTaskRound:On,getCollectionHealth:Rs,getNodeDisplayName:De,getTaskDisplayTitle:Mn,getTaskSummary:Bn,isUnauthorizedError:St,nodeDetailHref:vs,page:Oe,probeReasonLabel:Ne,probeStageLabel:ir,refreshRuntimeData:Ze,renderCurrentContent:qe,resolveDurationMs:fn,resolveTaskNode:yr,statusClassName:Ve,statusText:je,taskStatusClassName:As,taskStatusText:Mt,windowRef:window}),{renderMetricsPage:Jd,setupMetricsPage:Yd}=ao({appState:ne,collectNodeMetrics:Vr,documentRef:document,escapeHtml:Te,formatRelativeTime:Fe,getCollectionHealth:Rs,getNodeDisplayName:De,nodeDetailHref:vs,page:Oe,refreshMetrics:ua,renderCurrentContent:qe,statusClassName:Ve,statusText:je,windowRef:window}),{renderProvidersPage:Qd,setupProvidersPage:Xd}=lo({appState:ne,createProvider:mi,deleteProvider:gi,documentRef:document,escapeHtml:Te,formatRelativeTime:Fe,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,statusClassName:Ve,statusText:je,updateProvider:fi,windowRef:window}),{renderAccessUsersPage:Zd,setupAccessUsersPage:eu}=zi({appState:ne,createAccessUser:Xr,deleteAccessUser:ei,documentRef:document,escapeHtml:Te,formatDate:vt,formatRelativeTime:Fe,getAccessUserShare:ti,regenerateAccessUserShareToken:si,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,statusClassName:Ve,statusText:je,updateAccessUser:Zr,windowRef:window}),{renderSystemUsersPage:tu,setupSystemUsersPage:su}=$o({appState:ne,applySystemUsers:_i,createSystemUser:ii,deleteSystemUser:li,documentRef:document,escapeHtml:Te,formatDateTime:Tt,formatRelativeTime:Fe,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,statusClassName:Ve,statusText:je,updateSystemUser:oi,windowRef:window}),{renderSettingsPage:nu,setupSettingsPage:au}=ho({appState:ne,documentRef:document,escapeHtml:Te,getOperatorDisplayName:la,platformSshStatusLabel:on,setThemePreference:Na,windowRef:window}),{renderSystemTemplatesPage:ru,setupSystemTemplatesPage:iu}=bo({appState:ne,applySystemTemplate:$i,createSystemTemplate:ci,deleteSystemTemplate:ui,documentRef:document,escapeHtml:Te,formatDateTime:Tt,formatRelativeTime:Fe,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,statusClassName:Ve,statusText:je,updateSystemTemplate:di,windowRef:window}),{renderProxyProfilesPage:ou,setupProxyProfilesPage:lu}=go({appState:ne,createProxyProfile:ni,deleteProxyProfile:ri,documentRef:document,escapeHtml:Te,formatDate:vt,formatRelativeTime:Fe,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,statusClassName:Ve,statusText:je,updateProxyProfile:ai,windowRef:window}),{renderReleasesPage:cu,setupReleasesPage:du}=vo({appState:ne,createConfigRelease:hi,createNodeGroup:pi,deleteNodeGroup:yi,documentRef:document,escapeHtml:Te,formatDate:vt,formatDateTime:Tt,formatRelativeTime:Fe,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:qe,rollbackConfigRelease:bi,statusClassName:Ve,statusText:je,updateNodeGroup:vi,windowRef:window}),fs=Ui({daysUntil:Ct,escapeHtml:Te,formatNodeConfiguration:Vt,formatPlatformSshBootstrapState:Vo,formatRelativeTime:Fe,getCountryStats:Pn,getEffectiveTokenStatus:gt,getNodeDisplayName:De,getProbeSchedulerState:qn,getPlatformSshKeyState:Os,getCostSummary:()=>ne.costs.summary,getPlatformBaseUrl:ts,getTasks:()=>ne.tasks,getTokens:()=>ne.tokens,maskTokenValue:pn,nodeDetailHref:vs,nodeShellHref:ys,nodeTable:Ma,platformSshStatusLabel:on,renderCountryDistribution:Ud,statusText:je,windowRef:window});fs.setNodesProvider(()=>ne.nodes);var Jo=ji({documentRef:document,windowRef:window,slotsProvider:()=>fs.renderCockpitSlots(),eventsHealthSink:t=>fs.setCockpitEventsHealth(t),beforeManualRefresh:()=>fs.resetCockpitFreeze()}),rn=null,{getNodeOperations:uu,getNodeTerminalPresetCommand:pu,renderNodeTerminalSection:mu,renderTerminalPage:fu,setupTerminalPage:gu}=To({appState:ne,escapeHtml:Te,fetchImpl:ot,formatAccessMode:Gt,formatDateTime:Tt,formatDuration:gn,formatExitCode:vn,formatNodeSshPort:Kt,formatOperationMode:Va,formatRelativeTime:Fe,formatRouteSummary:Zt,getAccessMode:Ye,getCollectionHealth:Rs,getNodeDisplayName:De,getRelayDisplayName:Xt,nodeShellScreenContent:(...t)=>rn?.nodeShellScreenContent(...t)||"",nodeShellWritable:(...t)=>rn?.nodeShellWritable(...t)||!1,normalizeOperationOutput:mn,page:Oe,refreshOperations:Yr,renderCurrentContent:qe,resolveDurationMs:fn,resolveRelayNode:Qt,resolveTransportLabel:$s,setOperations:$t,shellStatusClassName:ws,shellStatusText:Ss,statusClassName:Ve,statusText:je,summarizeOperationExitCode:Wa,summarizeOperationTransport:Ka,windowRef:window});rn=Do({appState:ne,documentRef:document,escapeHtml:Te,fetchImpl:ot,formatRelativeTime:Fe,getCurrentNode:gs,getNodeDisplayName:De,getNodeTerminalPresetCommand:pu,getNodeShellAutoLaunchHandled:()=>an,navigatorRef:navigator,page:Oe,renderCurrentContent:qe,setNodeShellAutoLaunchHandled:t=>{an=t},shellStatusClassName:ws,shellStatusText:Ss,windowRef:window});var{nodeShellScreenContent:jf,nodeShellWritable:Ff,setupNodeTerminal:vu}=rn,{renderNodeShellEntry:yu,renderNodeShellPage:hu}=to({appState:ne,escapeHtml:Te,formatAccessMode:Gt,formatManagementAccessMode:hn,formatNodeConfiguration:Vt,formatNodeSshPort:Kt,formatRelativeTime:Fe,getAccessMode:Ye,getCurrentNode:gs,getNodeDisplayName:De,getNodeOperations:uu,nodeDetailHref:vs,nodeShellHref:ys,renderNodeTerminalSection:mu,shellStatusClassName:ws,shellStatusText:Ss}),{renderNodeDetail:bu}=eo({appState:ne,buildNodeRecommendations:Dd,daysUntil:Ct,escapeHtml:Te,formatAccessMode:Gt,formatDate:vt,formatManagementAccessMode:hn,formatNodeConfiguration:Vt,formatNodeIpOwnershipSummary:sr,formatNodeSshPort:Kt,formatProbeCapability:Sn,formatProbeLatencyBreakdown:Es,formatProbeLongSummary:$n,formatProbeStageCompact:wn,formatProbeSummary:Jt,formatProbeType:_n,formatRelativeTime:Fe,formatRenewal:dn,formatRouteSummary:Zt,formatTaskRound:On,formatTraffic:un,getAccessMode:Ye,getCurrentNode:gs,getNodeCostSnapshot:t=>ne.costs.nodes.find(e=>e.node_id===t)||null,getDiagnostics:()=>ne.diagnostics,getDiagnosticsForNode:An,getNodeDisplayName:De,getOperations:()=>ne.operations,getPrimaryPublicIpRecord:bn,getProbes:()=>ne.probes,getProbesForNode:Nn,getPublicIpRecords:ks,getRelayDisplayName:Xt,getSystemTemplateReleases:()=>ne.systemTemplateReleases,getTaskDisplayTitle:Mn,getTasks:()=>ne.tasks,getTaskSummary:Bn,getTasksForNode:vr,nodeShellHref:ys,renderNodeShellEntry:yu,resolveRelayNode:Qt,sortDiagnostics:Hs,sortProbes:Ds,sortTasks:zn,statusClassName:Ve,statusText:je}),_u=[{label:"\u8282\u70B9\u8FD0\u7EF4",items:[{key:"overview",label:"\u603B\u89C8",href:"/",icon:"gauge"},{key:"nodes",label:"\u8282\u70B9\u6E05\u5355",href:"/nodes.html",icon:"server"},{key:"terminal",label:"\u8FD0\u7EF4\u7EC8\u7AEF",href:"/terminal.html",icon:"terminal"},{key:"tasks",label:"\u4EFB\u52A1\u4E2D\u5FC3",href:"/tasks.html",icon:"tasks"},{key:"metrics",label:"\u8282\u70B9\u76D1\u63A7",href:"/metrics.html",icon:"pulse"}]},{label:"\u914D\u7F6E\u53D1\u5E03",items:[{key:"tokens",label:"\u6CE8\u518C\u4EE4\u724C",href:"/tokens.html",icon:"key"},{key:"access-users",label:"\u63A5\u5165\u7528\u6237",href:"/access-users.html",icon:"users"},{key:"proxy-profiles",label:"\u534F\u8BAE\u6A21\u677F",href:"/proxy-profiles.html",icon:"sliders"},{key:"releases",label:"\u53D1\u5E03\u4E2D\u5FC3",href:"/releases.html",icon:"send"}]},{label:"\u7CFB\u7EDF\u7BA1\u7406",items:[{key:"system-users",label:"\u8282\u70B9\u8D26\u53F7",href:"/system-users.html",icon:"user"},{key:"system-templates",label:"\u7CFB\u7EDF\u6A21\u677F",href:"/system-templates.html",icon:"layers"},{key:"routes",label:"\u4E2D\u8F6C\u62D3\u6251",href:"/routes.html",icon:"network"},{key:"providers",label:"\u4E91\u5382\u5546",href:"/providers.html",icon:"cloud"}]},{label:"",footer:!0,items:[{key:"settings",label:"\u8BBE\u7F6E",href:"/settings.html",icon:"settings"}]}],{shellTemplate:$u}=Ei({assetModalTemplate:vd,enrollModalTemplate:_d,escapeHtml:Te,getPlatformBaseUrl:ts,manualModalTemplate:yd,navGroups:_u,platformSshStatusLabel:on,renderBootstrapCommandPair:Wo,shouldShowBootstrapHero:Ld,shouldShowProvisioningChips:Pd,tokenModalTemplate:Nd});$r({onBootstrapStateChange:()=>Ko()});var{setupNodeDeleteActions:Su,setupNodeDetailActions:wu}=wi({appState:ne,documentRef:document,fetchImpl:ot,getCurrentNode:gs,getDiagnosticsForNode:An,getNodeDisplayName:De,getNodeShellAutoLaunchHandled:()=>an,nodeShellHref:ys,page:Oe,refreshRuntimeData:Ze,runNodeDiagnostic:Qr,renderCurrentContent:qe,setNodeShellAutoLaunchHandled:t=>{an=t},setDiagnostics:Ot,setOperations:$t,setProbes:_t,sortDiagnostics:Hs,statusText:je,upsertDiagnostic:kr,upsertNode:aa,upsertTask:xr,windowRef:window});Aa=co({appState:ne,documentRef:document,fetchImpl:ot,hydrateRuntimeStore:Jr,page:Oe,pageMeta:Go,refreshBootstrapCommandDom:Ko,refreshMetrics:ua,renderAccessUsersPage:Zd,renderMetricsPage:Jd,renderNodeDetail:bu,renderNodeShellPage:hu,renderNodesPage:Gd,renderOverview:fs.renderOverview,renderProvidersPage:Qd,renderProxyProfilesPage:ou,renderReleasesPage:cu,renderRoutesPage:jd,renderSettingsPage:nu,renderSystemTemplatesPage:ru,renderSystemUsersPage:tu,renderTasksPage:Kd,renderTerminalPage:fu,renderTokensPage:qd,refreshOverview:Oe==="overview"?t=>Jo.manualRefresh(t):null,setupAccessUsersPage:eu,setupAssetModal:hd,setupManualModal:bd,setupMetricsPage:Yd,setupModal:Ed,setupNodeDeleteActions:Su,setupNodeDetailActions:wu,setupNodeTerminal:vu,setupHoverPanels:Hd,setupNodesFilters:Vd,setupPlatformKeyActions:Od,setupProvidersPage:Xd,setupProxyProfilesPage:lu,setupReleasesPage:du,setupRoutesPage:Fd,setupSettingsPage:au,setupSystemTemplatesPage:iu,setupSystemUsersPage:su,setupTasksPage:Wd,setupTerminalPage:gu,setupTokenModal:Id,setupTokensPage:zd,shellTemplate:$u});function xu(t){let e=document.getElementById("operator-session-pill"),s=document.getElementById("operator-session-label"),a=document.getElementById("operator-logout-button");e&&(t?.authenticated?e.dataset.authState="authenticated":t?.reason==="error"||t?.reason==="network_error"?e.dataset.authState="disabled":e.dataset.authState=t?.enabled?"guest":"disabled"),s&&(t?.authenticated?s.textContent=la(t):t?.reason==="error"||t?.reason==="network_error"?s.textContent="\u9274\u6743\u5F02\u5E38":t?.enabled?s.textContent="\u672A\u767B\u5F55":s.textContent="\u672A\u542F\u7528\u9274\u6743"),a&&(a.hidden=!t?.authenticated)}function ku(){let t=document.getElementById("operator-logout-button");!t||t.dataset.bound==="true"||(t.dataset.bound="true",t.addEventListener("click",async()=>{t.disabled=!0,t.textContent="\u9000\u51FA\u4E2D...";try{await Nr()}catch(e){console.error("logout failed",e)}window.location.assign(oa("/",window))}))}function Tu(){let t=document.querySelector(".sidebar"),e=document.getElementById("mobile-nav-toggle");if(!t||!e||e.dataset.bound==="true")return;e.dataset.bound="true";let s=a=>{t.classList.toggle("mobile-nav-open",a),e.setAttribute("aria-expanded",String(a)),e.textContent=a?"\u6536\u8D77":"\u83DC\u5355"};e.addEventListener("click",()=>{s(!t.classList.contains("mobile-nav-open"))}),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("mobile-nav-open")&&(s(!1),e.focus())}),document.addEventListener("click",a=>{t.classList.contains("mobile-nav-open")&&!t.contains(a.target)&&s(!1)})}async function Cu(){let t=window.__AIRPORT_OPERATOR_SESSION__||await Pr({windowRef:window});if(delete window.__AIRPORT_OPERATOR_SESSION__,t!==null){ne.operatorSession=t;try{await gd(),zo(),xu(t),ku(),Tu(),Oe==="overview"&&Jo.start()}catch(e){if(e?.status===401||e?.code==="UNAUTHORIZED")return;console.error("render page failed",e)}}}Cu();
