var tt=null;function pl(){return tt&&tt.isConnected||(tt=document.createElement("div"),tt.className="fb-toast-zone",tt.id="fb-toast-zone",tt.setAttribute("aria-live","polite"),document.body.appendChild(tt)),tt}function oe(t,e={}){let s=["ok","info","warn","danger"].includes(e.tone)?e.tone:"info",a=Number.isFinite(e.duration)?Math.max(0,e.duration):3e3,n=pl(),r=document.createElement("div");r.className=`fb-toast fb-tone-${s}`,r.setAttribute("role","status");let l=document.createElement("span");l.className="fb-toast-dot",l.setAttribute("aria-hidden","true");let _=document.createElement("span");_.className="fb-toast-text",_.textContent=String(t??"");let S=document.createElement("button");S.type="button",S.className="fb-toast-close",S.setAttribute("aria-label","\u5173\u95ED\u901A\u77E5"),S.textContent="\xD7",r.append(l,_,S),n.appendChild(r);let N=!1,k=()=>{N||!r.isConnected||(N=!0,r.classList.add("fb-out"),setTimeout(()=>r.remove(),250))};return S.addEventListener("click",k),a>0&&setTimeout(k,a),{dismiss:k,el:r}}function Ta(t,e){if(e.key!=="Tab")return;let s=Array.from(t.querySelectorAll("button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));if(!s.length)return;let a=s[0],n=s[s.length-1];e.shiftKey&&document.activeElement===a?(e.preventDefault(),n.focus()):!e.shiftKey&&document.activeElement===n&&(e.preventDefault(),a.focus())}function xe(t={}){return new Promise(e=>{let s=document.activeElement,a=document.createElement("div");a.className="fb-confirm-backdrop";let n=document.createElement("div");n.className=`fb-confirm${t.danger?" fb-danger":""}`,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1;let r=`fb-confirm-title-${Date.now().toString(36)}`;n.setAttribute("aria-labelledby",r);let l=document.createElement("h3");l.id=r,l.className="fb-confirm-title",l.textContent=String(t.title??"\u786E\u8BA4\u64CD\u4F5C");let _=document.createElement("div");if(_.className="fb-confirm-body",t.message){let E=document.createElement("p");E.textContent=String(t.message),_.appendChild(E)}let S=document.createElement("div");S.className="fb-confirm-actions";let N=document.createElement("button");N.type="button",N.className="fb-confirm-btn",N.textContent=String(t.cancelLabel??"\u53D6\u6D88");let k=document.createElement("button");k.type="button",k.className="fb-confirm-btn fb-confirm-primary",k.textContent=String(t.confirmLabel??"\u786E\u8BA4"),S.append(N,k),n.append(l,_,S),a.appendChild(n),document.body.appendChild(a),document.body.classList.add("fb-lock-scroll");let L=!1,y=E=>{L||(L=!0,document.removeEventListener("keydown",w,!0),a.classList.add("fb-closing"),setTimeout(()=>{a.remove(),document.body.classList.remove("fb-lock-scroll"),s&&s.isConnected&&typeof s.focus=="function"&&s.focus()},200),e(E))},w=E=>{if(E.key==="Escape"){E.preventDefault(),y(!1);return}Ta(n,E)};N.addEventListener("click",()=>y(!1)),k.addEventListener("click",()=>y(!0)),a.addEventListener("mousedown",E=>{E.target===a&&y(!1)}),document.addEventListener("keydown",w,!0),requestAnimationFrame(()=>{a.classList.add("fb-open"),k.focus()})})}function Ca(t={}){return new Promise(e=>{let s=document.activeElement,a=document.createElement("div");a.className="fb-confirm-backdrop";let n=document.createElement("div");n.className="fb-confirm",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1;let r=`fb-prompt-title-${Date.now().toString(36)}`;n.setAttribute("aria-labelledby",r);let l=document.createElement("h3");l.id=r,l.className="fb-confirm-title",l.textContent=String(t.title??"\u8F93\u5165");let _=document.createElement("div");if(_.className="fb-confirm-body",t.message){let m=document.createElement("p");m.textContent=String(t.message),_.appendChild(m)}let S=document.createElement("input");S.type=String(t.inputType||"text"),S.className="fb-prompt-input",S.placeholder=String(t.placeholder||""),S.value=String(t.defaultValue??""),S.setAttribute("aria-label",String(t.title??"\u8F93\u5165"));let N=document.createElement("div");N.className="fb-confirm-actions";let k=document.createElement("button");k.type="button",k.className="fb-confirm-btn",k.textContent=String(t.cancelLabel??"\u53D6\u6D88");let L=document.createElement("button");L.type="button",L.className="fb-confirm-btn fb-confirm-primary",L.textContent=String(t.confirmLabel??"\u4FDD\u5B58"),N.append(k,L),n.append(l,_,S,N),a.appendChild(n),document.body.appendChild(a),document.body.classList.add("fb-lock-scroll");let y=!1,w=m=>{y||(y=!0,document.removeEventListener("keydown",A,!0),a.classList.add("fb-closing"),setTimeout(()=>{a.remove(),document.body.classList.remove("fb-lock-scroll"),s&&s.isConnected&&typeof s.focus=="function"&&s.focus()},200),e(m))},E=()=>w(S.value),A=m=>{if(m.key==="Escape"){m.preventDefault(),w(null);return}if(m.key==="Enter"&&(m.target===S||m.target===L)){m.preventDefault(),E();return}Ta(n,m)};k.addEventListener("click",()=>w(null)),L.addEventListener("click",E),a.addEventListener("mousedown",m=>{m.target===a&&w(null)}),document.addEventListener("keydown",A,!0),requestAnimationFrame(()=>{a.classList.add("fb-open"),S.focus(),S.select()})})}function Be(t){let e=String(t||"new").toLowerCase();return e==="active"||e==="success"||e==="stable"?"\u53EF\u7528":e==="partial"?"\u90E8\u5206\u6210\u529F":e==="queued"?"\u6392\u961F\u4E2D":e==="running"?"\u6267\u884C\u4E2D":e==="disabled"?"\u5DF2\u505C\u7528":e==="exhausted"?"\u5DF2\u7528\u5C3D":e==="degraded"?"\u964D\u7EA7":e==="failed"?"\u5F02\u5E38":e==="expired"?"\u5DF2\u8FC7\u671F":e==="draft"?"\u8349\u7A3F":"\u5F85\u521D\u59CB\u5316"}function Ge(t){let e=String(t||"new").toLowerCase();return e==="active"||e==="success"||e==="stable"?"badge badge-active":e==="partial"||e==="queued"||e==="running"?"badge badge-running":e==="degraded"||e==="failed"||e==="attention"||e==="expired"||e==="disabled"||e==="exhausted"?"badge badge-degraded":"badge badge-new"}function gs(t){let e=String(t||"idle").toLowerCase();return e==="open"?"\u5DF2\u8FDE\u63A5":e==="starting"||e==="connecting"?"\u5EFA\u7ACB\u4E2D":e==="closed"?"\u5DF2\u5173\u95ED":e==="failed"?"\u8FDE\u63A5\u5931\u8D25":"\u672A\u8FDE\u63A5"}function vs(t){let e=String(t||"idle").toLowerCase();return e==="open"?"badge badge-active":e==="starting"||e==="connecting"?"badge badge-running":e==="failed"?"badge badge-degraded":"badge badge-new"}function Re(t){let e=new Date(t);if(Number.isNaN(e.getTime()))return"-";let s=e.getTime()-Date.now(),a=s>0,n=Math.max(1,Math.round(Math.abs(s)/6e4));if(n<60)return`${n} \u5206\u949F${a?"\u540E":"\u524D"}`;let r=Math.round(n/60);return r<24?`${r} \u5C0F\u65F6${a?"\u540E":"\u524D"}`:`${Math.round(r/24)} \u5929${a?"\u540E":"\u524D"}`}function gt(t){if(!t)return"-";let e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleDateString("zh-CN")}function La(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return t;let e=new Date(t);return Number.isNaN(e.getTime())?"":e.toISOString().slice(0,10)}function Xs(t){return t?"\u81EA\u52A8\u7EED\u8D39":"\u624B\u52A8\u7EED\u8D39"}function Zs(t,e){return t==null&&e==null?"-":t==null?`${e} GB`:e==null?`${t} GB`:`${t} / ${e} GB`}function ft(t){if(!t)return"disabled";let e=String(t.status||"active").toLowerCase();if(e==="disabled"||e==="exhausted")return e;if(t.expires_at){let s=new Date(t.expires_at).getTime();if(!Number.isNaN(s)&&Date.now()>s)return"expired"}return Number.isFinite(t.max_uses)&&t.max_uses!==null&&Number(t.uses||0)>=Number(t.max_uses)?"exhausted":e||"active"}function Pa(t){return[...t].sort((e,s)=>{let a=ft(e),n=ft(s);if(a!==n){if(a==="active")return-1;if(n==="active")return 1}return String(s.created_at||"").localeCompare(String(e.created_at||""))})}function vt(t){return String(t||"").trim().replace(/\/+$/,"")}function Na(t){return`'${String(t||"").replace(/'/g,`'"'"'`)}'`}function Aa(t){let e=Number(t?.uses||0);return Number.isFinite(t?.max_uses)&&t.max_uses!==null?`${e} / ${t.max_uses}`:`${e}`}function en(t){let e=String(t||"");return e.length<=10?e||"-":`${e.slice(0,5)}\u2022\u2022\u2022\u2022${e.slice(-4)}`}function $e(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ma(t){return t==="script"?"\u811A\u672C":"\u547D\u4EE4"}function kt(t){if(!t)return"-";let e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleString("zh-CN",{hour12:!1})}function tn(t){if(Array.isArray(t))return t.map(e=>String(e??"")).join(`
`);if(typeof t=="string")return t;if(t==null)return"";if(typeof t=="object")try{return JSON.stringify(t,null,2)}catch{return String(t)}return String(t)}function Ea(t){if(!t)return null;let s=new Date(t).getTime();return Number.isNaN(s)?null:s}function sn(t,e=null,s=null){if(!t||typeof t!="object")return null;let a=[t.duration_ms,t.durationMs];for(let _ of a){let S=Number(_);if(Number.isFinite(S)&&S>=0)return S}let n=Number(t.duration_seconds);if(Number.isFinite(n)&&n>=0)return Math.round(n*1e3);let r=Ea(t.started_at||t.created_at||e),l=Ea(t.finished_at||s);return r!=null&&l!=null&&l>r?l-r:null}function nn(t){let e=Number(t);if(!Number.isFinite(e)||e<0)return"\u672A\u56DE\u4F20";if(e<1e3)return`${Math.max(1,Math.round(e))} ms`;if(e<6e4){let n=e/1e3;return`${n>=10?n.toFixed(0):n.toFixed(1)} \u79D2`}let s=Math.floor(e/6e4),a=Math.round(e%6e4/1e3);return a===0?`${s} \u5206\u949F`:`${s} \u5206 ${a} \u79D2`}function ml(t){let e=tn(t);if(!e)return null;let s=e.match(/(?:exit(?:[_\s-]?code)?|退出码)\s*[=:：]?\s*(-?\d+)/i);if(!s)return null;let a=Number(s[1]);return Number.isFinite(a)?a:null}function fl(t){if(!t||typeof t!="object")return null;let e=[t.exit_code,t.exitCode];for(let s of e)if(!(s==null||s==="")){if(typeof s=="number"&&Number.isFinite(s))return s;if(typeof s=="string"){let a=s.trim();if(!a)continue;let n=Number(a);return Number.isFinite(n)?n:a}return String(s)}return ml(t.output)}function an(t){let e=fl(t);return e!=null&&e!==""?String(e):String(t?.status||"").toLowerCase()==="running"?"\u6267\u884C\u4E2D":"\u672A\u56DE\u4F20"}function fs(t,e=null){let s=l=>{if(!l)return null;if(typeof l=="string"){let _=l.trim();return _?_==="ssh-relay"?"SSH \u7ECF\u8DF3\u677F":_==="ssh-proxy"?"SSH \u7ECF\u4EE3\u7406":_==="ssh-relay-tcp-forward"?"SSH \u7ECF\u8DF3\u677F / TCP \u8F6C\u53D1":_==="ssh-relay-exec-nc"?"SSH \u7ECF\u8DF3\u677F / NC \u6865\u63A5":_==="ssh-direct"?"SSH \u76F4\u8FDE":_:null}if(typeof l=="object"){if(l.label)return String(l.label);if(l.kind)return s(l.kind)}return null},a=s(t?.transport_label)||s(t?.transport)||s(t?.transport_kind);if(a)return a;let n=s(e?.transport_label)||s(e?.transport)||s(e?.transport_kind);if(n)return n;let r=t?.management_access_mode||t?.requested_management_access_mode||t?.access_mode;return r==="relay"?t?.transport_label?String(t.transport_label):t?.transport_kind==="ssh-proxy"?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":r==="direct"?"SSH \u76F4\u8FDE":"\u672A\u56DE\u4F20"}function Ba(t){if(!t)return"\u672A\u56DE\u4F20";let e=new Set;if(Array.isArray(t.targets))for(let a of t.targets){let n=fs(a,t);n&&n!=="\u672A\u56DE\u4F20"&&e.add(n)}if(e.size===0)return fs(null,t);let s=[...e];return s.length<=2?s.join(" / "):`${s.slice(0,2).join(" / ")} \u7B49 ${s.length} \u79CD`}function Ra(t){if(!t||!Array.isArray(t.targets)||t.targets.length===0)return"\u672A\u56DE\u4F20";let e=t.targets.map(a=>an(a)).filter(a=>a&&a!=="\u672A\u56DE\u4F20");if(e.length===0)return"\u672A\u56DE\u4F20";let s=[...new Set(e)];return s.length<=3?s.join(" / "):`${s.slice(0,3).join(" / ")}...`}function Tt(t){if(!t)return null;let e=new Date(t).getTime()-Date.now();return Number.isNaN(e)?null:Math.ceil(e/(1e3*60*60*24))}function rn(t){if(t===""||t==null)return null;let e=Number(t);return Number.isFinite(e)?e:null}var Ia={success:"\u5165\u53E3\u53EF\u8FBE\u5DF2\u9A8C\u8BC1",partial:"\u5165\u53E3\u53EF\u8FBE\u90E8\u5206\u901A\u8FC7",failed:"\u5165\u53E3\u53EF\u8FBE\u672A\u901A\u8FC7",skipped:"\u5165\u53E3\u53EF\u8FBE\u672A\u590D\u68C0"};function ys(t){let e=t?.summary&&typeof t.summary=="object"?t.summary:{},s=String(e.reachability_status??t?.verification?.reachability_status??"").toLowerCase();if(!Object.prototype.hasOwnProperty.call(Ia,s))return null;let a=Array.isArray(e.reachability_failures)?e.reachability_failures:[],n=[...new Set(a.map(N=>N?.node_id).filter(Boolean))],r=[...new Set(a.map(N=>N?.reason_code).filter(Boolean))],l=r.length?`\uFF08${r.slice(0,3).join(" / ")}${r.length>3?` \u7B49 ${r.length} \u7C7B`:""}\uFF09`:"",_=n.length?`${n.length} \u53F0\u8282\u70B9`:"\u90E8\u5206\u8282\u70B9",S="";return s==="failed"?S=`\u914D\u7F6E\u5DF2\u751F\u6548\uFF0C\u4F46 ${_}\u7684\u4E1A\u52A1\u5165\u53E3\u6CA1\u8FDE\u901A${l}\u3002\u5982\u679C\u662F NAT / LXC \u5C0F\u9E21\uFF0C\u8BF7\u5148\u5230\u670D\u52A1\u5546\u9762\u677F\u786E\u8BA4\u516C\u7F51\u7AEF\u53E3\u5DF2\u6620\u5C04\u5230\u8282\u70B9\u5185\u90E8\u76D1\u542C\u7AEF\u53E3\uFF1B\u4E5F\u53EF\u80FD\u662F\u7AEF\u53E3\u672A\u653E\u884C\u3001\u8282\u70B9\u9632\u706B\u5899\u6216\u63A7\u5236\u9762\u51FA\u53E3\u88AB\u98CE\u63A7\uFF0C\u4E0D\u4E00\u5B9A\u662F\u914D\u7F6E\u95EE\u9898\u3002`:s==="partial"?S=`${_}\u7684\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE\u590D\u68C0\u672A\u786E\u8BA4${l}\uFF0C\u5176\u4F59\u8282\u70B9\u5DF2\u901A\u8FC7\u3002`:s==="skipped"&&(S="\u672C\u6B21\u590D\u68C0\u6CA1\u6709\u8986\u76D6\u4E1A\u52A1\u7AEF\u53E3\uFF0C\u300C\u53EF\u7528\u300D\u53EA\u8868\u793A\u914D\u7F6E\u5DF2\u5728\u8282\u70B9\u751F\u6548\u3002"),{detail:S,label:Ia[s],nodeIds:n,reasonCodes:r,status:s,warn:s==="failed"||s==="partial"}}function Oa(t,e=null){let s=Number(t);return Number.isInteger(s)&&s>0&&s<=65535?s:e}function Qe(t){return t?.networking?.access_mode||"direct"}function gl(t){return t?.management?.access_mode||"direct"}function vl(t){return!!t?.management?.proxy_host}function jt(t){return t==="relay"?"\u7ECF\u4E2D\u8F6C":"\u76F4\u8FDE"}function on(t,e=null){let s=e??(t&&typeof t=="object"?t:null);return(s?gl(s):t)==="relay"?vl(s)?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE"}function Le(t){return t?.facts?.hostname||t?.id||"\u672A\u547D\u540D\u8282\u70B9"}function Da(t){let e=Number(t);if(!Number.isFinite(e)||e<=0)return null;if(e>=1024){let s=e/1024;return`${Number.isInteger(s)?String(s):s.toFixed(1).replace(/\.0$/,"")}G`}return`${e}M`}function Ha(t){let e=Number(t);return!Number.isFinite(e)||e<=0?null:`${Number.isInteger(e)?String(e):e.toFixed(1).replace(/\.0$/,"")}G`}function Ft(t){let e=Number(t?.facts?.cpu_cores),s=Number.isFinite(e)&&e>0?`${e}C`:null,a=Da(t?.facts?.memory_mb),n=Ha(t?.facts?.disk_gb),r=[s,a,n].filter(Boolean);return r.length>0?r.join(" / "):"-"}function Ua(t){let e=Number(t?.facts?.cpu_cores),s=Da(t?.facts?.memory_mb),a=Ha(t?.facts?.disk_gb);return[{label:"CPU",short:Number.isFinite(e)&&e>0?`${e}C`:"-",value:Number.isFinite(e)&&e>0?`${e} \u6838`:"-"},{label:"\u5185\u5B58",short:s||"-",value:s?s.replace("G"," GB").replace("M"," MB"):"-"},{label:"\u78C1\u76D8",short:a||"-",value:a?`${a.replace("G"," GB")} \u7CFB\u7EDF\u76D8`:"-"}]}function ja(t){let e=[[t?.facts?.os_name,t?.facts?.os_version].filter(Boolean).join(" "),t?.facts?.arch||null].filter(Boolean);return e.length>0?e.join(" \xB7 "):"\u7CFB\u7EDF\u4FE1\u606F\u5F85\u8865\u5145"}function qt(t){let e=Oa(t?.management?.ssh_port??t?.facts?.ssh_port,22);return String(e)}function Fa(t){let e=String(t||"").trim().toLowerCase();return e?e==="cip.cc"?"cip.cc \u63A2\u6D4B":e==="ipify"?"ipify \u63A2\u6D4B":e==="request-peer"?"\u63A7\u5236\u9762\u8BF7\u6C42\u6E90":e==="manual_override"?"\u624B\u5DE5\u8986\u76D6":e==="manual"?"\u624B\u5DE5\u6307\u5B9A":t:"-"}function qa(t){let e=String(t||"").trim();return e?!e.includes(":")||e.length<=18?e:`${e.slice(0,9)}\u2026${e.slice(-6)}`:"-"}function ln(t){return!Array.isArray(t)||t.length===0?null:t.find(e=>e.family==="IPv4")||t[0]}function hs(t){let e=t?.facts||{};return[{family:"IPv4",short:"v4",address:e.public_ipv4||null,location:e.public_ipv4_location||null,owner:e.public_ipv4_owner||null,source:e.public_ipv4_source||null},{family:"IPv6",short:"v6",address:e.public_ipv6||null,location:e.public_ipv6_location||null,owner:e.public_ipv6_owner||null,source:e.public_ipv6_source||null}].filter(s=>s.address)}function za(t){let e=hs(t);return e.length===0?t?.facts?.private_ipv4?"\u4EC5\u68C0\u6D4B\u5230\u5185\u7F51\u5730\u5740":"\u672A\u63A2\u6D4B\u5230\u516C\u7F51\u5730\u5740":e.map(s=>{let a=[s.location,s.owner].filter(Boolean);return a.length>0?`${s.family} \xB7 ${a.join(" / ")}`:`${s.family} \xB7 \u672A\u8BC6\u522B`}).join("\uFF1B")}function Ga(t){return t==null?"\u5F85\u8865\u5145":t<0?`\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u65E5\u5230\u671F":`${t} \u5929`}function Va(t){return t==null?"blue":t<0?"red":t<=7?"yellow":"green"}function Ka(t={}){let{documentRef:e=document,windowRef:s=window}=t;function a(S,N){if(!S)return;let k=S.closest("td, th"),L=S.closest("tr"),y=S.closest(".table-shell");k&&k.classList.toggle("cell-hover-host-active",N),L&&L.classList.toggle("cell-hover-row-active",N),y&&y.classList.toggle("cell-hover-shell-active",N)}function n(S){let N=S.closest(".table-shell");if(!N)return{top:12,right:s.innerWidth-12,bottom:s.innerHeight-12,left:12};let k=N.getBoundingClientRect();return{top:Math.max(k.top+8,12),right:Math.min(k.right-8,s.innerWidth-12),bottom:Math.min(k.bottom-8,s.innerHeight-12),left:Math.max(k.left+8,12)}}function r(S){if(!S)return;let N=S.querySelector(".cell-hover-panel");if(!N)return;let k=S.getBoundingClientRect(),L=n(S),y=Math.max(Math.min(Math.floor(L.right-L.left),320),220),w=Math.min(Math.max(N.offsetWidth,N.scrollWidth,0),y),E=Math.max(N.offsetHeight,N.scrollHeight,0),A=L.bottom-(k.bottom+8),m=k.top-8-L.top,h=A>=E||A>=m?"bottom":"top",D=Math.max(h==="bottom"?A:m,140),z=k.left+w>L.right,W=k.right-w>=L.left;S.dataset.panelPlacement=h,S.dataset.panelAlign=z&&W?"right":"left",S.style.setProperty("--cell-hover-max-height",`${Math.max(Math.min(Math.floor(D),360),140)}px`),S.style.setProperty("--cell-hover-max-width",`${y}px`),N.scrollTop=0}function l(S){if(!S||S.dataset.hoverPanelBound==="1")return;let N=()=>{a(S,!0),r(S)},k=L=>{let y=L?.relatedTarget;y&&S.contains(y)||a(S,!1)};S.dataset.hoverPanelBound="1",S.addEventListener("mouseenter",N),S.addEventListener("focusin",N),S.addEventListener("mouseleave",k),S.addEventListener("focusout",k)}function _(S=e){S.querySelectorAll(".cell-hover-card").forEach(l)}return{applyHoverPanelPlacement:r,setupHoverPanels:_}}function dn(t){return t?.probe_type==="full_stack"?"\u7EFC\u5408\u5DE1\u68C0":t?.probe_type==="ssh_auth"?"SSH \u63A5\u7BA1\u63A2\u6D4B":t?.probe_type==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3\u63A2\u6D4B":t?.probe_type==="relay_upstream_tcp"?"\u5165\u53E3\u4E0A\u6E38\u63A2\u6D4B":t?.probe_type==="tcp_ssh"?"SSH TCP \u7AEF\u53E3":t?.probe_type||"\u63A2\u6D4B"}function Xe(t){return String(t||"").trim().toLowerCase()}function ke(t){let e=Xe(t);return e?e==="ssh_control_ready"?"\u5DF2\u9A8C\u8BC1 SSH \u63A5\u7BA1":e==="business_route_ready"?"\u4E1A\u52A1\u94FE\u8DEF\u5DF2\u5C31\u7EEA":e==="business_entry_ready"?"\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE":e==="relay_upstream_ready"?"\u5165\u53E3\u4E0A\u6E38\u53EF\u8FBE":e==="management_only_ready"?"\u7BA1\u7406\u94FE\u8DEF\u5DF2\u5C31\u7EEA":e==="platform_ssh_key_missing"?"\u5E73\u53F0\u672A\u914D\u7F6E SSH \u79C1\u94A5":e==="platform_ssh_key_invalid"?"\u5E73\u53F0 SSH \u79C1\u94A5\u4E0D\u53EF\u7528":e==="probe_target_missing"?"\u7F3A\u5C11\u53EF\u63A2\u6D4B\u5730\u5740":e==="business_route_unpublished"?"\u5C1A\u65E0\u5DF2\u53D1\u5E03\u4E1A\u52A1\u7EBF\u8DEF":e==="business_entry_target_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u5730\u5740":e==="business_entry_port_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3":e==="entry_endpoint_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u5730\u5740":e==="entry_port_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3":e==="entry_node_missing"?"\u7F3A\u5C11\u5165\u53E3\u8282\u70B9":e==="relay_not_applicable"?"\u5F53\u524D\u7EBF\u8DEF\u65E0\u9700\u4E2D\u8F6C\u63A2\u6D4B":e==="relay_upstream_missing"?"\u7F3A\u5C11\u5165\u53E3\u5230\u843D\u5730\u4E0A\u6E38\u5730\u5740":e==="relay_probe_tool_missing"?"\u5165\u53E3\u673A\u7F3A\u5C11 TCP \u63A2\u6D4B\u5DE5\u5177":e==="relay_upstream_timeout"?"\u5165\u53E3\u5230\u4E0A\u6E38\u94FE\u8DEF\u8D85\u65F6":e==="relay_upstream_probe_failed"?"\u5165\u53E3\u5230\u4E0A\u6E38\u63A2\u6D4B\u5931\u8D25":e==="relay_tcp_forwarding_disabled"?"\u8DF3\u677F\u7981\u7528\u4E86 TCP \u8F6C\u53D1":e==="relay_exec_bridge_missing"?"\u8DF3\u677F\u7F3A\u5C11 NC \u6865\u63A5\u80FD\u529B":e==="relay_target_unreachable_from_jump"?"\u8DF3\u677F\u5230\u76EE\u6807 SSH \u7AEF\u53E3\u4E0D\u901A":e==="relay_jump_auth_failed"?"\u5E73\u53F0\u65E0\u6CD5\u767B\u5F55\u8DF3\u677F":e==="relay_jump_probe_failed"?"\u8DF3\u677F\u80FD\u529B\u9884\u68C0\u5931\u8D25":e==="relay_tcp_forward_probe_failed"?"\u8DF3\u677F TCP \u8F6C\u53D1\u9884\u68C0\u5931\u8D25":e==="tcp_only_requested"?"\u4EC5\u6267\u884C TCP \u63A2\u6D4B":e==="tcp_only_success"?"TCP \u5DF2\u8FDE\u901A":e==="tcp_unreachable"?"TCP \u672A\u8FDE\u901A":e==="tcp_connection_refused"||e==="econnrefused"?"\u7AEF\u53E3\u62D2\u7EDD":e==="tcp_timeout"?"TCP \u8D85\u65F6":e==="tcp_host_unreachable"||e==="ehostunreach"?"\u4E3B\u673A\u4E0D\u53EF\u8FBE":e==="tcp_network_unreachable"||e==="enetunreach"?"\u7F51\u7EDC\u4E0D\u53EF\u8FBE":e==="tcp_connection_reset"||e==="econnreset"?"\u8FDE\u63A5\u88AB\u91CD\u7F6E":e==="ssh_permission_denied"?"SSH \u516C\u94A5\u8BA4\u8BC1\u5931\u8D25":e==="ssh_timeout"?"SSH \u63E1\u624B\u8D85\u65F6":e==="ssh_connection_refused"?"SSH \u8FDE\u63A5\u88AB\u62D2\u7EDD":e==="ssh_no_route"?"SSH \u8DEF\u7531\u4E0D\u53EF\u8FBE":e==="ssh_dns_failed"?"SSH \u76EE\u6807\u89E3\u6790\u5931\u8D25":e==="ssh_host_key_failed"?"SSH \u4E3B\u673A\u6821\u9A8C\u5931\u8D25":e==="ssh_connection_closed"?"SSH \u8FDE\u63A5\u88AB\u8FDC\u7AEF\u5173\u95ED":e==="ssh_handshake_failed"?"SSH \u63E1\u624B\u5931\u8D25":e==="ssh_probe_failed"?"SSH \u63A2\u6D4B\u5931\u8D25":t||"\u672A\u77E5\u72B6\u6001":"\u672A\u77E5\u72B6\u6001"}function Ct(t){return t===!1}function yl(t){let e=zt(t);return e?` \xB7 ${e}`:""}function Et(t){return t?.stages?.management_tcp||t?.stages?.tcp||null}function bs(t){return t?.stages?.business_entry_tcp||null}function _s(t){return t?.stages?.relay_upstream_tcp||null}function Wa(t){let e=Xe(t);return e?e==="management_tcp"?"\u7BA1\u7406\u94FE\u8DEF TCP \u9884\u68C0":e==="management_ssh_e2e"?"\u7BA1\u7406\u94FE\u8DEF SSH \u7AEF\u5230\u7AEF":e==="ssh_auth"?"SSH \u8BA4\u8BC1":e==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3 TCP":e==="relay_upstream_tcp"?"\u5165\u53E3\u5230\u4E0A\u6E38 TCP":e==="relay_direct_tcp_skipped"?"\u4E2D\u8F6C\u76F4\u8FDE\u9884\u68C0":t:""}function nt(t){return t?.stages?.ssh||null}function hl(t){let e=Xe(t);return e==="management_tcp"?"\u7BA1\u7406 TCP":e==="management_ssh_e2e"?"SSH \u7AEF\u5230\u7AEF":e==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3":e==="relay_upstream_tcp"?"\u5165\u53E3\u4E0A\u6E38":"\u63A2\u6D4B"}function bl(t){return t?.latency_source?t.latency_source:t?.probe_type==="business_entry_tcp"?"business_entry_tcp":t?.probe_type==="relay_upstream_tcp"?"relay_upstream_tcp":t?.probe_type==="ssh_auth"&&nt(t)?.latency_ms!=null?"management_ssh_e2e":bs(t)?.latency_ms!=null?"business_entry_tcp":_s(t)?.latency_ms!=null?"relay_upstream_tcp":nt(t)?.latency_ms!=null?"management_ssh_e2e":Et(t)?.latency_ms!=null?"management_tcp":null}function zt(t){return t?.latency_ms==null?"":`${hl(bl(t))} ${t.latency_ms}ms`}function Ja(t){if(!t)return"\u5C1A\u672A\u63A2\u6D4B";let e=Et(t),s=nt(t),a=e?.latency_ms!=null?{latency_ms:e.latency_ms,latency_source:"management_tcp"}:s?.latency_ms!=null?{latency_ms:s.latency_ms,latency_source:"management_ssh_e2e"}:null;return Gt(a?{...t,...a}:t)}function $s(t){if(!t)return"";let e=[],s=Et(t),a=nt(t),n=bs(t),r=_s(t);return s?.latency_ms!=null&&e.push(`\u7BA1\u7406 TCP ${s.latency_ms}ms`),a?.latency_ms!=null&&e.push(`SSH \u7AEF\u5230\u7AEF ${a.latency_ms}ms`),n?.latency_ms!=null&&e.push(`\u4E1A\u52A1\u5165\u53E3 ${n.latency_ms}ms`),r?.latency_ms!=null&&e.push(`\u5165\u53E3\u4E0A\u6E38 ${r.latency_ms}ms`),e.join(" / ")}function _l(t){let e=Et(t),s=nt(t),a=Xe(s?.skipped_reason||s?.error_message||t?.reason_code||t?.error_message);return e?.success?t?.control_ready?"\u7BA1\u7406 SSH \u5DF2\u901A":s?.attempted&&!s.success?`\u7BA1\u7406 ${ke(s.error_message)}`:a==="platform_ssh_key_missing"?"\u7BA1\u7406\u5F85\u914D\u79C1\u94A5":a==="platform_ssh_key_invalid"?"\u7BA1\u7406\u79C1\u94A5\u5F02\u5E38":"\u7BA1\u7406 TCP \u5DF2\u901A":`\u7BA1\u7406 ${ke(e?.error_message||t?.error_message)}`}function Gt(t){if(!t)return"\u5C1A\u672A\u63A2\u6D4B";let e=yl(t);if(t.probe_type==="full_stack"){let n=[t.control_ready?"\u7BA1\u7406\u5DF2\u901A":"\u7BA1\u7406\u5F02\u5E38"];return t.business_ready===!0?n.push("\u5165\u53E3\u5DF2\u901A"):Ct(t.business_ready)&&n.push("\u5165\u53E3\u5F02\u5E38"),t.relay_upstream_ready===!0?n.push("\u4E0A\u6E38\u5DF2\u901A"):Ct(t.relay_upstream_ready)&&n.push("\u4E0A\u6E38\u5F02\u5E38"),`${n.join(" / ")}${e}`}if(t.probe_type==="business_entry_tcp")return t.success?`\u5165\u53E3\u5DF2\u901A${e}`:e?`${ke(t.reason_code||t.error_message)}${e}`:ke(t.reason_code||t.error_message);if(t.probe_type==="relay_upstream_tcp")return t.success?`\u4E0A\u6E38\u5DF2\u901A${e}`:e?`${ke(t.reason_code||t.error_message)}${e}`:ke(t.reason_code||t.error_message);if(t.control_ready){let n=zt(t);return n?`\u53EF\u63A5\u7BA1 \xB7 ${n}`:"\u53EF\u63A5\u7BA1"}let s=Xe(t.reason_code||t.error_message);if(!t.success){let n=zt(t);return n?`${ke(s)} \xB7 ${n}`:ke(s)}if(["platform_ssh_key_missing","platform_ssh_key_invalid","tcp_only_success","tcp_only_requested"].includes(s)){let n=zt(t);return n?`TCP \u5DF2\u901A \xB7 ${n}`:"TCP \u5DF2\u901A"}let a=zt(t);return a?`\u5DF2\u8FDE\u901A \xB7 ${a}`:"\u5DF2\u8FDE\u901A"}function cn(t){if(!t)return"\u7B49\u5F85\u9996\u6B21\u63A2\u6D4B";if(t.summary){let e=$s(t);return e?`${t.summary} \u5206\u6BB5\u5EF6\u8FDF\uFF1A${e}\u3002`:t.summary}return t.success?t.probe_type==="full_stack"?"\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u4E0E relay \u4E0A\u6E38\u5747\u5DF2\u5B8C\u6210\u672C\u8F6E\u63A2\u6D4B\u3002":t.probe_type==="business_entry_tcp"?"\u5E73\u53F0\u5DF2\u786E\u8BA4\u5F53\u524D\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE\u3002":t.probe_type==="relay_upstream_tcp"?"\u5E73\u53F0\u5DF2\u786E\u8BA4\u5165\u53E3\u8282\u70B9\u5230\u843D\u5730\u4E0A\u6E38\u94FE\u8DEF\u53EF\u8FBE\u3002":t.control_ready?"\u5E73\u53F0\u5DF2\u9A8C\u8BC1 SSH \u63A5\u7BA1\u80FD\u529B\u3002":"\u5E73\u53F0\u5DF2\u786E\u8BA4 TCP \u8FDE\u901A\u6027\u3002":`\u63A2\u6D4B\u5931\u8D25\uFF1A${ke(t.reason_code||t.error_message)}\u3002`}function un(t){if(!t)return"\u5F85\u9A8C\u8BC1";if(t.probe_type==="full_stack"){let n=Xe(t.access_mode)==="relay";if(t.control_ready&&t.business_ready===!0&&(!n||t.relay_upstream_ready===!0))return"\u5168\u94FE\u8DEF\u5C31\u7EEA";if(Ct(t.business_ready))return"\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38";if(Ct(t.relay_upstream_ready))return"\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38";if(t.control_ready)return"\u5DF2\u9A8C\u8BC1\u63A5\u7BA1"}if(t.probe_type==="business_entry_tcp")return t.success?"\u5165\u53E3\u53EF\u8FBE":"\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38";if(t.probe_type==="relay_upstream_tcp")return t.success?"\u4E0A\u6E38\u53EF\u8FBE":"\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38";let e=Et(t),s=nt(t),a=Xe(s?.skipped_reason||t.reason_code||t.error_message);return t.control_ready?"\u5DF2\u9A8C\u8BC1\u63A5\u7BA1":s?.attempted&&!s.success?"\u63A5\u7BA1\u5931\u8D25":e?.success?a==="platform_ssh_key_missing"?"\u5F85\u914D\u79C1\u94A5":a==="platform_ssh_key_invalid"?"\u79C1\u94A5\u5F02\u5E38":"\u4EC5\u7BA1\u7406 TCP":"\u672A\u901A\u8FC7"}function pn(t){if(!t)return"\u5F85\u9996\u6B21\u63A2\u6D4B";if(t.probe_type==="full_stack"){let a=bs(t),n=_s(t),r=[_l(t)];return t.business_ready===!0?r.push("\u5165\u53E3\u5DF2\u901A"):Ct(t.business_ready)&&r.push(`\u5165\u53E3 ${ke(a?.error_message||t.reason_code)}`),t.relay_upstream_ready===!0?r.push("\u4E0A\u6E38\u5DF2\u901A"):Ct(t.relay_upstream_ready)&&r.push(`\u4E0A\u6E38 ${ke(n?.error_message||t.reason_code)}`),r.join(" / ")}let e=Et(t),s=nt(t);if(t.probe_type==="business_entry_tcp"){let a=bs(t);return a?.success?"\u5165\u53E3 TCP \u5DF2\u901A":ke(a?.error_message||t.error_message)}if(t.probe_type==="relay_upstream_tcp"){let a=_s(t);return a?.success?"\u5165\u53E3\u5230\u4E0A\u6E38\u5DF2\u901A":ke(a?.error_message||t.error_message)}return e?.success?t.control_ready?"TCP \u5DF2\u901A / SSH \u53EF\u63A5\u7BA1":s?.attempted&&!s.success?`TCP \u5DF2\u901A / ${ke(s.error_message)}`:s?.skipped_reason&&!["tcp_only_requested","tcp_only_success"].includes(Xe(s.skipped_reason))?`TCP \u5DF2\u901A / ${ke(s.skipped_reason)}`:"TCP \u5DF2\u901A":ke(e?.error_message||t.error_message)}var Ya=[{key:"management",label:"\u7BA1\u7406\u94FE\u8DEF"},{key:"business",label:"\u4E1A\u52A1\u5165\u53E3"},{key:"relay_upstream",label:"\u5165\u53E3\u4E0A\u6E38"}],$l={ready:"\u901A",unreachable:"\u4E0D\u901A",not_applicable:"\u4E0D\u9002\u7528",unknown:"\u672A\u53D6\u8BC1"};function Sl(t){return $l[String(t||"").toLowerCase()]||"\u672A\u53D6\u8BC1"}function Qa(t){let e=t?.layer_status,s=Ya.find(r=>r.key===e?.failed_layer);if(!s||s.key==="management")return"";let a=e[s.key]?.reason_code,n=a?ke(a):"";return n?`${s.label}\u4E0D\u901A \xB7 ${n}`:`${s.label}\u4E0D\u901A`}function Ss(t){let e=t?.layer_status;return e?Ya.map(s=>`${s.label} ${Sl(e[s.key]?.state)}`).join(" / "):""}function mn(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ws(t){return String(t||"").trim().toLowerCase()}function pe({value:t,code:e,english:s,country:a,coord:n=null,aliases:r=[]}){let l=[...new Set([t,e,s,a,...r].map(_=>String(_||"").trim()).filter(Boolean))];return{value:t,code:e,english:s,country:a,coord:Array.isArray(n)&&n.length===2&&n.every(_=>Number.isFinite(Number(_)))?[Number(n[0]),Number(n[1])]:null,aliases:l,searchTokens:l.map(_=>ws(_))}}var xl=[pe({value:"\u4E2D\u56FD\u5927\u9646",code:"CN",english:"Mainland China",country:"\u4E2D\u56FD\u5927\u9646",coord:[103.82,35.72],aliases:["\u4E2D\u56FD","Mainland China","CN"]}),pe({value:"\u9999\u6E2F",code:"HK",english:"Hong Kong",country:"\u4E2D\u56FD\u9999\u6E2F",coord:[114.1694,22.3193],aliases:["HKG","HK","\u4E2D\u56FD\u9999\u6E2F","Hong Kong"]}),pe({value:"\u65E5\u672C",code:"JP",english:"Japan",country:"\u65E5\u672C",coord:[138.2529,36.2048],aliases:["Japan","JP","Tokyo","TYO","NRT","TOK","Narita","Osaka","OSA","\u4E1C\u4EAC","\u5927\u962A"]}),pe({value:"\u65B0\u52A0\u5761",code:"SG",english:"Singapore",country:"\u65B0\u52A0\u5761",coord:[103.8198,1.3521],aliases:["SIN","SG","Singapore"]}),pe({value:"\u9A6C\u6765\u897F\u4E9A",code:"MY",english:"Malaysia",country:"\u9A6C\u6765\u897F\u4E9A",coord:[101.9758,4.2105],aliases:["Malaysia","MY","Kuala Lumpur","KUL","\u5409\u9686\u5761"]}),pe({value:"\u8D8A\u5357",code:"VN",english:"Vietnam",country:"\u8D8A\u5357",coord:[108.2772,14.0583],aliases:["Vietnam","VN","Ho Chi Minh","SGN","HCMC","Hanoi","HAN","\u80E1\u5FD7\u660E","\u6CB3\u5185"]}),pe({value:"\u6CF0\u56FD",code:"TH",english:"Thailand",country:"\u6CF0\u56FD",coord:[100.9925,15.87],aliases:["Thailand","TH","Bangkok","BKK","\u66FC\u8C37"]}),pe({value:"\u5370\u5EA6\u5C3C\u897F\u4E9A",code:"ID",english:"Indonesia",country:"\u5370\u5EA6\u5C3C\u897F\u4E9A",coord:[113.9213,-.7893],aliases:["Indonesia","ID","Jakarta","CGK","\u96C5\u52A0\u8FBE"]}),pe({value:"\u83F2\u5F8B\u5BBE",code:"PH",english:"Philippines",country:"\u83F2\u5F8B\u5BBE",coord:[121.774,12.8797],aliases:["Philippines","PH","Manila","MNL","\u9A6C\u5C3C\u62C9"]}),pe({value:"\u97E9\u56FD",code:"KR",english:"South Korea",country:"\u97E9\u56FD",coord:[127.7669,35.9078],aliases:["South Korea","KR","Seoul","SEL","ICN","Incheon","\u9996\u5C14","\u9996\u5C14\u4EC1\u5DDD"]}),pe({value:"\u4E2D\u56FD\u53F0\u6E7E",code:"TW",english:"Taiwan",country:"\u4E2D\u56FD\u53F0\u6E7E",coord:[121,23.7],aliases:["Taiwan","TW","TPE","Taipei","\u53F0\u6E7E","\u53F0\u5317"]}),pe({value:"\u7F8E\u56FD",code:"US",english:"United States",country:"\u7F8E\u56FD",coord:[-98.5795,39.8283],aliases:["United States","US","Los Angeles","LAX","San Jose","SJC","Santa Clara","Seattle","SEA","New York","NYC","JFK","New Jersey","EWR","Washington","IAD","Chicago","ORD","Dallas","DFW","Atlanta","ATL","Miami","MIA","Boston","BOS","Denver","DEN","Phoenix","PHX","\u6D1B\u6749\u77F6","\u5723\u4F55\u585E","\u7845\u8C37","\u897F\u96C5\u56FE","\u7EBD\u7EA6","\u65B0\u6CFD\u897F","\u534E\u76DB\u987F","\u829D\u52A0\u54E5","\u8FBE\u62C9\u65AF","\u4E9A\u7279\u5170\u5927","\u8FC8\u963F\u5BC6","\u6CE2\u58EB\u987F","\u4E39\u4F5B","\u83F2\u5C3C\u514B\u65AF"]}),pe({value:"\u5FB7\u56FD",code:"DE",english:"Germany",country:"\u5FB7\u56FD",coord:[10.4515,51.1657],aliases:["Germany","DE","Frankfurt","FRA","Nuremberg","NBG","\u6CD5\u5170\u514B\u798F","\u7EBD\u4F26\u5821"]}),pe({value:"\u82AC\u5170",code:"FI",english:"Finland",country:"\u82AC\u5170",coord:[25.7482,61.9241],aliases:["Finland","FI","Helsinki","HEL","\u8D6B\u5C14\u8F9B\u57FA"]}),pe({value:"\u82F1\u56FD",code:"GB",english:"United Kingdom",country:"\u82F1\u56FD",coord:[-3.436,55.3781],aliases:["United Kingdom","UK","GB","London","LON","\u4F26\u6566"]}),pe({value:"\u8377\u5170",code:"NL",english:"Netherlands",country:"\u8377\u5170",coord:[5.2913,52.1326],aliases:["Netherlands","NL","Amsterdam","AMS","\u963F\u59C6\u65AF\u7279\u4E39"]}),pe({value:"\u6CD5\u56FD",code:"FR",english:"France",country:"\u6CD5\u56FD",coord:[2.2137,46.2276],aliases:["France","FR","Paris","PAR","\u5DF4\u9ECE"]}),pe({value:"\u6FB3\u5927\u5229\u4E9A",code:"AU",english:"Australia",country:"\u6FB3\u5927\u5229\u4E9A",coord:[133.7751,-25.2744],aliases:["Australia","AU","Sydney","SYD","\u6089\u5C3C"]}),pe({value:"\u52A0\u62FF\u5927",code:"CA",english:"Canada",country:"\u52A0\u62FF\u5927",coord:[-106.3468,56.1304],aliases:["Canada","CA","Toronto","YYZ","Vancouver","YVR","\u591A\u4F26\u591A","\u6E29\u54E5\u534E"]}),pe({value:"\u897F\u73ED\u7259",code:"ES",english:"Spain",country:"\u897F\u73ED\u7259",coord:[-3.7492,40.4637],aliases:["Spain","ES","Madrid","MAD","\u9A6C\u5FB7\u91CC"]}),pe({value:"\u610F\u5927\u5229",code:"IT",english:"Italy",country:"\u610F\u5927\u5229",coord:[12.5674,41.8719],aliases:["Italy","IT","Milan","MXP","Rome","ROM","\u7C73\u5170","\u7F57\u9A6C"]}),pe({value:"\u6CE2\u5170",code:"PL",english:"Poland",country:"\u6CE2\u5170",coord:[19.1451,51.9194],aliases:["Poland","PL","Warsaw","WAW","\u534E\u6C99"]}),pe({value:"\u745E\u5178",code:"SE",english:"Sweden",country:"\u745E\u5178",coord:[18.6435,60.1282],aliases:["Sweden","SE","Stockholm","ARN","\u65AF\u5FB7\u54E5\u5C14\u6469"]}),pe({value:"\u5370\u5EA6",code:"IN",english:"India",country:"\u5370\u5EA6",coord:[78.9629,20.5937],aliases:["India","IN","Mumbai","BOM","Delhi","DEL","\u5B5F\u4E70","\u5FB7\u91CC"]}),pe({value:"\u963F\u8054\u914B",code:"AE",english:"United Arab Emirates",country:"\u963F\u8054\u914B",coord:[53.8478,23.4241],aliases:["UAE","United Arab Emirates","AE","Dubai","DXB","\u8FEA\u62DC"]})],wl=[pe({value:"\u4E2D\u56FD\u5927\u9646",code:"CN",english:"Mainland China",country:"\u4E2D\u56FD\u5927\u9646",coord:[103.82,35.72],aliases:["\u4E2D\u56FD","Mainland China"]}),pe({value:"\u9999\u6E2F",code:"HK",english:"Hong Kong",country:"\u4E2D\u56FD\u9999\u6E2F",coord:[114.1694,22.3193],aliases:["HKG","HK","\u4E2D\u56FD\u9999\u6E2F","Hong Kong"]}),pe({value:"\u53F0\u6E7E",code:"TW",english:"Taiwan",country:"\u4E2D\u56FD\u53F0\u6E7E",coord:[121,23.7],aliases:["\u4E2D\u56FD\u53F0\u6E7E","Taiwan","TPE"]}),pe({value:"\u65E5\u672C",code:"JP",english:"Japan",country:"\u65E5\u672C",coord:[138.2529,36.2048],aliases:["Japan"]}),pe({value:"\u97E9\u56FD",code:"KR",english:"South Korea",country:"\u97E9\u56FD",coord:[127.7669,35.9078],aliases:["South Korea"]}),pe({value:"\u65B0\u52A0\u5761",code:"SG",english:"Singapore",country:"\u65B0\u52A0\u5761",coord:[103.8198,1.3521],aliases:["Singapore"]}),pe({value:"\u9A6C\u6765\u897F\u4E9A",code:"MY",english:"Malaysia",country:"\u9A6C\u6765\u897F\u4E9A",coord:[101.9758,4.2105],aliases:["Malaysia","MY","KUL","\u5409\u9686\u5761"]}),pe({value:"\u8D8A\u5357",code:"VN",english:"Vietnam",country:"\u8D8A\u5357",coord:[108.2772,14.0583],aliases:["Vietnam","VN","SGN","HAN","\u80E1\u5FD7\u660E","\u6CB3\u5185"]}),pe({value:"\u6CF0\u56FD",code:"TH",english:"Thailand",country:"\u6CF0\u56FD",coord:[100.9925,15.87],aliases:["Thailand","TH","BKK","\u66FC\u8C37"]}),pe({value:"\u7F8E\u56FD\u897F\u6D77\u5CB8",code:"USW",english:"US West Coast",country:"\u7F8E\u56FD",coord:[-122.3321,47.6062],aliases:["US West Coast","\u897F\u6D77\u5CB8"]}),pe({value:"\u6B27\u6D32",code:"EU",english:"Europe",country:"\u6B27\u6D32",coord:[10,50],aliases:["Europe"]})];function We(t="region"){return t==="entry"?wl:xl}function kl(t,e){let s=ws(e);if(!s)return 1;let a=0;for(let n of t.searchTokens)n===s?a=Math.max(a,120):n.startsWith(s)?a=Math.max(a,96):n.includes(s)&&(a=Math.max(a,72));return ws(t.value).includes(s)&&(a=Math.max(a,102)),a}function Tl(t){let e=String(t||"").trim();if(!e)return{value:"",code:"--",english:"",country:"\u672A\u8BC6\u522B",coord:null,aliases:[]};let s=e.replace(/[^A-Za-z0-9]/g,"").slice(0,3).toUpperCase();return{value:e,code:s||"--",english:"",country:e,coord:null,aliases:[e]}}function gn(t,e={}){let s=e.scope||"region",a=ws(t);if(!a)return null;for(let n of We(s))if(n.searchTokens.includes(a))return n;return a.includes("\u9999\u6E2F")||a.includes("hong kong")?We(s).find(n=>n.value==="\u9999\u6E2F")||null:a.includes("\u4E2D\u56FD\u5927\u9646")||a==="\u4E2D\u56FD"||a.includes("mainland")?We(s).find(n=>n.value==="\u4E2D\u56FD\u5927\u9646")||null:a.includes("\u53F0\u6E7E")?We(s).find(n=>n.value===(s==="entry"?"\u53F0\u6E7E":"\u4E2D\u56FD\u53F0\u6E7E"))||null:a.includes("\u65E5\u672C")?We(s).find(n=>n.value==="\u65E5\u672C")||null:a.includes("\u65B0\u52A0\u5761")?We(s).find(n=>n.value==="\u65B0\u52A0\u5761")||null:a.includes("\u97E9\u56FD")?We(s).find(n=>n.value==="\u97E9\u56FD")||null:a.includes("\u9A6C\u6765")||a.includes("malaysia")?We(s).find(n=>n.value==="\u9A6C\u6765\u897F\u4E9A")||null:a.includes("\u8D8A\u5357")||a.includes("vietnam")?We(s).find(n=>n.value==="\u8D8A\u5357")||null:(a.includes("\u6CF0\u56FD")||a.includes("thailand"))&&We(s).find(n=>n.value==="\u6CF0\u56FD")||null}function ge(t,e={}){let s=String(t||"").trim();return s?gn(s,e)?.value||s:null}function Vt(t,e={}){let s=gn(t,e);return s||Tl(t)}function Se(t,e={}){let s=e.fallback??"-",a=String(t||"").trim();if(!a)return s;let n=Vt(a,e),r=e.style||"compact";return r==="name"?n.value||a:r==="full"?n.english&&n.code&&n.value!==a?`${n.value} / ${n.english} \xB7 ${n.code}`:n.english&&n.code?`${n.value} / ${n.english} \xB7 ${n.code}`:n.code&&n.code!==a&&n.code!=="--"?`${n.value} \xB7 ${n.code}`:n.value||a:n.code&&n.code!==a&&n.code!=="--"?`${n.value} \xB7 ${n.code}`:n.value||a}function vn(t,e={}){return Vt(t,e).country}function yt(t,e={}){return Vt(t,e).code}function It(t,e={}){let s=Vt(t,e).coord;return Array.isArray(s)?[...s]:null}function Xa(t,e={}){let s=e.scope||"region",a=Number.isInteger(e.limit)?e.limit:8;return We(s).map(r=>({preset:r,score:kl(r,t)})).filter(r=>r.score>0).sort((r,l)=>l.score-r.score||r.preset.value.localeCompare(l.preset.value,"zh-Hans-CN")).slice(0,a).map(({preset:r})=>r)}function Za(t="region"){return[...We(t)]}function xs(t){let e=t?.querySelector(".location-suggestion-panel");e&&(e.hidden=!0,e.innerHTML="",t.classList.remove("location-suggestion-open"))}function Cl(t,e){let s=t.querySelector(".location-suggestion-panel");return s||(s=e.createElement("div"),s.className="location-suggestion-panel",s.hidden=!0,t.append(s),s)}function fn({field:t,input:e,panel:s,suggestions:a,activeIndex:n,scope:r,onSelect:l}){if(!a.length){xs(t);return}s.hidden=!1,t.classList.add("location-suggestion-open"),s.innerHTML=a.map((_,S)=>{let N=S===n?" is-active":"",k=r==="entry"?_.english:`${_.english}${_.country?` \xB7 ${_.country}`:""}`;return`
        <button
          class="location-suggestion-item${N}"
          type="button"
          data-location-value="${mn(_.value)}"
          data-location-index="${S}"
        >
          <span class="location-suggestion-main">${mn(Se(_.value,{scope:r,style:"compact"}))}</span>
          <span class="location-suggestion-sub">${mn(k)}</span>
        </button>
      `}).join(""),s.querySelectorAll("[data-location-value]").forEach(_=>{_.addEventListener("mousedown",S=>{S.preventDefault();let N=_.getAttribute("data-location-value"),k=a.find(L=>L.value===N);k&&(l(k),e.focus())})})}function El(t,e={}){let s=e.documentRef||document,a=t.dataset.locationScope||"region";if(t.dataset.locationAutocompleteBound==="1")return;t.dataset.locationAutocompleteBound="1",t.setAttribute("autocomplete","off"),t.removeAttribute("list");let n=t.closest(".field");if(!n)return;n.classList.add("location-autocomplete-field");let r=Cl(n,s),l={activeIndex:0,suggestions:[]};function _(){let k=ge(t.value,{scope:a});k?t.value=k:String(t.value||"").trim()||(t.value="")}function S(k){t.value=k.value,l.activeIndex=0,xs(n)}function N(){l.suggestions=Xa(t.value,{scope:a}),l.activeIndex=Math.min(l.activeIndex,Math.max(l.suggestions.length-1,0)),fn({field:n,input:t,panel:r,suggestions:l.suggestions,activeIndex:l.activeIndex,scope:a,onSelect:S})}t.addEventListener("focus",()=>{N()}),t.addEventListener("input",()=>{l.activeIndex=0,N()}),t.addEventListener("keydown",k=>{if(l.suggestions.length){if(k.key==="ArrowDown"){k.preventDefault(),l.activeIndex=(l.activeIndex+1)%l.suggestions.length,fn({field:n,input:t,panel:r,suggestions:l.suggestions,activeIndex:l.activeIndex,scope:a,onSelect:S});return}if(k.key==="ArrowUp"){k.preventDefault(),l.activeIndex=(l.activeIndex-1+l.suggestions.length)%l.suggestions.length,fn({field:n,input:t,panel:r,suggestions:l.suggestions,activeIndex:l.activeIndex,scope:a,onSelect:S});return}if(k.key==="Enter"&&l.suggestions.length>0){k.preventDefault(),S(l.suggestions[l.activeIndex]||l.suggestions[0]);return}k.key==="Escape"&&xs(n)}}),t.addEventListener("blur",()=>{window.setTimeout(()=>{_(),xs(n)},120)})}function er(t={}){let{documentRef:e=document}=t;function s(a=e){a.querySelectorAll("[data-location-scope]").forEach(n=>{El(n,{documentRef:e})})}return{bindLocationAutocomplete:s,findLocationPreset:gn,formatLocationDisplay:Se,getLocationCode:yt,getLocationCountry:vn,getLocationMeta:Vt,getLocationSuggestions:Xa,normalizeLocationValue:ge}}function Kt(t,e=[]){let s=t?.networking?.relay_node_id;return s&&e.find(a=>a.id===s)||null}function Wt(t,e=[]){let s=Kt(t,e);return s?Le(s):t?.networking?.relay_label||t?.networking?.relay_node_id||"\u672A\u6307\u5B9A\u4E2D\u8F6C\u673A"}function Lt(t){let e=ge(t,{scope:"region"});return e?{country:vn(e,{scope:"region"}),code:yt(e,{scope:"region"})}:{country:"\u672A\u8BC6\u522B",code:"--"}}function sr(t){return ge(t?.networking?.entry_region,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646"}function Pt(t){return Lt(t?.labels?.country||t?.labels?.region).country}function Il(t){return Lt(t?.labels?.country||t?.labels?.region).code}function tr(t){return Lt(t).code}function Jt(t,e=[]){let s=t?.networking||{},a=Se(s.entry_region||"\u4E2D\u56FD\u5927\u9646",{scope:"entry",style:"name"});if(s.access_mode==="relay"){let n=Wt(t,e),r=s.relay_region?` (${Se(s.relay_region,{scope:"region",style:"compact"})})`:"";return`${a} -> ${n}${r} -> ${Le(t)}`}return`${a} -> ${Le(t)}`}function hn(t=[]){let e=[],s=new Map;for(let a of t.filter(n=>Qe(n)==="relay")){let n=a.networking?.relay_node_id||a.networking?.relay_label||`unassigned:${a.id}`;if(!s.has(n)){let r=Kt(a,t),l=ge(a.networking?.relay_region||r?.labels?.region,{scope:"region"}),_={key:n,relayNode:r,relayLabel:r?Le(r):Wt(a,t),relayRegionValue:l,relayRegion:Se(l,{scope:"region",style:"compact"})||"-",entryRegion:sr(a),members:[]};s.set(n,_),e.push(_)}s.get(n).members.push(a)}return e.sort((a,n)=>n.members.length-a.members.length),e}function bn(t=[]){let e=new Map;for(let s of t){let a=Pt(s),n=e.get(a)||{country:a,code:Il(s),total:0,direct:0,relay:0,providers:new Set,regions:new Set};n.total+=1,Qe(s)==="relay"?n.relay+=1:n.direct+=1;let r=String(s.labels?.provider||"").trim().toLowerCase();r&&n.providers.add(r);let l=ge(s.labels?.region,{scope:"region"});l&&n.regions.add(l),e.set(a,n)}return[...e.values()].map(s=>({...s,providers:s.providers.size,regions:s.regions.size})).sort((s,a)=>a.total-s.total||s.country.localeCompare(a.country))}function Ll(t){return!!It(t,{scope:"region"})}function Nt(t=[]){let e=t.filter(s=>Ll(s.country));return{mapped:e,unmappedCount:t.length-e.length}}function yn(t=[],e){if(t.length===0)return[];if(t.length===1)return[{...t[0],x:e,y:50}];let s=18,n=(82-s)/(t.length-1);return t.map((r,l)=>({...r,x:e,y:Number((s+n*l).toFixed(2))}))}function nr(t,e){let s=t.x+(e.x-t.x)*.34,a=t.x+(e.x-t.x)*.66;return`M ${t.x} ${t.y} C ${s} ${t.y}, ${a} ${e.y}, ${e.x} ${e.y}`}function ar(t=[]){let e=hn(t),s=t.filter(y=>Qe(y)!=="relay"),a=new Map,n=new Map,r=new Map,l=[];for(let y of e){let w=`entry:${y.entryRegion}`,E=`relay:${y.key}`,A=a.get(w)||{key:w,label:y.entryRegion,code:Lt(y.entryRegion).code,count:0,type:"entry"};A.count+=y.members.length,a.set(w,A);let m=n.get(E)||{key:E,label:y.relayLabel,code:Lt(y.relayRegion).code,count:0,type:"relay",meta:y.relayRegion||"\u672A\u6807\u8BB0\u533A\u57DF"};m.count+=y.members.length,n.set(E,m),l.push({from:w,to:E,weight:y.members.length,type:"relay"});let h=new Map;for(let D of y.members){let z=Pt(D);h.set(z,(h.get(z)||0)+1)}for(let[D,z]of h){let W=`country:${D}`,J=r.get(W)||{key:W,label:D,code:tr(D),count:0,direct:0,relay:0,type:"country"};J.count+=z,J.relay+=z,r.set(W,J),l.push({from:E,to:W,weight:z,type:"relay"})}}let _=new Map;for(let y of s){let w=sr(y),E=Pt(y),A=`${w}::${E}`;_.set(A,(_.get(A)||0)+1);let m=`entry:${w}`,h=a.get(m)||{key:m,label:w,code:Lt(w).code,count:0,type:"entry"};h.count+=1,a.set(m,h);let D=`country:${E}`,z=r.get(D)||{key:D,label:E,code:tr(E),count:0,direct:0,relay:0,type:"country"};z.count+=1,z.direct+=1,r.set(D,z)}for(let[y,w]of _){let[E,A]=y.split("::");l.push({from:`entry:${E}`,to:`country:${A}`,weight:w,type:"direct"})}let S=yn([...a.values()].sort((y,w)=>w.count-y.count),14),N=yn([...n.values()].sort((y,w)=>w.count-y.count),49),k=yn([...r.values()].sort((y,w)=>w.count-y.count),84),L=new Map([...S,...N,...k].map(y=>[y.key,y]));return{entryNodes:S,relayNodes:N,countryNodes:k,lines:l,nodeIndex:L}}function rr(t,e=[],s=a=>a){return t?s(e.filter(a=>a.node_id===t.id)):[]}function _n(t,e=[],s=a=>a){return t?s(e.filter(a=>a.node_id===t.id)):[]}function $n(t,e=[],s=a=>a){return t?s(e.filter(a=>a.node_id===t.id)):[]}function ir(t,e=[]){return e.find(s=>s.id===t.node_id)||null}function Sn(t){return t?.title?t.title:t?.type==="init_alpine"?"\u521D\u59CB\u5316 Alpine":t?.type==="restart_service"?"\u91CD\u542F\u670D\u52A1":t?.type==="panel_enroll"?"\u540C\u6B65\u5230\u9762\u677F":t?.type==="probe_node"?t?.trigger==="bootstrap_auto_probe"?"\u81EA\u52A8\u9996\u63A2":t?.trigger==="scheduled_probe"?"\u5468\u671F\u5DE1\u68C0":t?.trigger==="manual_probe"?"\u624B\u52A8\u590D\u63A2":"\u8282\u70B9\u5065\u5EB7\u63A2\u6D4B":t?.type==="node_diagnostic"?String(t?.payload?.profile||"").toLowerCase()==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD":"\u8F7B\u91CF\u8BCA\u65AD":t?.type||"\u5E73\u53F0\u4EFB\u52A1"}function xn(t){return t?.note?t.note:Array.isArray(t?.log_excerpt)&&t.log_excerpt.length>0?t.log_excerpt[t.log_excerpt.length-1]:"\u7B49\u5F85\u5E73\u53F0\u8C03\u5EA6\u6267\u884C\u3002"}var Pl={new:"\u5F85\u6267\u884C",queued:"\u6392\u961F\u4E2D",running:"\u6267\u884C\u4E2D",success:"\u5DF2\u6210\u529F",failed:"\u5931\u8D25",partial:"\u90E8\u5206\u6210\u529F"};function ks(t){let e=String(t||"new").toLowerCase();return Pl[e]||e}function or(t){let e=String(t||"new").toLowerCase();return e==="success"?"badge badge-active":e==="failed"?"badge badge-degraded":e==="running"?"badge badge-running":"badge badge-new"}function wn(t){let e=Number(t?.attempt??0);return e>0?`\u7B2C ${e} \u8F6E`:"\u5C1A\u672A\u6267\u884C"}var Ts=typeof window<"u"&&window.location?window.location.origin:"",Nl=Object.freeze({status:"missing",available:!1,bootstrap_ready:!1,source:"missing",private_key_path:null,public_key:null,note:"\u5E73\u53F0\u8FD8\u6CA1\u6709\u53EF\u7528 SSH \u79C1\u94A5\u3002",can_generate:!0}),Al=Object.freeze({enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]});function lr(){return{...Nl}}function kn(){return{...Al,supported_platforms:[]}}function Ml(t={}){let e=t?.sing_box_distribution||t?.singbox_distribution||t?.distribution?.sing_box||t?.distribution||{};return e&&typeof e=="object"?e:{}}function dr(t=Ts){return{request_origin:t,bootstrap_base_url:t,detected_lan_ipv4:null,detected_lan_base_url:null,source:"browser",ssh_key:lr(),sing_box_distribution:kn(),probe_scheduler:{enabled:!1,running:!1,interval_ms:0,batch_size:0,min_probe_gap_ms:0,jitter_ms:0,next_run_at:null,last_run_at:null,last_finished_at:null,last_run_summary:null,last_error:null}}}var Tn={onBootstrapStateChange:null},te={operatorSession:null,nodes:[],tasks:[],probes:[],diagnostics:[],operations:[],tokens:[],accessUsers:[],systemUsers:[],systemTemplates:[],proxyProfiles:[],nodeGroups:[],providers:[],configReleases:[],systemTemplateReleases:[],systemUserReleases:[],dataHealth:{sources:{}},costs:{summary:null,nodes:[],providers:[],releases:[],accessUsers:[]},metrics:{buckets:[],samples:[],failures:[],scheduler:null,autoRefresh:!0,isRefreshing:!1,isCollecting:!1,lastCollectedAt:null,lastCollectMessage:null,_refreshTimer:null},platform:dr(),assetEditor:{targetNodeId:null},filters:{query:"",provider:"",region:"",renewal:"all",expiry:"all",source:"all",accessMode:"all"},tokenConsole:{lastCreatedToken:null},taskCenter:{query:"",status:"all",type:"all",onlyActionable:!1,selectedTaskId:null,pendingActionTaskIds:new Set,operationOutputExpanded:!1,autoRefresh:!0,isRefreshing:!1,lastRefreshedAt:null,message:null},nodeDetail:{initTemplateValue:"",applyTemplateId:"",pendingAction:null,message:null},terminal:{mode:"command",title:"",command:"apk update && apk add --no-cache curl openssh bash",script_name:"Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316\uFF08\u542B sing-box \u51C6\u5907\uFF09",script_body:`#!/bin/sh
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

echo "[init] \u521D\u59CB\u5316\u5B8C\u6210"`,selectedNodeIds:[],activeOperationId:null,message:null,pollTimer:null,isPolling:!1,lastPolledSignature:null},nodeTerminal:{command:"uname -a && uptime",activeOperationId:null,message:null,history:[],historyIndex:-1,sessionId:null,sessionStatus:"idle",sessionTransportLabel:"\u672A\u5EFA\u7ACB\u4F1A\u8BDD",sessionTransportNote:"\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5C1D\u8BD5\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002",sessionOutput:"",sessionUpdatedAt:null,sessionClosedAt:null}};function cr(){typeof Tn.onBootstrapStateChange=="function"&&Tn.onBootstrapStateChange()}function ur(t={}){Tn.onBootstrapStateChange=t.onBootstrapStateChange||null}function at(t,{ok:e,error:s=null,now:a=new Date}={}){let n=a.toISOString(),r=te.dataHealth.sources[t];te.dataHealth.sources[t]={status:e?"ok":"error",error:e?null:String(s||"unknown_error"),checked_at:n,ok_at:e?n:r?.ok_at||null}}function Cs(t){return te.dataHealth.sources[t]||null}function Cn(t){te.tokens=Pa(t),cr()}function Yt(t){let e=Ml(t),s=te.platform?.sing_box_distribution||kn(),a=Object.prototype.hasOwnProperty.call(e,"mirror_base_url"),n=Array.isArray(e.supported_platforms)?e.supported_platforms:s.supported_platforms;te.platform={...te.platform,...t,ssh_key:{...te.platform.ssh_key,...t?.ssh_key||{}},sing_box_distribution:{...kn(),...s,...e,mirror_base_url:a?vt(e?.mirror_base_url):s.mirror_base_url||"",supported_platforms:Array.isArray(n)?[...n]:[]},probe_scheduler:{...te.platform.probe_scheduler||{},...t?.probe_scheduler||{}},request_origin:vt(t?.request_origin)||Ts,bootstrap_base_url:vt(t?.bootstrap_base_url)||vt(te.platform.bootstrap_base_url)||Ts,detected_lan_base_url:vt(t?.detected_lan_base_url)||null},cr()}function Es(){return vt(te.platform?.bootstrap_base_url)||Ts}function pr(){return`${Es()}/bootstrap.sh`}function En(t){let e=[...te.tokens],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Cn(e)}function In(){return te.tokens.find(t=>ft(t)==="active")||null}function Is(){return te.platform?.ssh_key||lr()}function Ln(){return te.platform?.probe_scheduler||dr().probe_scheduler}function Bl(t){return[...t].sort((e,s)=>String(s.registered_at).localeCompare(String(e.registered_at)))}function Ls(t){te.nodes=Bl(t),te.terminal.selectedNodeIds.length===0&&te.nodes.length>0?te.terminal.selectedNodeIds=te.nodes.slice(0,Math.min(2,te.nodes.length)).map(e=>e.id):te.terminal.selectedNodeIds.length>0&&(te.terminal.selectedNodeIds=te.terminal.selectedNodeIds.filter(e=>te.nodes.some(s=>s.id===e)))}function Pn(t){return[...t].sort((e,s)=>String(s.scheduled_at||s.created_at||"").localeCompare(String(e.scheduled_at||e.created_at||"")))}function Ps(t){te.tasks=Pn(t)}function Ns(t){return[...t].sort((e,s)=>String(s.observed_at||"").localeCompare(String(e.observed_at||"")))}function Qt(t){te.probes=Ns(t)}function As(t){return[...t].sort((e,s)=>String(s.started_at||s.created_at||"").localeCompare(String(e.started_at||e.created_at||"")))}function At(t){te.diagnostics=As(t)}function ht(t){te.operations=[...t].sort((e,s)=>String(s.created_at).localeCompare(String(e.created_at))),!te.terminal.activeOperationId&&te.operations.length>0&&(te.terminal.activeOperationId=te.operations[0].id)}function Rl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Nn(t){te.accessUsers=Rl(t)}function Ol(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function An(t){te.systemUsers=Ol(t)}function Dl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Mn(t){te.systemTemplates=Dl(t)}function Hl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Bn(t){te.proxyProfiles=Hl(t)}function Ul(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Rn(t){te.nodeGroups=Ul(t)}function jl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function On(t){te.providers=jl(t)}function Dn(t){te.costs.summary=t&&typeof t=="object"?{...t}:null}function Hn(t){te.costs.nodes=Array.isArray(t)?[...t]:[]}function Un(t){te.costs.providers=Array.isArray(t)?[...t]:[]}function jn(t){te.costs.releases=Array.isArray(t)?[...t]:[]}function Fn(t){te.costs.accessUsers=Array.isArray(t)?[...t]:[]}function mr(t){let e=t&&typeof t=="object"?t:{};te.metrics.buckets=Array.isArray(e.buckets)?[...e.buckets]:[],te.metrics.samples=Array.isArray(e.samples)?[...e.samples]:[],te.metrics.failures=Array.isArray(e.failures)?[...e.failures]:[],te.metrics.scheduler=e.scheduler&&typeof e.scheduler=="object"?{...e.scheduler}:null}function Fl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function qn(t){te.configReleases=Fl(t)}function ql(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function zn(t){te.systemTemplateReleases=ql(t)}function zl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function Gn(t){te.systemUserReleases=zl(t)}function Vn(t){let e=[...te.nodes],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Ls(e)}function fr(t){let e=[...te.tasks],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),Ps(e)}function gr(t){let e=[...te.diagnostics],s=e.findIndex(a=>a.id===t.id);s>=0?e[s]=t:e.unshift(t),At(e)}var Wn="/login.html",Gl="/api/v1/auth/session";var Vl="/api/v1/auth/logout";var Ms=null,Kn=0,Mt=null;function vr(){return Date.now()}function hr(){Ms=null,Kn=0,Mt=null}function Zt(t){return t&&t.location?t:window}function br(t=window){let e=Zt(t),{pathname:s="/",search:a="",hash:n=""}=e.location||{};return`${s}${a}${n}`}function Kl(t=window){return Zt(t).location?.pathname===Wn}function Wl(t,e=window){let s=Zt(e);if(!t)return"/";try{let a=new URL(String(t),s.location.origin);if(a.origin!==s.location.origin)return"/";let n=`${a.pathname}${a.search}${a.hash}`||"/";return!n.startsWith("/")||n.startsWith(Wn)?"/":n}catch{return"/"}}function Jn(t,e=window){let s=Zt(e),a=new URL(Wn,s.location.origin),n=Wl(t||br(s),s);return n&&n!=="/"&&a.searchParams.set("next",n),`${a.pathname}${a.search}${a.hash}`}function _r({nextPath:t,windowRef:e=window,replace:s=!1}={}){let a=Zt(e);if(Kl(a))return;let n=Jn(t||br(a),a);if(s){a.location.replace(n);return}a.location.assign(n)}function Jl(t){return!t||typeof t!="object"?null:t.operator||t.user||t.admin||t.session?.operator||null}function yr(t){return!t||typeof t!="object"?!1:typeof t.authenticated=="boolean"?t.authenticated:typeof t.logged_in=="boolean"?t.logged_in:!!(t.session||t.operator||t.user||t.admin)}function Xt({authenticated:t=!1,enabled:e=!0,reason:s="unknown",operator:a=null,payload:n={},status:r=200,message:l=""}={}){return{authenticated:t,enabled:e,reason:s,operator:a,payload:n,status:r,message:l}}function Yn(t){let e=t?.operator;return!e||typeof e!="object"?t?.authenticated?"\u7BA1\u7406\u5458\u4F1A\u8BDD":"\u672A\u767B\u5F55":e.display_name||e.nickname||e.name||e.username||e.email||"\u7BA1\u7406\u5458\u4F1A\u8BDD"}function bt(t){return t?.code==="UNAUTHORIZED"||t?.status===401||t?.status===403}function Yl(t,e){let s=new Error(e?.details?.join("\uFF0C")||e?.message||e?.error||"\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002");return s.code="UNAUTHORIZED",s.status=t.status,s.payload=e,s}async function Qn(t){return t.json().catch(()=>({}))}async function Ql(t=window){let e=await fetch(Gl,{headers:{accept:"application/json"},credentials:"same-origin"});if(e.status===404)return Xt({authenticated:!1,enabled:!1,reason:"unavailable",status:404,message:"\u63A7\u5236\u9762\u5C1A\u672A\u542F\u7528\u767B\u5F55\u63A5\u53E3\u3002"});if(e.status===401||e.status===403)return Xt({authenticated:!1,enabled:!0,reason:"unauthorized",status:e.status,message:"\u5F53\u524D\u4F1A\u8BDD\u672A\u767B\u5F55\u6216\u5DF2\u8FC7\u671F\u3002"});let s=await Qn(e);return e.ok?Xt({authenticated:yr(s),enabled:!0,reason:yr(s)?"authenticated":"unauthorized",operator:Jl(s),payload:s,status:e.status,message:s?.message||""}):Xt({authenticated:!1,enabled:!0,reason:"error",payload:s,status:e.status,message:s?.message||s?.error||`HTTP ${e.status}`})}async function Xl({force:t=!1,windowRef:e=window}={}){return!t&&Ms&&vr()-Kn<15e3?Ms:(!t&&Mt||(Mt=Ql(e).catch(s=>Xt({authenticated:!1,enabled:!1,reason:"network_error",status:0,message:s?.message||"\u4F1A\u8BDD\u68C0\u6D4B\u5931\u8D25"})).then(s=>(Ms=s,Kn=vr(),Mt=null,s))),Mt)}async function $r({windowRef:t=window}={}){let e=await Xl({force:!0,windowRef:t});return e.reason==="unauthorized"?(_r({windowRef:t,replace:!0}),null):e}async function ot(t,e={},s={}){let{redirectOnUnauthorized:a=!0,windowRef:n=window}=s,r=await fetch(t,{credentials:"same-origin",...e});if(r.status===401||r.status===403){hr();let l=await Qn(r.clone()),_=Yl(r,l);throw a&&_r({windowRef:n}),_}return r}async function Sr(){let t=await fetch(Vl,{method:"POST",headers:{accept:"application/json"},credentials:"same-origin"}),e=await Qn(t);return hr(),e}var xr=typeof window<"u"&&window.location?window.location.origin:"",Zl=Object.freeze([]);function Bs(t){return String(t).replace(/^\/api\/v1\//,"").replace(/\//g,".")}function ed(){return{request_origin:xr,bootstrap_base_url:xr,detected_lan_ipv4:null,detected_lan_base_url:null,source:"browser",ssh_key:{status:"missing",available:!1,bootstrap_ready:!1,source:"missing",private_key_path:null,public_key:null,note:"\u5E73\u53F0\u8FD8\u6CA1\u6709\u53EF\u7528 SSH \u79C1\u94A5\u3002",can_generate:!0},sing_box_distribution:{enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]},probe_scheduler:{enabled:!1,running:!1,interval_ms:0,batch_size:0,min_probe_gap_ms:0,jitter_ms:0,next_run_at:null,last_run_at:null,last_finished_at:null,last_run_summary:null,last_error:null}}}async function Te(t){let e=Bs(t);try{let s=await ot(t);if(!s.ok)throw new Error(`HTTP ${s.status}`);let a=await s.json();if(!Array.isArray(a?.items))throw new Error(`HTTP ${s.status} \u54CD\u5E94\u7F3A\u5C11 items \u6570\u7EC4`);return at(e,{ok:!0}),a.items}catch(s){if(bt(s))throw s;return at(e,{ok:!1,error:s?.message}),Zl}}async function ve(t,e={}){let s=await ot(t,e),a=await s.json().catch(()=>({}));if(!s.ok){let n=new Error(a?.details?.join("\uFF0C")||a?.message||`HTTP ${s.status}`);throw n.payload=a,n.status=s.status,n}return a}function Ee(t,e="POST"){return{method:e,headers:{"content-type":"application/json"},body:JSON.stringify(t)}}function Pe(t,e=[]){for(let s of e)if(t&&t[s])return t[s];return null}function wr(){return Te("/api/v1/nodes")}function kr(){return Te("/api/v1/tasks")}function Tr(){return Te("/api/v1/probes")}function Cr(){return Te("/api/v1/diagnostics")}function Xn(){return Te("/api/v1/operations")}function td(){return Te("/api/v1/bootstrap-tokens")}function Er(){return Te("/api/v1/access-users")}function Ir(){return Te("/api/v1/system-users")}function Lr(){return Te("/api/v1/system-templates")}function Pr(){return Te("/api/v1/proxy-profiles")}function Nr(){return Te("/api/v1/node-groups")}function Ar(){return Te("/api/v1/providers")}function Mr(){return Te("/api/v1/config-releases")}async function Br(){let t=Bs("/api/v1/costs/summary");try{let e=await ot("/api/v1/costs/summary");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!s?.summary||typeof s.summary!="object")throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 summary \u5BF9\u8C61`);return at(t,{ok:!0}),s.summary}catch(e){if(bt(e))throw e;return at(t,{ok:!1,error:e?.message}),null}}function Rr(){return Te("/api/v1/costs/nodes")}function Or(){return Te("/api/v1/costs/providers")}function Dr(){return Te("/api/v1/costs/releases")}function Hr(){return Te("/api/v1/costs/access-users")}async function sd(){let t=Bs("/api/v1/metrics");try{let e=await ot("/api/v1/metrics");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!Array.isArray(s?.buckets)||!Array.isArray(s?.samples))throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 buckets/samples`);return at(t,{ok:!0}),{buckets:s.buckets,samples:s.samples,failures:Array.isArray(s.failures)?s.failures:[],scheduler:s.scheduler||null}}catch(e){if(bt(e))throw e;return at(t,{ok:!1,error:e?.message}),{buckets:[],samples:[],failures:[],scheduler:null}}}async function Ur(t=[]){return ve("/api/v1/metrics/collect",Ee({node_ids:t}))}function jr(){return Te("/api/v1/system-template-releases")}function Fr(){return Te("/api/v1/system-user-releases")}async function qr(){let t=Bs("/api/v1/platform-context");try{let e=await ot("/api/v1/platform-context");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!s?.probe_scheduler)throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 probe_scheduler`);return at(t,{ok:!0}),s}catch(e){if(bt(e))throw e;return at(t,{ok:!1,error:e?.message}),ed()}}async function Ze(){let[t,e,s,a,n,r,l,_,S,N,k,L,y,w,E,A,m,h,D,z]=await Promise.all([wr(),kr(),Tr(),Cr(),Xn(),Er(),Ir(),Lr(),Pr(),Nr(),Ar(),Mr(),jr(),Fr(),Br(),Rr(),Or(),Dr(),Hr(),qr()]);Yt(z),Ls(t),Ps(e),Qt(s),At(a),ht(n),Nn(r),An(l),Mn(_),Bn(S),Rn(N),On(k),qn(L),zn(y),Gn(w),Dn(E),Hn(A),Un(m),jn(h),Fn(D)}async function zr(){let[t,e,s,a,n,r,l,_,S,N,k,L,y,w,E,A,m,h,D,z,W]=await Promise.all([wr(),kr(),Tr(),Cr(),Xn(),td(),qr(),Er(),Ir(),Lr(),Pr(),Nr(),Ar(),Mr(),jr(),Fr(),Br(),Rr(),Or(),Dr(),Hr()]);Yt(l),Ls(t),Ps(e),Qt(s),At(a),ht(n),Cn(r),Nn(_),An(S),Mn(N),Bn(k),Rn(L),On(y),qn(w),zn(E),Gn(A),Dn(m),Hn(h),Un(D),jn(z),Fn(W)}async function Zn(){te.metrics.isRefreshing=!0;try{mr(await sd())}finally{te.metrics.isRefreshing=!1}}async function Gr(){let t=await Xn();ht(t)}async function Vr(t,e={}){return ve(`/api/v1/nodes/${encodeURIComponent(t)}/diagnostics`,Ee(e))}async function Kr(t){let e=await ve("/api/v1/access-users",Ee(t));return Pe(e,["access_user","user","item"])||e}async function Wr(t,e){let s=await ve(`/api/v1/access-users/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["access_user","user","item"])||s}async function Jr(t){return ve(`/api/v1/access-users/${encodeURIComponent(t)}`,{method:"DELETE"})}async function Yr(t){return ve(`/api/v1/access-users/${encodeURIComponent(t)}/share`)}async function Qr(t){return ve(`/api/v1/access-users/${encodeURIComponent(t)}/share-token/regenerate`,{method:"POST"})}async function Xr(t){let e=await ve("/api/v1/proxy-profiles",Ee(t));return Pe(e,["proxy_profile","profile","item"])||e}async function Zr(t,e){let s=await ve(`/api/v1/proxy-profiles/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["proxy_profile","profile","item"])||s}async function ei(t){return ve(`/api/v1/proxy-profiles/${encodeURIComponent(t)}`,{method:"DELETE"})}async function ti(t){let e=await ve("/api/v1/system-users",Ee(t));return Pe(e,["system_user","user","item"])||e}async function si(t,e){let s=await ve(`/api/v1/system-users/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["system_user","user","item"])||s}async function ni(t){return ve(`/api/v1/system-users/${encodeURIComponent(t)}`,{method:"DELETE"})}async function ai(t){let e=await ve("/api/v1/system-templates",Ee(t));return Pe(e,["system_template","template","item"])||e}async function ri(t,e){let s=await ve(`/api/v1/system-templates/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["system_template","template","item"])||s}async function ii(t){return ve(`/api/v1/system-templates/${encodeURIComponent(t)}`,{method:"DELETE"})}async function oi(t){let e=await ve("/api/v1/node-groups",Ee(t));return Pe(e,["node_group","group","item"])||e}async function li(t){let e=await ve("/api/v1/providers",Ee(t));return Pe(e,["provider","item"])||e}async function di(t,e){let s=await ve(`/api/v1/providers/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["provider","item"])||s}async function ci(t){return ve(`/api/v1/providers/${encodeURIComponent(t)}`,{method:"DELETE"})}async function ui(t,e){let s=await ve(`/api/v1/node-groups/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["node_group","group","item"])||s}async function pi(t){return ve(`/api/v1/node-groups/${encodeURIComponent(t)}`,{method:"DELETE"})}async function mi(t){let e=await ve("/api/v1/config-releases",Ee(t));return{release:Pe(e,["config_release","release","item"])||e.release||e,task:e.task||null,operation:e.operation||null}}async function fi(t,e={}){let s=await ve(`/api/v1/config-releases/${encodeURIComponent(t)}/rollback`,Ee(e));return{release:Pe(s,["config_release","release","item"])||s.release||s,operation:s.operation||null}}async function gi(t){let e=await ve("/api/v1/system-users/apply",Ee(t));return{release:Pe(e,["system_user_release","release","item"])||e.release||e,operation:e.operation||null}}async function vi(t){let e=await ve("/api/v1/system-templates/apply",Ee(t));return{release:Pe(e,["system_template_release","release","item"])||e.release||e,operation:e.operation||null}}async function yi(t){let e=await ve(`/api/v1/proxy-profiles/${encodeURIComponent(t)}/clone`,{method:"POST"});return Pe(e,["proxy_profile","profile","item"])||e}function hi(t){let{appState:e,documentRef:s=document,fetchImpl:a=fetch,getCurrentNode:n,getDiagnosticsForNode:r=()=>[],getNodeDisplayName:l,getNodeShellAutoLaunchHandled:_=()=>!1,nodeShellHref:S,page:N,refreshRuntimeData:k,runNodeDiagnostic:L,renderCurrentContent:y,setNodeShellAutoLaunchHandled:w=()=>{},setDiagnostics:E,setOperations:A,setProbes:m,sortDiagnostics:h=v=>v,statusText:D,upsertDiagnostic:z,upsertNode:W,upsertTask:J,windowRef:Y=window}=t,ee=null;function Q(){ee&&(Y.clearTimeout(ee),ee=null)}function X(v){return r(v,e.diagnostics,h)}function se(v){return X(v).some(g=>["queued","running"].includes(String(g?.status||"").toLowerCase()))}function U(v,g=60){Q(),!(g<=0)&&(ee=Y.setTimeout(async()=>{if(!e.nodes.find(j=>j.id===v)){Q();return}await k(),y();let T=e.nodes.find(j=>j.id===v);T&&se(T)?U(v,g-1):Q()},5e3))}async function $(v,g={}){let C=e.nodes.find(j=>j.id===v);if(!C)return oe("\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u5DF2\u5220\u9664\u3002",{tone:"warn"}),!1;if(!await xe({title:"\u5220\u9664\u8282\u70B9",message:`\u786E\u5B9A\u5220\u9664\u8282\u70B9 ${l(C)} \u5417\uFF1F\u8FD9\u4F1A\u540C\u65F6\u79FB\u9664\u8BE5\u8282\u70B9\u7684\u63A2\u6D4B\u8BB0\u5F55\u3001\u4EFB\u52A1\u8BB0\u5F55\u3001\u5173\u8054\u7EC8\u7AEF\u4F1A\u8BDD\uFF0C\u4EE5\u53CA\u76F8\u5173\u6267\u884C\u5386\u53F2\u4E2D\u7684\u8BE5\u8282\u70B9\u6761\u76EE\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002`,danger:!0}))return!1;try{let j=await a(`/api/v1/nodes/${encodeURIComponent(v)}`,{method:"DELETE"}),R=await j.json();if(!j.ok)throw new Error(R.details?.join("\uFF0C")||R.message||"\u5220\u9664\u5931\u8D25");return g.redirectOnSuccess?(Y.location.href="/nodes.html",!0):(await k(),y(),oe("\u8282\u70B9\u5DF2\u5220\u9664\uFF0C\u5217\u8868\u4E0E\u5173\u8054\u8BB0\u5F55\u5DF2\u540C\u6B65\u66F4\u65B0\u3002",{tone:"ok"}),!0)}catch(j){return oe(j instanceof Error?j.message:"\u5220\u9664\u5931\u8D25",{tone:"danger"}),!1}}function B(){let v=s.getElementById("delete-node");v&&N==="node-detail"&&(v.onclick=async()=>{let g=n(e.nodes);if(!g){oe("\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u3002",{tone:"warn"});return}let C=v.textContent;v.disabled=!0,v.textContent="\u5220\u9664\u4E2D...",await $(g.id,{redirectOnSuccess:!0})||(v.disabled=!1,v.textContent=C)}),s.querySelectorAll("[data-delete-node]").forEach(g=>{g.onclick=async()=>{let C=g.getAttribute("data-delete-node");if(!C)return;let T=g.textContent;g.disabled=!0,g.textContent="\u5220\u9664\u4E2D...",await $(C,{redirectOnSuccess:!1})||(g.disabled=!1,g.textContent=T)}})}function p(){return(!e.nodeDetail||typeof e.nodeDetail!="object")&&(e.nodeDetail={initTemplateValue:"",applyTemplateId:"",pendingAction:null,message:null}),e.nodeDetail}function o(v){let g=String(v||"").trim()||"alpine-base";if(g.startsWith("system-template:")){let C=g.slice(16).trim();return C?{system_template_id:C}:{template:"alpine-base"}}return{template:g}}function c(){if(N!=="node-detail")return;let v=n(e.nodes),g=s.getElementById("open-node-shell-shortcut"),C=s.getElementById("probe-node"),T=s.getElementById("run-light-diagnostic"),j=s.getElementById("run-deep-diagnostic"),R=s.getElementById("node-init-template-select"),O=s.getElementById("node-apply-template-select"),i=s.getElementById("run-node-init-template"),d=s.getElementById("run-node-apply-template"),f=s.getElementById("delete-node"),u=p();if(!v)return;se(v)?U(v.id):Q();let P=(F={})=>{Y.location.href=S(v.id,{autoOpen:F.autoOpen!==!1})};g?.addEventListener("click",()=>{P({autoOpen:!0})}),R?.addEventListener("change",F=>{u.initTemplateValue=String(F.currentTarget.value||"").trim(),u.message=null,y()}),O?.addEventListener("change",F=>{u.applyTemplateId=String(F.currentTarget.value||"").trim(),u.message=null,y()});let V=new URLSearchParams(Y.location.search);if(V.get("focus")==="shell"&&!_()){w(!0),P({autoOpen:V.get("auto_open_shell")==="1"});let F=new URL(Y.location.href);F.searchParams.delete("focus"),F.searchParams.delete("auto_open_shell"),Y.history.replaceState({},"",`${F.pathname}${F.search}${F.hash}`)}C?.addEventListener("click",async()=>{let F=C.textContent;C.disabled=!0,C.textContent="\u63A2\u6D4B\u4E2D...";try{let x=await a(`/api/v1/nodes/${encodeURIComponent(v.id)}/probe`,{method:"POST"}),I=await x.json();if(!x.ok)throw new Error(I.details?.join("\uFF0C")||I.message||"\u63A2\u6D4B\u5931\u8D25");I.node&&W(I.node),I.task&&J(I.task),I.probe?m([I.probe,...e.probes.filter(H=>H.id!==I.probe.id)]):await k(),y(),oe(I.summary||`\u624B\u52A8\u590D\u63A2\u5B8C\u6210\uFF1A${D(I.node?.status)} / \u5065\u5EB7\u5206 ${I.node?.health_score??"-"}`,{tone:"ok"})}catch(x){C.disabled=!1,C.textContent=F,oe(x instanceof Error?x.message:"\u63A2\u6D4B\u5931\u8D25",{tone:"danger"})}});let K=(F,x)=>{F?.addEventListener("click",async()=>{let I=F.textContent;F.disabled=!0,F.textContent=x==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u4E2D...":"\u8F7B\u91CF\u8BCA\u65AD\u4E2D...";try{let H=await L(v.id,{profile:x});H.task&&J(H.task),H.diagnostic&&(z(H.diagnostic),E([H.diagnostic,...e.diagnostics.filter(M=>M.id!==H.diagnostic.id)])),y(),U(v.id),oe(x==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u5DF2\u63D0\u4EA4\uFF0C\u63A7\u5236\u9762\u4F1A\u5148\u505A\u8D44\u6E90\u4FDD\u62A4\u9884\u68C0\uFF0C\u518D\u5C1D\u8BD5\u751F\u6210\u7F51\u7EDC\u8D28\u91CF\u62A5\u544A\u3002":"\u8F7B\u91CF\u8BCA\u65AD\u5DF2\u63D0\u4EA4\uFF0C\u63A7\u5236\u9762\u4F1A\u5C1D\u8BD5\u751F\u6210\u786C\u4EF6\u548C IP \u8D28\u91CF\u62A5\u544A\u3002",{tone:"ok"})}catch(H){F.disabled=!1,F.textContent=I,oe(H instanceof Error?H.message:"\u8BCA\u65AD\u63D0\u4EA4\u5931\u8D25",{tone:"danger"})}})};K(T,"light"),K(j,"deep"),s.querySelectorAll("[data-node-detail-command]").forEach(F=>{F.addEventListener("click",()=>{let x=F.getAttribute("data-node-detail-command");if(x){if(x==="open-shell"){g?.click();return}if(x==="probe"){C?.click();return}if(x==="retry-init"){i?.click();return}if(x==="edit-asset"){s.querySelector(`[data-open-asset-modal="${v.id}"]`)?.click();return}x==="delete"&&f?.click()}})}),i?.addEventListener("click",async()=>{let F=String(R?.value||u.initTemplateValue||"alpine-base").trim()||"alpine-base",x=String(R?.selectedOptions?.[0]?.textContent||F).trim()||F;u.initTemplateValue=F,u.pendingAction="init",u.message=null,y();try{let I=await a(`/api/v1/nodes/${encodeURIComponent(v.id)}/init`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(o(F))}),H=await I.json();if(!I.ok)throw new Error(H.details?.join("\uFF0C")||H.message||"\u91CD\u65B0\u521D\u59CB\u5316\u5931\u8D25");await k(),u.pendingAction=null,u.message={type:"success",text:`${x} \u5DF2\u5F00\u59CB\u6267\u884C\uFF0C\u5F53\u524D\u4EFB\u52A1\u72B6\u6001\uFF1A${D(H.task?.status||H.node?.status)}`},y()}catch(I){u.pendingAction=null,u.message={type:"error",text:I instanceof Error?I.message:"\u91CD\u65B0\u521D\u59CB\u5316\u5931\u8D25"},y()}}),d?.addEventListener("click",async()=>{let F=String(O?.value||u.applyTemplateId||"").trim();if(!F){u.message={type:"error",text:"\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u53EF\u4E0B\u53D1\u7684\u7CFB\u7EDF\u6A21\u677F\u3002"},y();return}let x=String(O?.selectedOptions?.[0]?.textContent||F).trim()||F;u.applyTemplateId=F,u.pendingAction="apply",u.message=null,y();try{let I=await a("/api/v1/system-templates/apply",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({template_id:F,node_ids:[v.id],title:`${l(v)} \xB7 ${x}`})}),H=await I.json();if(!I.ok)throw new Error(H.details?.join("\uFF0C")||H.message||"\u6A21\u677F\u4E0B\u53D1\u5931\u8D25");await k(),u.pendingAction=null,u.message={type:"success",text:`${x} \u5DF2\u5F00\u59CB\u4E0B\u53D1${H.operation?.id?`\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${H.operation.id}`:"\u3002"}`},y()}catch(I){u.pendingAction=null,u.message={type:"error",text:I instanceof Error?I.message:"\u6A21\u677F\u4E0B\u53D1\u5931\u8D25"},y()}})}return{deleteManagedNode:$,setupNodeDeleteActions:B,setupNodeDetailActions:c}}var nd=new Intl.NumberFormat("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});function ad(t){return Array.isArray(t?.totals_by_currency)?t.totals_by_currency:Array.isArray(t?.estimated_totals_by_currency)?t.estimated_totals_by_currency:Number.isFinite(Number(t?.total_monthly_cost))?[{currency:String(t?.effective_currency||t?.currency||"").trim(),amount:Number(t.total_monthly_cost)}]:Number.isFinite(Number(t?.estimated_monthly_cost))?[{currency:String(t?.currency||"").trim(),amount:Number(t.estimated_monthly_cost)}]:Array.isArray(t)?t:[]}function Ie(t,e="\u5F85\u8865"){let s=ad(t).map(a=>{let n=Number(a?.amount),r=String(a?.currency||"").trim();return!Number.isFinite(n)||!r?null:`${r} ${nd.format(n)}`}).filter(Boolean);return s.length>0?s.join(" / "):e}function es(t,e="\u5F85\u8865"){switch(String(t||"").trim().toLowerCase()){case"ok":return"\u5DF2\u5C31\u7EEA";case"incomplete":return"\u6210\u672C\u7F3A\u5931";case"unlinked_provider":return"\u672A\u7ED1\u5B9A\u5382\u5546";case"invalid_cycle":return"\u5468\u671F\u5F02\u5E38";case"invalid_once_amortization":return"\u6298\u65E7\u7F3A\u5931";default:return e}}function Rs(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.provider_id===e)||null}function bi(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.release_id===e)||null}function ea(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.access_user_id===e)||null}function _i(t={}){let{daysUntil:e,escapeHtml:s,formatAccessMode:a,formatDate:n,formatExpiryCountdown:r,formatProbeCapability:l,formatProbeLatencyBreakdown:_,formatProbeLongSummary:S,formatProbeStageCompact:N,formatProbeSummary:k,formatNodeStatusProbeSummary:L,formatProbeType:y,formatRelativeTime:w,formatRenewal:E,formatRouteSummary:A,formatTraffic:m,getAccessMode:h,getExpiryTone:D,getLatestProbeForNode:z,getNodeCountry:W,getNodeCostSnapshot:J,getNodeDisplayName:Y,getProbeSchedulerState:ee,getRouteNodes:Q,nodeDetailHref:X,nodeShellHref:se,renderNodeConfigurationCell:U,renderPublicIpCell:$,statusClassName:B,statusText:p}=t;function o(R){let O=z(R),i=typeof ee=="function"?ee():null,d=Qa(R),f=O&&typeof L=="function"?L(O):O?k(O):"\u5F85\u9996\u68C0",u=typeof _=="function"?_(O):"",P=O?.observed_at?w(O.observed_at):R.last_probe_at?w(R.last_probe_at):"\u5C1A\u672A\u63A2\u6D4B",V=String(R?.status||"new").toLowerCase(),K=!!i?.enabled,F=K&&["active","degraded","failed"].includes(V)&&R.last_probe_at&&Number.isFinite(Number(i?.interval_ms))?new Date(Date.parse(R.last_probe_at)+Number(i.interval_ms)).toISOString():null;return`
      <div class="cell-hover-card status-cell-card">
        <div class="status-cell-compact">
          <span class="${B(R.status)}">${p(R.status)}</span>
          ${d?`<span class="status-layer-alert">${s(d)}</span>`:""}
          <span class="status-subline">${s(f)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title-row">
            <div class="cell-hover-title">\u6700\u8FD1\u63A2\u6D4B</div>
            <span class="${B(R.status)}">${p(R.status)}</span>
          </div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u63A2\u6D4B\u7C7B\u578B</span>
              <strong>${s(O?y(O):"\u6682\u65E0\u8BB0\u5F55")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5DE1\u68C0\u72B6\u6001</span>
              <strong>${s(l(O))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5206\u5C42\u53D6\u8BC1</span>
              <strong>${s(Ss(R)||"\u6682\u65E0\u5206\u5C42\u8BB0\u5F55")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u9636\u6BB5\u6458\u8981</span>
              <strong>${s(N(O))}</strong>
            </div>
            ${u?`
                  <div class="cell-hover-row">
                    <span>\u5EF6\u8FDF\u62C6\u5206</span>
                    <strong>${s(u)}</strong>
                  </div>
                `:""}
            <div class="cell-hover-row">
              <span>\u8BE6\u7EC6\u8BF4\u660E</span>
              <strong>${s(S(O))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6700\u8FD1\u65F6\u95F4</span>
              <strong>${s(P)}</strong>
            </div>
            ${K?`
                  <div class="cell-hover-row">
                    <span>\u5DE1\u68C0\u8C03\u5EA6</span>
                    <strong>${s(i.running?"\u672C\u8F6E\u6267\u884C\u4E2D":"\u5DF2\u5F00\u542F")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u4E0B\u4E00\u8F6E\u9884\u8BA1</span>
                    <strong>${s(F?w(F):i.next_run_at?w(i.next_run_at):"\u7B49\u5F85\u8C03\u5EA6")}</strong>
                  </div>
                `:""}
          </div>
        </div>
      </div>
    `}function c(R,O={}){let i=O.variant||"ledger",d=R.labels?.provider||"\u672A\u6807\u8BB0",f=Se(R.labels?.region,{scope:"region",style:"compact"}),u=a(h(R)),P=i==="preview"?`${d} / ${f} \xB7 ${u}`:R.id;return`
      <div class="node-meta">
        <a class="node-name" href="/node.html?id=${encodeURIComponent(R.id)}">${s(Y(R))}</a>
        <span class="node-id ${i==="preview"?"":"mono"}">${s(P)}</span>
      </div>
    `}function v(R){let O=R.labels?.provider||"\u672A\u6807\u8BB0\u5382\u5546",i=Se(R.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0\u56FD\u5BB6"}),d=a(h(R)),f=W(R),u=A(R,Q()),P=R?.facts?.public_ipv4||"-",V=R?.facts?.public_ipv6||"-",K=R?.facts?.private_ipv4||"-",F=g(R);return`
      <div class="cell-hover-card placement-cell-card">
        <div class="node-meta node-meta-placement">
          <span class="node-name">${s(O)}</span>
          <span class="node-id">${s(`${i} \xB7 ${d}`)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u63A5\u5165\u5F52\u5C5E</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u4E91\u5382\u5546</span>
              <strong>${s(O)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6807\u7B7E\u56FD\u5BB6</span>
              <strong>${s(i)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u843D\u5730\u56FD\u5BB6</span>
              <strong>${s(f)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u63A5\u5165\u65B9\u5F0F</span>
              <strong>${s(d)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u94FE\u8DEF\u6458\u8981</span>
              <strong>${s(u)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u516C\u7F51 IPv4</span>
              <strong class="mono">${s(P)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u516C\u7F51 IPv6</span>
              <strong class="mono">${s(V)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5185\u7F51 IPv4</span>
              <strong class="mono">${s(K)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u914D\u7F6E\u6458\u8981</span>
              <strong>${s(F)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function g(R){let O=R?.facts?.cpu_cores?`${R.facts.cpu_cores}C`:null,i=Number.isFinite(Number(R?.facts?.memory_mb))&&Number(R.facts.memory_mb)>0?`${Math.round(Number(R.facts.memory_mb)/1024)}G`:null,d=Number.isFinite(Number(R?.facts?.disk_gb))&&Number(R.facts.disk_gb)>0?`${Math.round(Number(R.facts.disk_gb))}G`:null;return[O,i,d].filter(Boolean).join(" / ")||"\u5F85\u8865\u914D\u7F6E"}function C(R,O={}){let i=O.compact??!1,d=e(R.commercial?.expires_at),f=D(d),u=r(d),P=E(R.commercial?.auto_renew),V=R.commercial?.bandwidth_mbps?`${R.commercial.bandwidth_mbps} Mbps`:"\u672A\u8BB0\u5F55",K=m(R.commercial?.traffic_used_gb,R.commercial?.traffic_quota_gb),F=typeof J=="function"?J(R.id):null,x=F?Ie(F,F.problems?.[0]||"\u5F85\u8865"):"\u5F85\u8865",I=es(F?.cost_status),H=i?P:[P,V].filter(Boolean).join(" \xB7 ");return`
      <div class="cell-hover-card asset-cell-card">
        <div class="asset-cell-inline">
          <span class="asset-expiry-pill tone-${f}">${s(u)}</span>
          <span class="asset-inline-note">${s([H,`\u6708\u6210\u672C ${x}`].filter(Boolean).join(" \xB7 "))}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u8D44\u4EA7\u4FE1\u606F</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u5230\u671F\u65E5\u671F</span>
              <strong>${s(n(R.commercial?.expires_at))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5269\u4F59\u65F6\u95F4</span>
              <strong>${s(u)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u7EED\u8D39\u65B9\u5F0F</span>
              <strong>${s(P)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5E26\u5BBD</span>
              <strong>${s(V)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6D41\u91CF</span>
              <strong>${s(K)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6708\u6210\u672C</span>
              <strong>${s(x)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6210\u672C\u72B6\u6001</span>
              <strong>${s(I)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function T(R,O={}){return`
      <div class="table-actions node-table-actions">
        <a class="table-action-primary table-action-shell" href="${se(R.id)}">\u6253\u5F00\u7EC8\u7AEF</a>
        <a class="table-action-inline" href="${X(R.id)}">\u67E5\u770B\u8BE6\u60C5</a>
      </div>
    `}function j(R,O={}){let i=O.variant||"ledger",d=O.showPlacement??i!=="preview",f=i==="preview",u=f?`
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
              <col style="width:22%">
              <col style="width:18%">
              <col style="width:28%">
              <col style="width:18%">
              <col style="width:14%">
            </colgroup>
          `,P=R.map(V=>f?`
              <tr>
                <td>${c(V,{variant:i})}</td>
                <td>${o(V)}</td>
                ${d?`<td>${v(V)}</td>`:""}
                <td>${$(V)}</td>
                <td>${U(V)}</td>
                <td>${C(V,{compact:!0})}</td>
                <td>${T(V,{variant:i})}</td>
              </tr>
            `:`
              <tr>
                <td>${c(V,{variant:i})}</td>
                <td>${o(V)}</td>
                <td>${v(V)}</td>
                <td>${C(V)}</td>
                <td>${T(V,{variant:i})}</td>
              </tr>
            `).join("");return`
      <div class="table-shell">
        <table class="list-table ${i==="preview"?"list-table-preview":"list-table-ledger"}">
          ${u}
          <thead>
            <tr>
              <th>\u8282\u70B9</th>
              <th>\u72B6\u6001</th>
              ${f?`${d?"<th>\u5F52\u5C5E</th>":""}<th>\u516C\u7F51\u5730\u5740</th><th>\u914D\u7F6E</th><th>\u8D44\u4EA7</th>`:"<th>\u5F52\u5C5E\u4E0E\u63A5\u5165</th><th>\u8D44\u4EA7</th>"}
              <th>\u64CD\u4F5C</th>
            </tr>
          </thead>
          <tbody>${P}</tbody>
        </table>
      </div>
    `}return{nodeTable:j,renderNodeAssetCell:C,renderNodeIdentityCell:c,renderNodePlacementCell:v,renderNodeStatusCell:o,renderNodeTableActions:T}}function $i(t={}){let{getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:a}=t;function n(l,_,S){l.some(N=>N.title===_)||l.push({title:_,description:S})}function r(l,_,S){let N=[],k=S.find(E=>E.type==="init_alpine")||null,L=a(s(_)?.skipped_reason||_?.reason_code||_?.error_message),y=l?.management?.access_mode||e(l),w=!l.commercial?.expires_at||l.commercial?.bandwidth_mbps==null||l.commercial?.traffic_quota_gb==null;return _||n(N,l.source==="bootstrap"?"\u7B49\u5F85\u81EA\u52A8\u9996\u63A2":"\u6267\u884C\u9996\u6B21\u63A2\u6D4B",l.source==="bootstrap"?"\u8282\u70B9\u5B8C\u6210 bootstrap \u540E\uFF0C\u5E73\u53F0\u4F1A\u81EA\u52A8\u8865\u4E00\u8F6E\u9996\u63A2\uFF1B\u5982\u679C\u8FDF\u8FDF\u6CA1\u6709\u7ED3\u679C\uFF0C\u518D\u624B\u52A8\u8865\u8DD1\u3002":"\u5148\u8DD1\u4E00\u8F6E\u771F\u5B9E\u63A2\u6D4B\uFF0C\u628A\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u548C\u4E0A\u6E38\u72B6\u6001\u786E\u8BA4\u4E0B\u6765\u3002"),_?.business_ready===!1&&n(N,"\u68C0\u67E5\u4E1A\u52A1\u5165\u53E3","\u7BA1\u7406\u94FE\u8DEF\u53EF\u80FD\u5DF2\u7ECF\u6062\u590D\uFF0C\u4F46\u5F53\u524D\u4E1A\u52A1\u5165\u53E3\u4ECD\u4E0D\u53EF\u8FBE\uFF0C\u5EFA\u8BAE\u4F18\u5148\u6392\u67E5\u5165\u53E3\u5730\u5740\u3001\u5165\u53E3\u7AEF\u53E3\u4E0E\u53D1\u5E03\u72B6\u6001\u3002"),_?.relay_upstream_ready===!1&&n(N,"\u68C0\u67E5\u5165\u53E3\u5230\u843D\u5730\u94FE\u8DEF","\u5F53\u524D relay \u5165\u53E3\u5230\u843D\u5730\u4E0A\u6E38\u94FE\u8DEF\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u6838\u5BF9\u5165\u53E3\u673A\u51FA\u53E3\u3001IPv6 \u53EF\u8FBE\u6027\u4E0E\u843D\u5730\u7AEF\u76D1\u542C\u72B6\u6001\u3002"),(L==="platform_ssh_key_missing"||L==="platform_ssh_key_invalid")&&n(N,"\u914D\u7F6E\u5E73\u53F0 SSH \u79C1\u94A5","\u5F53\u524D\u53EA\u80FD\u786E\u8BA4\u7AEF\u53E3\u53EF\u8FBE\uFF0C\u8FD8\u6CA1\u6709\u529E\u6CD5\u5B8C\u6210\u771F\u5B9E SSH \u63A5\u7BA1\u9A8C\u8BC1\u3002"),L==="ssh_permission_denied"&&n(N,"\u91CD\u65B0\u5199\u5165\u5E73\u53F0\u516C\u94A5","\u8282\u70B9\u80FD\u8FDE\u901A\uFF0C\u4F46\u5E73\u53F0\u516C\u94A5\u5C1A\u672A\u88AB\u5F53\u524D SSH \u7528\u6237\u63A5\u53D7\uFF0C\u5EFA\u8BAE\u91CD\u65B0\u8DD1 bootstrap \u6216\u8865\u5199 authorized_keys\u3002"),["tcp_connection_refused","tcp_timeout","tcp_host_unreachable","tcp_network_unreachable"].includes(L)&&n(N,"\u68C0\u67E5 SSH \u670D\u52A1","\u5148\u786E\u8BA4\u8282\u70B9 SSH \u76D1\u542C\u662F\u5426\u6B63\u5E38\uFF0C\u518D\u7EE7\u7EED\u521D\u59CB\u5316\u6216\u4E0B\u53D1\u6279\u91CF\u547D\u4EE4\u3002"),["ssh_timeout","ssh_no_route","ssh_connection_closed"].includes(L)&&y==="relay"&&n(N,"\u68C0\u67E5\u7BA1\u7406\u4E2D\u8F6C",l?.management?.proxy_host?"\u5F53\u524D\u8282\u70B9\u9700\u8981\u7ECF SSH \u4EE3\u7406\u63A5\u5165\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u4EE3\u7406\u4E3B\u673A\u5230\u76EE\u6807\u8282\u70B9\u4E4B\u95F4\u7684\u7BA1\u7406\u94FE\u8DEF\u662F\u5426\u7A33\u5B9A\u3002":"\u5F53\u524D\u8282\u70B9\u9700\u8981\u7ECF SSH \u8DF3\u677F\u63A5\u5165\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u5165\u53E3\u673A\u4E0E\u76EE\u6807\u8282\u70B9\u4E4B\u95F4\u7684\u7BA1\u7406\u94FE\u8DEF\u662F\u5426\u7A33\u5B9A\u3002"),L==="relay_tcp_forwarding_disabled"&&n(N,"\u8DF3\u677F\u7981\u7528\u4E86 TCP \u8F6C\u53D1","\u5F53\u524D\u7BA1\u7406\u4E2D\u8F6C\u4ECD\u5728\u5C1D\u8BD5\u6807\u51C6 SSH TCP \u8F6C\u53D1\uFF0C\u5EFA\u8BAE\u628A\u7B56\u7565\u5207\u5230\u81EA\u52A8\u6216 NC \u6865\u63A5\uFF0C\u6216\u5728\u8DF3\u677F\u673A\u653E\u5F00 AllowTcpForwarding\u3002"),L==="relay_exec_bridge_missing"&&n(N,"\u8DF3\u677F\u7F3A\u5C11 NC \u6865\u63A5\u80FD\u529B","\u5F53\u524D\u8DF3\u677F\u65E0\u6CD5\u505A\u547D\u4EE4\u6865\u63A5\uFF0C\u5EFA\u8BAE\u5B89\u88C5 nc / busybox nc\uFF0C\u6216\u6539\u56DE\u652F\u6301 TCP forwarding \u7684\u8DF3\u677F\u7B56\u7565\u3002"),L==="relay_target_unreachable_from_jump"&&n(N,"\u8DF3\u677F\u5230\u76EE\u6807\u7AEF\u53E3\u4E0D\u901A","\u63A7\u5236\u9762\u5DF2\u80FD\u8FDB\u8DF3\u677F\uFF0C\u4F46\u8DF3\u677F\u5230\u76EE\u6807\u8282\u70B9 SSH \u7AEF\u53E3\u4E0D\u901A\uFF0C\u4F18\u5148\u68C0\u67E5\u8DF3\u677F\u51FA\u53E3\u3001\u76EE\u6807\u9632\u706B\u5899\u548C\u76EE\u6807 SSH \u76D1\u542C\u3002"),L==="relay_jump_auth_failed"&&n(N,"\u5E73\u53F0\u8FD8\u4E0D\u80FD\u767B\u5F55\u8DF3\u677F","\u5148\u628A\u5E73\u53F0\u516C\u94A5\u5199\u5165\u8DF3\u677F\u8282\u70B9\uFF0C\u6216\u786E\u8BA4\u8DF3\u677F\u7BA1\u7406\u7528\u6237\u548C\u7AEF\u53E3\u8BBE\u7F6E\u6B63\u786E\uFF0C\u518D\u7EE7\u7EED\u9A8C\u8BC1\u4E2D\u8F6C\u7B56\u7565\u3002"),(l.status==="new"||k&&["new","failed"].includes(String(k.status||"").toLowerCase()))&&n(N,"\u6267\u884C\u521D\u59CB\u5316\u6A21\u677F","\u65B0\u8282\u70B9\u5EFA\u8BAE\u5148\u8865\u9F50\u57FA\u7840\u4F9D\u8D56\u3001\u65F6\u533A\u3001\u8BA1\u5212\u4EFB\u52A1\u548C\u5E73\u53F0\u76EE\u5F55\u3002"),y==="relay"&&!l.management?.relay_node_id&&!l.management?.relay_label&&!l.management?.proxy_host&&!l.management?.proxy_label&&n(N,"\u8865\u5168\u7BA1\u7406\u4E2D\u8F6C","\u5F53\u524D\u8282\u70B9\u5DF2\u6807\u8BB0\u4E3A\u7ECF SSH \u4E2D\u8F6C\uFF0C\u4F46\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u5B9E\u9645\u8DF3\u677F\u8282\u70B9\u6216\u4EE3\u7406\u4E3B\u673A\uFF0C\u540E\u7EED\u6392\u969C\u4F1A\u5F88\u8D39\u52B2\u3002"),w&&n(N,"\u8865\u9F50\u8D44\u4EA7\u53F0\u8D26","\u628A\u5230\u671F\u65F6\u95F4\u3001\u5E26\u5BBD\u548C\u6D41\u91CF\u989D\u5EA6\u8865\u5B8C\u6574\uFF0C\u540E\u7EED\u8282\u70B9\u6DD8\u6C70\u4E0E\u7EED\u8D39\u51B3\u7B56\u4F1A\u66F4\u6E05\u6670\u3002"),N.length<3&&n(N,"\u540C\u6B65\u5230\u9762\u677F","\u5F85\u8282\u70B9\u72B6\u6001\u7A33\u5B9A\u540E\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u628A\u5B83\u63A5\u5165\u4F60\u5DF2\u6709\u7684\u9762\u677F\u6216\u63A7\u5236\u7CFB\u7EDF\u3002"),N.slice(0,4)}return{buildNodeRecommendations:r,pushRecommendation:n}}function Si(t={}){let{getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:a}=t,{nodeTable:n,renderNodeAssetCell:r,renderNodeIdentityCell:l,renderNodePlacementCell:_,renderNodeStatusCell:S,renderNodeTableActions:N}=_i(t),{buildNodeRecommendations:k,pushRecommendation:L}=$i({getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:a});return{renderNodeStatusCell:S,renderNodeIdentityCell:l,renderNodePlacementCell:_,renderNodeAssetCell:r,renderNodeTableActions:N,pushRecommendation:L,buildNodeRecommendations:k,nodeTable:n}}function xi(t){let{assetModalTemplate:e,enrollModalTemplate:s,escapeHtml:a,getPlatformBaseUrl:n,manualModalTemplate:r,navGroups:l,platformSshStatusLabel:_,renderBootstrapCommandPair:S,shouldShowBootstrapHero:N,shouldShowProvisioningChips:k,tokenModalTemplate:L}=t,y={gauge:["M4.8 17.8a8.4 8.4 0 1 1 14.4 0","M12 13.2l3.4-4","M10.8 13.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0"],server:["M5.5 5.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z","M5.5 13.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z","M8 8h.01","M8 16h.01"],terminal:["M5 5.5h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z","m7.5 10 2.5 2.5-2.5 2.5","M13 15h4"],tasks:["M3.5 7h2.2l1.6-2.4L9.7 7","M13 6h7.5","M3.5 13h2.2l1.6-2.4L9.7 13","M13 12h7.5","M3.5 19h2.2l1.6-2.4L9.7 19","M13 18h7.5"],pulse:["M3 12.5h3.5L9 6l3.5 12L15 9.5l1.5 3H21"],key:["M11.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0","M10.6 10.6 19.8 19.8","M14.8 19.8 19.8 14.8"],users:["M8.8 4.6a3.3 3.3 0 1 1 0 6.6a3.3 3.3 0 1 1 0-6.6","M2.8 19.2a6 6 0 0 1 12 0","M15.8 5.6a3.3 3.3 0 0 1 0 4.6","M17.6 19.2a6 6 0 0 0-2.2-4.4"],sliders:["M4.5 7.5h15","M14 5v5","M4.5 12.5h15","M9 10v5","M4.5 17.5h15","M17 15v5"],send:["M20.5 3.5 3.9 10.1a.6.6 0 0 0 .05 1.12l6.5 2.3 2.3 6.5a.6.6 0 0 0 1.12.05z","M10.45 13.55 20.5 3.5"],user:["M15.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0","M4.8 20a7.2 7.2 0 0 1 14.4 0"],layers:["m12 3.8 8.4 4.1-8.4 4.1-8.4-4.1z","m3.6 12 8.4 4.1 8.4-4.1","m3.6 16.1 8.4 4.1 8.4-4.1"],network:["M8.6 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M20.2 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M14.4 17.2a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M7.4 9.4 10.8 15","M16.6 9.4 13.2 15","M9.2 6.8h6.2"],cloud:["M6.8 18.6a4.6 4.6 0 1 1 .9-9.1","M7.7 9.5a6.1 6.1 0 0 1 11.8 1.9","M19.5 11.4a3.6 3.6 0 0 1-.9 7.2","M6.8 18.6h11.8"],settings:["M12 8.8a3.2 3.2 0 1 1 0 6.4a3.2 3.2 0 1 1 0-6.4","M19.4 13.5a7.9 7.9 0 0 0 0-3l2-1.5-2-3.4-2.5 1a8 8 0 0 0-2.6-1.5L14 2.4h-4l-.4 2.7A8 8 0 0 0 7 6.6l-2.5-1-2 3.4 2 1.5a7.9 7.9 0 0 0 0 3l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 2.6 1.5l.4 2.7h4l.4-2.7a8 8 0 0 0 2.6-1.5l2.5 1 2-3.4z"]};function w(m){let h=y[m];return h?`<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${h.map(D=>`<path d="${D}"/>`).join("")}</svg>`:""}function E(m,h=l){return h.map(D=>`
        <div class="nav-group ${D.footer?"nav-group-footer":""}">
          ${D.label?`<div class="nav-label">${D.label}</div>`:""}
          <div class="nav-list">
            ${D.items.map(z=>`
                <a class="nav-item ${z.key===m?"active":""}" href="${z.href}">
                  ${w(z.icon)}
                  <span class="nav-text">${z.label}</span>
                  <span>${z.key==="nodes"?'<span id="nav-node-count">0</span>':""}</span>
                </a>
              `).join("")}
          </div>
        </div>
      `).join("")}function A(m,h){let D=E(h,l.filter(Q=>!Q.footer)),z=E(h,l.filter(Q=>Q.footer)),W=m.actions.map(Q=>{let X=Q.kind==="primary"?"button primary":"button",se=Q.id?` id="${Q.id}"`:"";return Q.href?`<a class="${X}" href="${Q.href}"${se}>${Q.label}</a>`:`<button class="${X}"${se}>${Q.label}</button>`}).join(""),J=N(),Y=k(),ee=['<div class="chip"><span>\u73AF\u5883</span><strong>\u672C\u5730\u63A7\u5236\u9762</strong></div>','<div class="chip"><span>\u63A7\u5236\u9762</span><strong id="service-state">\u5728\u7EBF</strong></div>','<div class="chip"><span>\u66F4\u65B0\u4E8E</span><strong id="data-updated-at">\u2014</strong></div>'];return Y&&(ee.push('<div class="chip"><span>\u6CE8\u518C\u4EE4\u724C</span><strong id="current-bootstrap-token">\u672A\u914D\u7F6E</strong></div>'),ee.push(`<div class="chip"><span>\u7EB3\u7BA1\u5730\u5740</span><strong id="current-bootstrap-base" title="${a(n())}">${a(n())}</strong></div>`)),ee.push(`<div class="chip"><span>SSH \u5BC6\u94A5</span><strong id="current-platform-ssh">${a(_())}</strong></div>`),`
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
          <div class="sidebar-nav-footer">${z}</div>
        </nav>
      </aside>
      <main class="content">
        <div class="topbar fade-up">
          <div class="topbar-left">${ee.join("")}</div>
          <div class="topbar-actions">
            <div class="topbar-actions-main">${W}</div>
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
          <h2>${m.title}</h2>
          ${m.subtitle?`<p>${m.subtitle}</p>`:""}
        </div>
        ${J?`<section class="page-hero fade-up">
          <span class="eyebrow">${m.title}</span>
          <h2>${m.title}</h2>
          <p>${m.subtitle}</p>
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
    ${L()}
  `}return{shellTemplate:A}}function wi(t={}){let{documentRef:e=document}=t;function s(l,_){l.dataset.escapeBound!=="1"&&(l.dataset.escapeBound="1",e.addEventListener("keydown",S=>{if(!l.classList.contains("open"))return;if(S.key==="Escape"){_();return}if(S.key!=="Tab")return;let N=[...l.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter(y=>y.getClientRects().length>0);if(N.length===0)return;let k=N[0],L=N[N.length-1];S.shiftKey&&e.activeElement===k?(S.preventDefault(),L.focus()):!S.shiftKey&&e.activeElement===L&&(S.preventDefault(),k.focus())}))}function a({modal:l,openButton:_,closeButton:S,form:N,resetButton:k,message:L,open:y,close:w}){_?.addEventListener("click",y),S.addEventListener("click",w),l.addEventListener("click",E=>{E.target===l&&w()}),k?.addEventListener("click",()=>{N.reset(),L.innerHTML=""})}function n({modal:l,closeButton:_,close:S,resetButton:N,fillForm:k}){_.onclick=S,l.onclick=L=>{L.target===l&&S()},N&&(N.onclick=k)}function r({openButton:l,onOpenCurrentNode:_,onOpenFromNodeId:S}){l&&(l.onclick=_),e.body?.dataset.assetModalTriggerBound!=="1"&&(e.body&&(e.body.dataset.assetModalTriggerBound="1"),e.addEventListener("click",N=>{let k=N.target instanceof Element?N.target.closest("[data-open-asset-modal]"):null;k&&S(k.getAttribute("data-open-asset-modal"))}))}return{bindAssetModalCoreEvents:n,bindAssetModalOpenTriggers:r,bindEscapeClose:s,bindManualModalEvents:a}}function ki(t={}){let{toNumberOrNull:e,findNodeById:s=()=>null}=t;function a(y){return y?.name||y?.hostname||y?.facts?.hostname||y?.id||null}function n({nodeId:y,fallbackLabel:w,fallbackRegion:E}){let A=String(y||"").trim()||null,m=A?s(A):null;return{relay_node_id:A,relay_label:a(m)||String(w||"").trim()||null,relay_region:m?ge(m.labels?.region,{scope:"region"}):ge(E,{scope:"region"})}}function r(y){return String(y||"").trim()||null}function l({externalHost:y,externalPort:w,internalHost:E,internalPort:A,fallback:m=null}){return!y||!w||!A?m:E&&E!==y?"nat":w===A?"direct":"nat"}function _(y){let w=String(y.get("access_mode")||"").trim()||"direct",E=r(y.get("entry_host")),A=e(y.get("entry_port")),m=r(y.get("business_internal_host")),h=e(y.get("business_internal_port")),D=l({externalHost:E,externalPort:A,internalHost:m,internalPort:h}),z=w==="relay"?n({nodeId:y.get("relay_node_id"),fallbackLabel:y.get("relay_label"),fallbackRegion:y.get("relay_region")}):null;return{access_mode:w,entry_region:ge(y.get("entry_region"),{scope:"entry"}),route_direction:r(y.get("route_direction")),entry_host:E,entry_port:A,internal_host:m,internal_port:h,topology:D,nat_mode:D==="nat"?"port_mapping":null,relay_node_id:z?.relay_node_id??null,relay_label:z?.relay_label??null,relay_region:z?.relay_region??null,route_note:String(y.get("route_note")||"").trim()||null}}function S(y){let w=String(y.get("management_access_mode")||"").trim()||"direct",E=r(y.get("management_ssh_host")),A=e(y.get("management_ssh_port")),m=r(y.get("management_internal_host")),h=e(y.get("management_internal_port")),D=l({externalHost:E,externalPort:A,internalHost:m,internalPort:h}),z=w==="relay"?n({nodeId:y.get("management_relay_node_id"),fallbackLabel:y.get("management_relay_label"),fallbackRegion:y.get("management_relay_region")}):null;return{access_mode:w,ssh_host:E,ssh_port:A,ssh_internal_host:m,ssh_internal_port:h,topology:D,relay_strategy:w==="relay"?String(y.get("management_relay_strategy")||"").trim()||"auto":null,relay_node_id:z?.relay_node_id??null,relay_label:z?.relay_label??null,relay_region:z?.relay_region??null,proxy_host:w==="relay"&&String(y.get("management_proxy_host")||"").trim()||null,proxy_port:w==="relay"?e(y.get("management_proxy_port")):null,proxy_user:w==="relay"&&String(y.get("management_proxy_user")||"").trim()||null,proxy_label:w==="relay"&&String(y.get("management_proxy_label")||"").trim()||null,ssh_user:String(y.get("management_ssh_user")||"").trim()||null,route_note:String(y.get("management_route_note")||"").trim()||null}}function N(y,{networking:w,management:E}){let A=r(y.get("service_listen_host")),m=e(y.get("service_listen_port"));return{management:{kind:"management",protocol:"ssh",host:E.ssh_host,port:E.ssh_port,external_host:E.ssh_host,external_port:E.ssh_port,internal_host:E.ssh_internal_host,internal_port:E.ssh_internal_port,topology:E.topology,ssh_user:E.ssh_user},business_ingress:{kind:"business_ingress",protocol:null,host:w.entry_host,port:w.entry_port,external_host:w.entry_host,external_port:w.entry_port,internal_host:w.internal_host,internal_port:w.internal_port,topology:w.topology},service_listen:{kind:"service_listen",protocol:null,host:m?A||"0.0.0.0":A,port:m,listen_host:m?A||"0.0.0.0":A,listen_port:m,internal_host:m?A||"0.0.0.0":A,internal_port:m,topology:"internal"}}}function k(y){let w=String(y.get("provider_id")||"").trim()||null,E=String(y.get("provider")||"").trim()||null,A=_(y),m=S(y),h=r(y.get("service_listen_host")),D=e(y.get("service_listen_port"));return{hostname:String(y.get("hostname")||"").trim(),provider_id:w,provider:E||null,region:ge(y.get("region"),{scope:"region"}),role:String(y.get("role")||"").trim()||null,public_ipv4:String(y.get("public_ipv4")||"").trim()||null,public_ipv6:String(y.get("public_ipv6")||"").trim()||null,private_ipv4:String(y.get("private_ipv4")||"").trim()||null,ssh_port:m.ssh_internal_port??m.ssh_port??22,memory_mb:e(y.get("memory_mb")),bandwidth_mbps:e(y.get("bandwidth_mbps")),traffic_quota_gb:e(y.get("traffic_quota_gb")),traffic_used_gb:e(y.get("traffic_used_gb")),expires_at:String(y.get("expires_at")||"").trim()||null,billing_cycle:String(y.get("billing_cycle")||"").trim()||null,billing_amount:e(y.get("billing_amount")),billing_currency:String(y.get("billing_currency")||"").trim()||null,amortization_months:e(y.get("amortization_months")),overage_price_per_gb:e(y.get("overage_price_per_gb")),extra_fixed_monthly_cost:e(y.get("extra_fixed_monthly_cost")),billing_started_at:String(y.get("billing_started_at")||"").trim()||null,auto_renew:y.get("auto_renew")==="on",cost_note:String(y.get("cost_note")||"").trim()||null,note:String(y.get("note")||"").trim()||null,service_listen_host:h,service_listen_port:D,os_name:"\u5F85\u8865\u5145",status:"active",networking:A,management:m,endpoints:N(y,{networking:A,management:m})}}function L(y){let w=String(y.get("provider_id")||"").trim()||null,E=_(y),A=S(y),m=r(y.get("service_listen_host")),h=e(y.get("service_listen_port"));return{...A.ssh_internal_port!==null?{ssh_port:A.ssh_internal_port}:{},provider_id:w,provider:String(y.get("provider")||"").trim()||null,region:ge(y.get("region"),{scope:"region"}),role:String(y.get("role")||"").trim()||null,public_ipv4:String(y.get("public_ipv4")||"").trim()||null,public_ipv6:String(y.get("public_ipv6")||"").trim()||null,private_ipv4:String(y.get("private_ipv4")||"").trim()||null,billing_cycle:String(y.get("billing_cycle")||"").trim()||null,billing_amount:e(y.get("billing_amount")),billing_currency:String(y.get("billing_currency")||"").trim()||null,amortization_months:e(y.get("amortization_months")),overage_price_per_gb:e(y.get("overage_price_per_gb")),extra_fixed_monthly_cost:e(y.get("extra_fixed_monthly_cost")),billing_started_at:String(y.get("billing_started_at")||"").trim()||null,expires_at:String(y.get("expires_at")||"").trim()||null,auto_renew:y.get("auto_renew")==="on",bandwidth_mbps:e(y.get("bandwidth_mbps")),traffic_quota_gb:e(y.get("traffic_quota_gb")),traffic_used_gb:e(y.get("traffic_used_gb")),cost_note:String(y.get("cost_note")||"").trim()||null,note:String(y.get("note")||"").trim()||null,service_listen_host:m,service_listen_port:h,networking:E,management:A,endpoints:N(y,{networking:E,management:A})}}return{buildAssetPayload:L,buildManualNodePayload:k,collectBusinessRoutePayload:_,collectManagementPayload:S}}var Ti=[["CNY","CNY \xB7 \u4EBA\u6C11\u5E01"],["USD","USD \xB7 \u7F8E\u5143"],["EUR","EUR \xB7 \u6B27\u5143"],["HKD","HKD \xB7 \u6E2F\u5E01"],["SGD","SGD \xB7 \u65B0\u52A0\u5761\u5143"],["JPY","JPY \xB7 \u65E5\u5143"],["KRW","KRW \xB7 \u97E9\u5143"],["BRL","BRL \xB7 \u5DF4\u897F\u96F7\u4E9A\u5C14"],["GBP","GBP \xB7 \u82F1\u9551"],["AUD","AUD \xB7 \u6FB3\u5143"],["CAD","CAD \xB7 \u52A0\u5143"],["MYR","MYR \xB7 \u9A6C\u6765\u897F\u4E9A\u6797\u5409\u7279"],["THB","THB \xB7 \u6CF0\u94E2"],["VND","VND \xB7 \u8D8A\u5357\u76FE"],["IDR","IDR \xB7 \u5370\u5C3C\u76FE"],["PHP","PHP \xB7 \u83F2\u5F8B\u5BBE\u6BD4\u7D22"],["INR","INR \xB7 \u5370\u5EA6\u5362\u6BD4"]];function ts(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function Ci(t){return String(t||"").trim().toUpperCase()}function ss(t="",e={}){let s=Ci(t),a=e.includeEmpty!==!1,n=String(e.emptyLabel||"\u672A\u586B\u5199"),r=new Set(Ti.map(([_])=>_)),l=s&&!r.has(s)?`<option value="${ts(s)}" selected>${ts(s)} \xB7 \u5F53\u524D\u503C</option>`:"";return`
    ${a?`<option value="">${ts(n)}</option>`:""}
    ${Ti.map(([_,S])=>`
          <option value="${ts(_)}"${s===_?" selected":""}>${ts(S)}</option>
        `).join("")}
    ${l}
  `}function Ei(t,e){if(!(t instanceof HTMLSelectElement))return;let s=Ci(e);if(!s){t.value="";return}if(![...t.options].some(n=>n.value===s)){let n=new Option(`${s} \xB7 \u5F53\u524D\u503C`,s,!0,!0);t.add(n)}t.value=s}var Ii=[["\u6708\u4ED8","\u6708\u4ED8"],["\u5B63\u4ED8","\u5B63\u4ED8"],["\u5E74\u4ED8","\u5E74\u4ED8"],["\u5468\u4ED8","\u5468\u4ED8"],["\u65E5\u4ED8","\u65E5\u4ED8"],["\u5C0F\u65F6\u4ED8","\u5C0F\u65F6\u4ED8"],["\u4E00\u6B21\u6027","\u4E00\u6B21\u6027"]];function ns(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function ta(t="",e={}){let s=String(t||"").trim(),a=String(e.emptyLabel||"\u672A\u586B\u5199"),n=e.includeEmpty!==!1,r=new Set(Ii.map(([_])=>_)),l=s&&!r.has(s)?`<option value="${ns(s)}" selected>${ns(s)} \xB7 \u5F53\u524D\u503C</option>`:"";return`
    ${n?`<option value="">${ns(a)}</option>`:""}
    ${Ii.map(([_,S])=>`
          <option value="${ns(_)}"${s===_?" selected":""}>${ns(S)}</option>
        `).join("")}
    ${l}
  `}function Li(){function t(){return`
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
                  ${ta()}
                </select>
              </div>
              <div class="field">
                <label for="manual-billing-amount">\u8D26\u5355\u91D1\u989D</label>
                <input id="manual-billing-amount" name="billing_amount" type="number" min="0" step="0.01" placeholder="\u4F8B\u5982 12.5" />
              </div>
              <div class="field">
                <label for="manual-billing-currency">\u5E01\u79CD</label>
                <select id="manual-billing-currency" name="billing_currency">
                  ${ss("CNY")}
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
                  ${ta()}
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
                  ${ss()}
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
    `}return{assetModalTemplate:e,manualModalTemplate:t}}function Pi(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,formatDateInput:r,getCurrentNode:l,getNodeDisplayName:_,page:S,refreshRuntimeData:N,renderCurrentContent:k,toNumberOrNull:L,upsertNode:y}=t,{assetModalTemplate:w,manualModalTemplate:E}=Li(),{bindLocationAutocomplete:A}=er({documentRef:s}),{buildAssetPayload:m,buildManualNodePayload:h}=ki({findNodeById:i=>e.nodes.find(d=>d.id===i)||null,toNumberOrNull:L}),{bindAssetModalCoreEvents:D,bindAssetModalOpenTriggers:z,bindEscapeClose:W,bindManualModalEvents:J}=wi({documentRef:s});function Y(i=null){e.assetEditor.targetNodeId=i||null}function ee(i=null){let d=String(i||"").trim(),f=['<option value="">\u672A\u7ED1\u5B9A\u5382\u5546\u53F0\u8D26</option>',...e.providers.map(u=>{let P=String(u.id||""),V=P===d?" selected":"",K=u.account_name?`${u.name||u.id} \xB7 ${u.account_name}`:u.name||u.id;return`<option value="${a(P)}"${V}>${a(K)}</option>`})];return d&&!e.providers.some(u=>String(u.id||"")===d)&&f.push(`<option value="${a(d)}" selected>${a(`${d} \xB7 \u5F53\u524D\u53F0\u8D26\u5DF2\u4E0D\u5B58\u5728`)}</option>`),f.join("")}function Q(i,d){if(!i||!d)return;let f=e.providers.find(u=>u.id===i.value);if(f){d.value=f.name||"",d.readOnly=!0,d.dataset.lockedByProvider="1";return}d.dataset.lockedByProvider==="1"&&(d.value=""),d.readOnly=!1,delete d.dataset.lockedByProvider}function X(i,d,f){i&&(i.value=ge(d,{scope:f})||String(d||"").trim()||"")}function se(i=null,d={}){let f=String(i||"").trim(),u=String(d.excludeNodeId||"").trim(),P=d.placeholder||"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8282\u70B9",V=[...e.nodes].filter(K=>String(K?.id||"")!==u).sort((K,F)=>_(K).localeCompare(_(F),"zh-Hans-CN"));return[`<option value="">${a(P)}</option>`,...V.map(K=>{let F=String(K?.id||""),x=F===f?" selected":"",I=Se(K?.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0\u56FD\u5BB6"}),H=`${_(K)} \xB7 ${I}`;return`<option value="${a(F)}"${x}>${a(H)}</option>`}),...f&&!V.some(K=>String(K?.id||"")===f)?[`<option value="${a(f)}" selected>${a(`${f} \xB7 \u5F53\u524D\u8282\u70B9\u53F0\u8D26\u91CC\u5DF2\u4E0D\u5B58\u5728`)}</option>`]:[]].join("")}function U(i,d={}){if(!i)return;let f=d.businessModeSelector?i.querySelector(d.businessModeSelector):null,u=d.managementModeSelector?i.querySelector(d.managementModeSelector):null;i.querySelectorAll("[data-business-relay-field]").forEach(P=>{P.hidden=f?f.value!=="relay":!1}),i.querySelectorAll("[data-management-relay-field]").forEach(P=>{P.hidden=u?u.value!=="relay":!1})}function $(i={}){let d=L(i.managementPort),f=L(i.managementInternalPort);return!!(String(i.businessMode||"").trim()==="relay"||String(i.managementMode||"").trim()==="relay"||String(i.proxyHost||"").trim()||String(i.routeDirection||"").trim()||String(i.entryHost||"").trim()||String(i.entryPort||"").trim()||String(i.businessInternalHost||"").trim()||String(i.businessInternalPort||"").trim()||String(i.serviceListenHost||"").trim()||String(i.serviceListenPort||"").trim()||String(i.managementHost||"").trim()||d!==null&&d!==22||String(i.managementInternalHost||"").trim()||f!==null&&f!==22)}function B(i,d){let f=s.getElementById(i);f&&(f.value=d??"")}function p(i={}){return i.external_host||i.host||""}function o(i={}){return i.external_port??i.port??null}function c(i={}){return i.internal_host||""}function v(i={}){return i.internal_port??null}function g(i={}){return i.listen_host||i.host||i.internal_host||""}function C(i={}){return i.listen_port??i.port??i.internal_port??null}function T(i,d,f=[]){if(!i||typeof d!="function")return;let u=()=>{$(d())&&(i.open=!0)};f.forEach(P=>{P?.addEventListener("input",u),P?.addEventListener("change",u)})}function j(i=e.nodes){let d=e.assetEditor.targetNodeId;if(d){let f=i.find(u=>u.id===d);if(f)return f}return l(i)}function R(){let i=s.getElementById("manual-modal"),d=s.getElementById("open-manual-modal"),f=s.getElementById("close-manual-modal"),u=s.getElementById("manual-node-form"),P=s.getElementById("manual-reset"),V=s.getElementById("manual-message"),K=s.getElementById("manual-provider-id"),F=s.getElementById("manual-provider"),x=s.getElementById("manual-region"),I=s.getElementById("manual-entry-region"),H=s.getElementById("manual-relay-node-id"),M=s.getElementById("manual-management-relay-node-id"),b=s.getElementById("manual-access-mode"),q=s.getElementById("manual-management-access-mode"),Z=s.getElementById("manual-route-direction"),ae=s.getElementById("manual-entry-host"),ne=s.getElementById("manual-entry-port"),G=s.getElementById("manual-business-internal-host"),le=s.getElementById("manual-business-internal-port"),ue=s.getElementById("manual-service-listen-host"),me=s.getElementById("manual-service-listen-port"),be=s.getElementById("manual-management-ssh-host"),de=s.getElementById("manual-management-ssh-port"),ye=s.getElementById("manual-management-internal-host"),qe=s.getElementById("manual-management-internal-port"),he=s.getElementById("manual-management-proxy-host"),_e=s.getElementById("manual-routing-advanced");if(!i||!f||!u||!V||i.dataset.bound==="1")return;i.dataset.bound="1";let fe=()=>({businessMode:b?.value,managementMode:q?.value,proxyHost:he?.value,routeDirection:Z?.value,entryHost:ae?.value,entryPort:ne?.value,businessInternalHost:G?.value,businessInternalPort:le?.value,serviceListenHost:ue?.value,serviceListenPort:me?.value,managementHost:be?.value,managementPort:de?.value,managementInternalHost:ye?.value,managementInternalPort:qe?.value}),He=()=>{K&&(K.innerHTML=ee(K.value||null)),X(x,x?.value,"region"),X(I,I?.value,"entry"),H&&(H.innerHTML=se(H.value||null,{placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9"})),M&&(M.innerHTML=se(M.value||null,{placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F"})),Q(K,F),U(u,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),_e&&(_e.open=$(fe()))},Ue=()=>{He(),i.classList.add("open"),f.focus()},Ae=()=>{i.classList.remove("open"),d?.focus()};J({modal:i,openButton:d,closeButton:f,form:u,resetButton:P,message:V,open:Ue,close:Ae}),A(i),K?.addEventListener("change",()=>{Q(K,F)}),b?.addEventListener("change",()=>{U(u,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),_e&&$(fe())&&(_e.open=!0)}),q?.addEventListener("change",()=>{U(u,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),_e&&$(fe())&&(_e.open=!0)}),he?.addEventListener("input",()=>{_e&&$(fe())&&(_e.open=!0)}),T(_e,fe,[Z,ae,ne,G,le,ue,me,be,de,ye,qe,he]),P?.addEventListener("click",()=>{setTimeout(He,0)}),u.addEventListener("submit",async Je=>{Je.preventDefault(),V.innerHTML="";let re=new FormData(u),we=h(re);try{let Me=await n("/api/v1/nodes/manual",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(we)}),je=await Me.json();if(!Me.ok)throw new Error(je.details?.join("\uFF0C")||je.message||"\u4FDD\u5B58\u5931\u8D25");y(je.node),await N?.(),k(),V.innerHTML='<div class="message success">\u8282\u70B9\u5DF2\u5F55\u5165\u6210\u529F\uFF0C\u5217\u8868\u5DF2\u66F4\u65B0\u3002</div>',setTimeout(()=>{u.reset(),V.innerHTML="",Ae()},600)}catch(Me){V.innerHTML=`<div class="message error">${Me instanceof Error?Me.message:"\u4FDD\u5B58\u5931\u8D25"}</div>`}}),W(i,Ae)}function O(){let i=s.getElementById("asset-modal"),d=s.getElementById("open-asset-modal"),f=s.getElementById("close-asset-modal"),u=s.getElementById("asset-form"),P=s.getElementById("asset-reset"),V=s.getElementById("asset-message"),K=s.getElementById("asset-node-summary"),F=s.getElementById("asset-provider-id"),x=s.getElementById("asset-provider"),I=s.getElementById("asset-region"),H=s.getElementById("asset-entry-region"),M=s.getElementById("asset-relay-node-id"),b=s.getElementById("asset-management-relay-node-id"),q=s.getElementById("asset-access-mode"),Z=s.getElementById("asset-management-access-mode"),ae=s.getElementById("asset-route-direction"),ne=s.getElementById("asset-entry-host"),G=s.getElementById("asset-entry-port"),le=s.getElementById("asset-business-internal-host"),ue=s.getElementById("asset-business-internal-port"),me=s.getElementById("asset-service-listen-host"),be=s.getElementById("asset-service-listen-port"),de=s.getElementById("asset-management-ssh-host"),ye=s.getElementById("asset-management-ssh-port"),qe=s.getElementById("asset-management-internal-host"),he=s.getElementById("asset-management-internal-port"),_e=s.getElementById("asset-management-proxy-host"),fe=s.getElementById("asset-routing-advanced");if(!i||!f||!u||!V)return;let He=()=>({businessMode:q?.value,managementMode:Z?.value,proxyHost:_e?.value,routeDirection:ae?.value,entryHost:ne?.value,entryPort:G?.value,businessInternalHost:le?.value,businessInternalPort:ue?.value,serviceListenHost:me?.value,serviceListenPort:be?.value,managementHost:de?.value,managementPort:ye?.value,managementInternalHost:qe?.value,managementInternalPort:he?.value}),Ue=()=>{let re=j(e.nodes);if(!re){K&&(K.textContent="\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A-");return}let we=re.endpoints?.management||{},Me=re.endpoints?.business_ingress||{},je=re.endpoints?.service_listen||{},dt=p(we)||re.management?.ssh_host||re.ssh_host||"",ze=o(we)??re.management?.ssh_port??re.ssh_port??re.facts?.ssh_port??22,Ve=c(we)||re.management?.ssh_internal_host||re.management?.internal_ssh_host||re.management?.internal_host||"",$t=v(we)??re.management?.ssh_internal_port??re.management?.internal_ssh_port??re.management?.internal_port??"",ct=p(Me)||re.networking?.entry_host||"",St=o(Me)??re.networking?.entry_port??"",Dt=c(Me)||re.networking?.internal_host||"",Ht=v(Me)??re.networking?.internal_port??"",Ke=g(je),xt=C(je);K&&(K.textContent=`\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A${_(re)} \xB7 ${re.id}`),F&&(F.innerHTML=ee(re.provider_id||null)),X(I,re.labels?.region,"region"),X(H,re.networking?.entry_region,"entry"),M&&(M.innerHTML=se(re.networking?.relay_node_id||null,{excludeNodeId:re.id,placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9"})),b&&(b.innerHTML=se(re.management?.relay_node_id||null,{excludeNodeId:re.id,placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F"})),s.getElementById("asset-provider").value=re.labels?.provider||"",s.getElementById("asset-role").value=re.labels?.role||"",s.getElementById("asset-public-ip").value=re.facts?.public_ipv4||"",s.getElementById("asset-public-ipv6").value=re.facts?.public_ipv6||"",s.getElementById("asset-private-ip").value=re.facts?.private_ipv4||"",s.getElementById("asset-billing").value=re.commercial?.billing_cycle||"",s.getElementById("asset-billing-amount").value=re.commercial?.billing_amount??"",Ei(s.getElementById("asset-billing-currency"),re.commercial?.billing_currency||""),s.getElementById("asset-amortization-months").value=re.commercial?.amortization_months??"",s.getElementById("asset-overage-price").value=re.commercial?.overage_price_per_gb??"",s.getElementById("asset-extra-fixed-cost").value=re.commercial?.extra_fixed_monthly_cost??"",s.getElementById("asset-billing-started-at").value=r(re.commercial?.billing_started_at),s.getElementById("asset-expire").value=r(re.commercial?.expires_at),s.getElementById("asset-access-mode").value=re.networking?.access_mode||"direct",B("asset-route-direction",re.networking?.route_direction||""),B("asset-entry-host",ct),B("asset-entry-port",St),B("asset-business-internal-host",Dt),B("asset-business-internal-port",Ht),B("asset-service-listen-host",Ke),B("asset-service-listen-port",xt),B("asset-management-ssh-host",dt),B("asset-management-ssh-port",ze),s.getElementById("asset-management-access-mode").value=re.management?.access_mode||"direct",s.getElementById("asset-management-ssh-user").value=re.management?.ssh_user||"",B("asset-management-internal-host",Ve),B("asset-management-internal-port",$t),s.getElementById("asset-management-relay-strategy").value=re.management?.relay_strategy||"auto",s.getElementById("asset-management-proxy-host").value=re.management?.proxy_host||"",s.getElementById("asset-management-proxy-port").value=re.management?.proxy_port??"",s.getElementById("asset-management-proxy-user").value=re.management?.proxy_user||"",s.getElementById("asset-management-proxy-label").value=re.management?.proxy_label||"",s.getElementById("asset-auto-renew").checked=!!re.commercial?.auto_renew,s.getElementById("asset-bandwidth").value=re.commercial?.bandwidth_mbps??"",s.getElementById("asset-traffic-quota").value=re.commercial?.traffic_quota_gb??"",s.getElementById("asset-traffic-used").value=re.commercial?.traffic_used_gb??"",s.getElementById("asset-route-note").value=re.networking?.route_note||"",s.getElementById("asset-management-route-note").value=re.management?.route_note||"",s.getElementById("asset-cost-note").value=re.commercial?.cost_note||"",s.getElementById("asset-note").value=re.commercial?.note||"",Q(F,x),U(u,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&(fe.open=$(He()))},Ae=()=>{Ue(),V.innerHTML="",i.classList.add("open")},Je=()=>{i.classList.remove("open"),S!=="node-detail"&&Y(null)};i.dataset.coreBound!=="1"&&(i.dataset.coreBound="1",A(i),F?.addEventListener("change",()=>{Q(F,x)}),q?.addEventListener("change",()=>{U(u,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&$(He())&&(fe.open=!0)}),Z?.addEventListener("change",()=>{U(u,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&$(He())&&(fe.open=!0)}),_e?.addEventListener("input",()=>{fe&&$(He())&&(fe.open=!0)}),T(fe,He,[ae,ne,G,le,ue,me,be,de,ye,qe,he,_e]),P?.addEventListener("click",()=>{setTimeout(Ue,0)}),D({modal:i,closeButton:f,close:Je,resetButton:P,fillForm:Ue}),u.onsubmit=async re=>{re.preventDefault(),V.innerHTML="";let we=u.querySelector('button[type="submit"]');if(we?.dataset.submitting==="true")return;let Me=new FormData(u),je=j(e.nodes);if(!je){V.innerHTML='<div class="message error">\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u3002</div>';return}let dt=m(Me);we&&(we.dataset.submitting="true",we.disabled=!0);try{let ze=await n(`/api/v1/nodes/${encodeURIComponent(je.id)}/assets`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(dt)}),Ve=await ze.json();if(!ze.ok)throw new Error(Ve.details?.join("\uFF0C")||Ve.message||"\u4FDD\u5B58\u5931\u8D25");y(Ve.node),await N?.(),k(),V.innerHTML='<div class="message success">\u8D44\u4EA7\u4FE1\u606F\u5DF2\u66F4\u65B0\u3002</div>',setTimeout(()=>{V.innerHTML="",Je()},500)}catch(ze){V.innerHTML=`<div class="message error">${ze instanceof Error?ze.message:"\u4FDD\u5B58\u5931\u8D25"}</div>`}finally{we&&(delete we.dataset.submitting,we.disabled=!1)}},W(i,Je)),z({openButton:d,onOpenCurrentNode:()=>{let re=l(e.nodes);Y(re?.id||null),Ae()},onOpenFromNodeId:re=>{Y(re),Ae()}})}return{assetModalTemplate:w,manualModalTemplate:E,setupAssetModal:O,setupManualModal:R}}function Ni(t={}){let{getPlatformSshKeyState:e}=t;function s(_=e()){let S=typeof _=="string"?_:_?.status;return S==="ready"?"active":S==="partial"?"degraded":S==="invalid"?"failed":"new"}function a(_=e()){let S=typeof _=="string"?_:_?.status;return S==="ready"?"\u5DF2\u5C31\u7EEA":S==="partial"?"\u7F3A\u5C11\u516C\u94A5":S==="invalid"?"\u79C1\u94A5\u5F02\u5E38":"\u5F85\u751F\u6210"}function n(_=e()){let S=typeof _=="string"?_:_?.source;return S==="env"?"\u73AF\u5883\u53D8\u91CF":S==="managed"?"\u5E73\u53F0\u6258\u7BA1":"\u5C1A\u672A\u914D\u7F6E"}function r(_=e()){return _?.bootstrap_ready?"\u53EF\u81EA\u52A8\u5199\u5165 authorized_keys":_?.available?"\u79C1\u94A5\u53EF\u7528\uFF0C\u4F46\u6682\u65F6\u4E0D\u80FD\u81EA\u52A8\u6CE8\u5165\u516C\u94A5":"\u5C1A\u4E0D\u80FD\u81EA\u52A8\u6CE8\u5165"}function l(_=e()){let S=String(_?.public_key||"").trim();return S?S.length>110?`${S.slice(0,108)}...`:S:"\u5F53\u524D\u8FD8\u6CA1\u6709\u5E73\u53F0\u516C\u94A5"}return{formatPlatformPublicKeyPreview:l,formatPlatformSshBootstrapState:r,formatPlatformSshSource:n,platformSshStatusClass:s,platformSshStatusLabel:a}}function Ai(t={}){let{escapeHtml:e,getBootstrapScriptUrl:s,getPlatformBaseUrl:a,getPrimaryBootstrapToken:n,shellQuote:r}=t;function l(){return'command -v apk >/dev/null 2>&1 && { apk update && apk add --no-cache curl openssh ca-certificates; } || echo "\u5F53\u524D\u4E0D\u662F Alpine\uFF0C\u6216 apk \u4E0D\u53EF\u7528" >&2; ssh-keygen -A >/dev/null 2>&1 || true; rc-update add sshd default >/dev/null 2>&1 || true; rc-service sshd start >/dev/null 2>&1 || /usr/sbin/sshd >/dev/null 2>&1 || true'}function _(){return"command -v apk >/dev/null 2>&1 && [ -f /etc/apk/repositories ] && [ ! -f /etc/apk/repositories.airport.bak ] && cp /etc/apk/repositories /etc/apk/repositories.airport.bak 2>/dev/null || true; command -v apk >/dev/null 2>&1 && [ -f /etc/apk/repositories ] && sed -i 's#https\\?://[^ ]*alpinelinux\\.org/alpine#https://mirrors.aliyun.com/alpine#g' /etc/apk/repositories || true"}function S(y=null,w={}){let E=N(y,w);if(!E)return"# \u8BF7\u5148\u521B\u5EFA\u4E00\u4E2A\u53EF\u7528\u7684\u6CE8\u518C\u4EE4\u724C";let A=r(E);return`if command -v curl >/dev/null 2>&1; then curl -fsSL ${A} | sh; elif command -v wget >/dev/null 2>&1; then wget -qO- ${A} | sh; else echo "\u8BF7\u5148\u5B89\u88C5 curl \u6216 wget \u540E\u518D\u6267\u884C\u63A5\u7BA1" >&2; fi`}function N(y=null,w={}){let E=y||n()?.token||"";if(!E)return"";let A=w.sshPort||"22",m=String(w.hostname||"").trim(),h=String(w.publicIpv4||"").trim(),D=String(w.provider||"").trim(),z=String(w.region||"").trim(),W=new URL("/bootstrap/enroll.sh",`${a()}/`);return W.searchParams.set("token",E),W.searchParams.set("ssh_port",A),m&&W.searchParams.set("hostname",m),h&&W.searchParams.set("public_ipv4",h),D&&W.searchParams.set("provider",D),z&&W.searchParams.set("region",z),W.toString()}function k(y=null){let w=_(),E=l(),A=S(y);return`# \u6B65\u9AA4 1\uFF1A\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90
${w}

# \u6B65\u9AA4 2\uFF1A\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6
${E}

# \u6B65\u9AA4 3\uFF1A\u6267\u884C\u4E00\u952E\u63A5\u7BA1
${A}`}function L(y=null,w={}){let E=_(),A=l(),m=S(y),h=w.compact?"bootstrap-command-pair bootstrap-command-pair-compact":"bootstrap-command-pair",D=w.mirrorId?` id="${w.mirrorId}"`:"",z=w.prepareId?` id="${w.prepareId}"`:"",W=w.enrollId?` id="${w.enrollId}"`:"";if(w.singleScript)return`
      <div class="${h}">
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${w.enrollLabel||"\u4E00\u952E"}</span>
            <strong>${w.enrollTitle||"\u6267\u884C\u7EB3\u7BA1\u811A\u672C"}</strong>
            <span>${w.enrollHint||"\u590D\u5236\u5230\u65B0\u8BBE\u5907 root shell \u4E2D\u6267\u884C\u5373\u53EF\u3002"}</span>
          </div>
          <div class="command-box"><code${W}>${e(m)}</code></div>
        </div>
      </div>
    `;let J=w.mirrorLabel||"\u6B65\u9AA4 1",Y=w.mirrorTitle||"\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",ee=w.mirrorHint||"\u56FD\u5185 Alpine \u8282\u70B9\u5EFA\u8BAE\u5148\u5207\u5230\u963F\u91CC\u4E91\u955C\u50CF\u3002",Q=w.prepareLabel||"\u6B65\u9AA4 2",X=w.prepareTitle||"\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",se=w.prepareHint||"\u8865\u9F50 curl\u3001openssh \u548C\u8BC1\u4E66\u540E\uFF0C\u518D\u7EE7\u7EED\u63A5\u7BA1\u3002",U=w.enrollLabel||"\u6B65\u9AA4 3",$=w.enrollTitle||"\u6267\u884C\u4E00\u952E\u63A5\u7BA1\u811A\u672C",B=w.enrollHint||"\u524D\u4E24\u6B65\u5B8C\u6210\u540E\uFF0C\u518D\u6267\u884C\u771F\u6B63\u7684\u6CE8\u518C\u63A5\u7BA1\u3002";return`
      <div class="${h}">
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${J}</span>
            <strong>${Y}</strong>
            <span>${ee}</span>
          </div>
          <div class="command-box"><code${D}>${e(E)}</code></div>
        </div>
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${Q}</span>
            <strong>${X}</strong>
            <span>${se}</span>
          </div>
          <div class="command-box"><code${z}>${e(A)}</code></div>
        </div>
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${U}</span>
            <strong>${$}</strong>
            <span>${B}</span>
          </div>
          <div class="command-box"><code${W}>${e(m)}</code></div>
        </div>
      </div>
    `}return{getBootstrapCommand:k,getBootstrapEnrollCommand:S,getBootstrapEnrollScriptUrl:N,getBootstrapMirrorCommand:_,getBootstrapPrepareCommand:l,renderBootstrapCommandPair:L}}function Mi(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,getBootstrapScriptUrl:r,getPlatformBaseUrl:l,getPlatformSshKeyState:_,getPrimaryBootstrapToken:S,navigatorRef:N=navigator,page:k,renderCurrentContent:L,shellQuote:y,toNumberOrNull:w,upsertBootstrapToken:E,windowRef:A=window}=t,{getBootstrapCommand:m,getBootstrapEnrollCommand:h,getBootstrapMirrorCommand:D,getBootstrapPrepareCommand:z,renderBootstrapCommandPair:W}=Ai({escapeHtml:a,getBootstrapScriptUrl:r,getPlatformBaseUrl:l,getPrimaryBootstrapToken:S,shellQuote:y}),{formatPlatformPublicKeyPreview:J,formatPlatformSshBootstrapState:Y,formatPlatformSshSource:ee,platformSshStatusClass:Q,platformSshStatusLabel:X}=Ni({getPlatformSshKeyState:_});function se(){let C=S(),T=l(),j=_(),R=D(),O=h(),i=z();s.querySelectorAll("#bootstrap-command-mirror, #bootstrap-command-inline-mirror, #modal-command-mirror").forEach(P=>{P.textContent=R}),s.querySelectorAll("#bootstrap-command-prepare, #bootstrap-command-inline-prepare, #modal-command-prepare").forEach(P=>{P.textContent=i}),s.querySelectorAll("#bootstrap-command-enroll, #bootstrap-command-inline-enroll, #modal-command-enroll").forEach(P=>{P.textContent=O});let d=s.getElementById("current-bootstrap-token");d&&(d.textContent=C?C.label||C.id:"\u672A\u914D\u7F6E");let f=s.getElementById("current-bootstrap-base");f&&(f.textContent=T);let u=s.getElementById("current-platform-ssh");u&&(u.textContent=X(j))}function U(C=k){return C==="nodes"}function $(C=k){return["nodes","tokens"].includes(C)}function B(){return`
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
                <div id="modal-bootstrap-commands">${W(null,{singleScript:!0,mirrorId:"modal-command-mirror",prepareId:"modal-command-prepare",enrollId:"modal-command-enroll",mirrorTitle:"\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",mirrorHint:"\u9002\u7528\u4E8E\u4E2D\u56FD\u5927\u9646\u7F51\u7EDC\u73AF\u5883\u7684 Alpine \u8282\u70B9\u3002",prepareTitle:"\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",prepareHint:"\u8865\u9F50 curl\u3001openssh \u548C\u8BC1\u4E66\u540E\u518D\u63A5\u7BA1\u3002",enrollTitle:"\u6267\u884C\u4E00\u952E\u63A5\u7BA1\u811A\u672C",enrollHint:"\u524D\u4E24\u6B65\u5B8C\u6210\u540E\uFF0C\u518D\u6267\u884C\u8FD9\u4E00\u6761\u3002"})}</div>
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
    `}function p(){return`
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
    `}async function o(C){return N.clipboard.writeText(C).then(()=>!0,()=>!1)}function c(C,T){C.dataset.escapeBound!=="1"&&(C.dataset.escapeBound="1",s.addEventListener("keydown",j=>{j.key==="Escape"&&T()}))}function v(){let C=s.getElementById("enroll-modal"),T=s.getElementById("open-enroll-modal"),j=s.getElementById("close-enroll-modal");if(!C||!j||C.dataset.bound==="1")return;C.dataset.bound="1";let R=()=>C.classList.add("open"),O=()=>C.classList.remove("open"),i=()=>({hostname:s.getElementById("bootstrap-option-hostname")?.value||"",publicIpv4:s.getElementById("bootstrap-option-public-ipv4")?.value||"",sshPort:s.getElementById("bootstrap-option-ssh-port")?.value||"22",provider:s.getElementById("bootstrap-option-provider")?.value||"",region:s.getElementById("bootstrap-option-region")?.value||""}),d=()=>{let f=s.getElementById("modal-command-enroll");f&&(f.textContent=h(null,i()))};T?.addEventListener("click",R),j.addEventListener("click",O),C.addEventListener("click",f=>{f.target===C&&O()}),s.getElementById("copy-prepare-command")?.addEventListener("click",async f=>{let u=await o(z());f.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u6B65\u9AA4 2":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-mirror-command")?.addEventListener("click",async f=>{let u=await o(D());f.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u6B65\u9AA4 1":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-enroll-command")?.addEventListener("click",async f=>{d();let u=await o(h(null,i()));f.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u4E00\u952E\u811A\u672C":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-full-bootstrap-command")?.addEventListener("click",async f=>{d();let u=["# \u6B65\u9AA4 1\uFF1A\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",D(),"","# \u6B65\u9AA4 2\uFF1A\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",z(),"","# \u6B65\u9AA4 3\uFF1A\u6267\u884C\u4E00\u952E\u63A5\u7BA1",h(null,i())].join(`
`),P=await o(u);f.currentTarget.textContent=P?"\u5DF2\u590D\u5236\u5B8C\u6574\u4E09\u6B65":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-script-url")?.addEventListener("click",async f=>{let u=await o(r());f.currentTarget.textContent=u?"\u5DF2\u590D\u5236\u5730\u5740":"\u590D\u5236\u5931\u8D25"}),c(C,O),s.querySelectorAll("#bootstrap-command-options input").forEach(f=>f.addEventListener("input",d)),d()}function g(){let C=s.getElementById("token-modal"),T=s.getElementById("open-token-modal"),j=s.getElementById("close-token-modal"),R=s.getElementById("token-form"),O=s.getElementById("token-reset"),i=s.getElementById("token-message");if(!C||!j||!R||!i||C.dataset.bound==="1")return;C.dataset.bound="1";let d=()=>{i.innerHTML=""},f=()=>C.classList.add("open"),u=()=>C.classList.remove("open");T?.addEventListener("click",f),j.addEventListener("click",u),C.addEventListener("click",P=>{P.target===C&&u()}),O?.addEventListener("click",()=>{R.reset(),d()}),R.addEventListener("submit",async P=>{P.preventDefault(),d();let V=new FormData(R),K={label:String(V.get("label")||"").trim(),expires_at:String(V.get("expires_at")||"").trim()||null,max_uses:w(V.get("max_uses")),note:String(V.get("note")||"").trim()||null};try{let F=await n("/api/v1/bootstrap-tokens",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(K)}),x=await F.json();if(!F.ok)throw new Error(x.details?.join("\uFF0C")||x.message||"\u521B\u5EFA\u5931\u8D25");e.tokenConsole.lastCreatedToken=x.token,E(x.token),L();let I=m(x.token.token);i.innerHTML=`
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
        `,s.getElementById("copy-created-bootstrap-command")?.addEventListener("click",async H=>{let M=await o(I);H.currentTarget.textContent=M?"\u5DF2\u590D\u5236\u63A5\u7BA1\u547D\u4EE4":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-created-token")?.addEventListener("click",async H=>{let M=await o(x.token.token||"");H.currentTarget.textContent=M?"\u5DF2\u590D\u5236\u4EE4\u724C":"\u590D\u5236\u5931\u8D25"}),oe(`\u6CE8\u518C\u4EE4\u724C\u5DF2\u521B\u5EFA\uFF1A${x.token.label||x.token.id}`,{tone:"ok"}),R.reset()}catch(F){let x=F instanceof Error?F.message:"\u521B\u5EFA\u5931\u8D25";i.innerHTML=`<div class="message error">${x}</div>`,oe(x,{tone:"danger"})}}),c(C,u)}return{enrollModalTemplate:B,formatPlatformPublicKeyPreview:J,formatPlatformSshBootstrapState:Y,formatPlatformSshSource:ee,getBootstrapCommand:m,getBootstrapEnrollCommand:h,getBootstrapMirrorCommand:D,getBootstrapPrepareCommand:z,platformSshStatusClass:Q,platformSshStatusLabel:X,refreshBootstrapCommandDom:se,renderBootstrapCommandPair:W,setupModal:v,setupTokenModal:g,shouldShowBootstrapHero:U,shouldShowProvisioningChips:$,tokenModalTemplate:p}}function Bi({daysUntil:t,escapeHtml:e,formatNodeConfiguration:s,formatPlatformSshBootstrapState:a,formatRelativeTime:n,getCostSummary:r,getCountryStats:l,getEffectiveTokenStatus:_,getNodeDisplayName:S,getProbeSchedulerState:N,getPlatformSshKeyState:k,getTokens:L,maskTokenValue:y,nodeDetailHref:w,nodeShellHref:E,nodeTable:A,platformSshStatusLabel:m,renderCountryDistribution:h,statusText:D}){let z=new Intl.DateTimeFormat("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});function W(o){let c=Date.parse(o??"");return Number.isFinite(c)?new Date(c):null}function J(o,c="\u672A\u5B89\u6392"){let v=W(o);return v?z.format(v):c}function Y(o){let c=Number(o);if(!Number.isFinite(c)||c<=0)return"\u6309\u8BA1\u5212";let v=Math.round(c/6e4);if(v<60)return`\u6BCF ${v} \u5206\u949F`;let g=Math.floor(v/60),C=v%60;return C>0?`\u6BCF ${g} \u5C0F\u65F6 ${C} \u5206`:`\u6BCF ${g} \u5C0F\u65F6`}function ee(o,c=60){let v=String(o||"").trim();return v?v.length>c?`${v.slice(0,Math.max(0,c-1))}\u2026`:v:""}function Q(){let o=typeof N=="function"?N()||{}:{},c=!!o.enabled,v=!!o.running,g=o.last_run_summary||null,C=Number(g?.total||0),T=Number(g?.success||0),j=Number(g?.failed||0),R=Number(o.batch_size||0),O=Y(o.interval_ms),i=R>0?`\u6BCF\u8F6E\u6700\u591A ${R} \u53F0`:"\u6BCF\u8F6E\u8986\u76D6\u5168\u90E8\u7B26\u5408\u6761\u4EF6\u8282\u70B9",d=c?v?"\u8FD0\u884C\u4E2D":"\u7A7A\u95F2":"\u5DF2\u5173\u95ED",f=c?v?"\u672C\u8F6E\u7ED3\u675F\u540E":o.next_run_at?n(o.next_run_at):"\u7B49\u5F85\u8C03\u5EA6":"\u672A\u5B89\u6392",u=c?v?"\u8C03\u5EA6\u5668\u6B63\u5728\u53D1\u8D77\u65B0\u4E00\u8F6E\u5DE1\u68C0":o.next_run_at?J(o.next_run_at):`${O} \xB7 ${i}`:"\u5173\u95ED\u540E\u4E0D\u4F1A\u81EA\u52A8\u53D1\u8D77\u5DE1\u68C0\u4EFB\u52A1",P="\u7B49\u5F85\u9996\u8F6E\u81EA\u52A8\u5DE1\u68C0",V=`${O} \xB7 ${i}`,K=c?"blue":"muted",F="\u6682\u65E0\u8BB0\u5F55",x=c?"\u542F\u7528\u540E\u4F1A\u81EA\u52A8\u8865\u9F50\u9996\u8F6E\u5DE1\u68C0":"\u5F53\u524D\u4E0D\u4F1A\u521B\u5EFA\u5468\u671F\u5DE1\u68C0\u4EFB\u52A1";c?v&&(P="\u672C\u8F6E\u81EA\u52A8\u5DE1\u68C0\u6267\u884C\u4E2D",V="\u63A7\u5236\u9762\u6B63\u5728\u6279\u91CF\u6821\u9A8C\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u4E0E relay \u4E0A\u6E38\u72B6\u6001",K="blue"):(P="\u81EA\u52A8\u5DE1\u68C0\u5DF2\u6682\u505C",V="\u76EE\u524D\u4EC5\u652F\u6301\u624B\u52A8\u590D\u63A2\u548C\u624B\u52A8\u4EFB\u52A1\u89E6\u53D1",F="\u6682\u505C\u4E2D",x="\u6062\u590D\u542F\u7528\u540E\u4F1A\u91CD\u65B0\u5B89\u6392\u4E0B\u4E00\u8F6E"),g&&(C===0?(F="0 \u53F0\u5F85\u5DE1\u68C0",x=o.last_finished_at?`${n(o.last_finished_at)} \u5B8C\u6210\uFF0C\u65E0\u7B26\u5408\u6761\u4EF6\u8282\u70B9`:"\u4E0A\u4E00\u8F6E\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u8282\u70B9",c&&!v&&(P="\u6700\u8FD1\u4E00\u8F6E\u65E0\u9700\u5DE1\u68C0",V="\u5F53\u524D\u8282\u70B9\u72B6\u6001\u6BD4\u8F83\u7A33\u5B9A\uFF0C\u8C03\u5EA6\u5668\u4ECD\u4F1A\u7EE7\u7EED\u6309\u8BA1\u5212\u6267\u884C",K="green")):(F=`${T} \u6210\u529F / ${j} \u5F02\u5E38`,x=o.last_finished_at?`${n(o.last_finished_at)} \u5B8C\u6210\uFF0C\u5171 ${C} \u53F0`:`\u6700\u8FD1\u4E00\u8F6E\u5171\u5DE1\u68C0 ${C} \u53F0`,j>0?(P="\u6700\u8FD1\u4E00\u8F6E\u53D1\u73B0\u5F02\u5E38\u8282\u70B9",V=`${T} \u53F0\u901A\u8FC7\uFF0C${j} \u53F0\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u7EE7\u7EED\u770B\u4EFB\u52A1\u4E2D\u5FC3\u660E\u7EC6`,K="yellow"):v||(P="\u6700\u8FD1\u4E00\u8F6E\u5DE1\u68C0\u6B63\u5E38",V=`${T} \u53F0\u5DF2\u5237\u65B0\u5065\u5EB7\u72B6\u6001\uFF0C\u4E0B\u4E00\u8F6E\u4F1A\u7EE7\u7EED\u6309\u8BA1\u5212\u6267\u884C`,K="green")));let I=ee(o.last_error);I&&(P="\u8C03\u5EA6\u5668\u6700\u8FD1\u4E00\u6B21\u6267\u884C\u51FA\u9519",V=I,K="yellow");let H=I||j>0?{label:I?"\u6700\u8FD1\u9519\u8BEF":"\u5F02\u5E38\u63D0\u793A",message:I||`\u4E0A\u4E00\u8F6E\u6709 ${j} \u53F0\u8282\u70B9\u63A2\u6D4B\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u5230\u4EFB\u52A1\u4E2D\u5FC3\u7EE7\u7EED\u6392\u67E5\u3002`}:null;return{badge:c?"\u5DF2\u542F\u7528":"\u5DF2\u5173\u95ED",badgeTone:c?"green":"muted",runningLabel:v?"\u8FD0\u884C\u4E2D":"\u5F85\u673A",runningTone:v?"blue":c?"green":"muted",stateLabel:d,headline:P,headlineNote:V,cardTone:K,resultValue:F,resultNote:x,nextRunLabel:f,nextRunNote:u,failedCount:j,statusNote:`${O} \xB7 ${i}`,errorBlock:H}}function X(o){return Se(o,{scope:"region",style:"compact",fallback:"-"})}function se(o){let c=o.reduce((u,P)=>{u.total+=1;let V=String(P.status||"new").toLowerCase();return V==="active"&&(u.active+=1),V==="new"&&(u.new+=1),(V==="degraded"||V==="failed")&&(u.risk+=1),u},{total:0,active:0,new:0,risk:0}),v=o.filter(u=>{let P=t(u.commercial?.expires_at);return P!=null&&P>=0&&P<=7}).length,g=Math.max(c.total,1),C=[{label:"\u8282\u70B9\u603B\u6570",value:c.total,foot:"\u5168\u90E8\u7EB3\u7BA1",ratio:100,tone:"var(--text)"},{label:"\u53EF\u7528\u8282\u70B9",value:c.active,foot:`${c.active}/${c.total} \u53EF\u7528`,ratio:Math.max(8,Math.round(c.active/g*100)),tone:"var(--green)"},{label:"\u5F02\u5E38\u8282\u70B9",value:c.risk,foot:c.risk>0?"\u8FDB\u5165\u4E0B\u65B9\u5F85\u5904\u7406\u961F\u5217":"\u6682\u65E0\u964D\u7EA7\u6216\u5931\u8D25",ratio:c.risk>0?Math.max(8,Math.round(c.risk/g*100)):0,tone:"var(--red)"},{label:"\u5373\u5C06\u5230\u671F",value:v,foot:"\u8FD1 7 \u5929\u7A97\u53E3",ratio:v>0?Math.max(8,Math.round(v/g*100)):0,tone:"var(--yellow)"}],T=typeof r=="function"?r()||{}:{},j=Number(T.cost_missing_node_count||0),R=u=>(Array.isArray(u)?u:[]).map(P=>`${P.currency} ${Number(P.amount).toFixed(2)}`).join(" / "),O={text:R(T.totals_by_currency),muted:!1};O.text||(O.text="\u5F85\u8865"),O.muted=O.text==="\u5F85\u8865";let i={text:R(T.idle_totals_by_currency),muted:!1};i.text||(i.text="\u5F85\u8865"),i.muted=i.text==="\u5F85\u8865";let d=R(T.expiring_7d_totals_by_currency),f=d?{text:d,muted:!1}:j>0?{text:"\u5F85\u8865",muted:!0}:{text:"0",muted:!0};return`
      <section class="metrics-grid fade-up">
        ${C.map(u=>`
              <article class="panel">
                <div class="panel-body">
                  <div class="stat-label">${u.label}</div>
                  <div class="stat-value${Number(u.value)===0?" is-muted":""}">${u.value}</div>
                  <div class="stat-rail"><span style="width:${u.ratio}%;background:${u.tone};"></span></div>
                  <div class="stat-foot">${u.foot}</div>
                </div>
              </article>
            `).join("")}
      </section>
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6708\u6210\u672C\u603B\u989D</div><div class="stat-value${O.muted?" is-muted":""}">${e(O.text)}</div><div class="stat-foot">\u8282\u70B9\u6708\u6210\u672C\u5B9E\u65F6\u6298\u7B97\uFF0C\u4E0D\u505A\u81EA\u52A8\u6C47\u7387\u6362\u7B97\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u95F2\u7F6E\u6210\u672C</div><div class="stat-value${i.muted?" is-muted":""}">${e(i.text)}</div><div class="stat-foot">\u5F53\u524D\u4E0D\u5728\u4EFB\u4F55\u6D3B\u8DC3\u53D1\u5E03\u91CC\u7684\u8282\u70B9\u6210\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">7 \u5929\u5185\u5230\u671F\u6210\u672C</div><div class="stat-value${f.muted?" is-muted":""}">${e(f.text)}</div><div class="stat-foot">\u9002\u5408\u63D0\u524D\u7EED\u8D39\u6216\u66FF\u6362\uFF0C\u907F\u514D\u7EBF\u8DEF\u4E2D\u65AD\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6210\u672C\u4FE1\u606F\u7F3A\u5931</div><div class="stat-value${j===0?" is-muted":""}">${String(j)}</div><div class="stat-foot">\u7F3A\u91D1\u989D\u3001\u7F3A\u5468\u671F\u6216\u7F3A\u8D85\u989D\u5355\u4EF7\u7684\u8282\u70B9\u6570\u91CF\u3002</div></div></article>
      </section>
    `}function U(o){let c=o.last_seen_at||o.registered_at,v=c?new Date(c):null;return v&&!Number.isNaN(v.getTime())?v.getTime():0}function $(o){let c=new Map,v=(g,C,T,j,R)=>{let O=c.get(g.id)||{node:g,priority:C,note:R,tags:[]},i=O.priority;O.priority=Math.max(O.priority,C),(!O.note||C>=i)&&(O.note=R),O.tags.some(d=>d.label===j)||O.tags.push({tone:T,label:j}),c.set(g.id,O)};return o.forEach(g=>{let C=String(g.status||"new").toLowerCase(),T=t(g.commercial?.expires_at),j=Number(g.health_score);C==="failed"?v(g,100,"red","\u521D\u59CB\u5316\u5931\u8D25","\u521D\u59CB\u5316\u6216\u63A5\u7BA1\u6D41\u7A0B\u5931\u8D25\uFF0C\u5EFA\u8BAE\u5148\u6253\u5F00 Web Shell \u6392\u67E5\u3002"):C==="degraded"?v(g,90,"red","\u964D\u7EA7","\u6700\u8FD1\u63A2\u6D4B\u6216\u94FE\u8DEF\u8868\u73B0\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u8282\u70B9\u8FDE\u901A\u6027\u3002"):C==="new"&&v(g,70,"blue","\u5F85\u521D\u59CB\u5316","\u8282\u70B9\u5DF2\u7ECF\u767B\u8BB0\uFF0C\u4F46\u57FA\u7840\u6A21\u677F\u548C\u521D\u59CB\u5316\u4EFB\u52A1\u8FD8\u6CA1\u6536\u53E3\u3002"),T!=null&&T<0?v(g,95,"red","\u5DF2\u8FC7\u671F","\u8D44\u4EA7\u8BB0\u5F55\u663E\u793A\u5DF2\u7ECF\u8FC7\u671F\uFF0C\u5EFA\u8BAE\u5C3D\u5FEB\u7EED\u8D39\u6216\u4E0B\u7EBF\u3002"):T!=null&&T<=7&&v(g,82,"yellow",`${T} \u5929\u5230\u671F`,"\u8FDB\u5165\u8FD1 7 \u5929\u7EED\u8D39\u7A97\u53E3\uFF0C\u5EFA\u8BAE\u63D0\u524D\u786E\u8BA4\u662F\u5426\u4FDD\u7559\u3002"),Number.isFinite(j)&&j<60&&v(g,80,j<40?"red":"yellow",`\u5065\u5EB7 ${Math.round(j)}`,"\u5065\u5EB7\u5206\u504F\u4F4E\uFF0C\u9002\u5408\u4F18\u5148\u590D\u63A2\u5E76\u786E\u8BA4\u4EE3\u7406\u53EF\u7528\u6027\u3002")}),[...c.values()].sort((g,C)=>C.priority-g.priority||U(C.node)-U(g.node)).slice(0,6)}function B(o,c,v,g=0){let C=k(),T=Q(),R=(Array.isArray(L?.())?L():[]).filter(P=>_(P)==="active"),O=R[0]||null,i=v[0]||null,d=v.filter(P=>P.relay>0).length,f=[{label:"\u63A5\u7BA1\u72B6\u6001",value:m(C),note:a(C),tone:C.status==="ready"?"green":"yellow"},{label:"\u6CE8\u518C\u4EE4\u724C",value:`${R.length} \u6761`,note:O?`\u4E3B\u4EE4\u724C ${y(O.token)}`:"\u672A\u914D\u7F6E",tone:R.length>0?"blue":"yellow"},{label:"\u8986\u76D6\u56FD\u5BB6",value:`${v.length}`,note:i?`TOP ${i.code} \xB7 ${i.total} \u53F0`:"\u6682\u65E0\u5206\u5E03",tone:"blue"},{label:"\u4E2D\u8F6C\u843D\u5730",value:`${d}`,note:d>0?"\u542B\u4E2D\u8F6C\u94FE\u8DEF":"\u5F53\u524D\u5168\u76F4\u8FDE",tone:d>0?"yellow":"green"}],u=C.status!=="ready";return`
      <section class="panel overview-control-panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u63A7\u5236\u6458\u8981</h3>
              <p>\u63A5\u7BA1\u80FD\u529B\u3001\u81EA\u52A8\u5DE1\u68C0\u4E0E\u56FD\u5BB6\u8986\u76D6\u4E00\u89C8\u3002</p>
            </div>
            <a class="table-action-pill" href="/nodes.html">\u8FDB\u5165\u8282\u70B9\u6E05\u5355</a>
          </div>
          <div class="overview-mini-grid">
            ${f.map(P=>`
                  <article class="overview-mini-card tone-${P.tone}">
                    <span class="overview-mini-label">${P.label}</span>
                    <strong class="overview-mini-value">${e(P.value)}</strong>
                    <span class="overview-mini-note">${e(P.note)}</span>
                  </article>
                `).join("")}
          </div>
          ${u?`
                <div class="overview-inline-alert">
                  <div>
                    <strong>\u5E73\u53F0 SSH \u8FD8\u6CA1\u5B8C\u5168\u5C31\u7EEA</strong>
                    <p>\u5148\u8865\u9F50\u5E73\u53F0\u5BC6\u94A5\u548C\u4EE4\u724C\uFF0C\u540E\u7EED\u81EA\u52A8\u6CE8\u518C\u8282\u70B9\u624D\u80FD\u7EE7\u7EED\u5B8C\u6210\u771F\u5B9E\u63A5\u7BA1\u3002</p>
                  </div>
                  <a class="table-action-primary" href="/tokens.html">\u53BB\u6CE8\u518C\u4EE4\u724C</a>
                </div>
              `:""}
          <div class="overview-summary-section overview-probe-section">
            <div class="overview-summary-section-head">
              <strong>\u81EA\u52A8\u5DE1\u68C0</strong>
            </div>
            <article class="overview-probe-card tone-${T.cardTone}">
              <div class="overview-probe-topline">
                <div class="overview-probe-copy">
                  <strong>${e(T.headline)}</strong>
                  <p>${e(T.headlineNote)}</p>
                </div>
                <div class="overview-probe-badges">
                  <span class="overview-probe-badge tone-${T.badgeTone}">${e(T.badge)}</span>
                  ${T.failedCount>0?'<a class="table-action-pill" href="/tasks.html">\u53BB\u4EFB\u52A1\u4E2D\u5FC3</a>':""}
                </div>
              </div>
              <div class="overview-probe-metrics">
                <div class="overview-probe-metric">
                  <span>\u5F53\u524D\u72B6\u6001</span>
                  <strong>${e(T.stateLabel)}</strong>
                  <small>${e(T.statusNote)}</small>
                </div>
                <div class="overview-probe-metric">
                  <span>\u6700\u8FD1\u4E00\u8F6E</span>
                  <strong>${e(T.resultValue)}</strong>
                  <small>${e(T.resultNote)}</small>
                </div>
                <div class="overview-probe-metric">
                  <span>\u4E0B\u4E00\u8F6E</span>
                  <strong>${e(T.nextRunLabel)}</strong>
                  <small>${e(T.nextRunNote)}</small>
                </div>
              </div>
              ${T.errorBlock?`
                    <div class="overview-probe-error">
                      <span>${e(T.errorBlock.label)}</span>
                      <strong>${e(T.errorBlock.message)}</strong>
                    </div>
                  `:""}
            </article>
          </div>
          <div class="overview-summary-section">
            <div class="overview-summary-section-head">
              <strong>\u56FD\u5BB6\u8986\u76D6</strong>
              <span>${v.length} \u4E2A\u56FD\u5BB6${g>0?` \xB7 \u672A\u8BC6\u522B ${g} \u4E2A`:""}</span>
            </div>
            <div class="overview-country-list">
              ${h(o,{compact:!0,limit:5})}
            </div>
          </div>
        </div>
      </section>
    `}function p(o){let c=[...o].sort((i,d)=>U(d)-U(i)),{mapped:v,unmappedCount:g}=Nt(l(o)),C=c.slice(0,6),T=$(o),j=C.length>0?A(C,{variant:"preview",showPlacement:!1}):'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\uFF0C\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002</div>',R=T.length>0?`
          <div class="overview-attention-list">
            ${T.map(i=>{let d=i.node,f=[d.labels?.provider||"\u672A\u6807\u8BB0",X(d.labels?.region),s(d)].filter(Boolean);return`
                  <div class="overview-attention-item">
                    <div class="overview-attention-main">
                      <div class="overview-attention-head">
                        <a class="node-name" href="${w(d.id)}">${e(S(d))}</a>
                        <span class="tiny">${D(d.status)}</span>
                      </div>
                      <p class="overview-attention-meta">${e(f.join(" / "))}</p>
                      <p class="overview-attention-note">${e(i.note)}</p>
                      <div class="overview-attention-foot">
                        <div class="overview-attention-tags">
                          ${i.tags.slice(0,2).map(u=>`<span class="overview-issue-pill ${u.tone}">${e(u.label)}</span>`).join("")}
                        </div>
                        <div class="table-actions overview-attention-actions">
                          <a class="table-action-primary" href="${E(d.id)}">Web Shell</a>
                          <a class="table-action-inline" href="${w(d.id)}">\u67E5\u770B\u8BE6\u60C5</a>
                        </div>
                      </div>
                    </div>
                  </div>
                `}).join("")}
          </div>
        `:'<div class="empty">\u5F53\u524D\u6CA1\u6709\u5F85\u4F18\u5148\u5904\u7406\u7684\u8282\u70B9\uFF0C\u9996\u9875\u4F1A\u4F18\u5148\u628A\u5F02\u5E38\u3001\u5230\u671F\u548C\u5F85\u521D\u59CB\u5316\u8282\u70B9\u653E\u5728\u8FD9\u91CC\u3002</div>',O=B(o,c,v,g);return`
      ${se(o)}
      <section class="overview-focus fade-up">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u5F85\u5904\u7406\u8282\u70B9</h3>
                <p>\u5931\u8D25\u3001\u5230\u671F\u548C\u5F85\u521D\u59CB\u5316\u8282\u70B9\u4F18\u5148\u9876\u4E0A\u6765\uFF0C\u8FDB\u5165\u9996\u9875\u5C31\u80FD\u76F4\u63A5\u6392\u969C\u3002</p>
              </div>
              <div class="provider-pill">${T.length>0?`\u4F18\u5148 ${T.length} \u53F0`:"\u5F53\u524D\u65E0\u79EF\u538B"}</div>
            </div>
            ${R}
          </div>
        </article>
        <aside class="aside-stack overview-side-stack">${O}</aside>
      </section>
      <section class="panel fade-up overview-table-stage">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u8282\u70B9\u9884\u89C8</h3>
              <p>\u6700\u8FD1\u8282\u70B9\u7684\u7D27\u51D1\u9884\u89C8\uFF1B\u5B8C\u6574\u6E05\u5355\u4E0E\u7B5B\u9009\u5728\u8282\u70B9\u6E05\u5355\u9875\u3002</p>
            </div>
            <div class="overview-panel-actions">
              <div class="provider-pill">\u6700\u8FD1 ${C.length} \u53F0</div>
              <a class="table-action-pill" href="/nodes.html">\u53BB\u8282\u70B9\u6E05\u5355</a>
            </div>
          </div>
          ${j}
        </div>
      </section>
    `}return{getOverviewNodeTimestamp:U,buildOverviewAttentionItems:$,renderOverviewControlPanel:B,renderOverview:p}}function rd(){return{name:"",protocol:"vless",uuid:"",password:"",alter_id:"0",status:"active",expires_at:"",profile_id:"",node_group_ids:[],note:""}}function id(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(String(t)))return String(t);let e=new Date(t);return Number.isNaN(e.getTime())?"":e.toISOString().slice(0,10)}function na(t){return typeof t?.credential=="string"?t.credential:String(t?.credential?.uuid||t?.uuid||"")}function Ri(t){return typeof t?.credential=="string"?"":String(t?.credential?.password||t?.password||"")}function aa(t){return t?.credential?.alter_id===void 0||t?.credential?.alter_id===null?"":String(t.credential.alter_id)}function Oi(t){return String(t||"share").trim().replace(/[^\w.-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80)||"share"}function od(t){let e=String(t.get("protocol")||"vless").trim()||"vless",s=String(t.get("uuid")||"").trim(),a=String(t.get("password")||"").trim(),n=Number.parseInt(String(t.get("alter_id")||"0").trim()||"0",10),r={};return e==="hysteria2"?a&&(r.password=a):(s&&(r.uuid=s),e==="vmess"&&(r.alter_id=n)),{name:String(t.get("name")||"").trim(),protocol:e,status:String(t.get("status")||"active").trim()||"active",expires_at:String(t.get("expires_at")||"").trim()||null,profile_id:String(t.get("profile_id")||"").trim()||null,node_group_ids:t.getAll("node_group_ids").map(l=>String(l)),note:String(t.get("note")||"").trim()||null,credential:r}}function Di(t){let{appState:e,createAccessUser:s,deleteAccessUser:a,documentRef:n,escapeHtml:r,formatDate:l,formatRelativeTime:_,getAccessUserShare:S,page:N,refreshRuntimeData:k,regenerateAccessUserShareToken:L,renderCurrentContent:y,statusClassName:w,statusText:E,updateAccessUser:A,windowRef:m}=t,h={filter:"",selectedId:null,message:null,shareData:null,shareUserId:null,shareLoading:!1,shareError:null,shareFeedback:null,shareRequestKey:null,queryHydrated:!1,pendingQueryShareUserId:null,createDraft:null};function D(){return e.accessUsers.find(x=>x.id===h.selectedId)||null}function z(x={}){let{preserveData:I=!1,preserveUserId:H=!1}=x;h.shareLoading=!1,h.shareError=null,h.shareFeedback=null,h.shareRequestKey=null,I||(h.shareData=null),H||(h.shareUserId=null)}function W(x){return!x||h.shareUserId!==x.id?null:h.shareData}function J(x){return x?{name:String(x.name||""),protocol:String(x.protocol||"vless"),uuid:na(x),password:Ri(x),alter_id:aa(x)||"0",status:String(x.status||"active"),expires_at:id(x.expires_at),profile_id:String(x.profile_id||""),node_group_ids:Array.isArray(x.node_group_ids)?x.node_group_ids:[],note:String(x.note||"")}:h.createDraft||rd()}function Y(x){return e.proxyProfiles.find(I=>I.id===x)?.name||"\u672A\u7ED1\u5B9A"}function ee(x){return e.nodeGroups.find(I=>I.id===x)?.name||x}function Q(){let x=h.filter.trim().toLowerCase();return x?e.accessUsers.filter(I=>[I.id,I.name,I.note,I.profile_id,na(I),aa(I)].join(" ").toLowerCase().includes(x)):e.accessUsers}function X(){n.getElementById("access-user-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function se(){n.getElementById("access-user-share-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function U(x,I){h.shareFeedback={type:x,text:I},y()}function $(){if(h.queryHydrated)return;h.queryHydrated=!0;let x=new m.URLSearchParams(m.location.search||""),I=String(x.get("user_id")||"").trim(),H=String(x.get("share")||"").trim()==="1";I&&e.accessUsers.some(M=>M.id===I)&&(h.selectedId=I,H&&(h.pendingQueryShareUserId=I))}async function B(x,I={}){let H=e.accessUsers.find(b=>b.id===x)||e.accessUsers.find(b=>b.id===h.selectedId);if(!H||!S)return;let M=`${H.id}:${Date.now()}`;h.selectedId=H.id,h.shareUserId=H.id,h.shareRequestKey=M,h.shareLoading=!0,h.shareError=null,h.shareFeedback=null,I.keepCurrentData||(h.shareData=null),y(),I.scroll!==!1&&se();try{let b=await S(H.id);if(h.shareRequestKey!==M)return;h.shareData=b,h.shareLoading=!1,h.shareError=null,y(),I.scroll!==!1&&se()}catch(b){if(h.shareRequestKey!==M)return;h.shareLoading=!1,h.shareError=b instanceof Error?b.message:"\u52A0\u8F7D\u5206\u4EAB\u4FE1\u606F\u5931\u8D25",y(),I.scroll!==!1&&se()}}async function p(){let x=D();if(!(!x||!L||!await xe({title:"\u91CD\u7F6E\u8BA2\u9605\u4EE4\u724C",message:`\u786E\u8BA4\u91CD\u7F6E\u201C${x.name||x.id}\u201D\u7684\u8BA2\u9605\u4EE4\u724C\u5417\uFF1F\u65E7\u8BA2\u9605\u94FE\u63A5\u4F1A\u7ACB\u5373\u5931\u6548\u3002`,confirmLabel:"\u91CD\u7F6E",danger:!0})))try{await L(x.id),await k(),await B(x.id,{keepCurrentData:!1,scroll:!0}),h.message={type:"success",text:"\u8BA2\u9605\u4EE4\u724C\u5DF2\u91CD\u7F6E\uFF0C\u65B0\u7684\u805A\u5408\u8BA2\u9605\u4E0E\u8282\u70B9\u8BA2\u9605\u5DF2\u5237\u65B0\u3002"},y(),se()}catch(H){U("error",H instanceof Error?H.message:"\u91CD\u7F6E\u8BA2\u9605\u4EE4\u724C\u5931\u8D25")}}async function o(x){let I=e.accessUsers.find(M=>M.id===x);if(!(!I||!await xe({title:"\u5220\u9664\u63A5\u5165\u7528\u6237",message:`\u786E\u8BA4\u5220\u9664\u63A5\u5165\u7528\u6237\u201C${I.name||I.id}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0})))try{await a(I.id),h.selectedId===I.id&&(h.selectedId=null),h.shareUserId===I.id&&z(),h.message={type:"success",text:`\u5DF2\u5220\u9664\u63A5\u5165\u7528\u6237\uFF1A${I.name||I.id}`},oe(`\u5DF2\u5220\u9664\u63A5\u5165\u7528\u6237\uFF1A${I.name||I.id}`,{tone:"ok"}),await k(),y()}catch(M){h.message={type:"error",text:M instanceof Error?M.message:"\u5220\u9664\u63A5\u5165\u7528\u6237\u5931\u8D25"},y()}}function c(x=[]){return x.length?`
      <div class="ops-chip-list">
        ${x.slice(0,3).map(I=>`<span class="pill">${r(ee(I))}</span>`).join("")}
        ${x.length>3?`<span class="pill">+${x.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u8282\u70B9\u7EC4</span>'}function v(x){let{title:I,description:H,value:M,qrSvg:b,copyKind:q,tone:Z="neutral",targetIndex:ae="",emptyText:ne="\u5F53\u524D\u6682\u65E0\u53EF\u7528\u94FE\u63A5\u3002"}=x,G=M||"",le=!!G,ue=!!b,me=ae===""?"":` data-target-index="${ae}"`;return`
      <section class="share-link-block share-link-block-${r(Z)}">
        <div class="share-link-head">
          <strong>${r(I)}</strong>
          ${H?`<span class="tiny">${r(H)}</span>`:""}
        </div>
        <textarea class="share-readonly mono" readonly rows="${q==="aggregate_subscription"?3:2}">${r(le?G:ne)}</textarea>
        <div class="ops-table-actions share-action-row">
          <button class="button ghost" type="button" data-share-copy="${r(q)}"${me}${le?"":" disabled"}>\u590D\u5236\u94FE\u63A5</button>
          <button class="button ghost" type="button" data-share-download-qr="${r(q)}"${me}${ue?"":" disabled"}>\u4E0B\u8F7D\u4E8C\u7EF4\u7801</button>
          ${le?`<a class="button ghost" href="${r(G)}" target="_blank" rel="noreferrer">\u6253\u5F00</a>`:'<button class="button ghost" type="button" disabled>\u6253\u5F00</button>'}
        </div>
        <div class="share-qr-shell">
          ${ue?`<div class="share-qr-svg">${b}</div>`:`<div class="share-qr-empty">${r(ne)}</div>`}
        </div>
      </section>
    `}function g(x){return String(x||"direct").trim().toLowerCase()==="relay"?"relay":"direct"}function C(x){return g(x)==="relay"?{key:"relay",badgeLabel:"\u4E2D\u8F6C",badgeDescription:"\u4E2D\u8F6C\u5165\u53E3",sectionTitle:"\u4E2D\u8F6C\u8BA2\u9605\u4E0E\u4E8C\u7EF4\u7801",sectionDescription:"\u8FD9\u7EC4\u7EBF\u8DEF\u4F1A\u628A\u7528\u6237\u5165\u53E3\u56FA\u5B9A\u5230\u5165\u53E3\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u4E0D\u518D\u628A\u843D\u5730\u8282\u70B9\u5730\u5740\u76F4\u63A5\u53D1\u7ED9\u7528\u6237\u3002",subscriptionTitle:"\u4E2D\u8F6C\u8BA2\u9605\u94FE\u63A5",subscriptionDescription:"\u8282\u70B9\u7EA7\u8BA2\u9605\u4F1A\u8FD4\u56DE\u8FD9\u6761\u4E2D\u8F6C\u7EBF\u8DEF\u5F53\u524D\u751F\u6548\u7684\u5165\u53E3\u5730\u5740\u3002",shareTitle:"\u4E2D\u8F6C\u5206\u4EAB\u94FE\u63A5",shareDescription:"\u5BA2\u6237\u7AEF\u76F4\u8FDE\u5165\u53E3\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5E94\u4E8C\u7EF4\u7801\u4E5F\u6309\u4E2D\u8F6C\u5165\u53E3\u751F\u6210\u3002"}:{key:"direct",badgeLabel:"\u76F4\u8FDE",badgeDescription:"\u843D\u5730\u76F4\u8FDE",sectionTitle:"\u76F4\u8FDE\u8BA2\u9605\u4E0E\u4E8C\u7EF4\u7801",sectionDescription:"\u8FD9\u7EC4\u7EBF\u8DEF\u76F4\u63A5\u4F7F\u7528\u843D\u5730\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5E94\u8BA2\u9605\u548C\u4E8C\u7EF4\u7801\u4F1A\u4FDD\u6301\u76F4\u8FDE\u5165\u53E3\u8BED\u4E49\u3002",subscriptionTitle:"\u76F4\u8FDE\u8BA2\u9605\u94FE\u63A5",subscriptionDescription:"\u8282\u70B9\u7EA7\u8BA2\u9605\u4F1A\u8FD4\u56DE\u8FD9\u6761\u76F4\u8FDE\u7EBF\u8DEF\u5F53\u524D\u751F\u6548\u7684\u843D\u5730\u5165\u53E3\u3002",shareTitle:"\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5",shareDescription:"\u76F4\u63A5\u6295\u7ED9\u5BA2\u6237\u7AEF\u7684\u5355\u6761 vless:// / vmess://\uFF0C\u5165\u53E3\u5C31\u662F\u843D\u5730\u8282\u70B9\u672C\u8EAB\u3002"}}function T(x,I){return x>0&&I>0?{key:"mixed",label:"\u6DF7\u5408\u7EBF\u8DEF",description:"\u5F53\u524D\u7528\u6237\u540C\u65F6\u62E5\u6709\u4E2D\u8F6C\u5165\u53E3\u548C\u843D\u5730\u76F4\u8FDE\u4E24\u79CD\u53D1\u5E03\u7ED3\u679C\uFF0C\u9002\u5408\u5E76\u6392\u6BD4\u5BF9\u53EF\u7528\u5165\u53E3\u3002"}:x>0?{key:"relay",label:"\u5168\u91CF\u4E2D\u8F6C",description:"\u5F53\u524D\u7528\u6237\u6240\u6709\u53EF\u53D1\u5E03\u7EBF\u8DEF\u90FD\u7ECF\u7531\u5165\u53E3\u8282\u70B9\u5BF9\u5916\u66B4\u9732\uFF0C\u5206\u4EAB\u5730\u5740\u4E0D\u4F1A\u76F4\u63A5\u66B4\u9732\u843D\u5730\u8282\u70B9\u3002"}:I>0?{key:"direct",label:"\u5168\u91CF\u76F4\u8FDE",description:"\u5F53\u524D\u7528\u6237\u6240\u6709\u53EF\u53D1\u5E03\u7EBF\u8DEF\u90FD\u76F4\u63A5\u4F7F\u7528\u843D\u5730\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5916\u5165\u53E3\u6CA1\u6709\u989D\u5916\u4E2D\u8F6C\u5C42\u3002"}:{key:"empty",label:"\u6682\u65E0\u7EBF\u8DEF",description:"\u5F53\u524D\u8FD8\u6CA1\u6709\u56DE\u6EAF\u5230\u4EFB\u4F55\u53EF\u53D1\u5E03\u7EBF\u8DEF\uFF0C\u5148\u5237\u65B0\u5206\u4EAB\u7ED3\u679C\u6216\u68C0\u67E5\u53D1\u5E03\u72B6\u6001\u3002"}}function j(x){let{label:I,value:H,note:M="",tone:b="neutral"}=x;return`
      <div class="share-summary-card share-summary-card-${r(b)}">
        <span>${r(I)}</span>
        <strong>${r(H)}</strong>
        ${M?`<small>${r(M)}</small>`:""}
      </div>
    `}function R(x,I){let H=C(x.access_mode),M=x.route_label||x.node_name||x.node_id||"\u672A\u547D\u540D\u7EBF\u8DEF",b=[];x.node_name&&x.node_name!==M&&b.push(x.node_name),x.node_id&&b.push(x.node_id);let q=b.join(" \xB7 ")||"\u5F53\u524D\u7EBF\u8DEF\u672A\u9644\u5E26\u8282\u70B9\u6807\u8BC6";return`
      <article class="share-target-card share-target-card-${r(H.key)}">
        <div class="share-target-head">
          <div class="share-target-title">
            <strong>${r(M)}</strong>
            <span class="tiny">${r(q)}</span>
            <p class="share-target-caption">${r(H.badgeDescription)} \xB7 \u7528\u6237\u5165\u53E3 ${r(x.endpoint_host?`${x.endpoint_host}:${x.endpoint_port||"-"}`:"\u6682\u672A\u8BC6\u522B")}</p>
          </div>
          <div class="ops-chip-list">
            <span class="pill share-mode-pill share-mode-pill-${r(H.key)}" title="${r(H.badgeDescription)}">${r(H.badgeLabel)}</span>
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
          ${v({title:`${H.badgeLabel} Clash / Mihomo \u8BA2\u9605`,description:"\u8FD4\u56DE\u6807\u51C6 YAML \u914D\u7F6E\uFF0C\u9002\u7528\u4E8E Mihomo\u3001Clash Verge \u7B49\u652F\u6301 VLESS \u7684\u5BA2\u6237\u7AEF\u3002",value:x.clash_subscription_url,qrSvg:x.clash_subscription_qr_svg,copyKind:"target_clash_subscription",tone:H.key,targetIndex:I,emptyText:"\u5F53\u524D\u6682\u65E0 Clash / Mihomo \u8BA2\u9605\u94FE\u63A5\u3002"})}
          ${v({title:`${H.badgeLabel} V2Ray \u8BA2\u9605`,description:"\u8FD4\u56DE Base64 \u7F16\u7801\u94FE\u63A5\u5217\u8868\uFF0C\u9002\u7528\u4E8E v2rayN\u3001v2rayNG \u7B49\u5BA2\u6237\u7AEF\u3002",value:x.v2ray_subscription_url,qrSvg:x.v2ray_subscription_qr_svg,copyKind:"target_v2ray_subscription",tone:H.key,targetIndex:I,emptyText:"\u5F53\u524D\u6682\u65E0 V2Ray \u8BA2\u9605\u94FE\u63A5\u3002"})}
          ${v({title:H.shareTitle,description:H.shareDescription,value:x.share_url,qrSvg:x.share_qr_svg,copyKind:"target_share",tone:H.key,targetIndex:I,emptyText:"\u5F53\u524D\u6A21\u677F\u53C2\u6570\u4E0D\u8DB3\uFF0C\u6682\u65E0\u6CD5\u751F\u6210\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5\u3002"})}
        </div>
      </article>
    `}function O(x){let{title:I,description:H,mode:M,items:b}=x;return!Array.isArray(b)||b.length===0?"":`
      <section class="share-target-section share-target-section-${r(M)}">
        <div class="share-target-section-head">
          <div>
            <h4>${r(I)}</h4>
            <p>${r(H)}</p>
          </div>
          <span class="pill share-target-section-count">${r(String(b.length))} \u6761</span>
        </div>
        <div class="share-target-list">
          ${b.map(({target:q,index:Z})=>R(q,Z)).join("")}
        </div>
      </section>
    `}function i(x){let I=W(x),H=Array.isArray(I?.warnings)?I.warnings:[],M=Array.isArray(I?.targets)?I.targets:[],b=M.map((G,le)=>({target:G,index:le})),q=b.filter(({target:G})=>g(G.access_mode)==="relay"),Z=b.filter(({target:G})=>g(G.access_mode)==="direct"),ae=T(q.length,Z.length),ne=I?Number(I.aggregate?.target_count??0):0;return x?`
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
              `:I?`
                  <div class="share-workspace-shell">
                    <section class="share-overview-card">
                      <div class="share-overview-head">
                        <div class="share-overview-copy">
                          <span class="mini-label">\u5F53\u524D\u8BA2\u9605\u5BF9\u8C61</span>
                          <h4>${r(x.name||x.id)}</h4>
                          <p>${r(ae.description)}</p>
                        </div>
                        <span class="pill share-mix-pill share-mix-pill-${r(ae.key)}">${r(ae.label)}</span>
                      </div>

                      <div class="share-summary-strip">
                        ${j({label:"\u5F53\u524D\u6A21\u677F",value:Y(x.profile_id),note:String(x.protocol||"vless").toUpperCase()})}
                        ${j({label:"\u5F53\u524D\u751F\u6548\u8282\u70B9",value:String(ne),note:"\u6309\u6700\u8FD1\u6210\u529F\u53D1\u5E03\u56DE\u6EAF"})}
                        ${j({label:"\u4E2D\u8F6C\u7EBF\u8DEF",value:String(q.length),note:q.length?"\u5165\u53E3\u8282\u70B9\u5BF9\u5916\u66B4\u9732":"\u5F53\u524D\u6CA1\u6709\u4E2D\u8F6C\u7EBF\u8DEF",tone:q.length?"relay":"neutral"})}
                        ${j({label:"\u76F4\u8FDE\u7EBF\u8DEF",value:String(Z.length),note:Z.length?"\u843D\u5730\u8282\u70B9\u76F4\u63A5\u5BF9\u5916":"\u5F53\u524D\u6CA1\u6709\u76F4\u8FDE\u7EBF\u8DEF",tone:Z.length?"direct":"neutral"})}
                      </div>
                    </section>

                    <div class="share-link-grid">
                      ${v({title:"Clash / Mihomo \u805A\u5408\u8BA2\u9605",description:`\u6807\u51C6 YAML \u914D\u7F6E\uFF0C\u5305\u542B\u5F53\u524D ${ne} \u4E2A\u751F\u6548\u8282\u70B9\uFF1B\u9002\u7528\u4E8E\u652F\u6301 VLESS \u7684 Mihomo \u5185\u6838\u5BA2\u6237\u7AEF\u3002`,value:I.aggregate?.clash_subscription_url,qrSvg:I.aggregate?.clash_subscription_qr_svg,copyKind:"aggregate_clash_subscription",tone:"aggregate",emptyText:"\u5F53\u524D\u6682\u65E0 Clash / Mihomo \u805A\u5408\u8BA2\u9605\u3002"})}
                      ${v({title:"V2Ray \u805A\u5408\u8BA2\u9605",description:`Base64 \u7F16\u7801\u94FE\u63A5\u5217\u8868\uFF0C\u5305\u542B\u5F53\u524D ${ne} \u4E2A\u751F\u6548\u8282\u70B9\uFF1B\u9002\u7528\u4E8E v2rayN\u3001v2rayNG\u3002`,value:I.aggregate?.v2ray_subscription_url,qrSvg:I.aggregate?.v2ray_subscription_qr_svg,copyKind:"aggregate_v2ray_subscription",tone:"aggregate",emptyText:"\u5F53\u524D\u6682\u65E0 V2Ray \u805A\u5408\u8BA2\u9605\u3002"})}
                    </div>
                  </div>

                  ${H.length?`
                        <div class="share-warning-list">
                          ${H.map(G=>`<div class="share-warning-item">${r(String(G))}</div>`).join("")}
                        </div>
                      `:""}

                  ${M.length?`
                        <div class="share-route-sections">
                          ${O({title:C("relay").sectionTitle,description:C("relay").sectionDescription,mode:"relay",items:q})}
                          ${O({title:C("direct").sectionTitle,description:C("direct").sectionDescription,mode:"direct",items:Z})}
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
      `}function d(x,I){let H=W(D());if(!H)return"";if(x==="aggregate_clash_subscription")return String(H.aggregate?.clash_subscription_url||"");if(x==="aggregate_v2ray_subscription")return String(H.aggregate?.v2ray_subscription_url||"");let M=Array.isArray(H.targets)?H.targets[I]:null;return M?x==="target_clash_subscription"?String(M.clash_subscription_url||""):x==="target_v2ray_subscription"?String(M.v2ray_subscription_url||""):x==="target_share"?String(M.share_url||""):"":""}function f(x,I){let H=W(D());if(!H)return"";if(x==="aggregate_clash_subscription")return String(H.aggregate?.clash_subscription_qr_svg||"");if(x==="aggregate_v2ray_subscription")return String(H.aggregate?.v2ray_subscription_qr_svg||"");let M=Array.isArray(H.targets)?H.targets[I]:null;return M?x==="target_clash_subscription"?String(M.clash_subscription_qr_svg||""):x==="target_v2ray_subscription"?String(M.v2ray_subscription_qr_svg||""):x==="target_share"?String(M.share_qr_svg||""):"":""}function u(x,I){let H=D(),M=W(H),b=Oi(H?.name||H?.id||"access-user");if(x==="aggregate_clash_subscription")return`${b}-clash-subscription.svg`;if(x==="aggregate_v2ray_subscription")return`${b}-v2ray-subscription.svg`;let q=Array.isArray(M?.targets)?M.targets[I]:null,Z=Oi(q?.node_name||q?.node_id||`target-${I+1}`);return x==="target_clash_subscription"?`${b}-${Z}-clash-subscription.svg`:x==="target_v2ray_subscription"?`${b}-${Z}-v2ray-subscription.svg`:`${b}-${Z}-share.svg`}async function P(x,I){let H=d(x,I);if(!H){U("error","\u5F53\u524D\u6CA1\u6709\u53EF\u590D\u5236\u7684\u94FE\u63A5\u3002");return}if(!m.navigator?.clipboard?.writeText){U("error","\u5F53\u524D\u6D4F\u89C8\u5668\u73AF\u5883\u4E0D\u652F\u6301\u526A\u8D34\u677F\u590D\u5236\u3002");return}try{await m.navigator.clipboard.writeText(H),U("success","\u94FE\u63A5\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002"),se()}catch(M){U("error",M instanceof Error?M.message:"\u590D\u5236\u94FE\u63A5\u5931\u8D25")}}function V(x,I){let H=f(x,I);if(!H){U("error","\u5F53\u524D\u6CA1\u6709\u53EF\u4E0B\u8F7D\u7684\u4E8C\u7EF4\u7801\u3002");return}if(!m.URL?.createObjectURL){U("error","\u5F53\u524D\u6D4F\u89C8\u5668\u73AF\u5883\u4E0D\u652F\u6301\u4E0B\u8F7D\u4E8C\u7EF4\u7801\u3002");return}let M=new m.Blob([H],{type:"image/svg+xml;charset=utf-8"}),b=m.URL.createObjectURL(M),q=n.createElement("a");q.href=b,q.download=u(x,I),n.body.appendChild(q),q.click(),q.remove(),m.setTimeout(()=>{m.URL.revokeObjectURL(b)},0),U("success","\u4E8C\u7EF4\u7801 SVG \u5DF2\u5F00\u59CB\u4E0B\u8F7D\u3002"),se()}function K(){$();let x=D(),I=x?ea(e.costs.accessUsers,x.id):null,H=J(x),M=Q(),b=e.accessUsers.filter(G=>String(G.status||"active")==="active").length,q=e.accessUsers.filter(G=>{if(!G.expires_at)return!1;let le=new Date(G.expires_at).getTime()-Date.now();return Number.isFinite(le)&&le>0&&le<=10080*60*1e3}).length,Z=new Set(e.accessUsers.map(G=>G.profile_id).filter(Boolean)).size,ae=e.costs.accessUsers.filter(G=>G.cost_status==="ok").length,ne=M.length?M.map(G=>{let le=na(G),ue=Ri(G),me=aa(G),be=G.name||G.id,de=ea(e.costs.accessUsers,G.id),ye=de?Ie(de.estimated_totals_by_currency,de.problems?.[0]||"\u5F85\u53D1\u5E03"):"\u5F85\u53D1\u5E03";return`
              <tr
                class="${h.selectedId===G.id?"is-selected":""}"
                data-access-user-select="${r(G.id)}"
              >
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(be)}</span>
                    <span class="node-id mono">${r(G.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(Y(G.profile_id))}</strong>
                    <span class="tiny">\u534F\u8BAE ${r(String(G.protocol||"vless").toUpperCase())} \xB7 \u4F30\u7B97 ${r(ye)}</span>
                  </div>
                </td>
                <td>${c(G.node_group_ids)}</td>
                <td><span class="${w(G.status)}">${E(G.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(G.expires_at)}</strong>
                    <span class="tiny">${G.expires_at?G.updated_at?`\u66F4\u65B0\u4E8E ${_(G.updated_at)}`:"\u5DF2\u8BBE\u7F6E\u5230\u671F":"\u672A\u8BBE\u7F6E\u5230\u671F"}</span>
                  </div>
                </td>
                <td title="${r(ue||le||"\u672A\u586B\u5199\u51ED\u8BC1")}">
                  <div class="ops-inline-meta">
                    <span class="mono">${r(String(G.protocol||"vless").toLowerCase()==="hysteria2"?ue?`${ue.slice(0,8)}...${ue.slice(-6)}`:"-":le?`${le.slice(0,8)}...${le.slice(-6)}`:"-")}</span>
                    ${String(G.protocol||"vless").toLowerCase()==="hysteria2"?'<span class="tiny">Password</span>':String(G.protocol||"vless").toLowerCase()==="vmess"?`<span class="tiny">alterId ${r(me||"0")}</span>`:'<span class="tiny">UUID</span>'}
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-access-user-edit="${r(G.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-access-user-share="${r(G.id)}">\u8BA2\u9605</button>
                    <button class="button ghost" type="button" data-access-user-delete="${r(G.id)}">\u5220\u9664</button>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u53EF\u7528</div><div class="stat-value">${b}</div><div class="stat-foot">\u72B6\u6001\u4E3A\u53EF\u7528\uFF0C\u4E14\u53EF\u7EE7\u7EED\u53C2\u4E0E\u53D1\u5E03\u7684\u7528\u6237\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">7 \u5929\u5185\u5230\u671F</div><div class="stat-value">${q}</div><div class="stat-foot">\u9002\u5408\u63D0\u524D\u505A\u7EED\u671F\u6216\u66FF\u6362\uFF0C\u907F\u514D\u53D1\u5E03\u540E\u5F88\u5FEB\u5931\u6548\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u53EF\u4F30\u7B97\u6210\u672C</div><div class="stat-value">${ae}</div><div class="stat-foot">\u5DF2\u6709\u6700\u65B0\u6210\u529F\u53D1\u5E03\u3001\u53EF\u505A\u6708\u6210\u672C\u5206\u644A\u7684\u63A5\u5165\u7528\u6237\u6570\u91CF\u3002</div></div></article>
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
              <table>
                <thead>
                  <tr><th>\u7528\u6237</th><th>\u534F\u8BAE\u6A21\u677F</th><th>\u8282\u70B9\u8303\u56F4</th><th>\u72B6\u6001</th><th>\u5230\u671F</th><th>\u51ED\u8BC1</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${ne}</tbody>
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
                      <div class="kv-row"><span>\u5F53\u524D\u5F52\u5C5E\u53D1\u5E03</span><strong>${r(I?.current_release_title||I?.current_release_id||"\u6682\u65E0\u6700\u65B0\u6210\u529F\u53D1\u5E03")}</strong></div>
                      <div class="kv-row"><span>\u5F53\u524D\u4F30\u7B97\u6708\u6210\u672C</span><strong>${r(Ie(I?.estimated_totals_by_currency,I?.problems?.[0]||"\u5F85\u53D1\u5E03"))}</strong></div>
                      <div class="kv-row"><span>\u5206\u644A\u53E3\u5F84</span><strong>${r(I?.active_access_user_count?`\u6309 ${I.active_access_user_count} \u4E2A\u6D3B\u8DC3\u7528\u6237\u5747\u644A`:"\u7B49\u5F85\u53EF\u7528\u53D1\u5E03")}</strong></div>
                    </div>
                  `:""}

              <form id="access-user-form" class="ops-form-grid">
                <div class="field">
                  <label for="access-user-name">\u540D\u79F0</label>
                  <input id="access-user-name" name="name" value="${r(H.name)}" placeholder="\u4F8B\u5982\uFF1AHK-Core-A" />
                </div>
                <div class="field">
                  <label for="access-user-status">\u72B6\u6001</label>
                  <select id="access-user-status" name="status">
                    <option value="active"${H.status==="active"?" selected":""}>\u53EF\u7528</option>
                    <option value="disabled"${H.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    <option value="expired"${H.status==="expired"?" selected":""}>\u5DF2\u8FC7\u671F</option>
                  </select>
                </div>
                <div class="field">
                  <label for="access-user-protocol">\u534F\u8BAE</label>
                  <select id="access-user-protocol" name="protocol">
                    <option value="vless"${H.protocol==="vless"?" selected":""}>VLESS</option>
                    <option value="vmess"${H.protocol==="vmess"?" selected":""}>VMess</option>
                    <option value="hysteria2"${H.protocol==="hysteria2"?" selected":""}>Hysteria2</option>
                  </select>
                </div>
                <div class="field">
                  <label for="access-user-expires-at">\u5230\u671F\u65F6\u95F4</label>
                  <input id="access-user-expires-at" name="expires_at" type="date" value="${r(H.expires_at)}" />
                </div>
                <div class="field full" id="access-user-uuid-field">
                  <label for="access-user-uuid">UUID</label>
                  <input id="access-user-uuid" name="uuid" value="${r(H.uuid)}" placeholder="\u4F8B\u5982\uFF1Ac8c4516d-bf1b-4aa0-bfd9-..." />
                </div>
                <div class="field full" id="access-user-password-field">
                  <label for="access-user-password">Hysteria2 \u5BC6\u7801</label>
                  <input id="access-user-password" name="password" value="${r(H.password)}" type="password" placeholder="\u7559\u7A7A\u5219\u7531\u670D\u52A1\u7AEF\u751F\u6210" />
                </div>
                <div class="field" id="access-user-alter-id-field">
                  <label for="access-user-alter-id">alterId</label>
                  <input id="access-user-alter-id" name="alter_id" value="${r(H.alter_id)}" placeholder="VMess \u5E38\u7528 0" />
                </div>
                <div class="field full">
                  <label for="access-user-profile-id">\u534F\u8BAE\u6A21\u677F</label>
                  <select id="access-user-profile-id" name="profile_id">
                    <option value="">\u6682\u4E0D\u7ED1\u5B9A</option>
                    ${e.proxyProfiles.map(G=>`
                          <option value="${r(G.id)}"${H.profile_id===G.id?" selected":""}>
                            [${r(String(G.protocol||"vless").toUpperCase())}] ${r(G.name||G.id)}
                          </option>
                        `).join("")}
                  </select>
                </div>
                <div class="field full">
                  <label for="access-user-note">\u5907\u6CE8</label>
                  <textarea id="access-user-note" name="note" placeholder="\u8BB0\u5F55\u7528\u9014\u3001\u6765\u6E90\u3001\u7528\u6237\u5F52\u5C5E\u6216\u8FC1\u79FB\u8BA1\u5212\u3002">${r(H.note)}</textarea>
                </div>
                <div class="field full">
                  <label>\u6295\u653E\u8282\u70B9\u7EC4</label>
                  <div class="ops-check-grid">
                    ${e.nodeGroups.length?e.nodeGroups.map(G=>`
                                <label class="ops-check-card">
                                  <input
                                    type="checkbox"
                                    name="node_group_ids"
                                    value="${r(G.id)}"
                                    ${H.node_group_ids.includes(G.id)?"checked":""}
                                  />
                                  <span>
                                    <strong>${r(G.name||G.id)}</strong>
                                    <span class="tiny">${Array.isArray(G.node_ids)?G.node_ids.length:0} \u53F0\u8282\u70B9</span>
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
    `}function F(){if(N!=="access-users")return;let x=()=>{let H=String(n.getElementById("access-user-protocol")?.value||"vless").toLowerCase(),M=n.getElementById("access-user-uuid-field"),b=n.getElementById("access-user-password-field"),q=n.getElementById("access-user-alter-id-field");M&&(M.style.display=H==="hysteria2"?"none":""),b&&(b.style.display=H==="hysteria2"?"":"none"),q&&(q.style.display=H==="vmess"?"":"none")};n.getElementById("access-user-protocol")?.addEventListener("change",x),x();let I=()=>{h.selectedId=null,h.createDraft=null,h.message=null,z(),y(),X()};if(n.getElementById("access-user-create-empty")?.addEventListener("click",I),n.getElementById("focus-access-user-form")?.addEventListener("click",I),n.getElementById("access-user-filter")?.addEventListener("input",H=>{h.filter=H.currentTarget.value,clearTimeout(h._filterTimer),h._filterTimer=setTimeout(()=>{y();let M=n.getElementById("access-user-filter");if(M){M.focus();let b=Math.min(h.filter.length,M.value.length);M.setSelectionRange(b,b)}},260)}),n.getElementById("access-user-form-reset")?.addEventListener("click",()=>{h.selectedId=null,h.createDraft=null,h.message=null,z(),y()}),n.querySelectorAll("[data-access-user-edit]").forEach(H=>{H.addEventListener("click",M=>{let b=M.currentTarget.dataset.accessUserEdit||null;h.selectedId!==b&&z(),h.selectedId=b,h.createDraft=null,h.message=null,y(),X()})}),n.querySelectorAll("[data-access-user-select]").forEach(H=>{H.addEventListener("click",M=>{if((M.target instanceof Element?M.target:null)?.closest("button, a, input, select, textarea, label"))return;let q=H.dataset.accessUserSelect||null;q&&(h.selectedId!==q&&z(),h.selectedId=q,h.message=null,y(),X())})}),n.querySelectorAll("[data-access-user-share]").forEach(H=>{H.addEventListener("click",M=>{let b=M.currentTarget.dataset.accessUserShare||"";B(b,{scroll:!0})})}),n.querySelectorAll("[data-access-user-delete]").forEach(H=>{H.addEventListener("click",M=>{o(M.currentTarget.dataset.accessUserDelete||"")})}),n.getElementById("access-user-delete-current")?.addEventListener("click",()=>{h.selectedId&&o(h.selectedId)}),n.getElementById("access-user-share-load")?.addEventListener("click",()=>{h.selectedId&&B(h.selectedId,{scroll:!0})}),n.getElementById("access-user-share-refresh")?.addEventListener("click",()=>{h.selectedId&&B(h.selectedId,{scroll:!0,keepCurrentData:!0})}),n.getElementById("access-user-share-regenerate")?.addEventListener("click",()=>{p()}),n.querySelectorAll("[data-share-copy]").forEach(H=>{H.addEventListener("click",()=>{let M=H.dataset.shareCopy||"",b=Number.parseInt(H.dataset.targetIndex||"-1",10);P(M,Number.isInteger(b)&&b>=0?b:null)})}),n.querySelectorAll("[data-share-download-qr]").forEach(H=>{H.addEventListener("click",()=>{let M=H.dataset.shareDownloadQr||"",b=Number.parseInt(H.dataset.targetIndex||"-1",10);V(M,Number.isInteger(b)&&b>=0?b:null)})}),n.getElementById("access-user-form")?.addEventListener("submit",async H=>{H.preventDefault();let M=H.currentTarget,b=new FormData(M),q=od(b);if(!q.name){oe("\u8BF7\u5148\u586B\u5199\u63A5\u5165\u7528\u6237\u540D\u79F0\u3002",{tone:"danger"});return}if(q.protocol!=="hysteria2"&&q.protocol==="vmess"&&(!Number.isInteger(q.credential.alter_id)||q.credential.alter_id<0)){oe("alterId \u5FC5\u987B\u662F\u5927\u4E8E\u7B49\u4E8E 0 \u7684\u6574\u6570\u3002",{tone:"danger"});return}let Z=M.querySelector('button[type="submit"]');Z&&(Z.disabled=!0);let ae=!!h.selectedId,ne=h.shareUserId;try{let G=ae?await A(h.selectedId,q):await s(q);h.message={type:"success",text:ae?"\u63A5\u5165\u7528\u6237\u5DF2\u4FDD\u5B58\u3002":"\u63A5\u5165\u7528\u6237\u5DF2\u521B\u5EFA\u3002"},await k(),G?.id&&(h.selectedId=G.id),h.createDraft=null;let le=G?.id||h.selectedId;le&&ne===le?await B(le,{keepCurrentData:!1,scroll:!1}):z(),y(),X()}catch(G){h.createDraft={name:q.name,protocol:q.protocol,uuid:q.credential.uuid||"",password:q.credential.password||"",alter_id:String(q.credential.alter_id??0),status:q.status,expires_at:q.expires_at||"",profile_id:q.profile_id||"",node_group_ids:q.node_group_ids,note:q.note||""},h.message={type:"error",text:G instanceof Error?G.message:"\u4FDD\u5B58\u63A5\u5165\u7528\u6237\u5931\u8D25"},y(),X()}}),h.pendingQueryShareUserId){let H=h.pendingQueryShareUserId;h.pendingQueryShareUserId=null,B(H,{scroll:!1})}}return{renderAccessUsersPage:K,setupAccessUsersPage:F}}function Hi(t={}){let{escapeHtml:e,formatIpSourceLabel:s,formatNodeConfigMeta:a,formatNodeConfigSpecs:n,formatNodeConfiguration:r,formatNodeSshPort:l,getPrimaryPublicIpRecord:_,getPublicIpRecords:S,shortenIpAddress:N}=t;function k(y){let w=n(y),E=a(y),A=y?.facts?.kernel_version||"-",m=l(y),h=r(y);return`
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
              <strong>${e(A)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>SSH</span>
              <strong>${e(m)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function L(y){let w=S(y),E=y?.facts?.private_ipv4||null,A=Se(y?.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0"}),m=_(w),h=m?w.filter(J=>J.address!==m.address):[],D=h.length>0?h.map(J=>`+${J.short}`).join(" "):"",z=m?`
            <div class="compact-ip-inline">
              <span class="compact-ip-tag">${m.short}</span>
              <span class="compact-ip-address mono">${e(N(m.address))}</span>
            </div>
            ${D?`<span class="compact-inline-stack">${e(D)}</span>`:""}
          `:E?'<span class="compact-empty-tag">\u4EC5\u5185\u7F51</span>':'<span class="compact-empty-tag">\u5F85\u63A2\u6D4B</span>',W=w.length>0?w.map(J=>`
                <div class="ip-detail-block">
                  <div class="cell-hover-row">
                    <span>${J.family}</span>
                    <strong class="mono">${e(J.address)}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u5F52\u5C5E</span>
                    <strong>${e(J.location||"-")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u8FD0\u8425\u5546</span>
                    <strong>${e(J.owner||"-")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u6765\u6E90</span>
                    <strong>${e(s(J.source))}</strong>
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
        <div class="compact-ip-main">${z}</div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u516C\u7F51\u5730\u5740\u4E0E\u5F52\u5C5E</div>
          <div class="cell-hover-grid">
            ${W}
            <div class="cell-hover-row">
              <span>\u6807\u7B7E\u56FD\u5BB6</span>
              <strong>${e(A)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5185\u7F51 IPv4</span>
              <strong class="mono">${e(E||"-")}</strong>
            </div>
          </div>
        </div>
      </div>
    `}return{renderNodeConfigurationCell:k,renderPublicIpCell:L}}function la(t,e=0){return Number.isFinite(t)?Math.max(0,Math.min(100,Math.round(t))):e}function ld(t){let e=t.last_seen_at||t.registered_at,s=e?new Date(e):null;return!s||Number.isNaN(s.getTime())?null:Math.max(0,Math.round((Date.now()-s.getTime())/6e4))}function as(t,e,s="-"){let a=String(t||"").trim(),n=Number(e);if(!a)return s;let r=a.includes(":")?`[${a}]`:a;return Number.isInteger(n)&&n>0?`${r}:${n}`:r}function dd(t){return{international_egress:"\u56FD\u9645\u51FA\u53E3",return_to_china:"\u56DE\u56FD\u94FE\u8DEF",regional_transit:"\u533A\u57DF\u4E2D\u8F6C"}[String(t||"").trim()]||"\u81EA\u52A8\u5224\u65AD"}function cd(t){return t==="\u5168\u94FE\u8DEF\u5C31\u7EEA"?{value:"\u5168\u901A",percent:100,tone:"green",foot:"\u7BA1\u7406\u4E0E\u4E1A\u52A1\u5747\u6B63\u5E38"}:t==="\u5DF2\u9A8C\u8BC1\u63A5\u7BA1"?{value:"SSH",percent:88,tone:"green",foot:"\u7BA1\u7406\u94FE\u8DEF\u5DF2\u9A8C\u8BC1"}:t==="\u5165\u53E3\u53EF\u8FBE"?{value:"\u5165\u53E3",percent:82,tone:"green",foot:"\u4E1A\u52A1\u5165\u53E3\u5F53\u524D\u53EF\u8FBE"}:t==="\u4E0A\u6E38\u53EF\u8FBE"?{value:"\u4E0A\u6E38",percent:78,tone:"blue",foot:"\u5165\u53E3\u5230\u843D\u5730\u5DF2\u901A"}:t==="\u4EC5\u7BA1\u7406 TCP"?{value:"TCP",percent:68,tone:"blue",foot:"\u4EC5\u7BA1\u7406\u7AEF\u53E3\u5DF2\u901A"}:t==="\u5F85\u914D\u79C1\u94A5"?{value:"\u5F85\u914D",percent:54,tone:"yellow",foot:"\u8865\u5E73\u53F0\u79C1\u94A5"}:t==="\u79C1\u94A5\u5F02\u5E38"?{value:"\u79C1\u94A5",percent:38,tone:"red",foot:"\u5E73\u53F0\u79C1\u94A5\u4E0D\u53EF\u7528"}:t==="\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38"?{value:"\u5165\u53E3",percent:30,tone:"red",foot:"\u4E1A\u52A1\u5165\u53E3\u4E0D\u53EF\u8FBE"}:t==="\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38"?{value:"\u4E0A\u6E38",percent:24,tone:"red",foot:"\u5165\u53E3\u5230\u843D\u5730\u5F02\u5E38"}:t==="\u63A5\u7BA1\u5931\u8D25"?{value:"\u5931\u8D25",percent:28,tone:"red",foot:"\u8BA4\u8BC1\u6216\u94FE\u8DEF\u5F02\u5E38"}:t==="\u672A\u901A\u8FC7"?{value:"\u5F02\u5E38",percent:16,tone:"red",foot:"\u5F53\u524D\u4E0D\u53EF\u63A5\u7BA1"}:{value:"\u5F85\u5224",percent:40,tone:"blue",foot:"\u7B49\u5F85\u66F4\u591A\u63A2\u6D4B"}}function ud(t,e){return t==null?{value:"\u5F85\u8865",percent:24,tone:"blue",foot:"\u6682\u65E0\u4E0A\u62A5\u65F6\u95F4"}:t<=30?{value:"\u5728\u7EBF",percent:100,tone:"green",foot:e}:t<=180?{value:"\u6D3B\u8DC3",percent:78,tone:"green",foot:e}:t<=720?{value:"\u5E73\u7A33",percent:58,tone:"yellow",foot:e}:t<=1440?{value:"\u504F\u6162",percent:42,tone:"yellow",foot:e}:{value:"\u9648\u65E7",percent:18,tone:"red",foot:e}}function pd(t,e){return t==null?{value:"\u5F85\u8865",percent:24,tone:"blue",foot:"\u8865\u8D44\u4EA7\u5230\u671F\u65F6\u95F4"}:t<0?{value:"\u8FC7\u671F",percent:100,tone:"red",foot:e}:t<=7?{value:`${t}d`,percent:100,tone:"red",foot:e}:t<=30?{value:`${t}d`,percent:la(t/30*100,42),tone:"yellow",foot:e}:{value:`${Math.min(t,99)}d`,percent:la(Math.min(t,90)/90*100,100),tone:"green",foot:e}}function ra(t,e){return e.map(([s,a])=>`
        <div class="kv-row">
          <span>${t(s)}</span>
          <strong>${t(a)}</strong>
        </div>
      `).join("")}function Ui(t,e){return e.map(([s,a])=>`
        <div class="node-detail-meta-item">
          <span>${t(s)}</span>
          <strong>${t(a)}</strong>
        </div>
      `).join("")}function md(t){let e=String(t?.title||"");return e.includes("\u521D\u59CB\u5316")?{command:"retry-init",label:"\u7ACB\u5373\u6267\u884C",tone:"blue",hint:"\u521D\u59CB\u5316"}:e.includes("\u8D44\u4EA7")||e.includes("\u5230\u671F")||e.includes("\u5E26\u5BBD")||e.includes("\u6D41\u91CF")?{command:"edit-asset",label:"\u7F16\u8F91\u8D44\u4EA7",tone:"yellow",hint:"\u53F0\u8D26"}:e.includes("\u63A2\u6D4B")||e.includes("SSH")||e.includes("\u4E2D\u8F6C")||e.includes("\u516C\u94A5")||e.includes("\u79C1\u94A5")?{command:"probe",label:"\u7ACB\u5373\u590D\u63A2",tone:"green",hint:"\u6392\u969C"}:{command:"open-shell",label:"\u8FDB\u5165\u7EC8\u7AEF",tone:"blue",hint:"\u540E\u7EED"}}function fd(t,e){return e.map(s=>{let a=md(s);return`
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
      `}).join("")}function ji(t,e){return e.map(([s,a])=>`
        <div class="node-detail-diagnostic-item">
          <span>${t(s)}</span>
          <strong>${t(a)}</strong>
        </div>
      `).join("")}function Fi(t,e,s,a="value"){return e.map(n=>{let r=String(n?.[a]||"");return`<option value="${t(r)}"${r===s?" selected":""}>${t(n.label||r)}</option>`}).join("")}function gd(t){return["queued","running"].includes(String(t||"").toLowerCase())}function qi(t,e){return t.find(s=>String(s?.profile||"").toLowerCase()===e)||null}function ia(t){let e=[...Array.isArray(t?.guard?.static_blockers)?t.guard.static_blockers:[],...Array.isArray(t?.guard?.runtime_blockers)?t.guard.runtime_blockers:[]];return e.length>0?e.join(" / "):null}function da(t){let e=String(t||"").trim().toLowerCase();return e==="auto"?"\u81EA\u52A8":e==="tcp_forward"?"TCP \u8F6C\u53D1":e==="exec_nc"?"NC \u6865\u63A5":e?t:"\u672A\u914D\u7F6E"}function vd(t,e){if((t.management?.access_mode||"direct")!=="relay")return"\u65E0\u9700\u4E2D\u8F6C";let s=da(t.management?.relay_strategy||"auto"),a=e?.management_strategy_used||(e?.transport_kind==="ssh-relay-exec-nc"?"exec_nc":e?.transport_kind==="ssh-relay-tcp-forward"||e?.transport_kind==="ssh-relay"?"tcp_forward":null);if(!a)return s==="\u81EA\u52A8"?"\u7B49\u5F85\u81EA\u52A8\u9009\u62E9":`\u7B49\u5F85\u6309 ${s} \u9A8C\u8BC1`;let n=da(a);return(t.management?.relay_strategy||"auto")==="auto"?`\u81EA\u52A8 -> ${n}`:n}function oa(t,e,s,a,n){return!s||!e?{title:t,statusClass:"badge badge-new",statusText:"\u672A\u6267\u884C",summary:"\u8FD8\u6CA1\u6709\u8BCA\u65AD\u8BB0\u5F55\u3002",reportUrl:null,happenedAt:null}:{title:t,statusClass:a(e.status||s.status||"new"),statusText:n(e.status||s.status||"new"),summary:e.summary||s.summary||"\u5DF2\u751F\u6210\u62A5\u544A\u3002",reportUrl:e.report_url||null,happenedAt:s.finished_at||s.started_at||s.created_at||null}}function zi({buildNodeRecommendations:t,daysUntil:e,formatAccessMode:s,formatDate:a,formatManagementAccessMode:n,formatNodeConfiguration:r,formatNodeIpOwnershipSummary:l,formatNodeSshPort:_,formatProbeCapability:S,formatProbeLatencyBreakdown:N,formatProbeLongSummary:k,formatProbeStageCompact:L,formatProbeSummary:y,formatProbeType:w,formatRelativeTime:E,formatRenewal:A,formatRouteSummary:m,formatTaskRound:h,formatTraffic:D,getAccessMode:z,getDiagnostics:W,getDiagnosticsForNode:J,getNodeDisplayName:Y,getNodeCostSnapshot:ee,getPrimaryPublicIpRecord:Q,getProbes:X,getProbesForNode:se,getPublicIpRecords:U,getRelayDisplayName:$,getSystemTemplateReleases:B,getTaskDisplayTitle:p,getTasks:o,getTaskSummary:c,getTasksForNode:v,node:g,nodeDetailState:C,nodes:T,resolveRelayNode:j,sortDiagnostics:R,sortProbes:O,sortTasks:i,statusClassName:d,statusText:f,systemTemplates:u}){let P=j(g,T),V=P?Y(P):$(g,T),K=g.management?.access_mode||"direct",F=g.management?.relay_node_id&&T.find(ie=>ie.id===g.management.relay_node_id)||null,x=K==="relay"?F?Y(F):g.management?.proxy_label||g.management?.proxy_host||g.management?.relay_label||g.management?.relay_node_id||"\u672A\u6307\u5B9A\u4E2D\u8F6C":"\u65E0\u9700\u4E2D\u8F6C",I=v(g,o(),i),H=I.slice(0,4),M=se(g,X(),O).slice(0,4),b=J(g,W(),R).slice(0,8),q=qi(b,"light"),Z=qi(b,"deep"),ae=b.find(ie=>gd(ie?.status))||null,ne=M[0]||null,G=M.find(ie=>["full_stack","ssh_auth"].includes(String(ie?.probe_type||"")))||ne,le=t(g,ne,I),ue=z(g),me=s(ue),be=_(g),de=U(g),ye=Q(de),qe=Y(g),he=g.source==="bootstrap"?"\u81EA\u52A8\u6CE8\u518C":"\u624B\u5DE5\u5F55\u5165",_e=[g.facts?.os_name,g.facts?.os_version].filter(Boolean).join(" ")||"-",fe=r(g),He=E(g.last_seen_at||g.registered_at),Ue=g.last_probe_at?E(g.last_probe_at):"\u5C1A\u672A\u63A2\u6D4B",Ae=e(g.commercial?.expires_at),Je=a(g.commercial?.expires_at),re=Ae==null?"\u8D44\u4EA7\u4FE1\u606F\u5F85\u8865\u5145":Ae<0?`\u5DF2\u8FC7\u671F ${Math.abs(Ae)} \u5929`:Ae===0?"\u4ECA\u5929\u5230\u671F":`\u5269\u4F59 ${Ae} \u5929`,we=g.health_score!=null?String(g.health_score):"\u5F85\u8BC4\u4F30",Me=L(ne),je=S(ne),dt=ne?y(ne):"\u5C1A\u672A\u63A2\u6D4B",ze=k(ne),Ve=typeof N=="function"?N(ne):"",$t=K==="relay"?da(g.management?.relay_strategy||"auto"):"\u65E0\u9700\u4E2D\u8F6C",ct=vd(g,G),St=K==="relay"?G?k(G):"\u5C1A\u672A\u6267\u884C\u7BA1\u7406\u4E2D\u8F6C\u8BCA\u65AD":"\u65E0\u9700\u4E2D\u8F6C",Dt=de.length>0?de.map(ie=>`${ie.family} ${ie.address}${ie.location?` \xB7 ${ie.location}`:""}`).join(" / "):"\u672A\u63A2\u6D4B\u5230\u516C\u7F51 IP",Ht=ye?[ye.address,ye.location||ye.owner].filter(Boolean).join(" \xB7 "):"\u672A\u63A2\u6D4B\u5230\u516C\u7F51\u5165\u53E3",Ke=Number.isFinite(Number(g.health_score))?Number(g.health_score):null,xt=ld(g),ce=cd(je),Fe=ud(xt,He),ut=pd(Ae,re),pt=m(g,T),qo=[{label:"\u5065\u5EB7",value:Ke==null?"\u5F85\u8BC4":String(Math.round(Ke)),percent:la(Ke,ne?46:24),tone:Ke==null?"blue":Ke>=80?"green":Ke>=55?"yellow":"red",foot:g.status?f(g.status):"\u5F85\u786E\u8BA4"},{label:"\u63A5\u7BA1",value:ce.value,percent:ce.percent,tone:ce.tone,foot:ce.foot},{label:"\u5230\u671F",value:ut.value,percent:ut.percent,tone:ut.tone,foot:ut.foot},{label:"\u6D3B\u8DC3",value:Fe.value,percent:Fe.percent,tone:Fe.tone,foot:Fe.foot}],zo=[...M.map(ie=>({badgeClass:ie.success?"badge badge-active":"badge badge-degraded",badgeText:w(ie),title:y(ie),summary:ie.target||Dt,detail:k(ie),at:ie.observed_at,sortTime:new Date(ie.observed_at||0).getTime()||0})),...H.map(ie=>({badgeClass:d(ie.status),badgeText:f(ie.status),title:p(ie),summary:c(ie),detail:`${ks(ie.status)} / ${h(ie)}`,at:ie.started_at||ie.scheduled_at||ie.created_at,sortTime:new Date(ie.started_at||ie.scheduled_at||ie.created_at||0).getTime()||0}))].sort((ie,ul)=>ul.sortTime-ie.sortTime).slice(0,5),Go=[["\u7CFB\u7EDF\u7248\u672C",_e],["\u7CFB\u7EDF\u67B6\u6784",g.facts?.arch||"-"],["\u5185\u6838\u7248\u672C",g.facts?.kernel_version||"-"],["\u91C7\u96C6\u6765\u6E90",he],["\u57FA\u7840\u914D\u7F6E",fe]],Vo=[["\u516C\u7F51 IPv4",g.facts?.public_ipv4||"-"],["\u516C\u7F51\u5165\u53E3",ye?.address||"\u672A\u63A2\u6D4B"],["SSH \u7AEF\u53E3",be],["IP \u5F52\u5C5E",l(g)],["\u6700\u8FD1\u4E0A\u62A5",He]],Ko=le.length?le:[{title:"\u5F53\u524D\u6CA1\u6709\u5FC5\u987B\u7ACB\u523B\u5904\u7406\u7684\u52A8\u4F5C",description:"\u6700\u8FD1\u63A2\u6D4B\u4E0E\u4EFB\u52A1\u6CA1\u6709\u66B4\u9732\u65B0\u7684\u963B\u585E\u9879\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u89C2\u5BDF\uFF0C\u6216\u8FDB\u5165\u7EC8\u7AEF\u9875\u505A\u66F4\u7EC6\u7684\u786E\u8BA4\u3002"}],Wo=[{label:"\u4E91\u5382\u5546",value:g.labels?.provider||"\u672A\u6807\u8BB0"},{label:"\u56FD\u5BB6",value:g.labels?.region||"-"},{label:"\u63A5\u5165\u65B9\u5F0F",value:me},{label:"\u57FA\u7840\u914D\u7F6E",value:fe},{label:"\u516C\u7F51\u5165\u53E3",value:ye?.address||"\u672A\u63A2\u6D4B"},{label:"SSH",value:be}],Jo=[{label:"\u5065\u5EB7\u5206",value:we},{label:"\u5DE1\u68C0\u72B6\u6001",value:je},{label:"\u6700\u8FD1\u63A2\u6D4B",value:Ue}],mt=Array.isArray(u)?u.filter(ie=>String(ie?.status||"active").toLowerCase()==="active"):[],Ut=[...mt.filter(ie=>String(ie?.category||"").toLowerCase()==="baseline").map(ie=>({value:`system-template:${ie.id}`,label:ie.name||ie.id,meta:ie.note||ie.script_name||"\u4F7F\u7528\u7CFB\u7EDF\u6A21\u677F\u6267\u884C\u521D\u59CB\u5316\u94FE\u8DEF\u3002"})),{value:"alpine-base",label:"\u5185\u7F6E Alpine \u521D\u59CB\u5316",meta:"\u63A7\u5236\u9762\u7684\u515C\u5E95\u57FA\u7EBF\u6A21\u677F\uFF0C\u6A21\u677F\u4E2D\u5FC3\u5F02\u5E38\u65F6\u4ECD\u53EF\u76F4\u63A5\u6267\u884C\u3002"}],xa=Ut.some(ie=>ie.value===C?.initTemplateValue)?C.initTemplateValue:Ut[0]?.value||"alpine-base",Yo=Ut.find(ie=>ie.value===xa)||Ut[0]||null,Qo=mt.find(ie=>String(ie?.category||"").toLowerCase()!=="baseline")||mt[0]||null,ps=mt.some(ie=>ie.id===C?.applyTemplateId)?C.applyTemplateId:Qo?.id||"",Xo=mt.find(ie=>ie.id===ps)||null,ms=(Array.isArray(B?.())?B():[]).filter(ie=>Array.isArray(ie?.node_ids)&&ie.node_ids.includes(g.id))[0]||null,Zo=ms?mt.find(ie=>ie.id===ms.template_id)?.name||ms.template_id||"\u672A\u77E5\u6A21\u677F":null,Ye=typeof ee=="function"?ee(g.id):null,wt=Number(g?.facts?.memory_mb??0),Ys=Number(g?.facts?.disk_gb??0),el=Number.isFinite(wt)&&wt>0&&wt<256,Qs=Number.isFinite(wt)&&wt>0&&wt<1024||Number.isFinite(Ys)&&Ys>0&&Ys<5,wa=ae?.summary||Z?.summary||q?.summary||"\u8F7B\u91CF\u8BCA\u65AD\u9ED8\u8BA4\u4EE5\u5FEB\u901F\u6A21\u5F0F\u751F\u6210\u786C\u4EF6 / IP \u62A5\u544A\uFF0C\u6DF1\u5EA6\u8BCA\u65AD\u53EA\u5728\u624B\u52A8\u89E6\u53D1\u65F6\u8FD0\u884C\u3002",ka=ia(ae)||ia(Z)||ia(q)||null,tl={lightDisabled:!!ae||el,deepDisabled:!!ae||Qs,lightLabel:ae?.profile==="light"?"\u8F7B\u91CF\u8BCA\u65AD\u4E2D...":"\u8FD0\u884C\u8F7B\u91CF\u8BCA\u65AD",deepLabel:ae?.profile==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u4E2D...":"\u8FD0\u884C\u6DF1\u5EA6\u8BCA\u65AD",foot:ae?`\u5F53\u524D\u6B63\u5728\u6267\u884C${ae.profile==="deep"?"\u6DF1\u5EA6":"\u8F7B\u91CF"}\u8BCA\u65AD`:Qs?"\u6DF1\u5EA6\u8BCA\u65AD\u9700\u8981\u81F3\u5C11 1GB \u5185\u5B58\u548C 5GB \u78C1\u76D8":"\u6DF1\u5EA6\u8BCA\u65AD\u4F1A\u5148\u505A\u8D44\u6E90\u4FDD\u62A4\u9884\u68C0\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u6267\u884C"},sl=[["\u6700\u8FD1\u8F7B\u91CF",q?E(q.started_at||q.created_at):"\u5C1A\u672A\u6267\u884C"],["\u6700\u8FD1\u6DF1\u5EA6",Z?E(Z.started_at||Z.created_at):"\u5C1A\u672A\u6267\u884C"],["\u5F53\u524D\u72B6\u6001",ae?"\u6267\u884C\u4E2D":"\u7A7A\u95F2"],["\u8D44\u6E90\u4FDD\u62A4",Qs?"\u6DF1\u5EA6\u8BCA\u65AD\u5DF2\u9884\u9501\u5B9A":"\u8FD0\u884C\u524D\u52A8\u6001\u6821\u9A8C"]],nl=[oa("\u786C\u4EF6\u62A5\u544A",q?.reports?.hardware,q,d,f),oa("IP \u8D28\u91CF",q?.reports?.ip,q,d,f),oa("\u7F51\u7EDC\u8D28\u91CF",Z?.reports?.net,Z,d,f)],al=[["\u7BA1\u7406\u63A5\u5165",n(g)],["\u5916\u90E8\u7BA1\u7406\u5165\u53E3",as(g.endpoints?.management?.external_host||g.endpoints?.management?.host||g.management?.ssh_host||ye?.address,g.endpoints?.management?.external_port||g.endpoints?.management?.port||be)],["\u5185\u90E8\u7BA1\u7406\u5165\u53E3",as(g.endpoints?.management?.internal_host||g.facts?.private_ipv4,g.endpoints?.management?.internal_port)],["\u7BA1\u7406\u4E2D\u8F6C",x],["\u7B56\u7565\u914D\u7F6E",$t],["\u751F\u6548\u7B56\u7565",ct],["\u6700\u8FD1\u4E2D\u8F6C\u63A2\u6D4B",St],["\u7BA1\u7406\u5907\u6CE8",g.management?.route_note||"-"]],rl=[["\u4E1A\u52A1\u94FE\u8DEF",me],["\u94FE\u8DEF\u65B9\u5411",dd(g.networking?.route_direction)],["\u4E1A\u52A1\u5165\u53E3\u533A\u57DF",g.networking?.entry_region||"\u4E2D\u56FD\u5927\u9646"],["\u516C\u5171\u4E1A\u52A1\u5165\u53E3",as(g.endpoints?.business_ingress?.external_host||g.endpoints?.business_ingress?.host||g.networking?.entry_host||ye?.address,g.endpoints?.business_ingress?.external_port||g.endpoints?.business_ingress?.port||g.networking?.entry_port,"\u8DDF\u968F\u4EE3\u7406\u914D\u7F6E")],["\u5185\u90E8\u4E1A\u52A1\u5165\u53E3",as(g.endpoints?.business_ingress?.internal_host,g.endpoints?.business_ingress?.internal_port)],["\u670D\u52A1\u76D1\u542C",as(g.endpoints?.service_listen?.host,g.endpoints?.service_listen?.port,"\u672A\u663E\u5F0F\u914D\u7F6E")],["\u4E1A\u52A1\u4E2D\u8F6C\u8282\u70B9",ue==="relay"?V:"\u65E0\u9700\u4E2D\u8F6C"],["\u4E1A\u52A1\u4E2D\u8F6C\u533A\u57DF",ue==="relay"&&(g.networking?.relay_region||P?.labels?.region)||"-"],["\u94FE\u8DEF\u6458\u8981",pt],["\u4E1A\u52A1\u5907\u6CE8",g.networking?.route_note||"-"]],il=[["\u5230\u671F\u65F6\u95F4",Je],["\u7EED\u8D39\u65B9\u5F0F",A(g.commercial?.auto_renew)],["\u8BA1\u8D39\u5468\u671F",g.commercial?.billing_cycle||"-"],["\u8D26\u5355\u91D1\u989D",Ye?.billing_amount!=null?`${Ye.billing_amount} ${Ye.billing_currency||""}`.trim():"-"],["\u5E26\u5BBD",g.commercial?.bandwidth_mbps?`${g.commercial.bandwidth_mbps} Mbps`:"-"],["\u6D41\u91CF",D(g.commercial?.traffic_used_gb,g.commercial?.traffic_quota_gb)],["\u603B\u6708\u6210\u672C",Ye?Ie(Ye,Ye.problems?.[0]||"-"):"-"],["\u6210\u672C\u72B6\u6001",es(Ye?.cost_status,"-")],["\u5907\u6CE8",g.commercial?.note||"-"]],ol=K==="relay"?`${x} \xB7 ${ct}`:"\u63A7\u5236\u9762\u5C06\u76F4\u63A5\u63A5\u5165\u5F53\u524D\u8282\u70B9",ll=ue==="relay"?`${pt} \xB7 \u5165\u53E3\u4E0E\u843D\u5730\u5DF2\u62C6\u5206`:`${pt} \xB7 \u5F53\u524D\u76F4\u63A5\u4EE5\u843D\u5730\u8282\u70B9\u4F5C\u4E3A\u5165\u53E3`,dl=Ye?`${Ie(Ye,Ye.problems?.[0]||"-")} \xB7 ${re}`:`${es(Ye?.cost_status,"\u5F85\u8865\u6210\u672C\u5B57\u6BB5")} \xB7 ${re}`,cl=[["\u5206\u5C42\u53D6\u8BC1",Ss(g)||"\u6682\u65E0\u5206\u5C42\u8BB0\u5F55"],["\u63A2\u6D4B\u9636\u6BB5",Me],["\u5EF6\u8FDF\u62C6\u5206",Ve||"-"],["\u516C\u7F51\u5165\u53E3",ye?.address||"\u672A\u63A2\u6D4B"],["\u5165\u53E3\u5F52\u5C5E",ye?.location||ye?.owner||"\u5F85\u8BC6\u522B"],["\u6700\u8FD1\u63A2\u6D4B",Ue]];return{activityItems:zo,costOverview:il,dashboardCards:qo,diagnosticActionMeta:tl,diagnosticOverviewRows:sl,diagnosticReportCards:nl,diagnosticSummaryMeta:ka?`${wa} \xB7 ${ka}`:wa,healthOverviewRows:cl,healthSummaryMeta:`${Ue} \xB7 ${Ht}`,healthSummaryText:ze,heroChips:Wo,heroHighlights:Jo,managementOverview:al,managementSummaryText:ol,networkOverviewRows:Vo,node:g,nodeName:qe,nodeStatusClass:d(g.status),nodeStatusText:f(g.status),probeLongSummary:ze,probeSummaryText:dt,recommendationItems:Ko,routeSummaryText:pt,selectedApplyTemplate:Xo,selectedApplyTemplateId:ps,selectedInitTemplate:Yo,selectedInitTemplateValue:xa,sourceText:he,systemOverviewRows:Go,systemTemplateActionHref:`/system-templates.html?node_id=${encodeURIComponent(g.id)}${ps?`&template_id=${encodeURIComponent(ps)}`:""}`,systemTemplateApplyOptions:mt.map(ie=>({id:ie.id,label:ie.name||ie.id,meta:ie.note||ie.script_name||"\u4E0B\u53D1\u540E\u4F1A\u5199\u5165\u7CFB\u7EDF\u6A21\u677F\u53D1\u5E03\u8BB0\u5F55\u3002"})),systemTemplateInitOptions:Ut,systemTemplateLatestReleaseAt:ms?.created_at||null,systemTemplateLatestReleaseName:Zo,systemTemplateMessage:C?.message||null,systemTemplatePendingAction:C?.pendingAction||null,systemText:_e,trafficOverview:rl,trafficSummaryText:ll,costSummaryText:dl}}function Gi({escapeHtml:t,viewModel:e}){let{heroChips:s,heroHighlights:a,node:n,nodeName:r,nodeStatusClass:l,nodeStatusText:_,sourceText:S,systemText:N}=e;return`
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
            <span class="${l}">${_}</span>
          </div>
          <p class="node-detail-hero-subtitle">${t(`${n.labels?.provider||"\u672A\u6807\u8BB0"} / ${n.labels?.region||"-"} \xB7 ${N}`)}</p>
        </div>
        <div class="topbar-actions node-detail-hero-actions">
          <button class="button primary" type="button" id="open-node-shell-shortcut">\u8FDB\u5165\u7EC8\u7AEF</button>
          <button class="button" type="button" id="probe-node">\u7ACB\u5373\u590D\u63A2</button>
          <button class="button ghost" type="button" data-open-asset-modal="${t(n.id)}">\u7F16\u8F91\u8D44\u4EA7</button>
          <button class="button ghost node-detail-danger-button" type="button" id="delete-node">\u5220\u9664\u8282\u70B9</button>
        </div>
      </div>
      <div class="node-detail-hero-status-list">
        ${a.map(k=>`
              <div class="node-detail-hero-status-item">
                <span>${t(k.label)}</span>
                <strong>${t(k.value)}</strong>
              </div>
            `).join("")}
      </div>
      <div class="node-detail-chip-row">
        ${s.map(k=>`
              <div class="node-detail-chip">
                <span>${t(k.label)}</span>
                <strong>${t(k.value)}</strong>
              </div>
            `).join("")}
      </div>
    </section>
  `}function yd({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{selectedApplyTemplate:a,selectedApplyTemplateId:n,selectedInitTemplate:r,selectedInitTemplateValue:l,systemTemplateActionHref:_,systemTemplateApplyOptions:S,systemTemplateInitOptions:N,systemTemplateLatestReleaseAt:k,systemTemplateLatestReleaseName:L,systemTemplateMessage:y,systemTemplatePendingAction:w}=s,E=!l||w==="init",A=!n||w==="apply",m=k?`\u6700\u8FD1\u4E00\u6B21\u6A21\u677F\u4E0B\u53D1\uFF1A${L||"\u672A\u77E5\u6A21\u677F"} \xB7 ${e(k)}`:"\u4E0B\u53D1\u8BB0\u5F55\u4F1A\u540C\u6B65\u6C89\u6DC0\u5230\u7CFB\u7EDF\u6A21\u677F\u53D1\u5E03\u5386\u53F2\u4E0E\u7EC8\u7AEF\u56DE\u663E\u3002";return`
    <section class="node-detail-section" id="node-detail-templates">
      <div class="node-detail-section-head">
        <div>
          <h4>\u6A21\u677F\u52A8\u4F5C</h4>
          <p>\u628A\u521D\u59CB\u5316\u548C\u8FD0\u7EF4\u811A\u672C\u6536\u53E3\u5230\u540C\u4E00\u5904\uFF0C\u907F\u514D\u8BE6\u60C5\u9875\u9876\u90E8\u5806\u6309\u94AE\u3002</p>
        </div>
      </div>
      ${y?`<div class="message ${t(y.type||"success")}">${t(y.text||"")}</div>`:""}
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
              ${Fi(t,N,l)}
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
              ${S.length>0?Fi(t,S,n,"id"):'<option value="">\u6682\u65E0\u53EF\u4E0B\u53D1\u6A21\u677F</option>'}
            </select>
            <button class="button ghost" type="button" id="run-node-apply-template"${A?' disabled aria-busy="true"':""}>${w==="apply"?"\u4E0B\u53D1\u4E2D...":"\u7ACB\u5373\u4E0B\u53D1"}</button>
          </div>
          <div class="node-detail-template-foot">
            <span>${t(m)}</span>
            <a class="button ghost" href="${t(_)}">\u8FDB\u5165\u6A21\u677F\u4E2D\u5FC3</a>
          </div>
        </article>
      </div>
    </section>
  `}function Vi({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{activityItems:a,costOverview:n,costSummaryText:r,dashboardCards:l,managementOverview:_,managementSummaryText:S,networkOverviewRows:N,probeLongSummary:k,probeSummaryText:L,systemOverviewRows:y,trafficOverview:w,trafficSummaryText:E}=s;return`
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
            ${l.map(A=>`
                  <article class="node-detail-overview-card tone-${A.tone}">
                    <div class="node-detail-overview-card-head">
                      <span>${t(A.label)}</span>
                      <strong>${t(A.value)}</strong>
                    </div>
                    <div class="node-detail-overview-card-bar">
                      <span style="width:${A.percent}%;"></span>
                    </div>
                    <p>${t(A.foot)}</p>
                  </article>
                `).join("")}
          </div>
          <div class="node-detail-overview-meta-grid">
            <article class="node-detail-meta-group">
              <div class="node-detail-meta-group-label">\u7CFB\u7EDF\u4E8B\u5B9E</div>
              <div class="node-detail-meta-list">
                ${Ui(t,y)}
              </div>
            </article>
            <article class="node-detail-meta-group">
              <div class="node-detail-meta-group-label">\u7F51\u7EDC\u5165\u53E3</div>
              <div class="node-detail-meta-list">
                ${Ui(t,N)}
              </div>
            </article>
          </div>
        </div>
        <div class="node-detail-overview-brief">
          <span>\u6700\u65B0\u63A2\u6D4B</span>
          <strong>${t(L)}</strong>
          <p>${t(k)}</p>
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
              ${ra(t,_)}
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
              ${ra(t,w)}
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
              ${ra(t,n)}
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
          ${a.length>0?a.map(A=>`
                      <article class="node-detail-timeline-item">
                        <span class="node-detail-timeline-time">${t(e(A.at))}</span>
                        <div class="node-detail-timeline-body">
                          <div class="node-detail-timeline-head">
                            <strong>${t(A.title)}</strong>
                            <span class="${A.badgeClass}">${t(A.badgeText)}</span>
                          </div>
                          <p>${t(A.summary)}</p>
                          <p class="tiny">${t(A.detail)}</p>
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
  `}function Ki({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{diagnosticActionMeta:a,diagnosticOverviewRows:n,diagnosticReportCards:r,diagnosticSummaryMeta:l,healthOverviewRows:_,healthSummaryMeta:S,healthSummaryText:N,recommendationItems:k}=s;return`
    <aside class="aside-stack node-detail-side">
      <section class="node-detail-section" id="node-detail-health">
        <div class="node-detail-section-head">
          <div>
            <h4>\u7BA1\u7406\u63A5\u5165\u8BCA\u65AD</h4>
            <p>\u53EA\u770B\u63A7\u5236\u9762\u7EB3\u7BA1\u94FE\u8DEF\uFF0C\u4F18\u5148\u5B9A\u4F4D SSH \u5165\u53E3\u3001\u8BA4\u8BC1\u548C\u4E2D\u8F6C\u963B\u585E\u70B9\u3002</p>
          </div>
        </div>
        <div class="node-detail-diagnostic-grid">
          ${ji(t,_)}
        </div>
        <div class="event">
          <strong>\u5F53\u524D\u5224\u65AD</strong>
          <p>${t(N)}</p>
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
          ${ji(t,n)}
        </div>
        <div class="node-detail-template-action-row">
          <button class="button" type="button" id="run-light-diagnostic"${a.lightDisabled?' disabled aria-busy="true"':""}>${t(a.lightLabel)}</button>
          <button class="button ghost" type="button" id="run-deep-diagnostic"${a.deepDisabled?' disabled aria-busy="true"':""}>${t(a.deepLabel)}</button>
        </div>
        <div class="event">
          <strong>\u8BCA\u65AD\u8BF4\u660E</strong>
          <p>${t(l)}</p>
          <p class="tiny">${t(a.foot)}</p>
        </div>
        <div class="node-detail-template-stack">
          ${r.map(L=>`
                <article class="node-detail-template-card">
                  <div class="node-detail-template-card-head">
                    <div>
                      <span class="node-detail-template-kicker">\u8BCA\u65AD\u62A5\u544A</span>
                      <strong>${t(L.title)}</strong>
                    </div>
                    <span class="${L.statusClass}">${t(L.statusText)}</span>
                  </div>
                  <p>${t(L.summary)}</p>
                  <div class="node-detail-template-foot">
                    <span>${t(L.happenedAt?e(L.happenedAt):"\u6682\u65E0\u8BB0\u5F55")}</span>
                    ${L.reportUrl?`<a class="button ghost" href="${t(L.reportUrl)}" target="_blank" rel="noreferrer">\u6253\u5F00\u62A5\u544A</a>`:'<span class="button ghost" aria-disabled="true">\u6682\u65E0\u62A5\u544A</span>'}
                  </div>
                </article>
              `).join("")}
        </div>
      </section>
      ${yd({escapeHtml:t,formatRelativeTime:e,viewModel:s})}
      <section class="node-detail-section">
        <div class="node-detail-section-head">
          <div>
            <h4>\u5F85\u5904\u7406\u52A8\u4F5C</h4>
            <p>\u53EA\u4FDD\u7559\u5F53\u524D\u6700\u503C\u5F97\u505A\u7684\u4E0B\u4E00\u6B65\uFF0C\u8BA9\u8BE6\u60C5\u9875\u66F4\u50CF\u64CD\u4F5C\u53F0\u3002</p>
          </div>
        </div>
        <div class="node-detail-recommendations">
          ${fd(t,k)}
        </div>
      </section>
    </aside>
  `}function Wi({appState:t,buildNodeRecommendations:e,daysUntil:s,escapeHtml:a,formatAccessMode:n,formatDate:r,formatManagementAccessMode:l,formatNodeConfiguration:_,formatNodeIpOwnershipSummary:S,formatNodeSshPort:N,formatProbeCapability:k,formatProbeLongSummary:L,formatProbeStageCompact:y,formatProbeSummary:w,formatProbeType:E,formatRelativeTime:A,formatRenewal:m,formatRouteSummary:h,formatTaskRound:D,formatTraffic:z,getAccessMode:W,getCurrentNode:J,getNodeCostSnapshot:Y,getDiagnostics:ee,getDiagnosticsForNode:Q,getNodeDisplayName:X,getPrimaryPublicIpRecord:se,getProbes:U,getProbesForNode:$,getPublicIpRecords:B,getRelayDisplayName:p,getSystemTemplateReleases:o,getTaskDisplayTitle:c,getTasks:v,getTaskSummary:g,getTasksForNode:C,resolveRelayNode:T,sortDiagnostics:j,sortProbes:R,sortTasks:O,statusClassName:i,statusText:d}){function f(u){let P=J(u);if(!P)return`<div class="empty">${u.length>0?"\u6CA1\u6709\u627E\u5230\u8BE5\u8282\u70B9\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u6216\u94FE\u63A5\u6709\u8BEF\u3002\u8FD4\u56DE\u8282\u70B9\u6E05\u5355\u91CD\u65B0\u9009\u62E9\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u53EF\u67E5\u770B\u8BE6\u60C5\u3002\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002"}</div>`;let V=zi({buildNodeRecommendations:e,daysUntil:s,formatAccessMode:n,formatDate:r,formatManagementAccessMode:l,formatNodeConfiguration:_,formatNodeIpOwnershipSummary:S,formatNodeSshPort:N,formatProbeCapability:k,formatProbeLongSummary:L,formatProbeStageCompact:y,formatProbeSummary:w,formatProbeType:E,formatRelativeTime:A,formatRenewal:m,formatRouteSummary:h,formatTaskRound:D,formatTraffic:z,getAccessMode:W,getNodeDisplayName:X,getNodeCostSnapshot:Y,getDiagnostics:ee,getDiagnosticsForNode:Q,getPrimaryPublicIpRecord:se,getProbes:U,getProbesForNode:$,getPublicIpRecords:B,getRelayDisplayName:p,getSystemTemplateReleases:o,getTaskDisplayTitle:c,getTasks:v,getTaskSummary:g,getTasksForNode:C,node:P,nodeDetailState:t.nodeDetail,nodes:u,resolveRelayNode:T,sortDiagnostics:j,sortProbes:R,sortTasks:O,statusClassName:i,statusText:d,systemTemplates:t.systemTemplates});return`
      ${Gi({escapeHtml:a,viewModel:V})}
      <section class="workspace fade-up">
        ${Vi({escapeHtml:a,formatRelativeTime:A,viewModel:V})}
        ${Ki({escapeHtml:a,formatRelativeTime:A,viewModel:V})}
      </section>
    `}return{renderNodeDetail:f}}function Ji(t={}){let{appState:e,escapeHtml:s,formatNodeSshPort:a,formatRelativeTime:n,getCurrentNode:r,getNodeDisplayName:l,getNodeOperations:_,nodeDetailHref:S,nodeShellHref:N,renderNodeTerminalSection:k,shellStatusClassName:L,shellStatusText:y}=t;function w(A,m){let h=_(A,m),D=h[0]||null,z=a(A),W=e.nodeTerminal.sessionStatus;return`
      <section class="node-detail-shell-cta fade-up">
        <div class="node-detail-shell-cta-head">
          <div>
            <h4>\u5B9E\u65F6\u7EC8\u7AEF</h4>
            <p>\u9700\u8981\u4EA4\u4E92\u6392\u969C\u65F6\uFF0C\u76F4\u63A5\u8FDB\u5165\u72EC\u7ACB Web Shell\uFF0C\u4E0D\u628A\u7EC8\u7AEF\u8F93\u51FA\u585E\u8FDB\u8BE6\u60C5\u9875\u6B63\u6587\u3002</p>
          </div>
          <div class="topbar-actions node-detail-shell-cta-actions">
            <span class="${L(W)}">${s(y(W))}</span>
            <a class="button primary" href="${N(A.id)}">\u6253\u5F00\u7EC8\u7AEF\u9875</a>
          </div>
        </div>
        <div class="node-detail-shell-meta">
          <div class="pill"><span>\u8282\u70B9</span><strong>${s(l(A))}</strong></div>
          <div class="pill"><span>SSH</span><strong>${s(z)}</strong></div>
          <div class="pill"><span>\u6700\u8FD1\u4EFB\u52A1</span><strong>${h.length} \u6761</strong></div>
          <div class="pill"><span>\u6700\u540E\u6267\u884C</span><strong>${D?n(D.created_at):"-"}</strong></div>
        </div>
      </section>
    `}function E(A,m){let h=r(A);return h?`
      <section class="shell-page-head fade-up">
        <div class="tiny shell-page-breadcrumb">
          <a href="/nodes.html">\u8282\u70B9\u6E05\u5355</a>
          <span>/</span>
          <a href="${S(h.id)}">${s(l(h))}</a>
          <span>/</span>
          <strong>Web Shell</strong>
        </div>
        <div class="shell-page-head-main">
          <div>
            <h3>${s(l(h))}</h3>
            <p>\u5355\u8282\u70B9\u72EC\u7ACB\u7EC8\u7AEF\u9875\u53EA\u4FDD\u7559\u4F1A\u8BDD\u5165\u53E3\u548C\u94FE\u8DEF\u4E0A\u4E0B\u6587\uFF0C\u8BA9\u7EC8\u7AEF\u672C\u8EAB\u6210\u4E3A\u684C\u9762\u9996\u5C4F\u7684\u4E3B\u8981\u5DE5\u4F5C\u533A\u3002</p>
          </div>
          <div class="shell-page-head-actions">
            <a class="button ghost" href="${S(h.id)}">\u8FD4\u56DE\u8282\u70B9\u8BE6\u60C5</a>
            <a class="button ghost" href="/terminal.html">\u6279\u91CF\u7EC8\u7AEF</a>
          </div>
        </div>
      </section>
      ${k(h,A,m)}
    `:`<div class="empty">${A.length>0?"\u6CA1\u6709\u627E\u5230\u8BE5\u8282\u70B9\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u6216\u94FE\u63A5\u6709\u8BEF\u3002\u8FD4\u56DE\u8282\u70B9\u6E05\u5355\u91CD\u65B0\u9009\u62E9\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u53EF\u6253\u5F00\u7EC8\u7AEF\u7684\u8282\u70B9\u3002\u5148\u5B8C\u6210\u8282\u70B9\u7EB3\u7BA1\uFF0C\u518D\u8FDB\u5165\u72EC\u7ACB\u7EC8\u7AEF\u9875\u3002"}</div>`}return{renderNodeShellEntry:w,renderNodeShellPage:E}}function is(t){if(!Number.isFinite(t))return"\u2014";let e=["B","KB","MB","GB","TB"],s=Math.max(0,t),a=0;for(;s>=1024&&a<e.length-1;)s/=1024,a+=1;return`${a===0||s>=10?String(Math.round(s)):s.toFixed(1)} ${e[a]}`}function Yi(t){return Number.isFinite(t)?is(t*1024*1024):"\u2014"}function Bt(t,e=1){return Number.isFinite(t)?t.toFixed(e):"\u2014"}function lt(t,e){return!Number.isFinite(t)||!Number.isFinite(e)||e<=0?null:Math.max(0,Math.min(100,t/e*100))}function Qi(t){return t===null?"":t>=90?"tone-danger":t>=75?"tone-warn":""}function rs(t){let e=String(t||"");return e.length>=13?`${e.slice(11,13)} \u65F6`:e}function Xi(t){let{appState:e,collectNodeMetrics:s,documentRef:a,escapeHtml:n,formatRelativeTime:r,getCollectionHealth:l=()=>null,getNodeDisplayName:_=p=>p?.id||"",nodeDetailHref:S=p=>`/node.html?id=${encodeURIComponent(p)}`,page:N,refreshMetrics:k,renderCurrentContent:L,statusClassName:y,statusText:w,windowRef:E}=t;function A(p){return e.metrics.samples.find(o=>o.node_id===p)||null}function m(p){return e.metrics.failures.find(o=>o.node_id===p)||null}function h(p){return e.metrics.buckets.filter(o=>o.node_id===p)}function D(p,o,c,v){let g=o===null;return`
      <div class="metric-meter${g?" meter-unknown":""}">
        <div class="metric-meter-head">
          <span class="stat-label">${n(p)}</span>
          <strong>${n(c)}</strong>
        </div>
        <div class="bar" role="img" aria-label="${n(`${p} ${c}`)}">
          <span class="${Qi(o)}" style="width:${g?0:Math.round(o)}%"></span>
        </div>
        <div class="metric-meter-foot">${n(v)}</div>
      </div>
    `}function z(p){if(p.length===0)return"";let o=j=>Number.isFinite(j.cpu_used_pct_max)?j.cpu_used_pct_max:j.cpu_used_pct_avg,c=p.map(o).filter(j=>Number.isFinite(j)),v=c.length?Math.max(...c):0,g=p.map(j=>{let R=o(j),O=lt(R,Number.isFinite(j.cpu_quota_pct)?j.cpu_quota_pct:100),i=!Number.isFinite(R)||R<=0?0:Math.max(12,Math.min(100,R/v*100));return`<i class="${Qi(O)}" style="height:${Math.round(i)}%" title="${n(`${rs(j.hour)} CPU ${Bt(R)}% / \u5185\u5B58 ${Bt(lt(j.mem_used_max_bytes,j.mem_limit_bytes))}%`)}"></i>`}).join(""),C=rs(p[0].hour),T=rs(p[p.length-1].hour);return`
      <div class="metric-spark">
        <div class="metric-spark-head">
          <span class="tiny muted">CPU \u8D8B\u52BF\uFF08\u6309\u7A97\u53E3\u5CF0\u503C\u5F52\u4E00\uFF09</span>
          <span class="tiny mono">\u5CF0\u503C ${n(Bt(v))}%</span>
        </div>
        <div class="metric-spark-bars" aria-hidden="true">${g}</div>
        <div class="metric-spark-axis"><span>${n(C)}</span><span>${n(T)}</span></div>
      </div>
    `}function W(p){let o=Array.isArray(p?.listeners)?p.listeners:[];if(o.length===0)return"";let c=O=>/sing-box|sshd|systemd\b.*ssh/.test(`${O?.address||""} ${O?.process||""}`.toLowerCase()),v=O=>String(O.address||"").match(/:(\d+)$/)?.[1]||O.address,g=O=>String(O.process||"").replace(/^\d+\//,"").split(/\s/)[0].split("/").pop().replace(/-+$/,"")||"?",C=[...new Set(o.map(v))],T=o.filter(O=>!c(O)),j=[...new Set(T.map(v))];if(j.length===0)return`
        <div class="metric-listeners ok">\u76D1\u542C ${C.length} \u4E2A\u7AEF\u53E3\uFF08${n(C.join("\u3001"))}\uFF09\uFF0C\u5168\u90E8\u7531\u5E73\u53F0\u670D\u52A1\u6301\u6709\u3002</div>
      `;let R=[...new Map(T.map(O=>[v(O),g(O)])).entries()].map(([O,i])=>`<span class="metric-port mono">${n(`${O} \xB7 ${i}`)}</span>`).join("");return`
      <div class="metric-listeners warn">
        <span>\u5916\u6765\u76D1\u542C ${j.length}/${C.length} \u4E2A\u7AEF\u53E3\uFF1A${j.length} \u4E2A\u4E0D\u662F\u5E73\u53F0\u8D77\u7684\u8FDB\u7A0B</span>
        <div class="metric-listener-pills">${R}</div>
      </div>
    `}function J(p){let o=g=>Date.parse(`${String(g).slice(0,13)}:00:00Z`),c=o(p[p.length-1]?.hour),v=o(p[0]?.hour);return!Number.isFinite(c)||!Number.isFinite(v)?null:Math.max(1,Math.round((v-c)/36e5)+1)}function Y(p,o){let c=o[0]||null,v=o[o.length-1]||null,g=J(o),C=g===null?"":` \xB7 \u8FD1 ${g} \u5C0F\u65F6`,T=[],j=f=>{let u=Number(c?.[f]),P=Number(v?.[f]);return Number.isFinite(u)&&Number.isFinite(P)?Math.max(0,u-P):0},R=j("cpu_nr_throttled_max");R>0&&T.push(`<span class="metric-chip warn" title="\u7D2F\u8BA1 ${Number(c?.cpu_nr_throttled_max)||0} \u6B21">CPU \u9650\u6D41 +${R} \u6B21${C}</span>`);let O=j("mem_events_max");O>0&&T.push(`<span class="metric-chip warn" title="\u7D2F\u8BA1 ${Number(c?.mem_events_max)||0} \u6B21">\u5185\u5B58\u89E6\u9876 +${O} \u6B21${C}</span>`);let i=o.find(f=>f.oom_kill_seen);i&&T.push(`<span class="metric-chip danger">${n(rs(i.hour))}\u53D1\u751F\u8FC7 OOM Kill</span>`);let d=o.reduce((f,u)=>f+Number(u.failed_count||0),0);return d>0&&T.push(`<span class="metric-chip danger">\u91C7\u96C6\u5931\u8D25 ${d} \u6B21${C}</span>`),T.length?`<div class="metric-alerts">${T.join("")}</div>`:""}function ee(p){let o=A(p.id),c=h(p.id),v=m(p.id),g=o?.metrics||{},C=o?.summary||{},T=_(p),j=o?.hostname||p.id,R=`${p.labels?.provider||"\u672A\u6807\u8BB0"} / ${p.labels?.region||"-"}`,O=Number.isFinite(C.cpu_quota_pct)?C.cpu_quota_pct:null,i=lt(C.cpu_used_pct,O??100),d=lt(C.mem_current_bytes,C.mem_max_bytes),f=lt(C.disk_used_mb,C.disk_total_mb),u=c[0]||null,P=c.find(F=>F.net_rx_bytes!==null||F.net_tx_bytes!==null)||null,V=P?`\u2193 ${is(P.net_rx_bytes)} \xB7 \u2191 ${is(P.net_tx_bytes)}`:"\u2193 \u2014 \xB7 \u2191 \u2014",K=o?`
        <div class="metric-meters">
          ${D("CPU",i,`${Bt(C.cpu_used_pct)}%`,O===null?"\u914D\u989D\u672A\u77E5\uFF0C\u6309 1 \u6838\u6298\u7B97":`\u914D\u989D ${Bt(O/100,2)} \u6838`)}
          ${D("\u5185\u5B58",d,d===null?"\u2014":`${Math.round(d)}%`,`${is(C.mem_current_bytes)} / ${is(C.mem_max_bytes)}`)}
          ${D("\u78C1\u76D8 /",f,f===null?"\u2014":`${Math.round(f)}%`,`${Yi(C.disk_used_mb)} / ${Yi(C.disk_total_mb)}`)}
        </div>
        <div class="metric-facts">
          <div class="metric-fact"><span>\u8D1F\u8F7D 1m</span><strong>${Bt(C.loadavg_1m,2)}</strong></div>
          <div class="metric-fact"><span>\u8FDB\u7A0B</span><strong>${Number.isFinite(C.proc_total)?C.proc_total:"\u2014"}</strong></div>
          <div class="metric-fact"><span>${P&&P.hour!==u?.hour?`${rs(P.hour)}\u6D41\u91CF`:"\u672C\u5C0F\u65F6\u6D41\u91CF"}</span><strong>${n(V)}</strong></div>
          <div class="metric-fact"><span>\u672C\u5C0F\u65F6\u91C7\u6837</span><strong>${u?.sample_count??0} \u6B21</strong></div>
        </div>
        ${Y(o,c)}
        ${z([...c].slice(0,12).reverse())}
        ${W(o)}
        <div class="metric-card-foot">
          <span class="tiny muted">\u91C7\u96C6\u4E8E ${n(r(o.collected_at))} \xB7 ${n(o.transport_label||o.transport_kind||"-")}${Number.isFinite(o.duration_ms)?` \xB7 ${Math.round(o.duration_ms/100)/10}s`:""}</span>
          <button class="button quiet" type="button" data-metric-collect="${n(p.id)}"${e.metrics.isCollecting?" disabled":""}>\u91C7\u96C6\u8FD9\u53F0</button>
        </div>
        ${v?`<div class="metric-card-failure tiny">\u6700\u8FD1\u4E00\u6B21\u91C7\u96C6\u5931\u8D25\uFF1A${n(v.error||"\u672A\u77E5\u539F\u56E0")}</div>`:""}
      `:`
        <div class="metric-card-empty">
          <div class="empty">${v?`\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u53EF\u7528\u6570\u636E\uFF1A${n(v.error||"\u91C7\u96C6\u5931\u8D25")}\u3002`:"\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u91C7\u96C6\u8BB0\u5F55\u3002\u8C03\u5EA6\u5668\u6BCF\u8F6E\u4F1A\u81EA\u52A8\u91C7\u4E00\u6B21\uFF0C\u4E5F\u53EF\u4EE5\u624B\u52A8\u89E6\u53D1\u3002"}</div>
          <button class="button ghost" type="button" data-metric-collect="${n(p.id)}">\u7ACB\u5373\u91C7\u96C6</button>
        </div>
      `;return`
      <article class="panel metric-card">
        <div class="panel-body">
          <div class="metric-card-head">
            <div class="node-meta">
              <a class="node-name" href="${n(S(p.id))}" title="${n(j)}">${n(T)}</a>
              <span class="node-id" title="${n(R)}">${n(R)}</span>
            </div>
            <span class="${y(p.status)}">${n(w(p.status))}</span>
          </div>
          ${K}
        </div>
      </article>
    `}function Q(){let p=e.metrics.scheduler,o=l("metrics");if(!p)return`
        <div class="kv-row"><span>\u8C03\u5EA6\u72B6\u6001</span><strong>${o?.status==="error"?"\u8BFB\u53D6\u5931\u8D25":"\u672A\u77E5"}</strong></div>
        ${o?.status==="error"?`<div class="tiny muted">\u76D1\u63A7\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${n(o.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684\u7A7A\u767D\u4E0D\u4EE3\u8868\u8282\u70B9\u6CA1\u6709\u8DD1\u3002</div>`:""}
      `;let c=p.last_run_summary||null,v=c?c.skipped_reason==="no_nodes"?"\u53F0\u8D26\u4E3A\u7A7A\uFF0C\u672C\u8F6E\u8DF3\u8FC7":`\u6210\u529F ${c.success} / \u5931\u8D25 ${c.failed} / \u5171 ${c.total}`:"\u8FD8\u6CA1\u6709\u8DD1\u8FC7";return`
      <div class="detail-kv">
        <div class="kv-row"><span>\u81EA\u52A8\u91C7\u96C6</span><strong>${p.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}</strong></div>
        <div class="kv-row"><span>\u5468\u671F</span><strong>${Math.round((p.interval_ms||0)/6e4)} \u5206\u949F</strong></div>
        <div class="kv-row"><span>\u4E0B\u4E00\u8F6E</span><strong>${n(p.next_run_at?r(p.next_run_at):"\u2014")}</strong></div>
        <div class="kv-row"><span>\u4E0A\u4E00\u8F6E</span><strong>${n(p.last_run_at?r(p.last_run_at):"\u2014")}</strong></div>
        <div class="kv-row"><span>\u4E0A\u4E00\u8F6E\u7ED3\u679C</span><strong>${n(v)}</strong></div>
        ${p.last_error?`<div class="kv-row"><span>\u8C03\u5EA6\u9519\u8BEF</span><strong>${n(p.last_error)}</strong></div>`:""}
      </div>
    `}function X(){let p=e.metrics.failures;return p.length===0?'<div class="empty">\u6700\u8FD1\u6CA1\u6709\u91C7\u96C6\u5931\u8D25\u3002</div>':`<div class="event-list">${p.map(c=>{let v=e.nodes.find(g=>g.id===c.node_id);return`
          <div class="event">
            <strong>${n(v?_(v):c.node_id)}</strong>
            <p>${n(c.error||"\u672A\u77E5\u539F\u56E0")}</p>
            <p class="tiny muted">${n(r(c.collected_at))} \xB7 ${n(c.status||"-")}${Number.isFinite(c.duration_ms)?` \xB7 ${Math.round(c.duration_ms/100)/10}s`:""}</p>
            ${c.raw_excerpt?`<pre class="metric-raw">${n(c.raw_excerpt)}</pre>`:""}
          </div>
        `}).join("")}</div>`}function se(){let p=e.nodes,o=e.metrics,c=l("metrics"),v=new Set(o.samples.map(R=>R.node_id)),g=new Set(o.failures.map(R=>R.node_id)),C=R=>{let O=A(R.id)?.summary;if(!O)return!1;let i=lt(O.mem_current_bytes,O.mem_max_bytes),d=lt(O.disk_used_mb,O.disk_total_mb),f=lt(O.cpu_used_pct,O.cpu_quota_pct??100);return[i,d,f].some(u=>u!==null&&u>=90)},T=p.filter(R=>g.has(R.id)||C(R)||v.has(R.id)&&(A(R.id)?.summary?.foreign_listener_count??0)>0).length,j=p.length?p.map(R=>ee(R)).join(""):`
        <div class="empty">${c?.status==="error"?`\u76D1\u63A7\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${n(c.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684\u7A7A\u4E0D\u4EE3\u8868\u8282\u70B9\u5DF2\u505C\u3002`:"\u53F0\u8D26\u91CC\u8FD8\u6CA1\u6709\u8282\u70B9\u3002\u5148\u628A\u673A\u5668\u7EB3\u7BA1\u4E0A\u6765\uFF0C\u76D1\u63A7\u4F1A\u81EA\u52A8\u5F00\u59CB\u91C7\u6837\u3002"}</div>
      `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6709\u91C7\u6837\u8282\u70B9</div><div class="stat-value">${p.filter(R=>v.has(R.id)).length} / ${p.length}</div><div class="stat-foot">\u5DF2\u62FF\u5230\u81F3\u5C11\u4E00\u6B21\u6210\u529F\u91C7\u6837\u7684\u8282\u70B9\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5C0F\u65F6\u6876</div><div class="stat-value">${o.buckets.length}</div><div class="stat-foot">\u6309\u8282\u70B9\u3001\u6309\u5C0F\u65F6\u805A\u5408\uFF0C\u4FDD\u7559 30 \u5929\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u91C7\u96C6\u5931\u8D25</div><div class="stat-value">${o.failures.length}</div><div class="stat-foot">\u5931\u8D25\u4F1A\u7559\u75D5\uFF0C\u907F\u514D"\u6CA1\u6570\u636E"\u548C"\u8282\u70B9\u79BB\u7EBF"\u6DF7\u6210\u4E00\u56DE\u4E8B\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9700\u5173\u6CE8</div><div class="stat-value">${T}</div><div class="stat-foot">\u914D\u989D\u7528\u5230 90% \u4EE5\u4E0A\u3001\u6709\u5931\u8D25\u8BB0\u5F55\uFF0C\u6216\u7AEF\u53E3\u88AB\u975E\u5E73\u53F0\u8FDB\u7A0B\u76D1\u542C\u3002</div></div></article>
      </section>
      <section class="workspace fade-up metrics-workspace">
        <article class="panel metrics-list-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u8282\u70B9\u8D44\u6E90\u5360\u7528</h3>
                <p>\u6570\u503C\u53D6\u81EA\u8282\u70B9\u81EA\u8EAB\u7684 cgroup \u914D\u989D\uFF0C\u4E0D\u662F\u5BBF\u4E3B\u673A\u603B\u91CF\uFF1BLXC \u91CC\u770B\u5230\u7684 /proc/meminfo \u662F\u5047\u7684\u3002</p>
              </div>
              <label class="metric-auto"><input id="metrics-auto-refresh" type="checkbox"${o.autoRefresh?" checked":""} /> \u81EA\u52A8\u5237\u65B0</label>
            </div>
            ${o.lastCollectMessage?`<div class="metric-collect-note">${n(o.lastCollectMessage)}</div>`:""}
            <div class="metric-card-grid">${j}</div>
          </div>
        </article>
        <aside class="aside-stack">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u91C7\u96C6\u8C03\u5EA6</h3><p>\u63A7\u5236\u9762\u5B9A\u65F6 SSH \u4E0A\u53BB\u8DD1\u4E00\u6BB5\u53EA\u8BFB\u811A\u672C\uFF0C\u4E0D\u5728\u8282\u70B9\u88C5\u5E38\u9A7B agent\u3002</p></div></div>
              ${Q()}
            </div>
          </article>
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u91C7\u96C6\u5931\u8D25</h3><p>\u8D85\u65F6\u3001\u65E0\u8F93\u51FA\u3001\u6267\u884C\u901A\u9053\u7F3A\u5931\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\u3002</p></div></div>
              ${X()}
            </div>
          </article>
        </aside>
      </section>
    `}async function U(p,o){if(!e.metrics.isCollecting){e.metrics.isCollecting=!0,e.metrics.lastCollectMessage=p.length?`\u6B63\u5728\u91C7\u96C6 ${p.length} \u53F0\u8282\u70B9\u2026`:"\u6B63\u5728\u91C7\u96C6\u5168\u90E8\u8282\u70B9\u2026",o&&(o.disabled=!0),L();try{let c=await s(p);e.metrics.lastCollectMessage=`\u91C7\u96C6\u5B8C\u6210\uFF1A\u6210\u529F ${c.success} / \u5931\u8D25 ${c.failed}\u3002`,e.metrics.lastCollectedAt=c.collected_at||new Date().toISOString()}catch(c){e.metrics.lastCollectMessage=`\u91C7\u96C6\u5931\u8D25\uFF1A${c instanceof Error?c.message:"\u672A\u77E5\u539F\u56E0"}`}finally{e.metrics.isCollecting=!1,o&&(o.disabled=!1)}await k(),L()}}function $(){N==="metrics"&&(a.getElementById("metrics-collect-all")?.addEventListener("click",p=>{U([],p.currentTarget)}),a.getElementById("metrics-reload")?.addEventListener("click",async p=>{let o=p.currentTarget;o.disabled=!0,await k(),o.disabled=!1,L()}),a.querySelectorAll("[data-metric-collect]").forEach(p=>{p.addEventListener("click",o=>{U([o.currentTarget.dataset.metricCollect],o.currentTarget)})}),a.getElementById("metrics-auto-refresh")?.addEventListener("change",p=>{e.metrics.autoRefresh=!!p.currentTarget.checked,B()}),B())}function B(){let p=!!e.metrics.autoRefresh;p&&!e.metrics._refreshTimer?e.metrics._refreshTimer=E.setInterval(()=>{!e.metrics.isCollecting&&!e.metrics.isRefreshing&&k().then(()=>{L()})},6e4):!p&&e.metrics._refreshTimer&&(E.clearInterval(e.metrics._refreshTimer),e.metrics._refreshTimer=null)}return{renderMetricsPage:se,setupMetricsPage:$}}function Zi(t){let{appState:e,daysUntil:s,documentRef:a,getAccessMode:n,nodeTable:r,page:l,pageMeta:_,renderCurrentContent:S}=t;function N(w){let E=w.reduce((D,z)=>{D.total+=1;let W=String(z.status||"new").toLowerCase();return W==="active"&&(D.active+=1),W==="new"&&(D.new+=1),(W==="degraded"||W==="failed")&&(D.risk+=1),D},{total:0,active:0,new:0,risk:0}),A=w.filter(D=>{let z=s(D.commercial?.expires_at);return z!=null&&z>=0&&z<=7}).length,m=_.nodes,h=[{label:"\u8282\u70B9\u603B\u6570",value:E.total,note:"\u5168\u90E8\u8282\u70B9"},{label:"\u53EF\u7528\u8282\u70B9",value:E.active,note:"\u72B6\u6001\u53EF\u7528"},{label:"\u5F85\u5904\u7406",value:E.new+E.risk,note:"\u521D\u59CB\u5316\u6216\u5F02\u5E38"},{label:"\u5373\u5C06\u5230\u671F",value:A,note:"7 \u5929\u5185"}];return`
      <section class="panel nodes-overview-head fade-up">
        <div class="panel-body">
          <div class="nodes-overview-header">
            <div class="nodes-overview-main">
              <span class="eyebrow">\u8282\u70B9\u5DE5\u4F5C\u53F0</span>
              <h2>${m.title}</h2>
              <p>\u628A\u72B6\u6001\u3001\u89C4\u683C\u3001\u8D44\u4EA7\u548C\u63A5\u5165\u94FE\u8DEF\u96C6\u4E2D\u5728\u4E00\u5F20\u53F0\u8D26\u91CC\uFF0C\u9996\u5C4F\u76F4\u63A5\u8FDB\u5165\u7B5B\u9009\u548C\u6392\u969C\u3002</p>
            </div>
            <div class="nodes-overview-pills">
              ${h.map(D=>`
                    <article class="nodes-overview-pill">
                      <span class="nodes-overview-pill-label">${D.label}</span>
                      <strong class="nodes-overview-pill-value">${D.value}</strong>
                      <span class="nodes-overview-pill-note">${D.note}</span>
                    </article>
                  `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function k(w){return w.filter(E=>{let A=e.filters.query.trim().toLowerCase(),m=E.labels?.provider||"",h=ge(E.labels?.region,{scope:"region"})||"",D=E.facts?.hostname||"",z=[E.facts?.public_ipv4||"",E.facts?.public_ipv6||"",E.facts?.private_ipv4||""].filter(Boolean).join(" "),W=E.source||"bootstrap",J=E.commercial?.auto_renew===!0?"auto":"manual",Y=s(E.commercial?.expires_at),ee=n(E);return A&&![D,z,m,h,Se(h,{scope:"region",style:"full"})].join(" ").toLowerCase().includes(A)||e.filters.provider&&m!==e.filters.provider||e.filters.region&&h!==e.filters.region||e.filters.source!=="all"&&W!==e.filters.source||e.filters.accessMode!=="all"&&ee!==e.filters.accessMode||e.filters.renewal!=="all"&&J!==e.filters.renewal?!1:e.filters.expiry==="7"?Y!=null&&Y<=7&&Y>=0:e.filters.expiry==="30"?Y!=null&&Y<=30&&Y>=0:e.filters.expiry==="expired"?Y!=null&&Y<0:!0})}function L(w){let E=[...new Set(w.map(J=>J.labels?.provider).filter(Boolean))],A=[...new Set(w.map(J=>ge(J.labels?.region,{scope:"region"})).filter(Boolean))],m=k(w),h=m.filter(J=>{let Y=s(J.commercial?.expires_at);return Y!=null&&Y>=0&&Y<=7}).length,D=m.filter(J=>n(J)==="relay").length,z=m.filter(J=>n(J)!=="relay").length,W=m.filter(J=>{let Y=s(J.commercial?.expires_at);return Y!=null&&Y<0}).length;return`
      ${N(w)}
      <section class="panel nodes-filter-panel fade-up">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u8282\u70B9\u7B5B\u9009</h3>
              <p>\u6309\u6765\u6E90\u3001\u5382\u5546\u3001\u56FD\u5BB6\u3001\u7EED\u8D39\u548C\u63A5\u5165\u65B9\u5F0F\u5FEB\u901F\u6536\u655B\u8303\u56F4\u3002</p>
            </div>
            <div class="provider-pill">\u5171 ${m.length} \u53F0</div>
          </div>
          <div class="form-grid nodes-filter-grid">
            <div class="field full-row">
              <label for="filter-query">\u641C\u7D22\u8282\u70B9</label>
              <input id="filter-query" value="${e.filters.query}" placeholder="\u8282\u70B9\u540D / IP / \u5382\u5546" />
            </div>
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
                ${E.map(J=>`<option value="${J}"${e.filters.provider===J?" selected":""}>${J}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="filter-region">\u56FD\u5BB6</label>
              <select id="filter-region">
                <option value="">\u5168\u90E8</option>
                ${A.map(J=>`
                      <option value="${J}"${e.filters.region===J?" selected":""}>
                        ${Se(J,{scope:"region",style:"compact"})}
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
              <label for="filter-expiry">\u5230\u671F\u7B5B\u9009</label>
              <select id="filter-expiry">
                <option value="all"${e.filters.expiry==="all"?" selected":""}>\u5168\u90E8</option>
                <option value="7"${e.filters.expiry==="7"?" selected":""}>7 \u5929\u5185\u5230\u671F</option>
                <option value="30"${e.filters.expiry==="30"?" selected":""}>30 \u5929\u5185\u5230\u671F</option>
                <option value="expired"${e.filters.expiry==="expired"?" selected":""}>\u5DF2\u8FC7\u671F</option>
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
          <div class="chips nodes-filter-summary">
            <div class="pill"><span>7 \u5929\u5185\u5230\u671F</span><strong>${h} \u53F0</strong></div>
            <div class="pill"><span>\u5DF2\u8FC7\u671F</span><strong>${W} \u53F0</strong></div>
            <div class="pill"><span>\u76F4\u8FDE</span><strong>${z} \u53F0</strong></div>
            <div class="pill"><span>\u4E2D\u8F6C</span><strong>${D} \u53F0</strong></div>
            <button class="button ghost" type="button" id="reset-filters">\u6E05\u7A7A\u7B5B\u9009</button>
          </div>
        </div>
      </section>
      <section class="panel nodes-table-panel fade-up">
        <div class="panel-body">
          <div class="panel-title">
            <div><h3>\u5168\u90E8\u8282\u70B9</h3><p>\u4EE5\u53F0\u8D26\u89C6\u56FE\u96C6\u4E2D\u67E5\u770B\u72B6\u6001\u3001\u5F52\u5C5E\u3001\u89C4\u683C\u548C\u8D44\u4EA7\u4FE1\u606F\u3002</p></div>
            <div class="provider-pill">\u5171 ${m.length} \u53F0</div>
          </div>
          ${m.length>0?r(m,{variant:"ledger"}):`<div class="empty">${w.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u8282\u70B9\uFF0C\u8BD5\u8BD5\u6E05\u7A7A\u7B5B\u9009\u6761\u4EF6\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\uFF0C\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002"}</div>`}
        </div>
      </section>
    `}function y(){if(l!=="nodes")return;let w=[["filter-query","query"],["filter-provider","provider"],["filter-region","region"],["filter-renewal","renewal"],["filter-expiry","expiry"],["filter-source","source"],["filter-access-mode","accessMode"]];for(let[E,A]of w){let m=a.getElementById(E);if(!m)continue;let h=E==="filter-query"?"input":"change";m.addEventListener(h,D=>{if(e.filters[A]=D.currentTarget.value,E==="filter-query"){let z=D.currentTarget.selectionStart??e.filters.query.length;e.filters.queryCursor=z,clearTimeout(e.filters._queryTimer),e.filters._queryTimer=setTimeout(()=>{S();let W=a.getElementById("filter-query");if(W){W.focus();let J=Math.min(e.filters.queryCursor??W.value.length,W.value.length);W.setSelectionRange(J,J)}},260);return}S()})}a.getElementById("reset-filters")?.addEventListener("click",()=>{clearTimeout(e.filters._queryTimer),e.filters={query:"",provider:"",region:"",renewal:"all",expiry:"all",source:"all",accessMode:"all",queryCursor:0},S()})}return{applyNodeFilters:k,renderNodesOverviewHeader:N,renderNodesPage:L,setupNodesFilters:y}}function eo(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function ca(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}var Os="\u672A\u6807\u8BB0";function Ds(t=[]){return[...new Set((Array.isArray(t)?t:[t]).map(e=>ge(e,{scope:"region"})||String(e||"").trim()).filter(Boolean))]}function to(t=[]){return Ds(t).map(e=>Se(e,{scope:"region",style:"name"})).join(" / ")}function so(t){let{appState:e,createProvider:s,deleteProvider:a,documentRef:n,escapeHtml:r,formatRelativeTime:l,page:_,refreshRuntimeData:S,renderCurrentContent:N,statusClassName:k,statusText:L,updateProvider:y}=t,w=Object.freeze([]),E={filter:"",selectedId:null,message:null};function A(p){return String(p?.labels?.provider||"").trim()||Os}function m(p){return ge(p?.labels?.region,{scope:"region"})||ge(p?.networking?.entry_region,{scope:"entry"})||null}function h(p=e.nodes){let o=new Map;for(let c of Array.isArray(p)?p:w){let v=A(c),g=m(c),C=String(c?.networking?.access_mode||"direct").toLowerCase(),T=String(c?.source||"manual").toLowerCase(),j=String(c?.status||"new").toLowerCase();o.has(v)||o.set(v,{name:v,providerIds:new Set,total:0,active:0,degraded:0,failed:0,pending:0,direct:0,relay:0,bootstrap:0,manual:0,regions:new Set});let R=o.get(v);R.total+=1,c?.provider_id&&R.providerIds.add(c.provider_id),g&&R.regions.add(g),C==="relay"?R.relay+=1:R.direct+=1,T==="bootstrap"?R.bootstrap+=1:R.manual+=1,["active","success","stable"].includes(j)?R.active+=1:j==="degraded"?R.degraded+=1:j==="failed"?R.failed+=1:R.pending+=1}return[...o.values()].map(c=>{let v="new";c.failed>0?v=c.active>0||c.degraded>0||c.pending>0?"degraded":"failed":c.degraded>0?v="degraded":c.active>0&&(v="active");let g="\u624B\u5DE5\u5F55\u5165";return c.bootstrap>0&&c.manual>0?g="\u81EA\u52A8 + \u624B\u5DE5":c.bootstrap>0&&(g="\u81EA\u52A8\u6CE8\u518C"),{...c,provider_id:c.providerIds.size===1?[...c.providerIds][0]:null,health:v,sourceLabel:g,regionList:[...c.regions].sort((C,T)=>C.localeCompare(T,"zh-Hans-CN")).map(C=>Se(C,{scope:C==="\u4E2D\u56FD\u5927\u9646"?"entry":"region",style:"name"}))}}).sort((c,v)=>v.total-c.total||c.name.localeCompare(v.name,"zh-Hans-CN"))}function D(){return e.providers.find(p=>p.id===E.selectedId)||null}function z(p){return p?{name:String(p.name||""),account_name:String(p.account_name||""),website:String(p.website||""),api_endpoint:String(p.api_endpoint||""),regions:ca(Ds(p.regions)),status:String(p.status||"active"),auto_provision_enabled:!!p.auto_provision_enabled,default_currency:String(p.default_currency||""),monthly_budget:p.monthly_budget===void 0||p.monthly_budget===null?"":String(p.monthly_budget),budget_alert_threshold:p.budget_alert_threshold===void 0||p.budget_alert_threshold===null?"":String(p.budget_alert_threshold),default_overage_price_per_gb:p.default_overage_price_per_gb===void 0||p.default_overage_price_per_gb===null?"":String(p.default_overage_price_per_gb),billing_contact:String(p.billing_contact||""),cost_note:String(p.cost_note||""),note:String(p.note||"")}:{name:"",account_name:"",website:"",api_endpoint:"",regions:"",status:"active",auto_provision_enabled:!1,default_currency:"CNY",monthly_budget:"",budget_alert_threshold:"",default_overage_price_per_gb:"",billing_contact:"",cost_note:"",note:""}}function W(){return new Map(h(e.nodes).map(p=>[p.name.trim().toLowerCase(),p]))}function J(){let p=E.filter.trim().toLowerCase();return p?e.providers.filter(o=>[o.id,o.name,o.account_name,o.website,o.api_endpoint,ca(o.regions),o.note].join(" ").toLowerCase().includes(p)):e.providers}function Y(p){let o=new Set(e.providers.map(c=>String(c.name||"").trim().toLowerCase()).filter(Boolean));return p.filter(c=>c.name!==Os&&!o.has(c.name.trim().toLowerCase()))}function ee(p){return p.find(o=>o.name===Os)?.total??0}function Q(){n.getElementById("provider-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function X(p){return(Array.isArray(e.nodes)?e.nodes:w).filter(o=>o?.provider_id===p).length}async function se(p){let o=e.providers.find(g=>g.id===p);if(!o)return;let c=X(o.id);if(await xe({title:"\u5220\u9664\u4E91\u5382\u5546",message:c>0?`\u786E\u8BA4\u5220\u9664\u4E91\u5382\u5546\u201C${o.name}\u201D\u5417\uFF1F\u8BE5\u5382\u5546\u4E0B\u8FD8\u6709 ${c} \u53F0\u8282\u70B9\uFF0C\u672A\u89E3\u7ED1\u524D\u65E0\u6CD5\u5220\u9664\u3002`:`\u786E\u8BA4\u5220\u9664\u4E91\u5382\u5546\u201C${o.name}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0}))try{await a(o.id),E.selectedId===o.id&&(E.selectedId=null),E.message={type:"success",text:`\u5DF2\u5220\u9664\u4E91\u5382\u5546\uFF1A${o.name}`},await S(),N()}catch(g){let C=g?.payload;if(C?.error==="provider_in_use"){let j=(Array.isArray(C.details?.node_ids)?C.details.node_ids:[]).slice(0,3).join("\u3001");E.message={type:"error",text:`\u5220\u9664\u5931\u8D25\uFF1A\u4E91\u5382\u5546\u201C${o.name}\u201D\u4E0B\u8FD8\u6709\u8282\u70B9\u5728\u7528\uFF0C\u8BF7\u5148\u5728\u8282\u70B9\u4FA7\u89E3\u7ED1\u6216\u5220\u9664\u8FD9\u4E9B\u8282\u70B9\u3002`+(j?`\u793A\u4F8B\u8282\u70B9\uFF1A${j}${C.details?.truncated?" \u7B49":""}\u3002`:"")}}else E.message={type:"error",text:g instanceof Error&&g.message?g.message:"\u5220\u9664\u4E91\u5382\u5546\u5931\u8D25"};N()}}function U(p,o=null){if(!p)return'<span class="tiny">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7ED1\u5B9A\u5230\u8FD9\u4E2A\u5382\u5546\u3002</span>';let c=o?`\u603B\u6708\u6210\u672C ${Ie(o,"\u5F85\u8865")} \xB7 \u95F2\u7F6E ${Ie(o.idle_totals_by_currency,"0")}`:"\u6210\u672C\u53F0\u8D26\u5F85\u8865";return`
      <div class="ops-inline-meta">
        <strong>${p.total} \u53F0\u8282\u70B9</strong>
        <span class="tiny">\u76F4\u8FDE ${p.direct} / \u4E2D\u8F6C ${p.relay} \xB7 \u53EF\u7528 ${p.active} / \u5F02\u5E38 ${p.failed+p.degraded}</span>
        <span class="tiny">${r(c)}</span>
      </div>
    `}function $(){let p=D(),o=z(p),c=J(),v=W(),g=h(e.nodes),C=Y(g),T=ee(g),j=C.length>0?`\u53E6\u6709 ${C.length} \u4E2A\u5382\u5546\u6807\u7B7E\u672A\u5EFA\u6863\u3002`:T>0?`${T} \u53F0\u8282\u70B9\u672A\u6253\u5382\u5546\u6807\u7B7E\u3002`:"\u8282\u70B9\u6807\u7B7E\u4E0E\u5382\u5546\u53F0\u8D26\u5DF2\u57FA\u672C\u5BF9\u9F50\u3002",R=e.providers.filter(I=>I.auto_provision_enabled).length,O=e.providers.filter(I=>String(I.status||"").toLowerCase()==="active").length,i=e.costs.summary||{},d=e.costs.providers.filter(I=>I.budget_alert).length,f=p&&v.get(String(p.name||"").trim().toLowerCase())||null,u=p?Rs(e.costs.providers,p.id):null,P=Za("region").slice(0,12),V=c.length?c.map(I=>{let H=v.get(String(I.name||"").trim().toLowerCase())||null,M=Rs(e.costs.providers,I.id),b=M&&Number.isFinite(M.budget_usage_percent)?`${M.budget_usage_percent}%`:"\u672A\u8BBE\u9884\u7B97";return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(I.name||I.id)}</span>
                    <span class="node-id mono">${r(I.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(I.account_name||"\u672A\u8BBE\u7F6E\u8D26\u53F7")}</strong>
                    <span class="tiny">${r(to(I.regions)||"\u533A\u57DF\u5F85\u8865\u5145")}</span>
                  </div>
                </td>
                <td>${U(H,M)}</td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${I.auto_provision_enabled?"\u5DF2\u9884\u7559\u81EA\u52A8\u5EFA\u673A":"\u5148\u624B\u5DE5\u7EB3\u7BA1"}</strong>
                    <span class="tiny">${r(I.api_endpoint||I.website||"\u5C1A\u672A\u586B\u5199 API / \u63A7\u5236\u53F0\u5730\u5740")}</span>
                    <span class="tiny">\u9884\u7B97 ${r(b)}${M?.budget_alert?" \xB7 \u5DF2\u89E6\u7EBF":""}</span>
                  </div>
                </td>
                <td><span class="${k(I.status)}">${L(I.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${I.updated_at?l(I.updated_at):"\u521A\u521B\u5EFA"}</strong>
                    <span class="tiny">${I.created_at?r(I.created_at.slice(0,10)):"\u672A\u8BB0\u5F55\u65F6\u95F4"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-provider-edit="${r(I.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-provider-delete="${r(I.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">\u8FD8\u6CA1\u6709\u4E91\u5382\u5546\u53F0\u8D26\u3002\u5148\u5728\u53F3\u4FA7\u5F55\u5165\u4E00\u4E2A\u5382\u5546\u8D26\u53F7\uFF0C\u540E\u9762\u518D\u9010\u6B65\u63A5\u81EA\u52A8\u5EFA\u673A\u3002</div>
          </td>
        </tr>
      `,K=g.map(I=>{let H=e.providers.find(M=>String(M.name||"").trim().toLowerCase()===I.name.trim().toLowerCase());return`
          <article class="mini-card provider-summary-card">
            <div class="provider-summary-head">
              <div>
                <h3>${r(I.name)}</h3>
                <p>${r(I.regionList.join(" / ")||"\u533A\u57DF\u5F85\u8865\u5145")}</p>
              </div>
              <span class="${k(I.health)}">${L(I.health)}</span>
            </div>
            <div class="detail-kv provider-summary-kv">
              <div class="kv-row"><span>\u7EB3\u7BA1\u8282\u70B9</span><strong>${I.total}</strong></div>
              <div class="kv-row"><span>\u94FE\u8DEF\u7ED3\u6784</span><strong>\u76F4\u8FDE ${I.direct} / \u4E2D\u8F6C ${I.relay}</strong></div>
              <div class="kv-row"><span>\u63A5\u5165\u6765\u6E90</span><strong>${r(I.sourceLabel)}</strong></div>
              <div class="kv-row"><span>\u53F0\u8D26\u72B6\u6001</span><strong>${r(H?"\u5DF2\u5EFA\u6863":I.name===Os?"\u672A\u6253\u5382\u5546\u6807\u7B7E":"\u4EC5\u8282\u70B9\u6807\u7B7E")}</strong></div>
              ${H?`<div class="kv-row"><span>\u603B\u6708\u6210\u672C</span><strong>${r(Ie(Rs(e.costs.providers,H.id),"\u5F85\u8865"))}</strong></div>`:""}
            </div>
          </article>
        `}).join(""),F=C.length?`
        <div class="provider-ledger-callout">
          <div>
            <strong>\u8FD8\u6709 ${C.length} \u4E2A\u8282\u70B9\u5382\u5546\u6807\u7B7E\u672A\u5EFA\u6863</strong>
            <p>\u5148\u628A\u8FD9\u4E9B\u5382\u5546\u8865\u6210\u6B63\u5F0F\u53F0\u8D26\uFF0C\u8282\u70B9\u8D44\u4EA7\u3001\u6210\u672C\u548C\u540E\u7EED\u81EA\u52A8\u5316\u5165\u53E3\u624D\u4F1A\u7A33\u5B9A\u5BF9\u9F50\u3002</p>
          </div>
          <div class="provider-inline-tag-row">
            ${C.slice(0,8).map(I=>`<span class="provider-inline-tag">${r(I.name)}</span>`).join("")}
            ${C.length>8?`<span class="provider-inline-tag is-more">\u53E6\u6709 ${C.length-8} \u4E2A\u672A\u5C55\u793A</span>`:""}
          </div>
          ${T>0?`<p>${T} \u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u5382\u5546\u6807\u7B7E\uFF0C\u672A\u8BA1\u5165\u4E0A\u9762\u7684\u6570\u91CF\u3002</p>`:""}
        </div>
      `:"",x=p?[["\u8282\u70B9\u6982\u51B5",f?`${f.total} \u53F0`:"\u5C1A\u672A\u7ED1\u5B9A\u8282\u70B9"],["\u8986\u76D6\u56FD\u5BB6",f?.regionList?.join(" / ")||to(p?.regions)||"\u5F85\u8865\u5145"],["\u6708\u6210\u672C",Ie(u,"\u5F85\u8865")],["\u9884\u7B97\u4F7F\u7528",u&&Number.isFinite(u.budget_usage_percent)?`${u.budget_usage_percent}%`:"\u672A\u8BBE\u7F6E\u9884\u7B97"]]:[["\u5F55\u5165\u76EE\u6807","\u5148\u5EFA\u5382\u5546\u4E3B\u6863"],["\u5EFA\u8BAE\u53E3\u5F84","\u56FD\u5BB6\u4F18\u5148\uFF0C\u4E0D\u5148\u5F55\u57CE\u5E02"],["\u81EA\u52A8\u5316","\u6CA1\u6709 API \u4E5F\u80FD\u5148\u5EFA\u6863"],["\u6210\u672C\u53F0\u8D26","\u540E\u7EED\u8282\u70B9\u4F1A\u7A33\u5B9A\u5BF9\u9F50\u5230 provider_id"]];return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u5EFA\u6863\u5382\u5546</div><div class="stat-value">${e.providers.length}</div><div class="stat-foot">\u73B0\u5728\u53EF\u4EE5\u624B\u5DE5\u5F55\u5165\u3001\u7F16\u8F91\u548C\u7EF4\u62A4\u5382\u5546\u8D26\u53F7\u4FE1\u606F\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6708\u6210\u672C\u603B\u989D</div><div class="stat-value">${r(Ie(i,"\u5F85\u8865"))}</div><div class="stat-foot">\u6309\u8282\u70B9\u5B9E\u65F6\u6298\u7B97\uFF0C\u4E0D\u505A\u6C47\u7387\u6362\u7B97\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u95F2\u7F6E\u6210\u672C</div><div class="stat-value">${r(Ie(i.idle_totals_by_currency,"0"))}</div><div class="stat-foot">\u5F53\u524D\u4E0D\u5728\u4EFB\u4F55\u6D3B\u8DC3\u53D1\u5E03\u91CC\u7684\u8282\u70B9\u6210\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9884\u7B97\u9884\u8B66</div><div class="stat-value">${d}</div><div class="stat-foot">${R} \u4E2A\u5382\u5546\u5DF2\u9884\u7559\u81EA\u52A8\u5316\uFF1B${j}</div></div></article>
      </section>

      <section class="ops-page-grid fade-up">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u5382\u5546\u53F0\u8D26</h3>
                <p>\u8FD9\u91CC\u662F\u6B63\u5F0F\u7684\u4E91\u5382\u5546\u4E3B\u6570\u636E\uFF0C\u4E0D\u53EA\u662F\u6807\u7B7E\u6C47\u603B\u3002\u5148\u628A\u8D26\u53F7\u548C\u8986\u76D6\u56FD\u5BB6\u5EFA\u597D\uFF0C\u540E\u9762\u518D\u9010\u4E2A\u63A5 API \u4E0E\u81EA\u52A8\u5EFA\u673A\u3002</p>
              </div>
              <div class="provider-pill">\u5171 ${c.length} \u6761</div>
            </div>
            <div class="ops-toolbar">
              <label class="field ops-inline-field">
                <span>\u641C\u7D22\u5382\u5546</span>
                <input id="provider-filter-input" type="search" value="${r(E.filter)}" placeholder="\u6309\u540D\u79F0\u3001\u8D26\u53F7\u3001\u56FD\u5BB6\u6216\u5907\u6CE8\u7B5B\u9009" />
              </label>
            </div>
            ${F}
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
                <tbody>${V}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="panel" id="provider-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${p?"\u7F16\u8F91\u5382\u5546":"\u63A5\u5165\u65B0\u5382\u5546"}</h3>
                <p>${p?"\u66F4\u65B0\u8FD9\u4E2A\u5382\u5546\u7684\u8EAB\u4EFD\u3001\u8986\u76D6\u56FD\u5BB6\u3001\u81EA\u52A8\u5316\u80FD\u529B\u548C\u9884\u7B97\u9ED8\u8BA4\u503C\u3002":"\u5148\u5F55\u5165\u5382\u5546\u8EAB\u4EFD\u548C\u8986\u76D6\u56FD\u5BB6\uFF0C\u540E\u7EED\u8282\u70B9\u8D44\u4EA7\u3001\u6210\u672C\u53F0\u8D26\u548C\u81EA\u52A8\u5316\u5165\u53E3\u5C31\u80FD\u9010\u6B65\u5BF9\u9F50\u3002"}</p>
              </div>
              ${p?'<span class="provider-pill">\u7F16\u8F91\u4E2D</span>':'<span class="provider-pill">\u65B0\u5EFA</span>'}
            </div>
            ${E.message?`<div class="message ${r(E.message.type)}">${r(E.message.text)}</div>`:""}
            <form id="provider-form" class="stack provider-form-shell">
              <div class="provider-form-overview">
                ${x.map(([I,H])=>`
                      <div class="provider-form-overview-card">
                        <span>${r(I)}</span>
                        <strong>${r(String(H||"-"))}</strong>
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
                    <input name="name" value="${r(o.name)}" placeholder="\u4F8B\u5982 DMIT / Vultr / Oracle" required />
                  </label>
                  <label class="field">
                    <span>\u8D26\u53F7\u6807\u8BC6</span>
                    <input name="account_name" value="${r(o.account_name)}" placeholder="\u4F8B\u5982 \u4E3B\u8D26\u53F7 / \u9A8C\u6536\u8D26\u53F7 / \u56FD\u9645\u8D44\u6E90\u6C60" />
                  </label>
                  <label class="field">
                    <span>\u63A7\u5236\u53F0\u5730\u5740</span>
                    <input name="website" value="${r(o.website)}" placeholder="https://..." />
                  </label>
                  <label class="field">
                    <span>API \u5165\u53E3</span>
                    <input name="api_endpoint" value="${r(o.api_endpoint)}" placeholder="https://api.example.com" />
                  </label>
                  <label class="field">
                    <span>\u8986\u76D6\u56FD\u5BB6 / \u5E02\u573A</span>
                    <input name="regions" value="${r(o.regions)}" placeholder="\u4F8B\u5982 \u9999\u6E2F, \u8D8A\u5357, \u9A6C\u6765\u897F\u4E9A" />
                    <span class="field-note">\u4F18\u5148\u586B\u5199\u56FD\u5BB6\u6216\u5E02\u573A\u540D\u79F0\uFF1B\u652F\u6301\u4E2D\u6587\u3001\u82F1\u6587\u6216\u4EE3\u7801\uFF0C\u4FDD\u5B58\u65F6\u4F1A\u7EDF\u4E00\u6210\u89C4\u8303\u56FD\u5BB6\u540D\u3002</span>
                  </label>
                  <label class="field">
                    <span>\u72B6\u6001</span>
                    <select name="status">
                      <option value="active"${o.status==="active"?" selected":""}>\u53EF\u7528</option>
                      <option value="disabled"${o.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    </select>
                  </label>
                </div>
                <div class="provider-region-chip-row" aria-label="\u5E38\u7528\u8986\u76D6\u56FD\u5BB6">
                  ${P.map(I=>`
                        <button
                          class="provider-region-chip"
                          type="button"
                          data-provider-region-suggestion="${r(I.value)}"
                        >
                          ${r(I.value)}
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
                      ${ss(o.default_currency,{emptyLabel:"\u4E0D\u8BBE\u7F6E"})}
                    </select>
                  </label>
                  <label class="field">
                    <span>\u6708\u9884\u7B97</span>
                    <input name="monthly_budget" type="number" min="0" step="0.01" value="${r(o.monthly_budget)}" placeholder="\u4F8B\u5982 500" />
                  </label>
                  <label class="field">
                    <span>\u9884\u7B97\u544A\u8B66\u9608\u503C</span>
                    <input name="budget_alert_threshold" type="number" min="0" step="0.01" value="${r(o.budget_alert_threshold)}" placeholder="\u4F8B\u5982 80 \u6216 0.8" />
                  </label>
                  <label class="field">
                    <span>\u9ED8\u8BA4\u8D85\u989D\u5355\u4EF7 / GB</span>
                    <input name="default_overage_price_per_gb" type="number" min="0" step="0.01" value="${r(o.default_overage_price_per_gb)}" placeholder="\u4F8B\u5982 0.8" />
                  </label>
                  <label class="checkbox" style="grid-column: 1 / -1;">
                    <input type="checkbox" name="auto_provision_enabled"${o.auto_provision_enabled?" checked":""} />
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
                    <input name="billing_contact" value="${r(o.billing_contact)}" placeholder="\u4F8B\u5982 ops@example.com" />
                  </label>
                  <label class="field">
                    <span>\u6210\u672C\u5907\u6CE8</span>
                    <textarea name="cost_note" rows="3" placeholder="\u8BB0\u5F55\u9884\u7B97\u53E3\u5F84\u3001\u6298\u65E7\u89C4\u5219\u3001\u8D85\u989D\u6D41\u91CF\u7ED3\u7B97\u65B9\u5F0F\u3002">${r(o.cost_note)}</textarea>
                  </label>
                  <label class="field" style="grid-column: 1 / -1;">
                    <span>\u5907\u6CE8</span>
                    <textarea name="note" rows="4" placeholder="\u8BB0\u5F55\u8D26\u5355\u65B9\u5F0F\u3001\u6CE8\u610F\u4E8B\u9879\u3001\u540E\u7EED\u662F\u5426\u63A5\u81EA\u52A8\u5EFA\u673A\u7B49\u3002">${r(o.note)}</textarea>
                  </label>
                </div>
              </section>
              <div class="ops-action-row">
                <button class="button primary" type="submit">${p?"\u4FDD\u5B58\u66F4\u65B0":"\u65B0\u589E\u5382\u5546"}</button>
                <button class="button" type="button" id="provider-form-reset">${p?"\u53D6\u6D88\u7F16\u8F91":"\u6E05\u7A7A\u8868\u5355"}</button>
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
            <div class="provider-pill">\u5171 ${g.length} \u4E2A\u6807\u7B7E\u5206\u7EC4${T>0?` \xB7 \u672A\u6807\u8BB0 ${T} \u53F0`:""}</div>
          </div>
          ${K?`<div class="provider-catalog-grid">${K}</div>`:'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u4E0A\u7684\u5382\u5546\u5206\u5E03\u6570\u636E\u3002\u5148\u7EB3\u7BA1\u51E0\u53F0\u673A\u5668\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u6C47\u603B\u3002</div>'}
        </div>
      </section>
    `}function B(){if(_!=="providers")return;n.getElementById("focus-provider-form")?.addEventListener("click",()=>{E.selectedId=null,E.message=null,N(),Q()}),n.getElementById("providers-sync-placeholder")?.addEventListener("click",()=>{E.message={type:"info",text:"\u4E91\u5382\u5546 API \u540C\u6B65\u5C1A\u672A\u63A5\u5165\uFF0C\u5F53\u524D\u7248\u672C\u652F\u6301\u624B\u5DE5\u5EFA\u6863\u3002\u540E\u7EED\u63A5\u5165\u5382\u5546 API \u540E\u4F1A\u5728\u8FD9\u91CC\u81EA\u52A8\u62C9\u53D6\u5B9E\u4F8B\u4E0E\u8D26\u5355\u3002"},N(),Q()}),n.getElementById("provider-filter-input")?.addEventListener("input",o=>{E.filter=o.target.value;let c=o.target.selectionStart??E.filter.length;N();let v=n.getElementById("provider-filter-input");v?.focus(),typeof v?.setSelectionRange=="function"&&v.setSelectionRange(c,c)}),n.querySelectorAll("[data-provider-edit]").forEach(o=>{o.addEventListener("click",()=>{E.selectedId=o.getAttribute("data-provider-edit"),E.message=null,N(),Q()})}),n.querySelectorAll("[data-provider-delete]").forEach(o=>{o.addEventListener("click",()=>{let c=o.getAttribute("data-provider-delete");c&&se(c)})}),n.getElementById("provider-form-reset")?.addEventListener("click",()=>{E.selectedId=null,E.message=null,N(),Q()}),n.querySelectorAll("[data-provider-region-suggestion]").forEach(o=>{o.addEventListener("click",()=>{let c=n.querySelector('#provider-form [name="regions"]');if(!(c instanceof HTMLInputElement))return;let v=ge(o.getAttribute("data-provider-region-suggestion"),{scope:"region"});if(!v)return;let g=Ds([...eo(c.value),v]);c.value=ca(g),c.focus()})}),n.getElementById("provider-form")?.addEventListener("submit",async o=>{o.preventDefault();let c=o.currentTarget,v=c.querySelector('button[type="submit"]');if(v?.dataset.submitting==="true")return;let g=new FormData(c),C={name:String(g.get("name")||"").trim(),account_name:String(g.get("account_name")||"").trim()||null,website:String(g.get("website")||"").trim()||null,api_endpoint:String(g.get("api_endpoint")||"").trim()||null,regions:Ds(eo(g.get("regions"))),status:String(g.get("status")||"active").trim()||"active",auto_provision_enabled:g.get("auto_provision_enabled")==="on",default_currency:String(g.get("default_currency")||"").trim()||null,monthly_budget:g.get("monthly_budget")===""?null:Number(g.get("monthly_budget")),budget_alert_threshold:g.get("budget_alert_threshold")===""?null:Number(g.get("budget_alert_threshold")),default_overage_price_per_gb:g.get("default_overage_price_per_gb")===""?null:Number(g.get("default_overage_price_per_gb")),billing_contact:String(g.get("billing_contact")||"").trim()||null,cost_note:String(g.get("cost_note")||"").trim()||null,note:String(g.get("note")||"").trim()||null};v&&(v.dataset.submitting="true",v.disabled=!0,v.textContent="\u4FDD\u5B58\u4E2D...");try{let T=D(),j=T?await y(T.id,C):await s(C);E.selectedId=j?.id||T?.id||null,E.message={type:"success",text:T?`\u5DF2\u66F4\u65B0\u4E91\u5382\u5546\uFF1A${C.name}`:`\u5DF2\u65B0\u589E\u4E91\u5382\u5546\uFF1A${C.name}`},await S(),N(),Q()}catch(T){E.message={type:"error",text:T instanceof Error?T.message:"\u4FDD\u5B58\u4E91\u5382\u5546\u5931\u8D25"},N(),Q()}finally{v&&(delete v.dataset.submitting,v.disabled=!1,v.textContent=D()?"\u4FDD\u5B58\u66F4\u65B0":"\u65B0\u589E\u5382\u5546")}})}return{normalizeNodeProviderName:A,normalizeNodeRegionName:m,renderProvidersPage:$,setupProvidersPage:B,summarizeProviders:h}}function no({appState:t,documentRef:e,fetchImpl:s,hydrateRuntimeStore:a,page:n,pageMeta:r,refreshBootstrapCommandDom:l,refreshMetrics:_,renderAccessUsersPage:S,renderMetricsPage:N,renderNodeDetail:k,renderNodeShellPage:L,renderNodesPage:y,renderOverview:w,renderProvidersPage:E,renderProxyProfilesPage:A,renderReleasesPage:m,renderRoutesPage:h,renderSettingsPage:D,renderSystemTemplatesPage:z,renderSystemUsersPage:W,renderTasksPage:J,renderTerminalPage:Y,renderTokensPage:ee,setupAccessUsersPage:Q,setupAssetModal:X,setupManualModal:se,setupMetricsPage:U,setupModal:$,setupNodeDeleteActions:B,setupNodeDetailActions:p,setupNodeTerminal:o,setupNodesFilters:c,setupPlatformKeyActions:v,setupProvidersPage:g,setupProxyProfilesPage:C,setupReleasesPage:T,setupRoutesPage:j,setupSettingsPage:R,setupHoverPanels:O,setupSystemTemplatesPage:i,setupSystemUsersPage:d,setupTasksPage:f,setupTerminalPage:u,setupTokenModal:P,setupTokensPage:V,shellTemplate:K}){let x=null;async function I(){let b=e.getElementById("service-state");if(b)try{let q=await s("/healthz");b.textContent=q.ok?"\u5728\u7EBF":"\u79BB\u7EBF",b.classList.toggle("is-offline",!q.ok)}catch{b.textContent="\u79BB\u7EBF",b.classList.add("is-offline")}}function H(){let b=e.getElementById("nav-node-count");b&&(b.textContent=String(t.nodes.length));let q=e.getElementById("page-content");q&&(n==="overview"?q.innerHTML=w(t.nodes):n==="nodes"?q.innerHTML=y(t.nodes):n==="access-users"?q.innerHTML=S():n==="system-users"?q.innerHTML=W():n==="system-templates"?q.innerHTML=z():n==="proxy-profiles"?q.innerHTML=A():n==="releases"?q.innerHTML=m():n==="node-detail"?q.innerHTML=k(t.nodes):n==="shell"?q.innerHTML=L(t.nodes,t.operations):n==="tasks"?q.innerHTML=J():n==="metrics"?q.innerHTML=N():n==="terminal"?q.innerHTML=Y(t.nodes,t.operations):n==="tokens"?q.innerHTML=ee():n==="providers"?q.innerHTML=E():n==="routes"?q.innerHTML=h(t.nodes):n==="settings"&&(q.innerHTML=D()),c(),u(),B(),p(),o(),f(),U(),V(),Q(),d(),R(),i(),C(),T(),n==="routes"&&j(t.nodes),v(),g(),O(),l())}async function M(){let b=e.getElementById("app");if(!b)return;let q=r[n]||r.overview;b.innerHTML=K(q,n==="node-detail"||n==="shell"?"nodes":n);let Z=e.getElementById("page-content");Z&&(Z.dataset.rendered="0",Z.innerHTML=`
        <div class="page-loading" role="status" aria-live="polite">
          <div class="page-loading-spinner" aria-hidden="true"></div>
          <p>\u6B63\u5728\u52A0\u8F7D\u63A7\u5236\u53F0\u6570\u636E\u2026</p>
        </div>
      `),await a(),n==="metrics"&&await _(),H();let ae=e.getElementById("data-updated-at");ae&&(ae.textContent=new Date().toLocaleTimeString("zh-CN",{hour12:!1}));let ne=e.getElementById("page-refresh");ne&&ne.dataset.bound!=="true"&&(ne.dataset.bound="true",ne.addEventListener("click",()=>{M()})),I(),x||(x=setInterval(()=>void I(),6e4)),Z&&setTimeout(()=>{Z.dataset.rendered="1"},700),$(),se(),X(),P()}return{renderCurrentContent:H,renderPage:M}}function hd(){return{name:"",protocol:"vless",listen_port:"443",transport:"tcp",security:"reality",tls_enabled:!0,reality_enabled:!0,server_name:"",flow:"xtls-rprx-vision",mux_enabled:!1,tag:"",tls_certificate_path:"",tls_key_path:"",tls_alpn:"",tls_min_version:"",tls_max_version:"",reality_private_key_path:"",reality_public_key:"",reality_client_fingerprint:"",reality_short_ids:"",reality_handshake_server:"",reality_handshake_server_port:"443",reality_max_time_difference:"",transport_path:"",transport_host:"",transport_headers:"",http_method:"",grpc_service_name:"",hysteria2_obfs_type:"",hysteria2_obfs_password:"",transport_idle_timeout:"",transport_ping_timeout:"",early_data_header_name:"",max_early_data:"",status:"active",note:"",template:""}}function Ne(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Us(t){return typeof t!="string"?"":t.trim()}function Ce(t){return Us(t)||null}function ua(t){return[...new Set(String(t||"").split(/[\n,]/).map(e=>e.trim()).filter(Boolean))]}function pa(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function ao(t){let e=Number(t);return!Number.isInteger(e)||e<=0?null:e}function Rt(t){return Ne(t?.sing_box)?t.sing_box:Ne(t)?t:{}}function ro(t){let e=Rt(t);return Ne(e.tls)?e.tls:{}}function Hs(t){let e=Rt(t);return Ne(e.reality)?e.reality:{}}function io(t){let e=Rt(t);return Ne(e.transport)?e.transport:{}}function bd(t){if(!Ne(t))return null;let e={...t};return delete e.Host,delete e.host,Object.keys(e).length>0?e:null}function rt(t){if(Array.isArray(t)){let e=t.map(s=>rt(s)).filter(s=>s!==null);return e.length>0?e:null}if(Ne(t)){let e={};for(let[s,a]of Object.entries(t)){let n=rt(a);n!==null&&(e[s]=n)}return Object.keys(e).length>0?e:null}if(typeof t=="string"){let e=t.trim();return e||null}return t===void 0?null:t}function oo(t,e){let s=Us(t);if(!s)return null;let a;try{a=JSON.parse(s)}catch{throw new Error(`${e} \u5FC5\u987B\u662F\u5408\u6CD5 JSON \u5BF9\u8C61\u3002`)}if(!Ne(a))throw new Error(`${e} \u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3002`);return a}function _d(t){if(!t)return"";if(typeof t=="string")return t;try{return JSON.stringify(t,null,2)}catch{return String(t)}}function lo(t){let{appState:e,createProxyProfile:s,deleteProxyProfile:a,documentRef:n,escapeHtml:r,formatDate:l,formatRelativeTime:_,page:S,refreshRuntimeData:N,renderCurrentContent:k,statusClassName:L,statusText:y,updateProxyProfile:w,windowRef:E}=t,A={filter:"",selectedId:null,message:null};function m(){return e.proxyProfiles.find(U=>U.id===A.selectedId)||null}function h(U){if(!U)return hd();let $=ro(U.template),B=Hs(U.template),p=io(U.template),o=Ne(B.handshake)?B.handshake:{},c=Ne(p.headers)?p.headers:null,v=Array.isArray(p.host)?p.host:typeof p.host=="string"?[p.host]:[],g=String(U.transport||"tcp").toLowerCase()==="http"?pa(v):Us(c?.Host||c?.host||"");return{name:String(U.name||""),protocol:String(U.protocol||"vless"),listen_port:String(U.listen_port||"443"),transport:String(U.transport||"tcp"),security:String(U.security||"reality"),tls_enabled:!!U.tls_enabled,reality_enabled:!!U.reality_enabled,server_name:String(U.server_name||""),flow:String(U.flow||""),mux_enabled:!!U.mux_enabled,tag:String(U.tag||""),tls_certificate_path:String($.certificate_path||""),tls_key_path:String($.key_path||""),tls_alpn:pa($.alpn),tls_min_version:String($.min_version||""),tls_max_version:String($.max_version||""),reality_private_key_path:String(B.private_key_path||""),reality_public_key:String(B.public_key||""),reality_client_fingerprint:String(B.client_fingerprint||""),reality_short_ids:pa(B.short_ids??B.short_id),reality_handshake_server:String(o.server||""),reality_handshake_server_port:String(o.server_port||"443"),reality_max_time_difference:String(B.max_time_difference||""),transport_path:String(p.path||""),transport_host:g,transport_headers:c?W(bd(c)):"",http_method:String(p.method||""),grpc_service_name:String(p.service_name||""),hysteria2_obfs_type:String(Rt(U.template).hysteria2?.obfs?.type||""),hysteria2_obfs_password:String(Rt(U.template).hysteria2?.obfs?.password||""),transport_idle_timeout:String(p.idle_timeout||""),transport_ping_timeout:String(p.ping_timeout||""),early_data_header_name:String(p.early_data_header_name||""),max_early_data:p.max_early_data!==void 0&&p.max_early_data!==null?String(p.max_early_data):"",status:String(U.status||"active"),note:String(U.note||""),template:_d(U.template)}}function D(){let U=A.filter.trim().toLowerCase();return U?e.proxyProfiles.filter($=>[$.id,$.name,$.transport,$.security,$.note,$.tag,$.server_name].join(" ").toLowerCase().includes(U)):e.proxyProfiles}function z(){n.getElementById("proxy-profile-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function W(U){if(!Ne(U))return"";try{return JSON.stringify(U,null,2)}catch{return""}}function J(U,$){let B=oo(U,"\u9AD8\u7EA7\u6A21\u677F JSON")||{},p=Ne(B?.sing_box),o=p?{...B}:{},c=Rt(B),v=Ne(c)?{...c}:{},g=rt({...ro(B),certificate_path:Ce($.tls_certificate_path),key_path:Ce($.tls_key_path),alpn:ua($.tls_alpn),min_version:Ce($.tls_min_version),max_version:Ce($.tls_max_version)});if($.security!=="none"||g?v.tls=g||{}:delete v.tls,$.security==="reality"){let T=rt({...Hs(B),private_key_path:Ce($.reality_private_key_path),public_key:Ce($.reality_public_key),client_fingerprint:Ce($.reality_client_fingerprint),short_ids:ua($.reality_short_ids),handshake:{...Ne(Hs(B).handshake)?Hs(B).handshake:{},server:Ce($.reality_handshake_server),server_port:ao($.reality_handshake_server_port)},max_time_difference:Ce($.reality_max_time_difference)});v.reality=T||{}}else delete v.reality;if($.protocol==="hysteria2"){let T=Ne(c.hysteria2)?c.hysteria2:{},j=Ce($.hysteria2_obfs_type),R=Ce($.hysteria2_obfs_password);v.hysteria2=rt({...T,obfs:j||R?{type:j,password:R}:null})}else delete v.hysteria2;if($.transport!=="tcp"){let T=io(B),j=oo($.transport_headers,"\u4F20\u8F93\u5934 JSON")||{},R=$.transport==="ws"||$.transport==="httpupgrade"?rt({...Ne(T.headers)?T.headers:{},...j,...Ce($.transport_host)?{Host:Ce($.transport_host)}:{}}):$.transport==="http"?rt({...Ne(T.headers)?T.headers:{},...j}):null,O=rt({...Us(T.type)===$.transport?T:{},type:$.transport,path:["ws","httpupgrade","http"].includes($.transport)?Ce($.transport_path):null,headers:R,host:$.transport==="http"?ua($.transport_host):null,method:$.transport==="http"?Ce($.http_method):null,service_name:$.transport==="grpc"?Ce($.grpc_service_name):null,idle_timeout:["grpc","http"].includes($.transport)?Ce($.transport_idle_timeout):null,ping_timeout:["grpc","http"].includes($.transport)?Ce($.transport_ping_timeout):null,early_data_header_name:$.transport==="ws"||$.transport==="httpupgrade"?Ce($.early_data_header_name):null,max_early_data:$.transport==="ws"||$.transport==="httpupgrade"?ao($.max_early_data):null});v.transport=O||{type:$.transport}}else delete v.transport;let C=rt(v);return C?p?(o.sing_box=C,o):C:p?(delete o.sing_box,Object.keys(o).length>0?o:null):null}async function Y(U){let $=e.proxyProfiles.find(p=>p.id===U);if(!(!$||!await xe({title:"\u5220\u9664\u534F\u8BAE\u6A21\u677F",message:`\u786E\u8BA4\u5220\u9664\u534F\u8BAE\u6A21\u677F\u201C${$.name||$.id}\u201D\u5417\uFF1F\u5DF2\u6302\u5728\u8BE5\u6A21\u677F\u4E0A\u7684\u63A5\u5165\u7528\u6237\u4E0B\u6B21\u53D1\u5E03\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u3002`,confirmLabel:"\u5220\u9664",danger:!0})))try{await a($.id),A.selectedId===$.id&&(A.selectedId=null),A.message={type:"success",text:`\u5DF2\u5220\u9664\u534F\u8BAE\u6A21\u677F\uFF1A${$.name||$.id}`},await N(),k()}catch(p){A.message={type:"error",text:p instanceof Error?p.message:"\u5220\u9664\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},k()}}async function ee(U){let $=e.proxyProfiles.find(B=>B.id===U);if($)try{let B=await yi($.id);await N(),A.selectedId=B?.id||A.selectedId,A.message={type:"success",text:`\u5DF2\u514B\u9686\u4E3A\u8349\u7A3F\u6A21\u677F\uFF1A${B?.name||$.name||$.id}`},k(),z()}catch(B){A.message={type:"error",text:B instanceof Error?B.message:"\u514B\u9686\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},k()}}function Q(){let U=m(),$=h(U),B=D(),p=e.proxyProfiles.filter(f=>String(f.status||"active")==="active").length,o=e.proxyProfiles.filter(f=>f.reality_enabled).length,c=e.proxyProfiles.filter(f=>f.mux_enabled).length,v=U?e.accessUsers.filter(f=>f.profile_id===U.id).length:0,g=U?e.configReleases.filter(f=>f.profile_id===U.id).length:0,C=U?[["\u534F\u8BAE\u6808",`${String(U.protocol||"vless").toUpperCase()} / ${String(U.transport||"tcp").toUpperCase()} / ${String(U.security||"reality").toUpperCase()}`],["\u76D1\u542C\u7AEF\u53E3",String(U.listen_port||"-")],["\u5DF2\u6302\u7528\u6237",`${v} \u4E2A`],["\u5386\u53F2\u53D1\u5E03",`${g} \u6B21`]]:[["\u6A21\u677F\u76EE\u6807","\u7EDF\u4E00\u534F\u8BAE\u4E3B\u6570\u636E"],["\u63A8\u8350\u65B9\u5F0F","\u5148\u7ED3\u6784\u5316\uFF0C\u540E\u8865\u9AD8\u7EA7 JSON"],["\u590D\u7528\u8303\u56F4","\u63A5\u5165\u7528\u6237 / \u53D1\u5E03\u4E2D\u5FC3 / \u5206\u4EAB\u94FE\u8DEF"],["\u7EF4\u62A4\u7B56\u7565","\u4E00\u4E2A\u533A\u57DF\u4E00\u5957\u6A21\u677F\u66F4\u7A33"]],T=U?`\u5F53\u524D\u6A21\u677F\u5DF2\u5173\u8054 ${v} \u4E2A\u63A5\u5165\u7528\u6237\uFF0C\u4FEE\u6539\u540E\u5EFA\u8BAE\u5230\u53D1\u5E03\u4E2D\u5FC3\u91CD\u65B0\u4E0B\u53D1\u3002`:"\u5148\u6536\u53E3\u9AD8\u9891\u534F\u8BAE\u53C2\u6570\uFF0C\u518D\u628A\u8FB9\u89D2\u80FD\u529B\u7559\u7ED9\u9AD8\u7EA7 JSON\uFF0C\u907F\u514D\u6BCF\u6B21\u53D1\u5E03\u90FD\u624B\u5DE5\u62FC\u6A21\u677F\u3002",j=e.configReleases.filter(f=>U?f.profile_id===U.id:!0),R=[...j].sort((f,u)=>new Date(u.created_at||0).getTime()-new Date(f.created_at||0).getTime()).slice(0,6),O=j.length-R.length,i=R.length?R.map(f=>{let u=String(f.status||"").toLowerCase()==="failed"?null:ys(f);return`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${r(f.title||f.id)}</strong>
                  <span class="tiny">${r(f.profile_id===U?.id?"\u5F53\u524D\u6A21\u677F\u5DF2\u53C2\u4E0E\u6B64\u53D1\u5E03":e.proxyProfiles.find(P=>P.id===f.profile_id)?.name||f.profile_id||"\u672A\u6307\u5B9A\u6A21\u677F")}</span>
                  <span class="tiny">${l(f.created_at)} \xB7 ${r(_(f.created_at))}</span>
                  ${u?.detail?`<span class="tiny">${r(u.detail)}</span>`:""}
                </div>
                <div class="ops-table-actions">
                  <span class="${L(f.status)}">${y(f.status)}</span>
                  ${u?.warn?`<span class="badge badge-degraded">${r(u.label)}</span>`:""}
                  ${f.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(f.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:""}
                </div>
              </article>
            `}).join(""):`<div class="empty">${U?"\u5F53\u524D\u6A21\u677F\u8FD8\u6CA1\u6709\u53D1\u5E03\u8BB0\u5F55\u3002":"\u8FD8\u6CA1\u6709\u534F\u8BAE\u6A21\u677F\u53D1\u5E03\u8BB0\u5F55\u3002"}</div>`,d=B.length?B.map(f=>{let u=e.accessUsers.filter(P=>P.profile_id===f.id).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(f.name||f.id)}</span>
                    <span class="node-id mono">${r(f.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-chip-list">
                    <span class="pill">${r(String(f.protocol||"vless").toUpperCase())}</span>
                    <span class="pill">${r(String(f.transport||"tcp").toUpperCase())}</span>
                    <span class="pill">${r(String(f.security||"reality").toUpperCase())}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(String(f.listen_port||"-"))}</strong>
                    <span class="tiny">${f.server_name?r(f.server_name):"\u672A\u8BBE\u7F6E\u57DF\u540D"}</span>
                  </div>
                </td>
                <td><span class="${L(f.status)}">${y(f.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${u}</strong>
                    <span class="tiny">${f.updated_at?`\u66F4\u65B0\u4E8E ${_(f.updated_at)}`:"\u5C1A\u65E0\u63A5\u5165\u7528\u6237"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-proxy-profile-edit="${r(f.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-proxy-profile-clone="${r(f.id)}">\u514B\u9686</button>
                    <button class="button ghost" type="button" data-proxy-profile-delete="${r(f.id)}">\u5220\u9664</button>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${p}</div><div class="stat-foot">\u72B6\u6001\u4E3A\u53EF\u7528\uFF0C\u53EF\u7EE7\u7EED\u7ED9\u63A5\u5165\u7528\u6237\u7ED1\u5B9A\u7684\u6A21\u677F\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">Reality \u6A21\u677F</div><div class="stat-value">${o}</div><div class="stat-foot">\u5DF2\u542F\u7528 Reality \u7684\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F00\u542F Mux</div><div class="stat-value">${c}</div><div class="stat-foot">\u5DF2\u5F00\u542F\u590D\u7528\u7684\u6A21\u677F\uFF0C\u9002\u5408\u9AD8\u5E76\u53D1\u573A\u666F\u7EDF\u4E00\u5207\u6362\u3002</div></div></article>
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
                  <input id="proxy-profile-filter" value="${r(A.filter)}" placeholder="\u540D\u79F0 / \u7AEF\u53E3 / \u57DF\u540D / \u6807\u7B7E / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="proxy-profile-create-empty">\u65B0\u5EFA\u7A7A\u767D\u6A21\u677F</button>
              </div>
            </div>
            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u6A21\u677F</th><th>\u534F\u8BAE\u6808</th><th>\u76D1\u542C</th><th>\u72B6\u6001</th><th>\u5DF2\u6302\u7528\u6237</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${d}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${U?"\u5F53\u524D\u6A21\u677F\u7126\u70B9":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${U?"\u5148\u786E\u8BA4\u6A21\u677F\u8BED\u4E49\u548C\u590D\u7528\u9762\uFF0C\u518D\u8FDB\u5165\u5B8C\u6574\u7F16\u8F91\u5668\u3002":"\u9996\u5C4F\u53EA\u4FDD\u7559\u6A21\u677F\u53F0\u8D26\u548C\u4E0A\u4E0B\u6587\uFF0C\u5B8C\u6574\u7F16\u8F91\u5668\u653E\u5230\u4E0B\u4E00\u6BB5\u5355\u72EC\u5C55\u5F00\u3002"} </p>
                </div>
              </div>
              ${U?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u6A21\u677F</span>
                        <strong>${r(U.name||U.id)}</strong>
                        <p class="tiny mono">${r(U.id||"-")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u534F\u8BAE\u6808</span><strong>${r(`${String(U.protocol||"vless").toUpperCase()} / ${String(U.transport||"tcp").toUpperCase()} / ${String(U.security||"reality").toUpperCase()}`)}</strong></div>
                        <div class="kv-row"><span>\u76D1\u542C\u7AEF\u53E3</span><strong>${r(String(U.listen_port||"-"))}</strong></div>
                        <div class="kv-row"><span>\u5DF2\u6302\u7528\u6237</span><strong>${r(String(v))} \u4E2A</strong></div>
                        <div class="kv-row"><span>\u5386\u53F2\u53D1\u5E03</span><strong>${r(String(g))} \u6B21</strong></div>
                      </div>
                      <p class="tiny">${r(T)}</p>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u628A\u9AD8\u9891\u53C2\u6570\u7ED3\u6784\u5316</strong><p>TLS\u3001Reality\u3001\u4F20\u8F93\u5C42\u3001\u76D1\u542C\u7AEF\u53E3\u4F18\u5148\u5199\u6210\u7ED3\u6784\u5316\u5B57\u6BB5\uFF0C\u522B\u628A\u6240\u6709\u89C4\u5219\u90FD\u585E\u8FDB JSON\u3002</p></div>
                      <div class="event"><strong>\u4E00\u5957\u6A21\u677F\u5BF9\u5E94\u4E00\u7C7B\u5165\u53E3</strong><p>\u6309\u533A\u57DF\u3001\u534F\u8BAE\u6808\u6216\u5165\u53E3\u7C7B\u578B\u62C6\u6A21\u677F\uFF0C\u540E\u7EED\u53D1\u5E03\u3001\u5206\u4EAB\u548C\u95EE\u9898\u5B9A\u4F4D\u90FD\u4F1A\u6E05\u695A\u5F88\u591A\u3002</p></div>
                      <div class="event"><strong>\u53D1\u5E03\u524D\u5148\u770B\u590D\u7528\u9762</strong><p>${r(T)}</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-proxy-profile-form">${U?"\u7F16\u8F91\u5F53\u524D\u6A21\u677F":"\u65B0\u5EFA\u6A21\u677F"}</button>
                <a class="button ghost" href="/releases.html">\u53BB\u53D1\u5E03\u4E2D\u5FC3</a>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${U?"\u6700\u8FD1\u5173\u8054\u53D1\u5E03":"\u6700\u8FD1\u6A21\u677F\u53D1\u5E03"}</h3>
                  <p>${U?"\u5148\u770B\u8FD9\u4E2A\u6A21\u677F\u6700\u8FD1\u662F\u5426\u771F\u7684\u88AB\u53D1\u5E03\u8FC7\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u8C03\u6574\u3002":"\u6A21\u677F\u6539\u52A8\u6700\u7EC8\u90FD\u8981\u56DE\u5230\u53D1\u5E03\u4E2D\u5FC3\u505A\u771F\u5B9E\u4E0B\u53D1\u3002"} </p>
                </div>
              </div>
              <div class="ops-soft-list">${i}</div>
              ${O>0?`<p class="tiny">\u53E6\u6709 ${O} \u6761${U?"\u5386\u53F2\u53D1\u5E03":"\u53D1\u5E03\u8BB0\u5F55"}\u672A\u5C55\u793A\uFF0C\u5171 ${j.length} \u6761\u3002</p>`:""}
            </div>
          </article>
        </aside>
      </section>

      <section class="workspace fade-up ops-profile-editor-stage">
        <article class="panel" id="proxy-profile-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${U?"\u7F16\u8F91\u534F\u8BAE\u6A21\u677F":"\u65B0\u5EFA\u534F\u8BAE\u6A21\u677F"}</h3>
                <p>${U?"\u8FD9\u91CC\u4FDD\u7559\u5B8C\u6574\u7F16\u8F91\u5668\uFF0C\u4FBF\u4E8E\u96C6\u4E2D\u5904\u7406\u6A21\u677F\u7ED3\u6784\u548C\u9AD8\u7EA7\u53C2\u6570\u3002":"\u628A\u5B8C\u6574\u7F16\u8F91\u5668\u653E\u5230\u7B2C\u4E8C\u5DE5\u4F5C\u533A\uFF0C\u9996\u5C4F\u53EA\u505A\u53F0\u8D26\u4E0E\u7126\u70B9\u5224\u65AD\u3002"} </p>
              </div>
              ${U?`<span class="pill mono">${r(U.id)}</span>`:""}
            </div>

            <form id="proxy-profile-form" class="stack proxy-profile-form-shell">
              <div class="proxy-profile-form-overview">
                ${C.map(([f,u])=>`
                      <div class="proxy-profile-form-overview-card">
                        <span>${r(f)}</span>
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
                  <div class="field" data-show-protocol="vless">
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
                <button class="button primary" type="submit">${U?"\u4FDD\u5B58\u6A21\u677F":"\u521B\u5EFA\u6A21\u677F"}</button>
                <button class="button" type="button" id="proxy-profile-form-reset">\u91CD\u7F6E</button>
                ${U?'<button class="button ghost" type="button" id="proxy-profile-delete-current">\u5220\u9664\u5F53\u524D\u6A21\u677F</button>':""}
              </div>
            </form>

            ${A.message?`<div class="message ${A.message.type}">${r(A.message.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function X(){let U=String(n.getElementById("proxy-profile-protocol")?.value||"vless").toLowerCase(),$=String(n.getElementById("proxy-profile-transport")?.value||"tcp").toLowerCase(),B=String(n.getElementById("proxy-profile-security")?.value||"reality").toLowerCase(),p=U==="hysteria2"?"tls":B,o=U==="hysteria2"?"udp":$;n.querySelectorAll("[data-show-protocol], [data-show-transport], [data-show-security]").forEach(c=>{let v=String(c.dataset.showProtocol||"").split(",").map(j=>j.trim()).filter(Boolean),g=String(c.dataset.showTransport||"").split(",").map(j=>j.trim()).filter(Boolean),C=String(c.dataset.showSecurity||"").split(",").map(j=>j.trim()).filter(Boolean),T=!0;v.length&&!v.includes(U)&&(T=!1),g.length&&!g.includes(o)&&(T=!1),C.length&&!C.includes(p)&&(T=!1),c.hidden=!T})}function se(){S==="proxy-profiles"&&(n.getElementById("focus-proxy-profile-form")?.addEventListener("click",()=>{A.message=null,A.selectedId||k(),z()}),n.getElementById("proxy-profile-filter")?.addEventListener("input",U=>{A.filter=U.currentTarget.value,clearTimeout(A._filterTimer),A._filterTimer=setTimeout(()=>{k();let $=n.getElementById("proxy-profile-filter");if($){$.focus();let B=Math.min(A.filter.length,$.value.length);$.setSelectionRange(B,B)}},260)}),["proxy-profile-protocol","proxy-profile-transport","proxy-profile-security"].forEach(U=>{n.getElementById(U)?.addEventListener("change",()=>{X()})}),X(),n.getElementById("proxy-profile-create-empty")?.addEventListener("click",()=>{A.selectedId=null,A.message=null,k(),z()}),n.getElementById("proxy-profile-form-reset")?.addEventListener("click",()=>{A.selectedId=null,A.message=null,k()}),n.getElementById("proxy-profile-preview")?.addEventListener("click",()=>{let U=n.getElementById("proxy-profile-template")?.value||"",$=n.getElementById("proxy-profile-preview-output");if(!$)return;let B=String(U).trim();if(!B){$.textContent="\u5F53\u524D\u6CA1\u6709\u586B\u5199\u9AD8\u7EA7\u6A21\u677F JSON\u3002\u7ED3\u6784\u5316\u5B57\u6BB5\u4F1A\u5728\u4FDD\u5B58\u65F6\u81EA\u52A8\u5408\u5E76\u3002",$.classList.remove("is-error"),$.hidden=!1;return}try{let p=JSON.parse(B);$.textContent=`\u6A21\u677F JSON \u8BED\u6CD5\u6B63\u786E\u3002

${JSON.stringify(p,null,2)}`,$.classList.remove("is-error")}catch(p){$.textContent=`\u6A21\u677F JSON \u89E3\u6790\u5931\u8D25\uFF1A${p instanceof Error?p.message:"\u683C\u5F0F\u9519\u8BEF"}`,$.classList.add("is-error")}$.hidden=!1}),n.querySelectorAll("[data-proxy-profile-edit]").forEach(U=>{U.addEventListener("click",$=>{A.selectedId=$.currentTarget.dataset.proxyProfileEdit||null,A.message=null,k(),z()})}),n.querySelectorAll("[data-proxy-profile-clone]").forEach(U=>{U.addEventListener("click",$=>{ee($.currentTarget.dataset.proxyProfileClone||"")})}),n.querySelectorAll("[data-proxy-profile-delete]").forEach(U=>{U.addEventListener("click",$=>{Y($.currentTarget.dataset.proxyProfileDelete||"")})}),n.getElementById("proxy-profile-delete-current")?.addEventListener("click",()=>{A.selectedId&&Y(A.selectedId)}),n.getElementById("proxy-profile-form")?.addEventListener("submit",async U=>{U.preventDefault();let $=U.currentTarget,B=new FormData($),p=String(B.get("security")||"reality").trim()||"reality",o=String(B.get("transport")||"tcp").trim()||"tcp",c=String(B.get("protocol")||"vless").trim()||"vless",v=c==="hysteria2"?"tls":p,g=c==="hysteria2"?"udp":o,C={name:String(B.get("name")||"").trim(),protocol:c,listen_port:Number(B.get("listen_port"))||Number(B.get("listen_port")||0)||null,transport:g,security:v,tls_enabled:v!=="none",reality_enabled:c==="vless"&&v==="reality",mux_enabled:B.get("mux_enabled")==="on",server_name:String(B.get("server_name")||"").trim()||null,flow:c==="vless"&&v!=="none"&&String(B.get("flow")||"").trim()||null,tag:String(B.get("tag")||"").trim()||null,status:String(B.get("status")||"active").trim()||"active",note:String(B.get("note")||"").trim()||null,template:null};if(!C.name){oe("\u8BF7\u5148\u586B\u5199\u6A21\u677F\u540D\u79F0\u3002",{tone:"warn"});return}if(!C.listen_port){oe("\u8BF7\u5148\u586B\u5199\u76D1\u542C\u7AEF\u53E3\u3002",{tone:"warn"});return}if(c==="vmess"&&v==="reality"){oe("VMess \u5F53\u524D\u4EC5\u652F\u6301 TLS \u6216\u65E0\u52A0\u5BC6\uFF0C\u4E0D\u652F\u6301 Reality\u3002",{tone:"warn"});return}try{C.template=J(B.get("template"),{security:v,protocol:c,transport:g,tls_certificate_path:B.get("tls_certificate_path"),tls_key_path:B.get("tls_key_path"),tls_alpn:B.get("tls_alpn"),tls_min_version:B.get("tls_min_version"),tls_max_version:B.get("tls_max_version"),reality_private_key_path:B.get("reality_private_key_path"),reality_public_key:B.get("reality_public_key"),reality_client_fingerprint:B.get("reality_client_fingerprint"),reality_short_ids:B.get("reality_short_ids"),reality_handshake_server:B.get("reality_handshake_server"),reality_handshake_server_port:B.get("reality_handshake_server_port"),reality_max_time_difference:B.get("reality_max_time_difference"),transport_path:B.get("transport_path"),transport_host:B.get("transport_host"),transport_headers:B.get("transport_headers"),http_method:B.get("http_method"),grpc_service_name:B.get("grpc_service_name"),hysteria2_obfs_type:B.get("hysteria2_obfs_type"),hysteria2_obfs_password:B.get("hysteria2_obfs_password"),transport_idle_timeout:B.get("transport_idle_timeout"),transport_ping_timeout:B.get("transport_ping_timeout"),early_data_header_name:B.get("early_data_header_name"),max_early_data:B.get("max_early_data")})}catch(R){oe(R instanceof Error?R.message:"\u9AD8\u7EA7\u6A21\u677F JSON \u89E3\u6790\u5931\u8D25",{tone:"danger"});return}let T=$.querySelector('button[type="submit"]');T&&(T.disabled=!0);let j=!!A.selectedId;try{let R=j?await w(A.selectedId,C):await s(C);await N(),A.selectedId=R?.id||A.selectedId,A.message={type:"success",text:j?"\u534F\u8BAE\u6A21\u677F\u5DF2\u4FDD\u5B58\u3002":"\u534F\u8BAE\u6A21\u677F\u5DF2\u521B\u5EFA\u3002"},!j&&R?.id&&(A.selectedId=R.id),k(),z()}catch(R){A.message={type:"error",text:R instanceof Error?R.message:"\u4FDD\u5B58\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},k(),z()}}))}return{renderProxyProfilesPage:Q,setupProxyProfilesPage:se}}function $d(){return{name:"",note:"",node_ids:[]}}function co(t){let{appState:e,createConfigRelease:s,createNodeGroup:a,deleteNodeGroup:n,documentRef:r,escapeHtml:l,formatDate:_,formatDateTime:S,formatRelativeTime:N,page:k,refreshRuntimeData:L,renderCurrentContent:y,rollbackConfigRelease:w,statusClassName:E,statusText:A,updateNodeGroup:m}=t,h={filter:"",selectedGroupId:null,releaseMessage:null,groupMessage:null,rollbackBusyId:null};function D(){return e.nodeGroups.find(i=>i.id===h.selectedGroupId)||null}function z(i){return i?{name:String(i.name||""),note:String(i.note||""),node_ids:Array.isArray(i.node_ids)?i.node_ids:[]}:$d()}function W(i){let d=e.nodes.find(f=>f.id===i);return d?.name||d?.hostname||d?.id||i}function J(i){return e.proxyProfiles.find(d=>d.id===i)?.name||"\u672A\u6307\u5B9A"}function Y(i){return i?.summary&&typeof i.summary=="object"?i.summary:{}}function ee(i){return e.accessUsers.find(f=>f.id===i)?.name||i}function Q(){let i=new Map;for(let d of e.configReleases)String(d.status||"")!=="success"||!d.profile_id||i.has(d.profile_id)||i.set(d.profile_id,d);return i}function X(i,d){if(String(i.status||"")!=="success")return!1;let f=d.get(i.profile_id);return!!f&&f.id!==i.id}function se(i,d){let f=Array.isArray(i?.access_user_ids)?i.access_user_ids:[],u=Array.isArray(d?.access_user_ids)?d.access_user_ids:[],P=V=>V.map(K=>ee(K));return{lost:P(u.filter(V=>!f.includes(V))),restored:P(f.filter(V=>!u.includes(V)))}}function U(i){let d=String(i||"").trim();return d?d.slice(0,8):"\u672A\u751F\u6210"}function $(i){let d=i.apply_summary||{},f=Number(i.landing_node_count||i.total_nodes||0),u=Number(i.entry_node_count||0);return`${u>0?`\u843D\u5730 ${f} / \u5165\u53E3 ${u}`:`\u8282\u70B9 ${f}`} \xB7 \u6210\u529F ${Number(d.success||0)} / \u5931\u8D25 ${Number(d.failed||0)} / \u5DF2\u5E94\u7528 ${Number(d.applied||0)} / \u4EC5\u6E32\u67D3 ${Number(d.rendered_only||0)}`}function B(i){let d=Array.isArray(i?.deployments)?i.deployments:[];return d.length?`
      <div class="release-deployments">
        ${d.map(f=>{let u=Array.isArray(f.route_roles)?f.route_roles:[],P=f.artifact_engine||f.engine||null,V=f.config_digest||null,K=f.reachability==="failed"||f.reachability==="partial";return`
              <div class="release-deployment-row">
                <div class="release-deployment-main">
                  <strong>${l(f.node_name||f.node_id||"-")}</strong>
                  <span class="${E(f.status)}">${A(f.status)}</span>
                  ${K?'<span class="badge badge-degraded">\u5165\u53E3\u672A\u901A\u8FC7</span>':""}
                  ${P?`<span class="pill">${l(String(P).toUpperCase())}</span>`:""}
                  ${u.length?`<span class="tiny">\u89D2\u8272 ${l(u.join(" / "))}</span>`:""}
                </div>
                <div class="release-deployment-sub">
                  ${V?`<span class="tiny mono">digest ${l(String(V).slice(0,8))}</span>`:""}
                  ${f.config_path?`<span class="tiny mono">${l(f.config_path)}</span>`:""}
                </div>
                ${f.note?`<p class="tiny release-deployment-note">${l(f.note)}</p>`:""}
              </div>
            `}).join("")}
      </div>
    `:'<div class="empty">\u8BE5\u53D1\u5E03\u8BB0\u5F55\u6CA1\u6709\u9010\u8282\u70B9\u660E\u7EC6\u3002</div>'}function p(i,d,f){let u=f.get(i.profile_id)?.id===i.id;return`
      <div class="ops-chip-list">
        <span class="pill">${l(String(d.engine||"managed").toUpperCase())}</span>
        <span class="pill">${l(String(d.action_type||"publish").toUpperCase())}</span>
        ${u?'<span class="pill">\u5F53\u524D\u751F\u6548</span>':""}
        ${X(i,f)?'<span class="pill" title="\u8FD9\u6761\u8BB0\u5F55\u53EF\u4EE5\u4F5C\u4E3A\u56DE\u6EDA\u76EE\u6807\uFF1A\u884C\u5C3E\u300C\u56DE\u6EDA\u5230\u6B64\u7248\u672C\u300D\u4F1A\u628A\u5B83\u5B58\u50A8\u7684\u914D\u7F6E\u91CD\u65B0\u4E0B\u53D1\u5230\u8282\u70B9\u3002">\u53EF\u56DE\u6EDA</span>':""}
      </div>
    `}function o(i){let d=Array.isArray(i.failed_nodes_sample)?i.failed_nodes_sample:[];return d.length?d.map(f=>`${f.hostname||f.node_id||"unknown"} \xB7 ${f.reason_code||"publish_failed"}`).join("\uFF1B"):""}function c(){let i=h.filter.trim().toLowerCase();if(!i)return e.configReleases;let d={\u6210\u529F:"success",\u53EF\u7528:"success",\u5931\u8D25:"failed",\u5F02\u5E38:"failed",\u6267\u884C\u4E2D:"running",\u6392\u961F:"queued",\u6392\u961F\u4E2D:"queued",\u90E8\u5206:"partial",\u90E8\u5206\u6210\u529F:"partial",\u5DF2\u505C\u7528:"disabled",\u5DF2\u8FC7\u671F:"expired"},f=d[i]?d[i]:i;return e.configReleases.filter(u=>[u.id,u.title,u.status,u.profile_id,u.operation_id,JSON.stringify(u.summary||{})].join(" ").toLowerCase().includes(f))}function v(){r.getElementById("release-builder-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function g(){r.getElementById("node-group-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}async function C(i){let d=e.nodeGroups.find(u=>u.id===i);if(!(!d||!await xe({title:"\u5220\u9664\u8282\u70B9\u7EC4",message:`\u786E\u8BA4\u5220\u9664\u8282\u70B9\u7EC4\u201C${d.name||d.id}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0})))try{await n(d.id),h.selectedGroupId===d.id&&(h.selectedGroupId=null),h.groupMessage={type:"success",text:`\u5DF2\u5220\u9664\u8282\u70B9\u7EC4\uFF1A${d.name||d.id}`},await L(),y()}catch(u){h.groupMessage={type:"error",text:u instanceof Error?u.message:"\u5220\u9664\u8282\u70B9\u7EC4\u5931\u8D25"},y()}}async function T(i){let d=e.configReleases.find(F=>F.id===i);if(!d||h.rollbackBusyId)return;let f=Y(d),u=Q().get(d.profile_id)||null,P=se(d,u),V=[`\u76EE\u6807\u53D1\u5E03\uFF1A${d.title||d.id} \xB7 ${S(d.created_at)} \xB7 ${Number(f.landing_node_count||f.total_nodes||0)} \u53F0\u8282\u70B9`,`\u5F53\u524D\u751F\u6548\uFF1A${u?.version||u?.id||"\u65E0"}`];if(P.lost.length&&V.push(`\u6CE8\u610F\uFF1A\u56DE\u6EDA\u540E\u8FD9\u4E9B\u63A5\u5165\u7528\u6237\u4F1A\u6682\u65F6\u62FF\u4E0D\u5230\u914D\u7F6E\uFF1A${P.lost.join("\u3001")}`),P.restored.length&&V.push(`\u56DE\u6EDA\u540E\u4F1A\u91CD\u65B0\u542F\u7528\uFF1A${P.restored.join("\u3001")}`),V.push("\u56DE\u6EDA\u4F1A\u91CD\u65B0\u4E0B\u53D1\u76EE\u6807\u53D1\u5E03\u5B58\u50A8\u7684\u914D\u7F6E\uFF0C\u5E76\u751F\u6210\u4E00\u6761\u65B0\u7684\u53D1\u5E03\u8BB0\u5F55\u3002"),!!await xe({title:`\u56DE\u6EDA\u5230 ${d.version||d.id}`,message:`\u786E\u8BA4\u628A\u534F\u8BAE\u6A21\u677F\u300C${J(d.profile_id)}\u300D\u56DE\u6EDA\u5230 ${d.version||d.id}\uFF1F${V.join(" ")}`,confirmLabel:"\u56DE\u6EDA",danger:!0})){h.rollbackBusyId=d.id,y();try{let F=await w(d.id,{operator:"console"});await L();let I=((Y(F?.release).rollback_diff||null)?.lost_users||[]).map(H=>H?.name||H?.id).filter(Boolean);h.releaseMessage={type:"success",text:[F?.operation?.id?`\u56DE\u6EDA\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${F.operation.id}`:"\u56DE\u6EDA\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u7B49\u5F85\u6267\u884C\u94FE\u8DEF\u8FD4\u56DE\u3002",I.length?`\u56DE\u6EDA\u540E\u6682\u4E0D\u53EF\u7528\u7684\u63A5\u5165\u7528\u6237\uFF1A${I.join("\u3001")}`:""].filter(Boolean).join(" ")}}catch(F){h.releaseMessage={type:"error",text:F instanceof Error?F.message:"\u89E6\u53D1\u56DE\u6EDA\u5931\u8D25"}}finally{h.rollbackBusyId=null,y(),v()}}}function j(i=[]){return i.length?`
      <div class="ops-chip-list">
        ${i.slice(0,3).map(d=>`<span class="pill">${l(e.nodeGroups.find(f=>f.id===d)?.name||d)}</span>`).join("")}
        ${i.length>3?`<span class="pill">+${i.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u9009\u62E9\u8282\u70B9\u7EC4</span>'}function R(){let i=D(),d=z(i),f=c(),u=e.configReleases.filter(b=>String(b.status||"new")==="running").length,P=new Set(e.nodeGroups.flatMap(b=>Array.isArray(b.node_ids)?b.node_ids:[])).size,V=Array.isArray(i?.node_ids)?i.node_ids.length:0,K=[["\u534F\u8BAE\u6A21\u677F",`${e.proxyProfiles.length} \u5957`],["\u63A5\u5165\u7528\u6237",`${e.accessUsers.length} \u4E2A`],["\u8282\u70B9\u7EC4",`${e.nodeGroups.length} \u4E2A`],["\u8FD0\u884C\u4E2D\u53D1\u5E03",`${u} \u6B21`]],F=i?[["\u5F53\u524D\u8282\u70B9\u7EC4",i.name||i.id],["\u8986\u76D6\u8282\u70B9",`${V} \u53F0`],["\u5907\u6CE8",i.note||"\u672A\u586B\u5199"],["\u9002\u7528\u65B9\u5F0F","\u4F9B\u53D1\u5E03\u4E3B\u6D41\u7A0B\u590D\u7528"]]:[["\u5F53\u524D\u8282\u70B9\u7EC4","\u672A\u9009\u62E9"],["\u8986\u76D6\u8282\u70B9",`${P} \u53F0`],["\u5EFA\u8BAE\u65B9\u5F0F","\u6309\u5165\u53E3 / \u4E2D\u8F6C / \u843D\u5730\u533A\u5206"],["\u9002\u7528\u65B9\u5F0F","\u5148\u5C0F\u7EC4\u8BD5\u53D1\u518D\u653E\u5927"]],x=Q(),I=f.length?f.map(b=>{let q=Y(b),Z=X(b,x),ae=String(b.status||"").toLowerCase()==="failed"?null:ys(b),ne=q.rollback_diff&&typeof q.rollback_diff=="object"?q.rollback_diff:null,G=Array.isArray(b.access_user_ids)?b.access_user_ids.length:0,le=Array.isArray(b.node_group_ids)?b.node_group_ids.length:0,ue=bi(e.costs.releases,b.id);return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(b.title||b.id)}</span>
                    <span class="node-id mono">${l(b.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <span class="${E(b.status)}">${A(b.status)}</span>
                    ${ae?.warn?`<span class="badge badge-degraded">${l(ae.label)}</span>`:""}
                    ${ae?.status==="skipped"?`<span class="pill">${l(ae.label)}</span>`:""}
                    <span class="tiny">${l(q.delivery_mode||"snapshot_only")}</span>
                    ${ae?.detail?`<span class="tiny">${l(ae.detail)}</span>`:""}
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(J(b.profile_id))}</strong>
                    <span class="tiny">${l(`${G} \u4E2A\u63A5\u5165\u7528\u6237 / ${le} \u4E2A\u8282\u70B9\u7EC4`)}</span>
                    ${q.change_summary?`<span class="tiny">${l(q.change_summary)}</span>`:""}
                    ${ne?.lost_users?.length?`<span class="tiny">\u56DE\u6EDA\u540E\u6682\u4E0D\u53EF\u7528\uFF1A${l(ne.lost_users.map(me=>me?.name||me?.id).filter(Boolean).join("\u3001"))}</span>`:""}
                    <span class="tiny">\u4F30\u7B97\u6708\u6210\u672C ${l(Ie(ue?.totals_by_currency,ue?.incomplete_node_count?"\u90E8\u5206\u8282\u70B9\u6210\u672C\u7F3A\u5931":"\u5F85\u8865"))}</span>
                  </div>
                  ${p(b,q,x)}
                </td>
                <td>
                  ${j(b.node_group_ids)}
                  <div class="ops-inline-meta">
                    <span class="tiny">${l($(q))}</span>
                    <span class="tiny">\u5355\u7528\u6237\u7EA6 ${l(Ie(ue?.per_user_totals_by_currency,ue?.active_access_user_count?"\u5F85\u8865":"\u672A\u53C2\u4E0E\u5206\u644A"))}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(b.version||"v1"))}</strong>
                    <span class="tiny">${S(b.created_at)} \xB7 digest ${l(U(q.config_digest_after))}</span>
                    ${q.based_on_release_id?`<span class="tiny">\u57FA\u7EBF ${l(q.based_on_release_id)}</span>`:""}
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-release-toggle="${l(b.id)}">\u9010\u8282\u70B9</button>
                    ${Z?`<button class="button ghost" type="button" data-release-rollback="${l(b.id)}"${h.rollbackBusyId?" disabled":""}>${h.rollbackBusyId===b.id?"\u56DE\u6EDA\u4E2D...":"\u56DE\u6EDA\u5230\u6B64\u7248\u672C"}</button>`:""}
                    ${b.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(b.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                  </div>
                  ${o(q)?`<div class="ops-inline-meta"><span class="tiny">\u5931\u8D25\u6837\u672C\uFF1A${l(o(q))}</span></div>`:""}
                </td>
              </tr>
              <tr class="release-detail-row" id="release-detail-${l(b.id)}" hidden>
                <td colspan="6">
                  <div class="release-detail-body">
                    <div class="release-detail-head">
                      <strong>\u9010\u8282\u70B9\u53D1\u5E03\u660E\u7EC6</strong>
                      <span class="tiny">${Array.isArray(b.deployments)?b.deployments.length:0} \u53F0\u8282\u70B9</span>
                    </div>
                    ${B(b)}
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">${e.configReleases.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u53D1\u5E03\u8BB0\u5F55\u3002":"\u8FD8\u6CA1\u6709\u53D1\u5E03\u8BB0\u5F55\u3002\u5148\u9009\u6A21\u677F\u3001\u7528\u6237\u548C\u8282\u70B9\u7EC4\u53D1\u4E00\u7248\u8BD5\u8BD5\u3002"}</div>
          </td>
        </tr>
      `,H=i?e.configReleases.filter(b=>Array.isArray(b.node_group_ids)&&b.node_group_ids.includes(i.id)).length:0,M=e.nodeGroups.length?e.nodeGroups.map(b=>{let q=Array.isArray(b.node_ids)?b.node_ids.length:0,Z=e.configReleases.filter(ae=>Array.isArray(ae.node_group_ids)&&ae.node_group_ids.includes(b.id)).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(b.name||b.id)}</span>
                    <span class="node-id mono">${l(b.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(q))} \u53F0\u8282\u70B9</strong>
                    <span class="tiny">${l(q?`${b.node_ids.slice(0,3).map(ae=>W(ae)).join(" / ")}${q>3?` +${q-3} \u53F0\u672A\u5217\u51FA`:""}`:"\u7B49\u5F85\u7EB3\u5165\u8282\u70B9")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(Z))} \u6B21</strong>
                    <span class="tiny">${Z?"\u53D1\u5E03\u4E3B\u6D41\u7A0B\u53EF\u76F4\u63A5\u590D\u7528":"\u5C1A\u672A\u88AB\u53D1\u5E03\u5F15\u7528"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(b.note||"\u672A\u586B\u5199")}</strong>
                    <span class="tiny">\u5EFA\u8BAE\u6309\u5165\u53E3 / \u4E2D\u8F6C / \u843D\u5730\u6216\u6279\u6B21\u62C6\u5206</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-node-group-edit="${l(b.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-node-group-delete="${l(b.id)}">\u5220\u9664</button>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">\u8986\u76D6\u8282\u70B9</div><div class="stat-value">${P}</div><div class="stat-foot">\u5F53\u524D\u6240\u6709\u8282\u70B9\u7EC4\u8986\u76D6\u5230\u7684\u552F\u4E00\u8282\u70B9\u6570\u3002</div></div></article>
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
                ${K.map(([b,q])=>`
                      <div class="release-builder-overview-card">
                        <span>${l(b)}</span>
                        <strong>${l(q)}</strong>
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
                    ${e.proxyProfiles.map(b=>`
                          <option value="${l(b.id)}">${l(b.name||b.id)}</option>
                        `).join("")}
                  </select>
                </div>
                <div class="field full">
                  <label>\u63A5\u5165\u7528\u6237</label>
                  <details class="release-picker-section">
                    <summary>\u5171 ${l(String(e.accessUsers.length))} \u4E2A\u63A5\u5165\u7528\u6237\uFF0C\u53EF\u5C55\u5F00\u6EDA\u52A8\u9009\u62E9</summary>
                    <div class="ops-check-grid">
                      ${e.accessUsers.length?e.accessUsers.map(b=>`
                                  <label class="ops-check-card">
                                    <input type="checkbox" name="access_user_ids" value="${l(b.id)}" />
                                    <span>
                                      <strong>${l(b.name||b.id)}</strong>
                                      <span class="tiny">${l(J(b.profile_id))}</span>
                                    </span>
                                  </label>
                                `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u63A5\u5165\u7528\u6237\uFF0C\u8BF7\u5148\u5230\u201C\u63A5\u5165\u7528\u6237\u201D\u9875\u9762\u521B\u5EFA\u3002</div>'}
                    </div>
                  </details>
                </div>
                <div class="field full">
                  <label>\u8282\u70B9\u7EC4</label>
                  <details class="release-picker-section">
                    <summary>\u5171 ${l(String(e.nodeGroups.length))} \u4E2A\u8282\u70B9\u7EC4\uFF0C\u53EF\u5C55\u5F00\u6EDA\u52A8\u9009\u62E9</summary>
                    <div class="ops-check-grid">
                      ${e.nodeGroups.length?e.nodeGroups.map(b=>`
                                  <label class="ops-check-card">
                                    <input type="checkbox" name="node_group_ids" value="${l(b.id)}" />
                                    <span>
                                      <strong>${l(b.name||b.id)}</strong>
                                      <span class="tiny">${Array.isArray(b.node_ids)?b.node_ids.length:0} \u53F0\u8282\u70B9</span>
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
                        <span>${l(h.releaseMessage.text)}</span>
                        ${h.releaseMessage.href?`<a class="button ghost" href="${l(h.releaseMessage.href)}">${l(h.releaseMessage.actionLabel||"\u67E5\u770B")}</a>`:""}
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
                  <input id="release-filter" value="${l(h.filter)}" placeholder="\u6807\u9898 / \u72B6\u6001 / Operation ID" />
                </div>
              </div>
              <div class="table-shell">
                <table>
                  <thead>
                    <tr><th>\u53D1\u5E03</th><th>\u72B6\u6001</th><th>\u6A21\u677F / \u7528\u6237</th><th>\u8282\u70B9\u7EC4</th><th>\u7248\u672C / \u65F6\u95F4</th><th>\u52A8\u4F5C</th></tr>
                  </thead>
                  <tbody>${I}</tbody>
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
                        <strong>${l(i.name||i.id)}</strong>
                        <p class="tiny mono">${l(i.id||"-")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u8986\u76D6\u8282\u70B9</span><strong>${l(String(V))} \u53F0</strong></div>
                        <div class="kv-row"><span>\u88AB\u5F15\u7528\u53D1\u5E03</span><strong>${l(String(H))} \u6B21</strong></div>
                        <div class="kv-row"><span>\u5907\u6CE8</span><strong>${l(i.note||"\u672A\u586B\u5199")}</strong></div>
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
                ${F.map(([b,q])=>`
                      <div class="release-group-overview-card">
                        <span>${l(b)}</span>
                        <strong>${l(String(q||"-"))}</strong>
                      </div>
                    `).join("")}
              </div>
              <div class="release-group-callout">
                <strong>${i?"\u5F53\u524D\u6B63\u5728\u7EF4\u62A4\u9009\u4E2D\u8282\u70B9\u7EC4":"\u5EFA\u8BAE\u5148\u5EFA\u7EC4\u518D\u53D1\u7248"}</strong>
                <p>${l(i?"\u8282\u70B9\u7EC4\u53D8\u66F4\u540E\uFF0C\u540E\u7EED\u53D1\u5E03\u4F1A\u76F4\u63A5\u590D\u7528\u65B0\u7684\u8303\u56F4\uFF0C\u4E0D\u9700\u8981\u91CD\u590D\u624B\u9009\u8282\u70B9\u3002":"\u628A\u5165\u53E3\u3001\u4E2D\u8F6C\u3001\u843D\u5730\u6216\u4F9B\u5E94\u5546\u6279\u6B21\u62C6\u6210\u8282\u70B9\u7EC4\u540E\uFF0C\u53D1\u5E03\u56DE\u6EDA\u548C\u5206\u6279\u9A8C\u8BC1\u90FD\u4F1A\u66F4\u7A33\u3002")}</p>
              </div>
              <div class="ops-soft-list">
                ${e.nodeGroups.length?e.nodeGroups.slice(0,6).map(b=>`
                            <button class="ops-soft-item" type="button" data-node-group-edit="${l(b.id)}">
                              <span class="ops-soft-main">
                                <strong>${l(b.name||b.id)}</strong>
                                <span class="tiny">${Array.isArray(b.node_ids)?b.node_ids.length:0} \u53F0\u8282\u70B9</span>
                              </span>
                              <span class="${E(b.status||"active")}">${A(b.status||"active")}</span>
                            </button>
                          `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u5EFA\u8BAE\u5148\u6309\u5165\u53E3\u5730\u533A\u3001\u4E2D\u8F6C\u7528\u9014\u6216\u4F9B\u5E94\u5546\u6279\u6B21\u5206\u7EC4\u3002</div>'}
                ${e.nodeGroups.length>6?`<div class="tiny release-soft-list-foot">\u8FD8\u6709 ${l(String(e.nodeGroups.length-6))} \u4E2A\u8282\u70B9\u7EC4\u53EF\u5728\u4E0B\u65B9\u7EF4\u62A4\u533A\u67E5\u770B\u3002</div>`:""}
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
                <tbody>${M}</tbody>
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
                ${i?`<span class="pill mono">${l(i.id)}</span>`:""}
              </div>

              <form id="node-group-form" class="ops-form-grid">
                <div class="field full">
                  <label for="node-group-name">\u8282\u70B9\u7EC4\u540D\u79F0</label>
                  <input id="node-group-name" name="name" value="${l(d.name)}" placeholder="\u4F8B\u5982\uFF1A\u9999\u6E2F\u5165\u53E3 / \u65E5\u672C\u843D\u5730 / \u9700\u4E2D\u8F6C\u8282\u70B9" />
                </div>
                <div class="field full">
                  <label for="node-group-note">\u5907\u6CE8</label>
                  <textarea id="node-group-note" name="note" placeholder="\u8BB0\u5F55\u7528\u9014\u3001\u5730\u57DF\u6216\u94FE\u8DEF\u89D2\u8272\u3002">${l(d.note)}</textarea>
                </div>
                <div class="field full">
                  <label>\u8282\u70B9\u8303\u56F4</label>
                  <div class="ops-check-grid ops-node-check-grid">
                    ${e.nodes.length?e.nodes.map(b=>`
                                <label class="ops-check-card">
                                  <input
                                    type="checkbox"
                                    name="node_ids"
                                    value="${l(b.id)}"
                                    ${d.node_ids.includes(b.id)?"checked":""}
                                  />
                                  <span>
                                    <strong>${l(b.name||b.hostname||b.id)}</strong>
                                    <span class="tiny">${l(b.labels?.country||b.networking?.entry_region||"\u672A\u6807\u8BB0\u533A\u57DF")}</span>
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

              ${h.groupMessage?`<div class="message ${h.groupMessage.type}">${l(h.groupMessage.text)}</div>`:""}
            </div>
          </article>
        </aside>
      </section>
    `}function O(){k==="releases"&&(r.getElementById("focus-release-builder")?.addEventListener("click",()=>{v()}),r.getElementById("focus-node-group-form")?.addEventListener("click",()=>{h.groupMessage=null,h.selectedGroupId||y(),g()}),r.getElementById("release-filter")?.addEventListener("input",i=>{h.filter=i.currentTarget.value,clearTimeout(h._filterTimer),h._filterTimer=setTimeout(()=>{y();let d=r.getElementById("release-filter");if(d){d.focus();let f=Math.min(h.filter.length,d.value.length);d.setSelectionRange(f,f)}},260)}),r.querySelectorAll("[data-release-toggle]").forEach(i=>{i.addEventListener("click",()=>{let d=i.getAttribute("data-release-toggle"),f=r.getElementById(`release-detail-${d}`);if(!f)return;let u=f.hidden;f.hidden=!u,i.textContent=u?"\u6536\u8D77":"\u9010\u8282\u70B9"})}),r.querySelectorAll("[data-release-rollback]").forEach(i=>{i.addEventListener("click",d=>{T(d.currentTarget.dataset.releaseRollback||"")})}),r.getElementById("node-group-create-empty")?.addEventListener("click",()=>{h.selectedGroupId=null,h.groupMessage=null,y(),g()}),r.querySelectorAll("[data-node-group-edit]").forEach(i=>{i.addEventListener("click",d=>{h.selectedGroupId=d.currentTarget.dataset.nodeGroupEdit||null,h.groupMessage=null,y(),g()})}),r.querySelectorAll("[data-node-group-delete]").forEach(i=>{i.addEventListener("click",d=>{C(d.currentTarget.dataset.nodeGroupDelete||"")})}),r.getElementById("node-group-form-reset")?.addEventListener("click",()=>{h.selectedGroupId=null,h.groupMessage=null,y()}),r.getElementById("node-group-delete-current")?.addEventListener("click",()=>{h.selectedGroupId&&C(h.selectedGroupId)}),r.getElementById("node-group-form")?.addEventListener("submit",async i=>{i.preventDefault();let d=i.currentTarget,f=new FormData(d),u={name:String(f.get("name")||"").trim(),type:"static",node_ids:f.getAll("node_ids").map(K=>String(K)),note:String(f.get("note")||"").trim()||null};if(!u.name){oe("\u8BF7\u5148\u586B\u5199\u8282\u70B9\u7EC4\u540D\u79F0\u3002",{tone:"danger"});return}let P=!!h.selectedGroupId,V=P&&e.nodeGroups.find(K=>K.id===h.selectedGroupId)||null;try{let K=P?await m(h.selectedGroupId,u):await a(u);await L(),h.selectedGroupId=K?.id||h.selectedGroupId;let F=V?(Array.isArray(V.node_ids)?V.node_ids:[]).filter(I=>!u.node_ids.includes(I)).length:0,x=F>0&&[...Q().values()].find(I=>Array.isArray(I.node_group_ids)&&I.node_group_ids.includes(h.selectedGroupId))||null;x?h.groupMessage={type:"info",text:`\u8282\u70B9\u7EC4\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u5DF2\u79FB\u9664 ${F} \u53F0\u8282\u70B9\uFF0C\u4E14\u8BE5\u7EC4\u4ECD\u88AB\u5F53\u524D\u751F\u6548\u53D1\u5E03 ${x.version||x.id} \u5F15\u7528\uFF1B\u751F\u6548\u62D3\u6251\u4E0E\u8282\u70B9\u7EC4\u4F1A\u4E0D\u4E00\u81F4\uFF0C\u5EFA\u8BAE\u5C3D\u5FEB\u91CD\u65B0\u53D1\u5E03\u3002`}:h.groupMessage={type:"success",text:P?"\u8282\u70B9\u7EC4\u5DF2\u4FDD\u5B58\u3002":"\u8282\u70B9\u7EC4\u5DF2\u521B\u5EFA\u3002"},!P&&K?.id&&(h.selectedGroupId=K.id),y(),g()}catch(K){h.groupMessage={type:"error",text:K instanceof Error?K.message:"\u4FDD\u5B58\u8282\u70B9\u7EC4\u5931\u8D25"},y(),g()}}),r.getElementById("config-release-form")?.addEventListener("submit",async i=>{i.preventDefault();let d=i.currentTarget,f=d.querySelector('button[type="submit"]');if(f?.dataset.submitting==="true")return;let u=new FormData(d),P={title:String(u.get("title")||"").trim(),profile_id:String(u.get("profile_id")||"").trim()||null,access_user_ids:u.getAll("access_user_ids").map(V=>String(V)),node_group_ids:u.getAll("node_group_ids").map(V=>String(V)),note:String(u.get("note")||"").trim()||null,operator:"console"};if(!P.title){oe("\u8BF7\u5148\u586B\u5199\u53D1\u5E03\u6807\u9898\u3002",{tone:"danger"});return}if(!P.profile_id){oe("\u8BF7\u5148\u9009\u62E9\u534F\u8BAE\u6A21\u677F\u3002",{tone:"danger"});return}if(!P.access_user_ids.length){oe("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u63A5\u5165\u7528\u6237\u3002",{tone:"danger"});return}if(!P.node_group_ids.length){oe("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u8282\u70B9\u7EC4\u3002",{tone:"danger"});return}f&&(f.dataset.submitting="true",f.disabled=!0,f.textContent="\u53D1\u5E03\u4E2D...");try{let V=await s(P);await L();let K=P.access_user_ids.length===1?P.access_user_ids[0]:null;h.releaseMessage={type:"success",text:V?.operation?.id?`\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${V.operation.id}`:"\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u7B49\u5F85\u6267\u884C\u94FE\u8DEF\u8FD4\u56DE\u3002",actionLabel:K?"\u67E5\u770B\u8BA2\u9605":null,href:K?`/access-users.html?user_id=${encodeURIComponent(K)}&share=1`:null},d.reset(),y(),v()}catch(V){h.releaseMessage={type:"error",text:V instanceof Error?V.message:"\u89E6\u53D1\u53D1\u5E03\u5931\u8D25"},y(),v()}finally{f&&(delete f.dataset.submitting,f.disabled=!1,f.textContent="\u7ACB\u5373\u53D1\u5E03")}}))}return{renderReleasesPage:R,setupReleasesPage:O}}var Sd=typeof document<"u"?document:null,xd=typeof window<"u"?window:null;function wd(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function kd(t){return ge(t?.networking?.entry_region,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646"}function Td(t){return[...String(t||"")].reduce((e,s)=>e*31+s.charCodeAt(0)>>>0,7)}function Cd(t,e,s=1){if(!Array.isArray(t)||t.length!==2)return null;let a=Td(e),n=a%360*Math.PI/180,r=1.1+(a%5*.24+.2)*s,l=.56+(Math.floor(a/13)%5*.12+.08)*s;return[Number((t[0]+Math.cos(n)*r).toFixed(4)),Number((t[1]+Math.sin(n)*l).toFixed(4))]}function js(t,e,s,a){if(!Number.isFinite(t)||t<=0||!Number.isFinite(e)||e<=0)return s;let n=Math.min(1,t/e);return s+(a-s)*n}function uo(t){let{buildRelayGroups:e,escapeHtml:s=wd,formatRouteSummary:a,getAccessMode:n,getCountryStats:r,getNodeCountry:l,getNodeDisplayName:_,nodeTable:S,statusClassName:N,statusText:k,documentRef:L=Sd,fetchImpl:y=fetch,windowRef:w=xd}=t,E=null,A=null,m=!1,h=!1,D=null,z=null,W=null;function J(O,i){let d=L?.documentElement;return!d||!w?.getComputedStyle?i:w.getComputedStyle(d).getPropertyValue(O).trim()||i}function Y(O,i,d){let f=String(O||"").trim(),u=f.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(u){let V=u[1],K=V.length===3?V.split("").map(H=>H+H).join(""):V,F=parseInt(K.slice(0,2),16),x=parseInt(K.slice(2,4),16),I=parseInt(K.slice(4,6),16);return`rgba(${F}, ${x}, ${I}, ${i})`}let P=f.match(/^rgba?\(([^)]+)\)$/i);if(P){let V=P[1].split(",").slice(0,3).map(K=>K.trim());if(V.length===3)return`rgba(${V.join(", ")}, ${i})`}return d}function ee(){let O=J("--cyan","#0a84ff"),i=J("--yellow","#ff9f0a"),d=J("--green","#30d158"),f="#f2f2f7",u="rgba(235, 235, 245, 0.62)",P="rgba(84, 84, 88, 0.5)";return{theme:"dark",textColor:f,mutedColor:u,tooltipBackground:"rgba(28, 28, 30, 0.96)",tooltipBorder:P,mapAreaColor:"#2c2c2e",mapBorderColor:P,entryColor:O,relayColor:i,countryColor:d,countryBorderColor:"rgba(235, 235, 245, 0.7)",directLineColor:Y(O,.5,"rgba(10, 132, 255, 0.5)"),relayEntryLineColor:Y(i,.76,"rgba(255, 159, 10, 0.76)"),relayCountryLineColor:Y(d,.68,"rgba(48, 209, 88, 0.68)"),entryShadowColor:Y(O,.38,"rgba(10, 132, 255, 0.38)"),relayShadowColor:Y(i,.4,"rgba(255, 159, 10, 0.4)"),countryShadowColor:Y(d,.28,"rgba(48, 209, 88, 0.28)")}}function Q(O,i={}){let d=i.limit??6,f=i.compact??!1,{mapped:u,unmappedCount:P}=Nt(r(O)),V=Math.max(...u.map(F=>F.total),1),K=P>0?`<div class="country-list-more">\u53E6\u6709 ${P} \u4E2A\u5730\u57DF\u6807\u7B7E\u672A\u80FD\u8BC6\u522B\u6210\u56FD\u5BB6\uFF0C\u672A\u8BA1\u5165\u843D\u5730\u56FD\u5BB6\u3002</div>`:"";return u.length===0?'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u8282\u70B9\u5730\u57DF\u5206\u5E03\uFF0C\u5148\u5728\u8282\u70B9\u8D44\u4EA7\u91CC\u8865\u5168 region \u6216 country\u3002</div>':f?`
        <div class="country-list">
          ${u.slice(0,d).map((F,x)=>`
            <article class="country-list-row">
              <div class="country-list-rank">TOP ${x+1}</div>
              <div class="country-list-main">
                <div class="country-list-head">
                  <strong>${s(F.country)}</strong>
                  <span>${s(F.code)}</span>
                </div>
                <div class="country-list-meta">\u76F4\u8FDE ${F.direct} \xB7 \u4E2D\u8F6C ${F.relay} \xB7 ${F.providers} \u4E2A\u5382\u5546</div>
                <div class="country-bar compact"><span style="width:${Math.max(18,F.total/V*100)}%"></span></div>
              </div>
              <div class="country-list-total">${F.total}<span> \u53F0</span></div>
            </article>
          `).join("")}
          ${u.length>d?`<div class="country-list-more">\u53E6\u6709 ${u.length-d} \u4E2A\u56FD\u5BB6\u672A\u5C55\u793A\u3002</div>`:""}
          ${K}
        </div>
      `:`
      <div class="country-grid">
        ${u.slice(0,d).map((F,x)=>`
          <article class="country-card ${x===0&&!f?"featured":""}">
            <div class="country-card-head">
              <span class="country-code">${s(F.code)}</span>
              <span class="country-rank">TOP ${x+1}</span>
            </div>
            <div class="country-name">${s(F.country)}</div>
            <div class="country-total">${F.total}<span> \u53F0\u8282\u70B9</span></div>
            <div class="country-split">
              <span>\u76F4\u8FDE ${F.direct}</span>
              <span>\u4E2D\u8F6C ${F.relay}</span>
            </div>
            <div class="country-bar"><span style="width:${Math.max(18,F.total/V*100)}%"></span></div>
            <div class="country-note">${F.providers} \u4E2A\u5382\u5546 / ${F.regions} \u4E2A\u533A\u57DF\u6807\u7B7E</div>
          </article>
        `).join("")}
      </div>
      ${u.length>d?`<div class="country-list-more">\u53E6\u6709 ${u.length-d} \u4E2A\u56FD\u5BB6\u672A\u5C55\u793A\u3002</div>`:""}
      ${K}
    `}function X(O,i="region",d="-"){return Se(O,{scope:i,style:"compact",fallback:d})}function se(O=[]){let i=e(O),d=O.filter(b=>n(b)!=="relay"),f=new Map,u=new Map,P=new Map,V=new Set,K=[],F=new Map;function x(b){let q=String(b||"").trim();q&&V.add(q)}function I(b){let q=ge(b,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646",Z=`entry:${q}`,ae=f.get(Z);if(ae)return ae;let ne=It(q,{scope:"entry"});ne||x(q);let G={key:Z,kind:"entry",label:q,code:yt(q,{scope:"entry"}),coord:ne,total:0,direct:0,relay:0};return f.set(Z,G),G}function H(b){let q=b.relayNode?.labels?.region||b.relayNode?.labels?.country||b.relayRegionValue||b.members[0]?.networking?.relay_region||null,Z=ge(q,{scope:"region"})||q,ae=`relay:${b.key}`,ne=u.get(ae);if(ne)return ne;let G=Z?It(Z,{scope:"region"}):null;G||x(Z||b.relayLabel);let le={key:ae,kind:"relay",label:b.relayLabel,code:Z?yt(Z,{scope:"region"}):"RL",region:Z||"\u672A\u6807\u8BB0\u533A\u57DF",coord:G?Cd(G,b.key,1.18):null,total:0,direct:0,relay:0,nodeId:b.relayNode?.id||null};return u.set(ae,le),le}function M(b){let q=ge(b,{scope:"region"})||b||"\u672A\u8BC6\u522B",Z=`country:${q}`,ae=P.get(Z);if(ae)return ae;let ne=It(q,{scope:"region"});ne||x(q);let G={key:Z,kind:"country",label:q,code:yt(q,{scope:"region"}),coord:ne,total:0,direct:0,relay:0};return P.set(Z,G),G}for(let b of i){let q=I(b.entryRegion),Z=H(b);q.total+=b.members.length,q.relay+=b.members.length,Z.total+=b.members.length,Z.relay+=b.members.length,q.coord&&Z.coord&&K.push({type:"relay-entry",weight:b.members.length,fromLabel:q.label,toLabel:Z.label,fromCoord:q.coord,toCoord:Z.coord,count:b.members.length});let ae=new Map;for(let ne of b.members){let G=l(ne);ae.set(G,(ae.get(G)||0)+1)}for(let[ne,G]of ae){let le=M(ne);le.total+=G,le.relay+=G,Z.coord&&le.coord&&K.push({type:"relay-country",weight:G,fromLabel:Z.label,toLabel:le.label,fromCoord:Z.coord,toCoord:le.coord,count:G,nodeId:Z.nodeId})}}for(let b of d){let q=kd(b),Z=l(b),ae=I(q),ne=M(Z);ae.total+=1,ae.direct+=1,ne.total+=1,ne.direct+=1;let G=`${ae.key}:${ne.key}`,le=F.get(G)||{type:"direct",weight:0,fromLabel:ae.label,toLabel:ne.label,fromCoord:ae.coord,toCoord:ne.coord,count:0};le.weight+=1,le.count+=1,F.set(G,le)}for(let b of F.values())b.fromCoord&&b.toCoord&&K.push(b);return{relayGroups:i,entryPoints:[...f.values()],relayPoints:[...u.values()],countryPoints:[...P.values()],lines:K,unresolvedLabels:[...V]}}function U(O,i={}){let d=Math.max(...O.map(P=>P.weight),1),f=i.color||"rgba(125, 211, 252, 0.66)",u=i.lineType||"solid";return O.map(P=>({coords:[P.fromCoord,P.toCoord],value:P.weight,meta:P,lineStyle:{color:f,width:Number(js(P.weight,d,1.2,4.4).toFixed(2)),type:u,opacity:i.opacity??.74,curveness:i.curveness??.22}}))}function $(O){return O.filter(i=>Array.isArray(i.coord)).map(i=>({name:i.label,value:[...i.coord,i.total],meta:i}))}function B(O){let i=O?.data?.meta;if(!i)return"";if(i.type){let u=i.type==="direct"?"\u76F4\u8FDE\u94FE\u8DEF":i.type==="relay-entry"?"\u5165\u53E3\u5230\u4E2D\u8F6C":"\u4E2D\u8F6C\u5230\u843D\u5730";return`
        <div class="route-tooltip">
          <div class="route-tooltip-title">${s(u)}</div>
          <div class="route-tooltip-row"><span>\u8DEF\u5F84</span><strong>${s(`${i.fromLabel} -> ${i.toLabel}`)}</strong></div>
          <div class="route-tooltip-row"><span>\u627F\u8F7D</span><strong>${i.count} \u6761\u94FE\u8DEF</strong></div>
        </div>
      `}let d=i.kind==="entry"?"\u5165\u53E3\u533A\u57DF":i.kind==="relay"?"\u4E2D\u8F6C\u8282\u70B9":"\u843D\u5730\u56FD\u5BB6",f=i.kind==="entry"?`\u76F4\u8FDE ${i.direct} \xB7 \u4E2D\u8F6C ${i.relay}`:i.kind==="relay"?`${i.region} \xB7 \u627F\u8F7D ${i.relay}`:`\u76F4\u8FDE ${i.direct} \xB7 \u4E2D\u8F6C ${i.relay}`;return`
      <div class="route-tooltip">
        <div class="route-tooltip-title">${s(i.label)}</div>
        <div class="route-tooltip-row"><span>\u7C7B\u578B</span><strong>${s(d)}</strong></div>
        <div class="route-tooltip-row"><span>\u4EE3\u7801</span><strong>${s(i.code||"--")}</strong></div>
        <div class="route-tooltip-row"><span>\u8282\u70B9</span><strong>${i.total} \u53F0</strong></div>
        <div class="route-tooltip-row"><span>\u6458\u8981</span><strong>${s(f)}</strong></div>
      </div>
    `}function p(O){let i=O.lines.filter(F=>F.type==="relay-entry"),d=O.lines.filter(F=>F.type==="relay-country"),f=O.lines.filter(F=>F.type==="direct"),u=Math.max(...O.entryPoints.map(F=>F.total),1),P=Math.max(...O.relayPoints.map(F=>F.total),1),V=Math.max(...O.countryPoints.map(F=>F.total),1),K=ee();return{backgroundColor:"transparent",animationDuration:700,animationDurationUpdate:400,tooltip:{trigger:"item",confine:!0,borderWidth:1,borderColor:K.tooltipBorder,backgroundColor:K.tooltipBackground,textStyle:{color:K.textColor,fontSize:12},formatter:B},geo:{map:"airport-world",roam:!0,center:[96,28],zoom:1.12,scaleLimit:{min:1,max:5},silent:!0,itemStyle:{areaColor:K.mapAreaColor,borderColor:K.mapBorderColor,borderWidth:.8},emphasis:{disabled:!0}},series:[{name:"\u76F4\u8FDE\u94FE\u8DEF",type:"lines",coordinateSystem:"geo",zlevel:1,effect:{show:!1},data:U(f,{color:K.directLineColor,lineType:"dashed",opacity:.48,curveness:.16})},{name:"\u5165\u53E3\u5230\u4E2D\u8F6C",type:"lines",coordinateSystem:"geo",zlevel:2,effect:{show:i.length>0,constantSpeed:30,trailLength:.2,symbol:"circle",symbolSize:5,color:K.relayColor},data:U(i,{color:K.relayEntryLineColor,curveness:.24})},{name:"\u4E2D\u8F6C\u5230\u843D\u5730",type:"lines",coordinateSystem:"geo",zlevel:2,effect:{show:d.length>0,constantSpeed:34,trailLength:.22,symbol:"circle",symbolSize:5,color:K.countryColor},data:U(d,{color:K.relayCountryLineColor,curveness:.24})},{name:"\u5165\u53E3\u533A\u57DF",type:"effectScatter",coordinateSystem:"geo",zlevel:4,rippleEffect:{scale:3.2,brushType:"stroke"},itemStyle:{color:K.entryColor,shadowBlur:18,shadowColor:K.entryShadowColor},symbolSize(F){return js(Number(F?.[2]||0),u,8,18)},data:$(O.entryPoints)},{name:"\u4E2D\u8F6C\u8282\u70B9",type:"effectScatter",coordinateSystem:"geo",zlevel:5,rippleEffect:{scale:2.6,brushType:"stroke"},itemStyle:{color:K.relayColor,shadowBlur:18,shadowColor:K.relayShadowColor},symbolSize(F){return js(Number(F?.[2]||0),P,10,20)},data:$(O.relayPoints)},{name:"\u843D\u5730\u56FD\u5BB6",type:"scatter",coordinateSystem:"geo",zlevel:3,itemStyle:{color:K.countryColor,borderColor:K.countryBorderColor,borderWidth:1.2,shadowBlur:12,shadowColor:K.countryShadowColor},symbolSize(F){return js(Number(F?.[2]||0),V,7,16)},data:$(O.countryPoints)}]}}async function o(){let O=w.echarts;return O?typeof O.getMap=="function"&&O.getMap("airport-world")?O:(W||(W=y("/vendor/echarts/world.json").then(i=>{if(!i.ok)throw new Error(`world-map-http-${i.status}`);return i.json()}).then(i=>(O.registerMap("airport-world",i),O))),W):null}function c(O){return O.unresolvedLabels.length===0?`
        <div class="route-map-callout is-success">
          <strong>\u5750\u6807\u5DF2\u5C31\u7EEA</strong>
          <span>\u5F53\u524D\u5165\u53E3\u533A\u57DF\u3001\u4E2D\u8F6C\u533A\u57DF\u548C\u843D\u5730\u56FD\u5BB6\u90FD\u80FD\u843D\u5230\u4E16\u754C\u5730\u56FE\u4E0A\u3002</span>
        </div>
      `:`
      <div class="route-map-callout is-warning">
        <strong>\u90E8\u5206\u6807\u7B7E\u6682\u672A\u843D\u56FE</strong>
        <span>${s(O.unresolvedLabels.slice(0,4).join(" / "))}${O.unresolvedLabels.length>4?" ...":""}</span>
      </div>
    `}function v(O){let i=se(O),d=i.lines.filter(I=>I.type==="relay-entry").length,f=i.lines.filter(I=>I.type==="relay-country").length,u=i.lines.filter(I=>I.type==="direct").length,{mapped:P,unmappedCount:V}=Nt(r(O)),K=[...i.entryPoints].sort((I,H)=>H.total-I.total),F=5,x=Math.max(0,K.length-F);return`
      <div class="route-map-shell">
        <div class="route-map-head">
          <div class="route-map-copy">
            <div class="route-map-kicker">World Routing View</div>
            <h3>\u5168\u7403\u94FE\u8DEF\u56FE</h3>
            <p>\u628A\u5165\u53E3\u533A\u57DF\u3001\u7BA1\u7406\u597D\u7684\u4E2D\u8F6C\u8282\u70B9\u548C\u843D\u5730\u56FD\u5BB6\u6295\u5230\u771F\u5B9E\u4E16\u754C\u5E95\u56FE\u4E0A\u3002\u6A59\u8272\u4EE3\u8868\u5165\u53E3\u5230\u4E2D\u8F6C\uFF0C\u7EFF\u8272\u4EE3\u8868\u4E2D\u8F6C\u5230\u843D\u5730\uFF0C\u84DD\u8272\u865A\u7EBF\u4EE3\u8868\u76F4\u8FDE\u3002\u4E09\u4E2A\u8BA1\u6570\u90FD\u662F\u5730\u70B9\u6570\uFF0C\u4E0D\u662F\u673A\u5668\u6570\u3002</p>
          </div>
          <div class="route-map-badges">
            <span class="route-map-badge is-entry">\u5165\u53E3\u533A\u57DF ${K.length}</span>
            <span class="route-map-badge is-relay">\u4E2D\u8F6C\u8282\u70B9 ${i.relayPoints.length}</span>
            <span class="route-map-badge is-country">\u843D\u5730\u56FD\u5BB6 ${P.length}</span>
            ${V>0?`<span class="route-map-badge is-unmapped">\u672A\u8BC6\u522B\u5730\u57DF ${V}</span>`:""}
          </div>
        </div>
        <div class="route-map-stage">
          <div class="route-map-canvas-wrap">
            <div class="route-world-map" id="routes-world-map" aria-label="\u5168\u7403\u94FE\u8DEF\u56FE"></div>
            <div class="route-map-overlay">
              <div class="route-map-overlay-card">
                <span>\u4E2D\u8F6C\u94FE\u8DEF</span>
                <strong>${d+f}</strong>
                <small>\u5165\u53E3\u6BB5 ${d} \xB7 \u4E0A\u6E38\u6BB5 ${f}</small>
              </div>
              <div class="route-map-overlay-card">
                <span>\u76F4\u8FDE\u94FE\u8DEF</span>
                <strong>${u}</strong>
                <small>\u4E0D\u7ECF\u8FC7\u4E2D\u8F6C\u8282\u70B9\u7684\u5165\u53E3\u5230\u843D\u5730\u94FE\u8DEF</small>
              </div>
              ${c(i)}
            </div>
          </div>
          <aside class="route-map-insights">
            <section class="route-map-sidecard">
              <header>
                <span>\u5165\u53E3\u89C2\u5BDF</span>
                <strong>\u5F53\u524D\u5165\u53E3\u533A\u57DF</strong>
              </header>
              <div class="event-list compact">
                ${i.entryPoints.length>0?K.slice(0,F).map(I=>`
                          <div class="event">
                            <strong>${s(X(I.label,"entry"))}</strong>
                            <p>\u603B\u94FE\u8DEF ${I.total} \xB7 \u76F4\u8FDE ${I.direct} \xB7 \u4E2D\u8F6C ${I.relay}</p>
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
              ${Q(O,{limit:5,compact:!0})}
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
    `}function g(){!E||!A||typeof E.isDisposed=="function"&&E.isDisposed()||(E.setOption(p(A),!0),E.resize())}function C(){if(z!==null)return;let O=()=>{z=null,g()};if(w?.requestAnimationFrame){z=w.requestAnimationFrame(O);return}z=w?.setTimeout?.(O,0)??null,z===null&&O()}function T(){if(h)return;let O=()=>{C()};w?.addEventListener?.("themechange",O),L?.addEventListener?.("themechange",O),!D&&w?.MutationObserver&&L?.documentElement&&(D=new w.MutationObserver(i=>{i.some(d=>d.attributeName==="data-theme")&&C()}),D.observe(L.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),h=!0}async function j(O=[]){if(!L||!w)return;let i=L.getElementById("routes-world-map");if(i){if(!w.echarts){i.innerHTML='<div class="route-map-inline-error">ECharts \u8D44\u6E90\u672A\u52A0\u8F7D\uFF0C\u5168\u7403\u94FE\u8DEF\u56FE\u6682\u65F6\u4E0D\u53EF\u7528\u3002</div>';return}try{let d=await o();if(!d){i.innerHTML='<div class="route-map-inline-error">ECharts \u521D\u59CB\u5316\u5931\u8D25\uFF0C\u65E0\u6CD5\u521B\u5EFA\u5168\u7403\u94FE\u8DEF\u56FE\u3002</div>';return}let f=se(O);E&&E.dispose(),A=f,E=d.init(i,null,{renderer:"canvas"}),E.setOption(p(f),!0),E.off("click"),E.on("click",u=>{let P=u?.data?.meta;P?.nodeId&&(w.location.href=`/node.html?id=${encodeURIComponent(P.nodeId)}`)}),m||(w.addEventListener("resize",()=>{E?.resize()}),m=!0),T()}catch(d){console.error("[routes] failed to initialize world map",d),i.innerHTML='<div class="route-map-inline-error">\u4E16\u754C\u5730\u56FE\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u91CD\u8BD5\u3002</div>'}}}function R(O){let i=O.filter(F=>n(F)==="relay"),d=O.filter(F=>n(F)!=="relay"),f=e(O),{mapped:u,unmappedCount:P}=Nt(r(O)),V=f.length?f.map(F=>`
            <article class="route-card">
              <div class="panel-title">
                <div>
                  <div class="route-caption">\u5165\u53E3 ${X(F.entryRegion,"entry")}</div>
                  <h3>${s(F.relayLabel)}</h3>
                  <p>${s(F.relayRegion||"-")} \xB7 \u627F\u8F7D ${F.members.length} \u53F0\u843D\u5730\u8282\u70B9</p>
                </div>
                <div class="provider-pill">${F.relayNode?"\u5DF2\u7ED1\u5B9A\u8282\u70B9":"\u4EC5\u8BB0\u5F55\u6807\u7B7E"}</div>
              </div>
              <div class="route-flow">
                <span class="route-node route-entry">${s(X(F.entryRegion,"entry"))}</span>
                <span class="route-arrow">\u2192</span>
                <span class="route-node route-relay">${s(F.relayLabel)}</span>
                <span class="route-arrow">\u2192</span>
                <span class="route-node route-exit">\u843D\u5730\u8282\u70B9\u96C6\u7FA4</span>
              </div>
              <div class="route-members">
                ${F.members.map(x=>`
                    <a class="route-member" href="/node.html?id=${x.id}">
                      <div class="route-member-meta">
                        <strong>${s(_(x))}</strong>
                        <span>${s(x.labels?.provider||"\u672A\u6807\u8BB0")} / ${s(X(x.labels?.region,"region"))}</span>
                      </div>
                      <div class="route-member-extra">
                        <span class="${N(x.status)}">${k(x.status)}</span>
                        <span class="tiny">${s(x.networking?.route_note||a(x,O))}</span>
                      </div>
                    </a>
                  `).join("")}
              </div>
            </article>
          `).join(""):'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u914D\u7F6E\u201C\u7ECF\u4E2D\u8F6C\u201D\u7684\u8282\u70B9\u3002\u540E\u9762\u4F60\u5F55\u5165\u9999\u6E2F\u4E2D\u8F6C\u673A\u548C\u843D\u5730\u673A\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u5F62\u6210\u62D3\u6251\u89C6\u56FE\u3002</div>',K=i.filter(F=>!F.networking?.relay_node_id&&!F.networking?.relay_label).length;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7ECF\u4E2D\u8F6C\u8282\u70B9</div><div class="stat-value">${i.length}</div><div class="stat-foot">\u9700\u8981\u5148\u8D70\u5165\u53E3\u673A\u6216\u9999\u6E2F\u4E2D\u8F6C\u673A\uFF0C\u518D\u8FDB\u5165\u843D\u5730\u8282\u70B9\u7684\u673A\u5668\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u76F4\u8FDE\u8282\u70B9</div><div class="stat-value">${d.length}</div><div class="stat-foot">\u53EF\u76F4\u63A5\u4ECE\u5165\u53E3\u533A\u57DF\u5230\u8FBE\uFF0C\u4E0D\u4F9D\u8D56\u4E2D\u8F6C\u8DF3\u677F\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u4E2D\u8F6C\u5206\u7EC4</div><div class="stat-value">${f.length}</div><div class="stat-foot">\u6309\u4E2D\u8F6C\u673A\u5F52\u5E76\u540E\u7684\u94FE\u8DEF\u7EC4\uFF0C\u4FBF\u4E8E\u89C2\u5BDF\u5355\u70B9\u4F9D\u8D56\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F85\u8865\u5173\u7CFB</div><div class="stat-value">${K}</div><div class="stat-foot">\u5DF2\u6807\u6210\u7ECF\u4E2D\u8F6C\uFF0C\u4F46\u8FD8\u6CA1\u6709\u586B\u5199\u660E\u786E\u4E2D\u8F6C\u673A\u7684\u8282\u70B9\u3002</div></div></article>
      </section>
      <section class="panel fade-up routes-map-panel">
        <div class="panel-body">
          ${v(O)}
        </div>
      </section>
      <section class="panel fade-up" style="margin-top:18px;">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u4E2D\u8F6C\u94FE\u8DEF\u5206\u7EC4</h3>
              <p>\u6309\u4E2D\u8F6C\u673A\u805A\u5408\uFF0C\u628A\u201C\u5165\u53E3\u533A\u57DF -> \u4E2D\u8F6C\u673A -> \u843D\u5730\u8282\u70B9\u201D\u7684\u5173\u7CFB\u62C6\u5F00\u7EC6\u770B\u3002</p>
            </div>
            <div class="provider-pill">\u843D\u5730\u56FD\u5BB6 ${u.length} \u4E2A${P>0?` \xB7 \u672A\u8BC6\u522B ${P} \u4E2A`:""}</div>
          </div>
          <div class="route-topology">${V}</div>
        </div>
      </section>
      <section class="grid fade-up" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));margin-top:18px;">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u7ECF\u4E2D\u8F6C\u8282\u70B9\u5217\u8868</h3><p>\u4E0A\u6E38\u94FE\u8DEF\u5173\u7CFB\u89C1\u4E0A\u65B9"\u4E2D\u8F6C\u94FE\u8DEF\u5206\u7EC4"\uFF0C\u6216\u60AC\u6D6E\u5728"\u5F52\u5C5E\u4E0E\u63A5\u5165"\u5355\u5143\u683C\u67E5\u770B\u94FE\u8DEF\u6458\u8981\u3002</p></div></div>
            ${i.length>0?S(i):'<div class="empty">\u5F53\u524D\u6CA1\u6709\u7ECF\u4E2D\u8F6C\u8282\u70B9\u3002</div>'}
          </div>
        </article>
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u76F4\u8FDE\u8282\u70B9\u5217\u8868</h3><p>\u53EF\u76F4\u63A5\u63D0\u4F9B\u63A5\u5165\u80FD\u529B\u7684\u8282\u70B9\uFF0C\u94FE\u8DEF\u4FE1\u606F\u89C1"\u5F52\u5C5E\u4E0E\u63A5\u5165"\u5355\u5143\u683C\u60AC\u6D6E\u9762\u677F\u3002</p></div></div>
            ${d.length>0?S(d):'<div class="empty">\u5F53\u524D\u6CA1\u6709\u76F4\u8FDE\u8282\u70B9\u3002</div>'}
          </div>
        </article>
      </section>
    `}return{renderCountryDistribution:Q,renderRouteGraph:v,renderRoutesPage:R,setupRoutesPage:j}}function po({appState:t,documentRef:e,escapeHtml:s,getOperatorDisplayName:a,platformSshStatusLabel:n,setThemePreference:r,windowRef:l}){function _(k,L="\u5DF2\u542F\u7528",y="\u672A\u542F\u7528"){return k?L:y}function S(){let k=t.operatorSession||{},L=t.platform||{},y=L.ssh_key||{},w=L.probe_scheduler||{},E=L.sing_box_distribution||{},A=a(k),m=k.authenticated?"\u5DF2\u767B\u5F55":k.enabled===!1?"\u672A\u542F\u7528\u9274\u6743":"\u4F1A\u8BDD\u5F02\u5E38";return`
      <section class="metrics-grid settings-metrics fade-up" aria-label="\u5E73\u53F0\u8BBE\u7F6E\u6982\u89C8">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u7BA1\u7406\u5458</div><div class="stat-value">${s(A)}</div><div class="stat-foot">\u63A7\u5236\u9762\u7F51\u9875\u767B\u5F55\u8EAB\u4EFD</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9274\u6743\u72B6\u6001</div><div class="stat-value">${s(m)}</div><div class="stat-foot">\u8D26\u53F7\u7531\u670D\u52A1\u5668\u73AF\u5883\u53D8\u91CF\u7BA1\u7406</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5E73\u53F0 SSH</div><div class="stat-value">${s(n())}</div><div class="stat-foot">\u7528\u4E8E\u8282\u70B9\u7EB3\u7BA1\u4E0E\u8FDC\u7A0B\u8FD0\u7EF4</div></div></article>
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
                <div class="settings-row"><div class="settings-row-label">\u5F53\u524D\u7BA1\u7406\u5458</div><div class="settings-row-value"><strong>${s(A)}</strong>\u5F53\u524D\u63A7\u5236\u9762\u4EC5\u652F\u6301\u670D\u52A1\u5668\u914D\u7F6E\u7684\u7BA1\u7406\u5458\u8EAB\u4EFD\u3002</div></div>
                <div class="settings-row"><div class="settings-row-label">\u767B\u5F55\u9274\u6743</div><div class="settings-row-value"><strong>${s(m)}</strong>\u767B\u5F55\u8D26\u53F7\u3001\u5BC6\u7801\u548C\u4F1A\u8BDD\u7B56\u7565\u7531\u670D\u52A1\u7AEF\u73AF\u5883\u914D\u7F6E\u7BA1\u7406\u3002</div></div>
                <div class="settings-row"><div class="settings-row-label">\u591A\u7BA1\u7406\u5458</div><div class="settings-row-value"><strong>\u6682\u672A\u652F\u6301</strong>\u5F53\u524D\u6CA1\u6709\u53EF\u5728\u7F51\u9875\u5185\u65B0\u589E\u540E\u53F0\u7BA1\u7406\u5458\u7684\u63A5\u53E3\u3002</div></div>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u8BBF\u95EE\u5730\u5740</h3><p>\u7528\u4E8E\u786E\u8BA4\u5F53\u524D\u63A7\u5236\u9762\u5730\u5740\u548C\u8282\u70B9\u7EB3\u7BA1\u5165\u53E3\u3002</p></div></div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">\u5F53\u524D\u8BBF\u95EE\u5730\u5740</div><div class="settings-row-value mono">${s(L.request_origin||l.location.origin)}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u8282\u70B9\u7EB3\u7BA1\u5730\u5740</div><div class="settings-row-value mono">${s(L.bootstrap_base_url||"\u672A\u914D\u7F6E")}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u5C40\u57DF\u7F51\u5730\u5740</div><div class="settings-row-value mono">${s(L.detected_lan_base_url||L.detected_lan_ipv4||"\u672A\u68C0\u6D4B\u5230")}</div></div>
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
                <div class="settings-row"><div class="settings-row-label">SSH \u5BC6\u94A5</div><div class="settings-row-value"><strong>${s(n())}</strong>${s(y.note||"\u7528\u4E8E\u8282\u70B9\u7EB3\u7BA1\u4E0E\u8FD0\u7EF4\u8FDE\u63A5\u3002")}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u5B89\u88C5\u5305\u5206\u53D1</div><div class="settings-row-value"><strong>${s(_(E.enabled))}</strong>${s(E.mode?`\u6A21\u5F0F\uFF1A${E.mode}`:"\u5F53\u524D\u672A\u914D\u7F6E\u5206\u53D1\u6A21\u5F0F\u3002")}</div></div>
                <div class="settings-row"><div class="settings-row-label">\u81EA\u52A8\u5DE1\u68C0</div><div class="settings-row-value"><strong>${s(_(w.enabled))}</strong>${s(w.interval_ms?`\u95F4\u9694 ${Math.round(w.interval_ms/6e4)} \u5206\u949F`:"\u5F53\u524D\u672A\u914D\u7F6E\u5DE1\u68C0\u95F4\u9694\u3002")}</div></div>
              </div>
              <p class="settings-note">\u8FD9\u4E9B\u9879\u76EE\u76EE\u524D\u6CA1\u6709\u7F51\u9875\u5199\u5165\u63A5\u53E3\uFF0C\u56E0\u6B64\u4E0D\u4F1A\u663E\u793A\u5BB9\u6613\u8BEF\u5BFC\u7684\u5F00\u5173\u6216\u4FDD\u5B58\u6309\u94AE\u3002</p>
            </div>
          </article>
        </div>
      </section>
    `}function N(){e.querySelectorAll(".settings-theme-option").forEach(k=>{k.addEventListener("click",()=>{r(k.dataset.themePreferenceOption,{documentRef:e,windowRef:l})})})}return{renderSettingsPage:S,setupSettingsPage:N}}function Ed(){return{name:"",category:"baseline",status:"active",script_name:"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F",script_body:`#!/bin/sh
set -eu

echo "hello from system template"`,tags:"",node_group_ids:[],note:""}}function Fs(){return{title:"",template_id:"",node_group_ids:[],node_ids:[],note:""}}function Id(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function qs(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function mo(t){let{appState:e,applySystemTemplate:s,createSystemTemplate:a,deleteSystemTemplate:n,documentRef:r,escapeHtml:l,formatDateTime:_,formatRelativeTime:S,page:N,refreshRuntimeData:k,renderCurrentContent:L,statusClassName:y,statusText:w,updateSystemTemplate:E,windowRef:A}=t,m={filter:"",selectedId:null,message:null,applyMessage:null,applyDraft:Fs(),queryHydrated:!1};function h(){return e.systemTemplates.find(p=>p.id===m.selectedId)||null}function D(p){return p?{name:String(p.name||""),category:String(p.category||"baseline"),status:String(p.status||"active"),script_name:String(p.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F"),script_body:String(p.script_body||""),tags:qs(p.tags),node_group_ids:Array.isArray(p.node_group_ids)?p.node_group_ids:[],note:String(p.note||"")}:Ed()}function z(p){return e.systemTemplates.find(o=>o.id===p)?.name||p||"\u672A\u9009\u62E9\u6A21\u677F"}function W(p){let o=e.nodes.find(c=>c.id===p);return o?.facts?.hostname||o?.name||o?.id||p}function J(){if(m.queryHydrated)return!1;m.queryHydrated=!0;let p=new URLSearchParams(A.location.search),o=String(p.get("node_id")||"").trim(),c=String(p.get("template_id")||"").trim(),v=!1;return o&&e.nodes.some(g=>g.id===o)&&(m.applyDraft={...m.applyDraft,node_ids:[o],node_group_ids:[]},m.applyMessage={type:"success",text:`\u5DF2\u4ECE\u8282\u70B9\u8BE6\u60C5\u5E26\u5165\u76EE\u6807\u8282\u70B9\uFF1A${W(o)}`},v=!0),c&&e.systemTemplates.some(g=>g.id===c)&&(m.applyDraft={...m.applyDraft,template_id:c},v=!0),v}function Y(p=[]){return p.length?`
      <div class="ops-chip-list">
        ${p.map(o=>{let c=e.nodeGroups.find(v=>v.id===o);return`<span class="pill">${l(c?.name||o)}</span>`}).join("")}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u9ED8\u8BA4\u8282\u70B9\u7EC4</span>'}function ee(p){let o=Array.isArray(p.node_group_ids)?p.node_group_ids.length:0,c=Array.isArray(p.node_ids)?p.node_ids.length:0;return`${o} \u4E2A\u8282\u70B9\u7EC4 / ${c} \u53F0\u8282\u70B9`}function Q(){let p=m.filter.trim().toLowerCase();return p?e.systemTemplates.filter(o=>[o.id,o.name,o.category,o.script_name,o.note,qs(o.tags)].join(" ").toLowerCase().includes(p)):e.systemTemplates}function X(){r.getElementById("system-template-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function se(){r.getElementById("system-template-apply-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}async function U(p){if(!p)return;let o=e.systemTemplates.find(v=>v.id===p);if(!(!o||!await xe({title:"\u5220\u9664\u7CFB\u7EDF\u6A21\u677F",message:`\u786E\u8BA4\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\u201C${o.name||o.id}\u201D\u5417\uFF1F`,danger:!0})))try{await n(p),m.selectedId=m.selectedId===p?null:m.selectedId,m.message={type:"success",text:`\u5DF2\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\uFF1A${o.name||o.id}`},m.applyDraft.template_id===p&&(m.applyDraft=Fs()),await k(),L()}catch(v){m.message={type:"error",text:v instanceof Error?v.message:"\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\u5931\u8D25"},L()}}function $(){let p=h(),o=D(p),c=Q(),v=e.systemTemplates.filter(d=>d.status==="active").length,g=e.systemTemplates.filter(d=>Array.isArray(d.node_group_ids)&&d.node_group_ids.length>0).length,C=e.systemTemplateReleases.slice(0,8),T=Array.isArray(p?.node_group_ids)?p.node_group_ids.length:0,j=qs(p?.tags)||"\u672A\u6253\u6807\u7B7E",R=String(p?.script_body||"").split(/\r?\n/).filter(d=>d.trim()).length,O=c.length?c.map(d=>{let f=String(d.script_body||"").split(/\r?\n/).filter(u=>u.trim()).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(d.name||d.id)}</span>
                    <span class="node-id mono">${l(d.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(d.category||"baseline")}</strong>
                    <span class="tiny">${l(d.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F")}</span>
                  </div>
                </td>
                <td>${Y(d.node_group_ids)}</td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(f))} \u884C\u811A\u672C</strong>
                    <span class="tiny">${l(qs(d.tags)||"\u65E0\u6807\u7B7E")}</span>
                  </div>
                </td>
                <td><span class="${y(d.status)}">${w(d.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${S(d.updated_at||d.created_at)}</strong>
                    <span class="tiny">${_(d.updated_at||d.created_at)}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-system-template-edit="${l(d.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-system-template-delete="${l(d.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7"><div class="empty">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u6A21\u677F\u3002\u5148\u6C89\u6DC0\u4E00\u4EFD\u6807\u51C6\u521D\u59CB\u5316\u811A\u672C\uFF0C\u518D\u6279\u91CF\u4E0B\u53D1\u3002</div></td>
        </tr>
      `,i=C.length?C.map(d=>`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${l(d.title||d.id)}</strong>
                  <span class="tiny">${l(d.template_name||z(d.template_id))} \xB7 ${l(ee(d))}</span>
                  <span class="tiny">${l(`${Number(d.summary?.apply_summary?.success||0)} / ${Number(d.summary?.apply_summary?.total||0)}`)} \xB7 ${_(d.created_at)}</span>
                </div>
                <div class="ops-table-actions">
                  <span class="${y(d.status)}">${w(d.status)}</span>
                  ${d.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(d.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                </div>
              </article>
            `).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u8BB0\u5F55\u3002</div>';return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7CFB\u7EDF\u6A21\u677F</div><div class="stat-value">${e.systemTemplates.length}</div><div class="stat-foot">\u6C89\u6DC0\u6807\u51C6\u521D\u59CB\u5316\u3001\u7CFB\u7EDF\u57FA\u7EBF\u548C\u6279\u91CF\u8FD0\u7EF4\u811A\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${v}</div><div class="stat-foot">\u53EF\u76F4\u63A5\u53C2\u4E0E\u4E0B\u53D1\u7684\u811A\u672C\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9ED8\u8BA4\u8303\u56F4</div><div class="stat-value">${g}</div><div class="stat-foot">\u5DF2\u7ECF\u9884\u7ED1\u5B9A\u8282\u70B9\u7EC4\u7684\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6700\u8FD1\u4E0B\u53D1</div><div class="stat-value">${C.length}</div><div class="stat-foot">\u6700\u8FD1 8 \u6B21\u6A21\u677F\u6267\u884C\u8BB0\u5F55\uFF0C\u53EF\u56DE\u770B\u7EC8\u7AEF\u56DE\u663E\u3002</div></div></article>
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
                  <input id="system-template-filter" value="${l(m.filter)}" placeholder="\u540D\u79F0 / \u5206\u7C7B / \u6807\u7B7E / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="system-template-create-empty">\u65B0\u5EFA\u793A\u4F8B\u6A21\u677F</button>
              </div>
            </div>

            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u6A21\u677F</th><th>\u5206\u7C7B</th><th>\u9ED8\u8BA4\u8303\u56F4</th><th>\u811A\u672C</th><th>\u72B6\u6001</th><th>\u66F4\u65B0\u65F6\u95F4</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${O}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${p?"\u5F53\u524D\u6A21\u677F":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${p?"\u5148\u786E\u8BA4\u6A21\u677F\u8BED\u4E49\u548C\u9ED8\u8BA4\u8303\u56F4\uFF0C\u518D\u8FDB\u5165\u7F16\u8F91\u6216\u4E0B\u53D1\u3002":"\u5148\u4ECE\u6A21\u677F\u5217\u8868\u91CC\u9009\u4E2D\u4E00\u4E2A\u811A\u672C\uFF0C\u6216\u8005\u76F4\u63A5\u65B0\u5EFA\u7A7A\u767D\u6A21\u677F\u3002"} </p>
                </div>
              </div>
              ${p?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u6A21\u677F</span>
                        <strong>${l(p.name||p.id)}</strong>
                        <p class="tiny">${l(p.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F")} / ${l(p.category||"baseline")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u72B6\u6001</span><strong>${w(p.status)}</strong></div>
                        <div class="kv-row"><span>\u9ED8\u8BA4\u8303\u56F4</span><strong>${l(String(T))} \u4E2A\u8282\u70B9\u7EC4</strong></div>
                        <div class="kv-row"><span>\u6807\u7B7E</span><strong>${l(j)}</strong></div>
                        <div class="kv-row"><span>\u811A\u672C\u957F\u5EA6</span><strong>${l(String(R||0))} \u884C</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u628A\u6A21\u677F\u8BED\u4E49\u62C6\u6E05\u695A</strong><p>\u521D\u59CB\u5316\u3001\u57FA\u7EBF\u3001\u52A0\u56FA\u3001\u81EA\u5B9A\u4E49\u811A\u672C\u5206\u5F00\u7EF4\u62A4\uFF0C\u540E\u7EED\u624D\u80FD\u7A33\u5B9A\u590D\u7528\u3002</p></div>
                      <div class="event"><strong>\u4E0B\u53D1\u524D\u786E\u8BA4\u9ED8\u8BA4\u8303\u56F4</strong><p>\u628A\u8282\u70B9\u7EC4\u7ED1\u5B9A\u5230\u6A21\u677F\u4E0A\uFF0C\u771F\u6B63\u6267\u884C\u65F6\u5C31\u4E0D\u9700\u8981\u91CD\u590D\u505A\u5927\u91CF\u52FE\u9009\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-system-template-form">${p?"\u7F16\u8F91\u5F53\u524D\u6A21\u677F":"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F"}</button>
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
                <h3>${p?"\u7F16\u8F91\u7CFB\u7EDF\u6A21\u677F":"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F"}</h3>
                <p>${p?"\u4FEE\u6539\u540E\u53EF\u518D\u6B21\u4E0B\u53D1\u8986\u76D6\u5230\u8282\u70B9\u3002":"\u5EFA\u8BAE\u5148\u628A Alpine \u521D\u59CB\u5316\u548C\u5E38\u7528\u786C\u5316\u52A8\u4F5C\u6C89\u6DC0\u6210\u6A21\u677F\u3002"} </p>
              </div>
              ${p?`<span class="pill mono">${l(p.id)}</span>`:""}
            </div>

            <form id="system-template-form" class="ops-form-grid">
              <div class="field">
                <label for="system-template-name">\u6A21\u677F\u540D\u79F0</label>
                <input id="system-template-name" name="name" value="${l(o.name)}" placeholder="\u4F8B\u5982\uFF1AAlpine \u57FA\u7EBF\u521D\u59CB\u5316" />
              </div>
              <div class="field">
                <label for="system-template-script-name">\u811A\u672C\u540D\u79F0</label>
                <input id="system-template-script-name" name="script_name" value="${l(o.script_name)}" placeholder="\u4F8B\u5982\uFF1AAlpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316" />
              </div>
              <div class="field">
                <label for="system-template-category">\u5206\u7C7B</label>
                <select id="system-template-category" name="category">
                  <option value="baseline"${o.category==="baseline"?" selected":""}>\u57FA\u7EBF</option>
                  <option value="bootstrap"${o.category==="bootstrap"?" selected":""}>\u521D\u59CB\u5316</option>
                  <option value="hardening"${o.category==="hardening"?" selected":""}>\u52A0\u56FA</option>
                  <option value="custom"${o.category==="custom"?" selected":""}>\u81EA\u5B9A\u4E49</option>
                </select>
              </div>
              <div class="field">
                <label for="system-template-status">\u72B6\u6001</label>
                <select id="system-template-status" name="status">
                  <option value="active"${o.status==="active"?" selected":""}>\u542F\u7528</option>
                  <option value="draft"${o.status==="draft"?" selected":""}>\u8349\u7A3F</option>
                  <option value="disabled"${o.status==="disabled"?" selected":""}>\u505C\u7528</option>
                </select>
              </div>
              <div class="field full">
                <label for="system-template-tags">\u6807\u7B7E</label>
                <input id="system-template-tags" name="tags" value="${l(o.tags)}" placeholder="\u4F8B\u5982\uFF1Aalpine, baseline, ssh" />
              </div>
              <div class="field full">
                <label>\u9ED8\u8BA4\u8282\u70B9\u7EC4\u8303\u56F4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(d=>`
                              <label class="ops-check-card">
                                <input type="checkbox" name="node_group_ids" value="${l(d.id)}" ${o.node_group_ids.includes(d.id)?"checked":""} />
                                <span>
                                  <strong>${l(d.name||d.id)}</strong>
                                  <span class="tiny">${Array.isArray(d.node_ids)?d.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u53EF\u4EE5\u5148\u53BB\u53D1\u5E03\u4E2D\u5FC3\u521B\u5EFA\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-template-script-body">\u811A\u672C\u5185\u5BB9</label>
                <textarea id="system-template-script-body" name="script_body" placeholder="#!/bin/sh&#10;set -eu">${l(o.script_body)}</textarea>
                <div class="ops-toolbar">
                  <button class="button ghost" type="button" id="system-template-script-check">\u68C0\u67E5\u811A\u672C</button>
                  <span class="tiny">\u7F3A shebang \u65F6\u4E0B\u53D1\u4F1A\u81EA\u52A8\u8865 <span class="mono">#!/bin/sh</span></span>
                </div>
                <pre id="system-template-script-check-output" class="system-template-script-check-output" hidden></pre>
              </div>
              <div class="field full">
                <label for="system-template-note">\u5907\u6CE8</label>
                <textarea id="system-template-note" name="note" placeholder="\u8BB0\u5F55\u6A21\u677F\u7528\u9014\u3001\u9002\u7528\u8282\u70B9\u548C\u6267\u884C\u6CE8\u610F\u4E8B\u9879\u3002">${l(o.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">${p?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u6A21\u677F"}</button>
                <button class="button" type="button" id="system-template-form-reset">\u91CD\u7F6E</button>
                ${p?'<button class="button ghost" type="button" id="system-template-delete-current">\u5220\u9664\u5F53\u524D\u6A21\u677F</button>':""}
              </div>
            </form>

            ${m.message?`<div class="message ${m.message.type}">${l(m.message.text)}</div>`:""}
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
                <input id="system-template-apply-title" name="title" value="${l(m.applyDraft.title)}" placeholder="\u4F8B\u5982\uFF1A\u6279\u91CF\u6267\u884C Alpine \u57FA\u7EBF\u521D\u59CB\u5316" />
              </div>
              <div class="field full">
                <label for="system-template-apply-template">\u9009\u62E9\u6A21\u677F</label>
                <select id="system-template-apply-template" name="template_id">
                  <option value="">\u8BF7\u9009\u62E9\u7CFB\u7EDF\u6A21\u677F</option>
                  ${e.systemTemplates.map(d=>`<option value="${l(d.id)}"${m.applyDraft.template_id===d.id?" selected":""}>${l(d.name||d.id)} / ${l(d.category||"baseline")}</option>`).join("")}
                </select>
              </div>
              <div class="field full">
                <label>\u76EE\u6807\u8282\u70B9\u7EC4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(d=>`
                              <label class="ops-check-card">
                                <input type="checkbox" data-system-template-apply-group="true" value="${l(d.id)}" ${m.applyDraft.node_group_ids.includes(d.id)?"checked":""} />
                                <span>
                                  <strong>${l(d.name||d.id)}</strong>
                                  <span class="tiny">${Array.isArray(d.node_ids)?d.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u53EF\u76F4\u63A5\u52FE\u9009\u4E0B\u9762\u7684\u5355\u53F0\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label>\u76F4\u63A5\u8282\u70B9</label>
                <div class="ops-check-grid">
                  ${e.nodes.length?e.nodes.map(d=>`
                              <label class="ops-check-card">
                                <input type="checkbox" data-system-template-apply-node="true" value="${l(d.id)}" ${m.applyDraft.node_ids.includes(d.id)?"checked":""} />
                                <span>
                                  <strong>${l(W(d.id))}</strong>
                                  <span class="tiny">${l(d.labels?.region||"-")} / ${l((d.management?.access_mode||"direct")==="relay"?d.management?.proxy_host?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE")}</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u6CA1\u6709\u53EF\u9009\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-template-apply-note">\u5907\u6CE8</label>
                <textarea id="system-template-apply-note" name="note" placeholder="\u8BB0\u5F55\u672C\u6B21\u6267\u884C\u76EE\u7684\u3001\u56DE\u6EDA\u65B9\u5F0F\u548C\u9A8C\u6536\u6807\u51C6\u3002">${l(m.applyDraft.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">\u5F00\u59CB\u4E0B\u53D1</button>
                <button class="button" type="button" id="system-template-apply-reset">\u91CD\u7F6E\u9009\u62E9</button>
              </div>
            </form>

            ${m.applyMessage?`<div class="message ${m.applyMessage.type}">${l(m.applyMessage.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function B(){if(N==="system-templates"){if(J()){L(),se();return}r.getElementById("focus-system-template-form")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,L(),X()}),r.getElementById("focus-system-template-apply")?.addEventListener("click",()=>{m.applyMessage=null,L(),se()}),r.getElementById("system-template-filter")?.addEventListener("input",p=>{m.filter=p.currentTarget.value,L()}),r.getElementById("system-template-create-empty")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,L(),X()}),r.getElementById("system-template-form-reset")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,L()}),r.getElementById("system-template-script-check")?.addEventListener("click",()=>{let p=r.getElementById("system-template-script-body")?.value||"",o=r.getElementById("system-template-script-check-output");if(!o)return;let c=String(p).trim(),v=[],g=[];c?(/^#!/.test(c)||g.push("\u7F3A\u5C11 shebang \u884C\uFF0C\u4E0B\u53D1\u65F6\u4F1A\u81EA\u52A8\u4EE5 #!/bin/sh \u5F00\u5934\u3002"),c.split(`
`).length<2&&g.push("\u811A\u672C\u53EA\u6709\u4E00\u884C\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u5B8C\u6574\u3002"),/\r\n/.test(p)&&g.push("\u5305\u542B CRLF \u6362\u884C\uFF0C\u5EFA\u8BAE\u7EDF\u4E00\u4E3A LF\u3002"),(c.includes("replace_me")||c.includes("PANEL_TOKEN="))&&v.push("\u811A\u672C\u91CC\u4ECD\u5305\u542B replace_me / PANEL_TOKEN \u5360\u4F4D\u7B26\uFF0C\u4E0B\u53D1\u5230\u771F\u5B9E\u8282\u70B9\u524D\u5FC5\u987B\u66FF\u6362\u3002")):v.push("\u811A\u672C\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u4FDD\u5B58\u524D\u9700\u8981\u586B\u5199\u3002");let C=[`\u68C0\u67E5\u7ED3\u679C\uFF1A\u5171 ${c?c.split(`
`).length:0} \u884C`];v.length?(C.push(`\u53D1\u73B0 ${v.length} \u4E2A\u95EE\u9898\uFF1A`),v.forEach(T=>C.push(`- ${T}`))):C.push("\u672A\u53D1\u73B0\u660E\u663E\u95EE\u9898\u3002"),g.forEach(T=>C.push(`- \u63D0\u793A\uFF1A${T}`)),o.textContent=C.join(`
`),o.classList.toggle("is-error",v.length>0),o.hidden=!1}),r.querySelectorAll("[data-system-template-edit]").forEach(p=>{p.addEventListener("click",o=>{let c=o.currentTarget.dataset.systemTemplateEdit||null;m.selectedId=c,m.message=null,c&&(m.applyDraft={...m.applyDraft,template_id:c}),L(),X()})}),r.querySelectorAll("[data-system-template-delete]").forEach(p=>{p.addEventListener("click",o=>{U(o.currentTarget.dataset.systemTemplateDelete||"")})}),r.getElementById("system-template-delete-current")?.addEventListener("click",()=>{m.selectedId&&U(m.selectedId)}),r.getElementById("system-template-form")?.addEventListener("submit",async p=>{p.preventDefault();let o=p.currentTarget,c=o.querySelector('button[type="submit"]');if(c?.dataset.submitting==="true")return;let v=new FormData(o),g={name:String(v.get("name")||"").trim(),category:String(v.get("category")||"baseline").trim()||"baseline",status:String(v.get("status")||"active").trim()||"active",script_name:String(v.get("script_name")||"").trim()||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F",script_body:String(v.get("script_body")||"").trim(),tags:Id(v.get("tags")),node_group_ids:v.getAll("node_group_ids").map(T=>String(T)),note:String(v.get("note")||"").trim()||null};if(!g.name){oe("\u8BF7\u5148\u586B\u5199\u7CFB\u7EDF\u6A21\u677F\u540D\u79F0\u3002",{tone:"warn"});return}if(!g.script_body){oe("\u8BF7\u5148\u586B\u5199\u811A\u672C\u5185\u5BB9\u3002",{tone:"warn"});return}let C=!!m.selectedId;c&&(c.dataset.submitting="true",c.disabled=!0,c.textContent="\u4FDD\u5B58\u4E2D...");try{let T=C?await E(m.selectedId,g):await a(g);m.message={type:"success",text:C?"\u7CFB\u7EDF\u6A21\u677F\u5DF2\u4FDD\u5B58\u3002":"\u7CFB\u7EDF\u6A21\u677F\u5DF2\u521B\u5EFA\u3002"},await k(),T?.id&&(m.selectedId=T.id,m.applyDraft={...m.applyDraft,template_id:m.applyDraft.template_id||T.id}),L(),X()}catch(T){m.message={type:"error",text:T instanceof Error?T.message:"\u4FDD\u5B58\u7CFB\u7EDF\u6A21\u677F\u5931\u8D25"},L(),X()}finally{c&&(delete c.dataset.submitting,c.disabled=!1,c.textContent=C?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u6A21\u677F")}}),r.getElementById("system-template-apply-title")?.addEventListener("input",p=>{m.applyDraft={...m.applyDraft,title:p.currentTarget.value}}),r.getElementById("system-template-apply-template")?.addEventListener("change",p=>{m.applyDraft={...m.applyDraft,template_id:p.currentTarget.value}}),r.getElementById("system-template-apply-note")?.addEventListener("input",p=>{m.applyDraft={...m.applyDraft,note:p.currentTarget.value}}),r.querySelectorAll("[data-system-template-apply-group]").forEach(p=>{p.addEventListener("change",o=>{let c=o.currentTarget.value;m.applyDraft={...m.applyDraft,node_group_ids:o.currentTarget.checked?[...new Set([...m.applyDraft.node_group_ids,c])]:m.applyDraft.node_group_ids.filter(v=>v!==c)}})}),r.querySelectorAll("[data-system-template-apply-node]").forEach(p=>{p.addEventListener("change",o=>{let c=o.currentTarget.value;m.applyDraft={...m.applyDraft,node_ids:o.currentTarget.checked?[...new Set([...m.applyDraft.node_ids,c])]:m.applyDraft.node_ids.filter(v=>v!==c)}})}),r.getElementById("system-template-apply-reset")?.addEventListener("click",()=>{m.applyDraft=Fs(),m.applyMessage=null,L(),se()}),r.getElementById("system-template-apply-form")?.addEventListener("submit",async p=>{p.preventDefault();let c=p.currentTarget.querySelector('button[type="submit"]');if(c?.dataset.submitting==="true")return;let v={title:m.applyDraft.title.trim()||null,template_id:m.applyDraft.template_id,node_group_ids:m.applyDraft.node_group_ids,node_ids:m.applyDraft.node_ids,note:m.applyDraft.note.trim()||null};if(!v.template_id){oe("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u7CFB\u7EDF\u6A21\u677F\u3002",{tone:"warn"});return}c&&(c.dataset.submitting="true",c.disabled=!0,c.textContent="\u4E0B\u53D1\u4E2D...");try{let g=await s(v);m.applyMessage={type:"success",text:g?.operation?.id?`\u7CFB\u7EDF\u6A21\u677F\u5DF2\u5F00\u59CB\u4E0B\u53D1\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${g.operation.id}`:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u4EFB\u52A1\u5DF2\u521B\u5EFA\u3002"},m.applyDraft={...Fs(),template_id:v.template_id},await k(),L(),se()}catch(g){m.applyMessage={type:"error",text:g instanceof Error?g.message:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u5931\u8D25"},L(),se()}finally{c&&(delete c.dataset.submitting,c.disabled=!1,c.textContent="\u5F00\u59CB\u4E0B\u53D1")}})}}return{renderSystemTemplatesPage:$,setupSystemTemplatesPage:B}}function Ld(){return{name:"",username:"",uid:"",groups:"",sudo_enabled:!1,shell:"/bin/sh",home_dir:"",ssh_authorized_keys:"",status:"active",node_group_ids:[],note:""}}function ma(){return{title:"",system_user_ids:[],node_group_ids:[],node_ids:[],note:""}}function Pd(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function Nd(t){return[...new Set(String(t||"").split(/\r?\n/).map(e=>e.trim()).filter(Boolean))]}function zs(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function fo(t){return Array.isArray(t)?t.filter(Boolean).join(`
`):""}function go(t){let{appState:e,applySystemUsers:s,createSystemUser:a,deleteSystemUser:n,documentRef:r,escapeHtml:l,formatDateTime:_,formatRelativeTime:S,page:N,refreshRuntimeData:k,renderCurrentContent:L,statusClassName:y,statusText:w,updateSystemUser:E,windowRef:A}=t,m={filter:"",selectedId:null,message:null,applyMessage:null,applyDraft:ma()};function h(){return e.systemUsers.find(o=>o.id===m.selectedId)||null}function D(o){return o?{name:String(o.name||""),username:String(o.username||""),uid:Number.isInteger(o.uid)?String(o.uid):"",groups:zs(o.groups),sudo_enabled:!!o.sudo_enabled,shell:String(o.shell||"/bin/sh"),home_dir:String(o.home_dir||""),ssh_authorized_keys:fo(o.ssh_authorized_keys),status:String(o.status||"active"),node_group_ids:Array.isArray(o.node_group_ids)?o.node_group_ids:[],note:String(o.note||"")}:Ld()}function z(){let o=m.filter.trim().toLowerCase();return o?e.systemUsers.filter(c=>[c.id,c.name,c.username,zs(c.groups),fo(c.ssh_authorized_keys),c.note].join(" ").toLowerCase().includes(o)):e.systemUsers}function W(o){return e.nodeGroups.find(c=>c.id===o)?.name||o}function J(o){let c=e.nodes.find(v=>v.id===o);return c?.facts?.hostname||c?.name||c?.id||o}function Y(o=[]){return o.length?`
      <div class="ops-chip-list">
        ${o.slice(0,3).map(c=>`<span class="pill">${l(W(c))}</span>`).join("")}
        ${o.length>3?`<span class="pill">+${o.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u9ED8\u8BA4\u8282\u70B9\u7EC4</span>'}function ee(o){let c=Array.isArray(o?.node_group_ids)?o.node_group_ids.length:0,v=Array.isArray(o?.node_ids)?o.node_ids.length:0;return`${c} \u4E2A\u8282\u70B9\u7EC4 / ${v} \u53F0\u8282\u70B9`}function Q(){r.getElementById("system-user-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function X(){r.getElementById("system-user-apply-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function se(o,c){m.applyDraft={...m.applyDraft,[o]:c}}function U(o,c,v){let g=new Set(Array.isArray(m.applyDraft[o])?m.applyDraft[o]:[]);v?g.add(c):g.delete(c),se(o,[...g])}async function $(o){let c=e.systemUsers.find(g=>g.id===o);if(!(!c||!await xe({title:"\u5220\u9664\u8282\u70B9\u8D26\u53F7",message:`\u786E\u8BA4\u5220\u9664\u8282\u70B9\u8D26\u53F7\u201C${c.name||c.username||c.id}\u201D\u5417\uFF1F`,danger:!0})))try{await n(c.id),m.selectedId===c.id&&(m.selectedId=null),m.message={type:"success",text:`\u5DF2\u5220\u9664\u8282\u70B9\u8D26\u53F7\uFF1A${c.name||c.username||c.id}`},m.applyDraft={...m.applyDraft,system_user_ids:m.applyDraft.system_user_ids.filter(g=>g!==c.id)},await k(),L()}catch(g){m.message={type:"error",text:g instanceof Error?g.message:"\u5220\u9664\u8282\u70B9\u8D26\u53F7\u5931\u8D25"},L()}}function B(){let o=h(),c=D(o),v=z(),g=e.systemUsers.filter(u=>u.status==="active").length,C=e.systemUsers.filter(u=>u.sudo_enabled).length,T=e.systemUsers.filter(u=>Array.isArray(u.ssh_authorized_keys)&&u.ssh_authorized_keys.length>0).length,j=(o?e.systemUserReleases.filter(u=>Array.isArray(u.system_user_ids)&&u.system_user_ids.includes(o.id)):e.systemUserReleases).slice(0,8),R=Array.isArray(o?.ssh_authorized_keys)?o.ssh_authorized_keys.length:0,O=zs(o?.groups)||"\u65E0\u9644\u52A0\u7EC4",i=Array.isArray(o?.node_group_ids)?o.node_group_ids.length:0,d=v.length?v.map(u=>{let P=Array.isArray(u.ssh_authorized_keys)?u.ssh_authorized_keys.length:0;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(u.name||u.username||u.id)}</span>
                    <span class="node-id mono">${l(u.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong class="mono">${l(u.username||"-")}</strong>
                    <span class="tiny">${l(u.shell||"/bin/sh")} / ${u.uid?`UID ${l(String(u.uid))}`:"\u81EA\u52A8 UID"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(zs(u.groups)||"\u65E0\u9644\u52A0\u7EC4")}</strong>
                    <span class="tiny">${u.sudo_enabled?"\u81EA\u52A8 sudo":"\u4E0D\u9644\u5E26 sudo"}</span>
                  </div>
                </td>
                <td>${Y(u.node_group_ids)}</td>
                <td><span class="${y(u.status)}">${w(u.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(P))} \u628A\u5BC6\u94A5</strong>
                    <span class="tiny">${u.updated_at?`\u66F4\u65B0\u4E8E ${S(u.updated_at)}`:"\u6682\u65E0\u66F4\u65B0\u8BB0\u5F55"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-system-user-edit="${l(u.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-system-user-delete="${l(u.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">${e.systemUsers.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9\u8D26\u53F7\u3002":"\u8FD8\u6CA1\u6709\u8282\u70B9\u8D26\u53F7\u3002\u5148\u5EFA\u4E00\u4E2A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\uFF0C\u518D\u6279\u91CF\u4E0B\u53D1\u5230\u8282\u70B9\u3002"}</div>
          </td>
        </tr>
      `,f=j.length?j.map(u=>`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${l(u.title||u.id)}</strong>
                  <span class="tiny">${l(String(u.summary?.system_user_count||0))} \u4E2A\u8282\u70B9\u8D26\u53F7 \xB7 ${l(ee(u))}</span>
                  <span class="tiny">${l(`${Number(u.summary?.apply_summary?.success||0)} / ${Number(u.summary?.apply_summary?.total||0)}`)} \xB7 ${_(u.created_at)}</span>
                </div>
                <div class="ops-table-actions">
                  <span class="${y(u.status)}">${w(u.status)}</span>
                  ${u.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(u.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                </div>
              </article>
            `).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u8282\u70B9\u8D26\u53F7\u4E0B\u53D1\u8BB0\u5F55\u3002\u521B\u5EFA\u8D26\u53F7\u540E\u5C31\u53EF\u4EE5\u76F4\u63A5\u6279\u91CF\u5E94\u7528\u5230\u8282\u70B9\u3002</div>';return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u8282\u70B9\u8D26\u53F7</div><div class="stat-value">${e.systemUsers.length}</div><div class="stat-foot">\u8FD9\u91CC\u7BA1\u7406\u8282\u70B9\u5185\u7684 Linux/SSH \u8D26\u53F7\uFF0C\u4E0D\u662F\u7F51\u9875\u767B\u5F55\u7BA1\u7406\u5458\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${g}</div><div class="stat-foot">\u72B6\u6001\u53EF\u76F4\u63A5\u53C2\u4E0E\u6279\u91CF\u4E0B\u53D1\u7684\u8D26\u53F7\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9644\u5E26 sudo</div><div class="stat-value">${C}</div><div class="stat-foot">\u5E73\u53F0\u4F1A\u6309\u9700\u8865\u9F50 sudo \u5E76\u5199\u5165\u514D\u5BC6\u89C4\u5219\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u5E26\u5BC6\u94A5</div><div class="stat-value">${T}</div><div class="stat-foot">\u81F3\u5C11\u914D\u7F6E\u8FC7\u4E00\u628A SSH \u516C\u94A5\u7684\u7CFB\u7EDF\u8D26\u53F7\u6570\u3002</div></div></article>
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
                  <input id="system-user-filter" value="${l(m.filter)}" placeholder="\u540D\u79F0 / \u7528\u6237\u540D / \u5206\u7EC4 / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="system-user-create-empty">\u65B0\u5EFA\u7A7A\u767D\u8282\u70B9\u8D26\u53F7</button>
              </div>
            </div>

            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u8282\u70B9\u8D26\u53F7</th><th>\u8D26\u53F7</th><th>\u6743\u9650\u4E0E\u5206\u7EC4</th><th>\u9ED8\u8BA4\u8303\u56F4</th><th>\u72B6\u6001</th><th>SSH</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${d}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${o?"\u5F53\u524D\u7126\u70B9":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${o?"\u5148\u786E\u8BA4\u8D26\u53F7\u8BED\u4E49\u548C\u8303\u56F4\uFF0C\u518D\u8FDB\u5165\u7F16\u8F91\u6216\u6279\u91CF\u4E0B\u53D1\u3002":"\u5148\u4ECE\u5217\u8868\u91CC\u9009\u4E2D\u4E00\u4E2A\u8D26\u53F7\uFF0C\u6216\u8005\u76F4\u63A5\u521B\u5EFA\u65B0\u7684\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u3002"}</p>
                </div>
              </div>
              ${o?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u8D26\u53F7</span>
                        <strong>${l(o.name||o.username||o.id)}</strong>
                        <p class="tiny mono">${l(o.username||"-")} / ${l(o.shell||"/bin/sh")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u72B6\u6001</span><strong>${w(o.status)}</strong></div>
                        <div class="kv-row"><span>\u9644\u52A0\u5206\u7EC4</span><strong>${l(O)}</strong></div>
                        <div class="kv-row"><span>SSH \u516C\u94A5</span><strong>${l(String(R))} \u628A</strong></div>
                        <div class="kv-row"><span>\u9ED8\u8BA4\u8303\u56F4</span><strong>${l(String(i))} \u4E2A\u8282\u70B9\u7EC4</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u5B9A\u4E49\u8D26\u53F7\u8BED\u4E49</strong><p>\u628A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u3001\u53EA\u8BFB\u8D26\u53F7\u3001\u4E34\u65F6\u5E94\u6025\u8D26\u53F7\u62C6\u5F00\uFF0C\u4E0D\u8981\u628A\u6240\u6709\u8282\u70B9\u90FD\u6DF7\u6210\u4E00\u4E2A root \u5165\u53E3\u3002</p></div>
                      <div class="event"><strong>\u628A\u9ED8\u8BA4\u8303\u56F4\u63D0\u524D\u5EFA\u597D</strong><p>\u628A\u5E38\u7528\u8282\u70B9\u7EC4\u548C\u8282\u70B9\u8D26\u53F7\u7ED1\u5B9A\uFF0C\u540E\u7EED\u4E0B\u53D1\u65F6\u5C31\u4E0D\u7528\u6BCF\u6B21\u91CD\u65B0\u52FE\u9009\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-system-user-form">${o?"\u7F16\u8F91\u5F53\u524D\u8D26\u53F7":"\u65B0\u5EFA\u8282\u70B9\u8D26\u53F7"}</button>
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
              <div class="ops-soft-list">${f}</div>
            </div>
          </article>
        </aside>
      </section>

      <section class="workspace fade-up ops-editor-stage">
        <article class="panel" id="system-user-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${o?"\u7F16\u8F91\u8282\u70B9\u8D26\u53F7":"\u65B0\u5EFA\u8282\u70B9\u8D26\u53F7"}</h3>
                <p>${o?"\u4FEE\u6539\u540E\u53EF\u76F4\u63A5\u518D\u6B21\u6279\u91CF\u4E0B\u53D1\u8986\u76D6\u5230\u8282\u70B9\u3002":"\u5EFA\u8BAE\u5148\u4ECE\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u5F00\u59CB\uFF0C\u4F8B\u5982 vell\u3002"} </p>
              </div>
              ${o?`<span class="pill mono">${l(o.id)}</span>`:""}
            </div>

            <form id="system-user-form" class="ops-form-grid">
              <div class="field">
                <label for="system-user-name">\u663E\u793A\u540D\u79F0</label>
                <input id="system-user-name" name="name" value="${l(c.name)}" placeholder="\u4F8B\u5982\uFF1A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7" />
              </div>
              <div class="field">
                <label for="system-user-username">\u7528\u6237\u540D</label>
                <input id="system-user-username" name="username" value="${l(c.username)}" placeholder="\u4F8B\u5982\uFF1Avell" />
              </div>
              <div class="field">
                <label for="system-user-status">\u72B6\u6001</label>
                <select id="system-user-status" name="status">
                  <option value="active"${c.status==="active"?" selected":""}>\u542F\u7528</option>
                  <option value="disabled"${c.status==="disabled"?" selected":""}>\u505C\u7528\u5E76\u9501\u5B9A</option>
                </select>
              </div>
              <div class="field">
                <label for="system-user-uid">UID</label>
                <input id="system-user-uid" name="uid" type="number" min="1" value="${l(c.uid)}" placeholder="\u7559\u7A7A\u5219\u81EA\u52A8\u5206\u914D" />
              </div>
              <div class="field">
                <label for="system-user-shell">Shell</label>
                <input id="system-user-shell" name="shell" value="${l(c.shell)}" placeholder="/bin/sh" />
              </div>
              <div class="field">
                <label for="system-user-home-dir">Home \u76EE\u5F55</label>
                <input id="system-user-home-dir" name="home_dir" value="${l(c.home_dir)}" placeholder="\u4F8B\u5982\uFF1A/home/vell" />
              </div>
              <div class="field full">
                <label for="system-user-groups">\u9644\u52A0\u7528\u6237\u7EC4</label>
                <input id="system-user-groups" name="groups" value="${l(c.groups)}" placeholder="\u4F8B\u5982\uFF1Awheel, docker" />
              </div>
              <div class="field full">
                <label class="checkbox-row">
                  <input id="system-user-sudo-enabled" name="sudo_enabled" type="checkbox"${c.sudo_enabled?" checked":""} />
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
                                  value="${l(u.id)}"
                                  ${c.node_group_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(u.name||u.id)}</strong>
                                  <span class="tiny">${Array.isArray(u.node_ids)?u.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\u3002\u53EF\u4EE5\u5148\u5230\u53D1\u5E03\u4E2D\u5FC3\u521B\u5EFA\u8282\u70B9\u7EC4\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-user-ssh-authorized-keys">SSH \u516C\u94A5\uFF08\u6BCF\u884C\u4E00\u628A\uFF09</label>
                <textarea id="system-user-ssh-authorized-keys" name="ssh_authorized_keys" placeholder="ssh-ed25519 AAAA...">${l(c.ssh_authorized_keys)}</textarea>
              </div>
              <div class="field full">
                <label for="system-user-note">\u5907\u6CE8</label>
                <textarea id="system-user-note" name="note" placeholder="\u8BB0\u5F55\u8D26\u53F7\u7528\u9014\u3001\u9002\u7528\u8303\u56F4\u548C\u98CE\u63A7\u8BF4\u660E\u3002">${l(c.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">${o?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u8282\u70B9\u8D26\u53F7"}</button>
                <button class="button" type="button" id="system-user-form-reset">\u91CD\u7F6E</button>
                ${o?'<button class="button ghost" type="button" id="system-user-delete-current">\u5220\u9664\u5F53\u524D\u7528\u6237</button>':""}
              </div>
            </form>

            ${m.message?`<div class="message ${m.message.type}">${l(m.message.text)}</div>`:""}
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
                <input id="system-user-apply-title" name="title" value="${l(m.applyDraft.title)}" placeholder="\u4F8B\u5982\uFF1A\u7EDF\u4E00\u4E0B\u53D1 vell \u8FD0\u7EF4\u8D26\u53F7" />
              </div>
              <div class="field full">
                <label>\u9009\u62E9\u8282\u70B9\u8D26\u53F7</label>
                <div class="ops-check-grid">
                  ${e.systemUsers.length?e.systemUsers.map(u=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-user="true"
                                  value="${l(u.id)}"
                                  ${m.applyDraft.system_user_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(u.name||u.username||u.id)}</strong>
                                  <span class="tiny mono">${l(u.username||"-")}</span>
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
                                  value="${l(u.id)}"
                                  ${m.applyDraft.node_group_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(u.name||u.id)}</strong>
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
                                  value="${l(u.id)}"
                                  ${m.applyDraft.node_ids.includes(u.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(J(u.id))}</strong>
                                  <span class="tiny">${l(u.labels?.region||"-")} / ${l((u.management?.access_mode||"direct")==="relay"?u.management?.proxy_host?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE")}</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u6CA1\u6709\u53EF\u9009\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label for="system-user-apply-note">\u5907\u6CE8</label>
                <textarea id="system-user-apply-note" name="note" placeholder="\u8BB0\u5F55\u672C\u6B21\u8D26\u53F7\u8C03\u6574\u3001\u76EE\u6807\u8303\u56F4\u548C\u9A8C\u8BC1\u65B9\u5F0F\u3002">${l(m.applyDraft.note)}</textarea>
              </div>
              <div class="ops-action-row">
                <button class="button primary" type="submit">\u5F00\u59CB\u4E0B\u53D1</button>
                <button class="button" type="button" id="system-user-apply-reset">\u91CD\u7F6E\u9009\u62E9</button>
              </div>
            </form>

            ${m.applyMessage?`<div class="message ${m.applyMessage.type}">${l(m.applyMessage.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function p(){N==="system-users"&&(r.getElementById("focus-system-user-form")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,L(),Q()}),r.getElementById("focus-system-user-apply")?.addEventListener("click",()=>{m.applyMessage=null,L(),X()}),r.getElementById("system-user-filter")?.addEventListener("input",o=>{m.filter=o.currentTarget.value,L()}),r.getElementById("system-user-create-empty")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,L(),Q()}),r.getElementById("system-user-form-reset")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,L()}),r.querySelectorAll("[data-system-user-edit]").forEach(o=>{o.addEventListener("click",c=>{let v=c.currentTarget.dataset.systemUserEdit||null;m.selectedId=v,m.message=null,v&&(m.applyDraft={...m.applyDraft,system_user_ids:[v]}),L(),Q()})}),r.querySelectorAll("[data-system-user-delete]").forEach(o=>{o.addEventListener("click",c=>{$(c.currentTarget.dataset.systemUserDelete||"")})}),r.getElementById("system-user-delete-current")?.addEventListener("click",()=>{m.selectedId&&$(m.selectedId)}),r.getElementById("system-user-form")?.addEventListener("submit",async o=>{o.preventDefault();let c=o.currentTarget,v=c.querySelector('button[type="submit"]');if(v?.dataset.submitting==="true")return;let g=new FormData(c),C={name:String(g.get("name")||"").trim(),username:String(g.get("username")||"").trim(),uid:String(g.get("uid")||"").trim()?Number.parseInt(String(g.get("uid")).trim(),10):null,groups:Pd(g.get("groups")),sudo_enabled:g.get("sudo_enabled")==="on",shell:String(g.get("shell")||"").trim()||"/bin/sh",home_dir:String(g.get("home_dir")||"").trim()||null,ssh_authorized_keys:Nd(g.get("ssh_authorized_keys")),status:String(g.get("status")||"active").trim()||"active",node_group_ids:g.getAll("node_group_ids").map(j=>String(j)),note:String(g.get("note")||"").trim()||null};if(!C.name){oe("\u8BF7\u5148\u586B\u5199\u8282\u70B9\u8D26\u53F7\u540D\u79F0\u3002",{tone:"warn"});return}if(!C.username){oe("\u8BF7\u5148\u586B\u5199 Linux \u7528\u6237\u540D\u3002",{tone:"warn"});return}let T=!!m.selectedId;v&&(v.dataset.submitting="true",v.disabled=!0,v.textContent="\u4FDD\u5B58\u4E2D...");try{let j=T?await E(m.selectedId,C):await a(C);m.message={type:"success",text:T?"\u8282\u70B9\u8D26\u53F7\u5DF2\u4FDD\u5B58\u3002":"\u8282\u70B9\u8D26\u53F7\u5DF2\u521B\u5EFA\u3002"},await k(),j?.id&&(m.selectedId=j.id,m.applyDraft={...m.applyDraft,system_user_ids:m.applyDraft.system_user_ids.length?m.applyDraft.system_user_ids:[j.id]}),L(),Q()}catch(j){m.message={type:"error",text:j instanceof Error?j.message:"\u4FDD\u5B58\u8282\u70B9\u8D26\u53F7\u5931\u8D25"},L(),Q()}finally{v&&(delete v.dataset.submitting,v.disabled=!1,v.textContent=T?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u8282\u70B9\u8D26\u53F7")}}),r.getElementById("system-user-apply-title")?.addEventListener("input",o=>{se("title",o.currentTarget.value)}),r.getElementById("system-user-apply-note")?.addEventListener("input",o=>{se("note",o.currentTarget.value)}),r.querySelectorAll("[data-system-user-apply-user]").forEach(o=>{o.addEventListener("change",c=>{U("system_user_ids",c.currentTarget.value,c.currentTarget.checked)})}),r.querySelectorAll("[data-system-user-apply-group]").forEach(o=>{o.addEventListener("change",c=>{U("node_group_ids",c.currentTarget.value,c.currentTarget.checked)})}),r.querySelectorAll("[data-system-user-apply-node]").forEach(o=>{o.addEventListener("change",c=>{U("node_ids",c.currentTarget.value,c.currentTarget.checked)})}),r.getElementById("system-user-apply-reset")?.addEventListener("click",()=>{m.applyDraft=ma(),m.applyMessage=null,L(),X()}),r.getElementById("system-user-apply-form")?.addEventListener("submit",async o=>{o.preventDefault();let v=o.currentTarget.querySelector('button[type="submit"]');if(v?.dataset.submitting==="true")return;let g={title:m.applyDraft.title.trim()||null,system_user_ids:m.applyDraft.system_user_ids,node_group_ids:m.applyDraft.node_group_ids,node_ids:m.applyDraft.node_ids,note:m.applyDraft.note.trim()||null};if(!g.system_user_ids.length){oe("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u8282\u70B9\u8D26\u53F7\u3002",{tone:"warn"});return}v&&(v.dataset.submitting="true",v.disabled=!0,v.textContent="\u4E0B\u53D1\u4E2D...");try{let C=await s(g);m.applyMessage={type:"success",text:C?.operation?.id?`\u8282\u70B9\u8D26\u53F7\u5DF2\u5F00\u59CB\u4E0B\u53D1\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${C.operation.id}`:"\u8282\u70B9\u8D26\u53F7\u4E0B\u53D1\u4EFB\u52A1\u5DF2\u521B\u5EFA\u3002"},m.applyDraft={...ma(),system_user_ids:g.system_user_ids},await k(),L(),X()}catch(C){m.applyMessage={type:"error",text:C instanceof Error?C.message:"\u8282\u70B9\u8D26\u53F7\u4E0B\u53D1\u5931\u8D25"},L(),X()}finally{v&&(delete v.dataset.submitting,v.disabled=!1,v.textContent="\u5F00\u59CB\u4E0B\u53D1")}}))}return{renderSystemUsersPage:B,setupSystemUsersPage:p}}var Ad=`#!/bin/sh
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

echo "[init] \u521D\u59CB\u5316\u5B8C\u6210"`;function vo(t){return t==="system"?"cat /etc/os-release && uname -a && uptime":t==="disk"?"df -h && free -m":t==="network"?"ip a && ss -lntp":t==="proxy"?"rc-service sing-box status || systemctl status sing-box --no-pager || pgrep -a sing-box":""}function fa(t,e){if(e==="apk"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u5B89\u88C5\u57FA\u7840\u4F9D\u8D56",t.terminal.command="apk update && apk add curl bash ca-certificates";return}if(e==="restart"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u91CD\u542F\u4EE3\u7406\u670D\u52A1",t.terminal.command="rc-service sing-box restart || systemctl restart sing-box";return}if(e==="probe"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u7F51\u7EDC\u81EA\u68C0",t.terminal.command="ping -c 4 1.1.1.1 && ss -lntp";return}e==="bootstrap"&&(t.terminal.mode="script",t.terminal.title="Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316",t.terminal.script_name="Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316",t.terminal.script_body=Ad)}function yo(t){let{appState:e,applyTerminalPreset:s,documentRef:a=document,fetchImpl:n=fetch,getAccessMode:r,getCollectionHealth:l=()=>null,refreshOperations:_,renderCurrentContent:S,setOperations:N,windowRef:k=window}=t,L=new Set(["queued","running"]),y=5e3;function w(){let T=e.terminal.activeOperationId;return T&&e.operations.find(j=>j.id===T)||null}function E(T){return L.has(String(T?.status||"").toLowerCase())}function A(){let T=w();if(!T)return"";let j=Array.isArray(T.targets)?T.targets:[];return[`${T.id}:${T.status}:${T.summary?.total??""}:${T.summary?.success??""}:${T.summary?.failed??""}`,...j.map(R=>{let O=Array.isArray(R?.output)?R.output.length:String(R?.output??"").length;return`${R?.node_id}:${R?.status}:${R?.finished_at??""}:${O}`})].join("|")}function m(T){if(!k?.location||!k?.history?.replaceState)return;let j=new URL(k.location.href);T?j.searchParams.set("operation_id",T):j.searchParams.delete("operation_id"),k.history.replaceState({},"",`${j.pathname}${j.search}${j.hash}`)}function h(){e.terminal.message=null,S()}function D(){e.terminal.pollTimer&&(k.clearInterval(e.terminal.pollTimer),e.terminal.pollTimer=null)}async function z(){if(!E(w())){D();return}if(!(e.terminal.isPolling||a.visibilityState==="hidden")){e.terminal.isPolling=!0;try{let T=e.operations;if(await _(),l("operations")?.status==="error"){N(T);return}let j=A(),R=!E(w());R&&(D(),e.terminal.message={type:"success",text:"\u672C\u8F6E\u6267\u884C\u5DF2\u7ED3\u675F\uFF0C\u4E0B\u65B9\u56DE\u663E\u4E3A\u8282\u70B9\u6700\u7EC8\u56DE\u4F20\u7ED3\u679C\u3002"}),(R||j!==e.terminal.lastPolledSignature)&&(e.terminal.lastPolledSignature=j,S())}finally{e.terminal.isPolling=!1}}}function W(){if(!E(w())){D();return}e.terminal.pollTimer||(e.terminal.lastPolledSignature=A(),e.terminal.pollTimer=k.setInterval(()=>{z()},y))}function J(T){e.terminal.mode=T,h()}function Y(T,j){if(!T)return;let R=new Set(e.terminal.selectedNodeIds);j?R.add(T):R.delete(T),e.terminal.selectedNodeIds=[...R],h()}function ee(T){s(e,T),h()}function Q(T){e.terminal.activeOperationId=T,m(T),W(),S();let j=a.getElementById("terminal-output-panel");j&&j.scrollIntoView({behavior:"smooth",block:"start"})}function X(T){e.terminal.title=T}function se(T){e.terminal.command=T}function U(T){e.terminal.script_name=T}function $(T){e.terminal.script_body=T}function B(){e.terminal.selectedNodeIds=e.nodes.filter(T=>String(T.status).toLowerCase()==="active").map(T=>T.id),h()}function p(){e.terminal.selectedNodeIds=e.nodes.filter(T=>r(T)==="relay").map(T=>T.id),h()}function o(){e.terminal.selectedNodeIds=e.nodes.map(T=>T.id),h()}function c(){e.terminal.selectedNodeIds=[],h()}async function v(){await _(),W(),e.terminal.message={type:"success",text:"\u6267\u884C\u8BB0\u5F55\u4E0E\u56DE\u663E\u5DF2\u5237\u65B0\u3002"},S()}function g(){return{mode:e.terminal.mode,title:e.terminal.title.trim()||null,node_ids:e.terminal.selectedNodeIds,command:e.terminal.mode==="command"?e.terminal.command.trim():null,script_name:e.terminal.mode==="script"&&e.terminal.script_name.trim()||null,script_body:e.terminal.mode==="script"?e.terminal.script_body.trim():null}}async function C(){if(e.terminal.submitting)return;if(!e.terminal.selectedNodeIds.length){e.terminal.message={type:"error",text:"\u8BF7\u5148\u81F3\u5C11\u9009\u62E9\u4E00\u53F0\u76EE\u6807\u8282\u70B9\u3002"},S();return}let T=g();if(T.mode==="command"&&!T.command){e.terminal.message={type:"error",text:"\u547D\u4EE4\u6A21\u5F0F\u4E0B\u9700\u8981\u5148\u586B\u5199\u8981\u6267\u884C\u7684\u547D\u4EE4\u3002"},S();return}if(T.mode==="script"&&!T.script_body){e.terminal.message={type:"error",text:"\u811A\u672C\u6A21\u5F0F\u4E0B\u9700\u8981\u5148\u586B\u5199\u8981\u4E0B\u53D1\u7684\u811A\u672C\u5185\u5BB9\u3002"},S();return}e.terminal.submitting=!0,D();try{let j=await n("/api/v1/operations/execute",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(T)}),R=await j.json();if(!j.ok)throw new Error(R.details?.join("\uFF0C")||R.message||"\u6267\u884C\u5931\u8D25");N([R.operation,...e.operations.filter(O=>O.id!==R.operation.id)]),e.terminal.activeOperationId=R.operation.id,m(R.operation.id),e.terminal.message={type:"success",text:`\u4EFB\u52A1\u5DF2\u63D0\u4EA4\uFF0C\u6B63\u5728\u7B49\u5F85\u8282\u70B9\u56DE\u4F20${e.terminal.mode==="script"?"\u811A\u672C":"\u547D\u4EE4"}\u6267\u884C\u7ED3\u679C\u3002`}}catch(j){e.terminal.message={type:"error",text:j instanceof Error?j.message:"\u6267\u884C\u5931\u8D25"}}finally{e.terminal.submitting=!1,W(),S()}}return{applyPreset:ee,clearSelectedNodes:c,refreshExecutionRecords:v,selectActiveNodes:B,selectAllNodes:o,selectRelayNodes:p,setActiveOperation:Q,setTerminalCommand:se,setTerminalMode:J,setTerminalScriptBody:$,setTerminalScriptName:U,setTerminalTitle:X,stopOperationPoll:D,submitExecution:C,syncOperationPoll:W,toggleNodeSelection:Y}}function ho(t){let{actions:e,documentRef:s=document}=t;s.querySelectorAll("[data-terminal-mode]").forEach(a=>{a.addEventListener("click",()=>{e.setTerminalMode(a.dataset.terminalMode)})}),s.querySelectorAll("[data-terminal-node-id]").forEach(a=>{a.addEventListener("change",n=>{let r=n.currentTarget.dataset.terminalNodeId;e.toggleNodeSelection(r,!!n.currentTarget.checked)})}),s.querySelectorAll("[data-terminal-preset]").forEach(a=>{a.addEventListener("click",()=>{e.applyPreset(a.dataset.terminalPreset)})}),s.querySelectorAll("[data-operation-id]").forEach(a=>{a.addEventListener("click",()=>{e.setActiveOperation(a.dataset.operationId)})}),s.getElementById("terminal-title")?.addEventListener("input",a=>{e.setTerminalTitle(a.currentTarget.value)}),s.getElementById("terminal-command")?.addEventListener("input",a=>{e.setTerminalCommand(a.currentTarget.value)}),s.getElementById("terminal-script-name")?.addEventListener("input",a=>{e.setTerminalScriptName(a.currentTarget.value)}),s.getElementById("terminal-script-body")?.addEventListener("input",a=>{e.setTerminalScriptBody(a.currentTarget.value)}),s.getElementById("terminal-select-active")?.addEventListener("click",()=>{e.selectActiveNodes()}),s.getElementById("terminal-select-relay")?.addEventListener("click",()=>{e.selectRelayNodes()}),s.getElementById("terminal-select-all")?.addEventListener("click",()=>{e.selectAllNodes()}),s.getElementById("terminal-clear-selection")?.addEventListener("click",()=>{e.clearSelectedNodes()}),s.getElementById("terminal-refresh")?.addEventListener("click",async()=>{await e.refreshExecutionRecords()}),s.getElementById("terminal-form")?.addEventListener("submit",async a=>{a.preventDefault(),await e.submitExecution()})}function bo(t){let{appState:e}=t;function s(_){return _.find(S=>S.id===e.terminal.activeOperationId)||_[0]||null}function a(_,S){return _?S.filter(N=>Array.isArray(N.targets)?N.targets.some(k=>k.node_id===_.id):!1):[]}function n(_,S){return!_||!Array.isArray(_.targets)?null:_.targets.find(N=>N.node_id===S)||null}function r(_,S){let N=a(_,S);return N.find(k=>k.id===e.nodeTerminal.activeOperationId)||N[0]||null}function l(_){return _?_.mode==="command"?_.command||_.title||"Shell \u547D\u4EE4":_.script_name||_.title||"\u811A\u672C\u6267\u884C":"\u672A\u547D\u540D\u64CD\u4F5C"}return{formatOperationSubject:l,getActiveNodeOperation:r,getActiveOperation:s,getNodeOperationTarget:n,getNodeOperations:a}}var Md=new Set(["pending","queued","running"]);function _o(t){let{appState:e,escapeHtml:s,fetchImpl:a=fetch,formatAccessMode:n,formatDateTime:r,formatDuration:l,formatExitCode:_,formatNodeSshPort:S,formatOperationMode:N,formatRelativeTime:k,formatRouteSummary:L,getAccessMode:y,getCollectionHealth:w=()=>null,getNodeDisplayName:E,getRelayDisplayName:A,nodeShellScreenContent:m,nodeShellWritable:h,normalizeOperationOutput:D,page:z,refreshOperations:W,renderCurrentContent:J,resolveDurationMs:Y,resolveRelayNode:ee,resolveTransportLabel:Q,setOperations:X,shellStatusClassName:se,shellStatusText:U,statusClassName:$,statusText:B,summarizeOperationExitCode:p,summarizeOperationTransport:o,windowRef:c=window}=t,v=!1,{formatOperationSubject:g,getActiveNodeOperation:C,getActiveOperation:T,getNodeOperationTarget:j,getNodeOperations:R}=bo({appState:e}),O=yo({appState:e,applyTerminalPreset:fa,documentRef:document,fetchImpl:a,getAccessMode:y,getCollectionHealth:w,refreshOperations:W,renderCurrentContent:J,setOperations:X,windowRef:c});function i(P){if(z!=="terminal"||v||!c?.location)return;let V=new URLSearchParams(c.location.search).get("operation_id");if(!V){v=!0;return}let K=P.find(F=>F.id===V);K&&(e.terminal.activeOperationId=K.id,Array.isArray(K.node_ids)&&K.node_ids.length>0&&(e.terminal.selectedNodeIds=K.node_ids.filter(F=>e.nodes.some(x=>x.id===F))),v=!0)}function d(P,V){i(V);let K=new Set(e.terminal.selectedNodeIds),F=P.filter(G=>K.has(G.id)),x=F.filter(G=>String(y(G)||"").toLowerCase()==="relay").length,I=Math.max(F.length-x,0),H=T(V),M=V.filter(G=>G.status==="success").length,b=V.filter(G=>G.status==="partial").length,q=V.filter(G=>["queued","running"].includes(G.status)).length,Z=P.map(G=>`
    <label class="terminal-node-card ${K.has(G.id)?"selected":""}">
      <input
        class="terminal-node-check"
        type="checkbox"
        data-terminal-node-id="${G.id}"
        ${K.has(G.id)?"checked":""}
      />
      <div class="terminal-node-head">
        <div>
          <strong>${s(E(G))}</strong>
          <p>${s(G.labels?.provider||"\u672A\u6807\u8BB0")} / ${s(G.labels?.region||"-")}</p>
        </div>
        <span class="${$(G.status)}">${B(G.status)}</span>
      </div>
      <div class="terminal-node-meta">
        <span>${n(y(G))}</span>
        <span>${s(L(G,P))}</span>
      </div>
    </label>
  `).join(""),ae=V.map(G=>{let le=Number(G.summary?.total??G.targets?.length??0),ue=Number(G.summary?.success??0),me=Number(G.summary?.failed??Math.max(le-ue,0)),be=l(Y(G,G.created_at,G.finished_at)),de=G.finished_at?r(G.finished_at):"\u672A\u56DE\u4F20";return`
        <button
          class="terminal-run-item ${e.terminal.activeOperationId===G.id?"active":""}"
          type="button"
          data-operation-id="${G.id}"
        >
          <div class="terminal-run-item-head">
            <strong>${s(G.title)}</strong>
            <span class="${$(G.status)}">${B(G.status)}</span>
          </div>
          <p>${N(G.mode)} / ${le} \u53F0\u8282\u70B9 / ${k(G.created_at)}</p>
          <div class="terminal-run-meta">
            <span>\u4F20\u8F93\uFF1A${s(o(G))}</span>
            <span>\u9000\u51FA\u7801\uFF1A${s(p(G))}</span>
            <span>\u8017\u65F6\uFF1A${s(be)}</span>
            <span>\u5B8C\u6210\uFF1A${s(de)}</span>
            <span>\u7ED3\u679C\uFF1A${ue} \u6210\u529F / ${me} \u5931\u8D25</span>
          </div>
        </button>
      `}).join(""),ne=H&&Array.isArray(H.targets)&&H.targets.length>0?H.targets.map(G=>{let le=D(G.output),ue=Md.has(String(G.status||"").toLowerCase()),me=l(Y(G,H.created_at,G.finished_at||H.finished_at)),be=G.finished_at||H.finished_at||null,de=be?r(be):"\u672A\u56DE\u4F20",ye=Q(G,H),qe=_(G);return`
              <article class="terminal-output-card">
                <div class="panel-title">
                  <div>
                    <h3>${s(G.hostname)}</h3>
                    <p>${s(G.provider||"\u672A\u6807\u8BB0")} / ${s(G.region||"-")} / ${s(ye)}</p>
                  </div>
                  <span class="${$(G.status)}">${B(G.status)}</span>
                </div>
                <div class="terminal-output-meta">
                  <div class="terminal-output-kv"><span>\u4F20\u8F93</span><strong>${s(ye)}</strong></div>
                  <div class="terminal-output-kv"><span>\u9000\u51FA\u7801</span><strong class="mono">${s(qe)}</strong></div>
                  <div class="terminal-output-kv"><span>\u8017\u65F6</span><strong>${s(me)}</strong></div>
                  <div class="terminal-output-kv"><span>\u5B8C\u6210\u65F6\u95F4</span><strong>${s(de)}</strong></div>
                </div>
                <div class="terminal-window">
                  <div class="terminal-window-head">
                    <span>${s(G.summary||H.title)}</span>
                    <span>${s(H.id)}</span>
                  </div>
                  <pre class="terminal-screen">${s(le||(ue?"\u6267\u884C\u4E2D\uFF1A\u8282\u70B9\u5C1A\u672A\u56DE\u4F20\u8F93\u51FA\uFF0C\u9875\u9762\u6BCF 5 \u79D2\u81EA\u52A8\u5237\u65B0\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u4F1A\u663E\u793A\u56DE\u663E\u3002":"[\u65E0\u8F93\u51FA] \u540E\u7AEF\u672A\u8FD4\u56DE\u6807\u51C6\u8F93\u51FA/\u9519\u8BEF\u8F93\u51FA\u5185\u5BB9\u3002"))}</pre>
                </div>
              </article>
            `}).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u6267\u884C\u8BB0\u5F55\u3002\u5148\u5728\u4E0A\u65B9\u9009\u62E9\u8282\u70B9\uFF0C\u518D\u53D1\u8D77\u4E00\u8F6E\u6279\u91CF\u547D\u4EE4\u6216\u811A\u672C\u3002</div>';return O.syncOperationPoll(),`
    <section class="metrics-grid fade-up">
      <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u9009\u8282\u70B9</div><div class="stat-value">${F.length}</div><div class="stat-foot">\u672C\u8F6E\u51C6\u5907\u6267\u884C\u547D\u4EE4\u6216\u811A\u672C\u7684\u8282\u70B9\u6570\u91CF\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u6267\u884C\u8BB0\u5F55</div><div class="stat-value">${V.length}</div><div class="stat-foot">\u6700\u8FD1\u4FDD\u7559\u7684\u6279\u91CF\u6267\u884C\u5386\u53F2\uFF0C\u53EF\u56DE\u770B\u6BCF\u53F0\u8282\u70B9\u56DE\u663E\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u5168\u90E8\u6210\u529F</div><div class="stat-value">${M}</div><div class="stat-foot">\u6240\u6709\u76EE\u6807\u8282\u70B9\u90FD\u5B8C\u6210\u6267\u884C\u7684\u6279\u6B21\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u90E8\u5206\u6210\u529F</div><div class="stat-value">${b}</div><div class="stat-foot">\u6709\u90E8\u5206\u8282\u70B9\u6267\u884C\u5F02\u5E38\uFF0C\u540E\u7EED\u9002\u5408\u63A5\u81EA\u52A8\u91CD\u8BD5\u6216\u9694\u79BB\u903B\u8F91\u3002</div></div></article>
    </section>
    <section class="workspace fade-up">
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u6279\u91CF\u6267\u884C\u9762\u677F</h3>
              <p>\u50CF\u8FD0\u7EF4\u63A7\u5236\u53F0\u4E00\u6837\uFF0C\u5148\u6311\u8282\u70B9\uFF0C\u518D\u51B3\u5B9A\u53D1\u4E00\u6761\u547D\u4EE4\u8FD8\u662F\u4E00\u6BB5\u811A\u672C\u3002</p>
            </div>
            <div class="provider-pill">\u5F53\u524D\u5DF2\u9009 ${F.length} \u53F0</div>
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
                <strong>${F.length} \u53F0</strong>
                <p>\u5DF2\u9009\u76F4\u8FDE ${I} / \u4E2D\u8F6C ${x}</p>
              </div>
              <div class="terminal-selection-stat">
                <span>\u5F53\u524D\u6A21\u5F0F</span>
                <strong>${e.terminal.mode==="script"?"\u811A\u672C\u6A21\u5F0F":"\u547D\u4EE4\u6A21\u5F0F"}</strong>
                <p>${e.terminal.mode==="script"?"\u9002\u5408\u521D\u59CB\u5316\u4E0E\u91CD\u590D\u8FD0\u7EF4\u52A8\u4F5C":"\u9002\u5408\u5FEB\u901F\u8BCA\u65AD\u548C\u77ED\u547D\u4EE4"}</p>
              </div>
              <div class="terminal-selection-stat">
                <span>\u5728\u9014\u6279\u6B21</span>
                <strong>${q}</strong>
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
                  <span class="provider-pill">\u76F4\u8FDE ${I} / \u4E2D\u8F6C ${x}</span>
                </div>
                <div class="terminal-toolbar">
                  <button class="button ghost" type="button" id="terminal-select-active">\u9009\u62E9\u53EF\u7528\u8282\u70B9</button>
                  <button class="button ghost" type="button" id="terminal-select-relay">\u53EA\u9009\u7ECF\u4E2D\u8F6C</button>
                  <button class="button ghost" type="button" id="terminal-select-all">\u5168\u9009</button>
                  <button class="button ghost" type="button" id="terminal-clear-selection">\u6E05\u7A7A\u9009\u62E9</button>
                </div>
                <div class="terminal-node-grid">${Z}</div>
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
              ${ae||'<div class="empty">\u6682\u65E0\u6267\u884C\u8BB0\u5F55\u3002</div>'}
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
            <p>${H?`${N(H.mode)} \xB7 ${s(H.title)} \xB7 ${Number(H.summary?.total??H.targets?.length??0)} \u53F0\u8282\u70B9`:"\u5F53\u524D\u8FD8\u6CA1\u6709\u9009\u4E2D\u7684\u6267\u884C\u8BB0\u5F55"}</p>
          </div>
          ${H?`<span class="${$(H.status)}">${B(H.status)}</span>`:""}
        </div>
        <div class="terminal-output-grid">${ne}</div>
      </div>
    </section>
  `}function f(P,V,K){let F=E(P),I=R(P,K).slice(0,8).map(ue=>{let me=j(ue,P.id);return`
        <article class="terminal-run-item">
          <div class="terminal-run-item-head">
            <strong>${s(g(ue))}</strong>
            <span class="${$(me?.status||ue.status)}">${B(me?.status||ue.status)}</span>
          </div>
          <p>${N(ue.mode)} / ${s(me?.summary||ue.title||"\u5355\u673A\u6267\u884C")} / ${k(ue.created_at)}</p>
        </article>
      `}).join(""),H=s(m()),M=U(e.nodeTerminal.sessionStatus),b=e.nodeTerminal.sessionTransportLabel,q=S(P),Z=h(),ae=ee(P,V),ne=ae?E(ae):A(P,V),G=y(P)==="relay"?`\u5F53\u524D\u6807\u8BB0\u4E3A\u7ECF\u4E2D\u8F6C\uFF0C\u94FE\u8DEF\u4E3A ${L(P,V)}\u3002`:"\u5F53\u524D\u6807\u8BB0\u4E3A\u76F4\u8FDE\uFF0C\u540E\u7EED\u63A5 SSH \u65F6\u4F1A\u4F18\u5148\u5C1D\u8BD5\u76F4\u8FDE\u5F53\u524D\u8282\u70B9\u3002",le=e.nodeTerminal.sessionUpdatedAt?k(e.nodeTerminal.sessionUpdatedAt):"-";return`
    <section class="workspace fade-up" id="node-terminal" style="scroll-margin-top:24px;">
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5B9E\u65F6 Web Shell</h3>
              <p>\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u6761\u6301\u7EED\u590D\u7528\u7684\u547D\u4EE4\u4F1A\u8BDD\uFF0C\u94FE\u8DEF\u4FE1\u606F\u538B\u7F29\u5230\u5DE5\u5177\u5E26\u91CC\uFF0C\u8FDB\u5165\u9875\u9762\u5148\u770B\u5230\u7EC8\u7AEF\u672C\u8EAB\u3002</p>
            </div>
            <span class="${se(e.nodeTerminal.sessionStatus)}" id="node-shell-status">${M}</span>
          </div>
          <div class="terminal-shell-toolbar">
            <div class="chips terminal-shell-inline-meta">
              <div class="pill"><span>\u76EE\u6807</span><strong>${s(F)}</strong></div>
              <div class="pill"><span>SSH</span><strong>${s(q)}</strong></div>
              <div class="pill"><span>\u94FE\u8DEF</span><strong>${s(L(P,V))}</strong></div>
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
              <span id="node-shell-head-left">${s(b)}</span>
              <div class="terminal-window-head-meta">
                <span id="node-shell-transport">${s(b)}</span>
                <span id="node-shell-session-id">${s(e.nodeTerminal.sessionId||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD")}</span>
                <span id="node-shell-updated-at">${s(le)}</span>
              </div>
            </div>
            <div class="terminal-screen terminal-screen-xterm" id="node-shell-terminal" role="application" aria-label="\u8282\u70B9 Web Shell"></div>
            <pre class="terminal-screen" id="node-shell-screen">${H}</pre>
          </div>
          <div class="single-terminal-direct-bar">
            <div class="single-terminal-direct-copy">
              <strong>\u76F4\u63A5\u4EA4\u4E92</strong>
              <p id="node-shell-input-hint">${Z?"\u70B9\u51FB\u4E0A\u65B9\u7EC8\u7AEF\u540E\u53EF\u76F4\u63A5\u8F93\u5165\uFF0CEnter \u6267\u884C\uFF0CCtrl+C \u4E2D\u65AD\uFF1B\u9884\u8BBE\u547D\u4EE4\u4F1A\u76F4\u63A5\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u3002":e.nodeTerminal.sessionId?"\u4F1A\u8BDD\u6B63\u5728\u5EFA\u7ACB\u4E2D\uFF0C\u7A0D\u5019\u5373\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u8F93\u5165\u3002":"\u8BF7\u5148\u6253\u5F00 Web Shell\uFF0C\u4F1A\u8BDD\u5C31\u7EEA\u540E\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u64CD\u4F5C\u3002"}</p>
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
                <div class="kv-row"><span>\u8282\u70B9\u72B6\u6001</span><strong>${B(P.status)}</strong></div>
                <div class="kv-row"><span>\u63A5\u5165\u65B9\u5F0F</span><strong>${n(y(P))}</strong></div>
                <div class="kv-row"><span>SSH \u7AEF\u53E3</span><strong>${s(q)}</strong></div>
                <div class="kv-row"><span>\u4E2D\u8F6C\u8282\u70B9</span><strong>${y(P)==="relay"?ne:"\u65E0\u9700\u4E2D\u8F6C"}</strong></div>
                <div class="kv-row"><span>\u94FE\u8DEF\u6458\u8981</span><strong>${L(P,V)}</strong></div>
              </div>
            <div class="event-list" style="margin-top:14px;">
              <div class="event"><strong>\u4F20\u8F93\u7B56\u7565</strong><p>\u5F53\u524D\u4F1A\u4F18\u5148\u5C1D\u8BD5\u771F\u5B9E SSH\uFF1B\u82E5\u8282\u70B9\u5730\u5740\u6216\u5BC6\u94A5\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5E73\u53F0\u4F1A\u660E\u786E\u63D0\u793A\u539F\u56E0\u5E76\u4F7F\u7528\u672C\u673A\u515C\u5E95\u6A21\u5F0F\u3002</p></div>
              <div class="event"><strong>\u94FE\u8DEF\u63D0\u793A</strong><p>${s(G)}</p></div>
            </div>
          </div>
        </section>
        <section class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u5386\u53F2\u4EFB\u52A1\u56DE\u663E</h3><p>\u8FD9\u91CC\u4FDD\u7559\u5F53\u524D\u8282\u70B9\u8FC7\u53BB\u7684\u521D\u59CB\u5316\u3001\u6279\u91CF\u811A\u672C\u548C\u547D\u4EE4\u8BB0\u5F55\u3002</p></div></div>
            <div class="terminal-run-list">
              ${I||'<div class="empty">\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u5386\u53F2\u4EFB\u52A1\u8BB0\u5F55\u3002\u540E\u7EED\u521D\u59CB\u5316\u3001\u6279\u91CF\u811A\u672C\u548C\u4FEE\u590D\u52A8\u4F5C\u90FD\u4F1A\u6C89\u6DC0\u5728\u8FD9\u91CC\u3002</div>'}
            </div>
          </div>
        </section>
      </aside>
    </section>
  `}function u(){z==="terminal"&&ho({actions:O,documentRef:document})}return{applyTerminalPreset:fa,formatOperationSubject:g,getActiveNodeOperation:C,getActiveOperation:T,getNodeOperationTarget:j,getNodeOperations:R,getNodeTerminalPresetCommand:vo,renderNodeTerminalSection:f,renderTerminalPage:d,setupTerminalPage:u}}var Bd=15e3,Rd=3e5;function $o(t){let{appState:e,documentRef:s=document,fetchImpl:a=fetch,getCollectionHealth:n=()=>null,getNodeDisplayName:r=i=>i?.id||"",isUnauthorizedError:l=()=>!1,refreshRuntimeData:_,renderCurrentContent:S,windowRef:N=window}=t;function k(){e.taskCenter.message=null}function L(){if(e.taskCenter.pendingActionTaskIds instanceof Set)return e.taskCenter.pendingActionTaskIds;let i=Array.isArray(e.taskCenter.pendingActionTaskIds)?new Set(e.taskCenter.pendingActionTaskIds):new Set;return e.taskCenter.pendingActionTaskIds=i,i}let y=["data-task-select","data-task-trigger","data-task-init","data-task-operation-toggle"],w={tasks:"\u4EFB\u52A1",nodes:"\u8282\u70B9",probes:"\u63A2\u6D4B","platform-context":"\u5E73\u53F0\u4E0A\u4E0B\u6587"};function E(){return Object.keys(w).filter(i=>n(i)?.status==="error")}function A(i){if(!i||i===s.body)return null;if(i.id)return{attr:"id",value:i.id};for(let d of y){let f=i.getAttribute?.(d);if(f!=null)return{attr:d,value:f}}return null}function m(i){return i?i.attr==="id"?s.getElementById?.(i.value)||null:[...s.querySelectorAll(`[${i.attr}]`)].find(d=>d.getAttribute(i.attr)===i.value)||null:null}function h(){let i=s.querySelector?.(".tasks-table-shell"),d=s.activeElement;return{scrollY:N.scrollY??0,tableScrollLeft:i?i.scrollLeft:0,focusKey:A(d),selectionStart:d?.id&&typeof d.selectionStart=="number"?d.selectionStart:null}}function D(i){let d=s.querySelector?.(".tasks-table-shell");d&&(d.scrollLeft=i.tableScrollLeft);let f=m(i.focusKey);if(f&&(f.focus({preventScroll:!0}),i.selectionStart!=null&&typeof f.setSelectionRange=="function"&&f.value!=null)){let u=Math.min(i.selectionStart,f.value.length);f.setSelectionRange(u,u)}N.scrollTo?.(0,i.scrollY)}function z(){let i=h();S(),D(i)}function W(){z()}function J(){k(),z()}function Y(i){e.taskCenter.query=i,k(),clearTimeout(e.taskCenter._queryTimer),e.taskCenter._queryTimer=setTimeout(()=>{W()},260)}function ee(i){e.taskCenter.query=i}function Q(i){e.taskCenter.status=i,J()}function X(i){e.taskCenter.type=i,J()}function se(i){e.taskCenter.onlyActionable=i,J()}function U(i){if(!i)return;let d=e.taskCenter.selectedTaskId;if(e.taskCenter.selectedTaskId=i,e.taskCenter.operationOutputExpanded=!1,d&&d!==i){let f=h();z();let u=s.querySelector?.(".tasks-detail-rail");u&&f.scrollY===N.scrollY&&u.scrollIntoView({block:"nearest"});return}if(z(),!d){let f=s.querySelector?.(".tasks-detail-rail");f&&f.scrollIntoView({block:"nearest"})}}function $(){clearTimeout(e.taskCenter._queryTimer),e.taskCenter.query="",e.taskCenter.status="all",e.taskCenter.type="all",e.taskCenter.onlyActionable=!1,e.taskCenter.operationOutputExpanded=!1,J()}function B(){e.taskCenter.operationOutputExpanded=!e.taskCenter.operationOutputExpanded,z()}function p(){return e.tasks.some(i=>{let d=String(i.status||"").toLowerCase();return d==="running"||d==="queued"||d==="new"})}function o(){return!!e.platform?.probe_scheduler?.enabled}function c(){let i=e.platform?.probe_scheduler||{};return`${e.tasks.map(f=>`${f.id}:${f.status}:${f.attempt}:${f.finished_at||""}`).join("|")}#${i.last_finished_at||""}#${i.running?1:0}`}async function v({silent:i=!1}={}){if(e.taskCenter.isRefreshing)return;let d=c();e.taskCenter.isRefreshing=!0,i||z();let f=!1;try{if(await _(),e.taskCenter.lastRefreshedAt=new Date().toISOString(),i)d===c()&&(f=!0);else{let u=E();e.taskCenter.message=u.length?{type:"error",text:`\u5DF2\u5237\u65B0\uFF0C\u4F46${u.map(P=>w[P]).join("\u3001")}\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF0C\u8FD9\u91CC\u7684 0 \u4E0D\u4EE3\u8868\u6CA1\u6709\u3002`}:{type:"success",text:"\u4EFB\u52A1\u3001\u8282\u70B9\u548C\u63A2\u6D4B\u6570\u636E\u5DF2\u5237\u65B0\u3002"}}}catch(u){l(u)?e.taskCenter.message={type:"error",text:"\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u91CD\u65B0\u767B\u5F55\u540E\u518D\u5237\u65B0\u624D\u80FD\u770B\u5230\u6700\u65B0\u4EFB\u52A1\u3002"}:e.taskCenter.message={type:"error",text:`\u5237\u65B0\u5931\u8D25\uFF1A${u?.message||"\u672A\u77E5\u539F\u56E0"}\u3002\u5F53\u524D\u5217\u8868\u53EF\u80FD\u5DF2\u7ECF\u4E0D\u662F\u6700\u65B0\u3002`}}finally{e.taskCenter.isRefreshing=!1,f||z()}}function g(){return!!e.taskCenter.autoRefresh&&(p()||o())}function C(){let i=e.taskCenter.lastRefreshedAt;return i?Date.now()-new Date(i).getTime():Number.POSITIVE_INFINITY}function T(){if(!g()){e.taskCenter._pollTimer&&(N.clearInterval(e.taskCenter._pollTimer),e.taskCenter._pollTimer=null);return}e.taskCenter._pollTimer||(e.taskCenter._pollTimer=N.setInterval(()=>{s.visibilityState!=="hidden"&&g()&&(!p()&&C()<Rd||v({silent:!0}))},Bd))}function j(i){e.taskCenter.autoRefresh=!!i,T(),z()}function R(i){let d=i?.node_id;if(!d)return null;if(i.type==="init_alpine"){let f=i.template||i.payload?.template||"alpine-base",u=typeof i.payload?.system_template_id=="string"&&i.payload.system_template_id.trim()?i.payload.system_template_id.trim():typeof f=="string"&&f.startsWith("system-template:")&&f.slice(16).trim()||null,P=e.nodes.find(V=>V.id===d);return{label:"\u91CD\u65B0\u521D\u59CB\u5316",successText:"\u5DF2\u91CD\u65B0\u89E6\u53D1\u521D\u59CB\u5316\u4EFB\u52A1\u3002",confirmation:`\u91CD\u65B0\u521D\u59CB\u5316\u4F1A\u5728\u8FD9\u53F0\u8282\u70B9\u4E0A\u91CD\u65B0\u6267\u884C\u88C5\u914D\u811A\u672C\uFF1A\u4F1A\u91CD\u542F sshd \u670D\u52A1\u3001\u91CD\u5199 /etc/airport/node.env\uFF0C\u5E76\u53EF\u80FD\u8986\u76D6\u5DF2\u6709\u914D\u7F6E\u3002

\u8282\u70B9\uFF1A${r(P)}
\u6A21\u677F\uFF1A${u?`\u7CFB\u7EDF\u6A21\u677F ${u}`:f}`,url:`/api/v1/nodes/${encodeURIComponent(d)}/init`,options:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...u?{system_template_id:u,...i.payload?.template_snapshot?{template_snapshot:i.payload.template_snapshot}:{}}:{template:f}})}}}return i.type==="probe_node"?{label:"\u7ACB\u5373\u590D\u63A2",successText:"\u5DF2\u91CD\u65B0\u89E6\u53D1\u8282\u70B9\u590D\u63A2\u3002",url:`/api/v1/nodes/${encodeURIComponent(d)}/probe`,options:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({probe_type:i.payload?.probe_type||"full_stack"})}}:null}async function O(i){if(!i)return;let d=L();if(d.has(i))return;let f=e.tasks.find(P=>P.id===i);if(!f){e.taskCenter.message={type:"error",text:"\u5F53\u524D\u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u66F4\u65B0\u3002"},z();return}let u=R(f);if(!u){e.taskCenter.message={type:"error",text:"\u5F53\u524D\u4EFB\u52A1\u6682\u4E0D\u652F\u6301\u76F4\u63A5\u91CD\u8BD5\uFF0C\u8BF7\u524D\u5F80\u5BF9\u5E94\u8282\u70B9\u5904\u7406\u3002"},z();return}if(!(u.confirmation&&!await xe({title:u.label||"\u786E\u8BA4\u6267\u884C\u4EFB\u52A1",message:u.confirmation,confirmLabel:"\u6267\u884C",danger:!0}))){d.add(i),k(),z();try{let P=await a(u.url,u.options),V=await P.json().catch(()=>({}));if(!P.ok)throw new Error(V.details?.join("\uFF0C")||V.message||`${u.label}\u5931\u8D25`);await _(),e.taskCenter.lastRefreshedAt=new Date().toISOString(),e.taskCenter.selectedTaskId=V.task?.id||i,e.taskCenter.message={type:"success",text:u.successText},z()}catch(P){e.taskCenter.message={type:"error",text:P instanceof Error?`${u.label}\u5931\u8D25\uFF1A${P.message}`:`${u.label}\u5931\u8D25`}}finally{d.delete(i),z(),T()}}}return{refreshTasksView:v,resetTaskFilters:$,selectTask:U,setAutoRefresh:j,setOnlyActionable:se,setTaskQuery:Y,setTaskQueryDraft:ee,setTaskStatus:Q,setTaskType:X,syncAutoRefreshPoll:T,toggleOperationOutputExpanded:B,triggerTaskAction:O}}function So(t){let{actions:e,documentRef:s=document}=t,a=s.getElementById("task-query");if(a){let n=!1;a.addEventListener("compositionstart",()=>{n=!0}),a.addEventListener("compositionend",r=>{n=!1,e.setTaskQuery(r.currentTarget.value)}),a.addEventListener("input",r=>{if(n){e.setTaskQueryDraft(r.currentTarget.value);return}e.setTaskQuery(r.currentTarget.value)})}s.getElementById("task-status")?.addEventListener("change",n=>{e.setTaskStatus(n.currentTarget.value)}),s.getElementById("task-type")?.addEventListener("change",n=>{e.setTaskType(n.currentTarget.value)}),s.getElementById("task-only-actionable")?.addEventListener("change",n=>{e.setOnlyActionable(!!n.currentTarget.checked)}),s.getElementById("task-auto-refresh")?.addEventListener("change",n=>{e.setAutoRefresh(!!n.currentTarget.checked)}),s.getElementById("task-filters-reset")?.addEventListener("click",()=>{e.resetTaskFilters()}),s.getElementById("task-filters-reset-inline")?.addEventListener("click",()=>{e.resetTaskFilters()}),s.getElementById("task-load-retry")?.addEventListener("click",async()=>{await e.refreshTasksView()}),s.getElementById("task-refresh")?.addEventListener("click",async()=>{await e.refreshTasksView()}),s.querySelectorAll("[data-task-select]").forEach(n=>{let r=n.getAttribute("data-task-select");n.addEventListener("click",()=>{e.selectTask(r)}),n.addEventListener("keydown",l=>{l.key!=="Enter"&&l.key!==" "||(l.preventDefault(),e.selectTask(r))})}),s.querySelectorAll("[data-task-trigger]").forEach(n=>{n.addEventListener("click",async r=>{r.stopPropagation(),!(n.disabled||n.getAttribute("aria-busy")==="true")&&await e.triggerTaskAction(n.getAttribute("data-task-trigger"))})}),s.querySelectorAll("[data-task-init]").forEach(n=>{n.addEventListener("click",async r=>{r.stopPropagation(),!(n.disabled||n.getAttribute("aria-busy")==="true")&&await e.triggerTaskAction(n.getAttribute("data-task-init"))})}),s.querySelectorAll("[data-task-operation-toggle]").forEach(n=>{n.addEventListener("click",()=>{e.toggleOperationOutputExpanded()})})}var xo={failed:0,running:1,queued:2,new:3,partial:4,success:5},Od={access_mode:"\u63A5\u5165\u65B9\u5F0F",business_access_mode:"\u4E1A\u52A1\u94FE\u8DEF",entry_node_id:"\u5165\u53E3\u8282\u70B9",init_task_id:"\u521D\u59CB\u5316\u4EFB\u52A1",management_access_mode:"\u7BA1\u7406\u94FE\u8DEF",node_group_id:"\u8282\u70B9\u7EC4",profile_id:"\u534F\u8BAE\u6A21\u677F",probe_type:"\u63A2\u6D4B\u7C7B\u578B",reason:"\u89E6\u53D1\u539F\u56E0",relay_label:"\u4E2D\u8F6C\u6807\u7B7E",relay_node_id:"\u4E2D\u8F6C\u8282\u70B9",relay_strategy:"\u4E2D\u8F6C\u7B56\u7565",release_id:"\u53D1\u5E03\u8BB0\u5F55",requested_management_access_mode:"\u7533\u8BF7\u7684\u7BA1\u7406\u94FE\u8DEF",route_label:"\u94FE\u8DEF\u6807\u7B7E",ssh_user:"SSH \u7528\u6237",strategy_candidates:"\u5019\u9009\u7B56\u7565",system_template_id:"\u7CFB\u7EDF\u6A21\u677F",template:"\u521D\u59CB\u5316\u6A21\u677F",template_snapshot:"\u6A21\u677F\u5FEB\u7167",target_family:"\u76EE\u6807\u5730\u5740\u65CF",target_host:"\u76EE\u6807\u5730\u5740",target_port:"\u76EE\u6807\u7AEF\u53E3",timeout_ms:"\u8D85\u65F6",upstream_host:"\u4E0A\u6E38\u5730\u5740",upstream_port:"\u4E0A\u6E38\u7AEF\u53E3",user_ids:"\u7528\u6237\u5217\u8868"},Dd={direct:"\u76F4\u8FDE",relay:"\u4E2D\u8F6C",full_stack:"\u5168\u94FE\u8DEF",tcp:"TCP",ssh:"SSH",http:"HTTP",https:"HTTPS",ipv4:"IPv4",ipv6:"IPv6",manual_probe:"\u624B\u52A8\u590D\u63A2"},Hd=6,Ud=300;function wo(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,formatDateTime:r,formatDuration:l,formatRelativeTime:_,formatTaskRound:S,getCollectionHealth:N=()=>null,getNodeDisplayName:k,getTaskDisplayTitle:L,getTaskSummary:y,isUnauthorizedError:w=()=>!1,nodeDetailHref:E=M=>`/node.html?id=${encodeURIComponent(M)}`,page:A,probeReasonLabel:m,probeStageLabel:h,refreshRuntimeData:D,renderCurrentContent:z,resolveDurationMs:W,resolveTaskNode:J,statusClassName:Y,statusText:ee,taskStatusClassName:Q,taskStatusText:X,terminalOperationHref:se=M=>`/terminal.html?operation_id=${encodeURIComponent(M)}#terminal-output-panel`,windowRef:U=window}=t,$=$o({appState:e,documentRef:s,fetchImpl:n,getCollectionHealth:N,getNodeDisplayName:k,isUnauthorizedError:w,refreshRuntimeData:D,renderCurrentContent:z,windowRef:U});function B(M){return M?.type==="init_alpine"||M?.type==="probe_node"}function p(M){return M?.type==="init_alpine"?"\u521D\u59CB\u5316":M?.type==="probe_node"?"\u63A2\u6D4B":M?.type||"\u4EFB\u52A1"}function o(M){let b=String(e.taskCenter.query||"").trim().toLowerCase(),q=String(e.taskCenter.status||"all").toLowerCase(),Z=String(e.taskCenter.type||"all").toLowerCase(),ae=!!e.taskCenter.onlyActionable;return M.filter(ne=>{let G=J(ne,e.nodes),le=String(ne.status||"new").toLowerCase(),ue=String(ne.type||"").toLowerCase(),me=[ne.id,L(ne),y(ne),G?k(G):ne.node_id||"",ne.trigger||""].join(" ").toLowerCase();return!(b&&!me.includes(b)||q!=="all"&&le!==q||Z!=="all"&&ue!==Z||ae&&!B(ne))}).sort((ne,G)=>{let le=xo[String(ne.status||"new").toLowerCase()]??9,ue=xo[String(G.status||"new").toLowerCase()]??9;return le!==ue?le-ue:String(G.scheduled_at||G.created_at||"").localeCompare(String(ne.scheduled_at||ne.created_at||""))})}function c(M){if(M.length===0){e.taskCenter.selectedTaskId=null,e.taskCenter.operationOutputExpanded=!1;return}let b=e.taskCenter.selectedTaskId;b&&M.some(q=>q.id===b)||(e.taskCenter.selectedTaskId=null,e.taskCenter.operationOutputExpanded=!1)}function v(M){let b=e.taskCenter.pendingActionTaskIds;return b instanceof Set?b.has(M):Array.isArray(b)?b.includes(M):!1}function g(M,{fullLabel:b}){let q=v(M.id),Z=q?"\u590D\u63A2\u4E2D":b?"\u7ACB\u5373\u590D\u63A2":"\u590D\u63A2";return`<button class="button ghost task-action-button${q?" is-loading":""}" type="button" data-task-trigger="${a(M.id)}"${q?' disabled aria-busy="true"':""}>${Z}</button>`}function C(M){return M.type==="probe_node"?g(M,{fullLabel:!1}):M.type==="init_alpine"?'<span class="tiny muted">\u9009\u4E2D\u67E5\u770B\u5904\u7F6E</span>':'<span class="tiny muted">\u65E0\u76F4\u63A5\u52A8\u4F5C</span>'}function T(M){return String(M||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim()}function j(M){return M?.operation_id&&e.operations.find(b=>b.id===M.operation_id)||null}function R(M,b){return!M||!Array.isArray(M.targets)?null:M.targets.find(q=>q.node_id===b?.node_id)||M.targets[0]||null}function O(M){return!M?.id||!Array.isArray(e.probes)?null:e.probes.find(b=>b.task_id===M.id)||null}function i(M){let b=W(M);return b==null?null:l(b)}function d(M){let b=M.scheduled_at||M.created_at;if(!b)return"<span>-</span>";let q=new Date(b),Z=Number.isNaN(q.getTime())?"":q.toISOString();return`<time datetime="${a(Z)}" title="${a(r(b))}">${a(_(b))}</time>`}function f(M){let b=Number(M||0);return b>0?`\u6BCF\u8F6E ${b} \u53F0`:"\u6BCF\u8F6E\u8986\u76D6\u5168\u90E8\u7B26\u5408\u6761\u4EF6\u8282\u70B9"}function u(M,b){return b?.status==="error"?{tone:"badge badge-degraded",label:"\u5DE1\u68C0\u72B6\u6001\u672A\u77E5",detail:`\u5E73\u53F0\u4E0A\u4E0B\u6587\u8BFB\u53D6\u5931\u8D25\uFF08${b.error||"\u672A\u77E5\u539F\u56E0"}\uFF09\uFF0C\u6B64\u5904\u7684\u542F\u7528\u72B6\u6001\u4E0D\u53EF\u4FE1\u3002${b.ok_at?`\u6700\u8FD1\u6210\u529F\u8BFB\u53D6\uFF1A${_(b.ok_at)}\u3002`:"\u5C1A\u65E0\u6210\u529F\u8BFB\u53D6\u8BB0\u5F55\u3002"}`}:M?.enabled?M.running?{tone:"badge badge-running",label:"\u5DE1\u68C0\u8FDB\u884C\u4E2D",detail:P(M)}:M.last_error?{tone:"badge badge-degraded",label:"\u5DE1\u68C0\u6700\u8FD1\u5F02\u5E38",detail:`${M.last_error}\u3002${P(M)}`}:{tone:"badge badge-active",label:"\u5DE1\u68C0\u7A7A\u95F2",detail:P(M)}:{tone:"badge badge-new",label:"\u5468\u671F\u5DE1\u68C0\u672A\u542F\u7528",detail:`\u5173\u95ED\u72B6\u6001\u4E0B\u4EFB\u52A1\u53EA\u6765\u81EA\u8282\u70B9\u6CE8\u518C\u548C\u4F60\u624B\u52A8\u89E6\u53D1\u7684\u590D\u63A2\u3002${M?.interval_ms?`\uFF08\u8282\u594F ${l(M.interval_ms)}\uFF0C${f(M.batch_size)}\uFF09`:""}`}}function P(M){let b=[];return M?.last_run_summary&&b.push(V(M.last_run_summary)),M?.last_finished_at&&b.push(`\u5B8C\u6210\u4E8E ${_(M.last_finished_at)}`),M?.next_run_at&&b.push(`\u4E0B\u4E00\u8F6E ${_(M.next_run_at)}`),b.length===0?`\u8FD8\u6CA1\u6709\u5468\u671F\u5DE1\u68C0\u8BB0\u5F55\uFF0C${f(M?.batch_size)}\u3002`:`${b.join(" \xB7 ")}\u3002`}function V(M){if(!M||typeof M!="object")return"\u8FD8\u6CA1\u6709\u5468\u671F\u5DE1\u68C0\u8BB0\u5F55";let b=Number(M.total||0),q=Number(M.success||0),Z=Number(M.failed||0),ae=Number(M.skipped||0);if(b<=0&&Z<=0&&ae<=0)return"\u6700\u8FD1\u4E00\u8F6E\u6CA1\u6709\u53EF\u5DE1\u68C0\u8282\u70B9";let ne=[`\u5DE1\u68C0 ${b} \u53F0`,`\u6210\u529F ${q} \u53F0`];return Z>0&&ne.push(`\u5931\u8D25 ${Z} \u53F0`),ae>0&&ne.push(`\u8DF3\u8FC7 ${ae} \u53F0`),ne.join(" \xB7 ")}function K(M){let b=String(M||"").toLowerCase();return{bootstrap_register:"bootstrap \u6CE8\u518C",bootstrap_refresh:"bootstrap \u5237\u65B0",bootstrap_auto_probe:"\u6CE8\u518C\u540E\u81EA\u52A8\u9996\u63A2",scheduled_probe:"\u5468\u671F\u5DE1\u68C0\u8C03\u5EA6",manual_probe:"\u624B\u52A8\u590D\u63A2",manual:"\u624B\u52A8\u89E6\u53D1",init_alpine:"\u521D\u59CB\u5316\u4EFB\u52A1",publish_proxy_config:"\u4EE3\u7406\u914D\u7F6E\u53D1\u5E03",restart_service:"\u670D\u52A1\u91CD\u542F",system_user_apply:"\u7CFB\u7EDF\u7528\u6237\u4E0B\u53D1",system_template_apply:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1"}[b]||b||"-"}function F(M,b){let q=String(M||"").toLowerCase();if(typeof b=="boolean")return b?"\u662F":"\u5426";if(Array.isArray(b))return b.length>0?b.map(ae=>F(q,ae)).join(" / "):"\u7A7A";if(b!==null&&typeof b=="object")return JSON.stringify(b);let Z=String(b??"");return q==="timeout_ms"?l(Number(Z)||0):(q.endsWith("access_mode")||q==="probe_type"||q==="reason")&&Dd[Z.toLowerCase()]||Z}function x(M,{escapeHtmlFn:b}){let q=M.reason_code||M.error_message,Z=q?m(q):null;return`
      <div class="task-probe-evidence">
        ${[["\u539F\u56E0",Z],["\u5931\u8D25\u9636\u6BB5",M.error_stage?h(M.error_stage):null],["\u63A2\u6D4B\u76EE\u6807",M.target||null],["\u8017\u65F6",Number.isFinite(Number(M.latency_ms))?l(Number(M.latency_ms)):null],["\u5065\u5EB7\u5206",M.health_score==null?null:`${M.health_score} / 100`],["\u539F\u59CB\u9519\u8BEF",M.error_message&&m(M.error_message)!==Z?M.error_message:null]].filter(([,ne])=>ne!=null&&ne!=="").map(([ne,G])=>`
              <div class="kv-row">
                <span>${b(ne)}</span>
                <strong>${b(String(G))}</strong>
              </div>
            `).join("")}
      </div>
    `}function I(){let M=e.tasks,b=e.platform?.probe_scheduler||null,q=N("tasks"),Z=N("platform-context"),ae=u(b,Z),ne=ce=>String(ce.status||"new").toLowerCase(),G=M.filter(ce=>ne(ce)==="failed").length,le=M.filter(ce=>ne(ce)==="running").length,ue=M.filter(ce=>ne(ce)==="success").length,me=M.filter(ce=>ne(ce)==="new"||ne(ce)==="queued").length,be=o(M);c(be);let de=be.find(ce=>ce.id===e.taskCenter.selectedTaskId)||null,ye=be.length?be.map(ce=>{let Fe=J(ce,e.nodes),ut=de?.id===ce.id,pt=i(ce);return`
              <tr class="${ut?"task-row-selected":""}" data-task-select="${a(ce.id)}" tabindex="0" aria-label="${a(`${L(ce)}\uFF0C${Fe?k(Fe):"\u672A\u5173\u8054\u8282\u70B9"}\uFF0C${X(ce.status)}${ut?"\uFF0C\u5DF2\u9009\u4E2D":"\uFF0C\u56DE\u8F66\u67E5\u770B\u5904\u7F6E\u8BE6\u60C5"}`)}">
                <td><div class="node-meta"><span class="node-name">${a(L(ce))}</span><span class="node-id mono">${a(ce.id)}</span></div></td>
                <td class="task-node-cell">${a(Fe?k(Fe):ce.node_id||"-")}</td>
                <td><div class="task-status-cell"><span class="${Q(ce.status)}">${X(ce.status)}</span><span class="tiny muted">${a(S(ce))}${pt?` \xB7 ${a(pt)}`:""}</span></div></td>
                <td>${d(ce)}</td>
                <td class="task-summary-cell task-col-summary"><span class="task-summary-text">${a(y(ce))}</span></td>
                <td>${C(ce)}</td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">${M.length>0?'\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u4EFB\u52A1\u3002<button class="button ghost link-like" type="button" id="task-filters-reset-inline">\u6E05\u7A7A\u7B5B\u9009</button>':q?.status==="error"?`\u4EFB\u52A1\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${a(q.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684 0 \u6761\u4E0D\u4EE3\u8868\u6CA1\u6709\u4EFB\u52A1\u3002<button class="button ghost link-like" type="button" id="task-load-retry">\u91CD\u8BD5</button>`:"\u5F53\u524D\u8FD8\u6CA1\u6709\u771F\u5B9E\u4EFB\u52A1\u3002\u4E0B\u4E00\u53F0\u65B0\u8282\u70B9\u5B8C\u6210 bootstrap \u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u51FA\u73B0\u521D\u59CB\u5316\u548C\u9996\u63A2\u4EFB\u52A1\u3002"}</div>
          </td>
        </tr>
      `,qe=de?J(de,e.nodes):null,he=de?j(de):null,_e=de?O(de):null,fe=de&&he?R(he,de):null,He=T(fe?.output_text||fe?.output?.join(`
`)||""),Ue=He?He.split(`
`):[],Ae=!!e.taskCenter.operationOutputExpanded,Je=40,re=Ae||Ue.length<=Je?He:Ue.slice(-Je).join(`
`),we=String(de?.status||"new").toLowerCase(),Me=["success","failed","partial"].includes(we),je=de?i(de):null,dt=de?[["\u4EFB\u52A1\u7C7B\u578B",p(de)],["\u89E6\u53D1\u65B9\u5F0F",K(de.trigger)],["\u76EE\u6807\u8282\u70B9",qe?k(qe):de.node_id||"-"],["\u5F53\u524D\u72B6\u6001",X(de.status)],["\u6267\u884C\u8F6E\u6B21",S(de)],["\u8BA1\u5212\u65F6\u95F4",r(de.scheduled_at||de.created_at)],je?["\u672C\u6B21\u8017\u65F6",je]:null,["\u5173\u8054\u6267\u884C",de.operation_id||"\u65E0"]].filter(Boolean):[],ze=de?Object.entries(de.payload||{}).filter(([,ce])=>ce!==null&&ce!==""&&ce!==!1):[],Ve=ze.slice(0,Hd*2).map(([ce,Fe])=>[Od[String(ce).toLowerCase()]||ce,F(ce,Fe)]),$t=Array.isArray(de?.log_excerpt)?de.log_excerpt:[],ct=de?L(de):null,St=he?{title:"\u5173\u8054\u6267\u884C\u56DE\u663E",lead:"\u8FD9\u91CC\u5C55\u793A\u5F53\u524D\u4EFB\u52A1\u7ED1\u5B9A\u7684\u771F\u5B9E\u6267\u884C\u7ED3\u679C\uFF0C\u5B8C\u6574\u89C6\u56FE\u53EF\u8DF3\u5230\u8FD0\u7EF4\u7EC8\u7AEF\u3002"}:_e?{title:"\u63A2\u6D4B\u7ED3\u8BBA",lead:"\u8FD9\u6761\u4EFB\u52A1\u7531\u63A7\u5236\u9762\u76F4\u63A5\u63A2\u6D4B\u5B8C\u6210\uFF0C\u4E0B\u9762\u662F\u63A2\u6D4B\u8BB0\u5F55\u91CC\u7684\u7ED3\u8BBA\u3002"}:we==="running"?{title:"\u6267\u884C\u56DE\u663E",lead:"\u4EFB\u52A1\u6B63\u5728\u6267\u884C\uFF0C\u63A7\u5236\u9762\u4F1A\u5728\u62FF\u5230\u7ED3\u679C\u540E\u5237\u65B0\u8FD9\u4E00\u680F\u3002"}:Me?{title:"\u6267\u884C\u56DE\u663E",lead:"\u8FD9\u7C7B\u4EFB\u52A1\u7531\u63A7\u5236\u9762\u76F4\u63A5\u6267\u884C\uFF0C\u6CA1\u6709\u751F\u6210\u6267\u884C\u6216\u63A2\u6D4B\u8BB0\u5F55\uFF1B\u5931\u8D25\u539F\u56E0\u770B\u4E0B\u65B9\u4EFB\u52A1\u6458\u8981\u65E5\u5FD7\u3002"}:{title:"\u6267\u884C\u56DE\u663E",lead:"\u4EFB\u52A1\u8FD8\u6CA1\u5F00\u59CB\u6267\u884C\uFF0C\u6682\u65F6\u6CA1\u6709\u53EF\u770B\u7684\u56DE\u663E\u3002"},Dt=de?`
        <aside class="aside-stack tasks-detail-rail">
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u4EFB\u52A1\u6458\u8981</h3><p>\u628A\u5F53\u524D\u4EFB\u52A1\u7684\u4E0A\u4E0B\u6587\u548C\u5904\u7F6E\u5165\u53E3\u6536\u5728\u4E00\u4FA7\u3002</p></div></div>
              <div class="detail-kv task-detail-kv">
                ${dt.map(([ce,Fe])=>`
                      <div class="kv-row">
                        <span>${a(ce)}</span>
                        <strong>${a(String(Fe))}</strong>
                      </div>
                    `).join("")}
              </div>
              <div class="task-detail-actions">
                ${qe?`<a class="button ghost" href="${E(qe.id)}">\u524D\u5F80\u8282\u70B9</a>`:""}
                ${he?`<a class="button ghost" href="${se(he.id)}">\u67E5\u770B\u5B8C\u6574\u6267\u884C</a>`:""}
                ${de.type==="probe_node"?g(de,{fullLabel:!0}):""}
                ${de.type==="init_alpine"?`<button class="button ghost task-action-button${v(de.id)?" is-loading":""}" type="button" data-task-init="${a(de.id)}"${v(de.id)?' disabled aria-busy="true"':""}>${v(de.id)?"\u521D\u59CB\u5316\u4E2D...":"\u91CD\u65B0\u521D\u59CB\u5316"}</button>`:""}
              </div>
            </div>
          </section>
          <section class="panel task-operation-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${a(St.title)}</h3>
                  <p>${a(St.lead)}</p>
                </div>
                ${he?`<span class="${Y(fe?.status||he.status)}">${ee(fe?.status||he.status)}</span>`:_e?`<span class="${_e.success?"badge badge-active":"badge badge-degraded"}">${_e.success?"\u63A2\u6D4B\u901A\u8FC7":"\u63A2\u6D4B\u5931\u8D25"}</span>`:""}
              </div>
              ${he?`
                    <div class="task-operation-meta">
                      <div class="task-operation-kv"><span>\u6267\u884C\u65B9\u5F0F</span><strong>${a(he.mode==="script"?"\u811A\u672C":"\u547D\u4EE4")}</strong></div>
                      <div class="task-operation-kv"><span>\u6267\u884C\u8BB0\u5F55</span><strong class="mono">${a(he.id)}</strong></div>
                      <div class="task-operation-kv"><span>\u76EE\u6807\u56DE\u663E</span><strong>${a(fe?.hostname||de?.node_id||"-")}</strong></div>
                      <div class="task-operation-kv"><span>\u5B8C\u6210\u65F6\u95F4</span><strong>${a(fe?.finished_at?_(fe.finished_at):he.finished_at?_(he.finished_at):"\u672A\u5B8C\u6210")}</strong></div>
                    </div>
                    ${Ue.length>Je?`
                          <div class="task-operation-toggle-row">
                            <span class="tiny">\u5F53\u524D\u5171\u6709 ${Ue.length} \u884C\u56DE\u663E</span>
                            <button class="button ghost" type="button" data-task-operation-toggle="true">
                              ${Ae?"\u6536\u8D77\u56DE\u663E":`\u5C55\u5F00\u5168\u90E8\uFF08\u663E\u793A ${Ue.length} \u884C\uFF09`}
                            </button>
                          </div>
                        `:""}
                    <div class="task-operation-window">
                      <div class="task-operation-window-head">
                        <span>${a(fe?.summary||he.title||"\u6267\u884C\u56DE\u663E")}</span>
                        <span>${a(fe?.transport_label||"-")}</span>
                      </div>
                      <pre class="task-linked-output">${a(re||"[\u65E0\u5B8C\u6574\u8F93\u51FA] \u5F53\u524D\u6267\u884C\u8BB0\u5F55\u672A\u8FD4\u56DE\u6807\u51C6\u8F93\u51FA\u6216\u9519\u8BEF\u8F93\u51FA\u3002")}</pre>
                    </div>
                  `:_e?x(_e,{escapeHtmlFn:a}):'<div class="empty">\u5F53\u524D\u4EFB\u52A1\u6CA1\u6709\u53EF\u5C55\u793A\u7684\u6267\u884C\u6216\u63A2\u6D4B\u8BB0\u5F55\u3002</div>'}
            </div>
          </section>
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u4EFB\u52A1\u6458\u8981\u65E5\u5FD7</h3><p>\u4EFB\u52A1\u4FA7\u7559\u4E0B\u7684\u6458\u5F55\uFF0C\u901A\u5E38\u662F\u5224\u65AD\u5931\u8D25\u539F\u56E0\u6700\u76F4\u63A5\u7684\u4E00\u624B\u4FE1\u606F\u3002</p></div></div>
              <div class="event-list task-log-list">
                ${$t.length>0?$t.map(ce=>`
                            <div class="event">
                              <p>${a(ce)}</p>
                            </div>
                          `).join(""):'<div class="event"><strong>\u6682\u65E0\u4EFB\u52A1\u65E5\u5FD7</strong><p>\u4EFB\u52A1\u5F00\u59CB\u6267\u884C\u540E\uFF0C\u8FD9\u91CC\u4F1A\u7EE7\u7EED\u663E\u793A\u6458\u5F55\u5185\u5BB9\u3002</p></div>'}
              </div>
            </div>
          </section>
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u89E6\u53D1\u53C2\u6570</h3><p>\u786E\u8BA4\u8FD9\u6761\u4EFB\u52A1\u5728\u63A2\u4EC0\u4E48\u3001\u8DD1\u4EC0\u4E48\u3001\u4F1A\u843D\u5230\u54EA\u53F0\u673A\u5668\u4E0A\u3002</p></div></div>
              ${Ve.length>0?`
                    <div class="detail-kv task-detail-kv">
                      ${Ve.map(([ce,Fe])=>`
                            <div class="kv-row">
                              <span>${a(ce)}</span>
                              <strong>${a(String(Fe))}</strong>
                            </div>
                          `).join("")}
                    </div>
                    ${ze.length>Ve.length?`<p class="tiny muted">\u53E6\u6709 ${ze.length-Ve.length} \u9879\u7A7A\u503C\u6216\u91CD\u590D\u53C2\u6570\u672A\u5C55\u793A\u3002</p>`:""}
                  `:'<div class="empty">\u5F53\u524D\u4EFB\u52A1\u6CA1\u6709\u989D\u5916\u53C2\u6570\u3002</div>'}
            </div>
          </section>
        </aside>
      `:"";e.taskCenter.lastRefreshedAt||(e.taskCenter.lastRefreshedAt=new Date().toISOString());let Ht=r(e.taskCenter.lastRefreshedAt),Ke=e.taskCenter.lastRefreshedAt?Math.max(0,Math.round((Date.now()-new Date(e.taskCenter.lastRefreshedAt).getTime())/1e3)):null,xt=Ke!=null&&Ke>Ud;return`
      <section class="panel fade-up tasks-list-panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u4EFB\u52A1\u6C60</h3>
              <p>\u6309\u5904\u7F6E\u4F18\u5148\u7EA7\u6392\u5E8F\uFF1A\u5931\u8D25\u548C\u5728\u6267\u884C\u7684\u4EFB\u52A1\u6392\u5728\u6700\u524D\u3002</p>
            </div>
            <div class="provider-pill">${ct?`\u5DF2\u9009\uFF1A${a(ct)}`:`\u5171 ${be.length} \u6761${q?.status==="error"?" \xB7 \u672A\u786E\u8BA4":""}`}</div>
          </div>
          <div class="tasks-status-bar">
            <div class="tasks-counts">
              <span class="tasks-count${G>0?" danger":""}"><span>\u5931\u8D25</span><strong>${G}</strong></span>
              <span class="tasks-count"><span>\u5F85\u5904\u7406</span><strong>${me}</strong></span>
              <span class="tasks-count${le>0?" running":""}"><span>\u6267\u884C\u4E2D</span><strong>${le}</strong></span>
              <span class="tasks-count${ue>0?" success":""}"><span>\u5DF2\u6210\u529F</span><strong>${ue}</strong></span>
              <span class="tasks-count muted"><span>\u7B5B\u9009\u540E</span><strong>${be.length} / ${M.length}</strong></span>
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
                <option value="probe_node"${e.taskCenter.type==="probe_node"?" selected":""}>\u63A2\u6D4B</option>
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
            <span class="tiny muted${xt?" is-stale":""}" id="task-data-time">\u6570\u636E\u65F6\u95F4 ${a(Ht)}${xt?` \xB7 \u5DF2 ${Math.floor(Ke/60)} \u5206\u949F\u672A\u5237\u65B0\uFF0C\u53EF\u80FD\u5DF2\u8FC7\u671F`:""}</span>
          </div>
          ${e.taskCenter.message?`<div class="message ${e.taskCenter.message.type}" role="status" aria-live="polite">${a(e.taskCenter.message.text)}</div>`:""}
          <div class="tasks-workspace${de?" has-selection":""}">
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
                <tbody>${ye}</tbody>
              </table>
            </div>
            ${Dt}
          </div>
        </div>
      </section>
    `}function H(){A==="tasks"&&(So({actions:$,documentRef:s}),$.syncAutoRefreshPoll())}return{renderTasksPage:I,setupTasksPage:H}}function ko(t){let{appState:e,daysUntil:s,documentRef:a,escapeHtml:n,fetchImpl:r=fetch,formatDate:l,formatRelativeTime:_,formatTokenUsage:S,getBootstrapCommand:N,getEffectiveTokenStatus:k,getPrimaryBootstrapToken:L,maskTokenValue:y,navigatorRef:w,page:E,renderCurrentContent:A,renderPlatformSshPanel:m,renderPlatformSshSummaryPanel:h,statusClassName:D,statusText:z,upsertBootstrapToken:W,windowRef:J}=t;function Y(){let Q=e.tokens,X=Q.filter(o=>k(o)==="active"),se=Q.filter(o=>k(o)==="disabled"),U=Q.filter(o=>{let c=k(o);if(c==="expired"||c==="exhausted")return!0;let v=s(o.expires_at);return v!==null&&v<=7}),$=L(),B=e.tokenConsole.lastCreatedToken,p=Q.length?Q.map(o=>{let c=k(o),v=c==="disabled"?"\u91CD\u65B0\u542F\u7528":"\u505C\u7528",g=["active","disabled"].includes(c);return`
          <tr>
            <td>
              <div class="node-meta">
                <span class="node-name">${n(o.label||o.id)}</span>
                <span class="node-id mono">${n(o.id)}</span>
              </div>
            </td>
            <td><span class="${D(c)}">${z(c)}</span></td>
            <td>${S(o)}</td>
            <td>${l(o.expires_at)}</td>
            <td>
              <div class="ops-inline-meta">
                <strong>${o.last_used_at?_(o.last_used_at):"\u672A\u4F7F\u7528"}</strong>
                ${o.last_used_node_id?`<span class="tiny mono">${n(o.last_used_node_id)}</span>`:""}
              </div>
            </td>
            <td>${o.created_at?_(o.created_at):"-"}</td>
            <td>${n(o.note||"-")}</td>
            <td>
              <div class="token-actions">
                <button class="button ghost token-table-button" type="button" data-token-copy="${n(o.id)}">\u590D\u5236\u63A5\u7BA1\u547D\u4EE4</button>
                ${g?`<button class="button quiet token-inline-action" type="button" data-token-toggle="${n(o.id)}" data-next-status="${c==="disabled"?"active":"disabled"}">${v}</button>`:`<button class="button quiet token-inline-action" type="button" data-token-edit-limit="${n(o.id)}">\u8C03\u6574\u4E0A\u9650</button>`}
              </div>
              <div class="tiny token-inline-note">${n(y(o.token))}</div>
            </td>
          </tr>
        `}).join(""):`
      <tr>
        <td colspan="8">
          <div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u6CE8\u518C\u4EE4\u724C\u3002\u5148\u521B\u5EFA\u4E00\u6761\uFF0C\u518D\u628A\u7EB3\u7BA1\u547D\u4EE4\u53D1\u5230\u65B0\u673A\u5668\u3002</div>
        </td>
      </tr>
    `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u53EF\u7528\u4EE4\u724C</div><div class="stat-value">${X.length}</div><div class="stat-foot">\u5F53\u524D\u8FD8\u80FD\u76F4\u63A5\u7528\u4E8E\u8282\u70B9\u7EB3\u7BA1\u7684\u5165\u53E3\u4EE4\u724C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u505C\u7528</div><div class="stat-value">${se.length}</div><div class="stat-foot">\u4EBA\u4E3A\u6536\u56DE\u6216\u6682\u65F6\u51BB\u7ED3\u7684\u4EE4\u724C\uFF0C\u4E0D\u4F1A\u518D\u5141\u8BB8\u65B0\u8282\u70B9\u6CE8\u518C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9700\u5173\u6CE8</div><div class="stat-value">${U.length}</div><div class="stat-foot">\u5DF2\u8FC7\u671F\u3001\u5DF2\u7528\u5C3D\uFF0C\u6216 7 \u5929\u5185\u5230\u671F\u7684\u4EE4\u724C\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7D2F\u8BA1\u6CE8\u518C</div><div class="stat-value">${Q.reduce((o,c)=>o+Number(c.uses||0),0)}</div><div class="stat-foot">\u6240\u6709\u4EE4\u724C\u5386\u53F2\u89E6\u53D1\u8FC7\u7684\u7EB3\u7BA1\u6B21\u6570\u3002</div></div></article>
      </section>
      <section class="workspace fade-up tokens-workspace">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u4EE4\u724C\u5217\u8868</h3><p>\u628A\u5165\u53E3\u51ED\u8BC1\u7684\u7528\u9014\u3001\u72B6\u6001\u548C\u4F7F\u7528\u8F68\u8FF9\u6536\u5728\u4E00\u8D77\uFF0C\u907F\u514D\u201C\u8C01\u5728\u968F\u4FBF\u6CE8\u518C\u8282\u70B9\u201D\u8FD9\u4EF6\u4E8B\u5931\u63A7\u3002</p></div></div>
            <div class="table-shell tokens-table-shell">
              <table>
                <colgroup>
                  <col style="width:17%">
                  <col style="width:10%">
                  <col style="width:9%">
                  <col style="width:11%">
                  <col style="width:13%">
                  <col style="width:10%">
                  <col style="width:13%">
                  <col style="width:17%">
                </colgroup>
                <thead>
                  <tr><th>\u7528\u9014 / \u8303\u56F4</th><th>\u72B6\u6001</th><th>\u5DF2\u4F7F\u7528</th><th>\u5230\u671F\u65F6\u95F4</th><th>\u6700\u8FD1\u4F7F\u7528</th><th>\u521B\u5EFA\u65F6\u95F4</th><th>\u5907\u6CE8</th><th>\u64CD\u4F5C</th></tr>
                </thead>
                <tbody>${p}</tbody>
              </table>
            </div>
          </div>
        </article>
        <aside class="aside-stack">
          ${h?h():m()}
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u9ED8\u8BA4\u5165\u53E3\u4EE4\u724C</h3><p>${$?"\u8FD9\u91CC\u4EC5\u4FDD\u7559\u5F53\u524D\u4F18\u5148\u4EE4\u724C\u7684\u72B6\u6001\u6458\u8981\uFF0C\u4E0D\u518D\u628A\u7EB3\u7BA1\u6B65\u9AA4\u94FA\u5728\u4EE4\u724C\u9875\u3002":"\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u4EE4\u724C\uFF0C\u8BF7\u5148\u521B\u5EFA\u4E00\u6761\u53EF\u7528\u5165\u53E3\u3002"} </p></div></div>
              <div class="detail-kv">
                <div class="kv-row"><span>\u4E3B\u4EE4\u724C</span><strong>${$?n($.label||$.id):"\u672A\u914D\u7F6E"}</strong></div>
                <div class="kv-row"><span>\u4EE4\u724C\u503C</span><strong class="mono">${$?n(y($.token)):"-"}</strong></div>
                <div class="kv-row"><span>\u6709\u6548\u671F</span><strong>${$?l($.expires_at):"-"}</strong></div>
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
              <div class="panel-title"><div><h3>${B?"\u6700\u8FD1\u521B\u5EFA":"\u8BBE\u8BA1\u91CD\u70B9"}</h3><p>${B?"\u65B9\u4FBF\u4F60\u9A6C\u4E0A\u628A\u4E09\u6B65\u53D1\u7ED9\u65B0\u673A\u5668\u3002":"\u5148\u628A\u5165\u53E3\u7BA1\u7406\u505A\u597D\uFF0C\u540E\u9762\u7EB3\u7BA1\u624D\u4E0D\u4F1A\u4E71\u3002"} </p></div></div>
              ${B?`
                    <div class="event-list">
                      <div class="event"><strong>${n(B.label||B.id)}</strong><p>\u4EE4\u724C\u503C\uFF1A<span class="mono">${n(B.token)}</span></p></div>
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
    `}function ee(){E==="tokens"&&(a.getElementById("copy-primary-token")?.addEventListener("click",async Q=>{let X=L(),se=Q.currentTarget.textContent,U=await w.clipboard.writeText(X?.token||"").then(()=>!0,()=>!1);Q.currentTarget.textContent=U?"\u5DF2\u590D\u5236\u4EE4\u724C":"\u590D\u5236\u5931\u8D25",J.setTimeout(()=>{Q.currentTarget.textContent=se},1600)}),a.querySelectorAll("[data-token-copy]").forEach(Q=>{Q.addEventListener("click",async X=>{let se=X.currentTarget.dataset.tokenCopy,U=e.tokens.find(p=>p.id===se),$=X.currentTarget.textContent,B=await w.clipboard.writeText(N(U?.token||"")).then(()=>!0,()=>!1);X.currentTarget.textContent=B?"\u5DF2\u590D\u5236\u4E09\u6B65":"\u590D\u5236\u5931\u8D25",J.setTimeout(()=>{X.currentTarget.textContent=$},1600)})}),a.querySelectorAll("[data-token-toggle]").forEach(Q=>{Q.addEventListener("click",async X=>{let se=X.currentTarget.dataset.tokenToggle,U=X.currentTarget.dataset.nextStatus||"disabled",$=e.tokens.find(B=>B.id===se);if($&&!(U==="disabled"&&!await xe({title:"\u505C\u7528\u6CE8\u518C\u4EE4\u724C",message:`\u786E\u8BA4\u505C\u7528\u4EE4\u724C\u201C${$.label||$.id}\u201D\u5417\uFF1F\u505C\u7528\u540E\u8BE5\u4EE4\u724C\u65E0\u6CD5\u518D\u6CE8\u518C\u65B0\u8282\u70B9\uFF0C\u5DF2\u6CE8\u518C\u8282\u70B9\u4E0D\u53D7\u5F71\u54CD\u3002`,confirmLabel:"\u505C\u7528",danger:!0}))){X.currentTarget.disabled=!0;try{let B=await r(`/api/v1/bootstrap-tokens/${encodeURIComponent($.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:U})}),p=await B.json();if(!B.ok)throw new Error(p.details?.join("\uFF0C")||p.message||"\u66F4\u65B0\u5931\u8D25");W(p.token),oe(U==="disabled"?`\u5DF2\u505C\u7528\u4EE4\u724C\u201C${$.label||$.id}\u201D`:`\u5DF2\u542F\u7528\u4EE4\u724C\u201C${$.label||$.id}\u201D`,{tone:"ok"}),A()}catch(B){X.currentTarget.disabled=!1,oe(B instanceof Error?B.message:"\u66F4\u65B0\u5931\u8D25",{tone:"danger"})}}})}),a.querySelectorAll("[data-token-edit-limit]").forEach(Q=>{Q.addEventListener("click",async X=>{let se=X.currentTarget.dataset.tokenEditLimit,U=e.tokens.find(o=>o.id===se);if(!U)return;let $=U.max_uses??"",B=await Ca({title:"\u8C03\u6574\u4EE4\u724C\u4F7F\u7528\u4E0A\u9650",message:`\u4EE4\u724C\u201C${U.label||U.id}\u201D\u5F53\u524D\u5DF2\u7528 ${U.uses??0} \u6B21\u3002\u8F93\u5165\u65B0\u7684\u6700\u5927\u4F7F\u7528\u6B21\u6570\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u3002`,inputType:"number",placeholder:"\u7559\u7A7A\u8868\u793A\u4E0D\u9650",defaultValue:String($),confirmLabel:"\u4FDD\u5B58"});if(B===null)return;let p=B.trim()===""?null:Number(B.trim());if(p!==null&&(!Number.isFinite(p)||p<0)){oe("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u975E\u8D1F\u6574\u6570\uFF0C\u6216\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u3002",{tone:"warn"});return}X.currentTarget.disabled=!0;try{let o=await r(`/api/v1/bootstrap-tokens/${encodeURIComponent(U.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({max_uses:p})}),c=await o.json();if(!o.ok)throw new Error(c.details?.join("\uFF0C")||c.message||"\u66F4\u65B0\u5931\u8D25");W(c.token),oe("\u4EE4\u724C\u6700\u5927\u4F7F\u7528\u6B21\u6570\u5DF2\u66F4\u65B0",{tone:"ok"}),A()}catch(o){X.currentTarget.disabled=!1,oe(o instanceof Error?o.message:"\u66F4\u65B0\u5931\u8D25",{tone:"danger"})}})}))}return{renderTokensPage:Y,setupTokensPage:ee}}var jd=Object.freeze({enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]});function Fd(){return{...jd,supported_platforms:[]}}function qd(t={}){let e={...Fd(),...t&&typeof t=="object"?t:{}};return e.enabled=!!e.enabled,e.auto_sync=!!e.auto_sync,e.default_version=String(e.default_version||"").trim(),e.mirror_base_url=String(e.mirror_base_url||"").trim(),e.sync_status=String(e.sync_status||"idle").trim().toLowerCase()||"idle",e.last_sync_message=String(e.last_sync_message||"").trim(),e.artifact_count=Number.isFinite(Number(e.artifact_count))?Number(e.artifact_count):0,e.supported_platforms=Array.isArray(e.supported_platforms)?e.supported_platforms.map(s=>String(s||"").trim()).filter(s=>s):[],e}function zd(){let t=te.platform||{},e=t.sing_box_distribution||t.singbox_distribution||t.distribution?.sing_box||t.distribution||{};return qd(e)}function Gd(t){return t.sync_status==="success"&&t.enabled?"active":t.sync_status==="failed"?"failed":t.enabled&&!t.default_version||t.enabled&&!t.mirror_base_url||t.enabled?"degraded":"new"}function Vd(t){return t.sync_status==="success"&&t.enabled?"\u5DF2\u5C31\u7EEA":t.sync_status==="failed"?"\u540C\u6B65\u5931\u8D25":t.enabled?!t.default_version||!t.mirror_base_url?"\u5F85\u5B8C\u5584":"\u5F85\u540C\u6B65":"\u672A\u542F\u7528"}function Kd(t){return t.enabled?t.auto_sync?"\u81EA\u52A8 + \u624B\u52A8":"\u624B\u52A8":"\u5173\u95ED"}function Wd(t){return t.sync_status==="success"?"\u6700\u8FD1\u540C\u6B65\u6210\u529F":t.sync_status==="running"?"\u540C\u6B65\u4E2D":t.sync_status==="failed"?"\u6700\u8FD1\u540C\u6B65\u5931\u8D25":t.sync_status==="never"?"\u672A\u540C\u6B65":"\u7B49\u5F85\u9996\u6B21\u540C\u6B65"}function Jd(t){let e=new Date(t);return!t||Number.isNaN(e.getTime())?"\u672A\u540C\u6B65":e.toLocaleString("zh-CN",{hour12:!1})}function Yd(t){return t.supported_platforms.length?t.supported_platforms.join(" / "):"\u5F85\u914D\u7F6E"}function To(t={}){let{documentRef:e=document,escapeHtml:s,fetchImpl:a=fetch,formatPlatformPublicKeyPreview:n,formatPlatformSshBootstrapState:r,formatPlatformSshSource:l,getPlatformSshKeyState:_,navigatorRef:S=navigator,platformSshStatusClass:N,platformSshStatusLabel:k,renderCurrentContent:L,setPlatformContext:y,windowRef:w=window}=t;function E(){let D=zd();return`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>sing-box \u5206\u53D1</h3>
              <p>\u914D\u7F6E\u5E73\u53F0\u9ED8\u8BA4\u4E8C\u8FDB\u5236\u5206\u53D1\u53C2\u6570\uFF0C\u4FDD\u5B58\u540E\u53EF\u624B\u52A8\u89E6\u53D1\u4E00\u6B21\u955C\u50CF\u540C\u6B65\u3002</p>
            </div>
            <span class="${Gd(D)}">${Vd(D)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u5206\u53D1\u6A21\u5F0F</span><strong>${Kd(D)}</strong></div>
            <div class="kv-row"><span>\u9ED8\u8BA4\u7248\u672C</span><strong class="mono">${s(D.default_version||"-")}</strong></div>
            <div class="kv-row"><span>\u955C\u50CF\u57FA\u5740</span><strong class="mono">${s(D.mirror_base_url||"-")}</strong></div>
            <div class="kv-row"><span>\u652F\u6301\u5E73\u53F0</span><strong class="mono">${s(Yd(D))}</strong></div>
            <div class="kv-row"><span>\u4EA7\u7269\u6570\u91CF</span><strong>${D.artifact_count}</strong></div>
            <div class="kv-row"><span>\u540C\u6B65\u72B6\u6001</span><strong>${Wd(D)}</strong></div>
            <div class="kv-row"><span>\u4E0A\u6B21\u540C\u6B65</span><strong>${Jd(D.last_sync_at)}</strong></div>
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
    `}function A(){let D=_(),z=D.can_generate&&D.status!=="ready",W=!!D.public_key;return`${`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5E73\u53F0 SSH \u5BC6\u94A5</h3>
              <p>bootstrap \u6CE8\u5165\u548C\u63A7\u5236\u9762 SSH \u63A5\u7BA1\u5171\u7528\u8FD9\u4E00\u5957\u5BC6\u94A5\uFF0C\u5148\u628A\u5B83\u51C6\u5907\u597D\uFF0C\u8282\u70B9\u624D\u80FD\u771F\u6B63\u8FDB\u5165\u521D\u59CB\u5316\u3002</p>
            </div>
            <span class="${N(D)}">${k(D)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u6765\u6E90</span><strong>${l(D)}</strong></div>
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
            ${z?'<button class="button primary" type="button" data-platform-generate-key>\u4E00\u952E\u751F\u6210\u5E73\u53F0\u5BC6\u94A5</button>':""}
            ${W?'<button class="button ghost" type="button" data-platform-copy-public-key>\u590D\u5236\u5E73\u53F0\u516C\u94A5</button>':""}
          </div>
        </div>
      </article>
    `}${E()}`}function m(){let D=_(),z=D.can_generate&&D.status!=="ready";return`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5E73\u53F0\u63A5\u7BA1</h3>
              <p>\u9996\u9875\u5148\u770B\u662F\u5426\u5177\u5907\u63A5\u7BA1\u80FD\u529B\uFF0C\u5B8C\u6574\u5BC6\u94A5\u4FE1\u606F\u653E\u5230\u4EE4\u724C\u9875\u96C6\u4E2D\u7EF4\u62A4\u3002</p>
            </div>
            <span class="${N(D)}">${k(D)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u6765\u6E90</span><strong>${l(D)}</strong></div>
            <div class="kv-row"><span>\u81EA\u52A8\u6CE8\u5165</span><strong>${r(D)}</strong></div>
            <div class="kv-row"><span>\u5F53\u524D\u516C\u94A5</span><strong class="mono">${s(n(D))}</strong></div>
          </div>
          <div class="modal-actions overview-summary-actions">
            ${z?'<button class="button primary" type="button" data-platform-generate-key>\u751F\u6210\u5E73\u53F0\u5BC6\u94A5</button>':""}
            <a class="button ghost" href="/tokens.html">\u53BB\u4EE4\u724C\u9875\u67E5\u770B</a>
          </div>
        </div>
      </article>
    `}function h(){e.querySelectorAll("[data-platform-generate-key]").forEach(D=>{D.addEventListener("click",async z=>{let W=z.currentTarget,J=W.textContent;W.disabled=!0,W.textContent="\u751F\u6210\u4E2D...";try{let Y=await a("/api/v1/platform/ssh-key/generate",{method:"POST"}),ee=await Y.json();if(!Y.ok)throw new Error(ee.message||"\u751F\u6210\u5E73\u53F0 SSH \u5BC6\u94A5\u5931\u8D25");ee.platform_context&&y(ee.platform_context),L(),oe(ee.message||"\u5E73\u53F0 SSH \u5BC6\u94A5\u5DF2\u751F\u6210\uFF0C\u73B0\u5728\u65B0\u7684 bootstrap \u4F1A\u81EA\u52A8\u628A\u516C\u94A5\u5199\u5165\u8282\u70B9\u3002",{tone:"ok"})}catch(Y){W.disabled=!1,W.textContent=J,oe(Y instanceof Error?Y.message:"\u751F\u6210\u5E73\u53F0 SSH \u5BC6\u94A5\u5931\u8D25",{tone:"danger"})}})}),e.querySelectorAll("[data-platform-copy-public-key]").forEach(D=>{D.addEventListener("click",async z=>{let W=_(),J=await S.clipboard.writeText(W.public_key||"").then(()=>!0,()=>!1);z.currentTarget.textContent=J?"\u5DF2\u590D\u5236\u516C\u94A5":"\u590D\u5236\u5931\u8D25"})}),e.querySelectorAll("[data-singbox-distribution-save]").forEach(D=>{D.addEventListener("click",async z=>{let W=z.currentTarget,J=e.getElementById("platform-singbox-distribution-form");if(!J)return;let Y=W.textContent;W.disabled=!0,W.textContent="\u4FDD\u5B58\u4E2D...";try{let ee=new FormData(J),Q={enabled:ee.get("enabled")==="on",auto_sync:ee.get("auto_sync")==="on",default_version:String(ee.get("default_version")||"").trim()||null,mirror_base_url:String(ee.get("mirror_base_url")||"").trim()||null},X=await a("/api/v1/platform/sing-box-distribution",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(Q)}),se=await X.json().catch(()=>({}));if(!X.ok)throw new Error(se.details?.join("\uFF0C")||se.message||"\u4FDD\u5B58\u5206\u53D1\u914D\u7F6E\u5931\u8D25");se.platform_context?y(se.platform_context):(se.sing_box_distribution||se.singbox_distribution)&&y({sing_box_distribution:se.sing_box_distribution||se.singbox_distribution}),L(),oe(se.message||"sing-box \u5206\u53D1\u914D\u7F6E\u5DF2\u4FDD\u5B58\u3002",{tone:"ok"})}catch(ee){W.disabled=!1,W.textContent=Y,oe(ee instanceof Error?ee.message:"\u4FDD\u5B58\u5206\u53D1\u914D\u7F6E\u5931\u8D25",{tone:"danger"})}})}),e.querySelectorAll("[data-singbox-distribution-sync]").forEach(D=>{D.addEventListener("click",async z=>{let W=z.currentTarget,J=W.textContent;W.disabled=!0,W.textContent="\u540C\u6B65\u4E2D...";try{let Y=await a("/api/v1/platform/sing-box-distribution/sync",{method:"POST"}),ee=await Y.json().catch(()=>({}));if(!Y.ok)throw new Error(ee.details?.join("\uFF0C")||ee.message||"\u89E6\u53D1\u955C\u50CF\u540C\u6B65\u5931\u8D25");ee.platform_context?y(ee.platform_context):(ee.sing_box_distribution||ee.singbox_distribution)&&y({sing_box_distribution:ee.sing_box_distribution||ee.singbox_distribution}),L(),oe(ee.message||"\u5DF2\u89E6\u53D1 sing-box \u955C\u50CF\u540C\u6B65\u3002",{tone:"ok"})}catch(Y){W.disabled=!1,W.textContent=J,oe(Y instanceof Error?Y.message:"\u89E6\u53D1\u955C\u50CF\u540C\u6B65\u5931\u8D25",{tone:"danger"})}})})}return{renderPlatformSshPanel:A,renderPlatformSshSummaryPanel:m,setupPlatformKeyActions:h}}function Co(t={}){let{windowRef:e=window}=t;function s(r){let l=new URLSearchParams(e.location.search),_=l.get("id")||l.get("node_id");return _&&r.find(S=>S.id===_)||null}function a(r){return`/node.html?id=${encodeURIComponent(r)}`}function n(r,l={}){let _=new URL("/shell.html",e.location.origin);return _.searchParams.set("node_id",r),l.autoOpen!==!1&&_.searchParams.set("auto_open_shell","1"),`${_.pathname}${_.search}`}return{getCurrentNode:s,nodeDetailHref:a,nodeShellHref:n}}function Eo(t){let{appState:e,documentRef:s=document,getNodeDisplayName:a,getNodeShellAutoLaunchHandled:n=()=>!1,getNodeTerminalPresetCommand:r,navigatorRef:l=navigator,page:_,renderCurrentContent:S,setNodeShellAutoLaunchHandled:N=()=>{},windowRef:k=window}=t;function L(E){let{clearNodeShellInputState:A,clearNodeShellPolling:m,closeNodeShellSession:h,createNodeShellSession:D,focusNodeShellTerminal:z,loadNodeShellSession:W,node:J,nodeShellScreenContent:Y,nodeShellView:ee,nodeShellWritable:Q,patchNodeShellDom:X,queuePresetCommand:se,resetNodeShellState:U,scheduleNodeShellPolling:$}=E;s.querySelectorAll("[data-node-terminal-preset]").forEach(B=>{B.addEventListener("click",async()=>{let p=r(B.dataset.nodeTerminalPreset);if(p){if(!Q()){oe("\u5F53\u524D\u4F1A\u8BDD\u8FD8\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5148\u6253\u5F00\u6216\u5237\u65B0 Web Shell\u3002",{tone:"warn"}),X();return}try{await se(p),e.nodeTerminal.history=[p,...e.nodeTerminal.history.filter(o=>o!==p)].slice(0,20),e.nodeTerminal.historyIndex=-1,oe(`\u5DF2\u5C06\u201C${B.textContent.trim()}\u201D\u53D1\u9001\u5230 ${a(J)}\u3002`,{tone:"ok"}),X(!0),z(),$(200,{resetTracker:!0})}catch(o){oe(o instanceof Error?o.message:"\u53D1\u9001\u547D\u4EE4\u5931\u8D25",{tone:"danger"}),X()}}})}),s.getElementById("node-shell-terminal")?.addEventListener("click",()=>{z()}),s.getElementById("node-shell-open")?.addEventListener("click",async()=>{e.nodeTerminal.sessionStatus="starting",X(!0),oe("\u6B63\u5728\u5EFA\u7ACB\u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019...",{tone:"info"});try{let B=await D(J.id);oe(`\u5DF2\u4E3A ${a(J)} \u5EFA\u7ACB Web Shell \u4F1A\u8BDD\u3002`,{tone:"ok"}),X(!0),k.requestAnimationFrame(()=>{z()}),$(B.status==="open"?600:200,{resetTracker:!0})}catch(B){U(),oe(B instanceof Error?B.message:"\u521B\u5EFA\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),X()}}),s.getElementById("node-shell-refresh")?.addEventListener("click",async()=>{if(e.nodeTerminal.sessionId)try{await W(e.nodeTerminal.sessionId,{forceScroll:!0}),oe("\u5F53\u524D Web Shell \u4F1A\u8BDD\u5DF2\u5237\u65B0\u3002",{tone:"ok"}),X(!0),z(),$(600,{resetTracker:!0})}catch(B){oe(B instanceof Error?B.message:"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),X()}}),s.getElementById("node-shell-close")?.addEventListener("click",async()=>{if(!(!e.nodeTerminal.sessionId||!await xe({title:"\u7ED3\u675F Web Shell \u4F1A\u8BDD",message:"\u4F1A\u8BDD\u4E2D\u6B63\u5728\u8FD0\u884C\u7684\u8FDB\u7A0B\u53EF\u80FD\u88AB\u7EC8\u6B62\u3002",confirmLabel:"\u7ED3\u675F\u4F1A\u8BDD",danger:!0})))try{await h(e.nodeTerminal.sessionId),A(),m(),oe("\u5F53\u524D Web Shell \u4F1A\u8BDD\u5DF2\u7ED3\u675F\u3002",{tone:"ok"}),X(!0)}catch(p){oe(p instanceof Error?p.message:"\u5173\u95ED\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),X()}}),s.getElementById("node-shell-copy-output")?.addEventListener("click",async B=>{let p=ee.cleanTerminalScreenOutput(e.nodeTerminal.sessionOutput||Y()),o=B.currentTarget.textContent,c=await l.clipboard.writeText(p).then(()=>!0,()=>!1);B.currentTarget.textContent=c?"\u5DF2\u590D\u5236\u8F93\u51FA":"\u590D\u5236\u5931\u8D25",k.setTimeout(()=>{B.currentTarget.textContent=o},1600)})}function y(){let E=new URLSearchParams(k.location.search);if(_==="shell"&&E.get("auto_open_shell")==="1"&&!n()){N(!0),k.setTimeout(()=>{s.getElementById("node-shell-open")?.click()},160);let A=new URL(k.location.href);A.searchParams.delete("auto_open_shell"),k.history.replaceState({},"",`${A.pathname}${A.search}${A.hash}`)}}function w(E,A){let{clearNodeShellPolling:m,focusNodeShellTerminal:h,scheduleNodeShellPolling:D}=A;if(E){D(1200),k.requestAnimationFrame(()=>{h()});return}m()}return{bindNodeShellEvents:L,handleNodeShellAutoOpen:y,handleNodeShellInitialFocus:w}}function Io(t){let{isWritable:e,getSessionId:s,sendInput:a,onSendSuccess:n=()=>{},onError:r=()=>{},setTimeoutImpl:l=setTimeout,clearTimeoutImpl:_=clearTimeout}=t,S="",N=[],k=null,L=!1;function y(){k&&(_(k),k=null),S="",N=[],L=!1}function w(){S&&(N.push(S),S="")}async function E(){if(L||N.length===0)return;if(!e()){y();return}let m=s();if(!m){y();return}let h=N.shift();if(h){L=!0;try{await a(m,h),n()}catch(D){y(),r(D);return}finally{L=!1}N.length>0&&E()}}function A(m,h={}){return!m||!e()?!1:h.immediate===!0?(w(),N.push(m),E(),!0):(S+=m,k&&_(k),k=l(()=>{k=null,w(),E()},60),!0)}return{clear:y,queue:A}}function Lo(t){let{getSessionId:e,getSessionStatus:s,getSnapshot:a,isContextActive:n,loadSession:r,onError:l=()=>{},setTimeoutImpl:_=setTimeout,clearTimeoutImpl:S=clearTimeout}=t,N=null,k=!1,L=0,y="";function w(){L=0,y=""}function E(){let z=a();return z?z===y?(L+=1,!1):(y=z,L=0,!0):(w(),!1)}function A(){return s()==="starting"?350:900}function m(){let z=s();return z==="starting"?!0:z!=="open"?!1:L<3}function h(){N&&(S(N),N=null),k=!1}function D(z=1200,W={}){if(h(),!n()||!e())return;W.resetTracker===!0&&w();let J=async()=>{if(k){N=_(J,A());return}let Y=e();if(!Y){h();return}k=!0;try{await r(Y)}catch(ee){l(ee),h();return}finally{k=!1}n()&&Y===e()&&m()?N=_(J,A()):N=null};N=_(J,z)}return{clear:h,recordActivity:E,resetTracker:w,schedule:D}}function Po(t){let{appState:e,documentRef:s=document,escapeHtml:a,formatRelativeTime:n,isWritable:r,onQueueInput:l,onDisposeTerminal:_=()=>{},page:S,shellStatusClassName:N,shellStatusText:k,windowRef:L=window,getScreenContent:y}=t,w=null,E=null,A=null,m="",h=!1,D=null,z=null,W=0;function J(B){return String(B||"").replace(/\u001b\[[0-9;?]*[ -/]*[@-~]/g,"")}function Y(){return S==="shell"&&typeof L<"u"&&typeof L.Terminal=="function"}function ee(){m="",h=!1}function Q(){typeof L<"u"&&D&&L.removeEventListener("resize",D),D=null,z?.disconnect(),z=null,W&&(L.cancelAnimationFrame(W),W=0),E=null,_(),w&&w.dispose(),w=null,A=null,ee()}function X(){let B=s.getElementById("node-shell-terminal"),p=B?.closest(".single-terminal-window");if(!B||!Y())return p?.classList.remove("shell-xterm-ready"),null;if(w&&A===B)return p?.classList.add("shell-xterm-ready"),w;Q();try{w=new L.Terminal({convertEol:!0,disableStdin:!r(),cursorBlink:!0,cursorStyle:"bar",fontFamily:'"SF Mono", "Cascadia Code", "JetBrains Mono", Consolas, monospace',fontSize:13,lineHeight:1.45,scrollback:5e3,scrollOnUserInput:!1,theme:{background:"#000000",foreground:"#f2f2f7",cursor:"#0a84ff",selectionBackground:"rgba(10, 132, 255, 0.24)",black:"#48484a",brightBlack:"#6e6e73",red:"#ff453a",green:"#30d158",yellow:"#ff9f0a",blue:"#0a84ff",magenta:"#bf5af2",cyan:"#64d2ff",white:"#f2f2f7"}}),L.FitAddon?.FitAddon&&(E=new L.FitAddon.FitAddon,w.loadAddon(E)),w.open(B),w.onData(c=>{let v=/[\r\n\u0003\u0004\u0009\u007f\u001b]/.test(c)||c.length>24;l(c,{immediate:v})}),w.attachCustomWheelEventHandler(c=>{let v=B.querySelector(".xterm-viewport");return v?v.scrollHeight>v.clientHeight:!0}),A=B,p?.classList.add("shell-xterm-ready");let o=()=>{W&&L.cancelAnimationFrame(W),W=L.requestAnimationFrame(()=>{W=0,E?.fit()})};return typeof L.ResizeObserver=="function"?(z=new L.ResizeObserver(o),z.observe(B)):(D=o,L.addEventListener("resize",D)),o(),w}catch{return Q(),p?.classList.remove("shell-xterm-ready"),null}}function se(B={}){let p=s.getElementById("node-shell-screen"),o=X(),c=!!e.nodeTerminal.sessionOutput,v=c?String(e.nodeTerminal.sessionOutput):y(),g=c?J(e.nodeTerminal.sessionOutput):v;if(!o){p&&(p.textContent=g);return}p&&(p.textContent=g);let C=!c;if(!B.forceReset&&!C&&!h&&v.startsWith(m)){let j=v.slice(m.length);j&&o.write(j)}else(v!==m||C!==h)&&(o.reset(),o.write(v));m=v,h=C,B.focusTerminal&&r()&&o.focus(),B.forceScroll&&o.scrollToBottom()}function U(B={}){let p=B.forceScroll===!0,o=e.nodeTerminal.sessionStatus,c=e.nodeTerminal.sessionId,v=r(),g=s.getElementById("node-shell-status"),C=s.getElementById("node-shell-transport"),T=s.getElementById("node-shell-note"),j=s.getElementById("node-shell-session-id"),R=s.getElementById("node-shell-updated-at"),O=s.getElementById("node-shell-head-left"),i=s.getElementById("node-shell-head-right"),d=s.getElementById("node-terminal-message"),f=s.getElementById("node-shell-open"),u=s.getElementById("node-shell-close"),P=s.getElementById("node-shell-refresh"),V=s.getElementById("node-shell-copy-output"),K=s.getElementById("node-shell-input-hint"),F=s.querySelector(".single-terminal-window");g&&(g.className=N(o),g.textContent=k(o)),C&&(C.textContent=e.nodeTerminal.sessionTransportLabel),T&&(T.textContent=e.nodeTerminal.sessionTransportNote),j&&(j.textContent=c||"\u672A\u521B\u5EFA"),R&&(R.textContent=e.nodeTerminal.sessionUpdatedAt?n(e.nodeTerminal.sessionUpdatedAt):"-"),O&&(O.textContent=e.nodeTerminal.sessionTransportLabel),i&&(i.textContent=c||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD"),d&&(d.innerHTML=e.nodeTerminal.message?`<div class="message ${e.nodeTerminal.message.type}">${a(e.nodeTerminal.message.text)}</div>`:""),f&&(f.disabled=o==="starting"||o==="open"),u&&(u.disabled=!c),P&&(P.disabled=!c),V&&(V.disabled=!e.nodeTerminal.sessionOutput&&o!=="open"),K&&(K.textContent=v?"\u70B9\u51FB\u4E0A\u65B9\u7EC8\u7AEF\u540E\u53EF\u76F4\u63A5\u8F93\u5165\uFF0CEnter \u6267\u884C\uFF0CCtrl+C \u4E2D\u65AD\uFF1B\u9884\u8BBE\u547D\u4EE4\u4F1A\u76F4\u63A5\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u3002":c?"\u4F1A\u8BDD\u6B63\u5728\u5EFA\u7ACB\u4E2D\uFF0C\u7A0D\u5019\u5373\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u8F93\u5165\u3002":"\u8BF7\u5148\u6253\u5F00 Web Shell\uFF0C\u4F1A\u8BDD\u5C31\u7EEA\u540E\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u64CD\u4F5C\u3002"),F?.classList.toggle("shell-interactive",v),w&&(w.options.disableStdin=!v),se({forceScroll:p,focusTerminal:v&&p})}function $(){let B=X();return!B||!r()?!1:(B.focus(),!0)}return{cleanTerminalScreenOutput:J,disposeTerminal:Q,focusTerminal:$,patchDom:U,resetViewportCache:ee}}function No(t){let{appState:e,documentRef:s=document,escapeHtml:a,fetchImpl:n=fetch,formatRelativeTime:r,getCurrentNode:l,getNodeDisplayName:_,getNodeTerminalPresetCommand:S,getNodeShellAutoLaunchHandled:N=()=>!1,navigatorRef:k=navigator,page:L,renderCurrentContent:y,setNodeShellAutoLaunchHandled:w=()=>{},shellStatusClassName:E,shellStatusText:A,windowRef:m=window}=t,h=null,D=null,z=null,{bindNodeShellEvents:W,handleNodeShellAutoOpen:J,handleNodeShellInitialFocus:Y}=Eo({appState:e,documentRef:s,getNodeDisplayName:_,getNodeShellAutoLaunchHandled:N,getNodeTerminalPresetCommand:S,navigatorRef:k,page:L,renderCurrentContent:y,setNodeShellAutoLaunchHandled:w,windowRef:m});function ee(){return e.nodeTerminal.sessionStatus==="open"&&!!e.nodeTerminal.sessionId}function Q(){h?.clear()}function X(){e.nodeTerminal.sessionId=null,e.nodeTerminal.sessionStatus="idle",e.nodeTerminal.sessionTransportLabel="\u672A\u5EFA\u7ACB\u4F1A\u8BDD",e.nodeTerminal.sessionTransportNote="\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5C1D\u8BD5\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002",e.nodeTerminal.sessionOutput="",e.nodeTerminal.sessionUpdatedAt=null,e.nodeTerminal.sessionClosedAt=null,e.nodeTerminal.historyIndex=-1,Q(),D?.resetTracker(),z?.resetViewportCache()}function se(d){if(!d){X();return}e.nodeTerminal.sessionId&&d.id&&e.nodeTerminal.sessionId!==d.id&&(Q(),D?.resetTracker(),z?.resetViewportCache()),e.nodeTerminal.sessionId=d.id||null,e.nodeTerminal.sessionStatus=d.status||"idle",e.nodeTerminal.sessionTransportLabel=d.transport_label||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD",e.nodeTerminal.sessionTransportNote=d.transport_note||"\u5F53\u524D\u4F1A\u8BDD\u672A\u8FD4\u56DE\u989D\u5916\u8BF4\u660E\u3002",e.nodeTerminal.sessionOutput=d.output||"",e.nodeTerminal.sessionUpdatedAt=d.updated_at||null,e.nodeTerminal.sessionClosedAt=d.closed_at||null}function U(){return JSON.stringify({sessionId:e.nodeTerminal.sessionId||"",status:e.nodeTerminal.sessionStatus||"idle",updatedAt:e.nodeTerminal.sessionUpdatedAt||"",closedAt:e.nodeTerminal.sessionClosedAt||"",outputLength:String(e.nodeTerminal.sessionOutput||"").length})}function $(){return D?.recordActivity()??!1}function B(){return e.nodeTerminal.sessionOutput?z.cleanTerminalScreenOutput(e.nodeTerminal.sessionOutput):e.nodeTerminal.sessionStatus==="starting"?"\u6B63\u5728\u5EFA\u7ACB Web Shell \u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019...":`\u5F53\u524D\u8FD8\u6CA1\u6709\u6253\u5F00\u5B9E\u65F6 Web Shell\u3002
\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5148\u5C1D\u8BD5 SSH\uFF1B\u5982\u679C\u6682\u65F6\u65E0\u6CD5\u5EFA\u7ACB\u771F\u5B9E\u4F1A\u8BDD\uFF0C\u4F1A\u663E\u793A\u539F\u56E0\u5E76\u56DE\u9000\u5230\u672C\u673A\u515C\u5E95\u6A21\u5F0F\u3002`}function p(d=!1){["node-detail","shell"].includes(L)&&z.patchDom({forceScroll:d})}function o(){D?.clear()}function c(d=1200,f={}){D?.schedule(d,f)}async function v(d,f={}){if(!d)return;let u=await n(`/api/v1/shell/sessions/${encodeURIComponent(d)}`),P=await u.json();if(!u.ok)throw new Error(P.message||P.error||"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25");se(P.session),$(),p(f.forceScroll===!0)}async function g(d){let f=await n("/api/v1/shell/sessions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({node_id:d})}),u=await f.json();if(!f.ok)throw new Error(u.details?.join("\uFF0C")||u.message||"\u521B\u5EFA\u4F1A\u8BDD\u5931\u8D25");return se(u.session),u.session}async function C(d,f){let u=await n(`/api/v1/shell/sessions/${encodeURIComponent(d)}/input`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({data:f})}),P=await u.json();if(!u.ok)throw new Error(P.details?.join("\uFF0C")||P.message||"\u53D1\u9001\u547D\u4EE4\u5931\u8D25");return se(P.session),P.session}async function T(d){let f=await n(`/api/v1/shell/sessions/${encodeURIComponent(d)}`,{method:"DELETE"}),u=await f.json();if(!f.ok)throw new Error(u.message||u.error||"\u5173\u95ED\u4F1A\u8BDD\u5931\u8D25");return se(u.session),u.session}function j(d,f={}){return h?.queue(d,f)??!1}function R(){return z.focusTerminal()}async function O(d){await C(e.nodeTerminal.sessionId,`${d}
`)}h=Io({getSessionId:()=>e.nodeTerminal.sessionId,isWritable:ee,onError:d=>{e.nodeTerminal.message={type:"error",text:d instanceof Error?d.message:"\u53D1\u9001\u8F93\u5165\u5931\u8D25"},p()},onSendSuccess:()=>{p(!0),c(200,{resetTracker:!0})},sendInput:C}),z=Po({appState:e,documentRef:s,escapeHtml:a,formatRelativeTime:r,getScreenContent:B,isWritable:ee,onDisposeTerminal:Q,onQueueInput:j,page:L,shellStatusClassName:E,shellStatusText:A,windowRef:m}),D=Lo({getSessionId:()=>e.nodeTerminal.sessionId,getSessionStatus:()=>e.nodeTerminal.sessionStatus,getSnapshot:U,isContextActive:()=>["node-detail","shell"].includes(L),loadSession:v,onError:d=>{e.nodeTerminal.message={type:"error",text:d instanceof Error?d.message:"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25"},p()}});function i(){if(!["node-detail","shell"].includes(L)){o(),Q(),z.disposeTerminal();return}let d=l(e.nodes);if(!d){o(),Q(),z.disposeTerminal();return}W({clearNodeShellInputState:Q,clearNodeShellPolling:o,closeNodeShellSession:T,createNodeShellSession:g,focusNodeShellTerminal:R,loadNodeShellSession:v,node:d,nodeShellScreenContent:B,nodeShellView:z,nodeShellWritable:ee,patchNodeShellDom:p,queuePresetCommand:O,resetNodeShellState:X,scheduleNodeShellPolling:c}),p(!0),J(),Y(!!e.nodeTerminal.sessionId,{clearNodeShellPolling:o,focusNodeShellTerminal:R,scheduleNodeShellPolling:c})}return{nodeShellScreenContent:B,nodeShellWritable:ee,setupNodeTerminal:i}}var ha="airport-control-plane.themePreference",va="light",Vs="system",Qd=["light","dark",Vs],Gs={light:"\u6D45\u8272",dark:"\u6DF1\u8272",system:"\u8DDF\u968F\u7CFB\u7EDF"},Ao={light:"\u2600",dark:"\u263E",system:"\u25D0"},ya=new Set,ga=null,Mo=!1,Bo=!1;function et(){return typeof window>"u"?null:window}function os(){return typeof document>"u"?null:document}function Ot(t){return Qd.includes(t)?t:va}function Xd(t){if(!t)return null;try{return t.getItem(ha)}catch(e){return console.warn("theme preference storage read failed",e),null}}function Zd(t,e){if(t)try{t.setItem(ha,e)}catch(s){console.warn("theme preference storage write failed",s)}}function ba(t,e){if(e)return e;try{return t?.localStorage||null}catch(s){return console.warn("theme preference storage unavailable",s),null}}function Oo(t=et()){return t?.matchMedia&&t.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function ec(t=et()){return t?.matchMedia?(ga||(ga=t.matchMedia("(prefers-color-scheme: dark)")),ga):null}function ls({windowRef:t=et(),storageRef:e=null}={}){let s=ba(t,e);return Ot(Xd(s))}function tc(t=ls(),{windowRef:e=et()}={}){let s=Ot(t);return s===Vs?Oo(e):s}function sc(t,e){if(!t?.head)return;let s=t.querySelector('meta[name="color-scheme"]');s||(s=t.createElement("meta"),s.name="color-scheme",t.head.appendChild(s)),s.content=e==="dark"?"dark light":"light dark"}function nc(t){ya.forEach(e=>{try{e(t)}catch(s){console.error("theme preference subscriber failed",s)}})}function ac(t,e=et()){!e?.dispatchEvent||typeof e.CustomEvent!="function"||e.dispatchEvent(new e.CustomEvent("themechange",{detail:t}))}function _t(t=ls(),{documentRef:e=os(),windowRef:s=et(),notify:a=!0}={}){let n=Ot(t),r=tc(n,{windowRef:s}),l=e?.documentElement;l&&(l.dataset.themePreference=n,l.dataset.theme=r,l.style.colorScheme=r),sc(e,r);let _={preference:n,resolvedTheme:r,systemTheme:Oo(s)};return a&&(nc(_),ac(_,s)),_}function _a(t,{documentRef:e=os(),windowRef:s=et(),storageRef:a=null}={}){let n=Ot(t),r=ba(s,a);return Zd(r,n),_t(n,{documentRef:e,windowRef:s})}function rc(t){return typeof t!="function"?()=>{}:(ya.add(t),()=>{ya.delete(t)})}function ic({documentRef:t=os(),windowRef:e=et(),storageRef:s=null}={}){let a=ec(e);if(!a||Mo)return;Mo=!0;let n=()=>{let r=ls({windowRef:e,storageRef:s});r===Vs&&_t(r,{documentRef:t,windowRef:e})};a.addEventListener?a.addEventListener("change",n):a.addListener&&a.addListener(n)}function oc({documentRef:t=os(),windowRef:e=et(),storageRef:s=null}={}){!e||Bo||(Bo=!0,e.addEventListener("storage",a=>{if(a.key!==ha)return;let n=Ot(a.newValue);_t(n,{documentRef:t,windowRef:e})}))}function lc(t,e,s){if(!t)return;let a=Gs[s.preference]||Gs[va],n=Gs[s.resolvedTheme]||a,r=s.preference===Vs?`\u4E3B\u9898\uFF1A${a}\uFF0C\u5F53\u524D${n}`:`\u4E3B\u9898\uFF1A${a}`;t.setAttribute("aria-label",r),t.setAttribute("title",r),e&&(e.textContent=Ao[s.preference]||Ao[va])}function Ro(t,e=null){let s=e||_t(ls(),{documentRef:t,notify:!1}),a=t?.getElementById("theme-preference-trigger"),n=t?.getElementById("theme-preference-icon"),r=t?.getElementById("theme-preference-menu");lc(a,n,s),r&&(r.dataset.themePreference=s.preference),t?.querySelectorAll("[data-theme-preference-option]").forEach(l=>{let _=Ot(l.dataset.themePreferenceOption),S=_===s.preference,N=Gs[_]||_;l.setAttribute("aria-checked",S?"true":"false"),l.setAttribute("title",`\u5207\u6362\u5230${N}\u4E3B\u9898`),l.textContent=`${S?"\u2713 ":""}${N}`})}function Do({documentRef:t=os(),windowRef:e=et(),storageRef:s=null}={}){let a=ba(e,s),n=_t(ls({windowRef:e,storageRef:a}),{documentRef:t,notify:!1,windowRef:e});ic({documentRef:t,windowRef:e,storageRef:a}),oc({documentRef:t,windowRef:e,storageRef:a}),Ro(t,n);let r=rc(_=>{Ro(t,_)}),l=t?.getElementById("theme-preference-menu");return!l||l.dataset.bound==="true"||(l.dataset.bound="true",l.addEventListener("toggle",()=>{t.getElementById("theme-preference-trigger")?.setAttribute("aria-expanded",l.open?"true":"false")}),l.addEventListener("click",_=>{let S=_.target.closest("[data-theme-preference-option]");S&&(_a(S.dataset.themePreferenceOption,{documentRef:t,windowRef:e,storageRef:a}),l.open=!1,t.getElementById("theme-preference-trigger")?.focus())}),t.addEventListener("click",_=>{!l.open||l.contains(_.target)||(l.open=!1)}),t.addEventListener("keydown",_=>{_.key!=="Escape"||!l.open||(l.open=!1,t.getElementById("theme-preference-trigger")?.focus())})),r}_t(void 0,{notify:!1});var Oe=document.body.dataset.page||"overview",it=(t,e={})=>ot(t,e,{windowRef:window}),Ho={overview:{title:"\u603B\u89C8",subtitle:"\u5148\u770B\u63A7\u5236\u9762\u5065\u5EB7\u4E0E\u5F02\u5E38\u961F\u5217\uFF0C\u518D\u8FDB\u8282\u70B9\u6E05\u5355\u5904\u7406\u5177\u4F53\u673A\u5668\u3002",actions:[{label:"\u5237\u65B0",kind:"default",id:"page-refresh"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"default",id:"open-manual-modal"},{label:"\u7EB3\u7BA1\u65B0\u8282\u70B9",kind:"primary",id:"open-enroll-modal"}]},nodes:{title:"\u8282\u70B9\u6E05\u5355",subtitle:"\u7EDF\u4E00\u67E5\u770B\u8282\u70B9\u72B6\u6001\u3001\u914D\u7F6E\u89C4\u683C\u3001\u5230\u671F\u4FE1\u606F\u548C\u63A5\u5165\u94FE\u8DEF\u3002",actions:[{label:"\u6279\u91CF\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"default",id:"open-manual-modal"},{label:"\u7EB3\u7BA1\u65B0\u8282\u70B9",kind:"primary",id:"open-enroll-modal"}]},"node-detail":{title:"\u8282\u70B9\u8BE6\u60C5",subtitle:"\u67E5\u770B\u5355\u4E2A\u8282\u70B9\u7684\u4E8B\u5B9E\u4FE1\u606F\u3001\u72B6\u6001\u3001\u6700\u8FD1\u4EFB\u52A1\u548C\u540E\u7EED\u52A8\u4F5C\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"}]},shell:{title:"\u8282\u70B9\u7EC8\u7AEF",subtitle:"\u4E3A\u5355\u53F0\u8282\u70B9\u6253\u5F00\u72EC\u7ACB Web Shell\uFF0C\u4F1A\u8BDD\u3001\u56DE\u663E\u548C\u5FEB\u6377\u64CD\u4F5C\u90FD\u5355\u72EC\u627F\u8F7D\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"},{label:"\u6279\u91CF\u7EC8\u7AEF",kind:"default",href:"/terminal.html"}]},tasks:{title:"\u4EFB\u52A1\u4E2D\u5FC3",subtitle:"\u628A\u521D\u59CB\u5316\u3001\u91CD\u8BD5\u3001\u4FEE\u590D\u3001\u7EB3\u7BA1\u8FD9\u4E9B\u52A8\u4F5C\u53D8\u6210\u53EF\u8FFD\u8E2A\u7684\u4EFB\u52A1\u6D41\u3002",actions:[{label:"\u6279\u91CF\u6267\u884C",kind:"default",href:"/terminal.html"},{label:"\u7BA1\u7406\u7CFB\u7EDF\u6A21\u677F",kind:"default",href:"/system-templates.html"}]},metrics:{title:"\u8282\u70B9\u76D1\u63A7",subtitle:"\u770B\u6BCF\u53F0\u673A\u5668\u5B9E\u9645\u88AB\u914D\u989D\u5361\u5728\u54EA\uFF1ACPU\u3001\u5185\u5B58\u3001\u78C1\u76D8\u3001\u6D41\u91CF\uFF0C\u4EE5\u53CA\u8C01\u5728\u76D1\u542C\u7AEF\u53E3\u3002",actions:[{label:"\u5237\u65B0",kind:"default",id:"metrics-reload"},{label:"\u5168\u90E8\u91C7\u96C6",kind:"primary",id:"metrics-collect-all"}]},terminal:{title:"\u8FD0\u7EF4\u7EC8\u7AEF",subtitle:"\u5728\u4E00\u4E2A\u63A7\u5236\u53F0\u91CC\u6279\u91CF\u6311\u9009\u8282\u70B9\u3001\u4E0B\u53D1\u547D\u4EE4\u6216\u811A\u672C\uFF0C\u5E76\u67E5\u770B\u9010\u53F0\u56DE\u663E\u7ED3\u679C\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"}]},tokens:{title:"\u6CE8\u518C\u4EE4\u724C",subtitle:"\u7528\u53EF\u5BA1\u8BA1\u3001\u53EF\u5931\u6548\u3001\u53EF\u5206\u7EC4\u7684\u4EE4\u724C\u7BA1\u7406\u8282\u70B9\u5165\u7F51\u5165\u53E3\u3002",actions:[{label:"\u521B\u5EFA\u65B0\u4EE4\u724C",kind:"primary",id:"open-token-modal"}]},providers:{title:"\u4E91\u5382\u5546",subtitle:"\u7BA1\u7406\u4F9B\u5E94\u5546\u8D26\u6237\u3001\u533A\u57DF\u3001\u81EA\u52A8\u5EFA\u673A\u80FD\u529B\u548C\u5230\u671F\u4FE1\u606F\u6765\u6E90\u3002",actions:[{label:"\u540C\u6B65\u4E91\u8D44\u6E90",kind:"default",id:"providers-sync-placeholder"},{label:"\u63A5\u5165\u65B0\u5382\u5546",kind:"primary",id:"focus-provider-form"}]},"access-users":{title:"\u63A5\u5165\u7528\u6237",subtitle:"\u96C6\u4E2D\u7EF4\u62A4\u4EE3\u7406\u63A5\u5165\u8EAB\u4EFD\u3001\u6709\u6548\u671F\u3001\u6302\u8F7D\u6A21\u677F\u548C\u6295\u653E\u8303\u56F4\u3002",actions:[{label:"\u67E5\u770B\u53D1\u5E03\u4E2D\u5FC3",kind:"default",href:"/releases.html"},{label:"\u65B0\u5EFA\u63A5\u5165\u7528\u6237",kind:"primary",id:"focus-access-user-form"}]},"system-users":{title:"\u8282\u70B9\u8D26\u53F7",subtitle:"\u96C6\u4E2D\u7EF4\u62A4\u4E0B\u53D1\u5230\u8282\u70B9\u7684 Linux/SSH \u8D26\u53F7\u3001sudo \u6743\u9650\u548C\u9ED8\u8BA4\u6295\u653E\u8303\u56F4\u3002",actions:[{label:"\u67E5\u770B\u8FD0\u7EF4\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u6279\u91CF\u4E0B\u53D1",kind:"default",id:"focus-system-user-apply"},{label:"\u65B0\u5EFA\u8282\u70B9\u8D26\u53F7",kind:"primary",id:"focus-system-user-form"}]},"system-templates":{title:"\u7CFB\u7EDF\u6A21\u677F",subtitle:"\u6C89\u6DC0\u4E00\u952E\u521D\u59CB\u5316\u3001\u7CFB\u7EDF\u57FA\u7EBF\u548C\u6279\u91CF\u8FD0\u7EF4\u811A\u672C\uFF0C\u7EDF\u4E00\u4E0B\u53D1\u5230\u8282\u70B9\u3002",actions:[{label:"\u67E5\u770B\u8FD0\u7EF4\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u6279\u91CF\u4E0B\u53D1",kind:"default",id:"focus-system-template-apply"},{label:"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F",kind:"primary",id:"focus-system-template-form"}]},"proxy-profiles":{title:"\u534F\u8BAE\u6A21\u677F",subtitle:"\u7EF4\u62A4 VLESS \u7B49\u534F\u8BAE\u6A21\u677F\uFF0C\u628A\u7AEF\u53E3\u3001\u4F20\u8F93\u548C\u5B89\u5168\u53C2\u6570\u7EDF\u4E00\u8D77\u6765\u3002",actions:[{label:"\u67E5\u770B\u63A5\u5165\u7528\u6237",kind:"default",href:"/access-users.html"},{label:"\u65B0\u5EFA\u534F\u8BAE\u6A21\u677F",kind:"primary",id:"focus-proxy-profile-form"}]},releases:{title:"\u53D1\u5E03\u4E2D\u5FC3",subtitle:"\u628A\u7528\u6237\u3001\u6A21\u677F\u548C\u8282\u70B9\u7EC4\u62FC\u6210\u4E00\u6B21\u53EF\u8FFD\u8E2A\u7684\u914D\u7F6E\u53D1\u5E03\u52A8\u4F5C\u3002",actions:[{label:"\u7BA1\u7406\u8282\u70B9\u7EC4",kind:"default",id:"focus-node-group-form"},{label:"\u53D1\u8D77\u53D1\u5E03",kind:"primary",id:"focus-release-builder"}]},routes:{title:"\u4E2D\u8F6C\u62D3\u6251",subtitle:"\u628A\u76F4\u8FDE\u8282\u70B9\u548C\u7ECF\u4E2D\u8F6C\u8282\u70B9\u5206\u5F00\u770B\uFF0C\u907F\u514D\u94FE\u8DEF\u5173\u7CFB\u53EA\u7559\u5728\u5907\u6CE8\u91CC\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"primary",id:"open-manual-modal"}]},settings:{title:"\u8BBE\u7F6E",subtitle:"\u67E5\u770B\u63A7\u5236\u9762\u8D26\u53F7\u3001\u7F51\u9875\u5916\u89C2\u3001\u8BBF\u95EE\u5730\u5740\u548C\u5E73\u53F0\u8FD0\u884C\u80FD\u529B\u3002",actions:[]}},Ks=!1,$a=null,{getCurrentNode:ds,nodeDetailHref:cs,nodeShellHref:us}=Co({windowRef:window});function De(){return $a?.renderCurrentContent()}async function dc(){return $a?.renderPage()}var{assetModalTemplate:cc,manualModalTemplate:uc,setupAssetModal:pc,setupManualModal:mc}=Pi({appState:te,documentRef:document,escapeHtml:$e,fetchImpl:it,formatDateInput:La,getCurrentNode:ds,getNodeDisplayName:Le,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,toNumberOrNull:rn,upsertNode:Vn}),{enrollModalTemplate:fc,formatPlatformPublicKeyPreview:gc,formatPlatformSshBootstrapState:Uo,formatPlatformSshSource:vc,getBootstrapCommand:yc,getBootstrapEnrollCommand:hc,getBootstrapMirrorCommand:bc,getBootstrapPrepareCommand:_c,platformSshStatusClass:$c,platformSshStatusLabel:Js,refreshBootstrapCommandDom:jo,renderBootstrapCommandPair:Fo,setupModal:Sc,setupTokenModal:xc,shouldShowBootstrapHero:wc,shouldShowProvisioningChips:kc,tokenModalTemplate:Tc}=Mi({appState:te,documentRef:document,escapeHtml:$e,fetchImpl:it,getBootstrapScriptUrl:pr,getPlatformBaseUrl:Es,getPlatformSshKeyState:Is,getPrimaryBootstrapToken:In,navigatorRef:navigator,page:Oe,renderCurrentContent:De,shellQuote:Na,toNumberOrNull:rn,upsertBootstrapToken:En,windowRef:window}),{renderNodeConfigurationCell:Cc,renderPublicIpCell:Ec}=Hi({escapeHtml:$e,formatIpSourceLabel:Fa,formatNodeConfigMeta:ja,formatNodeConfigSpecs:Ua,formatNodeConfiguration:Ft,formatNodeSshPort:qt,getPrimaryPublicIpRecord:ln,getPublicIpRecords:hs,shortenIpAddress:qa}),{renderPlatformSshPanel:Ic,renderPlatformSshSummaryPanel:Lc,setupPlatformKeyActions:Pc}=To({documentRef:document,escapeHtml:$e,fetchImpl:it,formatPlatformPublicKeyPreview:gc,formatPlatformSshBootstrapState:Uo,formatPlatformSshSource:vc,getPlatformSshKeyState:Is,navigatorRef:navigator,platformSshStatusClass:$c,platformSshStatusLabel:Js,renderCurrentContent:De,setPlatformContext:Yt,windowRef:window}),{buildNodeRecommendations:Nc,nodeTable:Sa}=Si({daysUntil:Tt,escapeHtml:$e,formatAccessMode:jt,formatDate:gt,formatExpiryCountdown:Ga,formatProbeCapability:un,formatProbeLatencyBreakdown:$s,formatProbeLongSummary:cn,formatNodeStatusProbeSummary:Ja,formatProbeStageCompact:pn,formatProbeSummary:Gt,formatProbeType:dn,formatRelativeTime:Re,formatRenewal:Xs,formatRouteSummary:Jt,formatTraffic:Zs,getAccessMode:Qe,getExpiryTone:Va,getLatestProbeForNode:t=>_n(t,te.probes,Ns)[0]||null,getNodeCountry:Pt,getNodeCostSnapshot:t=>te.costs.nodes.find(e=>e.node_id===t)||null,getNodeDisplayName:Le,getProbeSchedulerState:Ln,getProbeSshStage:nt,getRouteNodes:()=>te.nodes,nodeDetailHref:cs,nodeShellHref:us,normalizeProbeCode:Xe,renderNodeConfigurationCell:Cc,renderPublicIpCell:Ec,statusClassName:Ge,statusText:Be}),{setupHoverPanels:Ac}=Ka({documentRef:document,windowRef:window}),{renderCountryDistribution:Mc,renderRouteGraph:Ef,renderRoutesPage:Bc,setupRoutesPage:Rc}=uo({buildCurvePath:nr,buildRelayGroups:hn,buildRouteGraph:ar,documentRef:document,escapeHtml:$e,formatRouteSummary:Jt,getAccessMode:Qe,getCountryStats:bn,getNodeCountry:Pt,getNodeDisplayName:Le,nodeTable:Sa,statusClassName:Ge,statusText:Be,windowRef:window}),{renderTokensPage:Oc,setupTokensPage:Dc}=ko({appState:te,daysUntil:Tt,documentRef:document,escapeHtml:$e,fetchImpl:it,formatDate:gt,formatRelativeTime:Re,formatTokenUsage:Aa,getBootstrapCommand:yc,getBootstrapEnrollCommand:hc,getBootstrapMirrorCommand:bc,getBootstrapPrepareCommand:_c,getEffectiveTokenStatus:ft,getPrimaryBootstrapToken:In,maskTokenValue:en,navigatorRef:navigator,page:Oe,renderBootstrapCommandPair:Fo,renderCurrentContent:De,renderPlatformSshPanel:Ic,renderPlatformSshSummaryPanel:Lc,statusClassName:Ge,statusText:Be,upsertBootstrapToken:En,windowRef:window}),{renderNodesPage:Hc,setupNodesFilters:Uc}=Zi({appState:te,daysUntil:Tt,documentRef:document,getAccessMode:Qe,nodeTable:Sa,page:Oe,pageMeta:Ho,renderCurrentContent:De}),{renderTasksPage:jc,setupTasksPage:Fc}=wo({appState:te,documentRef:document,escapeHtml:$e,fetchImpl:it,formatDateTime:kt,formatDuration:nn,formatRelativeTime:Re,formatTaskRound:wn,getCollectionHealth:Cs,getNodeDisplayName:Le,getTaskDisplayTitle:Sn,getTaskSummary:xn,isUnauthorizedError:bt,nodeDetailHref:cs,page:Oe,probeReasonLabel:ke,probeStageLabel:Wa,refreshRuntimeData:Ze,renderCurrentContent:De,resolveDurationMs:sn,resolveTaskNode:ir,statusClassName:Ge,statusText:Be,taskStatusClassName:or,taskStatusText:ks,windowRef:window}),{renderMetricsPage:qc,setupMetricsPage:zc}=Xi({appState:te,collectNodeMetrics:Ur,documentRef:document,escapeHtml:$e,formatRelativeTime:Re,getCollectionHealth:Cs,getNodeDisplayName:Le,nodeDetailHref:cs,page:Oe,refreshMetrics:Zn,renderCurrentContent:De,statusClassName:Ge,statusText:Be,windowRef:window}),{renderProvidersPage:Gc,setupProvidersPage:Vc}=so({appState:te,createProvider:li,deleteProvider:ci,documentRef:document,escapeHtml:$e,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateProvider:di,windowRef:window}),{renderAccessUsersPage:Kc,setupAccessUsersPage:Wc}=Di({appState:te,createAccessUser:Kr,deleteAccessUser:Jr,documentRef:document,escapeHtml:$e,formatDate:gt,formatRelativeTime:Re,getAccessUserShare:Yr,regenerateAccessUserShareToken:Qr,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateAccessUser:Wr,windowRef:window}),{renderSystemUsersPage:Jc,setupSystemUsersPage:Yc}=go({appState:te,applySystemUsers:gi,createSystemUser:ti,deleteSystemUser:ni,documentRef:document,escapeHtml:$e,formatDateTime:kt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateSystemUser:si,windowRef:window}),{renderSettingsPage:Qc,setupSettingsPage:Xc}=po({appState:te,documentRef:document,escapeHtml:$e,getOperatorDisplayName:Yn,platformSshStatusLabel:Js,setThemePreference:_a,windowRef:window}),{renderSystemTemplatesPage:Zc,setupSystemTemplatesPage:eu}=mo({appState:te,applySystemTemplate:vi,createSystemTemplate:ai,deleteSystemTemplate:ii,documentRef:document,escapeHtml:$e,formatDateTime:kt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateSystemTemplate:ri,windowRef:window}),{renderProxyProfilesPage:tu,setupProxyProfilesPage:su}=lo({appState:te,createProxyProfile:Xr,deleteProxyProfile:ei,documentRef:document,escapeHtml:$e,formatDate:gt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateProxyProfile:Zr,windowRef:window}),{renderReleasesPage:nu,setupReleasesPage:au}=co({appState:te,createConfigRelease:mi,createNodeGroup:oi,deleteNodeGroup:pi,documentRef:document,escapeHtml:$e,formatDate:gt,formatDateTime:kt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,rollbackConfigRelease:fi,statusClassName:Ge,statusText:Be,updateNodeGroup:ui,windowRef:window}),{renderOverview:ru}=Bi({daysUntil:Tt,escapeHtml:$e,formatNodeConfiguration:Ft,formatPlatformSshBootstrapState:Uo,formatRelativeTime:Re,getCountryStats:bn,getEffectiveTokenStatus:ft,getNodeDisplayName:Le,getProbeSchedulerState:Ln,getPlatformSshKeyState:Is,getCostSummary:()=>te.costs.summary,getTokens:()=>te.tokens,maskTokenValue:en,nodeDetailHref:cs,nodeShellHref:us,nodeTable:Sa,platformSshStatusLabel:Js,renderCountryDistribution:Mc,statusText:Be}),Ws=null,{getNodeOperations:iu,getNodeTerminalPresetCommand:ou,renderNodeTerminalSection:lu,renderTerminalPage:du,setupTerminalPage:cu}=_o({appState:te,escapeHtml:$e,fetchImpl:it,formatAccessMode:jt,formatDateTime:kt,formatDuration:nn,formatExitCode:an,formatNodeSshPort:qt,formatOperationMode:Ma,formatRelativeTime:Re,formatRouteSummary:Jt,getAccessMode:Qe,getCollectionHealth:Cs,getNodeDisplayName:Le,getRelayDisplayName:Wt,nodeShellScreenContent:(...t)=>Ws?.nodeShellScreenContent(...t)||"",nodeShellWritable:(...t)=>Ws?.nodeShellWritable(...t)||!1,normalizeOperationOutput:tn,page:Oe,refreshOperations:Gr,renderCurrentContent:De,resolveDurationMs:sn,resolveRelayNode:Kt,resolveTransportLabel:fs,setOperations:ht,shellStatusClassName:vs,shellStatusText:gs,statusClassName:Ge,statusText:Be,summarizeOperationExitCode:Ra,summarizeOperationTransport:Ba,windowRef:window});Ws=No({appState:te,documentRef:document,escapeHtml:$e,fetchImpl:it,formatRelativeTime:Re,getCurrentNode:ds,getNodeDisplayName:Le,getNodeTerminalPresetCommand:ou,getNodeShellAutoLaunchHandled:()=>Ks,navigatorRef:navigator,page:Oe,renderCurrentContent:De,setNodeShellAutoLaunchHandled:t=>{Ks=t},shellStatusClassName:vs,shellStatusText:gs,windowRef:window});var{nodeShellScreenContent:If,nodeShellWritable:Lf,setupNodeTerminal:uu}=Ws,{renderNodeShellEntry:pu,renderNodeShellPage:mu}=Ji({appState:te,escapeHtml:$e,formatAccessMode:jt,formatManagementAccessMode:on,formatNodeConfiguration:Ft,formatNodeSshPort:qt,formatRelativeTime:Re,getAccessMode:Qe,getCurrentNode:ds,getNodeDisplayName:Le,getNodeOperations:iu,nodeDetailHref:cs,nodeShellHref:us,renderNodeTerminalSection:lu,shellStatusClassName:vs,shellStatusText:gs}),{renderNodeDetail:fu}=Wi({appState:te,buildNodeRecommendations:Nc,daysUntil:Tt,escapeHtml:$e,formatAccessMode:jt,formatDate:gt,formatManagementAccessMode:on,formatNodeConfiguration:Ft,formatNodeIpOwnershipSummary:za,formatNodeSshPort:qt,formatProbeCapability:un,formatProbeLatencyBreakdown:$s,formatProbeLongSummary:cn,formatProbeStageCompact:pn,formatProbeSummary:Gt,formatProbeType:dn,formatRelativeTime:Re,formatRenewal:Xs,formatRouteSummary:Jt,formatTaskRound:wn,formatTraffic:Zs,getAccessMode:Qe,getCurrentNode:ds,getNodeCostSnapshot:t=>te.costs.nodes.find(e=>e.node_id===t)||null,getDiagnostics:()=>te.diagnostics,getDiagnosticsForNode:$n,getNodeDisplayName:Le,getOperations:()=>te.operations,getPrimaryPublicIpRecord:ln,getProbes:()=>te.probes,getProbesForNode:_n,getPublicIpRecords:hs,getRelayDisplayName:Wt,getSystemTemplateReleases:()=>te.systemTemplateReleases,getTaskDisplayTitle:Sn,getTasks:()=>te.tasks,getTaskSummary:xn,getTasksForNode:rr,nodeShellHref:us,renderNodeShellEntry:pu,resolveRelayNode:Kt,sortDiagnostics:As,sortProbes:Ns,sortTasks:Pn,statusClassName:Ge,statusText:Be}),gu=[{label:"\u8282\u70B9\u8FD0\u7EF4",items:[{key:"overview",label:"\u603B\u89C8",href:"/",icon:"gauge"},{key:"nodes",label:"\u8282\u70B9\u6E05\u5355",href:"/nodes.html",icon:"server"},{key:"terminal",label:"\u8FD0\u7EF4\u7EC8\u7AEF",href:"/terminal.html",icon:"terminal"},{key:"tasks",label:"\u4EFB\u52A1\u4E2D\u5FC3",href:"/tasks.html",icon:"tasks"},{key:"metrics",label:"\u8282\u70B9\u76D1\u63A7",href:"/metrics.html",icon:"pulse"}]},{label:"\u914D\u7F6E\u53D1\u5E03",items:[{key:"tokens",label:"\u6CE8\u518C\u4EE4\u724C",href:"/tokens.html",icon:"key"},{key:"access-users",label:"\u63A5\u5165\u7528\u6237",href:"/access-users.html",icon:"users"},{key:"proxy-profiles",label:"\u534F\u8BAE\u6A21\u677F",href:"/proxy-profiles.html",icon:"sliders"},{key:"releases",label:"\u53D1\u5E03\u4E2D\u5FC3",href:"/releases.html",icon:"send"}]},{label:"\u7CFB\u7EDF\u7BA1\u7406",items:[{key:"system-users",label:"\u8282\u70B9\u8D26\u53F7",href:"/system-users.html",icon:"user"},{key:"system-templates",label:"\u7CFB\u7EDF\u6A21\u677F",href:"/system-templates.html",icon:"layers"},{key:"routes",label:"\u4E2D\u8F6C\u62D3\u6251",href:"/routes.html",icon:"network"},{key:"providers",label:"\u4E91\u5382\u5546",href:"/providers.html",icon:"cloud"}]},{label:"",footer:!0,items:[{key:"settings",label:"\u8BBE\u7F6E",href:"/settings.html",icon:"settings"}]}],{shellTemplate:vu}=xi({assetModalTemplate:cc,enrollModalTemplate:fc,escapeHtml:$e,getPlatformBaseUrl:Es,manualModalTemplate:uc,navGroups:gu,platformSshStatusLabel:Js,renderBootstrapCommandPair:Fo,shouldShowBootstrapHero:wc,shouldShowProvisioningChips:kc,tokenModalTemplate:Tc});ur({onBootstrapStateChange:()=>jo()});var{setupNodeDeleteActions:yu,setupNodeDetailActions:hu}=hi({appState:te,documentRef:document,fetchImpl:it,getCurrentNode:ds,getDiagnosticsForNode:$n,getNodeDisplayName:Le,getNodeShellAutoLaunchHandled:()=>Ks,nodeShellHref:us,page:Oe,refreshRuntimeData:Ze,runNodeDiagnostic:Vr,renderCurrentContent:De,setNodeShellAutoLaunchHandled:t=>{Ks=t},setDiagnostics:At,setOperations:ht,setProbes:Qt,sortDiagnostics:As,statusText:Be,upsertDiagnostic:gr,upsertNode:Vn,upsertTask:fr,windowRef:window});$a=no({appState:te,documentRef:document,fetchImpl:it,hydrateRuntimeStore:zr,page:Oe,pageMeta:Ho,refreshBootstrapCommandDom:jo,refreshMetrics:Zn,renderAccessUsersPage:Kc,renderMetricsPage:qc,renderNodeDetail:fu,renderNodeShellPage:mu,renderNodesPage:Hc,renderOverview:ru,renderProvidersPage:Gc,renderProxyProfilesPage:tu,renderReleasesPage:nu,renderRoutesPage:Bc,renderSettingsPage:Qc,renderSystemTemplatesPage:Zc,renderSystemUsersPage:Jc,renderTasksPage:jc,renderTerminalPage:du,renderTokensPage:Oc,setupAccessUsersPage:Wc,setupAssetModal:pc,setupManualModal:mc,setupMetricsPage:zc,setupModal:Sc,setupNodeDeleteActions:yu,setupNodeDetailActions:hu,setupNodeTerminal:uu,setupHoverPanels:Ac,setupNodesFilters:Uc,setupPlatformKeyActions:Pc,setupProvidersPage:Vc,setupProxyProfilesPage:su,setupReleasesPage:au,setupRoutesPage:Rc,setupSettingsPage:Xc,setupSystemTemplatesPage:eu,setupSystemUsersPage:Yc,setupTasksPage:Fc,setupTerminalPage:cu,setupTokenModal:xc,setupTokensPage:Dc,shellTemplate:vu});function bu(t){let e=document.getElementById("operator-session-pill"),s=document.getElementById("operator-session-label"),a=document.getElementById("operator-logout-button");e&&(t?.authenticated?e.dataset.authState="authenticated":t?.reason==="error"||t?.reason==="network_error"?e.dataset.authState="disabled":e.dataset.authState=t?.enabled?"guest":"disabled"),s&&(t?.authenticated?s.textContent=Yn(t):t?.reason==="error"||t?.reason==="network_error"?s.textContent="\u9274\u6743\u5F02\u5E38":t?.enabled?s.textContent="\u672A\u767B\u5F55":s.textContent="\u672A\u542F\u7528\u9274\u6743"),a&&(a.hidden=!t?.authenticated)}function _u(){let t=document.getElementById("operator-logout-button");!t||t.dataset.bound==="true"||(t.dataset.bound="true",t.addEventListener("click",async()=>{t.disabled=!0,t.textContent="\u9000\u51FA\u4E2D...";try{await Sr()}catch(e){console.error("logout failed",e)}window.location.assign(Jn("/",window))}))}function $u(){let t=document.querySelector(".sidebar"),e=document.getElementById("mobile-nav-toggle");if(!t||!e||e.dataset.bound==="true")return;e.dataset.bound="true";let s=a=>{t.classList.toggle("mobile-nav-open",a),e.setAttribute("aria-expanded",String(a)),e.textContent=a?"\u6536\u8D77":"\u83DC\u5355"};e.addEventListener("click",()=>{s(!t.classList.contains("mobile-nav-open"))}),document.addEventListener("keydown",a=>{a.key==="Escape"&&t.classList.contains("mobile-nav-open")&&(s(!1),e.focus())}),document.addEventListener("click",a=>{t.classList.contains("mobile-nav-open")&&!t.contains(a.target)&&s(!1)})}async function Su(){let t=window.__AIRPORT_OPERATOR_SESSION__||await $r({windowRef:window});if(delete window.__AIRPORT_OPERATOR_SESSION__,t!==null){te.operatorSession=t;try{await dc(),Do(),bu(t),_u(),$u()}catch(e){if(e?.status===401||e?.code==="UNAUTHORIZED")return;console.error("render page failed",e)}}}Su();
