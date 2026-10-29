var tt=null;function cl(){return tt&&tt.isConnected||(tt=document.createElement("div"),tt.className="fb-toast-zone",tt.id="fb-toast-zone",tt.setAttribute("aria-live","polite"),document.body.appendChild(tt)),tt}function ie(t,e={}){let s=["ok","info","warn","danger"].includes(e.tone)?e.tone:"info",n=Number.isFinite(e.duration)?Math.max(0,e.duration):3e3,a=cl(),r=document.createElement("div");r.className=`fb-toast fb-tone-${s}`,r.setAttribute("role","status");let l=document.createElement("span");l.className="fb-toast-dot",l.setAttribute("aria-hidden","true");let $=document.createElement("span");$.className="fb-toast-text",$.textContent=String(t??"");let w=document.createElement("button");w.type="button",w.className="fb-toast-close",w.setAttribute("aria-label","\u5173\u95ED\u901A\u77E5"),w.textContent="\xD7",r.append(l,$,w),a.appendChild(r);let P=!1,C=()=>{P||!r.isConnected||(P=!0,r.classList.add("fb-out"),setTimeout(()=>r.remove(),250))};return w.addEventListener("click",C),n>0&&setTimeout(C,n),{dismiss:C,el:r}}function wa(t,e){if(e.key!=="Tab")return;let s=Array.from(t.querySelectorAll("button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));if(!s.length)return;let n=s[0],a=s[s.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),a.focus()):!e.shiftKey&&document.activeElement===a&&(e.preventDefault(),n.focus())}function Se(t={}){return new Promise(e=>{let s=document.activeElement,n=document.createElement("div");n.className="fb-confirm-backdrop";let a=document.createElement("div");a.className=`fb-confirm${t.danger?" fb-danger":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.tabIndex=-1;let r=`fb-confirm-title-${Date.now().toString(36)}`;a.setAttribute("aria-labelledby",r);let l=document.createElement("h3");l.id=r,l.className="fb-confirm-title",l.textContent=String(t.title??"\u786E\u8BA4\u64CD\u4F5C");let $=document.createElement("div");if($.className="fb-confirm-body",t.message){let I=document.createElement("p");I.textContent=String(t.message),$.appendChild(I)}let w=document.createElement("div");w.className="fb-confirm-actions";let P=document.createElement("button");P.type="button",P.className="fb-confirm-btn",P.textContent=String(t.cancelLabel??"\u53D6\u6D88");let C=document.createElement("button");C.type="button",C.className="fb-confirm-btn fb-confirm-primary",C.textContent=String(t.confirmLabel??"\u786E\u8BA4"),w.append(P,C),a.append(l,$,w),n.appendChild(a),document.body.appendChild(n),document.body.classList.add("fb-lock-scroll");let N=!1,y=I=>{N||(N=!0,document.removeEventListener("keydown",k,!0),n.classList.add("fb-closing"),setTimeout(()=>{n.remove(),document.body.classList.remove("fb-lock-scroll"),s&&s.isConnected&&typeof s.focus=="function"&&s.focus()},200),e(I))},k=I=>{if(I.key==="Escape"){I.preventDefault(),y(!1);return}wa(a,I)};P.addEventListener("click",()=>y(!1)),C.addEventListener("click",()=>y(!0)),n.addEventListener("mousedown",I=>{I.target===n&&y(!1)}),document.addEventListener("keydown",k,!0),requestAnimationFrame(()=>{n.classList.add("fb-open"),C.focus()})})}function ka(t={}){return new Promise(e=>{let s=document.activeElement,n=document.createElement("div");n.className="fb-confirm-backdrop";let a=document.createElement("div");a.className="fb-confirm",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.tabIndex=-1;let r=`fb-prompt-title-${Date.now().toString(36)}`;a.setAttribute("aria-labelledby",r);let l=document.createElement("h3");l.id=r,l.className="fb-confirm-title",l.textContent=String(t.title??"\u8F93\u5165");let $=document.createElement("div");if($.className="fb-confirm-body",t.message){let m=document.createElement("p");m.textContent=String(t.message),$.appendChild(m)}let w=document.createElement("input");w.type=String(t.inputType||"text"),w.className="fb-prompt-input",w.placeholder=String(t.placeholder||""),w.value=String(t.defaultValue??""),w.setAttribute("aria-label",String(t.title??"\u8F93\u5165"));let P=document.createElement("div");P.className="fb-confirm-actions";let C=document.createElement("button");C.type="button",C.className="fb-confirm-btn",C.textContent=String(t.cancelLabel??"\u53D6\u6D88");let N=document.createElement("button");N.type="button",N.className="fb-confirm-btn fb-confirm-primary",N.textContent=String(t.confirmLabel??"\u4FDD\u5B58"),P.append(C,N),a.append(l,$,w,P),n.appendChild(a),document.body.appendChild(n),document.body.classList.add("fb-lock-scroll");let y=!1,k=m=>{y||(y=!0,document.removeEventListener("keydown",A,!0),n.classList.add("fb-closing"),setTimeout(()=>{n.remove(),document.body.classList.remove("fb-lock-scroll"),s&&s.isConnected&&typeof s.focus=="function"&&s.focus()},200),e(m))},I=()=>k(w.value),A=m=>{if(m.key==="Escape"){m.preventDefault(),k(null);return}if(m.key==="Enter"&&(m.target===w||m.target===N)){m.preventDefault(),I();return}wa(a,m)};C.addEventListener("click",()=>k(null)),N.addEventListener("click",I),n.addEventListener("mousedown",m=>{m.target===n&&k(null)}),document.addEventListener("keydown",A,!0),requestAnimationFrame(()=>{n.classList.add("fb-open"),w.focus(),w.select()})})}function Be(t){let e=String(t||"new").toLowerCase();return e==="active"||e==="success"||e==="stable"?"\u53EF\u7528":e==="partial"?"\u90E8\u5206\u6210\u529F":e==="queued"?"\u6392\u961F\u4E2D":e==="running"?"\u6267\u884C\u4E2D":e==="disabled"?"\u5DF2\u505C\u7528":e==="exhausted"?"\u5DF2\u7528\u5C3D":e==="degraded"?"\u964D\u7EA7":e==="failed"?"\u5F02\u5E38":e==="expired"?"\u5DF2\u8FC7\u671F":e==="draft"?"\u8349\u7A3F":"\u5F85\u521D\u59CB\u5316"}function Ge(t){let e=String(t||"new").toLowerCase();return e==="active"||e==="success"||e==="stable"?"badge badge-active":e==="partial"||e==="queued"||e==="running"?"badge badge-running":e==="degraded"||e==="failed"||e==="attention"||e==="expired"||e==="disabled"||e==="exhausted"?"badge badge-degraded":"badge badge-new"}function gs(t){let e=String(t||"idle").toLowerCase();return e==="open"?"\u5DF2\u8FDE\u63A5":e==="starting"||e==="connecting"?"\u5EFA\u7ACB\u4E2D":e==="closed"?"\u5DF2\u5173\u95ED":e==="failed"?"\u8FDE\u63A5\u5931\u8D25":"\u672A\u8FDE\u63A5"}function vs(t){let e=String(t||"idle").toLowerCase();return e==="open"?"badge badge-active":e==="starting"||e==="connecting"?"badge badge-running":e==="failed"?"badge badge-degraded":"badge badge-new"}function Re(t){let e=new Date(t);if(Number.isNaN(e.getTime()))return"-";let s=e.getTime()-Date.now(),n=s>0,a=Math.max(1,Math.round(Math.abs(s)/6e4));if(a<60)return`${a} \u5206\u949F${n?"\u540E":"\u524D"}`;let r=Math.round(a/60);return r<24?`${r} \u5C0F\u65F6${n?"\u540E":"\u524D"}`:`${Math.round(r/24)} \u5929${n?"\u540E":"\u524D"}`}function gt(t){if(!t)return"-";let e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleDateString("zh-CN")}function Ea(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return t;let e=new Date(t);return Number.isNaN(e.getTime())?"":e.toISOString().slice(0,10)}function Qs(t){return t?"\u81EA\u52A8\u7EED\u8D39":"\u624B\u52A8\u7EED\u8D39"}function Xs(t,e){return t==null&&e==null?"-":t==null?`${e} GB`:e==null?`${t} GB`:`${t} / ${e} GB`}function ft(t){if(!t)return"disabled";let e=String(t.status||"active").toLowerCase();if(e==="disabled"||e==="exhausted")return e;if(t.expires_at){let s=new Date(t.expires_at).getTime();if(!Number.isNaN(s)&&Date.now()>s)return"expired"}return Number.isFinite(t.max_uses)&&t.max_uses!==null&&Number(t.uses||0)>=Number(t.max_uses)?"exhausted":e||"active"}function Ia(t){return[...t].sort((e,s)=>{let n=ft(e),a=ft(s);if(n!==a){if(n==="active")return-1;if(a==="active")return 1}return String(s.created_at||"").localeCompare(String(e.created_at||""))})}function vt(t){return String(t||"").trim().replace(/\/+$/,"")}function La(t){return`'${String(t||"").replace(/'/g,`'"'"'`)}'`}function Pa(t){let e=Number(t?.uses||0);return Number.isFinite(t?.max_uses)&&t.max_uses!==null?`${e} / ${t.max_uses}`:`${e}`}function Zs(t){let e=String(t||"");return e.length<=10?e||"-":`${e.slice(0,5)}\u2022\u2022\u2022\u2022${e.slice(-4)}`}function xe(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Na(t){return t==="script"?"\u811A\u672C":"\u547D\u4EE4"}function kt(t){if(!t)return"-";let e=new Date(t);return Number.isNaN(e.getTime())?"-":e.toLocaleString("zh-CN",{hour12:!1})}function en(t){if(Array.isArray(t))return t.map(e=>String(e??"")).join(`
`);if(typeof t=="string")return t;if(t==null)return"";if(typeof t=="object")try{return JSON.stringify(t,null,2)}catch{return String(t)}return String(t)}function Ta(t){if(!t)return null;let s=new Date(t).getTime();return Number.isNaN(s)?null:s}function tn(t,e=null,s=null){if(!t||typeof t!="object")return null;let n=[t.duration_ms,t.durationMs];for(let $ of n){let w=Number($);if(Number.isFinite(w)&&w>=0)return w}let a=Number(t.duration_seconds);if(Number.isFinite(a)&&a>=0)return Math.round(a*1e3);let r=Ta(t.started_at||t.created_at||e),l=Ta(t.finished_at||s);return r!=null&&l!=null&&l>r?l-r:null}function sn(t){let e=Number(t);if(!Number.isFinite(e)||e<0)return"\u672A\u56DE\u4F20";if(e<1e3)return`${Math.max(1,Math.round(e))} ms`;if(e<6e4){let a=e/1e3;return`${a>=10?a.toFixed(0):a.toFixed(1)} \u79D2`}let s=Math.floor(e/6e4),n=Math.round(e%6e4/1e3);return n===0?`${s} \u5206\u949F`:`${s} \u5206 ${n} \u79D2`}function ul(t){let e=en(t);if(!e)return null;let s=e.match(/(?:exit(?:[_\s-]?code)?|退出码)\s*[=:：]?\s*(-?\d+)/i);if(!s)return null;let n=Number(s[1]);return Number.isFinite(n)?n:null}function pl(t){if(!t||typeof t!="object")return null;let e=[t.exit_code,t.exitCode];for(let s of e)if(!(s==null||s==="")){if(typeof s=="number"&&Number.isFinite(s))return s;if(typeof s=="string"){let n=s.trim();if(!n)continue;let a=Number(n);return Number.isFinite(a)?a:n}return String(s)}return ul(t.output)}function nn(t){let e=pl(t);return e!=null&&e!==""?String(e):String(t?.status||"").toLowerCase()==="running"?"\u6267\u884C\u4E2D":"\u672A\u56DE\u4F20"}function fs(t,e=null){let s=l=>{if(!l)return null;if(typeof l=="string"){let $=l.trim();return $?$==="ssh-relay"?"SSH \u7ECF\u8DF3\u677F":$==="ssh-proxy"?"SSH \u7ECF\u4EE3\u7406":$==="ssh-relay-tcp-forward"?"SSH \u7ECF\u8DF3\u677F / TCP \u8F6C\u53D1":$==="ssh-relay-exec-nc"?"SSH \u7ECF\u8DF3\u677F / NC \u6865\u63A5":$==="ssh-direct"?"SSH \u76F4\u8FDE":$:null}if(typeof l=="object"){if(l.label)return String(l.label);if(l.kind)return s(l.kind)}return null},n=s(t?.transport_label)||s(t?.transport)||s(t?.transport_kind);if(n)return n;let a=s(e?.transport_label)||s(e?.transport)||s(e?.transport_kind);if(a)return a;let r=t?.management_access_mode||t?.requested_management_access_mode||t?.access_mode;return r==="relay"?t?.transport_label?String(t.transport_label):t?.transport_kind==="ssh-proxy"?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":r==="direct"?"SSH \u76F4\u8FDE":"\u672A\u56DE\u4F20"}function Aa(t){if(!t)return"\u672A\u56DE\u4F20";let e=new Set;if(Array.isArray(t.targets))for(let n of t.targets){let a=fs(n,t);a&&a!=="\u672A\u56DE\u4F20"&&e.add(a)}if(e.size===0)return fs(null,t);let s=[...e];return s.length<=2?s.join(" / "):`${s.slice(0,2).join(" / ")} \u7B49 ${s.length} \u79CD`}function Ma(t){if(!t||!Array.isArray(t.targets)||t.targets.length===0)return"\u672A\u56DE\u4F20";let e=t.targets.map(n=>nn(n)).filter(n=>n&&n!=="\u672A\u56DE\u4F20");if(e.length===0)return"\u672A\u56DE\u4F20";let s=[...new Set(e)];return s.length<=3?s.join(" / "):`${s.slice(0,3).join(" / ")}...`}function Tt(t){if(!t)return null;let e=new Date(t).getTime()-Date.now();return Number.isNaN(e)?null:Math.ceil(e/(1e3*60*60*24))}function an(t){if(t===""||t==null)return null;let e=Number(t);return Number.isFinite(e)?e:null}var Ca={success:"\u5165\u53E3\u53EF\u8FBE\u5DF2\u9A8C\u8BC1",partial:"\u5165\u53E3\u53EF\u8FBE\u90E8\u5206\u901A\u8FC7",failed:"\u5165\u53E3\u53EF\u8FBE\u672A\u901A\u8FC7",skipped:"\u5165\u53E3\u53EF\u8FBE\u672A\u590D\u68C0"};function ys(t){let e=t?.summary&&typeof t.summary=="object"?t.summary:{},s=String(e.reachability_status??t?.verification?.reachability_status??"").toLowerCase();if(!Object.prototype.hasOwnProperty.call(Ca,s))return null;let n=Array.isArray(e.reachability_failures)?e.reachability_failures:[],a=[...new Set(n.map(P=>P?.node_id).filter(Boolean))],r=[...new Set(n.map(P=>P?.reason_code).filter(Boolean))],l=r.length?`\uFF08${r.slice(0,3).join(" / ")}${r.length>3?` \u7B49 ${r.length} \u7C7B`:""}\uFF09`:"",$=a.length?`${a.length} \u53F0\u8282\u70B9`:"\u90E8\u5206\u8282\u70B9",w="";return s==="failed"?w=`\u914D\u7F6E\u5DF2\u751F\u6548\uFF0C\u4F46 ${$}\u7684\u4E1A\u52A1\u5165\u53E3\u6CA1\u8FDE\u901A${l}\u3002\u5982\u679C\u662F NAT / LXC \u5C0F\u9E21\uFF0C\u8BF7\u5148\u5230\u670D\u52A1\u5546\u9762\u677F\u786E\u8BA4\u516C\u7F51\u7AEF\u53E3\u5DF2\u6620\u5C04\u5230\u8282\u70B9\u5185\u90E8\u76D1\u542C\u7AEF\u53E3\uFF1B\u4E5F\u53EF\u80FD\u662F\u7AEF\u53E3\u672A\u653E\u884C\u3001\u8282\u70B9\u9632\u706B\u5899\u6216\u63A7\u5236\u9762\u51FA\u53E3\u88AB\u98CE\u63A7\uFF0C\u4E0D\u4E00\u5B9A\u662F\u914D\u7F6E\u95EE\u9898\u3002`:s==="partial"?w=`${$}\u7684\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE\u590D\u68C0\u672A\u786E\u8BA4${l}\uFF0C\u5176\u4F59\u8282\u70B9\u5DF2\u901A\u8FC7\u3002`:s==="skipped"&&(w="\u672C\u6B21\u590D\u68C0\u6CA1\u6709\u8986\u76D6\u4E1A\u52A1\u7AEF\u53E3\uFF0C\u300C\u53EF\u7528\u300D\u53EA\u8868\u793A\u914D\u7F6E\u5DF2\u5728\u8282\u70B9\u751F\u6548\u3002"),{detail:w,label:Ca[s],nodeIds:a,reasonCodes:r,status:s,warn:s==="failed"||s==="partial"}}function Ba(t,e=null){let s=Number(t);return Number.isInteger(s)&&s>0&&s<=65535?s:e}function Qe(t){return t?.networking?.access_mode||"direct"}function ml(t){return t?.management?.access_mode||"direct"}function fl(t){return!!t?.management?.proxy_host}function jt(t){return t==="relay"?"\u7ECF\u4E2D\u8F6C":"\u76F4\u8FDE"}function rn(t,e=null){let s=e??(t&&typeof t=="object"?t:null);return(s?ml(s):t)==="relay"?fl(s)?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE"}function Le(t){return t?.facts?.hostname||t?.id||"\u672A\u547D\u540D\u8282\u70B9"}function Ra(t){let e=Number(t);if(!Number.isFinite(e)||e<=0)return null;if(e>=1024){let s=e/1024;return`${Number.isInteger(s)?String(s):s.toFixed(1).replace(/\.0$/,"")}G`}return`${e}M`}function Oa(t){let e=Number(t);return!Number.isFinite(e)||e<=0?null:`${Number.isInteger(e)?String(e):e.toFixed(1).replace(/\.0$/,"")}G`}function Ft(t){let e=Number(t?.facts?.cpu_cores),s=Number.isFinite(e)&&e>0?`${e}C`:null,n=Ra(t?.facts?.memory_mb),a=Oa(t?.facts?.disk_gb),r=[s,n,a].filter(Boolean);return r.length>0?r.join(" / "):"-"}function Da(t){let e=Number(t?.facts?.cpu_cores),s=Ra(t?.facts?.memory_mb),n=Oa(t?.facts?.disk_gb);return[{label:"CPU",short:Number.isFinite(e)&&e>0?`${e}C`:"-",value:Number.isFinite(e)&&e>0?`${e} \u6838`:"-"},{label:"\u5185\u5B58",short:s||"-",value:s?s.replace("G"," GB").replace("M"," MB"):"-"},{label:"\u78C1\u76D8",short:n||"-",value:n?`${n.replace("G"," GB")} \u7CFB\u7EDF\u76D8`:"-"}]}function Ha(t){let e=[[t?.facts?.os_name,t?.facts?.os_version].filter(Boolean).join(" "),t?.facts?.arch||null].filter(Boolean);return e.length>0?e.join(" \xB7 "):"\u7CFB\u7EDF\u4FE1\u606F\u5F85\u8865\u5145"}function qt(t){let e=Ba(t?.management?.ssh_port??t?.facts?.ssh_port,22);return String(e)}function Ua(t){let e=String(t||"").trim().toLowerCase();return e?e==="cip.cc"?"cip.cc \u63A2\u6D4B":e==="ipify"?"ipify \u63A2\u6D4B":e==="request-peer"?"\u63A7\u5236\u9762\u8BF7\u6C42\u6E90":e==="manual_override"?"\u624B\u5DE5\u8986\u76D6":e==="manual"?"\u624B\u5DE5\u6307\u5B9A":t:"-"}function ja(t){let e=String(t||"").trim();return e?!e.includes(":")||e.length<=18?e:`${e.slice(0,9)}\u2026${e.slice(-6)}`:"-"}function on(t){return!Array.isArray(t)||t.length===0?null:t.find(e=>e.family==="IPv4")||t[0]}function hs(t){let e=t?.facts||{};return[{family:"IPv4",short:"v4",address:e.public_ipv4||null,location:e.public_ipv4_location||null,owner:e.public_ipv4_owner||null,source:e.public_ipv4_source||null},{family:"IPv6",short:"v6",address:e.public_ipv6||null,location:e.public_ipv6_location||null,owner:e.public_ipv6_owner||null,source:e.public_ipv6_source||null}].filter(s=>s.address)}function Fa(t){let e=hs(t);return e.length===0?t?.facts?.private_ipv4?"\u4EC5\u68C0\u6D4B\u5230\u5185\u7F51\u5730\u5740":"\u672A\u63A2\u6D4B\u5230\u516C\u7F51\u5730\u5740":e.map(s=>{let n=[s.location,s.owner].filter(Boolean);return n.length>0?`${s.family} \xB7 ${n.join(" / ")}`:`${s.family} \xB7 \u672A\u8BC6\u522B`}).join("\uFF1B")}function qa(t){return t==null?"\u5F85\u8865\u5145":t<0?`\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u65E5\u5230\u671F":`${t} \u5929`}function za(t){return t==null?"blue":t<0?"red":t<=7?"yellow":"green"}function Ga(t={}){let{documentRef:e=document,windowRef:s=window}=t;function n(w,P){if(!w)return;let C=w.closest("td, th"),N=w.closest("tr"),y=w.closest(".table-shell");C&&C.classList.toggle("cell-hover-host-active",P),N&&N.classList.toggle("cell-hover-row-active",P),y&&y.classList.toggle("cell-hover-shell-active",P)}function a(w){let P=w.closest(".table-shell");if(!P)return{top:12,right:s.innerWidth-12,bottom:s.innerHeight-12,left:12};let C=P.getBoundingClientRect();return{top:Math.max(C.top+8,12),right:Math.min(C.right-8,s.innerWidth-12),bottom:Math.min(C.bottom-8,s.innerHeight-12),left:Math.max(C.left+8,12)}}function r(w){if(!w)return;let P=w.querySelector(".cell-hover-panel");if(!P)return;let C=w.getBoundingClientRect(),N=a(w),y=Math.max(Math.min(Math.floor(N.right-N.left),320),220),k=Math.min(Math.max(P.offsetWidth,P.scrollWidth,0),y),I=Math.max(P.offsetHeight,P.scrollHeight,0),A=N.bottom-(C.bottom+8),m=C.top-8-N.top,h=A>=I||A>=m?"bottom":"top",R=Math.max(h==="bottom"?A:m,140),G=C.left+k>N.right,W=C.right-k>=N.left;w.dataset.panelPlacement=h,w.dataset.panelAlign=G&&W?"right":"left",w.style.setProperty("--cell-hover-max-height",`${Math.max(Math.min(Math.floor(R),360),140)}px`),w.style.setProperty("--cell-hover-max-width",`${y}px`),P.scrollTop=0}function l(w){if(!w||w.dataset.hoverPanelBound==="1")return;let P=()=>{n(w,!0),r(w)},C=N=>{let y=N?.relatedTarget;y&&w.contains(y)||n(w,!1)};w.dataset.hoverPanelBound="1",w.addEventListener("mouseenter",P),w.addEventListener("focusin",P),w.addEventListener("mouseleave",C),w.addEventListener("focusout",C)}function $(w=e){w.querySelectorAll(".cell-hover-card").forEach(l)}return{applyHoverPanelPlacement:r,setupHoverPanels:$}}function ln(t){return t?.probe_type==="full_stack"?"\u7EFC\u5408\u5DE1\u68C0":t?.probe_type==="ssh_auth"?"SSH \u63A5\u7BA1\u63A2\u6D4B":t?.probe_type==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3\u63A2\u6D4B":t?.probe_type==="relay_upstream_tcp"?"\u5165\u53E3\u4E0A\u6E38\u63A2\u6D4B":t?.probe_type==="tcp_ssh"?"SSH TCP \u7AEF\u53E3":t?.probe_type||"\u63A2\u6D4B"}function Xe(t){return String(t||"").trim().toLowerCase()}function ke(t){let e=Xe(t);return e?e==="ssh_control_ready"?"\u5DF2\u9A8C\u8BC1 SSH \u63A5\u7BA1":e==="business_route_ready"?"\u4E1A\u52A1\u94FE\u8DEF\u5DF2\u5C31\u7EEA":e==="business_entry_ready"?"\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE":e==="relay_upstream_ready"?"\u5165\u53E3\u4E0A\u6E38\u53EF\u8FBE":e==="management_only_ready"?"\u7BA1\u7406\u94FE\u8DEF\u5DF2\u5C31\u7EEA":e==="platform_ssh_key_missing"?"\u5E73\u53F0\u672A\u914D\u7F6E SSH \u79C1\u94A5":e==="platform_ssh_key_invalid"?"\u5E73\u53F0 SSH \u79C1\u94A5\u4E0D\u53EF\u7528":e==="probe_target_missing"?"\u7F3A\u5C11\u53EF\u63A2\u6D4B\u5730\u5740":e==="business_route_unpublished"?"\u5C1A\u65E0\u5DF2\u53D1\u5E03\u4E1A\u52A1\u7EBF\u8DEF":e==="business_entry_target_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u5730\u5740":e==="business_entry_port_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3":e==="entry_endpoint_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u5730\u5740":e==="entry_port_missing"?"\u7F3A\u5C11\u4E1A\u52A1\u5165\u53E3\u7AEF\u53E3":e==="entry_node_missing"?"\u7F3A\u5C11\u5165\u53E3\u8282\u70B9":e==="relay_not_applicable"?"\u5F53\u524D\u7EBF\u8DEF\u65E0\u9700\u4E2D\u8F6C\u63A2\u6D4B":e==="relay_upstream_missing"?"\u7F3A\u5C11\u5165\u53E3\u5230\u843D\u5730\u4E0A\u6E38\u5730\u5740":e==="relay_probe_tool_missing"?"\u5165\u53E3\u673A\u7F3A\u5C11 TCP \u63A2\u6D4B\u5DE5\u5177":e==="relay_upstream_timeout"?"\u5165\u53E3\u5230\u4E0A\u6E38\u94FE\u8DEF\u8D85\u65F6":e==="relay_upstream_probe_failed"?"\u5165\u53E3\u5230\u4E0A\u6E38\u63A2\u6D4B\u5931\u8D25":e==="relay_tcp_forwarding_disabled"?"\u8DF3\u677F\u7981\u7528\u4E86 TCP \u8F6C\u53D1":e==="relay_exec_bridge_missing"?"\u8DF3\u677F\u7F3A\u5C11 NC \u6865\u63A5\u80FD\u529B":e==="relay_target_unreachable_from_jump"?"\u8DF3\u677F\u5230\u76EE\u6807 SSH \u7AEF\u53E3\u4E0D\u901A":e==="relay_jump_auth_failed"?"\u5E73\u53F0\u65E0\u6CD5\u767B\u5F55\u8DF3\u677F":e==="relay_jump_probe_failed"?"\u8DF3\u677F\u80FD\u529B\u9884\u68C0\u5931\u8D25":e==="relay_tcp_forward_probe_failed"?"\u8DF3\u677F TCP \u8F6C\u53D1\u9884\u68C0\u5931\u8D25":e==="tcp_only_requested"?"\u4EC5\u6267\u884C TCP \u63A2\u6D4B":e==="tcp_only_success"?"TCP \u5DF2\u8FDE\u901A":e==="tcp_unreachable"?"TCP \u672A\u8FDE\u901A":e==="tcp_connection_refused"||e==="econnrefused"?"\u7AEF\u53E3\u62D2\u7EDD":e==="tcp_timeout"?"TCP \u8D85\u65F6":e==="tcp_host_unreachable"||e==="ehostunreach"?"\u4E3B\u673A\u4E0D\u53EF\u8FBE":e==="tcp_network_unreachable"||e==="enetunreach"?"\u7F51\u7EDC\u4E0D\u53EF\u8FBE":e==="tcp_connection_reset"||e==="econnreset"?"\u8FDE\u63A5\u88AB\u91CD\u7F6E":e==="ssh_permission_denied"?"SSH \u516C\u94A5\u8BA4\u8BC1\u5931\u8D25":e==="ssh_timeout"?"SSH \u63E1\u624B\u8D85\u65F6":e==="ssh_connection_refused"?"SSH \u8FDE\u63A5\u88AB\u62D2\u7EDD":e==="ssh_no_route"?"SSH \u8DEF\u7531\u4E0D\u53EF\u8FBE":e==="ssh_dns_failed"?"SSH \u76EE\u6807\u89E3\u6790\u5931\u8D25":e==="ssh_host_key_failed"?"SSH \u4E3B\u673A\u6821\u9A8C\u5931\u8D25":e==="ssh_connection_closed"?"SSH \u8FDE\u63A5\u88AB\u8FDC\u7AEF\u5173\u95ED":e==="ssh_handshake_failed"?"SSH \u63E1\u624B\u5931\u8D25":e==="ssh_probe_failed"?"SSH \u63A2\u6D4B\u5931\u8D25":t||"\u672A\u77E5\u72B6\u6001":"\u672A\u77E5\u72B6\u6001"}function Ct(t){return t===!1}function gl(t){let e=zt(t);return e?` \xB7 ${e}`:""}function Et(t){return t?.stages?.management_tcp||t?.stages?.tcp||null}function bs(t){return t?.stages?.business_entry_tcp||null}function _s(t){return t?.stages?.relay_upstream_tcp||null}function Va(t){let e=Xe(t);return e?e==="management_tcp"?"\u7BA1\u7406\u94FE\u8DEF TCP \u9884\u68C0":e==="management_ssh_e2e"?"\u7BA1\u7406\u94FE\u8DEF SSH \u7AEF\u5230\u7AEF":e==="ssh_auth"?"SSH \u8BA4\u8BC1":e==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3 TCP":e==="relay_upstream_tcp"?"\u5165\u53E3\u5230\u4E0A\u6E38 TCP":e==="relay_direct_tcp_skipped"?"\u4E2D\u8F6C\u76F4\u8FDE\u9884\u68C0":t:""}function nt(t){return t?.stages?.ssh||null}function vl(t){let e=Xe(t);return e==="management_tcp"?"\u7BA1\u7406 TCP":e==="management_ssh_e2e"?"SSH \u7AEF\u5230\u7AEF":e==="business_entry_tcp"?"\u4E1A\u52A1\u5165\u53E3":e==="relay_upstream_tcp"?"\u5165\u53E3\u4E0A\u6E38":"\u63A2\u6D4B"}function yl(t){return t?.latency_source?t.latency_source:t?.probe_type==="business_entry_tcp"?"business_entry_tcp":t?.probe_type==="relay_upstream_tcp"?"relay_upstream_tcp":t?.probe_type==="ssh_auth"&&nt(t)?.latency_ms!=null?"management_ssh_e2e":bs(t)?.latency_ms!=null?"business_entry_tcp":_s(t)?.latency_ms!=null?"relay_upstream_tcp":nt(t)?.latency_ms!=null?"management_ssh_e2e":Et(t)?.latency_ms!=null?"management_tcp":null}function zt(t){return t?.latency_ms==null?"":`${vl(yl(t))} ${t.latency_ms}ms`}function Ka(t){if(!t)return"\u5C1A\u672A\u63A2\u6D4B";let e=Et(t),s=nt(t),n=e?.latency_ms!=null?{latency_ms:e.latency_ms,latency_source:"management_tcp"}:s?.latency_ms!=null?{latency_ms:s.latency_ms,latency_source:"management_ssh_e2e"}:null;return Gt(n?{...t,...n}:t)}function $s(t){if(!t)return"";let e=[],s=Et(t),n=nt(t),a=bs(t),r=_s(t);return s?.latency_ms!=null&&e.push(`\u7BA1\u7406 TCP ${s.latency_ms}ms`),n?.latency_ms!=null&&e.push(`SSH \u7AEF\u5230\u7AEF ${n.latency_ms}ms`),a?.latency_ms!=null&&e.push(`\u4E1A\u52A1\u5165\u53E3 ${a.latency_ms}ms`),r?.latency_ms!=null&&e.push(`\u5165\u53E3\u4E0A\u6E38 ${r.latency_ms}ms`),e.join(" / ")}function hl(t){let e=Et(t),s=nt(t),n=Xe(s?.skipped_reason||s?.error_message||t?.reason_code||t?.error_message);return e?.success?t?.control_ready?"\u7BA1\u7406 SSH \u5DF2\u901A":s?.attempted&&!s.success?`\u7BA1\u7406 ${ke(s.error_message)}`:n==="platform_ssh_key_missing"?"\u7BA1\u7406\u5F85\u914D\u79C1\u94A5":n==="platform_ssh_key_invalid"?"\u7BA1\u7406\u79C1\u94A5\u5F02\u5E38":"\u7BA1\u7406 TCP \u5DF2\u901A":`\u7BA1\u7406 ${ke(e?.error_message||t?.error_message)}`}function Gt(t){if(!t)return"\u5C1A\u672A\u63A2\u6D4B";let e=gl(t);if(t.probe_type==="full_stack"){let a=[t.control_ready?"\u7BA1\u7406\u5DF2\u901A":"\u7BA1\u7406\u5F02\u5E38"];return t.business_ready===!0?a.push("\u5165\u53E3\u5DF2\u901A"):Ct(t.business_ready)&&a.push("\u5165\u53E3\u5F02\u5E38"),t.relay_upstream_ready===!0?a.push("\u4E0A\u6E38\u5DF2\u901A"):Ct(t.relay_upstream_ready)&&a.push("\u4E0A\u6E38\u5F02\u5E38"),`${a.join(" / ")}${e}`}if(t.probe_type==="business_entry_tcp")return t.success?`\u5165\u53E3\u5DF2\u901A${e}`:e?`${ke(t.reason_code||t.error_message)}${e}`:ke(t.reason_code||t.error_message);if(t.probe_type==="relay_upstream_tcp")return t.success?`\u4E0A\u6E38\u5DF2\u901A${e}`:e?`${ke(t.reason_code||t.error_message)}${e}`:ke(t.reason_code||t.error_message);if(t.control_ready){let a=zt(t);return a?`\u53EF\u63A5\u7BA1 \xB7 ${a}`:"\u53EF\u63A5\u7BA1"}let s=Xe(t.reason_code||t.error_message);if(!t.success){let a=zt(t);return a?`${ke(s)} \xB7 ${a}`:ke(s)}if(["platform_ssh_key_missing","platform_ssh_key_invalid","tcp_only_success","tcp_only_requested"].includes(s)){let a=zt(t);return a?`TCP \u5DF2\u901A \xB7 ${a}`:"TCP \u5DF2\u901A"}let n=zt(t);return n?`\u5DF2\u8FDE\u901A \xB7 ${n}`:"\u5DF2\u8FDE\u901A"}function dn(t){if(!t)return"\u7B49\u5F85\u9996\u6B21\u63A2\u6D4B";if(t.summary){let e=$s(t);return e?`${t.summary} \u5206\u6BB5\u5EF6\u8FDF\uFF1A${e}\u3002`:t.summary}return t.success?t.probe_type==="full_stack"?"\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u4E0E relay \u4E0A\u6E38\u5747\u5DF2\u5B8C\u6210\u672C\u8F6E\u63A2\u6D4B\u3002":t.probe_type==="business_entry_tcp"?"\u5E73\u53F0\u5DF2\u786E\u8BA4\u5F53\u524D\u4E1A\u52A1\u5165\u53E3\u53EF\u8FBE\u3002":t.probe_type==="relay_upstream_tcp"?"\u5E73\u53F0\u5DF2\u786E\u8BA4\u5165\u53E3\u8282\u70B9\u5230\u843D\u5730\u4E0A\u6E38\u94FE\u8DEF\u53EF\u8FBE\u3002":t.control_ready?"\u5E73\u53F0\u5DF2\u9A8C\u8BC1 SSH \u63A5\u7BA1\u80FD\u529B\u3002":"\u5E73\u53F0\u5DF2\u786E\u8BA4 TCP \u8FDE\u901A\u6027\u3002":`\u63A2\u6D4B\u5931\u8D25\uFF1A${ke(t.reason_code||t.error_message)}\u3002`}function cn(t){if(!t)return"\u5F85\u9A8C\u8BC1";if(t.probe_type==="full_stack"){let a=Xe(t.access_mode)==="relay";if(t.control_ready&&t.business_ready===!0&&(!a||t.relay_upstream_ready===!0))return"\u5168\u94FE\u8DEF\u5C31\u7EEA";if(Ct(t.business_ready))return"\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38";if(Ct(t.relay_upstream_ready))return"\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38";if(t.control_ready)return"\u5DF2\u9A8C\u8BC1\u63A5\u7BA1"}if(t.probe_type==="business_entry_tcp")return t.success?"\u5165\u53E3\u53EF\u8FBE":"\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38";if(t.probe_type==="relay_upstream_tcp")return t.success?"\u4E0A\u6E38\u53EF\u8FBE":"\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38";let e=Et(t),s=nt(t),n=Xe(s?.skipped_reason||t.reason_code||t.error_message);return t.control_ready?"\u5DF2\u9A8C\u8BC1\u63A5\u7BA1":s?.attempted&&!s.success?"\u63A5\u7BA1\u5931\u8D25":e?.success?n==="platform_ssh_key_missing"?"\u5F85\u914D\u79C1\u94A5":n==="platform_ssh_key_invalid"?"\u79C1\u94A5\u5F02\u5E38":"\u4EC5\u7BA1\u7406 TCP":"\u672A\u901A\u8FC7"}function un(t){if(!t)return"\u5F85\u9996\u6B21\u63A2\u6D4B";if(t.probe_type==="full_stack"){let n=bs(t),a=_s(t),r=[hl(t)];return t.business_ready===!0?r.push("\u5165\u53E3\u5DF2\u901A"):Ct(t.business_ready)&&r.push(`\u5165\u53E3 ${ke(n?.error_message||t.reason_code)}`),t.relay_upstream_ready===!0?r.push("\u4E0A\u6E38\u5DF2\u901A"):Ct(t.relay_upstream_ready)&&r.push(`\u4E0A\u6E38 ${ke(a?.error_message||t.reason_code)}`),r.join(" / ")}let e=Et(t),s=nt(t);if(t.probe_type==="business_entry_tcp"){let n=bs(t);return n?.success?"\u5165\u53E3 TCP \u5DF2\u901A":ke(n?.error_message||t.error_message)}if(t.probe_type==="relay_upstream_tcp"){let n=_s(t);return n?.success?"\u5165\u53E3\u5230\u4E0A\u6E38\u5DF2\u901A":ke(n?.error_message||t.error_message)}return e?.success?t.control_ready?"TCP \u5DF2\u901A / SSH \u53EF\u63A5\u7BA1":s?.attempted&&!s.success?`TCP \u5DF2\u901A / ${ke(s.error_message)}`:s?.skipped_reason&&!["tcp_only_requested","tcp_only_success"].includes(Xe(s.skipped_reason))?`TCP \u5DF2\u901A / ${ke(s.skipped_reason)}`:"TCP \u5DF2\u901A":ke(e?.error_message||t.error_message)}var Wa=[{key:"management",label:"\u7BA1\u7406\u94FE\u8DEF"},{key:"business",label:"\u4E1A\u52A1\u5165\u53E3"},{key:"relay_upstream",label:"\u5165\u53E3\u4E0A\u6E38"}],bl={ready:"\u901A",unreachable:"\u4E0D\u901A",not_applicable:"\u4E0D\u9002\u7528",unknown:"\u672A\u53D6\u8BC1"};function _l(t){return bl[String(t||"").toLowerCase()]||"\u672A\u53D6\u8BC1"}function Ja(t){let e=t?.layer_status,s=Wa.find(r=>r.key===e?.failed_layer);if(!s||s.key==="management")return"";let n=e[s.key]?.reason_code,a=n?ke(n):"";return a?`${s.label}\u4E0D\u901A \xB7 ${a}`:`${s.label}\u4E0D\u901A`}function Ss(t){let e=t?.layer_status;return e?Wa.map(s=>`${s.label} ${_l(e[s.key]?.state)}`).join(" / "):""}function pn(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ws(t){return String(t||"").trim().toLowerCase()}function pe({value:t,code:e,english:s,country:n,coord:a=null,aliases:r=[]}){let l=[...new Set([t,e,s,n,...r].map($=>String($||"").trim()).filter(Boolean))];return{value:t,code:e,english:s,country:n,coord:Array.isArray(a)&&a.length===2&&a.every($=>Number.isFinite(Number($)))?[Number(a[0]),Number(a[1])]:null,aliases:l,searchTokens:l.map($=>ws($))}}var $l=[pe({value:"\u4E2D\u56FD\u5927\u9646",code:"CN",english:"Mainland China",country:"\u4E2D\u56FD\u5927\u9646",coord:[103.82,35.72],aliases:["\u4E2D\u56FD","Mainland China","CN"]}),pe({value:"\u9999\u6E2F",code:"HK",english:"Hong Kong",country:"\u4E2D\u56FD\u9999\u6E2F",coord:[114.1694,22.3193],aliases:["HKG","HK","\u4E2D\u56FD\u9999\u6E2F","Hong Kong"]}),pe({value:"\u65E5\u672C",code:"JP",english:"Japan",country:"\u65E5\u672C",coord:[138.2529,36.2048],aliases:["Japan","JP","Tokyo","TYO","NRT","TOK","Narita","Osaka","OSA","\u4E1C\u4EAC","\u5927\u962A"]}),pe({value:"\u65B0\u52A0\u5761",code:"SG",english:"Singapore",country:"\u65B0\u52A0\u5761",coord:[103.8198,1.3521],aliases:["SIN","SG","Singapore"]}),pe({value:"\u9A6C\u6765\u897F\u4E9A",code:"MY",english:"Malaysia",country:"\u9A6C\u6765\u897F\u4E9A",coord:[101.9758,4.2105],aliases:["Malaysia","MY","Kuala Lumpur","KUL","\u5409\u9686\u5761"]}),pe({value:"\u8D8A\u5357",code:"VN",english:"Vietnam",country:"\u8D8A\u5357",coord:[108.2772,14.0583],aliases:["Vietnam","VN","Ho Chi Minh","SGN","HCMC","Hanoi","HAN","\u80E1\u5FD7\u660E","\u6CB3\u5185"]}),pe({value:"\u6CF0\u56FD",code:"TH",english:"Thailand",country:"\u6CF0\u56FD",coord:[100.9925,15.87],aliases:["Thailand","TH","Bangkok","BKK","\u66FC\u8C37"]}),pe({value:"\u5370\u5EA6\u5C3C\u897F\u4E9A",code:"ID",english:"Indonesia",country:"\u5370\u5EA6\u5C3C\u897F\u4E9A",coord:[113.9213,-.7893],aliases:["Indonesia","ID","Jakarta","CGK","\u96C5\u52A0\u8FBE"]}),pe({value:"\u83F2\u5F8B\u5BBE",code:"PH",english:"Philippines",country:"\u83F2\u5F8B\u5BBE",coord:[121.774,12.8797],aliases:["Philippines","PH","Manila","MNL","\u9A6C\u5C3C\u62C9"]}),pe({value:"\u97E9\u56FD",code:"KR",english:"South Korea",country:"\u97E9\u56FD",coord:[127.7669,35.9078],aliases:["South Korea","KR","Seoul","SEL","ICN","Incheon","\u9996\u5C14","\u9996\u5C14\u4EC1\u5DDD"]}),pe({value:"\u4E2D\u56FD\u53F0\u6E7E",code:"TW",english:"Taiwan",country:"\u4E2D\u56FD\u53F0\u6E7E",coord:[121,23.7],aliases:["Taiwan","TW","TPE","Taipei","\u53F0\u6E7E","\u53F0\u5317"]}),pe({value:"\u7F8E\u56FD",code:"US",english:"United States",country:"\u7F8E\u56FD",coord:[-98.5795,39.8283],aliases:["United States","US","Los Angeles","LAX","San Jose","SJC","Santa Clara","Seattle","SEA","New York","NYC","JFK","New Jersey","EWR","Washington","IAD","Chicago","ORD","Dallas","DFW","Atlanta","ATL","Miami","MIA","Boston","BOS","Denver","DEN","Phoenix","PHX","\u6D1B\u6749\u77F6","\u5723\u4F55\u585E","\u7845\u8C37","\u897F\u96C5\u56FE","\u7EBD\u7EA6","\u65B0\u6CFD\u897F","\u534E\u76DB\u987F","\u829D\u52A0\u54E5","\u8FBE\u62C9\u65AF","\u4E9A\u7279\u5170\u5927","\u8FC8\u963F\u5BC6","\u6CE2\u58EB\u987F","\u4E39\u4F5B","\u83F2\u5C3C\u514B\u65AF"]}),pe({value:"\u5FB7\u56FD",code:"DE",english:"Germany",country:"\u5FB7\u56FD",coord:[10.4515,51.1657],aliases:["Germany","DE","Frankfurt","FRA","Nuremberg","NBG","\u6CD5\u5170\u514B\u798F","\u7EBD\u4F26\u5821"]}),pe({value:"\u82AC\u5170",code:"FI",english:"Finland",country:"\u82AC\u5170",coord:[25.7482,61.9241],aliases:["Finland","FI","Helsinki","HEL","\u8D6B\u5C14\u8F9B\u57FA"]}),pe({value:"\u82F1\u56FD",code:"GB",english:"United Kingdom",country:"\u82F1\u56FD",coord:[-3.436,55.3781],aliases:["United Kingdom","UK","GB","London","LON","\u4F26\u6566"]}),pe({value:"\u8377\u5170",code:"NL",english:"Netherlands",country:"\u8377\u5170",coord:[5.2913,52.1326],aliases:["Netherlands","NL","Amsterdam","AMS","\u963F\u59C6\u65AF\u7279\u4E39"]}),pe({value:"\u6CD5\u56FD",code:"FR",english:"France",country:"\u6CD5\u56FD",coord:[2.2137,46.2276],aliases:["France","FR","Paris","PAR","\u5DF4\u9ECE"]}),pe({value:"\u6FB3\u5927\u5229\u4E9A",code:"AU",english:"Australia",country:"\u6FB3\u5927\u5229\u4E9A",coord:[133.7751,-25.2744],aliases:["Australia","AU","Sydney","SYD","\u6089\u5C3C"]}),pe({value:"\u52A0\u62FF\u5927",code:"CA",english:"Canada",country:"\u52A0\u62FF\u5927",coord:[-106.3468,56.1304],aliases:["Canada","CA","Toronto","YYZ","Vancouver","YVR","\u591A\u4F26\u591A","\u6E29\u54E5\u534E"]}),pe({value:"\u897F\u73ED\u7259",code:"ES",english:"Spain",country:"\u897F\u73ED\u7259",coord:[-3.7492,40.4637],aliases:["Spain","ES","Madrid","MAD","\u9A6C\u5FB7\u91CC"]}),pe({value:"\u610F\u5927\u5229",code:"IT",english:"Italy",country:"\u610F\u5927\u5229",coord:[12.5674,41.8719],aliases:["Italy","IT","Milan","MXP","Rome","ROM","\u7C73\u5170","\u7F57\u9A6C"]}),pe({value:"\u6CE2\u5170",code:"PL",english:"Poland",country:"\u6CE2\u5170",coord:[19.1451,51.9194],aliases:["Poland","PL","Warsaw","WAW","\u534E\u6C99"]}),pe({value:"\u745E\u5178",code:"SE",english:"Sweden",country:"\u745E\u5178",coord:[18.6435,60.1282],aliases:["Sweden","SE","Stockholm","ARN","\u65AF\u5FB7\u54E5\u5C14\u6469"]}),pe({value:"\u5370\u5EA6",code:"IN",english:"India",country:"\u5370\u5EA6",coord:[78.9629,20.5937],aliases:["India","IN","Mumbai","BOM","Delhi","DEL","\u5B5F\u4E70","\u5FB7\u91CC"]}),pe({value:"\u963F\u8054\u914B",code:"AE",english:"United Arab Emirates",country:"\u963F\u8054\u914B",coord:[53.8478,23.4241],aliases:["UAE","United Arab Emirates","AE","Dubai","DXB","\u8FEA\u62DC"]})],Sl=[pe({value:"\u4E2D\u56FD\u5927\u9646",code:"CN",english:"Mainland China",country:"\u4E2D\u56FD\u5927\u9646",coord:[103.82,35.72],aliases:["\u4E2D\u56FD","Mainland China"]}),pe({value:"\u9999\u6E2F",code:"HK",english:"Hong Kong",country:"\u4E2D\u56FD\u9999\u6E2F",coord:[114.1694,22.3193],aliases:["HKG","HK","\u4E2D\u56FD\u9999\u6E2F","Hong Kong"]}),pe({value:"\u53F0\u6E7E",code:"TW",english:"Taiwan",country:"\u4E2D\u56FD\u53F0\u6E7E",coord:[121,23.7],aliases:["\u4E2D\u56FD\u53F0\u6E7E","Taiwan","TPE"]}),pe({value:"\u65E5\u672C",code:"JP",english:"Japan",country:"\u65E5\u672C",coord:[138.2529,36.2048],aliases:["Japan"]}),pe({value:"\u97E9\u56FD",code:"KR",english:"South Korea",country:"\u97E9\u56FD",coord:[127.7669,35.9078],aliases:["South Korea"]}),pe({value:"\u65B0\u52A0\u5761",code:"SG",english:"Singapore",country:"\u65B0\u52A0\u5761",coord:[103.8198,1.3521],aliases:["Singapore"]}),pe({value:"\u9A6C\u6765\u897F\u4E9A",code:"MY",english:"Malaysia",country:"\u9A6C\u6765\u897F\u4E9A",coord:[101.9758,4.2105],aliases:["Malaysia","MY","KUL","\u5409\u9686\u5761"]}),pe({value:"\u8D8A\u5357",code:"VN",english:"Vietnam",country:"\u8D8A\u5357",coord:[108.2772,14.0583],aliases:["Vietnam","VN","SGN","HAN","\u80E1\u5FD7\u660E","\u6CB3\u5185"]}),pe({value:"\u6CF0\u56FD",code:"TH",english:"Thailand",country:"\u6CF0\u56FD",coord:[100.9925,15.87],aliases:["Thailand","TH","BKK","\u66FC\u8C37"]}),pe({value:"\u7F8E\u56FD\u897F\u6D77\u5CB8",code:"USW",english:"US West Coast",country:"\u7F8E\u56FD",coord:[-122.3321,47.6062],aliases:["US West Coast","\u897F\u6D77\u5CB8"]}),pe({value:"\u6B27\u6D32",code:"EU",english:"Europe",country:"\u6B27\u6D32",coord:[10,50],aliases:["Europe"]})];function We(t="region"){return t==="entry"?Sl:$l}function xl(t,e){let s=ws(e);if(!s)return 1;let n=0;for(let a of t.searchTokens)a===s?n=Math.max(n,120):a.startsWith(s)?n=Math.max(n,96):a.includes(s)&&(n=Math.max(n,72));return ws(t.value).includes(s)&&(n=Math.max(n,102)),n}function wl(t){let e=String(t||"").trim();if(!e)return{value:"",code:"--",english:"",country:"\u672A\u8BC6\u522B",coord:null,aliases:[]};let s=e.replace(/[^A-Za-z0-9]/g,"").slice(0,3).toUpperCase();return{value:e,code:s||"--",english:"",country:e,coord:null,aliases:[e]}}function fn(t,e={}){let s=e.scope||"region",n=ws(t);if(!n)return null;for(let a of We(s))if(a.searchTokens.includes(n))return a;return n.includes("\u9999\u6E2F")||n.includes("hong kong")?We(s).find(a=>a.value==="\u9999\u6E2F")||null:n.includes("\u4E2D\u56FD\u5927\u9646")||n==="\u4E2D\u56FD"||n.includes("mainland")?We(s).find(a=>a.value==="\u4E2D\u56FD\u5927\u9646")||null:n.includes("\u53F0\u6E7E")?We(s).find(a=>a.value===(s==="entry"?"\u53F0\u6E7E":"\u4E2D\u56FD\u53F0\u6E7E"))||null:n.includes("\u65E5\u672C")?We(s).find(a=>a.value==="\u65E5\u672C")||null:n.includes("\u65B0\u52A0\u5761")?We(s).find(a=>a.value==="\u65B0\u52A0\u5761")||null:n.includes("\u97E9\u56FD")?We(s).find(a=>a.value==="\u97E9\u56FD")||null:n.includes("\u9A6C\u6765")||n.includes("malaysia")?We(s).find(a=>a.value==="\u9A6C\u6765\u897F\u4E9A")||null:n.includes("\u8D8A\u5357")||n.includes("vietnam")?We(s).find(a=>a.value==="\u8D8A\u5357")||null:(n.includes("\u6CF0\u56FD")||n.includes("thailand"))&&We(s).find(a=>a.value==="\u6CF0\u56FD")||null}function ge(t,e={}){let s=String(t||"").trim();return s?fn(s,e)?.value||s:null}function Vt(t,e={}){let s=fn(t,e);return s||wl(t)}function $e(t,e={}){let s=e.fallback??"-",n=String(t||"").trim();if(!n)return s;let a=Vt(n,e),r=e.style||"compact";return r==="name"?a.value||n:r==="full"?a.english&&a.code&&a.value!==n?`${a.value} / ${a.english} \xB7 ${a.code}`:a.english&&a.code?`${a.value} / ${a.english} \xB7 ${a.code}`:a.code&&a.code!==n&&a.code!=="--"?`${a.value} \xB7 ${a.code}`:a.value||n:a.code&&a.code!==n&&a.code!=="--"?`${a.value} \xB7 ${a.code}`:a.value||n}function gn(t,e={}){return Vt(t,e).country}function yt(t,e={}){return Vt(t,e).code}function It(t,e={}){let s=Vt(t,e).coord;return Array.isArray(s)?[...s]:null}function Ya(t,e={}){let s=e.scope||"region",n=Number.isInteger(e.limit)?e.limit:8;return We(s).map(r=>({preset:r,score:xl(r,t)})).filter(r=>r.score>0).sort((r,l)=>l.score-r.score||r.preset.value.localeCompare(l.preset.value,"zh-Hans-CN")).slice(0,n).map(({preset:r})=>r)}function Qa(t="region"){return[...We(t)]}function xs(t){let e=t?.querySelector(".location-suggestion-panel");e&&(e.hidden=!0,e.innerHTML="",t.classList.remove("location-suggestion-open"))}function kl(t,e){let s=t.querySelector(".location-suggestion-panel");return s||(s=e.createElement("div"),s.className="location-suggestion-panel",s.hidden=!0,t.append(s),s)}function mn({field:t,input:e,panel:s,suggestions:n,activeIndex:a,scope:r,onSelect:l}){if(!n.length){xs(t);return}s.hidden=!1,t.classList.add("location-suggestion-open"),s.innerHTML=n.map(($,w)=>{let P=w===a?" is-active":"",C=r==="entry"?$.english:`${$.english}${$.country?` \xB7 ${$.country}`:""}`;return`
        <button
          class="location-suggestion-item${P}"
          type="button"
          data-location-value="${pn($.value)}"
          data-location-index="${w}"
        >
          <span class="location-suggestion-main">${pn($e($.value,{scope:r,style:"compact"}))}</span>
          <span class="location-suggestion-sub">${pn(C)}</span>
        </button>
      `}).join(""),s.querySelectorAll("[data-location-value]").forEach($=>{$.addEventListener("mousedown",w=>{w.preventDefault();let P=$.getAttribute("data-location-value"),C=n.find(N=>N.value===P);C&&(l(C),e.focus())})})}function Tl(t,e={}){let s=e.documentRef||document,n=t.dataset.locationScope||"region";if(t.dataset.locationAutocompleteBound==="1")return;t.dataset.locationAutocompleteBound="1",t.setAttribute("autocomplete","off"),t.removeAttribute("list");let a=t.closest(".field");if(!a)return;a.classList.add("location-autocomplete-field");let r=kl(a,s),l={activeIndex:0,suggestions:[]};function $(){let C=ge(t.value,{scope:n});C?t.value=C:String(t.value||"").trim()||(t.value="")}function w(C){t.value=C.value,l.activeIndex=0,xs(a)}function P(){l.suggestions=Ya(t.value,{scope:n}),l.activeIndex=Math.min(l.activeIndex,Math.max(l.suggestions.length-1,0)),mn({field:a,input:t,panel:r,suggestions:l.suggestions,activeIndex:l.activeIndex,scope:n,onSelect:w})}t.addEventListener("focus",()=>{P()}),t.addEventListener("input",()=>{l.activeIndex=0,P()}),t.addEventListener("keydown",C=>{if(l.suggestions.length){if(C.key==="ArrowDown"){C.preventDefault(),l.activeIndex=(l.activeIndex+1)%l.suggestions.length,mn({field:a,input:t,panel:r,suggestions:l.suggestions,activeIndex:l.activeIndex,scope:n,onSelect:w});return}if(C.key==="ArrowUp"){C.preventDefault(),l.activeIndex=(l.activeIndex-1+l.suggestions.length)%l.suggestions.length,mn({field:a,input:t,panel:r,suggestions:l.suggestions,activeIndex:l.activeIndex,scope:n,onSelect:w});return}if(C.key==="Enter"&&l.suggestions.length>0){C.preventDefault(),w(l.suggestions[l.activeIndex]||l.suggestions[0]);return}C.key==="Escape"&&xs(a)}}),t.addEventListener("blur",()=>{window.setTimeout(()=>{$(),xs(a)},120)})}function Xa(t={}){let{documentRef:e=document}=t;function s(n=e){n.querySelectorAll("[data-location-scope]").forEach(a=>{Tl(a,{documentRef:e})})}return{bindLocationAutocomplete:s,findLocationPreset:fn,formatLocationDisplay:$e,getLocationCode:yt,getLocationCountry:gn,getLocationMeta:Vt,getLocationSuggestions:Ya,normalizeLocationValue:ge}}function Kt(t,e=[]){let s=t?.networking?.relay_node_id;return s&&e.find(n=>n.id===s)||null}function Wt(t,e=[]){let s=Kt(t,e);return s?Le(s):t?.networking?.relay_label||t?.networking?.relay_node_id||"\u672A\u6307\u5B9A\u4E2D\u8F6C\u673A"}function Lt(t){let e=ge(t,{scope:"region"});return e?{country:gn(e,{scope:"region"}),code:yt(e,{scope:"region"})}:{country:"\u672A\u8BC6\u522B",code:"--"}}function er(t){return ge(t?.networking?.entry_region,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646"}function Pt(t){return Lt(t?.labels?.country||t?.labels?.region).country}function Cl(t){return Lt(t?.labels?.country||t?.labels?.region).code}function Za(t){return Lt(t).code}function Jt(t,e=[]){let s=t?.networking||{},n=$e(s.entry_region||"\u4E2D\u56FD\u5927\u9646",{scope:"entry",style:"name"});if(s.access_mode==="relay"){let a=Wt(t,e),r=s.relay_region?` (${$e(s.relay_region,{scope:"region",style:"compact"})})`:"";return`${n} -> ${a}${r} -> ${Le(t)}`}return`${n} -> ${Le(t)}`}function yn(t=[]){let e=[],s=new Map;for(let n of t.filter(a=>Qe(a)==="relay")){let a=n.networking?.relay_node_id||n.networking?.relay_label||`unassigned:${n.id}`;if(!s.has(a)){let r=Kt(n,t),l=ge(n.networking?.relay_region||r?.labels?.region,{scope:"region"}),$={key:a,relayNode:r,relayLabel:r?Le(r):Wt(n,t),relayRegionValue:l,relayRegion:$e(l,{scope:"region",style:"compact"})||"-",entryRegion:er(n),members:[]};s.set(a,$),e.push($)}s.get(a).members.push(n)}return e.sort((n,a)=>a.members.length-n.members.length),e}function hn(t=[]){let e=new Map;for(let s of t){let n=Pt(s),a=e.get(n)||{country:n,code:Cl(s),total:0,direct:0,relay:0,providers:new Set,regions:new Set};a.total+=1,Qe(s)==="relay"?a.relay+=1:a.direct+=1;let r=String(s.labels?.provider||"").trim().toLowerCase();r&&a.providers.add(r);let l=ge(s.labels?.region,{scope:"region"});l&&a.regions.add(l),e.set(n,a)}return[...e.values()].map(s=>({...s,providers:s.providers.size,regions:s.regions.size})).sort((s,n)=>n.total-s.total||s.country.localeCompare(n.country))}function El(t){return!!It(t,{scope:"region"})}function Nt(t=[]){let e=t.filter(s=>El(s.country));return{mapped:e,unmappedCount:t.length-e.length}}function vn(t=[],e){if(t.length===0)return[];if(t.length===1)return[{...t[0],x:e,y:50}];let s=18,a=(82-s)/(t.length-1);return t.map((r,l)=>({...r,x:e,y:Number((s+a*l).toFixed(2))}))}function tr(t,e){let s=t.x+(e.x-t.x)*.34,n=t.x+(e.x-t.x)*.66;return`M ${t.x} ${t.y} C ${s} ${t.y}, ${n} ${e.y}, ${e.x} ${e.y}`}function sr(t=[]){let e=yn(t),s=t.filter(y=>Qe(y)!=="relay"),n=new Map,a=new Map,r=new Map,l=[];for(let y of e){let k=`entry:${y.entryRegion}`,I=`relay:${y.key}`,A=n.get(k)||{key:k,label:y.entryRegion,code:Lt(y.entryRegion).code,count:0,type:"entry"};A.count+=y.members.length,n.set(k,A);let m=a.get(I)||{key:I,label:y.relayLabel,code:Lt(y.relayRegion).code,count:0,type:"relay",meta:y.relayRegion||"\u672A\u6807\u8BB0\u533A\u57DF"};m.count+=y.members.length,a.set(I,m),l.push({from:k,to:I,weight:y.members.length,type:"relay"});let h=new Map;for(let R of y.members){let G=Pt(R);h.set(G,(h.get(G)||0)+1)}for(let[R,G]of h){let W=`country:${R}`,J=r.get(W)||{key:W,label:R,code:Za(R),count:0,direct:0,relay:0,type:"country"};J.count+=G,J.relay+=G,r.set(W,J),l.push({from:I,to:W,weight:G,type:"relay"})}}let $=new Map;for(let y of s){let k=er(y),I=Pt(y),A=`${k}::${I}`;$.set(A,($.get(A)||0)+1);let m=`entry:${k}`,h=n.get(m)||{key:m,label:k,code:Lt(k).code,count:0,type:"entry"};h.count+=1,n.set(m,h);let R=`country:${I}`,G=r.get(R)||{key:R,label:I,code:Za(I),count:0,direct:0,relay:0,type:"country"};G.count+=1,G.direct+=1,r.set(R,G)}for(let[y,k]of $){let[I,A]=y.split("::");l.push({from:`entry:${I}`,to:`country:${A}`,weight:k,type:"direct"})}let w=vn([...n.values()].sort((y,k)=>k.count-y.count),14),P=vn([...a.values()].sort((y,k)=>k.count-y.count),49),C=vn([...r.values()].sort((y,k)=>k.count-y.count),84),N=new Map([...w,...P,...C].map(y=>[y.key,y]));return{entryNodes:w,relayNodes:P,countryNodes:C,lines:l,nodeIndex:N}}function nr(t,e=[],s=n=>n){return t?s(e.filter(n=>n.node_id===t.id)):[]}function bn(t,e=[],s=n=>n){return t?s(e.filter(n=>n.node_id===t.id)):[]}function _n(t,e=[],s=n=>n){return t?s(e.filter(n=>n.node_id===t.id)):[]}function ar(t,e=[]){return e.find(s=>s.id===t.node_id)||null}function $n(t){return t?.title?t.title:t?.type==="init_alpine"?"\u521D\u59CB\u5316 Alpine":t?.type==="restart_service"?"\u91CD\u542F\u670D\u52A1":t?.type==="panel_enroll"?"\u540C\u6B65\u5230\u9762\u677F":t?.type==="probe_node"?t?.trigger==="bootstrap_auto_probe"?"\u81EA\u52A8\u9996\u63A2":t?.trigger==="scheduled_probe"?"\u5468\u671F\u5DE1\u68C0":t?.trigger==="manual_probe"?"\u624B\u52A8\u590D\u63A2":"\u8282\u70B9\u5065\u5EB7\u63A2\u6D4B":t?.type==="node_diagnostic"?String(t?.payload?.profile||"").toLowerCase()==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD":"\u8F7B\u91CF\u8BCA\u65AD":t?.type||"\u5E73\u53F0\u4EFB\u52A1"}function Sn(t){return t?.note?t.note:Array.isArray(t?.log_excerpt)&&t.log_excerpt.length>0?t.log_excerpt[t.log_excerpt.length-1]:"\u7B49\u5F85\u5E73\u53F0\u8C03\u5EA6\u6267\u884C\u3002"}var Il={new:"\u5F85\u6267\u884C",queued:"\u6392\u961F\u4E2D",running:"\u6267\u884C\u4E2D",success:"\u5DF2\u6210\u529F",failed:"\u5931\u8D25",partial:"\u90E8\u5206\u6210\u529F"};function ks(t){let e=String(t||"new").toLowerCase();return Il[e]||e}function rr(t){let e=String(t||"new").toLowerCase();return e==="success"?"badge badge-active":e==="failed"?"badge badge-degraded":e==="running"?"badge badge-running":"badge badge-new"}function xn(t){let e=Number(t?.attempt??0);return e>0?`\u7B2C ${e} \u8F6E`:"\u5C1A\u672A\u6267\u884C"}var Ts=typeof window<"u"&&window.location?window.location.origin:"",Ll=Object.freeze({status:"missing",available:!1,bootstrap_ready:!1,source:"missing",private_key_path:null,public_key:null,note:"\u5E73\u53F0\u8FD8\u6CA1\u6709\u53EF\u7528 SSH \u79C1\u94A5\u3002",can_generate:!0}),Pl=Object.freeze({enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]});function or(){return{...Ll}}function wn(){return{...Pl,supported_platforms:[]}}function Nl(t={}){let e=t?.sing_box_distribution||t?.singbox_distribution||t?.distribution?.sing_box||t?.distribution||{};return e&&typeof e=="object"?e:{}}function ir(t=Ts){return{request_origin:t,bootstrap_base_url:t,detected_lan_ipv4:null,detected_lan_base_url:null,source:"browser",ssh_key:or(),sing_box_distribution:wn(),probe_scheduler:{enabled:!1,running:!1,interval_ms:0,batch_size:0,min_probe_gap_ms:0,jitter_ms:0,next_run_at:null,last_run_at:null,last_finished_at:null,last_run_summary:null,last_error:null}}}var kn={onBootstrapStateChange:null},ee={nodes:[],tasks:[],probes:[],diagnostics:[],operations:[],tokens:[],accessUsers:[],systemUsers:[],systemTemplates:[],proxyProfiles:[],nodeGroups:[],providers:[],configReleases:[],systemTemplateReleases:[],systemUserReleases:[],dataHealth:{sources:{}},costs:{summary:null,nodes:[],providers:[],releases:[],accessUsers:[]},metrics:{buckets:[],samples:[],failures:[],scheduler:null,autoRefresh:!0,isRefreshing:!1,isCollecting:!1,lastCollectedAt:null,lastCollectMessage:null,_refreshTimer:null},platform:ir(),assetEditor:{targetNodeId:null},filters:{query:"",provider:"",region:"",renewal:"all",expiry:"all",source:"all",accessMode:"all"},tokenConsole:{lastCreatedToken:null},taskCenter:{query:"",status:"all",type:"all",onlyActionable:!1,selectedTaskId:null,pendingActionTaskIds:new Set,operationOutputExpanded:!1,autoRefresh:!0,isRefreshing:!1,lastRefreshedAt:null,message:null},nodeDetail:{initTemplateValue:"",applyTemplateId:"",pendingAction:null,message:null},terminal:{mode:"command",title:"",command:"apk update && apk add --no-cache curl openssh bash",script_name:"Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316\uFF08\u542B sing-box \u51C6\u5907\uFF09",script_body:`#!/bin/sh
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

echo "[init] \u521D\u59CB\u5316\u5B8C\u6210"`,selectedNodeIds:[],activeOperationId:null,message:null,pollTimer:null,isPolling:!1,lastPolledSignature:null},nodeTerminal:{command:"uname -a && uptime",activeOperationId:null,message:null,history:[],historyIndex:-1,sessionId:null,sessionStatus:"idle",sessionTransportLabel:"\u672A\u5EFA\u7ACB\u4F1A\u8BDD",sessionTransportNote:"\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5C1D\u8BD5\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002",sessionOutput:"",sessionUpdatedAt:null,sessionClosedAt:null}};function lr(){typeof kn.onBootstrapStateChange=="function"&&kn.onBootstrapStateChange()}function dr(t={}){kn.onBootstrapStateChange=t.onBootstrapStateChange||null}function at(t,{ok:e,error:s=null,now:n=new Date}={}){let a=n.toISOString(),r=ee.dataHealth.sources[t];ee.dataHealth.sources[t]={status:e?"ok":"error",error:e?null:String(s||"unknown_error"),checked_at:a,ok_at:e?a:r?.ok_at||null}}function Cs(t){return ee.dataHealth.sources[t]||null}function Tn(t){ee.tokens=Ia(t),lr()}function Yt(t){let e=Nl(t),s=ee.platform?.sing_box_distribution||wn(),n=Object.prototype.hasOwnProperty.call(e,"mirror_base_url"),a=Array.isArray(e.supported_platforms)?e.supported_platforms:s.supported_platforms;ee.platform={...ee.platform,...t,ssh_key:{...ee.platform.ssh_key,...t?.ssh_key||{}},sing_box_distribution:{...wn(),...s,...e,mirror_base_url:n?vt(e?.mirror_base_url):s.mirror_base_url||"",supported_platforms:Array.isArray(a)?[...a]:[]},probe_scheduler:{...ee.platform.probe_scheduler||{},...t?.probe_scheduler||{}},request_origin:vt(t?.request_origin)||Ts,bootstrap_base_url:vt(t?.bootstrap_base_url)||vt(ee.platform.bootstrap_base_url)||Ts,detected_lan_base_url:vt(t?.detected_lan_base_url)||null},lr()}function Es(){return vt(ee.platform?.bootstrap_base_url)||Ts}function cr(){return`${Es()}/bootstrap.sh`}function Cn(t){let e=[...ee.tokens],s=e.findIndex(n=>n.id===t.id);s>=0?e[s]=t:e.unshift(t),Tn(e)}function En(){return ee.tokens.find(t=>ft(t)==="active")||null}function Is(){return ee.platform?.ssh_key||or()}function In(){return ee.platform?.probe_scheduler||ir().probe_scheduler}function Al(t){return[...t].sort((e,s)=>String(s.registered_at).localeCompare(String(e.registered_at)))}function Ls(t){ee.nodes=Al(t),ee.terminal.selectedNodeIds.length===0&&ee.nodes.length>0?ee.terminal.selectedNodeIds=ee.nodes.slice(0,Math.min(2,ee.nodes.length)).map(e=>e.id):ee.terminal.selectedNodeIds.length>0&&(ee.terminal.selectedNodeIds=ee.terminal.selectedNodeIds.filter(e=>ee.nodes.some(s=>s.id===e)))}function Ln(t){return[...t].sort((e,s)=>String(s.scheduled_at||s.created_at||"").localeCompare(String(e.scheduled_at||e.created_at||"")))}function Ps(t){ee.tasks=Ln(t)}function Ns(t){return[...t].sort((e,s)=>String(s.observed_at||"").localeCompare(String(e.observed_at||"")))}function Qt(t){ee.probes=Ns(t)}function As(t){return[...t].sort((e,s)=>String(s.started_at||s.created_at||"").localeCompare(String(e.started_at||e.created_at||"")))}function At(t){ee.diagnostics=As(t)}function ht(t){ee.operations=[...t].sort((e,s)=>String(s.created_at).localeCompare(String(e.created_at))),!ee.terminal.activeOperationId&&ee.operations.length>0&&(ee.terminal.activeOperationId=ee.operations[0].id)}function Ml(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Pn(t){ee.accessUsers=Ml(t)}function Bl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Nn(t){ee.systemUsers=Bl(t)}function Rl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function An(t){ee.systemTemplates=Rl(t)}function Ol(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Mn(t){ee.proxyProfiles=Ol(t)}function Dl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Bn(t){ee.nodeGroups=Dl(t)}function Hl(t){return[...t].sort((e,s)=>String(s.updated_at||s.created_at||"").localeCompare(String(e.updated_at||e.created_at||"")))}function Rn(t){ee.providers=Hl(t)}function On(t){ee.costs.summary=t&&typeof t=="object"?{...t}:null}function Dn(t){ee.costs.nodes=Array.isArray(t)?[...t]:[]}function Hn(t){ee.costs.providers=Array.isArray(t)?[...t]:[]}function Un(t){ee.costs.releases=Array.isArray(t)?[...t]:[]}function jn(t){ee.costs.accessUsers=Array.isArray(t)?[...t]:[]}function ur(t){let e=t&&typeof t=="object"?t:{};ee.metrics.buckets=Array.isArray(e.buckets)?[...e.buckets]:[],ee.metrics.samples=Array.isArray(e.samples)?[...e.samples]:[],ee.metrics.failures=Array.isArray(e.failures)?[...e.failures]:[],ee.metrics.scheduler=e.scheduler&&typeof e.scheduler=="object"?{...e.scheduler}:null}function Ul(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function Fn(t){ee.configReleases=Ul(t)}function jl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function qn(t){ee.systemTemplateReleases=jl(t)}function Fl(t){return[...t].sort((e,s)=>String(s.created_at||"").localeCompare(String(e.created_at||"")))}function zn(t){ee.systemUserReleases=Fl(t)}function Gn(t){let e=[...ee.nodes],s=e.findIndex(n=>n.id===t.id);s>=0?e[s]=t:e.unshift(t),Ls(e)}function pr(t){let e=[...ee.tasks],s=e.findIndex(n=>n.id===t.id);s>=0?e[s]=t:e.unshift(t),Ps(e)}function mr(t){let e=[...ee.diagnostics],s=e.findIndex(n=>n.id===t.id);s>=0?e[s]=t:e.unshift(t),At(e)}var Kn="/login.html",ql="/api/v1/auth/session";var zl="/api/v1/auth/logout";var Ms=null,Vn=0,Mt=null;function fr(){return Date.now()}function vr(){Ms=null,Vn=0,Mt=null}function Zt(t){return t&&t.location?t:window}function yr(t=window){let e=Zt(t),{pathname:s="/",search:n="",hash:a=""}=e.location||{};return`${s}${n}${a}`}function Gl(t=window){return Zt(t).location?.pathname===Kn}function Vl(t,e=window){let s=Zt(e);if(!t)return"/";try{let n=new URL(String(t),s.location.origin);if(n.origin!==s.location.origin)return"/";let a=`${n.pathname}${n.search}${n.hash}`||"/";return!a.startsWith("/")||a.startsWith(Kn)?"/":a}catch{return"/"}}function Wn(t,e=window){let s=Zt(e),n=new URL(Kn,s.location.origin),a=Vl(t||yr(s),s);return a&&a!=="/"&&n.searchParams.set("next",a),`${n.pathname}${n.search}${n.hash}`}function hr({nextPath:t,windowRef:e=window,replace:s=!1}={}){let n=Zt(e);if(Gl(n))return;let a=Wn(t||yr(n),n);if(s){n.location.replace(a);return}n.location.assign(a)}function Kl(t){return!t||typeof t!="object"?null:t.operator||t.user||t.admin||t.session?.operator||null}function gr(t){return!t||typeof t!="object"?!1:typeof t.authenticated=="boolean"?t.authenticated:typeof t.logged_in=="boolean"?t.logged_in:!!(t.session||t.operator||t.user||t.admin)}function Xt({authenticated:t=!1,enabled:e=!0,reason:s="unknown",operator:n=null,payload:a={},status:r=200,message:l=""}={}){return{authenticated:t,enabled:e,reason:s,operator:n,payload:a,status:r,message:l}}function br(t){let e=t?.operator;return!e||typeof e!="object"?t?.authenticated?"\u7BA1\u7406\u5458\u4F1A\u8BDD":"\u672A\u767B\u5F55":e.display_name||e.nickname||e.name||e.username||e.email||"\u7BA1\u7406\u5458\u4F1A\u8BDD"}function bt(t){return t?.code==="UNAUTHORIZED"||t?.status===401||t?.status===403}function Wl(t,e){let s=new Error(e?.details?.join("\uFF0C")||e?.message||e?.error||"\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002");return s.code="UNAUTHORIZED",s.status=t.status,s.payload=e,s}async function Jn(t){return t.json().catch(()=>({}))}async function Jl(t=window){let e=await fetch(ql,{headers:{accept:"application/json"},credentials:"same-origin"});if(e.status===404)return Xt({authenticated:!1,enabled:!1,reason:"unavailable",status:404,message:"\u63A7\u5236\u9762\u5C1A\u672A\u542F\u7528\u767B\u5F55\u63A5\u53E3\u3002"});if(e.status===401||e.status===403)return Xt({authenticated:!1,enabled:!0,reason:"unauthorized",status:e.status,message:"\u5F53\u524D\u4F1A\u8BDD\u672A\u767B\u5F55\u6216\u5DF2\u8FC7\u671F\u3002"});let s=await Jn(e);return e.ok?Xt({authenticated:gr(s),enabled:!0,reason:gr(s)?"authenticated":"unauthorized",operator:Kl(s),payload:s,status:e.status,message:s?.message||""}):Xt({authenticated:!1,enabled:!0,reason:"error",payload:s,status:e.status,message:s?.message||s?.error||`HTTP ${e.status}`})}async function Yl({force:t=!1,windowRef:e=window}={}){return!t&&Ms&&fr()-Vn<15e3?Ms:(!t&&Mt||(Mt=Jl(e).catch(s=>Xt({authenticated:!1,enabled:!1,reason:"network_error",status:0,message:s?.message||"\u4F1A\u8BDD\u68C0\u6D4B\u5931\u8D25"})).then(s=>(Ms=s,Vn=fr(),Mt=null,s))),Mt)}async function _r({windowRef:t=window}={}){let e=await Yl({force:!0,windowRef:t});return e.reason==="unauthorized"?(hr({windowRef:t,replace:!0}),null):e}async function ot(t,e={},s={}){let{redirectOnUnauthorized:n=!0,windowRef:a=window}=s,r=await fetch(t,{credentials:"same-origin",...e});if(r.status===401||r.status===403){vr();let l=await Jn(r.clone()),$=Wl(r,l);throw n&&hr({windowRef:a}),$}return r}async function $r(){let t=await fetch(zl,{method:"POST",headers:{accept:"application/json"},credentials:"same-origin"}),e=await Jn(t);return vr(),e}var Sr=typeof window<"u"&&window.location?window.location.origin:"",Ql=Object.freeze([]);function Bs(t){return String(t).replace(/^\/api\/v1\//,"").replace(/\//g,".")}function Xl(){return{request_origin:Sr,bootstrap_base_url:Sr,detected_lan_ipv4:null,detected_lan_base_url:null,source:"browser",ssh_key:{status:"missing",available:!1,bootstrap_ready:!1,source:"missing",private_key_path:null,public_key:null,note:"\u5E73\u53F0\u8FD8\u6CA1\u6709\u53EF\u7528 SSH \u79C1\u94A5\u3002",can_generate:!0},sing_box_distribution:{enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]},probe_scheduler:{enabled:!1,running:!1,interval_ms:0,batch_size:0,min_probe_gap_ms:0,jitter_ms:0,next_run_at:null,last_run_at:null,last_finished_at:null,last_run_summary:null,last_error:null}}}async function Te(t){let e=Bs(t);try{let s=await ot(t);if(!s.ok)throw new Error(`HTTP ${s.status}`);let n=await s.json();if(!Array.isArray(n?.items))throw new Error(`HTTP ${s.status} \u54CD\u5E94\u7F3A\u5C11 items \u6570\u7EC4`);return at(e,{ok:!0}),n.items}catch(s){if(bt(s))throw s;return at(e,{ok:!1,error:s?.message}),Ql}}async function ve(t,e={}){let s=await ot(t,e),n=await s.json().catch(()=>({}));if(!s.ok){let a=new Error(n?.details?.join("\uFF0C")||n?.message||`HTTP ${s.status}`);throw a.payload=n,a.status=s.status,a}return n}function Ee(t,e="POST"){return{method:e,headers:{"content-type":"application/json"},body:JSON.stringify(t)}}function Pe(t,e=[]){for(let s of e)if(t&&t[s])return t[s];return null}function xr(){return Te("/api/v1/nodes")}function wr(){return Te("/api/v1/tasks")}function kr(){return Te("/api/v1/probes")}function Tr(){return Te("/api/v1/diagnostics")}function Yn(){return Te("/api/v1/operations")}function Zl(){return Te("/api/v1/bootstrap-tokens")}function Cr(){return Te("/api/v1/access-users")}function Er(){return Te("/api/v1/system-users")}function Ir(){return Te("/api/v1/system-templates")}function Lr(){return Te("/api/v1/proxy-profiles")}function Pr(){return Te("/api/v1/node-groups")}function Nr(){return Te("/api/v1/providers")}function Ar(){return Te("/api/v1/config-releases")}async function Mr(){let t=Bs("/api/v1/costs/summary");try{let e=await ot("/api/v1/costs/summary");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!s?.summary||typeof s.summary!="object")throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 summary \u5BF9\u8C61`);return at(t,{ok:!0}),s.summary}catch(e){if(bt(e))throw e;return at(t,{ok:!1,error:e?.message}),null}}function Br(){return Te("/api/v1/costs/nodes")}function Rr(){return Te("/api/v1/costs/providers")}function Or(){return Te("/api/v1/costs/releases")}function Dr(){return Te("/api/v1/costs/access-users")}async function ed(){let t=Bs("/api/v1/metrics");try{let e=await ot("/api/v1/metrics");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!Array.isArray(s?.buckets)||!Array.isArray(s?.samples))throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 buckets/samples`);return at(t,{ok:!0}),{buckets:s.buckets,samples:s.samples,failures:Array.isArray(s.failures)?s.failures:[],scheduler:s.scheduler||null}}catch(e){if(bt(e))throw e;return at(t,{ok:!1,error:e?.message}),{buckets:[],samples:[],failures:[],scheduler:null}}}async function Hr(t=[]){return ve("/api/v1/metrics/collect",Ee({node_ids:t}))}function Ur(){return Te("/api/v1/system-template-releases")}function jr(){return Te("/api/v1/system-user-releases")}async function Fr(){let t=Bs("/api/v1/platform-context");try{let e=await ot("/api/v1/platform-context");if(!e.ok)throw new Error(`HTTP ${e.status}`);let s=await e.json();if(!s?.probe_scheduler)throw new Error(`HTTP ${e.status} \u54CD\u5E94\u7F3A\u5C11 probe_scheduler`);return at(t,{ok:!0}),s}catch(e){if(bt(e))throw e;return at(t,{ok:!1,error:e?.message}),Xl()}}async function Ze(){let[t,e,s,n,a,r,l,$,w,P,C,N,y,k,I,A,m,h,R,G]=await Promise.all([xr(),wr(),kr(),Tr(),Yn(),Cr(),Er(),Ir(),Lr(),Pr(),Nr(),Ar(),Ur(),jr(),Mr(),Br(),Rr(),Or(),Dr(),Fr()]);Yt(G),Ls(t),Ps(e),Qt(s),At(n),ht(a),Pn(r),Nn(l),An($),Mn(w),Bn(P),Rn(C),Fn(N),qn(y),zn(k),On(I),Dn(A),Hn(m),Un(h),jn(R)}async function qr(){let[t,e,s,n,a,r,l,$,w,P,C,N,y,k,I,A,m,h,R,G,W]=await Promise.all([xr(),wr(),kr(),Tr(),Yn(),Zl(),Fr(),Cr(),Er(),Ir(),Lr(),Pr(),Nr(),Ar(),Ur(),jr(),Mr(),Br(),Rr(),Or(),Dr()]);Yt(l),Ls(t),Ps(e),Qt(s),At(n),ht(a),Tn(r),Pn($),Nn(w),An(P),Mn(C),Bn(N),Rn(y),Fn(k),qn(I),zn(A),On(m),Dn(h),Hn(R),Un(G),jn(W)}async function Qn(){ee.metrics.isRefreshing=!0;try{ur(await ed())}finally{ee.metrics.isRefreshing=!1}}async function zr(){let t=await Yn();ht(t)}async function Gr(t,e={}){return ve(`/api/v1/nodes/${encodeURIComponent(t)}/diagnostics`,Ee(e))}async function Vr(t){let e=await ve("/api/v1/access-users",Ee(t));return Pe(e,["access_user","user","item"])||e}async function Kr(t,e){let s=await ve(`/api/v1/access-users/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["access_user","user","item"])||s}async function Wr(t){return ve(`/api/v1/access-users/${encodeURIComponent(t)}`,{method:"DELETE"})}async function Jr(t){return ve(`/api/v1/access-users/${encodeURIComponent(t)}/share`)}async function Yr(t){return ve(`/api/v1/access-users/${encodeURIComponent(t)}/share-token/regenerate`,{method:"POST"})}async function Qr(t){let e=await ve("/api/v1/proxy-profiles",Ee(t));return Pe(e,["proxy_profile","profile","item"])||e}async function Xr(t,e){let s=await ve(`/api/v1/proxy-profiles/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["proxy_profile","profile","item"])||s}async function Zr(t){return ve(`/api/v1/proxy-profiles/${encodeURIComponent(t)}`,{method:"DELETE"})}async function eo(t){let e=await ve("/api/v1/system-users",Ee(t));return Pe(e,["system_user","user","item"])||e}async function to(t,e){let s=await ve(`/api/v1/system-users/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["system_user","user","item"])||s}async function so(t){return ve(`/api/v1/system-users/${encodeURIComponent(t)}`,{method:"DELETE"})}async function no(t){let e=await ve("/api/v1/system-templates",Ee(t));return Pe(e,["system_template","template","item"])||e}async function ao(t,e){let s=await ve(`/api/v1/system-templates/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["system_template","template","item"])||s}async function ro(t){return ve(`/api/v1/system-templates/${encodeURIComponent(t)}`,{method:"DELETE"})}async function oo(t){let e=await ve("/api/v1/node-groups",Ee(t));return Pe(e,["node_group","group","item"])||e}async function io(t){let e=await ve("/api/v1/providers",Ee(t));return Pe(e,["provider","item"])||e}async function lo(t,e){let s=await ve(`/api/v1/providers/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["provider","item"])||s}async function co(t){return ve(`/api/v1/providers/${encodeURIComponent(t)}`,{method:"DELETE"})}async function uo(t,e){let s=await ve(`/api/v1/node-groups/${encodeURIComponent(t)}`,Ee(e,"PATCH"));return Pe(s,["node_group","group","item"])||s}async function po(t){return ve(`/api/v1/node-groups/${encodeURIComponent(t)}`,{method:"DELETE"})}async function mo(t){let e=await ve("/api/v1/config-releases",Ee(t));return{release:Pe(e,["config_release","release","item"])||e.release||e,task:e.task||null,operation:e.operation||null}}async function fo(t,e={}){let s=await ve(`/api/v1/config-releases/${encodeURIComponent(t)}/rollback`,Ee(e));return{release:Pe(s,["config_release","release","item"])||s.release||s,operation:s.operation||null}}async function go(t){let e=await ve("/api/v1/system-users/apply",Ee(t));return{release:Pe(e,["system_user_release","release","item"])||e.release||e,operation:e.operation||null}}async function vo(t){let e=await ve("/api/v1/system-templates/apply",Ee(t));return{release:Pe(e,["system_template_release","release","item"])||e.release||e,operation:e.operation||null}}async function yo(t){let e=await ve(`/api/v1/proxy-profiles/${encodeURIComponent(t)}/clone`,{method:"POST"});return Pe(e,["proxy_profile","profile","item"])||e}function ho(t){let{appState:e,documentRef:s=document,fetchImpl:n=fetch,getCurrentNode:a,getDiagnosticsForNode:r=()=>[],getNodeDisplayName:l,getNodeShellAutoLaunchHandled:$=()=>!1,nodeShellHref:w,page:P,refreshRuntimeData:C,runNodeDiagnostic:N,renderCurrentContent:y,setNodeShellAutoLaunchHandled:k=()=>{},setDiagnostics:I,setOperations:A,setProbes:m,sortDiagnostics:h=v=>v,statusText:R,upsertDiagnostic:G,upsertNode:W,upsertTask:J,windowRef:Y=window}=t,Z=null;function X(){Z&&(Y.clearTimeout(Z),Z=null)}function Q(v){return r(v,e.diagnostics,h)}function se(v){return Q(v).some(g=>["queued","running"].includes(String(g?.status||"").toLowerCase()))}function F(v,g=60){X(),!(g<=0)&&(Z=Y.setTimeout(async()=>{if(!e.nodes.find(H=>H.id===v)){X();return}await C(),y();let _=e.nodes.find(H=>H.id===v);_&&se(_)?F(v,g-1):X()},5e3))}async function x(v,g={}){let T=e.nodes.find(H=>H.id===v);if(!T)return ie("\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u6216\u5DF2\u5220\u9664\u3002",{tone:"warn"}),!1;if(!await Se({title:"\u5220\u9664\u8282\u70B9",message:`\u786E\u5B9A\u5220\u9664\u8282\u70B9 ${l(T)} \u5417\uFF1F\u8FD9\u4F1A\u540C\u65F6\u79FB\u9664\u8BE5\u8282\u70B9\u7684\u63A2\u6D4B\u8BB0\u5F55\u3001\u4EFB\u52A1\u8BB0\u5F55\u3001\u5173\u8054\u7EC8\u7AEF\u4F1A\u8BDD\uFF0C\u4EE5\u53CA\u76F8\u5173\u6267\u884C\u5386\u53F2\u4E2D\u7684\u8BE5\u8282\u70B9\u6761\u76EE\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002`,danger:!0}))return!1;try{let H=await n(`/api/v1/nodes/${encodeURIComponent(v)}`,{method:"DELETE"}),L=await H.json();if(!H.ok)throw new Error(L.details?.join("\uFF0C")||L.message||"\u5220\u9664\u5931\u8D25");return g.redirectOnSuccess?(Y.location.href="/nodes.html",!0):(await C(),y(),ie("\u8282\u70B9\u5DF2\u5220\u9664\uFF0C\u5217\u8868\u4E0E\u5173\u8054\u8BB0\u5F55\u5DF2\u540C\u6B65\u66F4\u65B0\u3002",{tone:"ok"}),!0)}catch(H){return ie(H instanceof Error?H.message:"\u5220\u9664\u5931\u8D25",{tone:"danger"}),!1}}function M(){let v=s.getElementById("delete-node");v&&P==="node-detail"&&(v.onclick=async()=>{let g=a(e.nodes);if(!g){ie("\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u3002",{tone:"warn"});return}let T=v.textContent;v.disabled=!0,v.textContent="\u5220\u9664\u4E2D...",await x(g.id,{redirectOnSuccess:!0})||(v.disabled=!1,v.textContent=T)}),s.querySelectorAll("[data-delete-node]").forEach(g=>{g.onclick=async()=>{let T=g.getAttribute("data-delete-node");if(!T)return;let _=g.textContent;g.disabled=!0,g.textContent="\u5220\u9664\u4E2D...",await x(T,{redirectOnSuccess:!1})||(g.disabled=!1,g.textContent=_)}})}function u(){return(!e.nodeDetail||typeof e.nodeDetail!="object")&&(e.nodeDetail={initTemplateValue:"",applyTemplateId:"",pendingAction:null,message:null}),e.nodeDetail}function o(v){let g=String(v||"").trim()||"alpine-base";if(g.startsWith("system-template:")){let T=g.slice(16).trim();return T?{system_template_id:T}:{template:"alpine-base"}}return{template:g}}function c(){if(P!=="node-detail")return;let v=a(e.nodes),g=s.getElementById("open-node-shell-shortcut"),T=s.getElementById("probe-node"),_=s.getElementById("run-light-diagnostic"),H=s.getElementById("run-deep-diagnostic"),L=s.getElementById("node-init-template-select"),D=s.getElementById("node-apply-template-select"),i=s.getElementById("run-node-init-template"),d=s.getElementById("run-node-apply-template"),f=s.getElementById("delete-node"),p=u();if(!v)return;se(v)?F(v.id):X();let O=(j={})=>{Y.location.href=w(v.id,{autoOpen:j.autoOpen!==!1})};g?.addEventListener("click",()=>{O({autoOpen:!0})}),L?.addEventListener("change",j=>{p.initTemplateValue=String(j.currentTarget.value||"").trim(),p.message=null,y()}),D?.addEventListener("change",j=>{p.applyTemplateId=String(j.currentTarget.value||"").trim(),p.message=null,y()});let z=new URLSearchParams(Y.location.search);if(z.get("focus")==="shell"&&!$()){k(!0),O({autoOpen:z.get("auto_open_shell")==="1"});let j=new URL(Y.location.href);j.searchParams.delete("focus"),j.searchParams.delete("auto_open_shell"),Y.history.replaceState({},"",`${j.pathname}${j.search}${j.hash}`)}T?.addEventListener("click",async()=>{let j=T.textContent;T.disabled=!0,T.textContent="\u63A2\u6D4B\u4E2D...";try{let S=await n(`/api/v1/nodes/${encodeURIComponent(v.id)}/probe`,{method:"POST"}),E=await S.json();if(!S.ok)throw new Error(E.details?.join("\uFF0C")||E.message||"\u63A2\u6D4B\u5931\u8D25");E.node&&W(E.node),E.task&&J(E.task),E.probe?m([E.probe,...e.probes.filter(U=>U.id!==E.probe.id)]):await C(),y(),ie(E.summary||`\u624B\u52A8\u590D\u63A2\u5B8C\u6210\uFF1A${R(E.node?.status)} / \u5065\u5EB7\u5206 ${E.node?.health_score??"-"}`,{tone:"ok"})}catch(S){T.disabled=!1,T.textContent=j,ie(S instanceof Error?S.message:"\u63A2\u6D4B\u5931\u8D25",{tone:"danger"})}});let K=(j,S)=>{j?.addEventListener("click",async()=>{let E=j.textContent;j.disabled=!0,j.textContent=S==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u4E2D...":"\u8F7B\u91CF\u8BCA\u65AD\u4E2D...";try{let U=await N(v.id,{profile:S});U.task&&J(U.task),U.diagnostic&&(G(U.diagnostic),I([U.diagnostic,...e.diagnostics.filter(B=>B.id!==U.diagnostic.id)])),y(),F(v.id),ie(S==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u5DF2\u63D0\u4EA4\uFF0C\u63A7\u5236\u9762\u4F1A\u5148\u505A\u8D44\u6E90\u4FDD\u62A4\u9884\u68C0\uFF0C\u518D\u5C1D\u8BD5\u751F\u6210\u7F51\u7EDC\u8D28\u91CF\u62A5\u544A\u3002":"\u8F7B\u91CF\u8BCA\u65AD\u5DF2\u63D0\u4EA4\uFF0C\u63A7\u5236\u9762\u4F1A\u5C1D\u8BD5\u751F\u6210\u786C\u4EF6\u548C IP \u8D28\u91CF\u62A5\u544A\u3002",{tone:"ok"})}catch(U){j.disabled=!1,j.textContent=E,ie(U instanceof Error?U.message:"\u8BCA\u65AD\u63D0\u4EA4\u5931\u8D25",{tone:"danger"})}})};K(_,"light"),K(H,"deep"),s.querySelectorAll("[data-node-detail-command]").forEach(j=>{j.addEventListener("click",()=>{let S=j.getAttribute("data-node-detail-command");if(S){if(S==="open-shell"){g?.click();return}if(S==="probe"){T?.click();return}if(S==="retry-init"){i?.click();return}if(S==="edit-asset"){s.querySelector(`[data-open-asset-modal="${v.id}"]`)?.click();return}S==="delete"&&f?.click()}})}),i?.addEventListener("click",async()=>{let j=String(L?.value||p.initTemplateValue||"alpine-base").trim()||"alpine-base",S=String(L?.selectedOptions?.[0]?.textContent||j).trim()||j;p.initTemplateValue=j,p.pendingAction="init",p.message=null,y();try{let E=await n(`/api/v1/nodes/${encodeURIComponent(v.id)}/init`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(o(j))}),U=await E.json();if(!E.ok)throw new Error(U.details?.join("\uFF0C")||U.message||"\u91CD\u65B0\u521D\u59CB\u5316\u5931\u8D25");await C(),p.pendingAction=null,p.message={type:"success",text:`${S} \u5DF2\u5F00\u59CB\u6267\u884C\uFF0C\u5F53\u524D\u4EFB\u52A1\u72B6\u6001\uFF1A${R(U.task?.status||U.node?.status)}`},y()}catch(E){p.pendingAction=null,p.message={type:"error",text:E instanceof Error?E.message:"\u91CD\u65B0\u521D\u59CB\u5316\u5931\u8D25"},y()}}),d?.addEventListener("click",async()=>{let j=String(D?.value||p.applyTemplateId||"").trim();if(!j){p.message={type:"error",text:"\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u53EF\u4E0B\u53D1\u7684\u7CFB\u7EDF\u6A21\u677F\u3002"},y();return}let S=String(D?.selectedOptions?.[0]?.textContent||j).trim()||j;p.applyTemplateId=j,p.pendingAction="apply",p.message=null,y();try{let E=await n("/api/v1/system-templates/apply",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({template_id:j,node_ids:[v.id],title:`${l(v)} \xB7 ${S}`})}),U=await E.json();if(!E.ok)throw new Error(U.details?.join("\uFF0C")||U.message||"\u6A21\u677F\u4E0B\u53D1\u5931\u8D25");await C(),p.pendingAction=null,p.message={type:"success",text:`${S} \u5DF2\u5F00\u59CB\u4E0B\u53D1${U.operation?.id?`\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${U.operation.id}`:"\u3002"}`},y()}catch(E){p.pendingAction=null,p.message={type:"error",text:E instanceof Error?E.message:"\u6A21\u677F\u4E0B\u53D1\u5931\u8D25"},y()}})}return{deleteManagedNode:x,setupNodeDeleteActions:M,setupNodeDetailActions:c}}var td=new Intl.NumberFormat("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});function sd(t){return Array.isArray(t?.totals_by_currency)?t.totals_by_currency:Array.isArray(t?.estimated_totals_by_currency)?t.estimated_totals_by_currency:Number.isFinite(Number(t?.total_monthly_cost))?[{currency:String(t?.effective_currency||t?.currency||"").trim(),amount:Number(t.total_monthly_cost)}]:Number.isFinite(Number(t?.estimated_monthly_cost))?[{currency:String(t?.currency||"").trim(),amount:Number(t.estimated_monthly_cost)}]:Array.isArray(t)?t:[]}function Ie(t,e="\u5F85\u8865"){let s=sd(t).map(n=>{let a=Number(n?.amount),r=String(n?.currency||"").trim();return!Number.isFinite(a)||!r?null:`${r} ${td.format(a)}`}).filter(Boolean);return s.length>0?s.join(" / "):e}function es(t,e="\u5F85\u8865"){switch(String(t||"").trim().toLowerCase()){case"ok":return"\u5DF2\u5C31\u7EEA";case"incomplete":return"\u6210\u672C\u7F3A\u5931";case"unlinked_provider":return"\u672A\u7ED1\u5B9A\u5382\u5546";case"invalid_cycle":return"\u5468\u671F\u5F02\u5E38";case"invalid_once_amortization":return"\u6298\u65E7\u7F3A\u5931";default:return e}}function Rs(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.provider_id===e)||null}function bo(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.release_id===e)||null}function Xn(t=[],e){return(Array.isArray(t)?t:[]).find(s=>s?.access_user_id===e)||null}function _o(t={}){let{daysUntil:e,escapeHtml:s,formatAccessMode:n,formatDate:a,formatExpiryCountdown:r,formatProbeCapability:l,formatProbeLatencyBreakdown:$,formatProbeLongSummary:w,formatProbeStageCompact:P,formatProbeSummary:C,formatNodeStatusProbeSummary:N,formatProbeType:y,formatRelativeTime:k,formatRenewal:I,formatRouteSummary:A,formatTraffic:m,getAccessMode:h,getExpiryTone:R,getLatestProbeForNode:G,getNodeCountry:W,getNodeCostSnapshot:J,getNodeDisplayName:Y,getProbeSchedulerState:Z,getRouteNodes:X,nodeDetailHref:Q,nodeShellHref:se,renderNodeConfigurationCell:F,renderPublicIpCell:x,statusClassName:M,statusText:u}=t;function o(L){let D=G(L),i=typeof Z=="function"?Z():null,d=Ja(L),f=D&&typeof N=="function"?N(D):D?C(D):"\u5F85\u9996\u68C0",p=typeof $=="function"?$(D):"",O=D?.observed_at?k(D.observed_at):L.last_probe_at?k(L.last_probe_at):"\u5C1A\u672A\u63A2\u6D4B",z=String(L?.status||"new").toLowerCase(),K=!!i?.enabled,j=K&&["active","degraded","failed"].includes(z)&&L.last_probe_at&&Number.isFinite(Number(i?.interval_ms))?new Date(Date.parse(L.last_probe_at)+Number(i.interval_ms)).toISOString():null;return`
      <div class="cell-hover-card status-cell-card">
        <div class="status-cell-compact">
          <span class="${M(L.status)}">${u(L.status)}</span>
          ${d?`<span class="status-layer-alert">${s(d)}</span>`:""}
          <span class="status-subline">${s(f)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title-row">
            <div class="cell-hover-title">\u6700\u8FD1\u63A2\u6D4B</div>
            <span class="${M(L.status)}">${u(L.status)}</span>
          </div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u63A2\u6D4B\u7C7B\u578B</span>
              <strong>${s(D?y(D):"\u6682\u65E0\u8BB0\u5F55")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5DE1\u68C0\u72B6\u6001</span>
              <strong>${s(l(D))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5206\u5C42\u53D6\u8BC1</span>
              <strong>${s(Ss(L)||"\u6682\u65E0\u5206\u5C42\u8BB0\u5F55")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u9636\u6BB5\u6458\u8981</span>
              <strong>${s(P(D))}</strong>
            </div>
            ${p?`
                  <div class="cell-hover-row">
                    <span>\u5EF6\u8FDF\u62C6\u5206</span>
                    <strong>${s(p)}</strong>
                  </div>
                `:""}
            <div class="cell-hover-row">
              <span>\u8BE6\u7EC6\u8BF4\u660E</span>
              <strong>${s(w(D))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6700\u8FD1\u65F6\u95F4</span>
              <strong>${s(O)}</strong>
            </div>
            ${K?`
                  <div class="cell-hover-row">
                    <span>\u5DE1\u68C0\u8C03\u5EA6</span>
                    <strong>${s(i.running?"\u672C\u8F6E\u6267\u884C\u4E2D":"\u5DF2\u5F00\u542F")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>\u4E0B\u4E00\u8F6E\u9884\u8BA1</span>
                    <strong>${s(j?k(j):i.next_run_at?k(i.next_run_at):"\u7B49\u5F85\u8C03\u5EA6")}</strong>
                  </div>
                `:""}
          </div>
        </div>
      </div>
    `}function c(L,D={}){let i=D.variant||"ledger",d=L.labels?.provider||"\u672A\u6807\u8BB0",f=$e(L.labels?.region,{scope:"region",style:"compact"}),p=n(h(L)),O=i==="preview"?`${d} / ${f} \xB7 ${p}`:L.id;return`
      <div class="node-meta">
        <a class="node-name" href="/node.html?id=${encodeURIComponent(L.id)}">${s(Y(L))}</a>
        <span class="node-id ${i==="preview"?"":"mono"}">${s(O)}</span>
      </div>
    `}function v(L){let D=L.labels?.provider||"\u672A\u6807\u8BB0\u5382\u5546",i=$e(L.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0\u56FD\u5BB6"}),d=n(h(L)),f=W(L),p=A(L,X()),O=L?.facts?.public_ipv4||"-",z=L?.facts?.public_ipv6||"-",K=L?.facts?.private_ipv4||"-",j=g(L);return`
      <div class="cell-hover-card placement-cell-card">
        <div class="node-meta node-meta-placement">
          <span class="node-name">${s(D)}</span>
          <span class="node-id">${s(`${i} \xB7 ${d}`)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u63A5\u5165\u5F52\u5C5E</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u4E91\u5382\u5546</span>
              <strong>${s(D)}</strong>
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
              <strong>${s(p)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u516C\u7F51 IPv4</span>
              <strong class="mono">${s(O)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u516C\u7F51 IPv6</span>
              <strong class="mono">${s(z)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5185\u7F51 IPv4</span>
              <strong class="mono">${s(K)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u914D\u7F6E\u6458\u8981</span>
              <strong>${s(j)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function g(L){let D=L?.facts?.cpu_cores?`${L.facts.cpu_cores}C`:null,i=Number.isFinite(Number(L?.facts?.memory_mb))&&Number(L.facts.memory_mb)>0?`${Math.round(Number(L.facts.memory_mb)/1024)}G`:null,d=Number.isFinite(Number(L?.facts?.disk_gb))&&Number(L.facts.disk_gb)>0?`${Math.round(Number(L.facts.disk_gb))}G`:null;return[D,i,d].filter(Boolean).join(" / ")||"\u5F85\u8865\u914D\u7F6E"}function T(L,D={}){let i=D.compact??!1,d=e(L.commercial?.expires_at),f=R(d),p=r(d),O=I(L.commercial?.auto_renew),z=L.commercial?.bandwidth_mbps?`${L.commercial.bandwidth_mbps} Mbps`:"\u672A\u8BB0\u5F55",K=m(L.commercial?.traffic_used_gb,L.commercial?.traffic_quota_gb),j=typeof J=="function"?J(L.id):null,S=j?Ie(j,j.problems?.[0]||"\u5F85\u8865"):"\u5F85\u8865",E=es(j?.cost_status),U=i?O:[O,z].filter(Boolean).join(" \xB7 ");return`
      <div class="cell-hover-card asset-cell-card">
        <div class="asset-cell-inline">
          <span class="asset-expiry-pill tone-${f}">${s(p)}</span>
          <span class="asset-inline-note">${s([U,`\u6708\u6210\u672C ${S}`].filter(Boolean).join(" \xB7 "))}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u8D44\u4EA7\u4FE1\u606F</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>\u5230\u671F\u65E5\u671F</span>
              <strong>${s(a(L.commercial?.expires_at))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5269\u4F59\u65F6\u95F4</span>
              <strong>${s(p)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u7EED\u8D39\u65B9\u5F0F</span>
              <strong>${s(O)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u5E26\u5BBD</span>
              <strong>${s(z)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6D41\u91CF</span>
              <strong>${s(K)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6708\u6210\u672C</span>
              <strong>${s(S)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>\u6210\u672C\u72B6\u6001</span>
              <strong>${s(E)}</strong>
            </div>
          </div>
        </div>
      </div>
    `}function _(L,D={}){return`
      <div class="table-actions node-table-actions">
        <a class="table-action-primary table-action-shell" href="${se(L.id)}">\u6253\u5F00\u7EC8\u7AEF</a>
        <a class="table-action-inline" href="${Q(L.id)}">\u67E5\u770B\u8BE6\u60C5</a>
      </div>
    `}function H(L,D={}){let i=D.variant||"ledger",d=D.showPlacement??i!=="preview",f=i==="preview",p=f?`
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
          `,O=L.map(z=>f?`
              <tr>
                <td>${c(z,{variant:i})}</td>
                <td>${o(z)}</td>
                ${d?`<td>${v(z)}</td>`:""}
                <td>${x(z)}</td>
                <td>${F(z)}</td>
                <td>${T(z,{compact:!0})}</td>
                <td>${_(z,{variant:i})}</td>
              </tr>
            `:`
              <tr>
                <td>${c(z,{variant:i})}</td>
                <td>${o(z)}</td>
                <td>${v(z)}</td>
                <td>${T(z)}</td>
                <td>${_(z,{variant:i})}</td>
              </tr>
            `).join("");return`
      <div class="table-shell">
        <table class="list-table ${i==="preview"?"list-table-preview":"list-table-ledger"}">
          ${p}
          <thead>
            <tr>
              <th>\u8282\u70B9</th>
              <th>\u72B6\u6001</th>
              ${f?`${d?"<th>\u5F52\u5C5E</th>":""}<th>\u516C\u7F51\u5730\u5740</th><th>\u914D\u7F6E</th><th>\u8D44\u4EA7</th>`:"<th>\u5F52\u5C5E\u4E0E\u63A5\u5165</th><th>\u8D44\u4EA7</th>"}
              <th>\u64CD\u4F5C</th>
            </tr>
          </thead>
          <tbody>${O}</tbody>
        </table>
      </div>
    `}return{nodeTable:H,renderNodeAssetCell:T,renderNodeIdentityCell:c,renderNodePlacementCell:v,renderNodeStatusCell:o,renderNodeTableActions:_}}function $o(t={}){let{getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:n}=t;function a(l,$,w){l.some(P=>P.title===$)||l.push({title:$,description:w})}function r(l,$,w){let P=[],C=w.find(I=>I.type==="init_alpine")||null,N=n(s($)?.skipped_reason||$?.reason_code||$?.error_message),y=l?.management?.access_mode||e(l),k=!l.commercial?.expires_at||l.commercial?.bandwidth_mbps==null||l.commercial?.traffic_quota_gb==null;return $||a(P,l.source==="bootstrap"?"\u7B49\u5F85\u81EA\u52A8\u9996\u63A2":"\u6267\u884C\u9996\u6B21\u63A2\u6D4B",l.source==="bootstrap"?"\u8282\u70B9\u5B8C\u6210 bootstrap \u540E\uFF0C\u5E73\u53F0\u4F1A\u81EA\u52A8\u8865\u4E00\u8F6E\u9996\u63A2\uFF1B\u5982\u679C\u8FDF\u8FDF\u6CA1\u6709\u7ED3\u679C\uFF0C\u518D\u624B\u52A8\u8865\u8DD1\u3002":"\u5148\u8DD1\u4E00\u8F6E\u771F\u5B9E\u63A2\u6D4B\uFF0C\u628A\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u548C\u4E0A\u6E38\u72B6\u6001\u786E\u8BA4\u4E0B\u6765\u3002"),$?.business_ready===!1&&a(P,"\u68C0\u67E5\u4E1A\u52A1\u5165\u53E3","\u7BA1\u7406\u94FE\u8DEF\u53EF\u80FD\u5DF2\u7ECF\u6062\u590D\uFF0C\u4F46\u5F53\u524D\u4E1A\u52A1\u5165\u53E3\u4ECD\u4E0D\u53EF\u8FBE\uFF0C\u5EFA\u8BAE\u4F18\u5148\u6392\u67E5\u5165\u53E3\u5730\u5740\u3001\u5165\u53E3\u7AEF\u53E3\u4E0E\u53D1\u5E03\u72B6\u6001\u3002"),$?.relay_upstream_ready===!1&&a(P,"\u68C0\u67E5\u5165\u53E3\u5230\u843D\u5730\u94FE\u8DEF","\u5F53\u524D relay \u5165\u53E3\u5230\u843D\u5730\u4E0A\u6E38\u94FE\u8DEF\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u6838\u5BF9\u5165\u53E3\u673A\u51FA\u53E3\u3001IPv6 \u53EF\u8FBE\u6027\u4E0E\u843D\u5730\u7AEF\u76D1\u542C\u72B6\u6001\u3002"),(N==="platform_ssh_key_missing"||N==="platform_ssh_key_invalid")&&a(P,"\u914D\u7F6E\u5E73\u53F0 SSH \u79C1\u94A5","\u5F53\u524D\u53EA\u80FD\u786E\u8BA4\u7AEF\u53E3\u53EF\u8FBE\uFF0C\u8FD8\u6CA1\u6709\u529E\u6CD5\u5B8C\u6210\u771F\u5B9E SSH \u63A5\u7BA1\u9A8C\u8BC1\u3002"),N==="ssh_permission_denied"&&a(P,"\u91CD\u65B0\u5199\u5165\u5E73\u53F0\u516C\u94A5","\u8282\u70B9\u80FD\u8FDE\u901A\uFF0C\u4F46\u5E73\u53F0\u516C\u94A5\u5C1A\u672A\u88AB\u5F53\u524D SSH \u7528\u6237\u63A5\u53D7\uFF0C\u5EFA\u8BAE\u91CD\u65B0\u8DD1 bootstrap \u6216\u8865\u5199 authorized_keys\u3002"),["tcp_connection_refused","tcp_timeout","tcp_host_unreachable","tcp_network_unreachable"].includes(N)&&a(P,"\u68C0\u67E5 SSH \u670D\u52A1","\u5148\u786E\u8BA4\u8282\u70B9 SSH \u76D1\u542C\u662F\u5426\u6B63\u5E38\uFF0C\u518D\u7EE7\u7EED\u521D\u59CB\u5316\u6216\u4E0B\u53D1\u6279\u91CF\u547D\u4EE4\u3002"),["ssh_timeout","ssh_no_route","ssh_connection_closed"].includes(N)&&y==="relay"&&a(P,"\u68C0\u67E5\u7BA1\u7406\u4E2D\u8F6C",l?.management?.proxy_host?"\u5F53\u524D\u8282\u70B9\u9700\u8981\u7ECF SSH \u4EE3\u7406\u63A5\u5165\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u4EE3\u7406\u4E3B\u673A\u5230\u76EE\u6807\u8282\u70B9\u4E4B\u95F4\u7684\u7BA1\u7406\u94FE\u8DEF\u662F\u5426\u7A33\u5B9A\u3002":"\u5F53\u524D\u8282\u70B9\u9700\u8981\u7ECF SSH \u8DF3\u677F\u63A5\u5165\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u5165\u53E3\u673A\u4E0E\u76EE\u6807\u8282\u70B9\u4E4B\u95F4\u7684\u7BA1\u7406\u94FE\u8DEF\u662F\u5426\u7A33\u5B9A\u3002"),N==="relay_tcp_forwarding_disabled"&&a(P,"\u8DF3\u677F\u7981\u7528\u4E86 TCP \u8F6C\u53D1","\u5F53\u524D\u7BA1\u7406\u4E2D\u8F6C\u4ECD\u5728\u5C1D\u8BD5\u6807\u51C6 SSH TCP \u8F6C\u53D1\uFF0C\u5EFA\u8BAE\u628A\u7B56\u7565\u5207\u5230\u81EA\u52A8\u6216 NC \u6865\u63A5\uFF0C\u6216\u5728\u8DF3\u677F\u673A\u653E\u5F00 AllowTcpForwarding\u3002"),N==="relay_exec_bridge_missing"&&a(P,"\u8DF3\u677F\u7F3A\u5C11 NC \u6865\u63A5\u80FD\u529B","\u5F53\u524D\u8DF3\u677F\u65E0\u6CD5\u505A\u547D\u4EE4\u6865\u63A5\uFF0C\u5EFA\u8BAE\u5B89\u88C5 nc / busybox nc\uFF0C\u6216\u6539\u56DE\u652F\u6301 TCP forwarding \u7684\u8DF3\u677F\u7B56\u7565\u3002"),N==="relay_target_unreachable_from_jump"&&a(P,"\u8DF3\u677F\u5230\u76EE\u6807\u7AEF\u53E3\u4E0D\u901A","\u63A7\u5236\u9762\u5DF2\u80FD\u8FDB\u8DF3\u677F\uFF0C\u4F46\u8DF3\u677F\u5230\u76EE\u6807\u8282\u70B9 SSH \u7AEF\u53E3\u4E0D\u901A\uFF0C\u4F18\u5148\u68C0\u67E5\u8DF3\u677F\u51FA\u53E3\u3001\u76EE\u6807\u9632\u706B\u5899\u548C\u76EE\u6807 SSH \u76D1\u542C\u3002"),N==="relay_jump_auth_failed"&&a(P,"\u5E73\u53F0\u8FD8\u4E0D\u80FD\u767B\u5F55\u8DF3\u677F","\u5148\u628A\u5E73\u53F0\u516C\u94A5\u5199\u5165\u8DF3\u677F\u8282\u70B9\uFF0C\u6216\u786E\u8BA4\u8DF3\u677F\u7BA1\u7406\u7528\u6237\u548C\u7AEF\u53E3\u8BBE\u7F6E\u6B63\u786E\uFF0C\u518D\u7EE7\u7EED\u9A8C\u8BC1\u4E2D\u8F6C\u7B56\u7565\u3002"),(l.status==="new"||C&&["new","failed"].includes(String(C.status||"").toLowerCase()))&&a(P,"\u6267\u884C\u521D\u59CB\u5316\u6A21\u677F","\u65B0\u8282\u70B9\u5EFA\u8BAE\u5148\u8865\u9F50\u57FA\u7840\u4F9D\u8D56\u3001\u65F6\u533A\u3001\u8BA1\u5212\u4EFB\u52A1\u548C\u5E73\u53F0\u76EE\u5F55\u3002"),y==="relay"&&!l.management?.relay_node_id&&!l.management?.relay_label&&!l.management?.proxy_host&&!l.management?.proxy_label&&a(P,"\u8865\u5168\u7BA1\u7406\u4E2D\u8F6C","\u5F53\u524D\u8282\u70B9\u5DF2\u6807\u8BB0\u4E3A\u7ECF SSH \u4E2D\u8F6C\uFF0C\u4F46\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u5B9E\u9645\u8DF3\u677F\u8282\u70B9\u6216\u4EE3\u7406\u4E3B\u673A\uFF0C\u540E\u7EED\u6392\u969C\u4F1A\u5F88\u8D39\u52B2\u3002"),k&&a(P,"\u8865\u9F50\u8D44\u4EA7\u53F0\u8D26","\u628A\u5230\u671F\u65F6\u95F4\u3001\u5E26\u5BBD\u548C\u6D41\u91CF\u989D\u5EA6\u8865\u5B8C\u6574\uFF0C\u540E\u7EED\u8282\u70B9\u6DD8\u6C70\u4E0E\u7EED\u8D39\u51B3\u7B56\u4F1A\u66F4\u6E05\u6670\u3002"),P.length<3&&a(P,"\u540C\u6B65\u5230\u9762\u677F","\u5F85\u8282\u70B9\u72B6\u6001\u7A33\u5B9A\u540E\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u628A\u5B83\u63A5\u5165\u4F60\u5DF2\u6709\u7684\u9762\u677F\u6216\u63A7\u5236\u7CFB\u7EDF\u3002"),P.slice(0,4)}return{buildNodeRecommendations:r,pushRecommendation:a}}function So(t={}){let{getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:n}=t,{nodeTable:a,renderNodeAssetCell:r,renderNodeIdentityCell:l,renderNodePlacementCell:$,renderNodeStatusCell:w,renderNodeTableActions:P}=_o(t),{buildNodeRecommendations:C,pushRecommendation:N}=$o({getAccessMode:e,getProbeSshStage:s,normalizeProbeCode:n});return{renderNodeStatusCell:w,renderNodeIdentityCell:l,renderNodePlacementCell:$,renderNodeAssetCell:r,renderNodeTableActions:P,pushRecommendation:N,buildNodeRecommendations:C,nodeTable:a}}function xo(t){let{assetModalTemplate:e,enrollModalTemplate:s,escapeHtml:n,getPlatformBaseUrl:a,manualModalTemplate:r,navGroups:l,platformSshStatusLabel:$,renderBootstrapCommandPair:w,shouldShowBootstrapHero:P,shouldShowProvisioningChips:C,tokenModalTemplate:N}=t,y={gauge:["M4.8 17.8a8.4 8.4 0 1 1 14.4 0","M12 13.2l3.4-4","M10.8 13.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0"],server:["M5.5 5.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z","M5.5 13.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z","M8 8h.01","M8 16h.01"],terminal:["M5 5.5h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z","m7.5 10 2.5 2.5-2.5 2.5","M13 15h4"],tasks:["M3.5 7h2.2l1.6-2.4L9.7 7","M13 6h7.5","M3.5 13h2.2l1.6-2.4L9.7 13","M13 12h7.5","M3.5 19h2.2l1.6-2.4L9.7 19","M13 18h7.5"],pulse:["M3 12.5h3.5L9 6l3.5 12L15 9.5l1.5 3H21"],key:["M11.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0","M10.6 10.6 19.8 19.8","M14.8 19.8 19.8 14.8"],users:["M8.8 4.6a3.3 3.3 0 1 1 0 6.6a3.3 3.3 0 1 1 0-6.6","M2.8 19.2a6 6 0 0 1 12 0","M15.8 5.6a3.3 3.3 0 0 1 0 4.6","M17.6 19.2a6 6 0 0 0-2.2-4.4"],sliders:["M4.5 7.5h15","M14 5v5","M4.5 12.5h15","M9 10v5","M4.5 17.5h15","M17 15v5"],send:["M20.5 3.5 3.9 10.1a.6.6 0 0 0 .05 1.12l6.5 2.3 2.3 6.5a.6.6 0 0 0 1.12.05z","M10.45 13.55 20.5 3.5"],user:["M15.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0","M4.8 20a7.2 7.2 0 0 1 14.4 0"],layers:["m12 3.8 8.4 4.1-8.4 4.1-8.4-4.1z","m3.6 12 8.4 4.1 8.4-4.1","m3.6 16.1 8.4 4.1 8.4-4.1"],network:["M8.6 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M20.2 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M14.4 17.2a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0","M7.4 9.4 10.8 15","M16.6 9.4 13.2 15","M9.2 6.8h6.2"],cloud:["M6.8 18.6a4.6 4.6 0 1 1 .9-9.1","M7.7 9.5a6.1 6.1 0 0 1 11.8 1.9","M19.5 11.4a3.6 3.6 0 0 1-.9 7.2","M6.8 18.6h11.8"]};function k(m){let h=y[m];return h?`<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${h.map(R=>`<path d="${R}"/>`).join("")}</svg>`:""}function I(m){return l.map(h=>`
        <div class="nav-group">
          <div class="nav-label">${h.label}</div>
          <div class="nav-list">
            ${h.items.map(R=>`
                <a class="nav-item ${R.key===m?"active":""}" href="${R.href}">
                  ${k(R.icon)}
                  <span class="nav-text">${R.label}</span>
                  <span>${R.key==="nodes"?'<span id="nav-node-count">0</span>':""}</span>
                </a>
              `).join("")}
          </div>
        </div>
      `).join("")}function A(m,h){let R=I(h),G=m.actions.map(Z=>{let X=Z.kind==="primary"?"button primary":"button",Q=Z.id?` id="${Z.id}"`:"";return Z.href?`<a class="${X}" href="${Z.href}"${Q}>${Z.label}</a>`:`<button class="${X}"${Q}>${Z.label}</button>`}).join(""),W=P(),J=C(),Y=['<div class="chip"><span>\u73AF\u5883</span><strong>\u672C\u5730\u63A7\u5236\u9762</strong></div>','<div class="chip"><span>\u63A7\u5236\u9762</span><strong id="service-state">\u5728\u7EBF</strong></div>'];return J&&(Y.push('<div class="chip"><span>\u6CE8\u518C\u4EE4\u724C</span><strong id="current-bootstrap-token">\u672A\u914D\u7F6E</strong></div>'),Y.push(`<div class="chip"><span>\u7EB3\u7BA1\u5730\u5740</span><strong id="current-bootstrap-base">${n(a())}</strong></div>`)),Y.push(`<div class="chip"><span>SSH \u5BC6\u94A5</span><strong id="current-platform-ssh">${n($())}</strong></div>`),`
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
            <h1>\u7CFB\u7EDF\u7BA1\u7406</h1>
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
          ${R}
        </nav>
      </aside>
      <main class="content">
        <div class="topbar fade-up">
          <div class="topbar-left">${Y.join("")}</div>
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
          <h2>${m.title}</h2>
          ${m.subtitle?`<p>${m.subtitle}</p>`:""}
        </div>
        ${W?`<section class="page-hero fade-up">
          <span class="eyebrow">${m.title}</span>
          <h2>${m.title}</h2>
          <p>${m.subtitle}</p>
          <div class="console">
            <div class="console-head">
              <div class="dots"><span></span><span></span><span></span></div>
              <span>\u9ED8\u8BA4\u7EB3\u7BA1\u6B65\u9AA4</span>
            </div>
            <div id="bootstrap-command">${w(null,{singleScript:!0,compact:!0,mirrorId:"bootstrap-command-mirror",prepareId:"bootstrap-command-prepare",enrollId:"bootstrap-command-enroll"})}</div>
          </div>
        </section>`:""}
        <div id="page-content"></div>
      </main>
    </div>
    ${s()}
    ${r()}
    ${e()}
    ${N()}
  `}return{shellTemplate:A}}function wo(t={}){let{documentRef:e=document}=t;function s(l,$){l.dataset.escapeBound!=="1"&&(l.dataset.escapeBound="1",e.addEventListener("keydown",w=>{if(!l.classList.contains("open"))return;if(w.key==="Escape"){$();return}if(w.key!=="Tab")return;let P=[...l.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter(y=>y.getClientRects().length>0);if(P.length===0)return;let C=P[0],N=P[P.length-1];w.shiftKey&&e.activeElement===C?(w.preventDefault(),N.focus()):!w.shiftKey&&e.activeElement===N&&(w.preventDefault(),C.focus())}))}function n({modal:l,openButton:$,closeButton:w,form:P,resetButton:C,message:N,open:y,close:k}){$?.addEventListener("click",y),w.addEventListener("click",k),l.addEventListener("click",I=>{I.target===l&&k()}),C?.addEventListener("click",()=>{P.reset(),N.innerHTML=""})}function a({modal:l,closeButton:$,close:w,resetButton:P,fillForm:C}){$.onclick=w,l.onclick=N=>{N.target===l&&w()},P&&(P.onclick=C)}function r({openButton:l,onOpenCurrentNode:$,onOpenFromNodeId:w}){l&&(l.onclick=$),e.body?.dataset.assetModalTriggerBound!=="1"&&(e.body&&(e.body.dataset.assetModalTriggerBound="1"),e.addEventListener("click",P=>{let C=P.target instanceof Element?P.target.closest("[data-open-asset-modal]"):null;C&&w(C.getAttribute("data-open-asset-modal"))}))}return{bindAssetModalCoreEvents:a,bindAssetModalOpenTriggers:r,bindEscapeClose:s,bindManualModalEvents:n}}function ko(t={}){let{toNumberOrNull:e,findNodeById:s=()=>null}=t;function n(y){return y?.name||y?.hostname||y?.facts?.hostname||y?.id||null}function a({nodeId:y,fallbackLabel:k,fallbackRegion:I}){let A=String(y||"").trim()||null,m=A?s(A):null;return{relay_node_id:A,relay_label:n(m)||String(k||"").trim()||null,relay_region:m?ge(m.labels?.region,{scope:"region"}):ge(I,{scope:"region"})}}function r(y){return String(y||"").trim()||null}function l({externalHost:y,externalPort:k,internalHost:I,internalPort:A,fallback:m=null}){return!y||!k||!A?m:I&&I!==y?"nat":k===A?"direct":"nat"}function $(y){let k=String(y.get("access_mode")||"").trim()||"direct",I=r(y.get("entry_host")),A=e(y.get("entry_port")),m=r(y.get("business_internal_host")),h=e(y.get("business_internal_port")),R=l({externalHost:I,externalPort:A,internalHost:m,internalPort:h}),G=k==="relay"?a({nodeId:y.get("relay_node_id"),fallbackLabel:y.get("relay_label"),fallbackRegion:y.get("relay_region")}):null;return{access_mode:k,entry_region:ge(y.get("entry_region"),{scope:"entry"}),route_direction:r(y.get("route_direction")),entry_host:I,entry_port:A,internal_host:m,internal_port:h,topology:R,nat_mode:R==="nat"?"port_mapping":null,relay_node_id:G?.relay_node_id??null,relay_label:G?.relay_label??null,relay_region:G?.relay_region??null,route_note:String(y.get("route_note")||"").trim()||null}}function w(y){let k=String(y.get("management_access_mode")||"").trim()||"direct",I=r(y.get("management_ssh_host")),A=e(y.get("management_ssh_port")),m=r(y.get("management_internal_host")),h=e(y.get("management_internal_port")),R=l({externalHost:I,externalPort:A,internalHost:m,internalPort:h}),G=k==="relay"?a({nodeId:y.get("management_relay_node_id"),fallbackLabel:y.get("management_relay_label"),fallbackRegion:y.get("management_relay_region")}):null;return{access_mode:k,ssh_host:I,ssh_port:A,ssh_internal_host:m,ssh_internal_port:h,topology:R,relay_strategy:k==="relay"?String(y.get("management_relay_strategy")||"").trim()||"auto":null,relay_node_id:G?.relay_node_id??null,relay_label:G?.relay_label??null,relay_region:G?.relay_region??null,proxy_host:k==="relay"&&String(y.get("management_proxy_host")||"").trim()||null,proxy_port:k==="relay"?e(y.get("management_proxy_port")):null,proxy_user:k==="relay"&&String(y.get("management_proxy_user")||"").trim()||null,proxy_label:k==="relay"&&String(y.get("management_proxy_label")||"").trim()||null,ssh_user:String(y.get("management_ssh_user")||"").trim()||null,route_note:String(y.get("management_route_note")||"").trim()||null}}function P(y,{networking:k,management:I}){let A=r(y.get("service_listen_host")),m=e(y.get("service_listen_port"));return{management:{kind:"management",protocol:"ssh",host:I.ssh_host,port:I.ssh_port,external_host:I.ssh_host,external_port:I.ssh_port,internal_host:I.ssh_internal_host,internal_port:I.ssh_internal_port,topology:I.topology,ssh_user:I.ssh_user},business_ingress:{kind:"business_ingress",protocol:null,host:k.entry_host,port:k.entry_port,external_host:k.entry_host,external_port:k.entry_port,internal_host:k.internal_host,internal_port:k.internal_port,topology:k.topology},service_listen:{kind:"service_listen",protocol:null,host:m?A||"0.0.0.0":A,port:m,listen_host:m?A||"0.0.0.0":A,listen_port:m,internal_host:m?A||"0.0.0.0":A,internal_port:m,topology:"internal"}}}function C(y){let k=String(y.get("provider_id")||"").trim()||null,I=String(y.get("provider")||"").trim()||null,A=$(y),m=w(y),h=r(y.get("service_listen_host")),R=e(y.get("service_listen_port"));return{hostname:String(y.get("hostname")||"").trim(),provider_id:k,provider:I||null,region:ge(y.get("region"),{scope:"region"}),role:String(y.get("role")||"").trim()||null,public_ipv4:String(y.get("public_ipv4")||"").trim()||null,public_ipv6:String(y.get("public_ipv6")||"").trim()||null,private_ipv4:String(y.get("private_ipv4")||"").trim()||null,ssh_port:m.ssh_internal_port??m.ssh_port??22,memory_mb:e(y.get("memory_mb")),bandwidth_mbps:e(y.get("bandwidth_mbps")),traffic_quota_gb:e(y.get("traffic_quota_gb")),traffic_used_gb:e(y.get("traffic_used_gb")),expires_at:String(y.get("expires_at")||"").trim()||null,billing_cycle:String(y.get("billing_cycle")||"").trim()||null,billing_amount:e(y.get("billing_amount")),billing_currency:String(y.get("billing_currency")||"").trim()||null,amortization_months:e(y.get("amortization_months")),overage_price_per_gb:e(y.get("overage_price_per_gb")),extra_fixed_monthly_cost:e(y.get("extra_fixed_monthly_cost")),billing_started_at:String(y.get("billing_started_at")||"").trim()||null,auto_renew:y.get("auto_renew")==="on",cost_note:String(y.get("cost_note")||"").trim()||null,note:String(y.get("note")||"").trim()||null,service_listen_host:h,service_listen_port:R,os_name:"\u5F85\u8865\u5145",status:"active",networking:A,management:m,endpoints:P(y,{networking:A,management:m})}}function N(y){let k=String(y.get("provider_id")||"").trim()||null,I=$(y),A=w(y),m=r(y.get("service_listen_host")),h=e(y.get("service_listen_port"));return{...A.ssh_internal_port!==null?{ssh_port:A.ssh_internal_port}:{},provider_id:k,provider:String(y.get("provider")||"").trim()||null,region:ge(y.get("region"),{scope:"region"}),role:String(y.get("role")||"").trim()||null,public_ipv4:String(y.get("public_ipv4")||"").trim()||null,public_ipv6:String(y.get("public_ipv6")||"").trim()||null,private_ipv4:String(y.get("private_ipv4")||"").trim()||null,billing_cycle:String(y.get("billing_cycle")||"").trim()||null,billing_amount:e(y.get("billing_amount")),billing_currency:String(y.get("billing_currency")||"").trim()||null,amortization_months:e(y.get("amortization_months")),overage_price_per_gb:e(y.get("overage_price_per_gb")),extra_fixed_monthly_cost:e(y.get("extra_fixed_monthly_cost")),billing_started_at:String(y.get("billing_started_at")||"").trim()||null,expires_at:String(y.get("expires_at")||"").trim()||null,auto_renew:y.get("auto_renew")==="on",bandwidth_mbps:e(y.get("bandwidth_mbps")),traffic_quota_gb:e(y.get("traffic_quota_gb")),traffic_used_gb:e(y.get("traffic_used_gb")),cost_note:String(y.get("cost_note")||"").trim()||null,note:String(y.get("note")||"").trim()||null,service_listen_host:m,service_listen_port:h,networking:I,management:A,endpoints:P(y,{networking:I,management:A})}}return{buildAssetPayload:N,buildManualNodePayload:C,collectBusinessRoutePayload:$,collectManagementPayload:w}}var To=[["CNY","CNY \xB7 \u4EBA\u6C11\u5E01"],["USD","USD \xB7 \u7F8E\u5143"],["EUR","EUR \xB7 \u6B27\u5143"],["HKD","HKD \xB7 \u6E2F\u5E01"],["SGD","SGD \xB7 \u65B0\u52A0\u5761\u5143"],["JPY","JPY \xB7 \u65E5\u5143"],["KRW","KRW \xB7 \u97E9\u5143"],["BRL","BRL \xB7 \u5DF4\u897F\u96F7\u4E9A\u5C14"],["GBP","GBP \xB7 \u82F1\u9551"],["AUD","AUD \xB7 \u6FB3\u5143"],["CAD","CAD \xB7 \u52A0\u5143"],["MYR","MYR \xB7 \u9A6C\u6765\u897F\u4E9A\u6797\u5409\u7279"],["THB","THB \xB7 \u6CF0\u94E2"],["VND","VND \xB7 \u8D8A\u5357\u76FE"],["IDR","IDR \xB7 \u5370\u5C3C\u76FE"],["PHP","PHP \xB7 \u83F2\u5F8B\u5BBE\u6BD4\u7D22"],["INR","INR \xB7 \u5370\u5EA6\u5362\u6BD4"]];function ts(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function Co(t){return String(t||"").trim().toUpperCase()}function ss(t="",e={}){let s=Co(t),n=e.includeEmpty!==!1,a=String(e.emptyLabel||"\u672A\u586B\u5199"),r=new Set(To.map(([$])=>$)),l=s&&!r.has(s)?`<option value="${ts(s)}" selected>${ts(s)} \xB7 \u5F53\u524D\u503C</option>`:"";return`
    ${n?`<option value="">${ts(a)}</option>`:""}
    ${To.map(([$,w])=>`
          <option value="${ts($)}"${s===$?" selected":""}>${ts(w)}</option>
        `).join("")}
    ${l}
  `}function Eo(t,e){if(!(t instanceof HTMLSelectElement))return;let s=Co(e);if(!s){t.value="";return}if(![...t.options].some(a=>a.value===s)){let a=new Option(`${s} \xB7 \u5F53\u524D\u503C`,s,!0,!0);t.add(a)}t.value=s}var Io=[["\u6708\u4ED8","\u6708\u4ED8"],["\u5B63\u4ED8","\u5B63\u4ED8"],["\u5E74\u4ED8","\u5E74\u4ED8"],["\u5468\u4ED8","\u5468\u4ED8"],["\u65E5\u4ED8","\u65E5\u4ED8"],["\u5C0F\u65F6\u4ED8","\u5C0F\u65F6\u4ED8"],["\u4E00\u6B21\u6027","\u4E00\u6B21\u6027"]];function ns(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function Zn(t="",e={}){let s=String(t||"").trim(),n=String(e.emptyLabel||"\u672A\u586B\u5199"),a=e.includeEmpty!==!1,r=new Set(Io.map(([$])=>$)),l=s&&!r.has(s)?`<option value="${ns(s)}" selected>${ns(s)} \xB7 \u5F53\u524D\u503C</option>`:"";return`
    ${a?`<option value="">${ns(n)}</option>`:""}
    ${Io.map(([$,w])=>`
          <option value="${ns($)}"${s===$?" selected":""}>${ns(w)}</option>
        `).join("")}
    ${l}
  `}function Lo(){function t(){return`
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
                  ${Zn()}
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
                  ${Zn()}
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
    `}return{assetModalTemplate:e,manualModalTemplate:t}}function Po(t){let{appState:e,documentRef:s=document,escapeHtml:n,fetchImpl:a=fetch,formatDateInput:r,getCurrentNode:l,getNodeDisplayName:$,page:w,refreshRuntimeData:P,renderCurrentContent:C,toNumberOrNull:N,upsertNode:y}=t,{assetModalTemplate:k,manualModalTemplate:I}=Lo(),{bindLocationAutocomplete:A}=Xa({documentRef:s}),{buildAssetPayload:m,buildManualNodePayload:h}=ko({findNodeById:i=>e.nodes.find(d=>d.id===i)||null,toNumberOrNull:N}),{bindAssetModalCoreEvents:R,bindAssetModalOpenTriggers:G,bindEscapeClose:W,bindManualModalEvents:J}=wo({documentRef:s});function Y(i=null){e.assetEditor.targetNodeId=i||null}function Z(i=null){let d=String(i||"").trim(),f=['<option value="">\u672A\u7ED1\u5B9A\u5382\u5546\u53F0\u8D26</option>',...e.providers.map(p=>{let O=String(p.id||""),z=O===d?" selected":"",K=p.account_name?`${p.name||p.id} \xB7 ${p.account_name}`:p.name||p.id;return`<option value="${n(O)}"${z}>${n(K)}</option>`})];return d&&!e.providers.some(p=>String(p.id||"")===d)&&f.push(`<option value="${n(d)}" selected>${n(`${d} \xB7 \u5F53\u524D\u53F0\u8D26\u5DF2\u4E0D\u5B58\u5728`)}</option>`),f.join("")}function X(i,d){if(!i||!d)return;let f=e.providers.find(p=>p.id===i.value);if(f){d.value=f.name||"",d.readOnly=!0,d.dataset.lockedByProvider="1";return}d.dataset.lockedByProvider==="1"&&(d.value=""),d.readOnly=!1,delete d.dataset.lockedByProvider}function Q(i,d,f){i&&(i.value=ge(d,{scope:f})||String(d||"").trim()||"")}function se(i=null,d={}){let f=String(i||"").trim(),p=String(d.excludeNodeId||"").trim(),O=d.placeholder||"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8282\u70B9",z=[...e.nodes].filter(K=>String(K?.id||"")!==p).sort((K,j)=>$(K).localeCompare($(j),"zh-Hans-CN"));return[`<option value="">${n(O)}</option>`,...z.map(K=>{let j=String(K?.id||""),S=j===f?" selected":"",E=$e(K?.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0\u56FD\u5BB6"}),U=`${$(K)} \xB7 ${E}`;return`<option value="${n(j)}"${S}>${n(U)}</option>`}),...f&&!z.some(K=>String(K?.id||"")===f)?[`<option value="${n(f)}" selected>${n(`${f} \xB7 \u5F53\u524D\u8282\u70B9\u53F0\u8D26\u91CC\u5DF2\u4E0D\u5B58\u5728`)}</option>`]:[]].join("")}function F(i,d={}){if(!i)return;let f=d.businessModeSelector?i.querySelector(d.businessModeSelector):null,p=d.managementModeSelector?i.querySelector(d.managementModeSelector):null;i.querySelectorAll("[data-business-relay-field]").forEach(O=>{O.hidden=f?f.value!=="relay":!1}),i.querySelectorAll("[data-management-relay-field]").forEach(O=>{O.hidden=p?p.value!=="relay":!1})}function x(i={}){let d=N(i.managementPort),f=N(i.managementInternalPort);return!!(String(i.businessMode||"").trim()==="relay"||String(i.managementMode||"").trim()==="relay"||String(i.proxyHost||"").trim()||String(i.routeDirection||"").trim()||String(i.entryHost||"").trim()||String(i.entryPort||"").trim()||String(i.businessInternalHost||"").trim()||String(i.businessInternalPort||"").trim()||String(i.serviceListenHost||"").trim()||String(i.serviceListenPort||"").trim()||String(i.managementHost||"").trim()||d!==null&&d!==22||String(i.managementInternalHost||"").trim()||f!==null&&f!==22)}function M(i,d){let f=s.getElementById(i);f&&(f.value=d??"")}function u(i={}){return i.external_host||i.host||""}function o(i={}){return i.external_port??i.port??null}function c(i={}){return i.internal_host||""}function v(i={}){return i.internal_port??null}function g(i={}){return i.listen_host||i.host||i.internal_host||""}function T(i={}){return i.listen_port??i.port??i.internal_port??null}function _(i,d,f=[]){if(!i||typeof d!="function")return;let p=()=>{x(d())&&(i.open=!0)};f.forEach(O=>{O?.addEventListener("input",p),O?.addEventListener("change",p)})}function H(i=e.nodes){let d=e.assetEditor.targetNodeId;if(d){let f=i.find(p=>p.id===d);if(f)return f}return l(i)}function L(){let i=s.getElementById("manual-modal"),d=s.getElementById("open-manual-modal"),f=s.getElementById("close-manual-modal"),p=s.getElementById("manual-node-form"),O=s.getElementById("manual-reset"),z=s.getElementById("manual-message"),K=s.getElementById("manual-provider-id"),j=s.getElementById("manual-provider"),S=s.getElementById("manual-region"),E=s.getElementById("manual-entry-region"),U=s.getElementById("manual-relay-node-id"),B=s.getElementById("manual-management-relay-node-id"),b=s.getElementById("manual-access-mode"),V=s.getElementById("manual-management-access-mode"),te=s.getElementById("manual-route-direction"),ae=s.getElementById("manual-entry-host"),ne=s.getElementById("manual-entry-port"),q=s.getElementById("manual-business-internal-host"),le=s.getElementById("manual-business-internal-port"),ue=s.getElementById("manual-service-listen-host"),me=s.getElementById("manual-service-listen-port"),be=s.getElementById("manual-management-ssh-host"),de=s.getElementById("manual-management-ssh-port"),ye=s.getElementById("manual-management-internal-host"),qe=s.getElementById("manual-management-internal-port"),he=s.getElementById("manual-management-proxy-host"),_e=s.getElementById("manual-routing-advanced");if(!i||!f||!p||!z||i.dataset.bound==="1")return;i.dataset.bound="1";let fe=()=>({businessMode:b?.value,managementMode:V?.value,proxyHost:he?.value,routeDirection:te?.value,entryHost:ae?.value,entryPort:ne?.value,businessInternalHost:q?.value,businessInternalPort:le?.value,serviceListenHost:ue?.value,serviceListenPort:me?.value,managementHost:be?.value,managementPort:de?.value,managementInternalHost:ye?.value,managementInternalPort:qe?.value}),He=()=>{K&&(K.innerHTML=Z(K.value||null)),Q(S,S?.value,"region"),Q(E,E?.value,"entry"),U&&(U.innerHTML=se(U.value||null,{placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9"})),B&&(B.innerHTML=se(B.value||null,{placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F"})),X(K,j),F(p,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),_e&&(_e.open=x(fe()))},Ue=()=>{He(),i.classList.add("open"),f.focus()},Ae=()=>{i.classList.remove("open"),d?.focus()};J({modal:i,openButton:d,closeButton:f,form:p,resetButton:O,message:z,open:Ue,close:Ae}),A(i),K?.addEventListener("change",()=>{X(K,j)}),b?.addEventListener("change",()=>{F(p,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),_e&&x(fe())&&(_e.open=!0)}),V?.addEventListener("change",()=>{F(p,{businessModeSelector:"#manual-access-mode",managementModeSelector:"#manual-management-access-mode"}),_e&&x(fe())&&(_e.open=!0)}),he?.addEventListener("input",()=>{_e&&x(fe())&&(_e.open=!0)}),_(_e,fe,[te,ae,ne,q,le,ue,me,be,de,ye,qe,he]),O?.addEventListener("click",()=>{setTimeout(He,0)}),p.addEventListener("submit",async Je=>{Je.preventDefault(),z.innerHTML="";let re=new FormData(p),we=h(re);try{let Me=await a("/api/v1/nodes/manual",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(we)}),je=await Me.json();if(!Me.ok)throw new Error(je.details?.join("\uFF0C")||je.message||"\u4FDD\u5B58\u5931\u8D25");y(je.node),await P?.(),C(),z.innerHTML='<div class="message success">\u8282\u70B9\u5DF2\u5F55\u5165\u6210\u529F\uFF0C\u5217\u8868\u5DF2\u66F4\u65B0\u3002</div>',setTimeout(()=>{p.reset(),z.innerHTML="",Ae()},600)}catch(Me){z.innerHTML=`<div class="message error">${Me instanceof Error?Me.message:"\u4FDD\u5B58\u5931\u8D25"}</div>`}}),W(i,Ae)}function D(){let i=s.getElementById("asset-modal"),d=s.getElementById("open-asset-modal"),f=s.getElementById("close-asset-modal"),p=s.getElementById("asset-form"),O=s.getElementById("asset-reset"),z=s.getElementById("asset-message"),K=s.getElementById("asset-node-summary"),j=s.getElementById("asset-provider-id"),S=s.getElementById("asset-provider"),E=s.getElementById("asset-region"),U=s.getElementById("asset-entry-region"),B=s.getElementById("asset-relay-node-id"),b=s.getElementById("asset-management-relay-node-id"),V=s.getElementById("asset-access-mode"),te=s.getElementById("asset-management-access-mode"),ae=s.getElementById("asset-route-direction"),ne=s.getElementById("asset-entry-host"),q=s.getElementById("asset-entry-port"),le=s.getElementById("asset-business-internal-host"),ue=s.getElementById("asset-business-internal-port"),me=s.getElementById("asset-service-listen-host"),be=s.getElementById("asset-service-listen-port"),de=s.getElementById("asset-management-ssh-host"),ye=s.getElementById("asset-management-ssh-port"),qe=s.getElementById("asset-management-internal-host"),he=s.getElementById("asset-management-internal-port"),_e=s.getElementById("asset-management-proxy-host"),fe=s.getElementById("asset-routing-advanced");if(!i||!f||!p||!z)return;let He=()=>({businessMode:V?.value,managementMode:te?.value,proxyHost:_e?.value,routeDirection:ae?.value,entryHost:ne?.value,entryPort:q?.value,businessInternalHost:le?.value,businessInternalPort:ue?.value,serviceListenHost:me?.value,serviceListenPort:be?.value,managementHost:de?.value,managementPort:ye?.value,managementInternalHost:qe?.value,managementInternalPort:he?.value}),Ue=()=>{let re=H(e.nodes);if(!re){K&&(K.textContent="\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A-");return}let we=re.endpoints?.management||{},Me=re.endpoints?.business_ingress||{},je=re.endpoints?.service_listen||{},dt=u(we)||re.management?.ssh_host||re.ssh_host||"",ze=o(we)??re.management?.ssh_port??re.ssh_port??re.facts?.ssh_port??22,Ve=c(we)||re.management?.ssh_internal_host||re.management?.internal_ssh_host||re.management?.internal_host||"",$t=v(we)??re.management?.ssh_internal_port??re.management?.internal_ssh_port??re.management?.internal_port??"",ct=u(Me)||re.networking?.entry_host||"",St=o(Me)??re.networking?.entry_port??"",Dt=c(Me)||re.networking?.internal_host||"",Ht=v(Me)??re.networking?.internal_port??"",Ke=g(je),xt=T(je);K&&(K.textContent=`\u5F53\u524D\u7F16\u8F91\u8282\u70B9\uFF1A${$(re)} \xB7 ${re.id}`),j&&(j.innerHTML=Z(re.provider_id||null)),Q(E,re.labels?.region,"region"),Q(U,re.networking?.entry_region,"entry"),B&&(B.innerHTML=se(re.networking?.relay_node_id||null,{excludeNodeId:re.id,placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u5165\u53E3\u8282\u70B9"})),b&&(b.innerHTML=se(re.management?.relay_node_id||null,{excludeNodeId:re.id,placeholder:"\u672A\u9009\u62E9\u5DF2\u7EB3\u7BA1\u8DF3\u677F"})),s.getElementById("asset-provider").value=re.labels?.provider||"",s.getElementById("asset-role").value=re.labels?.role||"",s.getElementById("asset-public-ip").value=re.facts?.public_ipv4||"",s.getElementById("asset-public-ipv6").value=re.facts?.public_ipv6||"",s.getElementById("asset-private-ip").value=re.facts?.private_ipv4||"",s.getElementById("asset-billing").value=re.commercial?.billing_cycle||"",s.getElementById("asset-billing-amount").value=re.commercial?.billing_amount??"",Eo(s.getElementById("asset-billing-currency"),re.commercial?.billing_currency||""),s.getElementById("asset-amortization-months").value=re.commercial?.amortization_months??"",s.getElementById("asset-overage-price").value=re.commercial?.overage_price_per_gb??"",s.getElementById("asset-extra-fixed-cost").value=re.commercial?.extra_fixed_monthly_cost??"",s.getElementById("asset-billing-started-at").value=r(re.commercial?.billing_started_at),s.getElementById("asset-expire").value=r(re.commercial?.expires_at),s.getElementById("asset-access-mode").value=re.networking?.access_mode||"direct",M("asset-route-direction",re.networking?.route_direction||""),M("asset-entry-host",ct),M("asset-entry-port",St),M("asset-business-internal-host",Dt),M("asset-business-internal-port",Ht),M("asset-service-listen-host",Ke),M("asset-service-listen-port",xt),M("asset-management-ssh-host",dt),M("asset-management-ssh-port",ze),s.getElementById("asset-management-access-mode").value=re.management?.access_mode||"direct",s.getElementById("asset-management-ssh-user").value=re.management?.ssh_user||"",M("asset-management-internal-host",Ve),M("asset-management-internal-port",$t),s.getElementById("asset-management-relay-strategy").value=re.management?.relay_strategy||"auto",s.getElementById("asset-management-proxy-host").value=re.management?.proxy_host||"",s.getElementById("asset-management-proxy-port").value=re.management?.proxy_port??"",s.getElementById("asset-management-proxy-user").value=re.management?.proxy_user||"",s.getElementById("asset-management-proxy-label").value=re.management?.proxy_label||"",s.getElementById("asset-auto-renew").checked=!!re.commercial?.auto_renew,s.getElementById("asset-bandwidth").value=re.commercial?.bandwidth_mbps??"",s.getElementById("asset-traffic-quota").value=re.commercial?.traffic_quota_gb??"",s.getElementById("asset-traffic-used").value=re.commercial?.traffic_used_gb??"",s.getElementById("asset-route-note").value=re.networking?.route_note||"",s.getElementById("asset-management-route-note").value=re.management?.route_note||"",s.getElementById("asset-cost-note").value=re.commercial?.cost_note||"",s.getElementById("asset-note").value=re.commercial?.note||"",X(j,S),F(p,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&(fe.open=x(He()))},Ae=()=>{Ue(),z.innerHTML="",i.classList.add("open")},Je=()=>{i.classList.remove("open"),w!=="node-detail"&&Y(null)};i.dataset.coreBound!=="1"&&(i.dataset.coreBound="1",A(i),j?.addEventListener("change",()=>{X(j,S)}),V?.addEventListener("change",()=>{F(p,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&x(He())&&(fe.open=!0)}),te?.addEventListener("change",()=>{F(p,{businessModeSelector:"#asset-access-mode",managementModeSelector:"#asset-management-access-mode"}),fe&&x(He())&&(fe.open=!0)}),_e?.addEventListener("input",()=>{fe&&x(He())&&(fe.open=!0)}),_(fe,He,[ae,ne,q,le,ue,me,be,de,ye,qe,he,_e]),O?.addEventListener("click",()=>{setTimeout(Ue,0)}),R({modal:i,closeButton:f,close:Je,resetButton:O,fillForm:Ue}),p.onsubmit=async re=>{re.preventDefault(),z.innerHTML="";let we=p.querySelector('button[type="submit"]');if(we?.dataset.submitting==="true")return;let Me=new FormData(p),je=H(e.nodes);if(!je){z.innerHTML='<div class="message error">\u5F53\u524D\u8282\u70B9\u4E0D\u5B58\u5728\u3002</div>';return}let dt=m(Me);we&&(we.dataset.submitting="true",we.disabled=!0);try{let ze=await a(`/api/v1/nodes/${encodeURIComponent(je.id)}/assets`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(dt)}),Ve=await ze.json();if(!ze.ok)throw new Error(Ve.details?.join("\uFF0C")||Ve.message||"\u4FDD\u5B58\u5931\u8D25");y(Ve.node),await P?.(),C(),z.innerHTML='<div class="message success">\u8D44\u4EA7\u4FE1\u606F\u5DF2\u66F4\u65B0\u3002</div>',setTimeout(()=>{z.innerHTML="",Je()},500)}catch(ze){z.innerHTML=`<div class="message error">${ze instanceof Error?ze.message:"\u4FDD\u5B58\u5931\u8D25"}</div>`}finally{we&&(delete we.dataset.submitting,we.disabled=!1)}},W(i,Je)),G({openButton:d,onOpenCurrentNode:()=>{let re=l(e.nodes);Y(re?.id||null),Ae()},onOpenFromNodeId:re=>{Y(re),Ae()}})}return{assetModalTemplate:k,manualModalTemplate:I,setupAssetModal:D,setupManualModal:L}}function No(t={}){let{getPlatformSshKeyState:e}=t;function s($=e()){let w=typeof $=="string"?$:$?.status;return w==="ready"?"active":w==="partial"?"degraded":w==="invalid"?"failed":"new"}function n($=e()){let w=typeof $=="string"?$:$?.status;return w==="ready"?"\u5DF2\u5C31\u7EEA":w==="partial"?"\u7F3A\u5C11\u516C\u94A5":w==="invalid"?"\u79C1\u94A5\u5F02\u5E38":"\u5F85\u751F\u6210"}function a($=e()){let w=typeof $=="string"?$:$?.source;return w==="env"?"\u73AF\u5883\u53D8\u91CF":w==="managed"?"\u5E73\u53F0\u6258\u7BA1":"\u5C1A\u672A\u914D\u7F6E"}function r($=e()){return $?.bootstrap_ready?"\u53EF\u81EA\u52A8\u5199\u5165 authorized_keys":$?.available?"\u79C1\u94A5\u53EF\u7528\uFF0C\u4F46\u6682\u65F6\u4E0D\u80FD\u81EA\u52A8\u6CE8\u5165\u516C\u94A5":"\u5C1A\u4E0D\u80FD\u81EA\u52A8\u6CE8\u5165"}function l($=e()){let w=String($?.public_key||"").trim();return w?w.length>110?`${w.slice(0,108)}...`:w:"\u5F53\u524D\u8FD8\u6CA1\u6709\u5E73\u53F0\u516C\u94A5"}return{formatPlatformPublicKeyPreview:l,formatPlatformSshBootstrapState:r,formatPlatformSshSource:a,platformSshStatusClass:s,platformSshStatusLabel:n}}function Ao(t={}){let{escapeHtml:e,getBootstrapScriptUrl:s,getPlatformBaseUrl:n,getPrimaryBootstrapToken:a,shellQuote:r}=t;function l(){return'command -v apk >/dev/null 2>&1 && { apk update && apk add --no-cache curl openssh ca-certificates; } || echo "\u5F53\u524D\u4E0D\u662F Alpine\uFF0C\u6216 apk \u4E0D\u53EF\u7528" >&2; ssh-keygen -A >/dev/null 2>&1 || true; rc-update add sshd default >/dev/null 2>&1 || true; rc-service sshd start >/dev/null 2>&1 || /usr/sbin/sshd >/dev/null 2>&1 || true'}function $(){return"command -v apk >/dev/null 2>&1 && [ -f /etc/apk/repositories ] && [ ! -f /etc/apk/repositories.airport.bak ] && cp /etc/apk/repositories /etc/apk/repositories.airport.bak 2>/dev/null || true; command -v apk >/dev/null 2>&1 && [ -f /etc/apk/repositories ] && sed -i 's#https\\?://[^ ]*alpinelinux\\.org/alpine#https://mirrors.aliyun.com/alpine#g' /etc/apk/repositories || true"}function w(y=null,k={}){let I=P(y,k);if(!I)return"# \u8BF7\u5148\u521B\u5EFA\u4E00\u4E2A\u53EF\u7528\u7684\u6CE8\u518C\u4EE4\u724C";let A=r(I);return`if command -v curl >/dev/null 2>&1; then curl -fsSL ${A} | sh; elif command -v wget >/dev/null 2>&1; then wget -qO- ${A} | sh; else echo "\u8BF7\u5148\u5B89\u88C5 curl \u6216 wget \u540E\u518D\u6267\u884C\u63A5\u7BA1" >&2; fi`}function P(y=null,k={}){let I=y||a()?.token||"";if(!I)return"";let A=k.sshPort||"22",m=String(k.hostname||"").trim(),h=String(k.publicIpv4||"").trim(),R=String(k.provider||"").trim(),G=String(k.region||"").trim(),W=new URL("/bootstrap/enroll.sh",`${n()}/`);return W.searchParams.set("token",I),W.searchParams.set("ssh_port",A),m&&W.searchParams.set("hostname",m),h&&W.searchParams.set("public_ipv4",h),R&&W.searchParams.set("provider",R),G&&W.searchParams.set("region",G),W.toString()}function C(y=null){let k=$(),I=l(),A=w(y);return`# \u6B65\u9AA4 1\uFF1A\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90
${k}

# \u6B65\u9AA4 2\uFF1A\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6
${I}

# \u6B65\u9AA4 3\uFF1A\u6267\u884C\u4E00\u952E\u63A5\u7BA1
${A}`}function N(y=null,k={}){let I=$(),A=l(),m=w(y),h=k.compact?"bootstrap-command-pair bootstrap-command-pair-compact":"bootstrap-command-pair",R=k.mirrorId?` id="${k.mirrorId}"`:"",G=k.prepareId?` id="${k.prepareId}"`:"",W=k.enrollId?` id="${k.enrollId}"`:"";if(k.singleScript)return`
      <div class="${h}">
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${k.enrollLabel||"\u4E00\u952E"}</span>
            <strong>${k.enrollTitle||"\u6267\u884C\u7EB3\u7BA1\u811A\u672C"}</strong>
            <span>${k.enrollHint||"\u590D\u5236\u5230\u65B0\u8BBE\u5907 root shell \u4E2D\u6267\u884C\u5373\u53EF\u3002"}</span>
          </div>
          <div class="command-box"><code${W}>${e(m)}</code></div>
        </div>
      </div>
    `;let J=k.mirrorLabel||"\u6B65\u9AA4 1",Y=k.mirrorTitle||"\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",Z=k.mirrorHint||"\u56FD\u5185 Alpine \u8282\u70B9\u5EFA\u8BAE\u5148\u5207\u5230\u963F\u91CC\u4E91\u955C\u50CF\u3002",X=k.prepareLabel||"\u6B65\u9AA4 2",Q=k.prepareTitle||"\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",se=k.prepareHint||"\u8865\u9F50 curl\u3001openssh \u548C\u8BC1\u4E66\u540E\uFF0C\u518D\u7EE7\u7EED\u63A5\u7BA1\u3002",F=k.enrollLabel||"\u6B65\u9AA4 3",x=k.enrollTitle||"\u6267\u884C\u4E00\u952E\u63A5\u7BA1\u811A\u672C",M=k.enrollHint||"\u524D\u4E24\u6B65\u5B8C\u6210\u540E\uFF0C\u518D\u6267\u884C\u771F\u6B63\u7684\u6CE8\u518C\u63A5\u7BA1\u3002";return`
      <div class="${h}">
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${J}</span>
            <strong>${Y}</strong>
            <span>${Z}</span>
          </div>
          <div class="command-box"><code${R}>${e(I)}</code></div>
        </div>
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${X}</span>
            <strong>${Q}</strong>
            <span>${se}</span>
          </div>
          <div class="command-box"><code${G}>${e(A)}</code></div>
        </div>
        <div class="bootstrap-command-step">
          <div class="bootstrap-command-step-head">
            <span class="bootstrap-command-step-index">${F}</span>
            <strong>${x}</strong>
            <span>${M}</span>
          </div>
          <div class="command-box"><code${W}>${e(m)}</code></div>
        </div>
      </div>
    `}return{getBootstrapCommand:C,getBootstrapEnrollCommand:w,getBootstrapEnrollScriptUrl:P,getBootstrapMirrorCommand:$,getBootstrapPrepareCommand:l,renderBootstrapCommandPair:N}}function Mo(t){let{appState:e,documentRef:s=document,escapeHtml:n,fetchImpl:a=fetch,getBootstrapScriptUrl:r,getPlatformBaseUrl:l,getPlatformSshKeyState:$,getPrimaryBootstrapToken:w,navigatorRef:P=navigator,page:C,renderCurrentContent:N,shellQuote:y,toNumberOrNull:k,upsertBootstrapToken:I,windowRef:A=window}=t,{getBootstrapCommand:m,getBootstrapEnrollCommand:h,getBootstrapMirrorCommand:R,getBootstrapPrepareCommand:G,renderBootstrapCommandPair:W}=Ao({escapeHtml:n,getBootstrapScriptUrl:r,getPlatformBaseUrl:l,getPrimaryBootstrapToken:w,shellQuote:y}),{formatPlatformPublicKeyPreview:J,formatPlatformSshBootstrapState:Y,formatPlatformSshSource:Z,platformSshStatusClass:X,platformSshStatusLabel:Q}=No({getPlatformSshKeyState:$});function se(){let T=w(),_=l(),H=$(),L=R(),D=h(),i=G();s.querySelectorAll("#bootstrap-command-mirror, #bootstrap-command-inline-mirror, #modal-command-mirror").forEach(O=>{O.textContent=L}),s.querySelectorAll("#bootstrap-command-prepare, #bootstrap-command-inline-prepare, #modal-command-prepare").forEach(O=>{O.textContent=i}),s.querySelectorAll("#bootstrap-command-enroll, #bootstrap-command-inline-enroll, #modal-command-enroll").forEach(O=>{O.textContent=D});let d=s.getElementById("current-bootstrap-token");d&&(d.textContent=T?T.label||T.id:"\u672A\u914D\u7F6E");let f=s.getElementById("current-bootstrap-base");f&&(f.textContent=_);let p=s.getElementById("current-platform-ssh");p&&(p.textContent=Q(H))}function F(T=C){return T==="nodes"}function x(T=C){return["overview","nodes","tokens"].includes(T)}function M(){return`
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
    `}function u(){return`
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
    `}async function o(T){return P.clipboard.writeText(T).then(()=>!0,()=>!1)}function c(T,_){T.dataset.escapeBound!=="1"&&(T.dataset.escapeBound="1",s.addEventListener("keydown",H=>{H.key==="Escape"&&_()}))}function v(){let T=s.getElementById("enroll-modal"),_=s.getElementById("open-enroll-modal"),H=s.getElementById("close-enroll-modal");if(!T||!H||T.dataset.bound==="1")return;T.dataset.bound="1";let L=()=>T.classList.add("open"),D=()=>T.classList.remove("open"),i=()=>({hostname:s.getElementById("bootstrap-option-hostname")?.value||"",publicIpv4:s.getElementById("bootstrap-option-public-ipv4")?.value||"",sshPort:s.getElementById("bootstrap-option-ssh-port")?.value||"22",provider:s.getElementById("bootstrap-option-provider")?.value||"",region:s.getElementById("bootstrap-option-region")?.value||""}),d=()=>{let f=s.getElementById("modal-command-enroll");f&&(f.textContent=h(null,i()))};_?.addEventListener("click",L),H.addEventListener("click",D),T.addEventListener("click",f=>{f.target===T&&D()}),s.getElementById("copy-prepare-command")?.addEventListener("click",async f=>{let p=await o(G());f.currentTarget.textContent=p?"\u5DF2\u590D\u5236\u6B65\u9AA4 2":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-mirror-command")?.addEventListener("click",async f=>{let p=await o(R());f.currentTarget.textContent=p?"\u5DF2\u590D\u5236\u6B65\u9AA4 1":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-enroll-command")?.addEventListener("click",async f=>{d();let p=await o(h(null,i()));f.currentTarget.textContent=p?"\u5DF2\u590D\u5236\u4E00\u952E\u811A\u672C":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-full-bootstrap-command")?.addEventListener("click",async f=>{d();let p=["# \u6B65\u9AA4 1\uFF1A\u5207\u6362\u56FD\u5185\u955C\u50CF\u6E90",R(),"","# \u6B65\u9AA4 2\uFF1A\u66F4\u65B0\u5E76\u5B89\u88C5\u5FC5\u8981\u8F6F\u4EF6",G(),"","# \u6B65\u9AA4 3\uFF1A\u6267\u884C\u4E00\u952E\u63A5\u7BA1",h(null,i())].join(`
`),O=await o(p);f.currentTarget.textContent=O?"\u5DF2\u590D\u5236\u5B8C\u6574\u4E09\u6B65":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-script-url")?.addEventListener("click",async f=>{let p=await o(r());f.currentTarget.textContent=p?"\u5DF2\u590D\u5236\u5730\u5740":"\u590D\u5236\u5931\u8D25"}),c(T,D),s.querySelectorAll("#bootstrap-command-options input").forEach(f=>f.addEventListener("input",d)),d()}function g(){let T=s.getElementById("token-modal"),_=s.getElementById("open-token-modal"),H=s.getElementById("close-token-modal"),L=s.getElementById("token-form"),D=s.getElementById("token-reset"),i=s.getElementById("token-message");if(!T||!H||!L||!i||T.dataset.bound==="1")return;T.dataset.bound="1";let d=()=>{i.innerHTML=""},f=()=>T.classList.add("open"),p=()=>T.classList.remove("open");_?.addEventListener("click",f),H.addEventListener("click",p),T.addEventListener("click",O=>{O.target===T&&p()}),D?.addEventListener("click",()=>{L.reset(),d()}),L.addEventListener("submit",async O=>{O.preventDefault(),d();let z=new FormData(L),K={label:String(z.get("label")||"").trim(),expires_at:String(z.get("expires_at")||"").trim()||null,max_uses:k(z.get("max_uses")),note:String(z.get("note")||"").trim()||null};try{let j=await a("/api/v1/bootstrap-tokens",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(K)}),S=await j.json();if(!j.ok)throw new Error(S.details?.join("\uFF0C")||S.message||"\u521B\u5EFA\u5931\u8D25");e.tokenConsole.lastCreatedToken=S.token,I(S.token),N();let E=m(S.token.token);i.innerHTML=`
          <div class="message success">
            <strong>\u4EE4\u724C\u5DF2\u521B\u5EFA\u3002</strong><br />
            \u6CE8\u518C\u4EE4\u724C\u9875\u53EA\u4FDD\u7559\u4EE4\u724C\u7BA1\u7406\uFF0C\u4E0D\u518D\u76F4\u63A5\u94FA\u5F00\u7EB3\u7BA1\u6B65\u9AA4\u3002\u9700\u8981\u63A5\u7BA1\u65B0\u673A\u5668\u65F6\uFF0C\u8BF7\u53BB\u8282\u70B9\u6E05\u5355\u6216\u603B\u89C8\u91CC\u7684\u201C\u7EB3\u7BA1\u65B0\u8282\u70B9\u201D\u5165\u53E3\u3002
            <div class="detail-kv" style="margin-top:12px;">
              <div class="kv-row"><span>\u4EE4\u724C\u6807\u7B7E</span><strong>${n(S.token.label||S.token.id)}</strong></div>
              <div class="kv-row"><span>\u4EE4\u724C\u503C</span><strong class="mono">${n(S.token.token||"-")}</strong></div>
            </div>
            <div class="modal-actions" style="margin-top:12px;">
              <button class="button primary" type="button" id="copy-created-bootstrap-command">\u590D\u5236\u63A5\u7BA1\u547D\u4EE4</button>
              <button class="button ghost" type="button" id="copy-created-token">\u590D\u5236\u4EE4\u724C\u503C</button>
              <a class="button ghost" href="/nodes.html">\u53BB\u8282\u70B9\u6E05\u5355</a>
            </div>
          </div>
        `,s.getElementById("copy-created-bootstrap-command")?.addEventListener("click",async U=>{let B=await o(E);U.currentTarget.textContent=B?"\u5DF2\u590D\u5236\u63A5\u7BA1\u547D\u4EE4":"\u590D\u5236\u5931\u8D25"}),s.getElementById("copy-created-token")?.addEventListener("click",async U=>{let B=await o(S.token.token||"");U.currentTarget.textContent=B?"\u5DF2\u590D\u5236\u4EE4\u724C":"\u590D\u5236\u5931\u8D25"}),ie(`\u6CE8\u518C\u4EE4\u724C\u5DF2\u521B\u5EFA\uFF1A${S.token.label||S.token.id}`,{tone:"ok"}),L.reset()}catch(j){let S=j instanceof Error?j.message:"\u521B\u5EFA\u5931\u8D25";i.innerHTML=`<div class="message error">${S}</div>`,ie(S,{tone:"danger"})}}),c(T,p)}return{enrollModalTemplate:M,formatPlatformPublicKeyPreview:J,formatPlatformSshBootstrapState:Y,formatPlatformSshSource:Z,getBootstrapCommand:m,getBootstrapEnrollCommand:h,getBootstrapMirrorCommand:R,getBootstrapPrepareCommand:G,platformSshStatusClass:X,platformSshStatusLabel:Q,refreshBootstrapCommandDom:se,renderBootstrapCommandPair:W,setupModal:v,setupTokenModal:g,shouldShowBootstrapHero:F,shouldShowProvisioningChips:x,tokenModalTemplate:u}}function Bo({daysUntil:t,escapeHtml:e,formatNodeConfiguration:s,formatPlatformSshBootstrapState:n,formatRelativeTime:a,getCostSummary:r,getCountryStats:l,getEffectiveTokenStatus:$,getNodeDisplayName:w,getProbeSchedulerState:P,getPlatformSshKeyState:C,getTokens:N,maskTokenValue:y,nodeDetailHref:k,nodeShellHref:I,nodeTable:A,platformSshStatusLabel:m,renderCountryDistribution:h,statusText:R}){let G=new Intl.DateTimeFormat("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});function W(o){let c=Date.parse(o??"");return Number.isFinite(c)?new Date(c):null}function J(o,c="\u672A\u5B89\u6392"){let v=W(o);return v?G.format(v):c}function Y(o){let c=Number(o);if(!Number.isFinite(c)||c<=0)return"\u6309\u8BA1\u5212";let v=Math.round(c/6e4);if(v<60)return`\u6BCF ${v} \u5206\u949F`;let g=Math.floor(v/60),T=v%60;return T>0?`\u6BCF ${g} \u5C0F\u65F6 ${T} \u5206`:`\u6BCF ${g} \u5C0F\u65F6`}function Z(o,c=60){let v=String(o||"").trim();return v?v.length>c?`${v.slice(0,Math.max(0,c-1))}\u2026`:v:""}function X(){let o=typeof P=="function"?P()||{}:{},c=!!o.enabled,v=!!o.running,g=o.last_run_summary||null,T=Number(g?.total||0),_=Number(g?.success||0),H=Number(g?.failed||0),L=Number(o.batch_size||0),D=Y(o.interval_ms),i=L>0?`\u6BCF\u8F6E\u6700\u591A ${L} \u53F0`:"\u6BCF\u8F6E\u8986\u76D6\u5168\u90E8\u7B26\u5408\u6761\u4EF6\u8282\u70B9",d=c?v?"\u8FD0\u884C\u4E2D":"\u7A7A\u95F2":"\u5DF2\u5173\u95ED",f=c?v?"\u672C\u8F6E\u7ED3\u675F\u540E":o.next_run_at?a(o.next_run_at):"\u7B49\u5F85\u8C03\u5EA6":"\u672A\u5B89\u6392",p=c?v?"\u8C03\u5EA6\u5668\u6B63\u5728\u53D1\u8D77\u65B0\u4E00\u8F6E\u5DE1\u68C0":o.next_run_at?J(o.next_run_at):`${D} \xB7 ${i}`:"\u5173\u95ED\u540E\u4E0D\u4F1A\u81EA\u52A8\u53D1\u8D77\u5DE1\u68C0\u4EFB\u52A1",O="\u7B49\u5F85\u9996\u8F6E\u81EA\u52A8\u5DE1\u68C0",z=`${D} \xB7 ${i}`,K=c?"blue":"muted",j="\u6682\u65E0\u8BB0\u5F55",S=c?"\u542F\u7528\u540E\u4F1A\u81EA\u52A8\u8865\u9F50\u9996\u8F6E\u5DE1\u68C0":"\u5F53\u524D\u4E0D\u4F1A\u521B\u5EFA\u5468\u671F\u5DE1\u68C0\u4EFB\u52A1";c?v&&(O="\u672C\u8F6E\u81EA\u52A8\u5DE1\u68C0\u6267\u884C\u4E2D",z="\u63A7\u5236\u9762\u6B63\u5728\u6279\u91CF\u6821\u9A8C\u7BA1\u7406\u94FE\u8DEF\u3001\u4E1A\u52A1\u5165\u53E3\u4E0E relay \u4E0A\u6E38\u72B6\u6001",K="blue"):(O="\u81EA\u52A8\u5DE1\u68C0\u5DF2\u6682\u505C",z="\u76EE\u524D\u4EC5\u652F\u6301\u624B\u52A8\u590D\u63A2\u548C\u624B\u52A8\u4EFB\u52A1\u89E6\u53D1",j="\u6682\u505C\u4E2D",S="\u6062\u590D\u542F\u7528\u540E\u4F1A\u91CD\u65B0\u5B89\u6392\u4E0B\u4E00\u8F6E"),g&&(T===0?(j="0 \u53F0\u5F85\u5DE1\u68C0",S=o.last_finished_at?`${a(o.last_finished_at)} \u5B8C\u6210\uFF0C\u65E0\u7B26\u5408\u6761\u4EF6\u8282\u70B9`:"\u4E0A\u4E00\u8F6E\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u8282\u70B9",c&&!v&&(O="\u6700\u8FD1\u4E00\u8F6E\u65E0\u9700\u5DE1\u68C0",z="\u5F53\u524D\u8282\u70B9\u72B6\u6001\u6BD4\u8F83\u7A33\u5B9A\uFF0C\u8C03\u5EA6\u5668\u4ECD\u4F1A\u7EE7\u7EED\u6309\u8BA1\u5212\u6267\u884C",K="green")):(j=`${_} \u6210\u529F / ${H} \u5F02\u5E38`,S=o.last_finished_at?`${a(o.last_finished_at)} \u5B8C\u6210\uFF0C\u5171 ${T} \u53F0`:`\u6700\u8FD1\u4E00\u8F6E\u5171\u5DE1\u68C0 ${T} \u53F0`,H>0?(O="\u6700\u8FD1\u4E00\u8F6E\u53D1\u73B0\u5F02\u5E38\u8282\u70B9",z=`${_} \u53F0\u901A\u8FC7\uFF0C${H} \u53F0\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u7EE7\u7EED\u770B\u4EFB\u52A1\u4E2D\u5FC3\u660E\u7EC6`,K="yellow"):v||(O="\u6700\u8FD1\u4E00\u8F6E\u5DE1\u68C0\u6B63\u5E38",z=`${_} \u53F0\u5DF2\u5237\u65B0\u5065\u5EB7\u72B6\u6001\uFF0C\u4E0B\u4E00\u8F6E\u4F1A\u7EE7\u7EED\u6309\u8BA1\u5212\u6267\u884C`,K="green")));let E=Z(o.last_error);E&&(O="\u8C03\u5EA6\u5668\u6700\u8FD1\u4E00\u6B21\u6267\u884C\u51FA\u9519",z=E,K="yellow");let U=E||H>0?{label:E?"\u6700\u8FD1\u9519\u8BEF":"\u5F02\u5E38\u63D0\u793A",message:E||`\u4E0A\u4E00\u8F6E\u6709 ${H} \u53F0\u8282\u70B9\u63A2\u6D4B\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u5230\u4EFB\u52A1\u4E2D\u5FC3\u7EE7\u7EED\u6392\u67E5\u3002`}:null;return{badge:c?"\u5DF2\u542F\u7528":"\u5DF2\u5173\u95ED",badgeTone:c?"green":"muted",runningLabel:v?"\u8FD0\u884C\u4E2D":"\u5F85\u673A",runningTone:v?"blue":c?"green":"muted",stateLabel:d,headline:O,headlineNote:z,cardTone:K,resultValue:j,resultNote:S,nextRunLabel:f,nextRunNote:p,failedCount:H,statusNote:`${D} \xB7 ${i}`,errorBlock:U}}function Q(o){return $e(o,{scope:"region",style:"compact",fallback:"-"})}function se(o){let c=o.reduce((_,H)=>{_.total+=1;let L=String(H.status||"new").toLowerCase();return L==="active"&&(_.active+=1),L==="new"&&(_.new+=1),(L==="degraded"||L==="failed")&&(_.risk+=1),_},{total:0,active:0,new:0,risk:0}),v=o.filter(_=>{let H=t(_.commercial?.expires_at);return H!=null&&H>=0&&H<=7}).length,g=Math.max(c.total,1);return`
      <section class="metrics-grid fade-up">
        ${[{label:"\u8282\u70B9\u603B\u6570",value:c.total,foot:"\u5168\u90E8\u7EB3\u7BA1",ratio:100,tone:"var(--text)"},{label:"\u53EF\u7528\u8282\u70B9",value:c.active,foot:`${Math.round(c.active/g*100)}% \u5728\u7EBF`,ratio:Math.max(8,Math.round(c.active/g*100)),tone:"var(--green)"},{label:"\u5F85\u521D\u59CB\u5316",value:c.new,foot:`${c.new} \u53F0\u5F85\u5904\u7406`,ratio:c.new>0?Math.max(8,Math.round(c.new/g*100)):0,tone:"var(--blue)"},{label:"\u5373\u5C06\u5230\u671F",value:v,foot:"\u8FD1 7 \u5929\u7A97\u53E3",ratio:v>0?Math.max(8,Math.round(v/g*100)):0,tone:"var(--yellow)"}].map(_=>`
              <article class="panel">
                <div class="panel-body">
                  <div class="stat-label">${_.label}</div>
                  <div class="stat-value">${_.value}</div>
                  <div class="stat-rail"><span style="width:${_.ratio}%;background:${_.tone};"></span></div>
                  <div class="stat-foot">${_.foot}</div>
                </div>
              </article>
            `).join("")}
      </section>
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6708\u6210\u672C\u603B\u989D</div><div class="stat-value">${e((()=>{let _=typeof r=="function"?r()||{}:{},H=Array.isArray(_?.totals_by_currency)?_.totals_by_currency:[];return H.length>0?H.map(L=>`${L.currency} ${Number(L.amount).toFixed(2)}`).join(" / "):"\u5F85\u8865"})())}</div><div class="stat-foot">\u8282\u70B9\u6708\u6210\u672C\u5B9E\u65F6\u6298\u7B97\uFF0C\u4E0D\u505A\u81EA\u52A8\u6C47\u7387\u6362\u7B97\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u95F2\u7F6E\u6210\u672C</div><div class="stat-value">${e((()=>{let _=typeof r=="function"?r()||{}:{},H=Array.isArray(_?.idle_totals_by_currency)?_.idle_totals_by_currency:[];return H.length>0?H.map(L=>`${L.currency} ${Number(L.amount).toFixed(2)}`).join(" / "):"\u5F85\u8865"})())}</div><div class="stat-foot">\u5F53\u524D\u4E0D\u5728\u4EFB\u4F55\u6D3B\u8DC3\u53D1\u5E03\u91CC\u7684\u8282\u70B9\u6210\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">7 \u5929\u5185\u5230\u671F\u6210\u672C</div><div class="stat-value">${e((()=>{let _=typeof r=="function"?r()||{}:{},H=Array.isArray(_?.expiring_7d_totals_by_currency)?_.expiring_7d_totals_by_currency:[];return H.length>0?H.map(L=>`${L.currency} ${Number(L.amount).toFixed(2)}`).join(" / "):"0"})())}</div><div class="stat-foot">\u9002\u5408\u63D0\u524D\u7EED\u8D39\u6216\u66FF\u6362\uFF0C\u907F\u514D\u7EBF\u8DEF\u4E2D\u65AD\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6210\u672C\u4FE1\u606F\u7F3A\u5931</div><div class="stat-value">${e(String((()=>{let _=typeof r=="function"?r()||{}:{};return Number(_?.cost_missing_node_count||0)})()))}</div><div class="stat-foot">\u7F3A\u91D1\u989D\u3001\u7F3A\u5468\u671F\u6216\u7F3A\u8D85\u989D\u5355\u4EF7\u7684\u8282\u70B9\u6570\u91CF\u3002</div></div></article>
      </section>
    `}function F(o){let c=o.last_seen_at||o.registered_at,v=c?new Date(c):null;return v&&!Number.isNaN(v.getTime())?v.getTime():0}function x(o){let c=new Map,v=(g,T,_,H,L)=>{let D=c.get(g.id)||{node:g,priority:T,note:L,tags:[]},i=D.priority;D.priority=Math.max(D.priority,T),(!D.note||T>=i)&&(D.note=L),D.tags.some(d=>d.label===H)||D.tags.push({tone:_,label:H}),c.set(g.id,D)};return o.forEach(g=>{let T=String(g.status||"new").toLowerCase(),_=t(g.commercial?.expires_at),H=Number(g.health_score);T==="failed"?v(g,100,"red","\u521D\u59CB\u5316\u5931\u8D25","\u521D\u59CB\u5316\u6216\u63A5\u7BA1\u6D41\u7A0B\u5931\u8D25\uFF0C\u5EFA\u8BAE\u5148\u8FDB\u5165\u7EC8\u7AEF\u6392\u67E5\u3002"):T==="degraded"?v(g,90,"red","\u72B6\u6001\u9000\u5316","\u6700\u8FD1\u63A2\u6D4B\u6216\u94FE\u8DEF\u8868\u73B0\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u5148\u68C0\u67E5\u8282\u70B9\u8FDE\u901A\u6027\u3002"):T==="new"&&v(g,70,"blue","\u5F85\u521D\u59CB\u5316","\u8282\u70B9\u5DF2\u7ECF\u767B\u8BB0\uFF0C\u4F46\u57FA\u7840\u6A21\u677F\u548C\u521D\u59CB\u5316\u4EFB\u52A1\u8FD8\u6CA1\u6536\u53E3\u3002"),_!=null&&_<0?v(g,95,"red","\u5DF2\u8FC7\u671F","\u8D44\u4EA7\u8BB0\u5F55\u663E\u793A\u5DF2\u7ECF\u8FC7\u671F\uFF0C\u5EFA\u8BAE\u5C3D\u5FEB\u7EED\u8D39\u6216\u4E0B\u7EBF\u3002"):_!=null&&_<=7&&v(g,82,"yellow",`${_} \u5929\u5230\u671F`,"\u8FDB\u5165\u8FD1 7 \u5929\u7EED\u8D39\u7A97\u53E3\uFF0C\u5EFA\u8BAE\u63D0\u524D\u786E\u8BA4\u662F\u5426\u4FDD\u7559\u3002"),Number.isFinite(H)&&H<60&&v(g,80,H<40?"red":"yellow",`\u5065\u5EB7 ${Math.round(H)}`,"\u5065\u5EB7\u5206\u504F\u4F4E\uFF0C\u9002\u5408\u4F18\u5148\u590D\u63A2\u5E76\u786E\u8BA4\u4EE3\u7406\u53EF\u7528\u6027\u3002")}),[...c.values()].sort((g,T)=>T.priority-g.priority||F(T.node)-F(g.node)).slice(0,6)}function M(o,c,v,g=0){let T=C(),_=X(),L=(Array.isArray(N?.())?N():[]).filter(z=>$(z)==="active"),D=L[0]||null,i=v[0]||null,d=v.filter(z=>z.relay>0).length,f=[{label:"\u63A5\u7BA1\u72B6\u6001",value:m(T),note:n(T),tone:T.status==="ready"?"green":"yellow"},{label:"\u6CE8\u518C\u4EE4\u724C",value:`${L.length} \u6761`,note:D?`\u4E3B\u4EE4\u724C ${y(D.token)}`:"\u524D\u5F80\u4EE4\u724C\u9875\u521B\u5EFA",tone:L.length>0?"blue":"yellow"},{label:"\u8986\u76D6\u56FD\u5BB6",value:`${v.length}`,note:i?`TOP ${i.code} \xB7 ${i.total} \u53F0`:"\u6682\u65E0\u5206\u5E03",tone:"blue"},{label:"\u4E2D\u8F6C\u843D\u5730",value:`${d}`,note:d>0?"\u542B\u4E2D\u8F6C\u94FE\u8DEF":"\u5F53\u524D\u5168\u76F4\u8FDE",tone:d>0?"yellow":"green"}],p=c.slice(0,3).map(z=>`
          <div class="event">
            <strong>${w(z)}</strong>
            <p>${R(z.status)} \xB7 ${z.labels?.provider||"\u672A\u6807\u8BB0"} / ${Q(z.labels?.region)}</p>
            <p class="tiny">${a(z.last_seen_at||z.registered_at)}</p>
          </div>
        `).join(""),O=T.status!=="ready";return`
      <section class="panel overview-control-panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u63A7\u5236\u6458\u8981</h3>
              <p>\u628A\u63A5\u7BA1\u80FD\u529B\u3001\u6700\u8FD1\u53D8\u66F4\u548C\u56FD\u5BB6\u8986\u76D6\u6536\u5728\u540C\u4E00\u5217\u3002</p>
            </div>
            <a class="table-action-pill" href="/nodes.html">\u8FDB\u5165\u53F0\u8D26</a>
          </div>
          <div class="overview-mini-grid">
            ${f.map(z=>`
                  <article class="overview-mini-card tone-${z.tone}">
                    <span class="overview-mini-label">${z.label}</span>
                    <strong class="overview-mini-value">${e(z.value)}</strong>
                    <span class="overview-mini-note">${e(z.note)}</span>
                  </article>
                `).join("")}
          </div>
          ${O?`
                <div class="overview-inline-alert">
                  <div>
                    <strong>\u5E73\u53F0 SSH \u8FD8\u6CA1\u5B8C\u5168\u5C31\u7EEA</strong>
                    <p>\u5148\u8865\u9F50\u5E73\u53F0\u5BC6\u94A5\u548C\u4EE4\u724C\uFF0C\u540E\u7EED\u81EA\u52A8\u6CE8\u518C\u8282\u70B9\u624D\u80FD\u7EE7\u7EED\u5B8C\u6210\u771F\u5B9E\u63A5\u7BA1\u3002</p>
                  </div>
                  <a class="table-action-primary" href="/tokens.html">\u53BB\u4EE4\u724C\u9875</a>
                </div>
              `:""}
          <div class="overview-summary-section overview-probe-section">
            <div class="overview-summary-section-head">
              <strong>\u81EA\u52A8\u5DE1\u68C0</strong>
              <span>${e(_.badge)}</span>
            </div>
            <article class="overview-probe-card tone-${_.cardTone}">
              <div class="overview-probe-topline">
                <div class="overview-probe-copy">
                  <strong>${e(_.headline)}</strong>
                  <p>${e(_.headlineNote)}</p>
                </div>
                <div class="overview-probe-badges">
                  <span class="overview-probe-badge tone-${_.badgeTone}">${e(_.badge)}</span>
                  <span class="overview-probe-badge tone-${_.runningTone}">${e(_.runningLabel)}</span>
                  ${_.failedCount>0?'<a class="table-action-pill" href="/tasks.html">\u53BB\u4EFB\u52A1\u4E2D\u5FC3</a>':""}
                </div>
              </div>
              <div class="overview-probe-metrics">
                <div class="overview-probe-metric">
                  <span>\u5F53\u524D\u72B6\u6001</span>
                  <strong>${e(_.stateLabel)}</strong>
                  <small>${e(_.statusNote)}</small>
                </div>
                <div class="overview-probe-metric">
                  <span>\u6700\u8FD1\u4E00\u8F6E</span>
                  <strong>${e(_.resultValue)}</strong>
                  <small>${e(_.resultNote)}</small>
                </div>
                <div class="overview-probe-metric">
                  <span>\u4E0B\u4E00\u8F6E</span>
                  <strong>${e(_.nextRunLabel)}</strong>
                  <small>${e(_.nextRunNote)}</small>
                </div>
              </div>
              ${_.errorBlock?`
                    <div class="overview-probe-error">
                      <span>${e(_.errorBlock.label)}</span>
                      <strong>${e(_.errorBlock.message)}</strong>
                    </div>
                  `:""}
            </article>
          </div>
          <div class="overview-summary-section">
            <div class="overview-summary-section-head">
              <strong>\u6700\u8FD1\u6D3B\u8DC3\u8282\u70B9</strong>
              <span>${c.length>0?`\u6700\u8FD1 ${Math.min(c.length,3)} \u53F0`:"\u6682\u65E0\u8BB0\u5F55"}</span>
            </div>
            <div class="event-list">${p||'<div class="empty">\u8FD8\u6CA1\u6709\u8282\u70B9\u6D3B\u8DC3\u8BB0\u5F55\u3002</div>'}</div>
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
    `}function u(o){let c=[...o].sort((i,d)=>F(d)-F(i)),{mapped:v,unmappedCount:g}=Nt(l(o)),T=c.slice(0,6),_=x(o),H=T.length>0?A(T,{variant:"preview",showPlacement:!1}):'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\uFF0C\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002</div>',L=_.length>0?`
          <div class="overview-attention-list">
            ${_.map(i=>{let d=i.node,f=[d.labels?.provider||"\u672A\u6807\u8BB0",Q(d.labels?.region),s(d)].filter(Boolean);return`
                  <div class="overview-attention-item">
                    <div class="overview-attention-main">
                      <div class="overview-attention-head">
                        <a class="node-name" href="${k(d.id)}">${e(w(d))}</a>
                        <span class="tiny">${R(d.status)}</span>
                      </div>
                      <p class="overview-attention-meta">${e(f.join(" / "))}</p>
                      <p class="overview-attention-note">${e(i.note)}</p>
                      <div class="overview-attention-foot">
                        <div class="overview-attention-tags">
                          ${i.tags.slice(0,2).map(p=>`<span class="overview-issue-pill ${p.tone}">${e(p.label)}</span>`).join("")}
                        </div>
                        <div class="table-actions overview-attention-actions">
                          <a class="table-action-primary" href="${I(d.id)}">\u7EC8\u7AEF</a>
                          <a class="table-action-inline" href="${k(d.id)}">\u67E5\u770B\u8BE6\u60C5</a>
                        </div>
                      </div>
                    </div>
                  </div>
                `}).join("")}
          </div>
        `:'<div class="empty">\u5F53\u524D\u6CA1\u6709\u5F85\u4F18\u5148\u5904\u7406\u7684\u8282\u70B9\uFF0C\u9996\u9875\u4F1A\u4F18\u5148\u628A\u5F02\u5E38\u3001\u5230\u671F\u548C\u5F85\u521D\u59CB\u5316\u8282\u70B9\u653E\u5728\u8FD9\u91CC\u3002</div>',D=M(o,c,v,g);return`
      ${se(o)}
      <section class="overview-focus fade-up">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u5F85\u5904\u7406\u8282\u70B9</h3>
                <p>\u5931\u8D25\u3001\u5230\u671F\u548C\u5F85\u521D\u59CB\u5316\u8282\u70B9\u4F18\u5148\u9876\u4E0A\u6765\uFF0C\u8FDB\u5165\u9996\u9875\u5C31\u80FD\u76F4\u63A5\u6392\u969C\u3002</p>
              </div>
              <div class="provider-pill">${_.length>0?`\u4F18\u5148 ${_.length} \u53F0`:"\u5F53\u524D\u65E0\u79EF\u538B"}</div>
            </div>
            ${L}
          </div>
        </article>
        <aside class="aside-stack overview-side-stack">${D}</aside>
      </section>
      <section class="panel fade-up overview-table-stage">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u8282\u70B9\u9884\u89C8</h3>
              <p>\u9996\u9875\u53EA\u4FDD\u7559\u6700\u8FD1\u6D3B\u8DC3\u8282\u70B9\u7684\u7D27\u51D1\u89C6\u56FE\uFF0C\u5B8C\u6574\u8D44\u4EA7\u53F0\u8D26\u653E\u5728\u8282\u70B9\u6E05\u5355\u9875\u3002</p>
            </div>
            <div class="overview-panel-actions">
              <div class="provider-pill">\u6700\u8FD1 ${T.length} \u53F0</div>
              <a class="table-action-pill" href="/nodes.html">\u67E5\u770B\u5168\u90E8</a>
            </div>
          </div>
          ${H}
        </div>
      </section>
    `}return{getOverviewNodeTimestamp:F,buildOverviewAttentionItems:x,renderOverviewControlPanel:M,renderOverview:u}}function nd(){return{name:"",protocol:"vless",uuid:"",password:"",alter_id:"0",status:"active",expires_at:"",profile_id:"",node_group_ids:[],note:""}}function ad(t){if(!t)return"";if(/^\d{4}-\d{2}-\d{2}$/.test(String(t)))return String(t);let e=new Date(t);return Number.isNaN(e.getTime())?"":e.toISOString().slice(0,10)}function ta(t){return typeof t?.credential=="string"?t.credential:String(t?.credential?.uuid||t?.uuid||"")}function Ro(t){return typeof t?.credential=="string"?"":String(t?.credential?.password||t?.password||"")}function sa(t){return t?.credential?.alter_id===void 0||t?.credential?.alter_id===null?"":String(t.credential.alter_id)}function Oo(t){return String(t||"share").trim().replace(/[^\w.-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80)||"share"}function rd(t){let e=String(t.get("protocol")||"vless").trim()||"vless",s=String(t.get("uuid")||"").trim(),n=String(t.get("password")||"").trim(),a=Number.parseInt(String(t.get("alter_id")||"0").trim()||"0",10),r={};return e==="hysteria2"?n&&(r.password=n):(s&&(r.uuid=s),e==="vmess"&&(r.alter_id=a)),{name:String(t.get("name")||"").trim(),protocol:e,status:String(t.get("status")||"active").trim()||"active",expires_at:String(t.get("expires_at")||"").trim()||null,profile_id:String(t.get("profile_id")||"").trim()||null,node_group_ids:t.getAll("node_group_ids").map(l=>String(l)),note:String(t.get("note")||"").trim()||null,credential:r}}function Do(t){let{appState:e,createAccessUser:s,deleteAccessUser:n,documentRef:a,escapeHtml:r,formatDate:l,formatRelativeTime:$,getAccessUserShare:w,page:P,refreshRuntimeData:C,regenerateAccessUserShareToken:N,renderCurrentContent:y,statusClassName:k,statusText:I,updateAccessUser:A,windowRef:m}=t,h={filter:"",selectedId:null,message:null,shareData:null,shareUserId:null,shareLoading:!1,shareError:null,shareFeedback:null,shareRequestKey:null,queryHydrated:!1,pendingQueryShareUserId:null,createDraft:null};function R(){return e.accessUsers.find(S=>S.id===h.selectedId)||null}function G(S={}){let{preserveData:E=!1,preserveUserId:U=!1}=S;h.shareLoading=!1,h.shareError=null,h.shareFeedback=null,h.shareRequestKey=null,E||(h.shareData=null),U||(h.shareUserId=null)}function W(S){return!S||h.shareUserId!==S.id?null:h.shareData}function J(S){return S?{name:String(S.name||""),protocol:String(S.protocol||"vless"),uuid:ta(S),password:Ro(S),alter_id:sa(S)||"0",status:String(S.status||"active"),expires_at:ad(S.expires_at),profile_id:String(S.profile_id||""),node_group_ids:Array.isArray(S.node_group_ids)?S.node_group_ids:[],note:String(S.note||"")}:h.createDraft||nd()}function Y(S){return e.proxyProfiles.find(E=>E.id===S)?.name||"\u672A\u7ED1\u5B9A"}function Z(S){return e.nodeGroups.find(E=>E.id===S)?.name||S}function X(){let S=h.filter.trim().toLowerCase();return S?e.accessUsers.filter(E=>[E.id,E.name,E.note,E.profile_id,ta(E),sa(E)].join(" ").toLowerCase().includes(S)):e.accessUsers}function Q(){a.getElementById("access-user-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function se(){a.getElementById("access-user-share-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function F(S,E){h.shareFeedback={type:S,text:E},y()}function x(){if(h.queryHydrated)return;h.queryHydrated=!0;let S=new m.URLSearchParams(m.location.search||""),E=String(S.get("user_id")||"").trim(),U=String(S.get("share")||"").trim()==="1";E&&e.accessUsers.some(B=>B.id===E)&&(h.selectedId=E,U&&(h.pendingQueryShareUserId=E))}async function M(S,E={}){let U=e.accessUsers.find(b=>b.id===S)||e.accessUsers.find(b=>b.id===h.selectedId);if(!U||!w)return;let B=`${U.id}:${Date.now()}`;h.selectedId=U.id,h.shareUserId=U.id,h.shareRequestKey=B,h.shareLoading=!0,h.shareError=null,h.shareFeedback=null,E.keepCurrentData||(h.shareData=null),y(),E.scroll!==!1&&se();try{let b=await w(U.id);if(h.shareRequestKey!==B)return;h.shareData=b,h.shareLoading=!1,h.shareError=null,y(),E.scroll!==!1&&se()}catch(b){if(h.shareRequestKey!==B)return;h.shareLoading=!1,h.shareError=b instanceof Error?b.message:"\u52A0\u8F7D\u5206\u4EAB\u4FE1\u606F\u5931\u8D25",y(),E.scroll!==!1&&se()}}async function u(){let S=R();if(!(!S||!N||!await Se({title:"\u91CD\u7F6E\u8BA2\u9605\u4EE4\u724C",message:`\u786E\u8BA4\u91CD\u7F6E\u201C${S.name||S.id}\u201D\u7684\u8BA2\u9605\u4EE4\u724C\u5417\uFF1F\u65E7\u8BA2\u9605\u94FE\u63A5\u4F1A\u7ACB\u5373\u5931\u6548\u3002`,confirmLabel:"\u91CD\u7F6E",danger:!0})))try{await N(S.id),await C(),await M(S.id,{keepCurrentData:!1,scroll:!0}),h.message={type:"success",text:"\u8BA2\u9605\u4EE4\u724C\u5DF2\u91CD\u7F6E\uFF0C\u65B0\u7684\u805A\u5408\u8BA2\u9605\u4E0E\u8282\u70B9\u8BA2\u9605\u5DF2\u5237\u65B0\u3002"},y(),se()}catch(U){F("error",U instanceof Error?U.message:"\u91CD\u7F6E\u8BA2\u9605\u4EE4\u724C\u5931\u8D25")}}async function o(S){let E=e.accessUsers.find(B=>B.id===S);if(!(!E||!await Se({title:"\u5220\u9664\u63A5\u5165\u7528\u6237",message:`\u786E\u8BA4\u5220\u9664\u63A5\u5165\u7528\u6237\u201C${E.name||E.id}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0})))try{await n(E.id),h.selectedId===E.id&&(h.selectedId=null),h.shareUserId===E.id&&G(),h.message={type:"success",text:`\u5DF2\u5220\u9664\u63A5\u5165\u7528\u6237\uFF1A${E.name||E.id}`},ie(`\u5DF2\u5220\u9664\u63A5\u5165\u7528\u6237\uFF1A${E.name||E.id}`,{tone:"ok"}),await C(),y()}catch(B){h.message={type:"error",text:B instanceof Error?B.message:"\u5220\u9664\u63A5\u5165\u7528\u6237\u5931\u8D25"},y()}}function c(S=[]){return S.length?`
      <div class="ops-chip-list">
        ${S.slice(0,3).map(E=>`<span class="pill">${r(Z(E))}</span>`).join("")}
        ${S.length>3?`<span class="pill">+${S.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u8282\u70B9\u7EC4</span>'}function v(S){let{title:E,description:U,value:B,qrSvg:b,copyKind:V,tone:te="neutral",targetIndex:ae="",emptyText:ne="\u5F53\u524D\u6682\u65E0\u53EF\u7528\u94FE\u63A5\u3002"}=S,q=B||"",le=!!q,ue=!!b,me=ae===""?"":` data-target-index="${ae}"`;return`
      <section class="share-link-block share-link-block-${r(te)}">
        <div class="share-link-head">
          <strong>${r(E)}</strong>
          ${U?`<span class="tiny">${r(U)}</span>`:""}
        </div>
        <textarea class="share-readonly mono" readonly rows="${V==="aggregate_subscription"?3:2}">${r(le?q:ne)}</textarea>
        <div class="ops-table-actions share-action-row">
          <button class="button ghost" type="button" data-share-copy="${r(V)}"${me}${le?"":" disabled"}>\u590D\u5236\u94FE\u63A5</button>
          <button class="button ghost" type="button" data-share-download-qr="${r(V)}"${me}${ue?"":" disabled"}>\u4E0B\u8F7D\u4E8C\u7EF4\u7801</button>
          ${le?`<a class="button ghost" href="${r(q)}" target="_blank" rel="noreferrer">\u6253\u5F00</a>`:'<button class="button ghost" type="button" disabled>\u6253\u5F00</button>'}
        </div>
        <div class="share-qr-shell">
          ${ue?`<div class="share-qr-svg">${b}</div>`:`<div class="share-qr-empty">${r(ne)}</div>`}
        </div>
      </section>
    `}function g(S){return String(S||"direct").trim().toLowerCase()==="relay"?"relay":"direct"}function T(S){return g(S)==="relay"?{key:"relay",badgeLabel:"\u4E2D\u8F6C",badgeDescription:"\u4E2D\u8F6C\u5165\u53E3",sectionTitle:"\u4E2D\u8F6C\u8BA2\u9605\u4E0E\u4E8C\u7EF4\u7801",sectionDescription:"\u8FD9\u7EC4\u7EBF\u8DEF\u4F1A\u628A\u7528\u6237\u5165\u53E3\u56FA\u5B9A\u5230\u5165\u53E3\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u4E0D\u518D\u628A\u843D\u5730\u8282\u70B9\u5730\u5740\u76F4\u63A5\u53D1\u7ED9\u7528\u6237\u3002",subscriptionTitle:"\u4E2D\u8F6C\u8BA2\u9605\u94FE\u63A5",subscriptionDescription:"\u8282\u70B9\u7EA7\u8BA2\u9605\u4F1A\u8FD4\u56DE\u8FD9\u6761\u4E2D\u8F6C\u7EBF\u8DEF\u5F53\u524D\u751F\u6548\u7684\u5165\u53E3\u5730\u5740\u3002",shareTitle:"\u4E2D\u8F6C\u5206\u4EAB\u94FE\u63A5",shareDescription:"\u5BA2\u6237\u7AEF\u76F4\u8FDE\u5165\u53E3\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5E94\u4E8C\u7EF4\u7801\u4E5F\u6309\u4E2D\u8F6C\u5165\u53E3\u751F\u6210\u3002"}:{key:"direct",badgeLabel:"\u76F4\u8FDE",badgeDescription:"\u843D\u5730\u76F4\u8FDE",sectionTitle:"\u76F4\u8FDE\u8BA2\u9605\u4E0E\u4E8C\u7EF4\u7801",sectionDescription:"\u8FD9\u7EC4\u7EBF\u8DEF\u76F4\u63A5\u4F7F\u7528\u843D\u5730\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5E94\u8BA2\u9605\u548C\u4E8C\u7EF4\u7801\u4F1A\u4FDD\u6301\u76F4\u8FDE\u5165\u53E3\u8BED\u4E49\u3002",subscriptionTitle:"\u76F4\u8FDE\u8BA2\u9605\u94FE\u63A5",subscriptionDescription:"\u8282\u70B9\u7EA7\u8BA2\u9605\u4F1A\u8FD4\u56DE\u8FD9\u6761\u76F4\u8FDE\u7EBF\u8DEF\u5F53\u524D\u751F\u6548\u7684\u843D\u5730\u5165\u53E3\u3002",shareTitle:"\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5",shareDescription:"\u76F4\u63A5\u6295\u7ED9\u5BA2\u6237\u7AEF\u7684\u5355\u6761 vless:// / vmess://\uFF0C\u5165\u53E3\u5C31\u662F\u843D\u5730\u8282\u70B9\u672C\u8EAB\u3002"}}function _(S,E){return S>0&&E>0?{key:"mixed",label:"\u6DF7\u5408\u7EBF\u8DEF",description:"\u5F53\u524D\u7528\u6237\u540C\u65F6\u62E5\u6709\u4E2D\u8F6C\u5165\u53E3\u548C\u843D\u5730\u76F4\u8FDE\u4E24\u79CD\u53D1\u5E03\u7ED3\u679C\uFF0C\u9002\u5408\u5E76\u6392\u6BD4\u5BF9\u53EF\u7528\u5165\u53E3\u3002"}:S>0?{key:"relay",label:"\u5168\u91CF\u4E2D\u8F6C",description:"\u5F53\u524D\u7528\u6237\u6240\u6709\u53EF\u53D1\u5E03\u7EBF\u8DEF\u90FD\u7ECF\u7531\u5165\u53E3\u8282\u70B9\u5BF9\u5916\u66B4\u9732\uFF0C\u5206\u4EAB\u5730\u5740\u4E0D\u4F1A\u76F4\u63A5\u66B4\u9732\u843D\u5730\u8282\u70B9\u3002"}:E>0?{key:"direct",label:"\u5168\u91CF\u76F4\u8FDE",description:"\u5F53\u524D\u7528\u6237\u6240\u6709\u53EF\u53D1\u5E03\u7EBF\u8DEF\u90FD\u76F4\u63A5\u4F7F\u7528\u843D\u5730\u8282\u70B9\u516C\u7F51 IPv4\uFF0C\u5BF9\u5916\u5165\u53E3\u6CA1\u6709\u989D\u5916\u4E2D\u8F6C\u5C42\u3002"}:{key:"empty",label:"\u6682\u65E0\u7EBF\u8DEF",description:"\u5F53\u524D\u8FD8\u6CA1\u6709\u56DE\u6EAF\u5230\u4EFB\u4F55\u53EF\u53D1\u5E03\u7EBF\u8DEF\uFF0C\u5148\u5237\u65B0\u5206\u4EAB\u7ED3\u679C\u6216\u68C0\u67E5\u53D1\u5E03\u72B6\u6001\u3002"}}function H(S){let{label:E,value:U,note:B="",tone:b="neutral"}=S;return`
      <div class="share-summary-card share-summary-card-${r(b)}">
        <span>${r(E)}</span>
        <strong>${r(U)}</strong>
        ${B?`<small>${r(B)}</small>`:""}
      </div>
    `}function L(S,E){let U=T(S.access_mode),B=S.route_label||S.node_name||S.node_id||"\u672A\u547D\u540D\u7EBF\u8DEF",b=[];S.node_name&&S.node_name!==B&&b.push(S.node_name),S.node_id&&b.push(S.node_id);let V=b.join(" \xB7 ")||"\u5F53\u524D\u7EBF\u8DEF\u672A\u9644\u5E26\u8282\u70B9\u6807\u8BC6";return`
      <article class="share-target-card share-target-card-${r(U.key)}">
        <div class="share-target-head">
          <div class="share-target-title">
            <strong>${r(B)}</strong>
            <span class="tiny">${r(V)}</span>
            <p class="share-target-caption">${r(U.badgeDescription)} \xB7 \u7528\u6237\u5165\u53E3 ${r(S.endpoint_host?`${S.endpoint_host}:${S.endpoint_port||"-"}`:"\u6682\u672A\u8BC6\u522B")}</p>
          </div>
          <div class="ops-chip-list">
            <span class="pill share-mode-pill share-mode-pill-${r(U.key)}" title="${r(U.badgeDescription)}">${r(U.badgeLabel)}</span>
            <span class="pill">${r(String(S.protocol||"vless").toUpperCase())}</span>
            <span class="pill">${r(String(S.security||"none").toUpperCase())}</span>
            <span class="pill">${r(String(S.transport||"tcp").toUpperCase())}</span>
          </div>
        </div>

        <div class="share-target-meta">
          <div><span>\u7EBF\u8DEF</span><strong>${r(S.route_label||S.node_name||"-")}</strong></div>
          <div><span>\u533A\u57DF</span><strong>${r(S.region||"\u672A\u6807\u8BB0")}</strong></div>
          <div><span>\u5382\u5546</span><strong>${r(S.provider||"\u672A\u6807\u8BB0")}</strong></div>
          <div><span>\u4E1A\u52A1\u5165\u53E3</span><strong class="mono">${r(S.endpoint_host?`${S.endpoint_host}:${S.endpoint_port||"-"}`:"\u672A\u8BC6\u522B")}</strong></div>
          <div><span>\u751F\u6548\u53D1\u5E03</span><strong>${r(S.latest_release_id||"-")}</strong></div>
        </div>

        <div class="share-link-grid">
          ${v({title:U.subscriptionTitle,description:U.subscriptionDescription,value:S.subscription_url,qrSvg:S.subscription_qr_svg,copyKind:"target_subscription",tone:U.key,targetIndex:E,emptyText:"\u5F53\u524D\u6682\u65E0\u5355\u8282\u70B9\u8BA2\u9605\u94FE\u63A5\u3002"})}
          ${v({title:U.shareTitle,description:U.shareDescription,value:S.share_url,qrSvg:S.share_qr_svg,copyKind:"target_share",tone:U.key,targetIndex:E,emptyText:"\u5F53\u524D\u6A21\u677F\u53C2\u6570\u4E0D\u8DB3\uFF0C\u6682\u65E0\u6CD5\u751F\u6210\u76F4\u8FDE\u5206\u4EAB\u94FE\u63A5\u3002"})}
        </div>
      </article>
    `}function D(S){let{title:E,description:U,mode:B,items:b}=S;return!Array.isArray(b)||b.length===0?"":`
      <section class="share-target-section share-target-section-${r(B)}">
        <div class="share-target-section-head">
          <div>
            <h4>${r(E)}</h4>
            <p>${r(U)}</p>
          </div>
          <span class="pill share-target-section-count">${r(String(b.length))} \u6761</span>
        </div>
        <div class="share-target-list">
          ${b.map(({target:V,index:te})=>L(V,te)).join("")}
        </div>
      </section>
    `}function i(S){let E=W(S),U=Array.isArray(E?.warnings)?E.warnings:[],B=Array.isArray(E?.targets)?E.targets:[],b=B.map((q,le)=>({target:q,index:le})),V=b.filter(({target:q})=>g(q.access_mode)==="relay"),te=b.filter(({target:q})=>g(q.access_mode)==="direct"),ae=_(V.length,te.length),ne=E?Number(E.aggregate?.target_count??0):0;return S?`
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
              `:E?`
                  <div class="share-workspace-shell">
                    <section class="share-overview-card">
                      <div class="share-overview-head">
                        <div class="share-overview-copy">
                          <span class="mini-label">\u5F53\u524D\u8BA2\u9605\u5BF9\u8C61</span>
                          <h4>${r(S.name||S.id)}</h4>
                          <p>${r(ae.description)}</p>
                        </div>
                        <span class="pill share-mix-pill share-mix-pill-${r(ae.key)}">${r(ae.label)}</span>
                      </div>

                      <div class="share-summary-strip">
                        ${H({label:"\u5F53\u524D\u6A21\u677F",value:Y(S.profile_id),note:String(S.protocol||"vless").toUpperCase()})}
                        ${H({label:"\u5F53\u524D\u751F\u6548\u8282\u70B9",value:String(ne),note:"\u6309\u6700\u8FD1\u6210\u529F\u53D1\u5E03\u56DE\u6EAF"})}
                        ${H({label:"\u4E2D\u8F6C\u7EBF\u8DEF",value:String(V.length),note:V.length?"\u5165\u53E3\u8282\u70B9\u5BF9\u5916\u66B4\u9732":"\u5F53\u524D\u6CA1\u6709\u4E2D\u8F6C\u7EBF\u8DEF",tone:V.length?"relay":"neutral"})}
                        ${H({label:"\u76F4\u8FDE\u7EBF\u8DEF",value:String(te.length),note:te.length?"\u843D\u5730\u8282\u70B9\u76F4\u63A5\u5BF9\u5916":"\u5F53\u524D\u6CA1\u6709\u76F4\u8FDE\u7EBF\u8DEF",tone:te.length?"direct":"neutral"})}
                      </div>
                    </section>

                    ${v({title:"\u805A\u5408\u8BA2\u9605\u94FE\u63A5",description:`\u5F53\u524D\u5171 ${ne} \u4E2A\u751F\u6548\u8282\u70B9\uFF0C\u5176\u4E2D\u4E2D\u8F6C ${V.length} \u6761\u3001\u76F4\u8FDE ${te.length} \u6761\uFF1B\u805A\u5408\u8BA2\u9605\u4F1A\u4E00\u6B21\u8FD4\u56DE\u5168\u90E8\u53EF\u7528\u7EBF\u8DEF\u3002`,value:E.aggregate?.subscription_url,qrSvg:E.aggregate?.subscription_qr_svg,copyKind:"aggregate_subscription",tone:"aggregate",emptyText:"\u5F53\u524D\u6682\u65E0\u805A\u5408\u8BA2\u9605\u94FE\u63A5\u3002"})}
                  </div>

                  ${U.length?`
                        <div class="share-warning-list">
                          ${U.map(q=>`<div class="share-warning-item">${r(String(q))}</div>`).join("")}
                        </div>
                      `:""}

                  ${B.length?`
                        <div class="share-route-sections">
                          ${D({title:T("relay").sectionTitle,description:T("relay").sectionDescription,mode:"relay",items:V})}
                          ${D({title:T("direct").sectionTitle,description:T("direct").sectionDescription,mode:"direct",items:te})}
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
      `}function d(S,E){let U=W(R());if(!U)return"";if(S==="aggregate_subscription")return String(U.aggregate?.subscription_url||"");let B=Array.isArray(U.targets)?U.targets[E]:null;return B?S==="target_subscription"?String(B.subscription_url||""):S==="target_share"?String(B.share_url||""):"":""}function f(S,E){let U=W(R());if(!U)return"";if(S==="aggregate_subscription")return String(U.aggregate?.subscription_qr_svg||"");let B=Array.isArray(U.targets)?U.targets[E]:null;return B?S==="target_subscription"?String(B.subscription_qr_svg||""):S==="target_share"?String(B.share_qr_svg||""):"":""}function p(S,E){let U=R(),B=W(U),b=Oo(U?.name||U?.id||"access-user");if(S==="aggregate_subscription")return`${b}-aggregate-subscription.svg`;let V=Array.isArray(B?.targets)?B.targets[E]:null,te=Oo(V?.node_name||V?.node_id||`target-${E+1}`);return S==="target_subscription"?`${b}-${te}-subscription.svg`:`${b}-${te}-share.svg`}async function O(S,E){let U=d(S,E);if(!U){F("error","\u5F53\u524D\u6CA1\u6709\u53EF\u590D\u5236\u7684\u94FE\u63A5\u3002");return}if(!m.navigator?.clipboard?.writeText){F("error","\u5F53\u524D\u6D4F\u89C8\u5668\u73AF\u5883\u4E0D\u652F\u6301\u526A\u8D34\u677F\u590D\u5236\u3002");return}try{await m.navigator.clipboard.writeText(U),F("success","\u94FE\u63A5\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002"),se()}catch(B){F("error",B instanceof Error?B.message:"\u590D\u5236\u94FE\u63A5\u5931\u8D25")}}function z(S,E){let U=f(S,E);if(!U){F("error","\u5F53\u524D\u6CA1\u6709\u53EF\u4E0B\u8F7D\u7684\u4E8C\u7EF4\u7801\u3002");return}if(!m.URL?.createObjectURL){F("error","\u5F53\u524D\u6D4F\u89C8\u5668\u73AF\u5883\u4E0D\u652F\u6301\u4E0B\u8F7D\u4E8C\u7EF4\u7801\u3002");return}let B=new m.Blob([U],{type:"image/svg+xml;charset=utf-8"}),b=m.URL.createObjectURL(B),V=a.createElement("a");V.href=b,V.download=p(S,E),a.body.appendChild(V),V.click(),V.remove(),m.setTimeout(()=>{m.URL.revokeObjectURL(b)},0),F("success","\u4E8C\u7EF4\u7801 SVG \u5DF2\u5F00\u59CB\u4E0B\u8F7D\u3002"),se()}function K(){x();let S=R(),E=S?Xn(e.costs.accessUsers,S.id):null,U=J(S),B=X(),b=e.accessUsers.filter(q=>String(q.status||"active")==="active").length,V=e.accessUsers.filter(q=>{if(!q.expires_at)return!1;let le=new Date(q.expires_at).getTime()-Date.now();return Number.isFinite(le)&&le>0&&le<=10080*60*1e3}).length,te=new Set(e.accessUsers.map(q=>q.profile_id).filter(Boolean)).size,ae=e.costs.accessUsers.filter(q=>q.cost_status==="ok").length,ne=B.length?B.map(q=>{let le=ta(q),ue=Ro(q),me=sa(q),be=q.name||q.id,de=Xn(e.costs.accessUsers,q.id),ye=de?Ie(de.estimated_totals_by_currency,de.problems?.[0]||"\u5F85\u53D1\u5E03"):"\u5F85\u53D1\u5E03";return`
              <tr
                class="${h.selectedId===q.id?"is-selected":""}"
                data-access-user-select="${r(q.id)}"
              >
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(be)}</span>
                    <span class="node-id mono">${r(q.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(Y(q.profile_id))}</strong>
                    <span class="tiny">\u534F\u8BAE ${r(String(q.protocol||"vless").toUpperCase())} \xB7 \u4F30\u7B97 ${r(ye)}</span>
                  </div>
                </td>
                <td>${c(q.node_group_ids)}</td>
                <td><span class="${k(q.status)}">${I(q.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(q.expires_at)}</strong>
                    <span class="tiny">${q.expires_at?q.updated_at?`\u66F4\u65B0\u4E8E ${$(q.updated_at)}`:"\u5DF2\u8BBE\u7F6E\u5230\u671F":"\u672A\u8BBE\u7F6E\u5230\u671F"}</span>
                  </div>
                </td>
                <td title="${r(ue||le||"\u672A\u586B\u5199\u51ED\u8BC1")}">
                  <div class="ops-inline-meta">
                    <span class="mono">${r(String(q.protocol||"vless").toLowerCase()==="hysteria2"?ue?`${ue.slice(0,8)}...${ue.slice(-6)}`:"-":le?`${le.slice(0,8)}...${le.slice(-6)}`:"-")}</span>
                    ${String(q.protocol||"vless").toLowerCase()==="hysteria2"?'<span class="tiny">Password</span>':String(q.protocol||"vless").toLowerCase()==="vmess"?`<span class="tiny">alterId ${r(me||"0")}</span>`:'<span class="tiny">UUID</span>'}
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-access-user-edit="${r(q.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-access-user-share="${r(q.id)}">\u8BA2\u9605</button>
                    <button class="button ghost" type="button" data-access-user-delete="${r(q.id)}">\u5220\u9664</button>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">7 \u5929\u5185\u5230\u671F</div><div class="stat-value">${V}</div><div class="stat-foot">\u9002\u5408\u63D0\u524D\u505A\u7EED\u671F\u6216\u66FF\u6362\uFF0C\u907F\u514D\u53D1\u5E03\u540E\u5F88\u5FEB\u5931\u6548\u3002</div></div></article>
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
                  <h3>${S?"\u7F16\u8F91\u63A5\u5165\u7528\u6237":"\u65B0\u5EFA\u63A5\u5165\u7528\u6237"}</h3>
                  <p>${S?"\u76F4\u63A5\u8C03\u6574\u5230\u671F\u3001\u72B6\u6001\u3001\u6A21\u677F\u548C\u6295\u653E\u8282\u70B9\u7EC4\u3002":"\u7B2C\u4E00\u7248\u5148\u670D\u52A1\u5185\u90E8\u8FD0\u7EF4\uFF0C\u4E0D\u505A\u5957\u9910\u548C\u8BA1\u8D39\u3002"} </p>
                </div>
                ${S?`<span class="pill mono">${r(S.id)}</span>`:""}
              </div>
              ${S?`
                    <div class="detail-kv" style="margin-bottom:14px;">
                      <div class="kv-row"><span>\u5F53\u524D\u5F52\u5C5E\u53D1\u5E03</span><strong>${r(E?.current_release_title||E?.current_release_id||"\u6682\u65E0\u6700\u65B0\u6210\u529F\u53D1\u5E03")}</strong></div>
                      <div class="kv-row"><span>\u5F53\u524D\u4F30\u7B97\u6708\u6210\u672C</span><strong>${r(Ie(E?.estimated_totals_by_currency,E?.problems?.[0]||"\u5F85\u53D1\u5E03"))}</strong></div>
                      <div class="kv-row"><span>\u5206\u644A\u53E3\u5F84</span><strong>${r(E?.active_access_user_count?`\u6309 ${E.active_access_user_count} \u4E2A\u6D3B\u8DC3\u7528\u6237\u5747\u644A`:"\u7B49\u5F85\u53EF\u7528\u53D1\u5E03")}</strong></div>
                    </div>
                  `:""}

              <form id="access-user-form" class="ops-form-grid">
                <div class="field">
                  <label for="access-user-name">\u540D\u79F0</label>
                  <input id="access-user-name" name="name" value="${r(U.name)}" placeholder="\u4F8B\u5982\uFF1AHK-Core-A" />
                </div>
                <div class="field">
                  <label for="access-user-status">\u72B6\u6001</label>
                  <select id="access-user-status" name="status">
                    <option value="active"${U.status==="active"?" selected":""}>\u53EF\u7528</option>
                    <option value="disabled"${U.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    <option value="expired"${U.status==="expired"?" selected":""}>\u5DF2\u8FC7\u671F</option>
                  </select>
                </div>
                <div class="field">
                  <label for="access-user-protocol">\u534F\u8BAE</label>
                  <select id="access-user-protocol" name="protocol">
                    <option value="vless"${U.protocol==="vless"?" selected":""}>VLESS</option>
                    <option value="vmess"${U.protocol==="vmess"?" selected":""}>VMess</option>
                    <option value="hysteria2"${U.protocol==="hysteria2"?" selected":""}>Hysteria2</option>
                  </select>
                </div>
                <div class="field">
                  <label for="access-user-expires-at">\u5230\u671F\u65F6\u95F4</label>
                  <input id="access-user-expires-at" name="expires_at" type="date" value="${r(U.expires_at)}" />
                </div>
                <div class="field full" id="access-user-uuid-field">
                  <label for="access-user-uuid">UUID</label>
                  <input id="access-user-uuid" name="uuid" value="${r(U.uuid)}" placeholder="\u4F8B\u5982\uFF1Ac8c4516d-bf1b-4aa0-bfd9-..." />
                </div>
                <div class="field full" id="access-user-password-field">
                  <label for="access-user-password">Hysteria2 \u5BC6\u7801</label>
                  <input id="access-user-password" name="password" value="${r(U.password)}" type="password" placeholder="\u7559\u7A7A\u5219\u7531\u670D\u52A1\u7AEF\u751F\u6210" />
                </div>
                <div class="field" id="access-user-alter-id-field">
                  <label for="access-user-alter-id">alterId</label>
                  <input id="access-user-alter-id" name="alter_id" value="${r(U.alter_id)}" placeholder="VMess \u5E38\u7528 0" />
                </div>
                <div class="field full">
                  <label for="access-user-profile-id">\u534F\u8BAE\u6A21\u677F</label>
                  <select id="access-user-profile-id" name="profile_id">
                    <option value="">\u6682\u4E0D\u7ED1\u5B9A</option>
                    ${e.proxyProfiles.map(q=>`
                          <option value="${r(q.id)}"${U.profile_id===q.id?" selected":""}>
                            [${r(String(q.protocol||"vless").toUpperCase())}] ${r(q.name||q.id)}
                          </option>
                        `).join("")}
                  </select>
                </div>
                <div class="field full">
                  <label for="access-user-note">\u5907\u6CE8</label>
                  <textarea id="access-user-note" name="note" placeholder="\u8BB0\u5F55\u7528\u9014\u3001\u6765\u6E90\u3001\u7528\u6237\u5F52\u5C5E\u6216\u8FC1\u79FB\u8BA1\u5212\u3002">${r(U.note)}</textarea>
                </div>
                <div class="field full">
                  <label>\u6295\u653E\u8282\u70B9\u7EC4</label>
                  <div class="ops-check-grid">
                    ${e.nodeGroups.length?e.nodeGroups.map(q=>`
                                <label class="ops-check-card">
                                  <input
                                    type="checkbox"
                                    name="node_group_ids"
                                    value="${r(q.id)}"
                                    ${U.node_group_ids.includes(q.id)?"checked":""}
                                  />
                                  <span>
                                    <strong>${r(q.name||q.id)}</strong>
                                    <span class="tiny">${Array.isArray(q.node_ids)?q.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                  </span>
                                </label>
                              `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\u3002\u53EF\u4EE5\u5148\u5230\u53D1\u5E03\u4E2D\u5FC3\u521B\u5EFA\u9759\u6001\u8282\u70B9\u7EC4\u3002</div>'}
                  </div>
                </div>
                <div class="ops-action-row">
                  <button class="button primary" type="submit">${S?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7528\u6237"}</button>
                  <button class="button" type="button" id="access-user-form-reset">\u91CD\u7F6E</button>
                  ${S?'<button class="button ghost" type="button" id="access-user-delete-current">\u5220\u9664\u5F53\u524D\u7528\u6237</button>':""}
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

      ${i(S)}
    `}function j(){if(P!=="access-users")return;let S=()=>{let U=String(a.getElementById("access-user-protocol")?.value||"vless").toLowerCase(),B=a.getElementById("access-user-uuid-field"),b=a.getElementById("access-user-password-field"),V=a.getElementById("access-user-alter-id-field");B&&(B.style.display=U==="hysteria2"?"none":""),b&&(b.style.display=U==="hysteria2"?"":"none"),V&&(V.style.display=U==="vmess"?"":"none")};a.getElementById("access-user-protocol")?.addEventListener("change",S),S();let E=()=>{h.selectedId=null,h.createDraft=null,h.message=null,G(),y(),Q()};if(a.getElementById("access-user-create-empty")?.addEventListener("click",E),a.getElementById("focus-access-user-form")?.addEventListener("click",E),a.getElementById("access-user-filter")?.addEventListener("input",U=>{h.filter=U.currentTarget.value,clearTimeout(h._filterTimer),h._filterTimer=setTimeout(()=>{y();let B=a.getElementById("access-user-filter");if(B){B.focus();let b=Math.min(h.filter.length,B.value.length);B.setSelectionRange(b,b)}},260)}),a.getElementById("access-user-form-reset")?.addEventListener("click",()=>{h.selectedId=null,h.createDraft=null,h.message=null,G(),y()}),a.querySelectorAll("[data-access-user-edit]").forEach(U=>{U.addEventListener("click",B=>{let b=B.currentTarget.dataset.accessUserEdit||null;h.selectedId!==b&&G(),h.selectedId=b,h.createDraft=null,h.message=null,y(),Q()})}),a.querySelectorAll("[data-access-user-select]").forEach(U=>{U.addEventListener("click",B=>{if((B.target instanceof Element?B.target:null)?.closest("button, a, input, select, textarea, label"))return;let V=U.dataset.accessUserSelect||null;V&&(h.selectedId!==V&&G(),h.selectedId=V,h.message=null,y(),Q())})}),a.querySelectorAll("[data-access-user-share]").forEach(U=>{U.addEventListener("click",B=>{let b=B.currentTarget.dataset.accessUserShare||"";M(b,{scroll:!0})})}),a.querySelectorAll("[data-access-user-delete]").forEach(U=>{U.addEventListener("click",B=>{o(B.currentTarget.dataset.accessUserDelete||"")})}),a.getElementById("access-user-delete-current")?.addEventListener("click",()=>{h.selectedId&&o(h.selectedId)}),a.getElementById("access-user-share-load")?.addEventListener("click",()=>{h.selectedId&&M(h.selectedId,{scroll:!0})}),a.getElementById("access-user-share-refresh")?.addEventListener("click",()=>{h.selectedId&&M(h.selectedId,{scroll:!0,keepCurrentData:!0})}),a.getElementById("access-user-share-regenerate")?.addEventListener("click",()=>{u()}),a.querySelectorAll("[data-share-copy]").forEach(U=>{U.addEventListener("click",()=>{let B=U.dataset.shareCopy||"",b=Number.parseInt(U.dataset.targetIndex||"-1",10);O(B,Number.isInteger(b)&&b>=0?b:null)})}),a.querySelectorAll("[data-share-download-qr]").forEach(U=>{U.addEventListener("click",()=>{let B=U.dataset.shareDownloadQr||"",b=Number.parseInt(U.dataset.targetIndex||"-1",10);z(B,Number.isInteger(b)&&b>=0?b:null)})}),a.getElementById("access-user-form")?.addEventListener("submit",async U=>{U.preventDefault();let B=U.currentTarget,b=new FormData(B),V=rd(b);if(!V.name){ie("\u8BF7\u5148\u586B\u5199\u63A5\u5165\u7528\u6237\u540D\u79F0\u3002",{tone:"danger"});return}if(V.protocol!=="hysteria2"&&V.protocol==="vmess"&&(!Number.isInteger(V.credential.alter_id)||V.credential.alter_id<0)){ie("alterId \u5FC5\u987B\u662F\u5927\u4E8E\u7B49\u4E8E 0 \u7684\u6574\u6570\u3002",{tone:"danger"});return}let te=B.querySelector('button[type="submit"]');te&&(te.disabled=!0);let ae=!!h.selectedId,ne=h.shareUserId;try{let q=ae?await A(h.selectedId,V):await s(V);h.message={type:"success",text:ae?"\u63A5\u5165\u7528\u6237\u5DF2\u4FDD\u5B58\u3002":"\u63A5\u5165\u7528\u6237\u5DF2\u521B\u5EFA\u3002"},await C(),q?.id&&(h.selectedId=q.id),h.createDraft=null;let le=q?.id||h.selectedId;le&&ne===le?await M(le,{keepCurrentData:!1,scroll:!1}):G(),y(),Q()}catch(q){h.createDraft={name:V.name,protocol:V.protocol,uuid:V.credential.uuid||"",password:V.credential.password||"",alter_id:String(V.credential.alter_id??0),status:V.status,expires_at:V.expires_at||"",profile_id:V.profile_id||"",node_group_ids:V.node_group_ids,note:V.note||""},h.message={type:"error",text:q instanceof Error?q.message:"\u4FDD\u5B58\u63A5\u5165\u7528\u6237\u5931\u8D25"},y(),Q()}}),h.pendingQueryShareUserId){let U=h.pendingQueryShareUserId;h.pendingQueryShareUserId=null,M(U,{scroll:!1})}}return{renderAccessUsersPage:K,setupAccessUsersPage:j}}function Ho(t={}){let{escapeHtml:e,formatIpSourceLabel:s,formatNodeConfigMeta:n,formatNodeConfigSpecs:a,formatNodeConfiguration:r,formatNodeSshPort:l,getPrimaryPublicIpRecord:$,getPublicIpRecords:w,shortenIpAddress:P}=t;function C(y){let k=a(y),I=n(y),A=y?.facts?.kernel_version||"-",m=l(y),h=r(y);return`
      <div class="cell-hover-card">
        <div class="compact-inline-summary" aria-label="${e(I)}">
          ${e(h)}
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">\u57FA\u7840\u914D\u7F6E</div>
          <div class="cell-hover-grid">
            ${k.map(R=>`
                  <div class="cell-hover-row">
                    <span>${R.label}</span>
                    <strong>${e(R.value)}</strong>
                  </div>
                `).join("")}
            <div class="cell-hover-row">
              <span>\u7CFB\u7EDF</span>
              <strong>${e(I)}</strong>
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
    `}function N(y){let k=w(y),I=y?.facts?.private_ipv4||null,A=$e(y?.labels?.region,{scope:"region",style:"compact",fallback:"\u672A\u6807\u8BB0"}),m=$(k),h=m?k.filter(J=>J.address!==m.address):[],R=h.length>0?h.map(J=>`+${J.short}`).join(" "):"",G=m?`
            <div class="compact-ip-inline">
              <span class="compact-ip-tag">${m.short}</span>
              <span class="compact-ip-address mono">${e(P(m.address))}</span>
            </div>
            ${R?`<span class="compact-inline-stack">${e(R)}</span>`:""}
          `:I?'<span class="compact-empty-tag">\u4EC5\u5185\u7F51</span>':'<span class="compact-empty-tag">\u5F85\u63A2\u6D4B</span>',W=k.length>0?k.map(J=>`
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
        <div class="compact-ip-main">${G}</div>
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
              <strong class="mono">${e(I||"-")}</strong>
            </div>
          </div>
        </div>
      </div>
    `}return{renderNodeConfigurationCell:C,renderPublicIpCell:N}}function oa(t,e=0){return Number.isFinite(t)?Math.max(0,Math.min(100,Math.round(t))):e}function od(t){let e=t.last_seen_at||t.registered_at,s=e?new Date(e):null;return!s||Number.isNaN(s.getTime())?null:Math.max(0,Math.round((Date.now()-s.getTime())/6e4))}function as(t,e,s="-"){let n=String(t||"").trim(),a=Number(e);if(!n)return s;let r=n.includes(":")?`[${n}]`:n;return Number.isInteger(a)&&a>0?`${r}:${a}`:r}function id(t){return{international_egress:"\u56FD\u9645\u51FA\u53E3",return_to_china:"\u56DE\u56FD\u94FE\u8DEF",regional_transit:"\u533A\u57DF\u4E2D\u8F6C"}[String(t||"").trim()]||"\u81EA\u52A8\u5224\u65AD"}function ld(t){return t==="\u5168\u94FE\u8DEF\u5C31\u7EEA"?{value:"\u5168\u901A",percent:100,tone:"green",foot:"\u7BA1\u7406\u4E0E\u4E1A\u52A1\u5747\u6B63\u5E38"}:t==="\u5DF2\u9A8C\u8BC1\u63A5\u7BA1"?{value:"SSH",percent:88,tone:"green",foot:"\u7BA1\u7406\u94FE\u8DEF\u5DF2\u9A8C\u8BC1"}:t==="\u5165\u53E3\u53EF\u8FBE"?{value:"\u5165\u53E3",percent:82,tone:"green",foot:"\u4E1A\u52A1\u5165\u53E3\u5F53\u524D\u53EF\u8FBE"}:t==="\u4E0A\u6E38\u53EF\u8FBE"?{value:"\u4E0A\u6E38",percent:78,tone:"blue",foot:"\u5165\u53E3\u5230\u843D\u5730\u5DF2\u901A"}:t==="\u4EC5\u7BA1\u7406 TCP"?{value:"TCP",percent:68,tone:"blue",foot:"\u4EC5\u7BA1\u7406\u7AEF\u53E3\u5DF2\u901A"}:t==="\u5F85\u914D\u79C1\u94A5"?{value:"\u5F85\u914D",percent:54,tone:"yellow",foot:"\u8865\u5E73\u53F0\u79C1\u94A5"}:t==="\u79C1\u94A5\u5F02\u5E38"?{value:"\u79C1\u94A5",percent:38,tone:"red",foot:"\u5E73\u53F0\u79C1\u94A5\u4E0D\u53EF\u7528"}:t==="\u4E1A\u52A1\u5165\u53E3\u5F02\u5E38"?{value:"\u5165\u53E3",percent:30,tone:"red",foot:"\u4E1A\u52A1\u5165\u53E3\u4E0D\u53EF\u8FBE"}:t==="\u5165\u53E3\u4E0A\u6E38\u5F02\u5E38"?{value:"\u4E0A\u6E38",percent:24,tone:"red",foot:"\u5165\u53E3\u5230\u843D\u5730\u5F02\u5E38"}:t==="\u63A5\u7BA1\u5931\u8D25"?{value:"\u5931\u8D25",percent:28,tone:"red",foot:"\u8BA4\u8BC1\u6216\u94FE\u8DEF\u5F02\u5E38"}:t==="\u672A\u901A\u8FC7"?{value:"\u5F02\u5E38",percent:16,tone:"red",foot:"\u5F53\u524D\u4E0D\u53EF\u63A5\u7BA1"}:{value:"\u5F85\u5224",percent:40,tone:"blue",foot:"\u7B49\u5F85\u66F4\u591A\u63A2\u6D4B"}}function dd(t,e){return t==null?{value:"\u5F85\u8865",percent:24,tone:"blue",foot:"\u6682\u65E0\u4E0A\u62A5\u65F6\u95F4"}:t<=30?{value:"\u5728\u7EBF",percent:100,tone:"green",foot:e}:t<=180?{value:"\u6D3B\u8DC3",percent:78,tone:"green",foot:e}:t<=720?{value:"\u5E73\u7A33",percent:58,tone:"yellow",foot:e}:t<=1440?{value:"\u504F\u6162",percent:42,tone:"yellow",foot:e}:{value:"\u9648\u65E7",percent:18,tone:"red",foot:e}}function cd(t,e){return t==null?{value:"\u5F85\u8865",percent:24,tone:"blue",foot:"\u8865\u8D44\u4EA7\u5230\u671F\u65F6\u95F4"}:t<0?{value:"\u8FC7\u671F",percent:100,tone:"red",foot:e}:t<=7?{value:`${t}d`,percent:100,tone:"red",foot:e}:t<=30?{value:`${t}d`,percent:oa(t/30*100,42),tone:"yellow",foot:e}:{value:`${Math.min(t,99)}d`,percent:oa(Math.min(t,90)/90*100,100),tone:"green",foot:e}}function na(t,e){return e.map(([s,n])=>`
        <div class="kv-row">
          <span>${t(s)}</span>
          <strong>${t(n)}</strong>
        </div>
      `).join("")}function Uo(t,e){return e.map(([s,n])=>`
        <div class="node-detail-meta-item">
          <span>${t(s)}</span>
          <strong>${t(n)}</strong>
        </div>
      `).join("")}function ud(t){let e=String(t?.title||"");return e.includes("\u521D\u59CB\u5316")?{command:"retry-init",label:"\u7ACB\u5373\u6267\u884C",tone:"blue",hint:"\u521D\u59CB\u5316"}:e.includes("\u8D44\u4EA7")||e.includes("\u5230\u671F")||e.includes("\u5E26\u5BBD")||e.includes("\u6D41\u91CF")?{command:"edit-asset",label:"\u7F16\u8F91\u8D44\u4EA7",tone:"yellow",hint:"\u53F0\u8D26"}:e.includes("\u63A2\u6D4B")||e.includes("SSH")||e.includes("\u4E2D\u8F6C")||e.includes("\u516C\u94A5")||e.includes("\u79C1\u94A5")?{command:"probe",label:"\u7ACB\u5373\u590D\u63A2",tone:"green",hint:"\u6392\u969C"}:{command:"open-shell",label:"\u8FDB\u5165\u7EC8\u7AEF",tone:"blue",hint:"\u540E\u7EED"}}function pd(t,e){return e.map(s=>{let n=ud(s);return`
        <article class="node-detail-recommendation tone-${n.tone}">
          <div class="node-detail-recommendation-body">
            <span class="node-detail-recommendation-hint">${t(n.hint)}</span>
            <strong>${t(s.title)}</strong>
            <p>${t(s.description)}</p>
          </div>
          <button
            class="button ghost node-detail-inline-action"
            type="button"
            data-node-detail-command="${t(n.command)}"
          >
            ${t(n.label)}
          </button>
        </article>
      `}).join("")}function jo(t,e){return e.map(([s,n])=>`
        <div class="node-detail-diagnostic-item">
          <span>${t(s)}</span>
          <strong>${t(n)}</strong>
        </div>
      `).join("")}function Fo(t,e,s,n="value"){return e.map(a=>{let r=String(a?.[n]||"");return`<option value="${t(r)}"${r===s?" selected":""}>${t(a.label||r)}</option>`}).join("")}function md(t){return["queued","running"].includes(String(t||"").toLowerCase())}function qo(t,e){return t.find(s=>String(s?.profile||"").toLowerCase()===e)||null}function aa(t){let e=[...Array.isArray(t?.guard?.static_blockers)?t.guard.static_blockers:[],...Array.isArray(t?.guard?.runtime_blockers)?t.guard.runtime_blockers:[]];return e.length>0?e.join(" / "):null}function ia(t){let e=String(t||"").trim().toLowerCase();return e==="auto"?"\u81EA\u52A8":e==="tcp_forward"?"TCP \u8F6C\u53D1":e==="exec_nc"?"NC \u6865\u63A5":e?t:"\u672A\u914D\u7F6E"}function fd(t,e){if((t.management?.access_mode||"direct")!=="relay")return"\u65E0\u9700\u4E2D\u8F6C";let s=ia(t.management?.relay_strategy||"auto"),n=e?.management_strategy_used||(e?.transport_kind==="ssh-relay-exec-nc"?"exec_nc":e?.transport_kind==="ssh-relay-tcp-forward"||e?.transport_kind==="ssh-relay"?"tcp_forward":null);if(!n)return s==="\u81EA\u52A8"?"\u7B49\u5F85\u81EA\u52A8\u9009\u62E9":`\u7B49\u5F85\u6309 ${s} \u9A8C\u8BC1`;let a=ia(n);return(t.management?.relay_strategy||"auto")==="auto"?`\u81EA\u52A8 -> ${a}`:a}function ra(t,e,s,n,a){return!s||!e?{title:t,statusClass:"badge badge-new",statusText:"\u672A\u6267\u884C",summary:"\u8FD8\u6CA1\u6709\u8BCA\u65AD\u8BB0\u5F55\u3002",reportUrl:null,happenedAt:null}:{title:t,statusClass:n(e.status||s.status||"new"),statusText:a(e.status||s.status||"new"),summary:e.summary||s.summary||"\u5DF2\u751F\u6210\u62A5\u544A\u3002",reportUrl:e.report_url||null,happenedAt:s.finished_at||s.started_at||s.created_at||null}}function zo({buildNodeRecommendations:t,daysUntil:e,formatAccessMode:s,formatDate:n,formatManagementAccessMode:a,formatNodeConfiguration:r,formatNodeIpOwnershipSummary:l,formatNodeSshPort:$,formatProbeCapability:w,formatProbeLatencyBreakdown:P,formatProbeLongSummary:C,formatProbeStageCompact:N,formatProbeSummary:y,formatProbeType:k,formatRelativeTime:I,formatRenewal:A,formatRouteSummary:m,formatTaskRound:h,formatTraffic:R,getAccessMode:G,getDiagnostics:W,getDiagnosticsForNode:J,getNodeDisplayName:Y,getNodeCostSnapshot:Z,getPrimaryPublicIpRecord:X,getProbes:Q,getProbesForNode:se,getPublicIpRecords:F,getRelayDisplayName:x,getSystemTemplateReleases:M,getTaskDisplayTitle:u,getTasks:o,getTaskSummary:c,getTasksForNode:v,node:g,nodeDetailState:T,nodes:_,resolveRelayNode:H,sortDiagnostics:L,sortProbes:D,sortTasks:i,statusClassName:d,statusText:f,systemTemplates:p}){let O=H(g,_),z=O?Y(O):x(g,_),K=g.management?.access_mode||"direct",j=g.management?.relay_node_id&&_.find(oe=>oe.id===g.management.relay_node_id)||null,S=K==="relay"?j?Y(j):g.management?.proxy_label||g.management?.proxy_host||g.management?.relay_label||g.management?.relay_node_id||"\u672A\u6307\u5B9A\u4E2D\u8F6C":"\u65E0\u9700\u4E2D\u8F6C",E=v(g,o(),i),U=E.slice(0,4),B=se(g,Q(),D).slice(0,4),b=J(g,W(),L).slice(0,8),V=qo(b,"light"),te=qo(b,"deep"),ae=b.find(oe=>md(oe?.status))||null,ne=B[0]||null,q=B.find(oe=>["full_stack","ssh_auth"].includes(String(oe?.probe_type||"")))||ne,le=t(g,ne,E),ue=G(g),me=s(ue),be=$(g),de=F(g),ye=X(de),qe=Y(g),he=g.source==="bootstrap"?"\u81EA\u52A8\u6CE8\u518C":"\u624B\u5DE5\u5F55\u5165",_e=[g.facts?.os_name,g.facts?.os_version].filter(Boolean).join(" ")||"-",fe=r(g),He=I(g.last_seen_at||g.registered_at),Ue=g.last_probe_at?I(g.last_probe_at):"\u5C1A\u672A\u63A2\u6D4B",Ae=e(g.commercial?.expires_at),Je=n(g.commercial?.expires_at),re=Ae==null?"\u8D44\u4EA7\u4FE1\u606F\u5F85\u8865\u5145":Ae<0?`\u5DF2\u8FC7\u671F ${Math.abs(Ae)} \u5929`:Ae===0?"\u4ECA\u5929\u5230\u671F":`\u5269\u4F59 ${Ae} \u5929`,we=g.health_score!=null?String(g.health_score):"\u5F85\u8BC4\u4F30",Me=N(ne),je=w(ne),dt=ne?y(ne):"\u5C1A\u672A\u63A2\u6D4B",ze=C(ne),Ve=typeof P=="function"?P(ne):"",$t=K==="relay"?ia(g.management?.relay_strategy||"auto"):"\u65E0\u9700\u4E2D\u8F6C",ct=fd(g,q),St=K==="relay"?q?C(q):"\u5C1A\u672A\u6267\u884C\u7BA1\u7406\u4E2D\u8F6C\u8BCA\u65AD":"\u65E0\u9700\u4E2D\u8F6C",Dt=de.length>0?de.map(oe=>`${oe.family} ${oe.address}${oe.location?` \xB7 ${oe.location}`:""}`).join(" / "):"\u672A\u63A2\u6D4B\u5230\u516C\u7F51 IP",Ht=ye?[ye.address,ye.location||ye.owner].filter(Boolean).join(" \xB7 "):"\u672A\u63A2\u6D4B\u5230\u516C\u7F51\u5165\u53E3",Ke=Number.isFinite(Number(g.health_score))?Number(g.health_score):null,xt=od(g),ce=ld(je),Fe=dd(xt,He),ut=cd(Ae,re),pt=m(g,_),ji=[{label:"\u5065\u5EB7",value:Ke==null?"\u5F85\u8BC4":String(Math.round(Ke)),percent:oa(Ke,ne?46:24),tone:Ke==null?"blue":Ke>=80?"green":Ke>=55?"yellow":"red",foot:g.status?f(g.status):"\u5F85\u786E\u8BA4"},{label:"\u63A5\u7BA1",value:ce.value,percent:ce.percent,tone:ce.tone,foot:ce.foot},{label:"\u5230\u671F",value:ut.value,percent:ut.percent,tone:ut.tone,foot:ut.foot},{label:"\u6D3B\u8DC3",value:Fe.value,percent:Fe.percent,tone:Fe.tone,foot:Fe.foot}],Fi=[...B.map(oe=>({badgeClass:oe.success?"badge badge-active":"badge badge-degraded",badgeText:k(oe),title:y(oe),summary:oe.target||Dt,detail:C(oe),at:oe.observed_at,sortTime:new Date(oe.observed_at||0).getTime()||0})),...U.map(oe=>({badgeClass:d(oe.status),badgeText:f(oe.status),title:u(oe),summary:c(oe),detail:`${ks(oe.status)} / ${h(oe)}`,at:oe.started_at||oe.scheduled_at||oe.created_at,sortTime:new Date(oe.started_at||oe.scheduled_at||oe.created_at||0).getTime()||0}))].sort((oe,dl)=>dl.sortTime-oe.sortTime).slice(0,5),qi=[["\u7CFB\u7EDF\u7248\u672C",_e],["\u7CFB\u7EDF\u67B6\u6784",g.facts?.arch||"-"],["\u5185\u6838\u7248\u672C",g.facts?.kernel_version||"-"],["\u91C7\u96C6\u6765\u6E90",he],["\u57FA\u7840\u914D\u7F6E",fe]],zi=[["\u516C\u7F51 IPv4",g.facts?.public_ipv4||"-"],["\u516C\u7F51\u5165\u53E3",ye?.address||"\u672A\u63A2\u6D4B"],["SSH \u7AEF\u53E3",be],["IP \u5F52\u5C5E",l(g)],["\u6700\u8FD1\u4E0A\u62A5",He]],Gi=le.length?le:[{title:"\u5F53\u524D\u6CA1\u6709\u5FC5\u987B\u7ACB\u523B\u5904\u7406\u7684\u52A8\u4F5C",description:"\u6700\u8FD1\u63A2\u6D4B\u4E0E\u4EFB\u52A1\u6CA1\u6709\u66B4\u9732\u65B0\u7684\u963B\u585E\u9879\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u89C2\u5BDF\uFF0C\u6216\u8FDB\u5165\u7EC8\u7AEF\u9875\u505A\u66F4\u7EC6\u7684\u786E\u8BA4\u3002"}],Vi=[{label:"\u4E91\u5382\u5546",value:g.labels?.provider||"\u672A\u6807\u8BB0"},{label:"\u56FD\u5BB6",value:g.labels?.region||"-"},{label:"\u63A5\u5165\u65B9\u5F0F",value:me},{label:"\u57FA\u7840\u914D\u7F6E",value:fe},{label:"\u516C\u7F51\u5165\u53E3",value:ye?.address||"\u672A\u63A2\u6D4B"},{label:"SSH",value:be}],Ki=[{label:"\u5065\u5EB7\u5206",value:we},{label:"\u5DE1\u68C0\u72B6\u6001",value:je},{label:"\u6700\u8FD1\u63A2\u6D4B",value:Ue}],mt=Array.isArray(p)?p.filter(oe=>String(oe?.status||"active").toLowerCase()==="active"):[],Ut=[...mt.filter(oe=>String(oe?.category||"").toLowerCase()==="baseline").map(oe=>({value:`system-template:${oe.id}`,label:oe.name||oe.id,meta:oe.note||oe.script_name||"\u4F7F\u7528\u7CFB\u7EDF\u6A21\u677F\u6267\u884C\u521D\u59CB\u5316\u94FE\u8DEF\u3002"})),{value:"alpine-base",label:"\u5185\u7F6E Alpine \u521D\u59CB\u5316",meta:"\u63A7\u5236\u9762\u7684\u515C\u5E95\u57FA\u7EBF\u6A21\u677F\uFF0C\u6A21\u677F\u4E2D\u5FC3\u5F02\u5E38\u65F6\u4ECD\u53EF\u76F4\u63A5\u6267\u884C\u3002"}],$a=Ut.some(oe=>oe.value===T?.initTemplateValue)?T.initTemplateValue:Ut[0]?.value||"alpine-base",Wi=Ut.find(oe=>oe.value===$a)||Ut[0]||null,Ji=mt.find(oe=>String(oe?.category||"").toLowerCase()!=="baseline")||mt[0]||null,ps=mt.some(oe=>oe.id===T?.applyTemplateId)?T.applyTemplateId:Ji?.id||"",Yi=mt.find(oe=>oe.id===ps)||null,ms=(Array.isArray(M?.())?M():[]).filter(oe=>Array.isArray(oe?.node_ids)&&oe.node_ids.includes(g.id))[0]||null,Qi=ms?mt.find(oe=>oe.id===ms.template_id)?.name||ms.template_id||"\u672A\u77E5\u6A21\u677F":null,Ye=typeof Z=="function"?Z(g.id):null,wt=Number(g?.facts?.memory_mb??0),Js=Number(g?.facts?.disk_gb??0),Xi=Number.isFinite(wt)&&wt>0&&wt<256,Ys=Number.isFinite(wt)&&wt>0&&wt<1024||Number.isFinite(Js)&&Js>0&&Js<5,Sa=ae?.summary||te?.summary||V?.summary||"\u8F7B\u91CF\u8BCA\u65AD\u9ED8\u8BA4\u4EE5\u5FEB\u901F\u6A21\u5F0F\u751F\u6210\u786C\u4EF6 / IP \u62A5\u544A\uFF0C\u6DF1\u5EA6\u8BCA\u65AD\u53EA\u5728\u624B\u52A8\u89E6\u53D1\u65F6\u8FD0\u884C\u3002",xa=aa(ae)||aa(te)||aa(V)||null,Zi={lightDisabled:!!ae||Xi,deepDisabled:!!ae||Ys,lightLabel:ae?.profile==="light"?"\u8F7B\u91CF\u8BCA\u65AD\u4E2D...":"\u8FD0\u884C\u8F7B\u91CF\u8BCA\u65AD",deepLabel:ae?.profile==="deep"?"\u6DF1\u5EA6\u8BCA\u65AD\u4E2D...":"\u8FD0\u884C\u6DF1\u5EA6\u8BCA\u65AD",foot:ae?`\u5F53\u524D\u6B63\u5728\u6267\u884C${ae.profile==="deep"?"\u6DF1\u5EA6":"\u8F7B\u91CF"}\u8BCA\u65AD`:Ys?"\u6DF1\u5EA6\u8BCA\u65AD\u9700\u8981\u81F3\u5C11 1GB \u5185\u5B58\u548C 5GB \u78C1\u76D8":"\u6DF1\u5EA6\u8BCA\u65AD\u4F1A\u5148\u505A\u8D44\u6E90\u4FDD\u62A4\u9884\u68C0\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u6267\u884C"},el=[["\u6700\u8FD1\u8F7B\u91CF",V?I(V.started_at||V.created_at):"\u5C1A\u672A\u6267\u884C"],["\u6700\u8FD1\u6DF1\u5EA6",te?I(te.started_at||te.created_at):"\u5C1A\u672A\u6267\u884C"],["\u5F53\u524D\u72B6\u6001",ae?"\u6267\u884C\u4E2D":"\u7A7A\u95F2"],["\u8D44\u6E90\u4FDD\u62A4",Ys?"\u6DF1\u5EA6\u8BCA\u65AD\u5DF2\u9884\u9501\u5B9A":"\u8FD0\u884C\u524D\u52A8\u6001\u6821\u9A8C"]],tl=[ra("\u786C\u4EF6\u62A5\u544A",V?.reports?.hardware,V,d,f),ra("IP \u8D28\u91CF",V?.reports?.ip,V,d,f),ra("\u7F51\u7EDC\u8D28\u91CF",te?.reports?.net,te,d,f)],sl=[["\u7BA1\u7406\u63A5\u5165",a(g)],["\u5916\u90E8\u7BA1\u7406\u5165\u53E3",as(g.endpoints?.management?.external_host||g.endpoints?.management?.host||g.management?.ssh_host||ye?.address,g.endpoints?.management?.external_port||g.endpoints?.management?.port||be)],["\u5185\u90E8\u7BA1\u7406\u5165\u53E3",as(g.endpoints?.management?.internal_host||g.facts?.private_ipv4,g.endpoints?.management?.internal_port)],["\u7BA1\u7406\u4E2D\u8F6C",S],["\u7B56\u7565\u914D\u7F6E",$t],["\u751F\u6548\u7B56\u7565",ct],["\u6700\u8FD1\u4E2D\u8F6C\u63A2\u6D4B",St],["\u7BA1\u7406\u5907\u6CE8",g.management?.route_note||"-"]],nl=[["\u4E1A\u52A1\u94FE\u8DEF",me],["\u94FE\u8DEF\u65B9\u5411",id(g.networking?.route_direction)],["\u4E1A\u52A1\u5165\u53E3\u533A\u57DF",g.networking?.entry_region||"\u4E2D\u56FD\u5927\u9646"],["\u516C\u5171\u4E1A\u52A1\u5165\u53E3",as(g.endpoints?.business_ingress?.external_host||g.endpoints?.business_ingress?.host||g.networking?.entry_host||ye?.address,g.endpoints?.business_ingress?.external_port||g.endpoints?.business_ingress?.port||g.networking?.entry_port,"\u8DDF\u968F\u4EE3\u7406\u914D\u7F6E")],["\u5185\u90E8\u4E1A\u52A1\u5165\u53E3",as(g.endpoints?.business_ingress?.internal_host,g.endpoints?.business_ingress?.internal_port)],["\u670D\u52A1\u76D1\u542C",as(g.endpoints?.service_listen?.host,g.endpoints?.service_listen?.port,"\u672A\u663E\u5F0F\u914D\u7F6E")],["\u4E1A\u52A1\u4E2D\u8F6C\u8282\u70B9",ue==="relay"?z:"\u65E0\u9700\u4E2D\u8F6C"],["\u4E1A\u52A1\u4E2D\u8F6C\u533A\u57DF",ue==="relay"&&(g.networking?.relay_region||O?.labels?.region)||"-"],["\u94FE\u8DEF\u6458\u8981",pt],["\u4E1A\u52A1\u5907\u6CE8",g.networking?.route_note||"-"]],al=[["\u5230\u671F\u65F6\u95F4",Je],["\u7EED\u8D39\u65B9\u5F0F",A(g.commercial?.auto_renew)],["\u8BA1\u8D39\u5468\u671F",g.commercial?.billing_cycle||"-"],["\u8D26\u5355\u91D1\u989D",Ye?.billing_amount!=null?`${Ye.billing_amount} ${Ye.billing_currency||""}`.trim():"-"],["\u5E26\u5BBD",g.commercial?.bandwidth_mbps?`${g.commercial.bandwidth_mbps} Mbps`:"-"],["\u6D41\u91CF",R(g.commercial?.traffic_used_gb,g.commercial?.traffic_quota_gb)],["\u603B\u6708\u6210\u672C",Ye?Ie(Ye,Ye.problems?.[0]||"-"):"-"],["\u6210\u672C\u72B6\u6001",es(Ye?.cost_status,"-")],["\u5907\u6CE8",g.commercial?.note||"-"]],rl=K==="relay"?`${S} \xB7 ${ct}`:"\u63A7\u5236\u9762\u5C06\u76F4\u63A5\u63A5\u5165\u5F53\u524D\u8282\u70B9",ol=ue==="relay"?`${pt} \xB7 \u5165\u53E3\u4E0E\u843D\u5730\u5DF2\u62C6\u5206`:`${pt} \xB7 \u5F53\u524D\u76F4\u63A5\u4EE5\u843D\u5730\u8282\u70B9\u4F5C\u4E3A\u5165\u53E3`,il=Ye?`${Ie(Ye,Ye.problems?.[0]||"-")} \xB7 ${re}`:`${es(Ye?.cost_status,"\u5F85\u8865\u6210\u672C\u5B57\u6BB5")} \xB7 ${re}`,ll=[["\u5206\u5C42\u53D6\u8BC1",Ss(g)||"\u6682\u65E0\u5206\u5C42\u8BB0\u5F55"],["\u63A2\u6D4B\u9636\u6BB5",Me],["\u5EF6\u8FDF\u62C6\u5206",Ve||"-"],["\u516C\u7F51\u5165\u53E3",ye?.address||"\u672A\u63A2\u6D4B"],["\u5165\u53E3\u5F52\u5C5E",ye?.location||ye?.owner||"\u5F85\u8BC6\u522B"],["\u6700\u8FD1\u63A2\u6D4B",Ue]];return{activityItems:Fi,costOverview:al,dashboardCards:ji,diagnosticActionMeta:Zi,diagnosticOverviewRows:el,diagnosticReportCards:tl,diagnosticSummaryMeta:xa?`${Sa} \xB7 ${xa}`:Sa,healthOverviewRows:ll,healthSummaryMeta:`${Ue} \xB7 ${Ht}`,healthSummaryText:ze,heroChips:Vi,heroHighlights:Ki,managementOverview:sl,managementSummaryText:rl,networkOverviewRows:zi,node:g,nodeName:qe,nodeStatusClass:d(g.status),nodeStatusText:f(g.status),probeLongSummary:ze,probeSummaryText:dt,recommendationItems:Gi,routeSummaryText:pt,selectedApplyTemplate:Yi,selectedApplyTemplateId:ps,selectedInitTemplate:Wi,selectedInitTemplateValue:$a,sourceText:he,systemOverviewRows:qi,systemTemplateActionHref:`/system-templates.html?node_id=${encodeURIComponent(g.id)}${ps?`&template_id=${encodeURIComponent(ps)}`:""}`,systemTemplateApplyOptions:mt.map(oe=>({id:oe.id,label:oe.name||oe.id,meta:oe.note||oe.script_name||"\u4E0B\u53D1\u540E\u4F1A\u5199\u5165\u7CFB\u7EDF\u6A21\u677F\u53D1\u5E03\u8BB0\u5F55\u3002"})),systemTemplateInitOptions:Ut,systemTemplateLatestReleaseAt:ms?.created_at||null,systemTemplateLatestReleaseName:Qi,systemTemplateMessage:T?.message||null,systemTemplatePendingAction:T?.pendingAction||null,systemText:_e,trafficOverview:nl,trafficSummaryText:ol,costSummaryText:il}}function Go({escapeHtml:t,viewModel:e}){let{heroChips:s,heroHighlights:n,node:a,nodeName:r,nodeStatusClass:l,nodeStatusText:$,sourceText:w,systemText:P}=e;return`
    <section class="node-detail-hero fade-up">
      <div class="node-detail-hero-head">
        <div class="node-detail-hero-copy">
          <div class="node-detail-hero-caption">
            <span>\u8282\u70B9\u63A7\u5236\u53F0</span>
            <span class="provider-pill">${t(a.id)}</span>
            <span>${t(w)}</span>
          </div>
          <div class="node-detail-hero-title-row">
            <h3>${t(r)}</h3>
            <span class="${l}">${$}</span>
          </div>
          <p class="node-detail-hero-subtitle">${t(`${a.labels?.provider||"\u672A\u6807\u8BB0"} / ${a.labels?.region||"-"} \xB7 ${P}`)}</p>
        </div>
        <div class="topbar-actions node-detail-hero-actions">
          <button class="button primary" type="button" id="open-node-shell-shortcut">\u8FDB\u5165\u7EC8\u7AEF</button>
          <button class="button" type="button" id="probe-node">\u7ACB\u5373\u590D\u63A2</button>
          <button class="button ghost" type="button" data-open-asset-modal="${t(a.id)}">\u7F16\u8F91\u8D44\u4EA7</button>
          <button class="button ghost node-detail-danger-button" type="button" id="delete-node">\u5220\u9664\u8282\u70B9</button>
        </div>
      </div>
      <div class="node-detail-hero-status-list">
        ${n.map(C=>`
              <div class="node-detail-hero-status-item">
                <span>${t(C.label)}</span>
                <strong>${t(C.value)}</strong>
              </div>
            `).join("")}
      </div>
      <div class="node-detail-chip-row">
        ${s.map(C=>`
              <div class="node-detail-chip">
                <span>${t(C.label)}</span>
                <strong>${t(C.value)}</strong>
              </div>
            `).join("")}
      </div>
    </section>
  `}function gd({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{selectedApplyTemplate:n,selectedApplyTemplateId:a,selectedInitTemplate:r,selectedInitTemplateValue:l,systemTemplateActionHref:$,systemTemplateApplyOptions:w,systemTemplateInitOptions:P,systemTemplateLatestReleaseAt:C,systemTemplateLatestReleaseName:N,systemTemplateMessage:y,systemTemplatePendingAction:k}=s,I=!l||k==="init",A=!a||k==="apply",m=C?`\u6700\u8FD1\u4E00\u6B21\u6A21\u677F\u4E0B\u53D1\uFF1A${N||"\u672A\u77E5\u6A21\u677F"} \xB7 ${e(C)}`:"\u4E0B\u53D1\u8BB0\u5F55\u4F1A\u540C\u6B65\u6C89\u6DC0\u5230\u7CFB\u7EDF\u6A21\u677F\u53D1\u5E03\u5386\u53F2\u4E0E\u7EC8\u7AEF\u56DE\u663E\u3002";return`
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
              ${Fo(t,P,l)}
            </select>
            <button class="button" type="button" id="run-node-init-template"${I?' disabled aria-busy="true"':""}>${k==="init"?"\u521D\u59CB\u5316\u4E2D...":"\u6267\u884C\u521D\u59CB\u5316"}</button>
          </div>
        </article>
        <article class="node-detail-template-card">
          <div class="node-detail-template-card-head">
            <div>
              <span class="node-detail-template-kicker">\u8FD0\u7EF4\u6A21\u677F</span>
              <strong>${t(n?.name||n?.label||"\u9009\u62E9\u4E0B\u53D1\u6A21\u677F")}</strong>
            </div>
            <span class="provider-pill">Ops</span>
          </div>
          <p>${t(n?.note||n?.script_name||"\u76F4\u63A5\u5BF9\u5F53\u524D\u8282\u70B9\u6267\u884C\u4E00\u6B21\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u3002")}</p>
          <div class="node-detail-template-action-row">
            <select id="node-apply-template-select"${w.length>0?"":" disabled"}>
              ${w.length>0?Fo(t,w,a,"id"):'<option value="">\u6682\u65E0\u53EF\u4E0B\u53D1\u6A21\u677F</option>'}
            </select>
            <button class="button ghost" type="button" id="run-node-apply-template"${A?' disabled aria-busy="true"':""}>${k==="apply"?"\u4E0B\u53D1\u4E2D...":"\u7ACB\u5373\u4E0B\u53D1"}</button>
          </div>
          <div class="node-detail-template-foot">
            <span>${t(m)}</span>
            <a class="button ghost" href="${t($)}">\u8FDB\u5165\u6A21\u677F\u4E2D\u5FC3</a>
          </div>
        </article>
      </div>
    </section>
  `}function Vo({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{activityItems:n,costOverview:a,costSummaryText:r,dashboardCards:l,managementOverview:$,managementSummaryText:w,networkOverviewRows:P,probeLongSummary:C,probeSummaryText:N,systemOverviewRows:y,trafficOverview:k,trafficSummaryText:I}=s;return`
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
                ${Uo(t,y)}
              </div>
            </article>
            <article class="node-detail-meta-group">
              <div class="node-detail-meta-group-label">\u7F51\u7EDC\u5165\u53E3</div>
              <div class="node-detail-meta-list">
                ${Uo(t,P)}
              </div>
            </article>
          </div>
        </div>
        <div class="node-detail-overview-brief">
          <span>\u6700\u65B0\u63A2\u6D4B</span>
          <strong>${t(N)}</strong>
          <p>${t(C)}</p>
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
              <strong>${t(w)}</strong>
              <p>\u8FD9\u91CC\u5355\u72EC\u63CF\u8FF0\u7EB3\u7BA1 SSH\uFF0C\u4E0D\u548C\u4E1A\u52A1\u8F6C\u53D1\u8BED\u4E49\u6DF7\u7528\u3002</p>
            </div>
            <div class="detail-kv node-detail-compact-kv">
              ${na(t,$)}
            </div>
          </article>
          <article class="node-detail-subsection">
            <div class="node-detail-subsection-label">\u4E1A\u52A1\u94FE\u8DEF</div>
            <div class="node-detail-subsection-copy">
              <span>\u5165\u53E3\u5230\u843D\u5730</span>
              <strong>${t(I)}</strong>
              <p>\u7528\u6237\u8BA2\u9605\u3001\u5165\u53E3\u8F6C\u53D1\u548C\u843D\u5730\u94FE\u8DEF\u7EDF\u4E00\u5728\u8FD9\u91CC\u67E5\u770B\u3002</p>
            </div>
            <div class="detail-kv node-detail-compact-kv">
              ${na(t,k)}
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
              ${na(t,a)}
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
          ${n.length>0?n.map(A=>`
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
  `}function Ko({escapeHtml:t,formatRelativeTime:e,viewModel:s}){let{diagnosticActionMeta:n,diagnosticOverviewRows:a,diagnosticReportCards:r,diagnosticSummaryMeta:l,healthOverviewRows:$,healthSummaryMeta:w,healthSummaryText:P,recommendationItems:C}=s;return`
    <aside class="aside-stack node-detail-side">
      <section class="node-detail-section" id="node-detail-health">
        <div class="node-detail-section-head">
          <div>
            <h4>\u7BA1\u7406\u63A5\u5165\u8BCA\u65AD</h4>
            <p>\u53EA\u770B\u63A7\u5236\u9762\u7EB3\u7BA1\u94FE\u8DEF\uFF0C\u4F18\u5148\u5B9A\u4F4D SSH \u5165\u53E3\u3001\u8BA4\u8BC1\u548C\u4E2D\u8F6C\u963B\u585E\u70B9\u3002</p>
          </div>
        </div>
        <div class="node-detail-diagnostic-grid">
          ${jo(t,$)}
        </div>
        <div class="event">
          <strong>\u5F53\u524D\u5224\u65AD</strong>
          <p>${t(P)}</p>
          <p class="tiny">${t(w)}</p>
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
          ${jo(t,a)}
        </div>
        <div class="node-detail-template-action-row">
          <button class="button" type="button" id="run-light-diagnostic"${n.lightDisabled?' disabled aria-busy="true"':""}>${t(n.lightLabel)}</button>
          <button class="button ghost" type="button" id="run-deep-diagnostic"${n.deepDisabled?' disabled aria-busy="true"':""}>${t(n.deepLabel)}</button>
        </div>
        <div class="event">
          <strong>\u8BCA\u65AD\u8BF4\u660E</strong>
          <p>${t(l)}</p>
          <p class="tiny">${t(n.foot)}</p>
        </div>
        <div class="node-detail-template-stack">
          ${r.map(N=>`
                <article class="node-detail-template-card">
                  <div class="node-detail-template-card-head">
                    <div>
                      <span class="node-detail-template-kicker">\u8BCA\u65AD\u62A5\u544A</span>
                      <strong>${t(N.title)}</strong>
                    </div>
                    <span class="${N.statusClass}">${t(N.statusText)}</span>
                  </div>
                  <p>${t(N.summary)}</p>
                  <div class="node-detail-template-foot">
                    <span>${t(N.happenedAt?e(N.happenedAt):"\u6682\u65E0\u8BB0\u5F55")}</span>
                    ${N.reportUrl?`<a class="button ghost" href="${t(N.reportUrl)}" target="_blank" rel="noreferrer">\u6253\u5F00\u62A5\u544A</a>`:'<span class="button ghost" aria-disabled="true">\u6682\u65E0\u62A5\u544A</span>'}
                  </div>
                </article>
              `).join("")}
        </div>
      </section>
      ${gd({escapeHtml:t,formatRelativeTime:e,viewModel:s})}
      <section class="node-detail-section">
        <div class="node-detail-section-head">
          <div>
            <h4>\u5F85\u5904\u7406\u52A8\u4F5C</h4>
            <p>\u53EA\u4FDD\u7559\u5F53\u524D\u6700\u503C\u5F97\u505A\u7684\u4E0B\u4E00\u6B65\uFF0C\u8BA9\u8BE6\u60C5\u9875\u66F4\u50CF\u64CD\u4F5C\u53F0\u3002</p>
          </div>
        </div>
        <div class="node-detail-recommendations">
          ${pd(t,C)}
        </div>
      </section>
    </aside>
  `}function Wo({appState:t,buildNodeRecommendations:e,daysUntil:s,escapeHtml:n,formatAccessMode:a,formatDate:r,formatManagementAccessMode:l,formatNodeConfiguration:$,formatNodeIpOwnershipSummary:w,formatNodeSshPort:P,formatProbeCapability:C,formatProbeLongSummary:N,formatProbeStageCompact:y,formatProbeSummary:k,formatProbeType:I,formatRelativeTime:A,formatRenewal:m,formatRouteSummary:h,formatTaskRound:R,formatTraffic:G,getAccessMode:W,getCurrentNode:J,getNodeCostSnapshot:Y,getDiagnostics:Z,getDiagnosticsForNode:X,getNodeDisplayName:Q,getPrimaryPublicIpRecord:se,getProbes:F,getProbesForNode:x,getPublicIpRecords:M,getRelayDisplayName:u,getSystemTemplateReleases:o,getTaskDisplayTitle:c,getTasks:v,getTaskSummary:g,getTasksForNode:T,resolveRelayNode:_,sortDiagnostics:H,sortProbes:L,sortTasks:D,statusClassName:i,statusText:d}){function f(p){let O=J(p);if(!O)return`<div class="empty">${p.length>0?"\u6CA1\u6709\u627E\u5230\u8BE5\u8282\u70B9\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u6216\u94FE\u63A5\u6709\u8BEF\u3002\u8FD4\u56DE\u8282\u70B9\u6E05\u5355\u91CD\u65B0\u9009\u62E9\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u53EF\u67E5\u770B\u8BE6\u60C5\u3002\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002"}</div>`;let z=zo({buildNodeRecommendations:e,daysUntil:s,formatAccessMode:a,formatDate:r,formatManagementAccessMode:l,formatNodeConfiguration:$,formatNodeIpOwnershipSummary:w,formatNodeSshPort:P,formatProbeCapability:C,formatProbeLongSummary:N,formatProbeStageCompact:y,formatProbeSummary:k,formatProbeType:I,formatRelativeTime:A,formatRenewal:m,formatRouteSummary:h,formatTaskRound:R,formatTraffic:G,getAccessMode:W,getNodeDisplayName:Q,getNodeCostSnapshot:Y,getDiagnostics:Z,getDiagnosticsForNode:X,getPrimaryPublicIpRecord:se,getProbes:F,getProbesForNode:x,getPublicIpRecords:M,getRelayDisplayName:u,getSystemTemplateReleases:o,getTaskDisplayTitle:c,getTasks:v,getTaskSummary:g,getTasksForNode:T,node:O,nodeDetailState:t.nodeDetail,nodes:p,resolveRelayNode:_,sortDiagnostics:H,sortProbes:L,sortTasks:D,statusClassName:i,statusText:d,systemTemplates:t.systemTemplates});return`
      ${Go({escapeHtml:n,viewModel:z})}
      <section class="workspace fade-up">
        ${Vo({escapeHtml:n,formatRelativeTime:A,viewModel:z})}
        ${Ko({escapeHtml:n,formatRelativeTime:A,viewModel:z})}
      </section>
    `}return{renderNodeDetail:f}}function Jo(t={}){let{appState:e,escapeHtml:s,formatNodeSshPort:n,formatRelativeTime:a,getCurrentNode:r,getNodeDisplayName:l,getNodeOperations:$,nodeDetailHref:w,nodeShellHref:P,renderNodeTerminalSection:C,shellStatusClassName:N,shellStatusText:y}=t;function k(A,m){let h=$(A,m),R=h[0]||null,G=n(A),W=e.nodeTerminal.sessionStatus;return`
      <section class="node-detail-shell-cta fade-up">
        <div class="node-detail-shell-cta-head">
          <div>
            <h4>\u5B9E\u65F6\u7EC8\u7AEF</h4>
            <p>\u9700\u8981\u4EA4\u4E92\u6392\u969C\u65F6\uFF0C\u76F4\u63A5\u8FDB\u5165\u72EC\u7ACB Web Shell\uFF0C\u4E0D\u628A\u7EC8\u7AEF\u8F93\u51FA\u585E\u8FDB\u8BE6\u60C5\u9875\u6B63\u6587\u3002</p>
          </div>
          <div class="topbar-actions node-detail-shell-cta-actions">
            <span class="${N(W)}">${s(y(W))}</span>
            <a class="button primary" href="${P(A.id)}">\u6253\u5F00\u7EC8\u7AEF\u9875</a>
          </div>
        </div>
        <div class="node-detail-shell-meta">
          <div class="pill"><span>\u8282\u70B9</span><strong>${s(l(A))}</strong></div>
          <div class="pill"><span>SSH</span><strong>${s(G)}</strong></div>
          <div class="pill"><span>\u6700\u8FD1\u4EFB\u52A1</span><strong>${h.length} \u6761</strong></div>
          <div class="pill"><span>\u6700\u540E\u6267\u884C</span><strong>${R?a(R.created_at):"-"}</strong></div>
        </div>
      </section>
    `}function I(A,m){let h=r(A);return h?`
      <section class="shell-page-head fade-up">
        <div class="tiny shell-page-breadcrumb">
          <a href="/nodes.html">\u8282\u70B9\u6E05\u5355</a>
          <span>/</span>
          <a href="${w(h.id)}">${s(l(h))}</a>
          <span>/</span>
          <strong>Web Shell</strong>
        </div>
        <div class="shell-page-head-main">
          <div>
            <h3>${s(l(h))}</h3>
            <p>\u5355\u8282\u70B9\u72EC\u7ACB\u7EC8\u7AEF\u9875\u53EA\u4FDD\u7559\u4F1A\u8BDD\u5165\u53E3\u548C\u94FE\u8DEF\u4E0A\u4E0B\u6587\uFF0C\u8BA9\u7EC8\u7AEF\u672C\u8EAB\u6210\u4E3A\u684C\u9762\u9996\u5C4F\u7684\u4E3B\u8981\u5DE5\u4F5C\u533A\u3002</p>
          </div>
          <div class="shell-page-head-actions">
            <a class="button ghost" href="${w(h.id)}">\u8FD4\u56DE\u8282\u70B9\u8BE6\u60C5</a>
            <a class="button ghost" href="/terminal.html">\u6279\u91CF\u7EC8\u7AEF</a>
          </div>
        </div>
      </section>
      ${C(h,A,m)}
    `:`<div class="empty">${A.length>0?"\u6CA1\u6709\u627E\u5230\u8BE5\u8282\u70B9\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u6216\u94FE\u63A5\u6709\u8BEF\u3002\u8FD4\u56DE\u8282\u70B9\u6E05\u5355\u91CD\u65B0\u9009\u62E9\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u53EF\u6253\u5F00\u7EC8\u7AEF\u7684\u8282\u70B9\u3002\u5148\u5B8C\u6210\u8282\u70B9\u7EB3\u7BA1\uFF0C\u518D\u8FDB\u5165\u72EC\u7ACB\u7EC8\u7AEF\u9875\u3002"}</div>`}return{renderNodeShellEntry:k,renderNodeShellPage:I}}function os(t){if(!Number.isFinite(t))return"\u2014";let e=["B","KB","MB","GB","TB"],s=Math.max(0,t),n=0;for(;s>=1024&&n<e.length-1;)s/=1024,n+=1;return`${n===0||s>=10?String(Math.round(s)):s.toFixed(1)} ${e[n]}`}function Yo(t){return Number.isFinite(t)?os(t*1024*1024):"\u2014"}function Bt(t,e=1){return Number.isFinite(t)?t.toFixed(e):"\u2014"}function it(t,e){return!Number.isFinite(t)||!Number.isFinite(e)||e<=0?null:Math.max(0,Math.min(100,t/e*100))}function Qo(t){return t===null?"":t>=90?"tone-danger":t>=75?"tone-warn":""}function rs(t){let e=String(t||"");return e.length>=13?`${e.slice(11,13)} \u65F6`:e}function Xo(t){let{appState:e,collectNodeMetrics:s,documentRef:n,escapeHtml:a,formatRelativeTime:r,getCollectionHealth:l=()=>null,getNodeDisplayName:$=u=>u?.id||"",nodeDetailHref:w=u=>`/node.html?id=${encodeURIComponent(u)}`,page:P,refreshMetrics:C,renderCurrentContent:N,statusClassName:y,statusText:k,windowRef:I}=t;function A(u){return e.metrics.samples.find(o=>o.node_id===u)||null}function m(u){return e.metrics.failures.find(o=>o.node_id===u)||null}function h(u){return e.metrics.buckets.filter(o=>o.node_id===u)}function R(u,o,c,v){let g=o===null;return`
      <div class="metric-meter${g?" meter-unknown":""}">
        <div class="metric-meter-head">
          <span class="stat-label">${a(u)}</span>
          <strong>${a(c)}</strong>
        </div>
        <div class="bar" role="img" aria-label="${a(`${u} ${c}`)}">
          <span class="${Qo(o)}" style="width:${g?0:Math.round(o)}%"></span>
        </div>
        <div class="metric-meter-foot">${a(v)}</div>
      </div>
    `}function G(u){if(u.length===0)return"";let o=H=>Number.isFinite(H.cpu_used_pct_max)?H.cpu_used_pct_max:H.cpu_used_pct_avg,c=u.map(o).filter(H=>Number.isFinite(H)),v=c.length?Math.max(...c):0,g=u.map(H=>{let L=o(H),D=it(L,Number.isFinite(H.cpu_quota_pct)?H.cpu_quota_pct:100),i=!Number.isFinite(L)||L<=0?0:Math.max(12,Math.min(100,L/v*100));return`<i class="${Qo(D)}" style="height:${Math.round(i)}%" title="${a(`${rs(H.hour)} CPU ${Bt(L)}% / \u5185\u5B58 ${Bt(it(H.mem_used_max_bytes,H.mem_limit_bytes))}%`)}"></i>`}).join(""),T=rs(u[0].hour),_=rs(u[u.length-1].hour);return`
      <div class="metric-spark">
        <div class="metric-spark-head">
          <span class="tiny muted">CPU \u8D8B\u52BF\uFF08\u6309\u7A97\u53E3\u5CF0\u503C\u5F52\u4E00\uFF09</span>
          <span class="tiny mono">\u5CF0\u503C ${a(Bt(v))}%</span>
        </div>
        <div class="metric-spark-bars" aria-hidden="true">${g}</div>
        <div class="metric-spark-axis"><span>${a(T)}</span><span>${a(_)}</span></div>
      </div>
    `}function W(u){let o=Array.isArray(u?.listeners)?u.listeners:[];if(o.length===0)return"";let c=D=>/sing-box|sshd|systemd\b.*ssh/.test(`${D?.address||""} ${D?.process||""}`.toLowerCase()),v=D=>String(D.address||"").match(/:(\d+)$/)?.[1]||D.address,g=D=>String(D.process||"").replace(/^\d+\//,"").split(/\s/)[0].split("/").pop().replace(/-+$/,"")||"?",T=[...new Set(o.map(v))],_=o.filter(D=>!c(D)),H=[...new Set(_.map(v))];if(H.length===0)return`
        <div class="metric-listeners ok">\u76D1\u542C ${T.length} \u4E2A\u7AEF\u53E3\uFF08${a(T.join("\u3001"))}\uFF09\uFF0C\u5168\u90E8\u7531\u5E73\u53F0\u670D\u52A1\u6301\u6709\u3002</div>
      `;let L=[...new Map(_.map(D=>[v(D),g(D)])).entries()].map(([D,i])=>`<span class="metric-port mono">${a(`${D} \xB7 ${i}`)}</span>`).join("");return`
      <div class="metric-listeners warn">
        <span>\u5916\u6765\u76D1\u542C ${H.length}/${T.length} \u4E2A\u7AEF\u53E3\uFF1A${H.length} \u4E2A\u4E0D\u662F\u5E73\u53F0\u8D77\u7684\u8FDB\u7A0B</span>
        <div class="metric-listener-pills">${L}</div>
      </div>
    `}function J(u){let o=g=>Date.parse(`${String(g).slice(0,13)}:00:00Z`),c=o(u[u.length-1]?.hour),v=o(u[0]?.hour);return!Number.isFinite(c)||!Number.isFinite(v)?null:Math.max(1,Math.round((v-c)/36e5)+1)}function Y(u,o){let c=o[0]||null,v=o[o.length-1]||null,g=J(o),T=g===null?"":` \xB7 \u8FD1 ${g} \u5C0F\u65F6`,_=[],H=f=>{let p=Number(c?.[f]),O=Number(v?.[f]);return Number.isFinite(p)&&Number.isFinite(O)?Math.max(0,p-O):0},L=H("cpu_nr_throttled_max");L>0&&_.push(`<span class="metric-chip warn" title="\u7D2F\u8BA1 ${Number(c?.cpu_nr_throttled_max)||0} \u6B21">CPU \u9650\u6D41 +${L} \u6B21${T}</span>`);let D=H("mem_events_max");D>0&&_.push(`<span class="metric-chip warn" title="\u7D2F\u8BA1 ${Number(c?.mem_events_max)||0} \u6B21">\u5185\u5B58\u89E6\u9876 +${D} \u6B21${T}</span>`);let i=o.find(f=>f.oom_kill_seen);i&&_.push(`<span class="metric-chip danger">${a(rs(i.hour))}\u53D1\u751F\u8FC7 OOM Kill</span>`);let d=o.reduce((f,p)=>f+Number(p.failed_count||0),0);return d>0&&_.push(`<span class="metric-chip danger">\u91C7\u96C6\u5931\u8D25 ${d} \u6B21${T}</span>`),_.length?`<div class="metric-alerts">${_.join("")}</div>`:""}function Z(u){let o=A(u.id),c=h(u.id),v=m(u.id),g=o?.metrics||{},T=o?.summary||{},_=$(u),H=o?.hostname||u.id,L=`${u.labels?.provider||"\u672A\u6807\u8BB0"} / ${u.labels?.region||"-"}`,D=Number.isFinite(T.cpu_quota_pct)?T.cpu_quota_pct:null,i=it(T.cpu_used_pct,D??100),d=it(T.mem_current_bytes,T.mem_max_bytes),f=it(T.disk_used_mb,T.disk_total_mb),p=c[0]||null,O=c.find(j=>j.net_rx_bytes!==null||j.net_tx_bytes!==null)||null,z=O?`\u2193 ${os(O.net_rx_bytes)} \xB7 \u2191 ${os(O.net_tx_bytes)}`:"\u2193 \u2014 \xB7 \u2191 \u2014",K=o?`
        <div class="metric-meters">
          ${R("CPU",i,`${Bt(T.cpu_used_pct)}%`,D===null?"\u914D\u989D\u672A\u77E5\uFF0C\u6309 1 \u6838\u6298\u7B97":`\u914D\u989D ${Bt(D/100,2)} \u6838`)}
          ${R("\u5185\u5B58",d,d===null?"\u2014":`${Math.round(d)}%`,`${os(T.mem_current_bytes)} / ${os(T.mem_max_bytes)}`)}
          ${R("\u78C1\u76D8 /",f,f===null?"\u2014":`${Math.round(f)}%`,`${Yo(T.disk_used_mb)} / ${Yo(T.disk_total_mb)}`)}
        </div>
        <div class="metric-facts">
          <div class="metric-fact"><span>\u8D1F\u8F7D 1m</span><strong>${Bt(T.loadavg_1m,2)}</strong></div>
          <div class="metric-fact"><span>\u8FDB\u7A0B</span><strong>${Number.isFinite(T.proc_total)?T.proc_total:"\u2014"}</strong></div>
          <div class="metric-fact"><span>${O&&O.hour!==p?.hour?`${rs(O.hour)}\u6D41\u91CF`:"\u672C\u5C0F\u65F6\u6D41\u91CF"}</span><strong>${a(z)}</strong></div>
          <div class="metric-fact"><span>\u672C\u5C0F\u65F6\u91C7\u6837</span><strong>${p?.sample_count??0} \u6B21</strong></div>
        </div>
        ${Y(o,c)}
        ${G([...c].slice(0,12).reverse())}
        ${W(o)}
        <div class="metric-card-foot">
          <span class="tiny muted">\u91C7\u96C6\u4E8E ${a(r(o.collected_at))} \xB7 ${a(o.transport_label||o.transport_kind||"-")}${Number.isFinite(o.duration_ms)?` \xB7 ${Math.round(o.duration_ms/100)/10}s`:""}</span>
          <button class="button quiet" type="button" data-metric-collect="${a(u.id)}"${e.metrics.isCollecting?" disabled":""}>\u91C7\u96C6\u8FD9\u53F0</button>
        </div>
        ${v?`<div class="metric-card-failure tiny">\u6700\u8FD1\u4E00\u6B21\u91C7\u96C6\u5931\u8D25\uFF1A${a(v.error||"\u672A\u77E5\u539F\u56E0")}</div>`:""}
      `:`
        <div class="metric-card-empty">
          <div class="empty">${v?`\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u53EF\u7528\u6570\u636E\uFF1A${a(v.error||"\u91C7\u96C6\u5931\u8D25")}\u3002`:"\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u91C7\u96C6\u8BB0\u5F55\u3002\u8C03\u5EA6\u5668\u6BCF\u8F6E\u4F1A\u81EA\u52A8\u91C7\u4E00\u6B21\uFF0C\u4E5F\u53EF\u4EE5\u624B\u52A8\u89E6\u53D1\u3002"}</div>
          <button class="button ghost" type="button" data-metric-collect="${a(u.id)}">\u7ACB\u5373\u91C7\u96C6</button>
        </div>
      `;return`
      <article class="panel metric-card">
        <div class="panel-body">
          <div class="metric-card-head">
            <div class="node-meta">
              <a class="node-name" href="${a(w(u.id))}" title="${a(H)}">${a(_)}</a>
              <span class="node-id" title="${a(L)}">${a(L)}</span>
            </div>
            <span class="${y(u.status)}">${a(k(u.status))}</span>
          </div>
          ${K}
        </div>
      </article>
    `}function X(){let u=e.metrics.scheduler,o=l("metrics");if(!u)return`
        <div class="kv-row"><span>\u8C03\u5EA6\u72B6\u6001</span><strong>${o?.status==="error"?"\u8BFB\u53D6\u5931\u8D25":"\u672A\u77E5"}</strong></div>
        ${o?.status==="error"?`<div class="tiny muted">\u76D1\u63A7\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${a(o.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684\u7A7A\u767D\u4E0D\u4EE3\u8868\u8282\u70B9\u6CA1\u6709\u8DD1\u3002</div>`:""}
      `;let c=u.last_run_summary||null,v=c?c.skipped_reason==="no_nodes"?"\u53F0\u8D26\u4E3A\u7A7A\uFF0C\u672C\u8F6E\u8DF3\u8FC7":`\u6210\u529F ${c.success} / \u5931\u8D25 ${c.failed} / \u5171 ${c.total}`:"\u8FD8\u6CA1\u6709\u8DD1\u8FC7";return`
      <div class="detail-kv">
        <div class="kv-row"><span>\u81EA\u52A8\u91C7\u96C6</span><strong>${u.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}</strong></div>
        <div class="kv-row"><span>\u5468\u671F</span><strong>${Math.round((u.interval_ms||0)/6e4)} \u5206\u949F</strong></div>
        <div class="kv-row"><span>\u4E0B\u4E00\u8F6E</span><strong>${a(u.next_run_at?r(u.next_run_at):"\u2014")}</strong></div>
        <div class="kv-row"><span>\u4E0A\u4E00\u8F6E</span><strong>${a(u.last_run_at?r(u.last_run_at):"\u2014")}</strong></div>
        <div class="kv-row"><span>\u4E0A\u4E00\u8F6E\u7ED3\u679C</span><strong>${a(v)}</strong></div>
        ${u.last_error?`<div class="kv-row"><span>\u8C03\u5EA6\u9519\u8BEF</span><strong>${a(u.last_error)}</strong></div>`:""}
      </div>
    `}function Q(){let u=e.metrics.failures;return u.length===0?'<div class="empty">\u6700\u8FD1\u6CA1\u6709\u91C7\u96C6\u5931\u8D25\u3002</div>':`<div class="event-list">${u.map(c=>{let v=e.nodes.find(g=>g.id===c.node_id);return`
          <div class="event">
            <strong>${a(v?$(v):c.node_id)}</strong>
            <p>${a(c.error||"\u672A\u77E5\u539F\u56E0")}</p>
            <p class="tiny muted">${a(r(c.collected_at))} \xB7 ${a(c.status||"-")}${Number.isFinite(c.duration_ms)?` \xB7 ${Math.round(c.duration_ms/100)/10}s`:""}</p>
            ${c.raw_excerpt?`<pre class="metric-raw">${a(c.raw_excerpt)}</pre>`:""}
          </div>
        `}).join("")}</div>`}function se(){let u=e.nodes,o=e.metrics,c=l("metrics"),v=new Set(o.samples.map(L=>L.node_id)),g=new Set(o.failures.map(L=>L.node_id)),T=L=>{let D=A(L.id)?.summary;if(!D)return!1;let i=it(D.mem_current_bytes,D.mem_max_bytes),d=it(D.disk_used_mb,D.disk_total_mb),f=it(D.cpu_used_pct,D.cpu_quota_pct??100);return[i,d,f].some(p=>p!==null&&p>=90)},_=u.filter(L=>g.has(L.id)||T(L)||v.has(L.id)&&(A(L.id)?.summary?.foreign_listener_count??0)>0).length,H=u.length?u.map(L=>Z(L)).join(""):`
        <div class="empty">${c?.status==="error"?`\u76D1\u63A7\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${a(c.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684\u7A7A\u4E0D\u4EE3\u8868\u8282\u70B9\u5DF2\u505C\u3002`:"\u53F0\u8D26\u91CC\u8FD8\u6CA1\u6709\u8282\u70B9\u3002\u5148\u628A\u673A\u5668\u7EB3\u7BA1\u4E0A\u6765\uFF0C\u76D1\u63A7\u4F1A\u81EA\u52A8\u5F00\u59CB\u91C7\u6837\u3002"}</div>
      `;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6709\u91C7\u6837\u8282\u70B9</div><div class="stat-value">${u.filter(L=>v.has(L.id)).length} / ${u.length}</div><div class="stat-foot">\u5DF2\u62FF\u5230\u81F3\u5C11\u4E00\u6B21\u6210\u529F\u91C7\u6837\u7684\u8282\u70B9\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5C0F\u65F6\u6876</div><div class="stat-value">${o.buckets.length}</div><div class="stat-foot">\u6309\u8282\u70B9\u3001\u6309\u5C0F\u65F6\u805A\u5408\uFF0C\u4FDD\u7559 30 \u5929\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u91C7\u96C6\u5931\u8D25</div><div class="stat-value">${o.failures.length}</div><div class="stat-foot">\u5931\u8D25\u4F1A\u7559\u75D5\uFF0C\u907F\u514D"\u6CA1\u6570\u636E"\u548C"\u8282\u70B9\u79BB\u7EBF"\u6DF7\u6210\u4E00\u56DE\u4E8B\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9700\u5173\u6CE8</div><div class="stat-value">${_}</div><div class="stat-foot">\u914D\u989D\u7528\u5230 90% \u4EE5\u4E0A\u3001\u6709\u5931\u8D25\u8BB0\u5F55\uFF0C\u6216\u7AEF\u53E3\u88AB\u975E\u5E73\u53F0\u8FDB\u7A0B\u76D1\u542C\u3002</div></div></article>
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
            ${o.lastCollectMessage?`<div class="metric-collect-note">${a(o.lastCollectMessage)}</div>`:""}
            <div class="metric-card-grid">${H}</div>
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
              ${Q()}
            </div>
          </article>
        </aside>
      </section>
    `}async function F(u,o){if(!e.metrics.isCollecting){e.metrics.isCollecting=!0,e.metrics.lastCollectMessage=u.length?`\u6B63\u5728\u91C7\u96C6 ${u.length} \u53F0\u8282\u70B9\u2026`:"\u6B63\u5728\u91C7\u96C6\u5168\u90E8\u8282\u70B9\u2026",o&&(o.disabled=!0),N();try{let c=await s(u);e.metrics.lastCollectMessage=`\u91C7\u96C6\u5B8C\u6210\uFF1A\u6210\u529F ${c.success} / \u5931\u8D25 ${c.failed}\u3002`,e.metrics.lastCollectedAt=c.collected_at||new Date().toISOString()}catch(c){e.metrics.lastCollectMessage=`\u91C7\u96C6\u5931\u8D25\uFF1A${c instanceof Error?c.message:"\u672A\u77E5\u539F\u56E0"}`}finally{e.metrics.isCollecting=!1,o&&(o.disabled=!1)}await C(),N()}}function x(){P==="metrics"&&(n.getElementById("metrics-collect-all")?.addEventListener("click",u=>{F([],u.currentTarget)}),n.getElementById("metrics-reload")?.addEventListener("click",async u=>{let o=u.currentTarget;o.disabled=!0,await C(),o.disabled=!1,N()}),n.querySelectorAll("[data-metric-collect]").forEach(u=>{u.addEventListener("click",o=>{F([o.currentTarget.dataset.metricCollect],o.currentTarget)})}),n.getElementById("metrics-auto-refresh")?.addEventListener("change",u=>{e.metrics.autoRefresh=!!u.currentTarget.checked,M()}),M())}function M(){let u=!!e.metrics.autoRefresh;u&&!e.metrics._refreshTimer?e.metrics._refreshTimer=I.setInterval(()=>{!e.metrics.isCollecting&&!e.metrics.isRefreshing&&C().then(()=>{N()})},6e4):!u&&e.metrics._refreshTimer&&(I.clearInterval(e.metrics._refreshTimer),e.metrics._refreshTimer=null)}return{renderMetricsPage:se,setupMetricsPage:x}}function Zo(t){let{appState:e,daysUntil:s,documentRef:n,getAccessMode:a,nodeTable:r,page:l,pageMeta:$,renderCurrentContent:w}=t;function P(k){let I=k.reduce((R,G)=>{R.total+=1;let W=String(G.status||"new").toLowerCase();return W==="active"&&(R.active+=1),W==="new"&&(R.new+=1),(W==="degraded"||W==="failed")&&(R.risk+=1),R},{total:0,active:0,new:0,risk:0}),A=k.filter(R=>{let G=s(R.commercial?.expires_at);return G!=null&&G>=0&&G<=7}).length,m=$.nodes,h=[{label:"\u8282\u70B9\u603B\u6570",value:I.total,note:"\u5168\u90E8\u8282\u70B9"},{label:"\u53EF\u7528\u8282\u70B9",value:I.active,note:"\u72B6\u6001\u53EF\u7528"},{label:"\u5F85\u5904\u7406",value:I.new+I.risk,note:"\u521D\u59CB\u5316\u6216\u5F02\u5E38"},{label:"\u5373\u5C06\u5230\u671F",value:A,note:"7 \u5929\u5185"}];return`
      <section class="panel nodes-overview-head fade-up">
        <div class="panel-body">
          <div class="nodes-overview-header">
            <div class="nodes-overview-main">
              <span class="eyebrow">\u8282\u70B9\u5DE5\u4F5C\u53F0</span>
              <h2>${m.title}</h2>
              <p>\u628A\u72B6\u6001\u3001\u89C4\u683C\u3001\u8D44\u4EA7\u548C\u63A5\u5165\u94FE\u8DEF\u96C6\u4E2D\u5728\u4E00\u5F20\u53F0\u8D26\u91CC\uFF0C\u9996\u5C4F\u76F4\u63A5\u8FDB\u5165\u7B5B\u9009\u548C\u6392\u969C\u3002</p>
            </div>
            <div class="nodes-overview-pills">
              ${h.map(R=>`
                    <article class="nodes-overview-pill">
                      <span class="nodes-overview-pill-label">${R.label}</span>
                      <strong class="nodes-overview-pill-value">${R.value}</strong>
                      <span class="nodes-overview-pill-note">${R.note}</span>
                    </article>
                  `).join("")}
            </div>
          </div>
        </div>
      </section>
    `}function C(k){return k.filter(I=>{let A=e.filters.query.trim().toLowerCase(),m=I.labels?.provider||"",h=ge(I.labels?.region,{scope:"region"})||"",R=I.facts?.hostname||"",G=[I.facts?.public_ipv4||"",I.facts?.public_ipv6||"",I.facts?.private_ipv4||""].filter(Boolean).join(" "),W=I.source||"bootstrap",J=I.commercial?.auto_renew===!0?"auto":"manual",Y=s(I.commercial?.expires_at),Z=a(I);return A&&![R,G,m,h,$e(h,{scope:"region",style:"full"})].join(" ").toLowerCase().includes(A)||e.filters.provider&&m!==e.filters.provider||e.filters.region&&h!==e.filters.region||e.filters.source!=="all"&&W!==e.filters.source||e.filters.accessMode!=="all"&&Z!==e.filters.accessMode||e.filters.renewal!=="all"&&J!==e.filters.renewal?!1:e.filters.expiry==="7"?Y!=null&&Y<=7&&Y>=0:e.filters.expiry==="30"?Y!=null&&Y<=30&&Y>=0:e.filters.expiry==="expired"?Y!=null&&Y<0:!0})}function N(k){let I=[...new Set(k.map(J=>J.labels?.provider).filter(Boolean))],A=[...new Set(k.map(J=>ge(J.labels?.region,{scope:"region"})).filter(Boolean))],m=C(k),h=m.filter(J=>{let Y=s(J.commercial?.expires_at);return Y!=null&&Y>=0&&Y<=7}).length,R=m.filter(J=>a(J)==="relay").length,G=m.filter(J=>a(J)!=="relay").length,W=m.filter(J=>{let Y=s(J.commercial?.expires_at);return Y!=null&&Y<0}).length;return`
      ${P(k)}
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
                ${I.map(J=>`<option value="${J}"${e.filters.provider===J?" selected":""}>${J}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="filter-region">\u56FD\u5BB6</label>
              <select id="filter-region">
                <option value="">\u5168\u90E8</option>
                ${A.map(J=>`
                      <option value="${J}"${e.filters.region===J?" selected":""}>
                        ${$e(J,{scope:"region",style:"compact"})}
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
            <div class="pill"><span>\u76F4\u8FDE</span><strong>${G} \u53F0</strong></div>
            <div class="pill"><span>\u4E2D\u8F6C</span><strong>${R} \u53F0</strong></div>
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
          ${m.length>0?r(m,{variant:"ledger"}):`<div class="empty">${k.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u8282\u70B9\uFF0C\u8BD5\u8BD5\u6E05\u7A7A\u7B5B\u9009\u6761\u4EF6\u3002":"\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\uFF0C\u5148\u6267\u884C\u7EB3\u7BA1\u547D\u4EE4\u628A\u7B2C\u4E00\u53F0\u673A\u5668\u63A5\u5165\u5E73\u53F0\u3002"}</div>`}
        </div>
      </section>
    `}function y(){if(l!=="nodes")return;let k=[["filter-query","query"],["filter-provider","provider"],["filter-region","region"],["filter-renewal","renewal"],["filter-expiry","expiry"],["filter-source","source"],["filter-access-mode","accessMode"]];for(let[I,A]of k){let m=n.getElementById(I);if(!m)continue;let h=I==="filter-query"?"input":"change";m.addEventListener(h,R=>{if(e.filters[A]=R.currentTarget.value,I==="filter-query"){let G=R.currentTarget.selectionStart??e.filters.query.length;e.filters.queryCursor=G,clearTimeout(e.filters._queryTimer),e.filters._queryTimer=setTimeout(()=>{w();let W=n.getElementById("filter-query");if(W){W.focus();let J=Math.min(e.filters.queryCursor??W.value.length,W.value.length);W.setSelectionRange(J,J)}},260);return}w()})}n.getElementById("reset-filters")?.addEventListener("click",()=>{clearTimeout(e.filters._queryTimer),e.filters={query:"",provider:"",region:"",renewal:"all",expiry:"all",source:"all",accessMode:"all",queryCursor:0},w()})}return{applyNodeFilters:C,renderNodesOverviewHeader:P,renderNodesPage:N,setupNodesFilters:y}}function ei(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function la(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}var Os="\u672A\u6807\u8BB0";function Ds(t=[]){return[...new Set((Array.isArray(t)?t:[t]).map(e=>ge(e,{scope:"region"})||String(e||"").trim()).filter(Boolean))]}function ti(t=[]){return Ds(t).map(e=>$e(e,{scope:"region",style:"name"})).join(" / ")}function si(t){let{appState:e,createProvider:s,deleteProvider:n,documentRef:a,escapeHtml:r,formatRelativeTime:l,page:$,refreshRuntimeData:w,renderCurrentContent:P,statusClassName:C,statusText:N,updateProvider:y}=t,k=Object.freeze([]),I={filter:"",selectedId:null,message:null};function A(u){return String(u?.labels?.provider||"").trim()||Os}function m(u){return ge(u?.labels?.region,{scope:"region"})||ge(u?.networking?.entry_region,{scope:"entry"})||null}function h(u=e.nodes){let o=new Map;for(let c of Array.isArray(u)?u:k){let v=A(c),g=m(c),T=String(c?.networking?.access_mode||"direct").toLowerCase(),_=String(c?.source||"manual").toLowerCase(),H=String(c?.status||"new").toLowerCase();o.has(v)||o.set(v,{name:v,providerIds:new Set,total:0,active:0,degraded:0,failed:0,pending:0,direct:0,relay:0,bootstrap:0,manual:0,regions:new Set});let L=o.get(v);L.total+=1,c?.provider_id&&L.providerIds.add(c.provider_id),g&&L.regions.add(g),T==="relay"?L.relay+=1:L.direct+=1,_==="bootstrap"?L.bootstrap+=1:L.manual+=1,["active","success","stable"].includes(H)?L.active+=1:H==="degraded"?L.degraded+=1:H==="failed"?L.failed+=1:L.pending+=1}return[...o.values()].map(c=>{let v="new";c.failed>0?v=c.active>0||c.degraded>0||c.pending>0?"degraded":"failed":c.degraded>0?v="degraded":c.active>0&&(v="active");let g="\u624B\u5DE5\u5F55\u5165";return c.bootstrap>0&&c.manual>0?g="\u81EA\u52A8 + \u624B\u5DE5":c.bootstrap>0&&(g="\u81EA\u52A8\u6CE8\u518C"),{...c,provider_id:c.providerIds.size===1?[...c.providerIds][0]:null,health:v,sourceLabel:g,regionList:[...c.regions].sort((T,_)=>T.localeCompare(_,"zh-Hans-CN")).map(T=>$e(T,{scope:T==="\u4E2D\u56FD\u5927\u9646"?"entry":"region",style:"name"}))}}).sort((c,v)=>v.total-c.total||c.name.localeCompare(v.name,"zh-Hans-CN"))}function R(){return e.providers.find(u=>u.id===I.selectedId)||null}function G(u){return u?{name:String(u.name||""),account_name:String(u.account_name||""),website:String(u.website||""),api_endpoint:String(u.api_endpoint||""),regions:la(Ds(u.regions)),status:String(u.status||"active"),auto_provision_enabled:!!u.auto_provision_enabled,default_currency:String(u.default_currency||""),monthly_budget:u.monthly_budget===void 0||u.monthly_budget===null?"":String(u.monthly_budget),budget_alert_threshold:u.budget_alert_threshold===void 0||u.budget_alert_threshold===null?"":String(u.budget_alert_threshold),default_overage_price_per_gb:u.default_overage_price_per_gb===void 0||u.default_overage_price_per_gb===null?"":String(u.default_overage_price_per_gb),billing_contact:String(u.billing_contact||""),cost_note:String(u.cost_note||""),note:String(u.note||"")}:{name:"",account_name:"",website:"",api_endpoint:"",regions:"",status:"active",auto_provision_enabled:!1,default_currency:"CNY",monthly_budget:"",budget_alert_threshold:"",default_overage_price_per_gb:"",billing_contact:"",cost_note:"",note:""}}function W(){return new Map(h(e.nodes).map(u=>[u.name.trim().toLowerCase(),u]))}function J(){let u=I.filter.trim().toLowerCase();return u?e.providers.filter(o=>[o.id,o.name,o.account_name,o.website,o.api_endpoint,la(o.regions),o.note].join(" ").toLowerCase().includes(u)):e.providers}function Y(u){let o=new Set(e.providers.map(c=>String(c.name||"").trim().toLowerCase()).filter(Boolean));return u.filter(c=>c.name!==Os&&!o.has(c.name.trim().toLowerCase()))}function Z(u){return u.find(o=>o.name===Os)?.total??0}function X(){a.getElementById("provider-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function Q(u){return(Array.isArray(e.nodes)?e.nodes:k).filter(o=>o?.provider_id===u).length}async function se(u){let o=e.providers.find(g=>g.id===u);if(!o)return;let c=Q(o.id);if(await Se({title:"\u5220\u9664\u4E91\u5382\u5546",message:c>0?`\u786E\u8BA4\u5220\u9664\u4E91\u5382\u5546\u201C${o.name}\u201D\u5417\uFF1F\u8BE5\u5382\u5546\u4E0B\u8FD8\u6709 ${c} \u53F0\u8282\u70B9\uFF0C\u672A\u89E3\u7ED1\u524D\u65E0\u6CD5\u5220\u9664\u3002`:`\u786E\u8BA4\u5220\u9664\u4E91\u5382\u5546\u201C${o.name}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0}))try{await n(o.id),I.selectedId===o.id&&(I.selectedId=null),I.message={type:"success",text:`\u5DF2\u5220\u9664\u4E91\u5382\u5546\uFF1A${o.name}`},await w(),P()}catch(g){let T=g?.payload;if(T?.error==="provider_in_use"){let H=(Array.isArray(T.details?.node_ids)?T.details.node_ids:[]).slice(0,3).join("\u3001");I.message={type:"error",text:`\u5220\u9664\u5931\u8D25\uFF1A\u4E91\u5382\u5546\u201C${o.name}\u201D\u4E0B\u8FD8\u6709\u8282\u70B9\u5728\u7528\uFF0C\u8BF7\u5148\u5728\u8282\u70B9\u4FA7\u89E3\u7ED1\u6216\u5220\u9664\u8FD9\u4E9B\u8282\u70B9\u3002`+(H?`\u793A\u4F8B\u8282\u70B9\uFF1A${H}${T.details?.truncated?" \u7B49":""}\u3002`:"")}}else I.message={type:"error",text:g instanceof Error&&g.message?g.message:"\u5220\u9664\u4E91\u5382\u5546\u5931\u8D25"};P()}}function F(u,o=null){if(!u)return'<span class="tiny">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7ED1\u5B9A\u5230\u8FD9\u4E2A\u5382\u5546\u3002</span>';let c=o?`\u603B\u6708\u6210\u672C ${Ie(o,"\u5F85\u8865")} \xB7 \u95F2\u7F6E ${Ie(o.idle_totals_by_currency,"0")}`:"\u6210\u672C\u53F0\u8D26\u5F85\u8865";return`
      <div class="ops-inline-meta">
        <strong>${u.total} \u53F0\u8282\u70B9</strong>
        <span class="tiny">\u76F4\u8FDE ${u.direct} / \u4E2D\u8F6C ${u.relay} \xB7 \u53EF\u7528 ${u.active} / \u5F02\u5E38 ${u.failed+u.degraded}</span>
        <span class="tiny">${r(c)}</span>
      </div>
    `}function x(){let u=R(),o=G(u),c=J(),v=W(),g=h(e.nodes),T=Y(g),_=Z(g),H=T.length>0?`\u53E6\u6709 ${T.length} \u4E2A\u5382\u5546\u6807\u7B7E\u672A\u5EFA\u6863\u3002`:_>0?`${_} \u53F0\u8282\u70B9\u672A\u6253\u5382\u5546\u6807\u7B7E\u3002`:"\u8282\u70B9\u6807\u7B7E\u4E0E\u5382\u5546\u53F0\u8D26\u5DF2\u57FA\u672C\u5BF9\u9F50\u3002",L=e.providers.filter(E=>E.auto_provision_enabled).length,D=e.providers.filter(E=>String(E.status||"").toLowerCase()==="active").length,i=e.costs.summary||{},d=e.costs.providers.filter(E=>E.budget_alert).length,f=u&&v.get(String(u.name||"").trim().toLowerCase())||null,p=u?Rs(e.costs.providers,u.id):null,O=Qa("region").slice(0,12),z=c.length?c.map(E=>{let U=v.get(String(E.name||"").trim().toLowerCase())||null,B=Rs(e.costs.providers,E.id),b=B&&Number.isFinite(B.budget_usage_percent)?`${B.budget_usage_percent}%`:"\u672A\u8BBE\u9884\u7B97";return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${r(E.name||E.id)}</span>
                    <span class="node-id mono">${r(E.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${r(E.account_name||"\u672A\u8BBE\u7F6E\u8D26\u53F7")}</strong>
                    <span class="tiny">${r(ti(E.regions)||"\u533A\u57DF\u5F85\u8865\u5145")}</span>
                  </div>
                </td>
                <td>${F(U,B)}</td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${E.auto_provision_enabled?"\u5DF2\u9884\u7559\u81EA\u52A8\u5EFA\u673A":"\u5148\u624B\u5DE5\u7EB3\u7BA1"}</strong>
                    <span class="tiny">${r(E.api_endpoint||E.website||"\u5C1A\u672A\u586B\u5199 API / \u63A7\u5236\u53F0\u5730\u5740")}</span>
                    <span class="tiny">\u9884\u7B97 ${r(b)}${B?.budget_alert?" \xB7 \u5DF2\u89E6\u7EBF":""}</span>
                  </div>
                </td>
                <td><span class="${C(E.status)}">${N(E.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${E.updated_at?l(E.updated_at):"\u521A\u521B\u5EFA"}</strong>
                    <span class="tiny">${E.created_at?r(E.created_at.slice(0,10)):"\u672A\u8BB0\u5F55\u65F6\u95F4"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-provider-edit="${r(E.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-provider-delete="${r(E.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">\u8FD8\u6CA1\u6709\u4E91\u5382\u5546\u53F0\u8D26\u3002\u5148\u5728\u53F3\u4FA7\u5F55\u5165\u4E00\u4E2A\u5382\u5546\u8D26\u53F7\uFF0C\u540E\u9762\u518D\u9010\u6B65\u63A5\u81EA\u52A8\u5EFA\u673A\u3002</div>
          </td>
        </tr>
      `,K=g.map(E=>{let U=e.providers.find(B=>String(B.name||"").trim().toLowerCase()===E.name.trim().toLowerCase());return`
          <article class="mini-card provider-summary-card">
            <div class="provider-summary-head">
              <div>
                <h3>${r(E.name)}</h3>
                <p>${r(E.regionList.join(" / ")||"\u533A\u57DF\u5F85\u8865\u5145")}</p>
              </div>
              <span class="${C(E.health)}">${N(E.health)}</span>
            </div>
            <div class="detail-kv provider-summary-kv">
              <div class="kv-row"><span>\u7EB3\u7BA1\u8282\u70B9</span><strong>${E.total}</strong></div>
              <div class="kv-row"><span>\u94FE\u8DEF\u7ED3\u6784</span><strong>\u76F4\u8FDE ${E.direct} / \u4E2D\u8F6C ${E.relay}</strong></div>
              <div class="kv-row"><span>\u63A5\u5165\u6765\u6E90</span><strong>${r(E.sourceLabel)}</strong></div>
              <div class="kv-row"><span>\u53F0\u8D26\u72B6\u6001</span><strong>${r(U?"\u5DF2\u5EFA\u6863":E.name===Os?"\u672A\u6253\u5382\u5546\u6807\u7B7E":"\u4EC5\u8282\u70B9\u6807\u7B7E")}</strong></div>
              ${U?`<div class="kv-row"><span>\u603B\u6708\u6210\u672C</span><strong>${r(Ie(Rs(e.costs.providers,U.id),"\u5F85\u8865"))}</strong></div>`:""}
            </div>
          </article>
        `}).join(""),j=T.length?`
        <div class="provider-ledger-callout">
          <div>
            <strong>\u8FD8\u6709 ${T.length} \u4E2A\u8282\u70B9\u5382\u5546\u6807\u7B7E\u672A\u5EFA\u6863</strong>
            <p>\u5148\u628A\u8FD9\u4E9B\u5382\u5546\u8865\u6210\u6B63\u5F0F\u53F0\u8D26\uFF0C\u8282\u70B9\u8D44\u4EA7\u3001\u6210\u672C\u548C\u540E\u7EED\u81EA\u52A8\u5316\u5165\u53E3\u624D\u4F1A\u7A33\u5B9A\u5BF9\u9F50\u3002</p>
          </div>
          <div class="provider-inline-tag-row">
            ${T.slice(0,8).map(E=>`<span class="provider-inline-tag">${r(E.name)}</span>`).join("")}
            ${T.length>8?`<span class="provider-inline-tag is-more">\u53E6\u6709 ${T.length-8} \u4E2A\u672A\u5C55\u793A</span>`:""}
          </div>
          ${_>0?`<p>${_} \u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u5382\u5546\u6807\u7B7E\uFF0C\u672A\u8BA1\u5165\u4E0A\u9762\u7684\u6570\u91CF\u3002</p>`:""}
        </div>
      `:"",S=u?[["\u8282\u70B9\u6982\u51B5",f?`${f.total} \u53F0`:"\u5C1A\u672A\u7ED1\u5B9A\u8282\u70B9"],["\u8986\u76D6\u56FD\u5BB6",f?.regionList?.join(" / ")||ti(u?.regions)||"\u5F85\u8865\u5145"],["\u6708\u6210\u672C",Ie(p,"\u5F85\u8865")],["\u9884\u7B97\u4F7F\u7528",p&&Number.isFinite(p.budget_usage_percent)?`${p.budget_usage_percent}%`:"\u672A\u8BBE\u7F6E\u9884\u7B97"]]:[["\u5F55\u5165\u76EE\u6807","\u5148\u5EFA\u5382\u5546\u4E3B\u6863"],["\u5EFA\u8BAE\u53E3\u5F84","\u56FD\u5BB6\u4F18\u5148\uFF0C\u4E0D\u5148\u5F55\u57CE\u5E02"],["\u81EA\u52A8\u5316","\u6CA1\u6709 API \u4E5F\u80FD\u5148\u5EFA\u6863"],["\u6210\u672C\u53F0\u8D26","\u540E\u7EED\u8282\u70B9\u4F1A\u7A33\u5B9A\u5BF9\u9F50\u5230 provider_id"]];return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u5EFA\u6863\u5382\u5546</div><div class="stat-value">${e.providers.length}</div><div class="stat-foot">\u73B0\u5728\u53EF\u4EE5\u624B\u5DE5\u5F55\u5165\u3001\u7F16\u8F91\u548C\u7EF4\u62A4\u5382\u5546\u8D26\u53F7\u4FE1\u606F\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6708\u6210\u672C\u603B\u989D</div><div class="stat-value">${r(Ie(i,"\u5F85\u8865"))}</div><div class="stat-foot">\u6309\u8282\u70B9\u5B9E\u65F6\u6298\u7B97\uFF0C\u4E0D\u505A\u6C47\u7387\u6362\u7B97\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u95F2\u7F6E\u6210\u672C</div><div class="stat-value">${r(Ie(i.idle_totals_by_currency,"0"))}</div><div class="stat-foot">\u5F53\u524D\u4E0D\u5728\u4EFB\u4F55\u6D3B\u8DC3\u53D1\u5E03\u91CC\u7684\u8282\u70B9\u6210\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9884\u7B97\u9884\u8B66</div><div class="stat-value">${d}</div><div class="stat-foot">${L} \u4E2A\u5382\u5546\u5DF2\u9884\u7559\u81EA\u52A8\u5316\uFF1B${H}</div></div></article>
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
                <input id="provider-filter-input" type="search" value="${r(I.filter)}" placeholder="\u6309\u540D\u79F0\u3001\u8D26\u53F7\u3001\u56FD\u5BB6\u6216\u5907\u6CE8\u7B5B\u9009" />
              </label>
            </div>
            ${j}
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
                <tbody>${z}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="panel" id="provider-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${u?"\u7F16\u8F91\u5382\u5546":"\u63A5\u5165\u65B0\u5382\u5546"}</h3>
                <p>${u?"\u66F4\u65B0\u8FD9\u4E2A\u5382\u5546\u7684\u8EAB\u4EFD\u3001\u8986\u76D6\u56FD\u5BB6\u3001\u81EA\u52A8\u5316\u80FD\u529B\u548C\u9884\u7B97\u9ED8\u8BA4\u503C\u3002":"\u5148\u5F55\u5165\u5382\u5546\u8EAB\u4EFD\u548C\u8986\u76D6\u56FD\u5BB6\uFF0C\u540E\u7EED\u8282\u70B9\u8D44\u4EA7\u3001\u6210\u672C\u53F0\u8D26\u548C\u81EA\u52A8\u5316\u5165\u53E3\u5C31\u80FD\u9010\u6B65\u5BF9\u9F50\u3002"}</p>
              </div>
              ${u?'<span class="provider-pill">\u7F16\u8F91\u4E2D</span>':'<span class="provider-pill">\u65B0\u5EFA</span>'}
            </div>
            ${I.message?`<div class="message ${r(I.message.type)}">${r(I.message.text)}</div>`:""}
            <form id="provider-form" class="stack provider-form-shell">
              <div class="provider-form-overview">
                ${S.map(([E,U])=>`
                      <div class="provider-form-overview-card">
                        <span>${r(E)}</span>
                        <strong>${r(String(U||"-"))}</strong>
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
                  ${O.map(E=>`
                        <button
                          class="provider-region-chip"
                          type="button"
                          data-provider-region-suggestion="${r(E.value)}"
                        >
                          ${r(E.value)}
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
                <button class="button primary" type="submit">${u?"\u4FDD\u5B58\u66F4\u65B0":"\u65B0\u589E\u5382\u5546"}</button>
                <button class="button" type="button" id="provider-form-reset">${u?"\u53D6\u6D88\u7F16\u8F91":"\u6E05\u7A7A\u8868\u5355"}</button>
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
            <div class="provider-pill">\u5171 ${g.length} \u4E2A\u6807\u7B7E\u5206\u7EC4${_>0?` \xB7 \u672A\u6807\u8BB0 ${_} \u53F0`:""}</div>
          </div>
          ${K?`<div class="provider-catalog-grid">${K}</div>`:'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u4E0A\u7684\u5382\u5546\u5206\u5E03\u6570\u636E\u3002\u5148\u7EB3\u7BA1\u51E0\u53F0\u673A\u5668\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u6C47\u603B\u3002</div>'}
        </div>
      </section>
    `}function M(){if($!=="providers")return;a.getElementById("focus-provider-form")?.addEventListener("click",()=>{I.selectedId=null,I.message=null,P(),X()}),a.getElementById("providers-sync-placeholder")?.addEventListener("click",()=>{I.message={type:"info",text:"\u4E91\u5382\u5546 API \u540C\u6B65\u5C1A\u672A\u63A5\u5165\uFF0C\u5F53\u524D\u7248\u672C\u652F\u6301\u624B\u5DE5\u5EFA\u6863\u3002\u540E\u7EED\u63A5\u5165\u5382\u5546 API \u540E\u4F1A\u5728\u8FD9\u91CC\u81EA\u52A8\u62C9\u53D6\u5B9E\u4F8B\u4E0E\u8D26\u5355\u3002"},P(),X()}),a.getElementById("provider-filter-input")?.addEventListener("input",o=>{I.filter=o.target.value;let c=o.target.selectionStart??I.filter.length;P();let v=a.getElementById("provider-filter-input");v?.focus(),typeof v?.setSelectionRange=="function"&&v.setSelectionRange(c,c)}),a.querySelectorAll("[data-provider-edit]").forEach(o=>{o.addEventListener("click",()=>{I.selectedId=o.getAttribute("data-provider-edit"),I.message=null,P(),X()})}),a.querySelectorAll("[data-provider-delete]").forEach(o=>{o.addEventListener("click",()=>{let c=o.getAttribute("data-provider-delete");c&&se(c)})}),a.getElementById("provider-form-reset")?.addEventListener("click",()=>{I.selectedId=null,I.message=null,P(),X()}),a.querySelectorAll("[data-provider-region-suggestion]").forEach(o=>{o.addEventListener("click",()=>{let c=a.querySelector('#provider-form [name="regions"]');if(!(c instanceof HTMLInputElement))return;let v=ge(o.getAttribute("data-provider-region-suggestion"),{scope:"region"});if(!v)return;let g=Ds([...ei(c.value),v]);c.value=la(g),c.focus()})}),a.getElementById("provider-form")?.addEventListener("submit",async o=>{o.preventDefault();let c=o.currentTarget,v=c.querySelector('button[type="submit"]');if(v?.dataset.submitting==="true")return;let g=new FormData(c),T={name:String(g.get("name")||"").trim(),account_name:String(g.get("account_name")||"").trim()||null,website:String(g.get("website")||"").trim()||null,api_endpoint:String(g.get("api_endpoint")||"").trim()||null,regions:Ds(ei(g.get("regions"))),status:String(g.get("status")||"active").trim()||"active",auto_provision_enabled:g.get("auto_provision_enabled")==="on",default_currency:String(g.get("default_currency")||"").trim()||null,monthly_budget:g.get("monthly_budget")===""?null:Number(g.get("monthly_budget")),budget_alert_threshold:g.get("budget_alert_threshold")===""?null:Number(g.get("budget_alert_threshold")),default_overage_price_per_gb:g.get("default_overage_price_per_gb")===""?null:Number(g.get("default_overage_price_per_gb")),billing_contact:String(g.get("billing_contact")||"").trim()||null,cost_note:String(g.get("cost_note")||"").trim()||null,note:String(g.get("note")||"").trim()||null};v&&(v.dataset.submitting="true",v.disabled=!0,v.textContent="\u4FDD\u5B58\u4E2D...");try{let _=R(),H=_?await y(_.id,T):await s(T);I.selectedId=H?.id||_?.id||null,I.message={type:"success",text:_?`\u5DF2\u66F4\u65B0\u4E91\u5382\u5546\uFF1A${T.name}`:`\u5DF2\u65B0\u589E\u4E91\u5382\u5546\uFF1A${T.name}`},await w(),P(),X()}catch(_){I.message={type:"error",text:_ instanceof Error?_.message:"\u4FDD\u5B58\u4E91\u5382\u5546\u5931\u8D25"},P(),X()}finally{v&&(delete v.dataset.submitting,v.disabled=!1,v.textContent=R()?"\u4FDD\u5B58\u66F4\u65B0":"\u65B0\u589E\u5382\u5546")}})}return{normalizeNodeProviderName:A,normalizeNodeRegionName:m,renderProvidersPage:x,setupProvidersPage:M,summarizeProviders:h}}function ni({appState:t,documentRef:e,hydrateRuntimeStore:s,page:n,pageMeta:a,refreshBootstrapCommandDom:r,refreshMetrics:l,renderAccessUsersPage:$,renderMetricsPage:w,renderNodeDetail:P,renderNodeShellPage:C,renderNodesPage:N,renderOverview:y,renderProvidersPage:k,renderProxyProfilesPage:I,renderReleasesPage:A,renderRoutesPage:m,renderSystemTemplatesPage:h,renderSystemUsersPage:R,renderTasksPage:G,renderTerminalPage:W,renderTokensPage:J,setupAccessUsersPage:Y,setupAssetModal:Z,setupManualModal:X,setupMetricsPage:Q,setupModal:se,setupNodeDeleteActions:F,setupNodeDetailActions:x,setupNodeTerminal:M,setupNodesFilters:u,setupPlatformKeyActions:o,setupProvidersPage:c,setupProxyProfilesPage:v,setupReleasesPage:g,setupRoutesPage:T,setupHoverPanels:_,setupSystemTemplatesPage:H,setupSystemUsersPage:L,setupTasksPage:D,setupTerminalPage:i,setupTokenModal:d,setupTokensPage:f,shellTemplate:p}){function z(){let j=e.getElementById("nav-node-count");j&&(j.textContent=String(t.nodes.length));let S=e.getElementById("page-content");S&&(n==="overview"?S.innerHTML=y(t.nodes):n==="nodes"?S.innerHTML=N(t.nodes):n==="access-users"?S.innerHTML=$():n==="system-users"?S.innerHTML=R():n==="system-templates"?S.innerHTML=h():n==="proxy-profiles"?S.innerHTML=I():n==="releases"?S.innerHTML=A():n==="node-detail"?S.innerHTML=P(t.nodes):n==="shell"?S.innerHTML=C(t.nodes,t.operations):n==="tasks"?S.innerHTML=G():n==="metrics"?S.innerHTML=w():n==="terminal"?S.innerHTML=W(t.nodes,t.operations):n==="tokens"?S.innerHTML=J():n==="providers"?S.innerHTML=k():n==="routes"&&(S.innerHTML=m(t.nodes)),u(),i(),F(),x(),M(),D(),Q(),f(),Y(),L(),H(),v(),g(),n==="routes"&&T(t.nodes),o(),c(),_(),r())}async function K(){let j=e.getElementById("app");if(!j)return;let S=a[n]||a.overview;j.innerHTML=p(S,n==="node-detail"||n==="shell"?"nodes":n);let E=e.getElementById("page-content");E&&(E.dataset.rendered="0",E.innerHTML=`
        <div class="page-loading" role="status" aria-live="polite">
          <div class="page-loading-spinner" aria-hidden="true"></div>
          <p>\u6B63\u5728\u52A0\u8F7D\u63A7\u5236\u53F0\u6570\u636E\u2026</p>
        </div>
      `),await s(),n==="metrics"&&await l(),z(),E&&setTimeout(()=>{E.dataset.rendered="1"},700),se(),X(),Z(),d()}return{renderCurrentContent:z,renderPage:K}}function vd(){return{name:"",protocol:"vless",listen_port:"443",transport:"tcp",security:"reality",tls_enabled:!0,reality_enabled:!0,server_name:"",flow:"xtls-rprx-vision",mux_enabled:!1,tag:"",tls_certificate_path:"",tls_key_path:"",tls_alpn:"",tls_min_version:"",tls_max_version:"",reality_private_key_path:"",reality_public_key:"",reality_client_fingerprint:"",reality_short_ids:"",reality_handshake_server:"",reality_handshake_server_port:"443",reality_max_time_difference:"",transport_path:"",transport_host:"",transport_headers:"",http_method:"",grpc_service_name:"",hysteria2_obfs_type:"",hysteria2_obfs_password:"",transport_idle_timeout:"",transport_ping_timeout:"",early_data_header_name:"",max_early_data:"",status:"active",note:"",template:""}}function Ne(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function Us(t){return typeof t!="string"?"":t.trim()}function Ce(t){return Us(t)||null}function da(t){return[...new Set(String(t||"").split(/[\n,]/).map(e=>e.trim()).filter(Boolean))]}function ca(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function ai(t){let e=Number(t);return!Number.isInteger(e)||e<=0?null:e}function Rt(t){return Ne(t?.sing_box)?t.sing_box:Ne(t)?t:{}}function ri(t){let e=Rt(t);return Ne(e.tls)?e.tls:{}}function Hs(t){let e=Rt(t);return Ne(e.reality)?e.reality:{}}function oi(t){let e=Rt(t);return Ne(e.transport)?e.transport:{}}function yd(t){if(!Ne(t))return null;let e={...t};return delete e.Host,delete e.host,Object.keys(e).length>0?e:null}function rt(t){if(Array.isArray(t)){let e=t.map(s=>rt(s)).filter(s=>s!==null);return e.length>0?e:null}if(Ne(t)){let e={};for(let[s,n]of Object.entries(t)){let a=rt(n);a!==null&&(e[s]=a)}return Object.keys(e).length>0?e:null}if(typeof t=="string"){let e=t.trim();return e||null}return t===void 0?null:t}function ii(t,e){let s=Us(t);if(!s)return null;let n;try{n=JSON.parse(s)}catch{throw new Error(`${e} \u5FC5\u987B\u662F\u5408\u6CD5 JSON \u5BF9\u8C61\u3002`)}if(!Ne(n))throw new Error(`${e} \u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3002`);return n}function hd(t){if(!t)return"";if(typeof t=="string")return t;try{return JSON.stringify(t,null,2)}catch{return String(t)}}function li(t){let{appState:e,createProxyProfile:s,deleteProxyProfile:n,documentRef:a,escapeHtml:r,formatDate:l,formatRelativeTime:$,page:w,refreshRuntimeData:P,renderCurrentContent:C,statusClassName:N,statusText:y,updateProxyProfile:k,windowRef:I}=t,A={filter:"",selectedId:null,message:null};function m(){return e.proxyProfiles.find(F=>F.id===A.selectedId)||null}function h(F){if(!F)return vd();let x=ri(F.template),M=Hs(F.template),u=oi(F.template),o=Ne(M.handshake)?M.handshake:{},c=Ne(u.headers)?u.headers:null,v=Array.isArray(u.host)?u.host:typeof u.host=="string"?[u.host]:[],g=String(F.transport||"tcp").toLowerCase()==="http"?ca(v):Us(c?.Host||c?.host||"");return{name:String(F.name||""),protocol:String(F.protocol||"vless"),listen_port:String(F.listen_port||"443"),transport:String(F.transport||"tcp"),security:String(F.security||"reality"),tls_enabled:!!F.tls_enabled,reality_enabled:!!F.reality_enabled,server_name:String(F.server_name||""),flow:String(F.flow||""),mux_enabled:!!F.mux_enabled,tag:String(F.tag||""),tls_certificate_path:String(x.certificate_path||""),tls_key_path:String(x.key_path||""),tls_alpn:ca(x.alpn),tls_min_version:String(x.min_version||""),tls_max_version:String(x.max_version||""),reality_private_key_path:String(M.private_key_path||""),reality_public_key:String(M.public_key||""),reality_client_fingerprint:String(M.client_fingerprint||""),reality_short_ids:ca(M.short_ids??M.short_id),reality_handshake_server:String(o.server||""),reality_handshake_server_port:String(o.server_port||"443"),reality_max_time_difference:String(M.max_time_difference||""),transport_path:String(u.path||""),transport_host:g,transport_headers:c?W(yd(c)):"",http_method:String(u.method||""),grpc_service_name:String(u.service_name||""),hysteria2_obfs_type:String(Rt(F.template).hysteria2?.obfs?.type||""),hysteria2_obfs_password:String(Rt(F.template).hysteria2?.obfs?.password||""),transport_idle_timeout:String(u.idle_timeout||""),transport_ping_timeout:String(u.ping_timeout||""),early_data_header_name:String(u.early_data_header_name||""),max_early_data:u.max_early_data!==void 0&&u.max_early_data!==null?String(u.max_early_data):"",status:String(F.status||"active"),note:String(F.note||""),template:hd(F.template)}}function R(){let F=A.filter.trim().toLowerCase();return F?e.proxyProfiles.filter(x=>[x.id,x.name,x.transport,x.security,x.note,x.tag,x.server_name].join(" ").toLowerCase().includes(F)):e.proxyProfiles}function G(){a.getElementById("proxy-profile-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function W(F){if(!Ne(F))return"";try{return JSON.stringify(F,null,2)}catch{return""}}function J(F,x){let M=ii(F,"\u9AD8\u7EA7\u6A21\u677F JSON")||{},u=Ne(M?.sing_box),o=u?{...M}:{},c=Rt(M),v=Ne(c)?{...c}:{},g=rt({...ri(M),certificate_path:Ce(x.tls_certificate_path),key_path:Ce(x.tls_key_path),alpn:da(x.tls_alpn),min_version:Ce(x.tls_min_version),max_version:Ce(x.tls_max_version)});if(x.security!=="none"||g?v.tls=g||{}:delete v.tls,x.security==="reality"){let _=rt({...Hs(M),private_key_path:Ce(x.reality_private_key_path),public_key:Ce(x.reality_public_key),client_fingerprint:Ce(x.reality_client_fingerprint),short_ids:da(x.reality_short_ids),handshake:{...Ne(Hs(M).handshake)?Hs(M).handshake:{},server:Ce(x.reality_handshake_server),server_port:ai(x.reality_handshake_server_port)},max_time_difference:Ce(x.reality_max_time_difference)});v.reality=_||{}}else delete v.reality;if(x.protocol==="hysteria2"){let _=Ne(c.hysteria2)?c.hysteria2:{},H=Ce(x.hysteria2_obfs_type),L=Ce(x.hysteria2_obfs_password);v.hysteria2=rt({..._,obfs:H||L?{type:H,password:L}:null})}else delete v.hysteria2;if(x.transport!=="tcp"){let _=oi(M),H=ii(x.transport_headers,"\u4F20\u8F93\u5934 JSON")||{},L=x.transport==="ws"||x.transport==="httpupgrade"?rt({...Ne(_.headers)?_.headers:{},...H,...Ce(x.transport_host)?{Host:Ce(x.transport_host)}:{}}):x.transport==="http"?rt({...Ne(_.headers)?_.headers:{},...H}):null,D=rt({...Us(_.type)===x.transport?_:{},type:x.transport,path:["ws","httpupgrade","http"].includes(x.transport)?Ce(x.transport_path):null,headers:L,host:x.transport==="http"?da(x.transport_host):null,method:x.transport==="http"?Ce(x.http_method):null,service_name:x.transport==="grpc"?Ce(x.grpc_service_name):null,idle_timeout:["grpc","http"].includes(x.transport)?Ce(x.transport_idle_timeout):null,ping_timeout:["grpc","http"].includes(x.transport)?Ce(x.transport_ping_timeout):null,early_data_header_name:x.transport==="ws"||x.transport==="httpupgrade"?Ce(x.early_data_header_name):null,max_early_data:x.transport==="ws"||x.transport==="httpupgrade"?ai(x.max_early_data):null});v.transport=D||{type:x.transport}}else delete v.transport;let T=rt(v);return T?u?(o.sing_box=T,o):T:u?(delete o.sing_box,Object.keys(o).length>0?o:null):null}async function Y(F){let x=e.proxyProfiles.find(u=>u.id===F);if(!(!x||!await Se({title:"\u5220\u9664\u534F\u8BAE\u6A21\u677F",message:`\u786E\u8BA4\u5220\u9664\u534F\u8BAE\u6A21\u677F\u201C${x.name||x.id}\u201D\u5417\uFF1F\u5DF2\u6302\u5728\u8BE5\u6A21\u677F\u4E0A\u7684\u63A5\u5165\u7528\u6237\u4E0B\u6B21\u53D1\u5E03\u4F1A\u8981\u6C42\u91CD\u65B0\u9009\u62E9\u3002`,confirmLabel:"\u5220\u9664",danger:!0})))try{await n(x.id),A.selectedId===x.id&&(A.selectedId=null),A.message={type:"success",text:`\u5DF2\u5220\u9664\u534F\u8BAE\u6A21\u677F\uFF1A${x.name||x.id}`},await P(),C()}catch(u){A.message={type:"error",text:u instanceof Error?u.message:"\u5220\u9664\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},C()}}async function Z(F){let x=e.proxyProfiles.find(M=>M.id===F);if(x)try{let M=await yo(x.id);await P(),A.selectedId=M?.id||A.selectedId,A.message={type:"success",text:`\u5DF2\u514B\u9686\u4E3A\u8349\u7A3F\u6A21\u677F\uFF1A${M?.name||x.name||x.id}`},C(),G()}catch(M){A.message={type:"error",text:M instanceof Error?M.message:"\u514B\u9686\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},C()}}function X(){let F=m(),x=h(F),M=R(),u=e.proxyProfiles.filter(f=>String(f.status||"active")==="active").length,o=e.proxyProfiles.filter(f=>f.reality_enabled).length,c=e.proxyProfiles.filter(f=>f.mux_enabled).length,v=F?e.accessUsers.filter(f=>f.profile_id===F.id).length:0,g=F?e.configReleases.filter(f=>f.profile_id===F.id).length:0,T=F?[["\u534F\u8BAE\u6808",`${String(F.protocol||"vless").toUpperCase()} / ${String(F.transport||"tcp").toUpperCase()} / ${String(F.security||"reality").toUpperCase()}`],["\u76D1\u542C\u7AEF\u53E3",String(F.listen_port||"-")],["\u5DF2\u6302\u7528\u6237",`${v} \u4E2A`],["\u5386\u53F2\u53D1\u5E03",`${g} \u6B21`]]:[["\u6A21\u677F\u76EE\u6807","\u7EDF\u4E00\u534F\u8BAE\u4E3B\u6570\u636E"],["\u63A8\u8350\u65B9\u5F0F","\u5148\u7ED3\u6784\u5316\uFF0C\u540E\u8865\u9AD8\u7EA7 JSON"],["\u590D\u7528\u8303\u56F4","\u63A5\u5165\u7528\u6237 / \u53D1\u5E03\u4E2D\u5FC3 / \u5206\u4EAB\u94FE\u8DEF"],["\u7EF4\u62A4\u7B56\u7565","\u4E00\u4E2A\u533A\u57DF\u4E00\u5957\u6A21\u677F\u66F4\u7A33"]],_=F?`\u5F53\u524D\u6A21\u677F\u5DF2\u5173\u8054 ${v} \u4E2A\u63A5\u5165\u7528\u6237\uFF0C\u4FEE\u6539\u540E\u5EFA\u8BAE\u5230\u53D1\u5E03\u4E2D\u5FC3\u91CD\u65B0\u4E0B\u53D1\u3002`:"\u5148\u6536\u53E3\u9AD8\u9891\u534F\u8BAE\u53C2\u6570\uFF0C\u518D\u628A\u8FB9\u89D2\u80FD\u529B\u7559\u7ED9\u9AD8\u7EA7 JSON\uFF0C\u907F\u514D\u6BCF\u6B21\u53D1\u5E03\u90FD\u624B\u5DE5\u62FC\u6A21\u677F\u3002",H=e.configReleases.filter(f=>F?f.profile_id===F.id:!0),L=[...H].sort((f,p)=>new Date(p.created_at||0).getTime()-new Date(f.created_at||0).getTime()).slice(0,6),D=H.length-L.length,i=L.length?L.map(f=>{let p=String(f.status||"").toLowerCase()==="failed"?null:ys(f);return`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${r(f.title||f.id)}</strong>
                  <span class="tiny">${r(f.profile_id===F?.id?"\u5F53\u524D\u6A21\u677F\u5DF2\u53C2\u4E0E\u6B64\u53D1\u5E03":e.proxyProfiles.find(O=>O.id===f.profile_id)?.name||f.profile_id||"\u672A\u6307\u5B9A\u6A21\u677F")}</span>
                  <span class="tiny">${l(f.created_at)} \xB7 ${r($(f.created_at))}</span>
                  ${p?.detail?`<span class="tiny">${r(p.detail)}</span>`:""}
                </div>
                <div class="ops-table-actions">
                  <span class="${N(f.status)}">${y(f.status)}</span>
                  ${p?.warn?`<span class="badge badge-degraded">${r(p.label)}</span>`:""}
                  ${f.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(f.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:""}
                </div>
              </article>
            `}).join(""):`<div class="empty">${F?"\u5F53\u524D\u6A21\u677F\u8FD8\u6CA1\u6709\u53D1\u5E03\u8BB0\u5F55\u3002":"\u8FD8\u6CA1\u6709\u534F\u8BAE\u6A21\u677F\u53D1\u5E03\u8BB0\u5F55\u3002"}</div>`,d=M.length?M.map(f=>{let p=e.accessUsers.filter(O=>O.profile_id===f.id).length;return`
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
                <td><span class="${N(f.status)}">${y(f.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${p}</strong>
                    <span class="tiny">${f.updated_at?`\u66F4\u65B0\u4E8E ${$(f.updated_at)}`:"\u5C1A\u65E0\u63A5\u5165\u7528\u6237"}</span>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${u}</div><div class="stat-foot">\u72B6\u6001\u4E3A\u53EF\u7528\uFF0C\u53EF\u7EE7\u7EED\u7ED9\u63A5\u5165\u7528\u6237\u7ED1\u5B9A\u7684\u6A21\u677F\u6570\u3002</div></div></article>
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
                  <h3>${F?"\u5F53\u524D\u6A21\u677F\u7126\u70B9":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${F?"\u5148\u786E\u8BA4\u6A21\u677F\u8BED\u4E49\u548C\u590D\u7528\u9762\uFF0C\u518D\u8FDB\u5165\u5B8C\u6574\u7F16\u8F91\u5668\u3002":"\u9996\u5C4F\u53EA\u4FDD\u7559\u6A21\u677F\u53F0\u8D26\u548C\u4E0A\u4E0B\u6587\uFF0C\u5B8C\u6574\u7F16\u8F91\u5668\u653E\u5230\u4E0B\u4E00\u6BB5\u5355\u72EC\u5C55\u5F00\u3002"} </p>
                </div>
              </div>
              ${F?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u6A21\u677F</span>
                        <strong>${r(F.name||F.id)}</strong>
                        <p class="tiny mono">${r(F.id||"-")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u534F\u8BAE\u6808</span><strong>${r(`${String(F.protocol||"vless").toUpperCase()} / ${String(F.transport||"tcp").toUpperCase()} / ${String(F.security||"reality").toUpperCase()}`)}</strong></div>
                        <div class="kv-row"><span>\u76D1\u542C\u7AEF\u53E3</span><strong>${r(String(F.listen_port||"-"))}</strong></div>
                        <div class="kv-row"><span>\u5DF2\u6302\u7528\u6237</span><strong>${r(String(v))} \u4E2A</strong></div>
                        <div class="kv-row"><span>\u5386\u53F2\u53D1\u5E03</span><strong>${r(String(g))} \u6B21</strong></div>
                      </div>
                      <p class="tiny">${r(_)}</p>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u628A\u9AD8\u9891\u53C2\u6570\u7ED3\u6784\u5316</strong><p>TLS\u3001Reality\u3001\u4F20\u8F93\u5C42\u3001\u76D1\u542C\u7AEF\u53E3\u4F18\u5148\u5199\u6210\u7ED3\u6784\u5316\u5B57\u6BB5\uFF0C\u522B\u628A\u6240\u6709\u89C4\u5219\u90FD\u585E\u8FDB JSON\u3002</p></div>
                      <div class="event"><strong>\u4E00\u5957\u6A21\u677F\u5BF9\u5E94\u4E00\u7C7B\u5165\u53E3</strong><p>\u6309\u533A\u57DF\u3001\u534F\u8BAE\u6808\u6216\u5165\u53E3\u7C7B\u578B\u62C6\u6A21\u677F\uFF0C\u540E\u7EED\u53D1\u5E03\u3001\u5206\u4EAB\u548C\u95EE\u9898\u5B9A\u4F4D\u90FD\u4F1A\u6E05\u695A\u5F88\u591A\u3002</p></div>
                      <div class="event"><strong>\u53D1\u5E03\u524D\u5148\u770B\u590D\u7528\u9762</strong><p>${r(_)}</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-proxy-profile-form">${F?"\u7F16\u8F91\u5F53\u524D\u6A21\u677F":"\u65B0\u5EFA\u6A21\u677F"}</button>
                <a class="button ghost" href="/releases.html">\u53BB\u53D1\u5E03\u4E2D\u5FC3</a>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${F?"\u6700\u8FD1\u5173\u8054\u53D1\u5E03":"\u6700\u8FD1\u6A21\u677F\u53D1\u5E03"}</h3>
                  <p>${F?"\u5148\u770B\u8FD9\u4E2A\u6A21\u677F\u6700\u8FD1\u662F\u5426\u771F\u7684\u88AB\u53D1\u5E03\u8FC7\uFF0C\u518D\u51B3\u5B9A\u662F\u5426\u7EE7\u7EED\u8C03\u6574\u3002":"\u6A21\u677F\u6539\u52A8\u6700\u7EC8\u90FD\u8981\u56DE\u5230\u53D1\u5E03\u4E2D\u5FC3\u505A\u771F\u5B9E\u4E0B\u53D1\u3002"} </p>
                </div>
              </div>
              <div class="ops-soft-list">${i}</div>
              ${D>0?`<p class="tiny">\u53E6\u6709 ${D} \u6761${F?"\u5386\u53F2\u53D1\u5E03":"\u53D1\u5E03\u8BB0\u5F55"}\u672A\u5C55\u793A\uFF0C\u5171 ${H.length} \u6761\u3002</p>`:""}
            </div>
          </article>
        </aside>
      </section>

      <section class="workspace fade-up ops-profile-editor-stage">
        <article class="panel" id="proxy-profile-form-panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>${F?"\u7F16\u8F91\u534F\u8BAE\u6A21\u677F":"\u65B0\u5EFA\u534F\u8BAE\u6A21\u677F"}</h3>
                <p>${F?"\u8FD9\u91CC\u4FDD\u7559\u5B8C\u6574\u7F16\u8F91\u5668\uFF0C\u4FBF\u4E8E\u96C6\u4E2D\u5904\u7406\u6A21\u677F\u7ED3\u6784\u548C\u9AD8\u7EA7\u53C2\u6570\u3002":"\u628A\u5B8C\u6574\u7F16\u8F91\u5668\u653E\u5230\u7B2C\u4E8C\u5DE5\u4F5C\u533A\uFF0C\u9996\u5C4F\u53EA\u505A\u53F0\u8D26\u4E0E\u7126\u70B9\u5224\u65AD\u3002"} </p>
              </div>
              ${F?`<span class="pill mono">${r(F.id)}</span>`:""}
            </div>

            <form id="proxy-profile-form" class="stack proxy-profile-form-shell">
              <div class="proxy-profile-form-overview">
                ${T.map(([f,p])=>`
                      <div class="proxy-profile-form-overview-card">
                        <span>${r(f)}</span>
                        <strong>${r(String(p||"-"))}</strong>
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
                    <input id="proxy-profile-name" name="name" value="${r(x.name)}" placeholder="\u4F8B\u5982\uFF1AVLESS-REALITY-HK-443" />
                  </div>
                  <div class="field">
                    <label for="proxy-profile-status">\u72B6\u6001</label>
                    <select id="proxy-profile-status" name="status">
                      <option value="active"${x.status==="active"?" selected":""}>\u53EF\u7528</option>
                      <option value="draft"${x.status==="draft"?" selected":""}>\u8349\u7A3F</option>
                      <option value="disabled"${x.status==="disabled"?" selected":""}>\u505C\u7528</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-protocol">\u534F\u8BAE</label>
                    <select id="proxy-profile-protocol" name="protocol">
                      <option value="vless"${x.protocol==="vless"?" selected":""}>VLESS</option>
                      <option value="vmess"${x.protocol==="vmess"?" selected":""}>VMess</option>
                      <option value="hysteria2"${x.protocol==="hysteria2"?" selected":""}>Hysteria2</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-listen-port">\u76D1\u542C\u7AEF\u53E3</label>
                    <input id="proxy-profile-listen-port" name="listen_port" value="${r(x.listen_port)}" placeholder="443" />
                  </div>
                  <div class="field">
                    <label for="proxy-profile-tag">\u6A21\u677F\u6807\u7B7E</label>
                    <input id="proxy-profile-tag" name="tag" value="${r(x.tag)}" placeholder="hk-primary / cn-relay" />
                  </div>
                  <label class="check-row proxy-profile-check-row">
                    <input id="proxy-profile-mux-enabled" name="mux_enabled" type="checkbox"${x.mux_enabled?" checked":""} />
                    <span>\u5F00\u542F Mux</span>
                  </label>
                  <div class="field full">
                    <label for="proxy-profile-note">\u5907\u6CE8</label>
                    <textarea id="proxy-profile-note" name="note" placeholder="\u8BB0\u5F55\u9002\u7528\u5730\u533A\u3001\u4F2A\u88C5\u7B56\u7565\u3001\u4E0A\u7EBF\u8BA1\u5212\u3002">${r(x.note)}</textarea>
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
                      <option value="tcp"${x.transport==="tcp"?" selected":""}>TCP</option>
                      <option value="udp"${x.transport==="udp"?" selected":""}>UDP / QUIC</option>
                      <option value="ws"${x.transport==="ws"?" selected":""}>WebSocket</option>
                      <option value="grpc"${x.transport==="grpc"?" selected":""}>gRPC</option>
                      <option value="http"${x.transport==="http"?" selected":""}>HTTP (H2)</option>
                      <option value="httpupgrade"${x.transport==="httpupgrade"?" selected":""}>HTTP Upgrade</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-security">\u5B89\u5168\u5C42</label>
                    <select id="proxy-profile-security" name="security">
                      <option value="reality"${x.security==="reality"?" selected":""}>Reality</option>
                      <option value="tls"${x.security==="tls"?" selected":""}>TLS</option>
                      <option value="none"${x.security==="none"?" selected":""}>\u65E0</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="proxy-profile-server-name">\u4F2A\u88C5\u57DF\u540D / SNI</label>
                    <input id="proxy-profile-server-name" name="server_name" value="${r(x.server_name)}" placeholder="cdn.example.com" />
                  </div>
                  <div class="field" data-show-protocol="hysteria2">
                    <label for="proxy-profile-hysteria2-obfs-type">HY2 \u6DF7\u6DC6\u7C7B\u578B</label>
                    <input id="proxy-profile-hysteria2-obfs-type" name="hysteria2_obfs_type" value="${r(x.hysteria2_obfs_type)}" placeholder="salamander" />
                  </div>
                  <div class="field" data-show-protocol="hysteria2">
                    <label for="proxy-profile-hysteria2-obfs-password">HY2 \u6DF7\u6DC6\u5BC6\u7801</label>
                    <input id="proxy-profile-hysteria2-obfs-password" name="hysteria2_obfs_password" value="${r(x.hysteria2_obfs_password)}" type="password" placeholder="\u53EF\u9009\uFF0C\u4EC5\u542F\u7528 salamander \u65F6\u586B\u5199" />
                  </div>
                  <div class="field" data-show-protocol="vless">
                    <label for="proxy-profile-flow">Flow</label>
                    <input id="proxy-profile-flow" name="flow" value="${r(x.flow)}" placeholder="xtls-rprx-vision" />
                    <div class="field-note">VLESS \u5E38\u7528\u8BE5\u5B57\u6BB5\uFF1B\u5982\u679C\u9009\u62E9 VMess\uFF0C\u53D1\u5E03\u65F6\u4F1A\u81EA\u52A8\u5FFD\u7565\u3002</div>
                  </div>
                  <div class="field" data-show-transport="ws,grpc,http,httpupgrade">
                    <label for="proxy-profile-transport-path">\u4F20\u8F93 Path</label>
                    <input id="proxy-profile-transport-path" name="transport_path" value="${r(x.transport_path)}" placeholder="/ray / grpc / tunnel" />
                  </div>
                  <div class="field" data-show-transport="ws,http,httpupgrade,grpc">
                    <label for="proxy-profile-transport-host">Host / H2 Host</label>
                    <input id="proxy-profile-transport-host" name="transport_host" value="${r(x.transport_host)}" placeholder="cdn.example.com, static.example.com" />
                  </div>
                  <div class="field" data-show-transport="http">
                    <label for="proxy-profile-http-method">HTTP \u65B9\u6CD5</label>
                    <input id="proxy-profile-http-method" name="http_method" value="${r(x.http_method)}" placeholder="GET / POST / PUT" />
                  </div>
                  <div class="field" data-show-transport="grpc">
                    <label for="proxy-profile-grpc-service">gRPC \u670D\u52A1\u540D</label>
                    <input id="proxy-profile-grpc-service" name="grpc_service_name" value="${r(x.grpc_service_name)}" placeholder="GunService" />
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
                    <input id="proxy-profile-tls-cert-path" name="tls_certificate_path" value="${r(x.tls_certificate_path)}" placeholder="/etc/ssl/airport/fullchain.pem" />
                    <div class="field-note">\u63A8\u8350\u914D\u5408\u7CFB\u7EDF\u6A21\u677F\u91CC\u7684 ACME \u8BC1\u4E66\u7533\u8BF7\uFF0C\u628A\u8BC1\u4E66\u7EDF\u4E00\u843D\u5230\u56FA\u5B9A\u8DEF\u5F84\u540E\u518D\u5728\u8FD9\u91CC\u5F15\u7528\u3002</div>
                  </div>
                  <div class="field" data-show-security="tls">
                    <label for="proxy-profile-tls-key-path">\u8BC1\u4E66\u79C1\u94A5\u8DEF\u5F84</label>
                    <input id="proxy-profile-tls-key-path" name="tls_key_path" value="${r(x.tls_key_path)}" placeholder="/etc/ssl/airport/privkey.pem" />
                  </div>
                  <div class="field" data-show-security="tls,reality">
                    <label for="proxy-profile-tls-alpn">ALPN</label>
                    <input id="proxy-profile-tls-alpn" name="tls_alpn" value="${r(x.tls_alpn)}" placeholder="h2, http/1.1" />
                  </div>
                  <div class="field" data-show-security="tls,reality">
                    <label for="proxy-profile-tls-min-version">TLS \u6700\u4F4E\u7248\u672C</label>
                    <input id="proxy-profile-tls-min-version" name="tls_min_version" value="${r(x.tls_min_version)}" placeholder="1.2" />
                  </div>
                  <div class="field" data-show-security="tls,reality">
                    <label for="proxy-profile-tls-max-version">TLS \u6700\u9AD8\u7248\u672C</label>
                    <input id="proxy-profile-tls-max-version" name="tls_max_version" value="${r(x.tls_max_version)}" placeholder="1.3" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-key-path">Reality \u79C1\u94A5\u8DEF\u5F84</label>
                    <input id="proxy-profile-reality-key-path" name="reality_private_key_path" value="${r(x.reality_private_key_path)}" placeholder="/etc/airport/reality/private.key" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-public-key">Reality \u516C\u94A5</label>
                    <input id="proxy-profile-reality-public-key" name="reality_public_key" value="${r(x.reality_public_key)}" placeholder="\u5206\u4EAB\u94FE\u63A5\u9700\u8981\u7684 public key\uFF0C\u53EF\u540E\u8865" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-client-fingerprint">Reality \u5BA2\u6237\u7AEF\u6307\u7EB9</label>
                    <input id="proxy-profile-reality-client-fingerprint" name="reality_client_fingerprint" value="${r(x.reality_client_fingerprint)}" placeholder="\u4F8B\u5982 chrome / safari / edge" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-short-ids">Reality Short IDs</label>
                    <input id="proxy-profile-reality-short-ids" name="reality_short_ids" value="${r(x.reality_short_ids)}" placeholder="0123abcd, 89ef4567" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-server">Reality \u63E1\u624B\u57DF\u540D</label>
                    <input id="proxy-profile-reality-server" name="reality_handshake_server" value="${r(x.reality_handshake_server)}" placeholder="www.cloudflare.com" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-port">Reality \u63E1\u624B\u7AEF\u53E3</label>
                    <input id="proxy-profile-reality-port" name="reality_handshake_server_port" value="${r(x.reality_handshake_server_port)}" placeholder="443" />
                  </div>
                  <div class="field" data-show-security="reality">
                    <label for="proxy-profile-reality-max-diff">Reality \u65F6\u5DEE\u5BB9\u5FCD</label>
                    <input id="proxy-profile-reality-max-diff" name="reality_max_time_difference" value="${r(x.reality_max_time_difference)}" placeholder="1m" />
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
                    <input id="proxy-profile-transport-idle-timeout" name="transport_idle_timeout" value="${r(x.transport_idle_timeout)}" placeholder="15s" />
                  </div>
                  <div class="field">
                    <label for="proxy-profile-transport-ping-timeout">Ping \u8D85\u65F6</label>
                    <input id="proxy-profile-transport-ping-timeout" name="transport_ping_timeout" value="${r(x.transport_ping_timeout)}" placeholder="15s" />
                  </div>
                  <div class="field" data-show-transport="ws">
                    <label for="proxy-profile-early-data-header">Early Data \u8BF7\u6C42\u5934</label>
                    <input id="proxy-profile-early-data-header" name="early_data_header_name" value="${r(x.early_data_header_name)}" placeholder="Sec-WebSocket-Protocol" />
                  </div>
                  <div class="field" data-show-transport="ws">
                    <label for="proxy-profile-max-early-data">Early Data \u4E0A\u9650</label>
                    <input id="proxy-profile-max-early-data" name="max_early_data" value="${r(x.max_early_data)}" placeholder="2048" />
                  </div>
                  <div class="field full">
                    <label for="proxy-profile-transport-headers">\u4F20\u8F93\u5934 JSON\uFF08\u53EF\u9009\uFF09</label>
                    <textarea id="proxy-profile-transport-headers" name="transport_headers" placeholder='\u4F8B\u5982\uFF1A{"X-Forwarded-For":"cdn","User-Agent":"Mozilla/5.0"}' class="mono">${r(x.transport_headers)}</textarea>
                    <div class="field-note">
                      \u7528\u4E8E\u8865\u5145 WS / HTTP(H2) / HTTP Upgrade \u7684\u8BF7\u6C42\u5934\u3002WS / HTTP Upgrade \u7684 Host \u4F1A\u81EA\u52A8\u5199\u5165 <span class="mono">headers.Host</span>\uFF0CHTTP(H2) \u5219\u4F1A\u5199\u5165 <span class="mono">host</span> \u5217\u8868\uFF0C\u8FD9\u91CC\u66F4\u9002\u5408\u653E\u5176\u4ED6\u5934\u3002
                    </div>
                  </div>
                  <div class="field full">
                    <label for="proxy-profile-template">\u9AD8\u7EA7\u6A21\u677F JSON\uFF08\u53EF\u9009\uFF09</label>
                    <textarea id="proxy-profile-template" name="template" placeholder='\u4F8B\u5982\uFF1A{"outbounds":[...],"route":{...},"tls":{"client_auth":{...}}}' class="mono">${r(x.template)}</textarea>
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
                <button class="button primary" type="submit">${F?"\u4FDD\u5B58\u6A21\u677F":"\u521B\u5EFA\u6A21\u677F"}</button>
                <button class="button" type="button" id="proxy-profile-form-reset">\u91CD\u7F6E</button>
                ${F?'<button class="button ghost" type="button" id="proxy-profile-delete-current">\u5220\u9664\u5F53\u524D\u6A21\u677F</button>':""}
              </div>
            </form>

            ${A.message?`<div class="message ${A.message.type}">${r(A.message.text)}</div>`:""}
          </div>
        </article>
      </section>
    `}function Q(){let F=String(a.getElementById("proxy-profile-protocol")?.value||"vless").toLowerCase(),x=String(a.getElementById("proxy-profile-transport")?.value||"tcp").toLowerCase(),M=String(a.getElementById("proxy-profile-security")?.value||"reality").toLowerCase(),u=F==="hysteria2"?"tls":M,o=F==="hysteria2"?"udp":x;a.querySelectorAll("[data-show-protocol], [data-show-transport], [data-show-security]").forEach(c=>{let v=String(c.dataset.showProtocol||"").split(",").map(H=>H.trim()).filter(Boolean),g=String(c.dataset.showTransport||"").split(",").map(H=>H.trim()).filter(Boolean),T=String(c.dataset.showSecurity||"").split(",").map(H=>H.trim()).filter(Boolean),_=!0;v.length&&!v.includes(F)&&(_=!1),g.length&&!g.includes(o)&&(_=!1),T.length&&!T.includes(u)&&(_=!1),c.hidden=!_})}function se(){w==="proxy-profiles"&&(a.getElementById("focus-proxy-profile-form")?.addEventListener("click",()=>{A.message=null,A.selectedId||C(),G()}),a.getElementById("proxy-profile-filter")?.addEventListener("input",F=>{A.filter=F.currentTarget.value,clearTimeout(A._filterTimer),A._filterTimer=setTimeout(()=>{C();let x=a.getElementById("proxy-profile-filter");if(x){x.focus();let M=Math.min(A.filter.length,x.value.length);x.setSelectionRange(M,M)}},260)}),["proxy-profile-protocol","proxy-profile-transport","proxy-profile-security"].forEach(F=>{a.getElementById(F)?.addEventListener("change",()=>{Q()})}),Q(),a.getElementById("proxy-profile-create-empty")?.addEventListener("click",()=>{A.selectedId=null,A.message=null,C(),G()}),a.getElementById("proxy-profile-form-reset")?.addEventListener("click",()=>{A.selectedId=null,A.message=null,C()}),a.getElementById("proxy-profile-preview")?.addEventListener("click",()=>{let F=a.getElementById("proxy-profile-template")?.value||"",x=a.getElementById("proxy-profile-preview-output");if(!x)return;let M=String(F).trim();if(!M){x.textContent="\u5F53\u524D\u6CA1\u6709\u586B\u5199\u9AD8\u7EA7\u6A21\u677F JSON\u3002\u7ED3\u6784\u5316\u5B57\u6BB5\u4F1A\u5728\u4FDD\u5B58\u65F6\u81EA\u52A8\u5408\u5E76\u3002",x.classList.remove("is-error"),x.hidden=!1;return}try{let u=JSON.parse(M);x.textContent=`\u6A21\u677F JSON \u8BED\u6CD5\u6B63\u786E\u3002

${JSON.stringify(u,null,2)}`,x.classList.remove("is-error")}catch(u){x.textContent=`\u6A21\u677F JSON \u89E3\u6790\u5931\u8D25\uFF1A${u instanceof Error?u.message:"\u683C\u5F0F\u9519\u8BEF"}`,x.classList.add("is-error")}x.hidden=!1}),a.querySelectorAll("[data-proxy-profile-edit]").forEach(F=>{F.addEventListener("click",x=>{A.selectedId=x.currentTarget.dataset.proxyProfileEdit||null,A.message=null,C(),G()})}),a.querySelectorAll("[data-proxy-profile-clone]").forEach(F=>{F.addEventListener("click",x=>{Z(x.currentTarget.dataset.proxyProfileClone||"")})}),a.querySelectorAll("[data-proxy-profile-delete]").forEach(F=>{F.addEventListener("click",x=>{Y(x.currentTarget.dataset.proxyProfileDelete||"")})}),a.getElementById("proxy-profile-delete-current")?.addEventListener("click",()=>{A.selectedId&&Y(A.selectedId)}),a.getElementById("proxy-profile-form")?.addEventListener("submit",async F=>{F.preventDefault();let x=F.currentTarget,M=new FormData(x),u=String(M.get("security")||"reality").trim()||"reality",o=String(M.get("transport")||"tcp").trim()||"tcp",c=String(M.get("protocol")||"vless").trim()||"vless",v=c==="hysteria2"?"tls":u,g=c==="hysteria2"?"udp":o,T={name:String(M.get("name")||"").trim(),protocol:c,listen_port:Number(M.get("listen_port"))||Number(M.get("listen_port")||0)||null,transport:g,security:v,tls_enabled:v!=="none",reality_enabled:c==="vless"&&v==="reality",mux_enabled:M.get("mux_enabled")==="on",server_name:String(M.get("server_name")||"").trim()||null,flow:c==="vless"&&String(M.get("flow")||"").trim()||null,tag:String(M.get("tag")||"").trim()||null,status:String(M.get("status")||"active").trim()||"active",note:String(M.get("note")||"").trim()||null,template:null};if(!T.name){ie("\u8BF7\u5148\u586B\u5199\u6A21\u677F\u540D\u79F0\u3002",{tone:"warn"});return}if(!T.listen_port){ie("\u8BF7\u5148\u586B\u5199\u76D1\u542C\u7AEF\u53E3\u3002",{tone:"warn"});return}if(c==="vmess"&&v==="reality"){ie("VMess \u5F53\u524D\u4EC5\u652F\u6301 TLS \u6216\u65E0\u52A0\u5BC6\uFF0C\u4E0D\u652F\u6301 Reality\u3002",{tone:"warn"});return}try{T.template=J(M.get("template"),{security:v,protocol:c,transport:g,tls_certificate_path:M.get("tls_certificate_path"),tls_key_path:M.get("tls_key_path"),tls_alpn:M.get("tls_alpn"),tls_min_version:M.get("tls_min_version"),tls_max_version:M.get("tls_max_version"),reality_private_key_path:M.get("reality_private_key_path"),reality_public_key:M.get("reality_public_key"),reality_client_fingerprint:M.get("reality_client_fingerprint"),reality_short_ids:M.get("reality_short_ids"),reality_handshake_server:M.get("reality_handshake_server"),reality_handshake_server_port:M.get("reality_handshake_server_port"),reality_max_time_difference:M.get("reality_max_time_difference"),transport_path:M.get("transport_path"),transport_host:M.get("transport_host"),transport_headers:M.get("transport_headers"),http_method:M.get("http_method"),grpc_service_name:M.get("grpc_service_name"),hysteria2_obfs_type:M.get("hysteria2_obfs_type"),hysteria2_obfs_password:M.get("hysteria2_obfs_password"),transport_idle_timeout:M.get("transport_idle_timeout"),transport_ping_timeout:M.get("transport_ping_timeout"),early_data_header_name:M.get("early_data_header_name"),max_early_data:M.get("max_early_data")})}catch(L){ie(L instanceof Error?L.message:"\u9AD8\u7EA7\u6A21\u677F JSON \u89E3\u6790\u5931\u8D25",{tone:"danger"});return}let _=x.querySelector('button[type="submit"]');_&&(_.disabled=!0);let H=!!A.selectedId;try{let L=H?await k(A.selectedId,T):await s(T);await P(),A.selectedId=L?.id||A.selectedId,A.message={type:"success",text:H?"\u534F\u8BAE\u6A21\u677F\u5DF2\u4FDD\u5B58\u3002":"\u534F\u8BAE\u6A21\u677F\u5DF2\u521B\u5EFA\u3002"},!H&&L?.id&&(A.selectedId=L.id),C(),G()}catch(L){A.message={type:"error",text:L instanceof Error?L.message:"\u4FDD\u5B58\u534F\u8BAE\u6A21\u677F\u5931\u8D25"},C(),G()}}))}return{renderProxyProfilesPage:X,setupProxyProfilesPage:se}}function bd(){return{name:"",note:"",node_ids:[]}}function di(t){let{appState:e,createConfigRelease:s,createNodeGroup:n,deleteNodeGroup:a,documentRef:r,escapeHtml:l,formatDate:$,formatDateTime:w,formatRelativeTime:P,page:C,refreshRuntimeData:N,renderCurrentContent:y,rollbackConfigRelease:k,statusClassName:I,statusText:A,updateNodeGroup:m}=t,h={filter:"",selectedGroupId:null,releaseMessage:null,groupMessage:null,rollbackBusyId:null};function R(){return e.nodeGroups.find(i=>i.id===h.selectedGroupId)||null}function G(i){return i?{name:String(i.name||""),note:String(i.note||""),node_ids:Array.isArray(i.node_ids)?i.node_ids:[]}:bd()}function W(i){let d=e.nodes.find(f=>f.id===i);return d?.name||d?.hostname||d?.id||i}function J(i){return e.proxyProfiles.find(d=>d.id===i)?.name||"\u672A\u6307\u5B9A"}function Y(i){return i?.summary&&typeof i.summary=="object"?i.summary:{}}function Z(i){return e.accessUsers.find(f=>f.id===i)?.name||i}function X(){let i=new Map;for(let d of e.configReleases)String(d.status||"")!=="success"||!d.profile_id||i.has(d.profile_id)||i.set(d.profile_id,d);return i}function Q(i,d){if(String(i.status||"")!=="success")return!1;let f=d.get(i.profile_id);return!!f&&f.id!==i.id}function se(i,d){let f=Array.isArray(i?.access_user_ids)?i.access_user_ids:[],p=Array.isArray(d?.access_user_ids)?d.access_user_ids:[],O=z=>z.map(K=>Z(K));return{lost:O(p.filter(z=>!f.includes(z))),restored:O(f.filter(z=>!p.includes(z)))}}function F(i){let d=String(i||"").trim();return d?d.slice(0,8):"\u672A\u751F\u6210"}function x(i){let d=i.apply_summary||{},f=Number(i.landing_node_count||i.total_nodes||0),p=Number(i.entry_node_count||0);return`${p>0?`\u843D\u5730 ${f} / \u5165\u53E3 ${p}`:`\u8282\u70B9 ${f}`} \xB7 \u6210\u529F ${Number(d.success||0)} / \u5931\u8D25 ${Number(d.failed||0)} / \u5DF2\u5E94\u7528 ${Number(d.applied||0)} / \u4EC5\u6E32\u67D3 ${Number(d.rendered_only||0)}`}function M(i){let d=Array.isArray(i?.deployments)?i.deployments:[];return d.length?`
      <div class="release-deployments">
        ${d.map(f=>{let p=Array.isArray(f.route_roles)?f.route_roles:[],O=f.artifact_engine||f.engine||null,z=f.config_digest||null,K=f.reachability==="failed"||f.reachability==="partial";return`
              <div class="release-deployment-row">
                <div class="release-deployment-main">
                  <strong>${l(f.node_name||f.node_id||"-")}</strong>
                  <span class="${I(f.status)}">${A(f.status)}</span>
                  ${K?'<span class="badge badge-degraded">\u5165\u53E3\u672A\u901A\u8FC7</span>':""}
                  ${O?`<span class="pill">${l(String(O).toUpperCase())}</span>`:""}
                  ${p.length?`<span class="tiny">\u89D2\u8272 ${l(p.join(" / "))}</span>`:""}
                </div>
                <div class="release-deployment-sub">
                  ${z?`<span class="tiny mono">digest ${l(String(z).slice(0,8))}</span>`:""}
                  ${f.config_path?`<span class="tiny mono">${l(f.config_path)}</span>`:""}
                </div>
                ${f.note?`<p class="tiny release-deployment-note">${l(f.note)}</p>`:""}
              </div>
            `}).join("")}
      </div>
    `:'<div class="empty">\u8BE5\u53D1\u5E03\u8BB0\u5F55\u6CA1\u6709\u9010\u8282\u70B9\u660E\u7EC6\u3002</div>'}function u(i,d,f){let p=f.get(i.profile_id)?.id===i.id;return`
      <div class="ops-chip-list">
        <span class="pill">${l(String(d.engine||"managed").toUpperCase())}</span>
        <span class="pill">${l(String(d.action_type||"publish").toUpperCase())}</span>
        ${p?'<span class="pill">\u5F53\u524D\u751F\u6548</span>':""}
        ${Q(i,f)?'<span class="pill" title="\u8FD9\u6761\u8BB0\u5F55\u53EF\u4EE5\u4F5C\u4E3A\u56DE\u6EDA\u76EE\u6807\uFF1A\u884C\u5C3E\u300C\u56DE\u6EDA\u5230\u6B64\u7248\u672C\u300D\u4F1A\u628A\u5B83\u5B58\u50A8\u7684\u914D\u7F6E\u91CD\u65B0\u4E0B\u53D1\u5230\u8282\u70B9\u3002">\u53EF\u56DE\u6EDA</span>':""}
      </div>
    `}function o(i){let d=Array.isArray(i.failed_nodes_sample)?i.failed_nodes_sample:[];return d.length?d.map(f=>`${f.hostname||f.node_id||"unknown"} \xB7 ${f.reason_code||"publish_failed"}`).join("\uFF1B"):""}function c(){let i=h.filter.trim().toLowerCase();if(!i)return e.configReleases;let d={\u6210\u529F:"success",\u53EF\u7528:"success",\u5931\u8D25:"failed",\u5F02\u5E38:"failed",\u6267\u884C\u4E2D:"running",\u6392\u961F:"queued",\u6392\u961F\u4E2D:"queued",\u90E8\u5206:"partial",\u90E8\u5206\u6210\u529F:"partial",\u5DF2\u505C\u7528:"disabled",\u5DF2\u8FC7\u671F:"expired"},f=d[i]?d[i]:i;return e.configReleases.filter(p=>[p.id,p.title,p.status,p.profile_id,p.operation_id,JSON.stringify(p.summary||{})].join(" ").toLowerCase().includes(f))}function v(){r.getElementById("release-builder-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function g(){r.getElementById("node-group-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}async function T(i){let d=e.nodeGroups.find(p=>p.id===i);if(!(!d||!await Se({title:"\u5220\u9664\u8282\u70B9\u7EC4",message:`\u786E\u8BA4\u5220\u9664\u8282\u70B9\u7EC4\u201C${d.name||d.id}\u201D\u5417\uFF1F`,confirmLabel:"\u5220\u9664",danger:!0})))try{await a(d.id),h.selectedGroupId===d.id&&(h.selectedGroupId=null),h.groupMessage={type:"success",text:`\u5DF2\u5220\u9664\u8282\u70B9\u7EC4\uFF1A${d.name||d.id}`},await N(),y()}catch(p){h.groupMessage={type:"error",text:p instanceof Error?p.message:"\u5220\u9664\u8282\u70B9\u7EC4\u5931\u8D25"},y()}}async function _(i){let d=e.configReleases.find(j=>j.id===i);if(!d||h.rollbackBusyId)return;let f=Y(d),p=X().get(d.profile_id)||null,O=se(d,p),z=[`\u76EE\u6807\u53D1\u5E03\uFF1A${d.title||d.id} \xB7 ${w(d.created_at)} \xB7 ${Number(f.landing_node_count||f.total_nodes||0)} \u53F0\u8282\u70B9`,`\u5F53\u524D\u751F\u6548\uFF1A${p?.version||p?.id||"\u65E0"}`];if(O.lost.length&&z.push(`\u6CE8\u610F\uFF1A\u56DE\u6EDA\u540E\u8FD9\u4E9B\u63A5\u5165\u7528\u6237\u4F1A\u6682\u65F6\u62FF\u4E0D\u5230\u914D\u7F6E\uFF1A${O.lost.join("\u3001")}`),O.restored.length&&z.push(`\u56DE\u6EDA\u540E\u4F1A\u91CD\u65B0\u542F\u7528\uFF1A${O.restored.join("\u3001")}`),z.push("\u56DE\u6EDA\u4F1A\u91CD\u65B0\u4E0B\u53D1\u76EE\u6807\u53D1\u5E03\u5B58\u50A8\u7684\u914D\u7F6E\uFF0C\u5E76\u751F\u6210\u4E00\u6761\u65B0\u7684\u53D1\u5E03\u8BB0\u5F55\u3002"),!!await Se({title:`\u56DE\u6EDA\u5230 ${d.version||d.id}`,message:`\u786E\u8BA4\u628A\u534F\u8BAE\u6A21\u677F\u300C${J(d.profile_id)}\u300D\u56DE\u6EDA\u5230 ${d.version||d.id}\uFF1F${z.join(" ")}`,confirmLabel:"\u56DE\u6EDA",danger:!0})){h.rollbackBusyId=d.id,y();try{let j=await k(d.id,{operator:"console"});await N();let E=((Y(j?.release).rollback_diff||null)?.lost_users||[]).map(U=>U?.name||U?.id).filter(Boolean);h.releaseMessage={type:"success",text:[j?.operation?.id?`\u56DE\u6EDA\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${j.operation.id}`:"\u56DE\u6EDA\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u7B49\u5F85\u6267\u884C\u94FE\u8DEF\u8FD4\u56DE\u3002",E.length?`\u56DE\u6EDA\u540E\u6682\u4E0D\u53EF\u7528\u7684\u63A5\u5165\u7528\u6237\uFF1A${E.join("\u3001")}`:""].filter(Boolean).join(" ")}}catch(j){h.releaseMessage={type:"error",text:j instanceof Error?j.message:"\u89E6\u53D1\u56DE\u6EDA\u5931\u8D25"}}finally{h.rollbackBusyId=null,y(),v()}}}function H(i=[]){return i.length?`
      <div class="ops-chip-list">
        ${i.slice(0,3).map(d=>`<span class="pill">${l(e.nodeGroups.find(f=>f.id===d)?.name||d)}</span>`).join("")}
        ${i.length>3?`<span class="pill">+${i.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u9009\u62E9\u8282\u70B9\u7EC4</span>'}function L(){let i=R(),d=G(i),f=c(),p=e.configReleases.filter(b=>String(b.status||"new")==="running").length,O=new Set(e.nodeGroups.flatMap(b=>Array.isArray(b.node_ids)?b.node_ids:[])).size,z=Array.isArray(i?.node_ids)?i.node_ids.length:0,K=[["\u534F\u8BAE\u6A21\u677F",`${e.proxyProfiles.length} \u5957`],["\u63A5\u5165\u7528\u6237",`${e.accessUsers.length} \u4E2A`],["\u8282\u70B9\u7EC4",`${e.nodeGroups.length} \u4E2A`],["\u8FD0\u884C\u4E2D\u53D1\u5E03",`${p} \u6B21`]],j=i?[["\u5F53\u524D\u8282\u70B9\u7EC4",i.name||i.id],["\u8986\u76D6\u8282\u70B9",`${z} \u53F0`],["\u5907\u6CE8",i.note||"\u672A\u586B\u5199"],["\u9002\u7528\u65B9\u5F0F","\u4F9B\u53D1\u5E03\u4E3B\u6D41\u7A0B\u590D\u7528"]]:[["\u5F53\u524D\u8282\u70B9\u7EC4","\u672A\u9009\u62E9"],["\u8986\u76D6\u8282\u70B9",`${O} \u53F0`],["\u5EFA\u8BAE\u65B9\u5F0F","\u6309\u5165\u53E3 / \u4E2D\u8F6C / \u843D\u5730\u533A\u5206"],["\u9002\u7528\u65B9\u5F0F","\u5148\u5C0F\u7EC4\u8BD5\u53D1\u518D\u653E\u5927"]],S=X(),E=f.length?f.map(b=>{let V=Y(b),te=Q(b,S),ae=String(b.status||"").toLowerCase()==="failed"?null:ys(b),ne=V.rollback_diff&&typeof V.rollback_diff=="object"?V.rollback_diff:null,q=Array.isArray(b.access_user_ids)?b.access_user_ids.length:0,le=Array.isArray(b.node_group_ids)?b.node_group_ids.length:0,ue=bo(e.costs.releases,b.id);return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(b.title||b.id)}</span>
                    <span class="node-id mono">${l(b.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <span class="${I(b.status)}">${A(b.status)}</span>
                    ${ae?.warn?`<span class="badge badge-degraded">${l(ae.label)}</span>`:""}
                    ${ae?.status==="skipped"?`<span class="pill">${l(ae.label)}</span>`:""}
                    <span class="tiny">${l(V.delivery_mode||"snapshot_only")}</span>
                    ${ae?.detail?`<span class="tiny">${l(ae.detail)}</span>`:""}
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(J(b.profile_id))}</strong>
                    <span class="tiny">${l(`${q} \u4E2A\u63A5\u5165\u7528\u6237 / ${le} \u4E2A\u8282\u70B9\u7EC4`)}</span>
                    ${V.change_summary?`<span class="tiny">${l(V.change_summary)}</span>`:""}
                    ${ne?.lost_users?.length?`<span class="tiny">\u56DE\u6EDA\u540E\u6682\u4E0D\u53EF\u7528\uFF1A${l(ne.lost_users.map(me=>me?.name||me?.id).filter(Boolean).join("\u3001"))}</span>`:""}
                    <span class="tiny">\u4F30\u7B97\u6708\u6210\u672C ${l(Ie(ue?.totals_by_currency,ue?.incomplete_node_count?"\u90E8\u5206\u8282\u70B9\u6210\u672C\u7F3A\u5931":"\u5F85\u8865"))}</span>
                  </div>
                  ${u(b,V,S)}
                </td>
                <td>
                  ${H(b.node_group_ids)}
                  <div class="ops-inline-meta">
                    <span class="tiny">${l(x(V))}</span>
                    <span class="tiny">\u5355\u7528\u6237\u7EA6 ${l(Ie(ue?.per_user_totals_by_currency,ue?.active_access_user_count?"\u5F85\u8865":"\u672A\u53C2\u4E0E\u5206\u644A"))}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(b.version||"v1"))}</strong>
                    <span class="tiny">${w(b.created_at)} \xB7 digest ${l(F(V.config_digest_after))}</span>
                    ${V.based_on_release_id?`<span class="tiny">\u57FA\u7EBF ${l(V.based_on_release_id)}</span>`:""}
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-release-toggle="${l(b.id)}">\u9010\u8282\u70B9</button>
                    ${te?`<button class="button ghost" type="button" data-release-rollback="${l(b.id)}"${h.rollbackBusyId?" disabled":""}>${h.rollbackBusyId===b.id?"\u56DE\u6EDA\u4E2D...":"\u56DE\u6EDA\u5230\u6B64\u7248\u672C"}</button>`:""}
                    ${b.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(b.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                  </div>
                  ${o(V)?`<div class="ops-inline-meta"><span class="tiny">\u5931\u8D25\u6837\u672C\uFF1A${l(o(V))}</span></div>`:""}
                </td>
              </tr>
              <tr class="release-detail-row" id="release-detail-${l(b.id)}" hidden>
                <td colspan="6">
                  <div class="release-detail-body">
                    <div class="release-detail-head">
                      <strong>\u9010\u8282\u70B9\u53D1\u5E03\u660E\u7EC6</strong>
                      <span class="tiny">${Array.isArray(b.deployments)?b.deployments.length:0} \u53F0\u8282\u70B9</span>
                    </div>
                    ${M(b)}
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">${e.configReleases.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u53D1\u5E03\u8BB0\u5F55\u3002":"\u8FD8\u6CA1\u6709\u53D1\u5E03\u8BB0\u5F55\u3002\u5148\u9009\u6A21\u677F\u3001\u7528\u6237\u548C\u8282\u70B9\u7EC4\u53D1\u4E00\u7248\u8BD5\u8BD5\u3002"}</div>
          </td>
        </tr>
      `,U=i?e.configReleases.filter(b=>Array.isArray(b.node_group_ids)&&b.node_group_ids.includes(i.id)).length:0,B=e.nodeGroups.length?e.nodeGroups.map(b=>{let V=Array.isArray(b.node_ids)?b.node_ids.length:0,te=e.configReleases.filter(ae=>Array.isArray(ae.node_group_ids)&&ae.node_group_ids.includes(b.id)).length;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(b.name||b.id)}</span>
                    <span class="node-id mono">${l(b.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(V))} \u53F0\u8282\u70B9</strong>
                    <span class="tiny">${l(V?`${b.node_ids.slice(0,3).map(ae=>W(ae)).join(" / ")}${V>3?` +${V-3} \u53F0\u672A\u5217\u51FA`:""}`:"\u7B49\u5F85\u7EB3\u5165\u8282\u70B9")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(te))} \u6B21</strong>
                    <span class="tiny">${te?"\u53D1\u5E03\u4E3B\u6D41\u7A0B\u53EF\u76F4\u63A5\u590D\u7528":"\u5C1A\u672A\u88AB\u53D1\u5E03\u5F15\u7528"}</span>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6267\u884C\u4E2D</div><div class="stat-value">${p}</div><div class="stat-foot">\u6B63\u5728\u8D70\u4EFB\u52A1 / SSH \u6267\u884C\u94FE\u8DEF\u7684\u53D1\u5E03\u6B21\u6570\u3002</div></div></article>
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
                ${K.map(([b,V])=>`
                      <div class="release-builder-overview-card">
                        <span>${l(b)}</span>
                        <strong>${l(V)}</strong>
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
                  <tbody>${E}</tbody>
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
                        <div class="kv-row"><span>\u8986\u76D6\u8282\u70B9</span><strong>${l(String(z))} \u53F0</strong></div>
                        <div class="kv-row"><span>\u88AB\u5F15\u7528\u53D1\u5E03</span><strong>${l(String(U))} \u6B21</strong></div>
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
                ${j.map(([b,V])=>`
                      <div class="release-group-overview-card">
                        <span>${l(b)}</span>
                        <strong>${l(String(V||"-"))}</strong>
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
                              <span class="${I(b.status||"active")}">${A(b.status||"active")}</span>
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
                <tbody>${B}</tbody>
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
    `}function D(){C==="releases"&&(r.getElementById("focus-release-builder")?.addEventListener("click",()=>{v()}),r.getElementById("focus-node-group-form")?.addEventListener("click",()=>{h.groupMessage=null,h.selectedGroupId||y(),g()}),r.getElementById("release-filter")?.addEventListener("input",i=>{h.filter=i.currentTarget.value,clearTimeout(h._filterTimer),h._filterTimer=setTimeout(()=>{y();let d=r.getElementById("release-filter");if(d){d.focus();let f=Math.min(h.filter.length,d.value.length);d.setSelectionRange(f,f)}},260)}),r.querySelectorAll("[data-release-toggle]").forEach(i=>{i.addEventListener("click",()=>{let d=i.getAttribute("data-release-toggle"),f=r.getElementById(`release-detail-${d}`);if(!f)return;let p=f.hidden;f.hidden=!p,i.textContent=p?"\u6536\u8D77":"\u9010\u8282\u70B9"})}),r.querySelectorAll("[data-release-rollback]").forEach(i=>{i.addEventListener("click",d=>{_(d.currentTarget.dataset.releaseRollback||"")})}),r.getElementById("node-group-create-empty")?.addEventListener("click",()=>{h.selectedGroupId=null,h.groupMessage=null,y(),g()}),r.querySelectorAll("[data-node-group-edit]").forEach(i=>{i.addEventListener("click",d=>{h.selectedGroupId=d.currentTarget.dataset.nodeGroupEdit||null,h.groupMessage=null,y(),g()})}),r.querySelectorAll("[data-node-group-delete]").forEach(i=>{i.addEventListener("click",d=>{T(d.currentTarget.dataset.nodeGroupDelete||"")})}),r.getElementById("node-group-form-reset")?.addEventListener("click",()=>{h.selectedGroupId=null,h.groupMessage=null,y()}),r.getElementById("node-group-delete-current")?.addEventListener("click",()=>{h.selectedGroupId&&T(h.selectedGroupId)}),r.getElementById("node-group-form")?.addEventListener("submit",async i=>{i.preventDefault();let d=i.currentTarget,f=new FormData(d),p={name:String(f.get("name")||"").trim(),type:"static",node_ids:f.getAll("node_ids").map(K=>String(K)),note:String(f.get("note")||"").trim()||null};if(!p.name){ie("\u8BF7\u5148\u586B\u5199\u8282\u70B9\u7EC4\u540D\u79F0\u3002",{tone:"danger"});return}let O=!!h.selectedGroupId,z=O&&e.nodeGroups.find(K=>K.id===h.selectedGroupId)||null;try{let K=O?await m(h.selectedGroupId,p):await n(p);await N(),h.selectedGroupId=K?.id||h.selectedGroupId;let j=z?(Array.isArray(z.node_ids)?z.node_ids:[]).filter(E=>!p.node_ids.includes(E)).length:0,S=j>0&&[...X().values()].find(E=>Array.isArray(E.node_group_ids)&&E.node_group_ids.includes(h.selectedGroupId))||null;S?h.groupMessage={type:"info",text:`\u8282\u70B9\u7EC4\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u5DF2\u79FB\u9664 ${j} \u53F0\u8282\u70B9\uFF0C\u4E14\u8BE5\u7EC4\u4ECD\u88AB\u5F53\u524D\u751F\u6548\u53D1\u5E03 ${S.version||S.id} \u5F15\u7528\uFF1B\u751F\u6548\u62D3\u6251\u4E0E\u8282\u70B9\u7EC4\u4F1A\u4E0D\u4E00\u81F4\uFF0C\u5EFA\u8BAE\u5C3D\u5FEB\u91CD\u65B0\u53D1\u5E03\u3002`}:h.groupMessage={type:"success",text:O?"\u8282\u70B9\u7EC4\u5DF2\u4FDD\u5B58\u3002":"\u8282\u70B9\u7EC4\u5DF2\u521B\u5EFA\u3002"},!O&&K?.id&&(h.selectedGroupId=K.id),y(),g()}catch(K){h.groupMessage={type:"error",text:K instanceof Error?K.message:"\u4FDD\u5B58\u8282\u70B9\u7EC4\u5931\u8D25"},y(),g()}}),r.getElementById("config-release-form")?.addEventListener("submit",async i=>{i.preventDefault();let d=i.currentTarget,f=d.querySelector('button[type="submit"]');if(f?.dataset.submitting==="true")return;let p=new FormData(d),O={title:String(p.get("title")||"").trim(),profile_id:String(p.get("profile_id")||"").trim()||null,access_user_ids:p.getAll("access_user_ids").map(z=>String(z)),node_group_ids:p.getAll("node_group_ids").map(z=>String(z)),note:String(p.get("note")||"").trim()||null,operator:"console"};if(!O.title){ie("\u8BF7\u5148\u586B\u5199\u53D1\u5E03\u6807\u9898\u3002",{tone:"danger"});return}if(!O.profile_id){ie("\u8BF7\u5148\u9009\u62E9\u534F\u8BAE\u6A21\u677F\u3002",{tone:"danger"});return}if(!O.access_user_ids.length){ie("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u63A5\u5165\u7528\u6237\u3002",{tone:"danger"});return}if(!O.node_group_ids.length){ie("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u8282\u70B9\u7EC4\u3002",{tone:"danger"});return}f&&(f.dataset.submitting="true",f.disabled=!0,f.textContent="\u53D1\u5E03\u4E2D...");try{let z=await s(O);await N();let K=O.access_user_ids.length===1?O.access_user_ids[0]:null;h.releaseMessage={type:"success",text:z?.operation?.id?`\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${z.operation.id}`:"\u53D1\u5E03\u5DF2\u521B\u5EFA\uFF0C\u7B49\u5F85\u6267\u884C\u94FE\u8DEF\u8FD4\u56DE\u3002",actionLabel:K?"\u67E5\u770B\u8BA2\u9605":null,href:K?`/access-users.html?user_id=${encodeURIComponent(K)}&share=1`:null},d.reset(),y(),v()}catch(z){h.releaseMessage={type:"error",text:z instanceof Error?z.message:"\u89E6\u53D1\u53D1\u5E03\u5931\u8D25"},y(),v()}finally{f&&(delete f.dataset.submitting,f.disabled=!1,f.textContent="\u7ACB\u5373\u53D1\u5E03")}}))}return{renderReleasesPage:L,setupReleasesPage:D}}var _d=typeof document<"u"?document:null,$d=typeof window<"u"?window:null;function Sd(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function xd(t){return ge(t?.networking?.entry_region,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646"}function wd(t){return[...String(t||"")].reduce((e,s)=>e*31+s.charCodeAt(0)>>>0,7)}function kd(t,e,s=1){if(!Array.isArray(t)||t.length!==2)return null;let n=wd(e),a=n%360*Math.PI/180,r=1.1+(n%5*.24+.2)*s,l=.56+(Math.floor(n/13)%5*.12+.08)*s;return[Number((t[0]+Math.cos(a)*r).toFixed(4)),Number((t[1]+Math.sin(a)*l).toFixed(4))]}function js(t,e,s,n){if(!Number.isFinite(t)||t<=0||!Number.isFinite(e)||e<=0)return s;let a=Math.min(1,t/e);return s+(n-s)*a}function ci(t){let{buildRelayGroups:e,escapeHtml:s=Sd,formatRouteSummary:n,getAccessMode:a,getCountryStats:r,getNodeCountry:l,getNodeDisplayName:$,nodeTable:w,statusClassName:P,statusText:C,documentRef:N=_d,fetchImpl:y=fetch,windowRef:k=$d}=t,I=null,A=null,m=!1,h=!1,R=null,G=null,W=null;function J(D,i){let d=N?.documentElement;return!d||!k?.getComputedStyle?i:k.getComputedStyle(d).getPropertyValue(D).trim()||i}function Y(D,i,d){let f=String(D||"").trim(),p=f.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(p){let z=p[1],K=z.length===3?z.split("").map(U=>U+U).join(""):z,j=parseInt(K.slice(0,2),16),S=parseInt(K.slice(2,4),16),E=parseInt(K.slice(4,6),16);return`rgba(${j}, ${S}, ${E}, ${i})`}let O=f.match(/^rgba?\(([^)]+)\)$/i);if(O){let z=O[1].split(",").slice(0,3).map(K=>K.trim());if(z.length===3)return`rgba(${z.join(", ")}, ${i})`}return d}function Z(){let D=J("--cyan","#0a84ff"),i=J("--yellow","#ff9f0a"),d=J("--green","#30d158"),f="#f2f2f7",p="rgba(235, 235, 245, 0.62)",O="rgba(84, 84, 88, 0.5)";return{theme:"dark",textColor:f,mutedColor:p,tooltipBackground:"rgba(28, 28, 30, 0.96)",tooltipBorder:O,mapAreaColor:"#2c2c2e",mapBorderColor:O,entryColor:D,relayColor:i,countryColor:d,countryBorderColor:"rgba(235, 235, 245, 0.7)",directLineColor:Y(D,.5,"rgba(10, 132, 255, 0.5)"),relayEntryLineColor:Y(i,.76,"rgba(255, 159, 10, 0.76)"),relayCountryLineColor:Y(d,.68,"rgba(48, 209, 88, 0.68)"),entryShadowColor:Y(D,.38,"rgba(10, 132, 255, 0.38)"),relayShadowColor:Y(i,.4,"rgba(255, 159, 10, 0.4)"),countryShadowColor:Y(d,.28,"rgba(48, 209, 88, 0.28)")}}function X(D,i={}){let d=i.limit??6,f=i.compact??!1,{mapped:p,unmappedCount:O}=Nt(r(D)),z=Math.max(...p.map(j=>j.total),1),K=O>0?`<div class="country-list-more">\u53E6\u6709 ${O} \u4E2A\u5730\u57DF\u6807\u7B7E\u672A\u80FD\u8BC6\u522B\u6210\u56FD\u5BB6\uFF0C\u672A\u8BA1\u5165\u843D\u5730\u56FD\u5BB6\u3002</div>`:"";return p.length===0?'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u8282\u70B9\u5730\u57DF\u5206\u5E03\uFF0C\u5148\u5728\u8282\u70B9\u8D44\u4EA7\u91CC\u8865\u5168 region \u6216 country\u3002</div>':f?`
        <div class="country-list">
          ${p.slice(0,d).map((j,S)=>`
            <article class="country-list-row">
              <div class="country-list-rank">TOP ${S+1}</div>
              <div class="country-list-main">
                <div class="country-list-head">
                  <strong>${s(j.country)}</strong>
                  <span>${s(j.code)}</span>
                </div>
                <div class="country-list-meta">\u76F4\u8FDE ${j.direct} \xB7 \u4E2D\u8F6C ${j.relay} \xB7 ${j.providers} \u4E2A\u5382\u5546</div>
                <div class="country-bar compact"><span style="width:${Math.max(18,j.total/z*100)}%"></span></div>
              </div>
              <div class="country-list-total">${j.total}<span> \u53F0</span></div>
            </article>
          `).join("")}
          ${p.length>d?`<div class="country-list-more">\u53E6\u6709 ${p.length-d} \u4E2A\u56FD\u5BB6\u672A\u5C55\u793A\u3002</div>`:""}
          ${K}
        </div>
      `:`
      <div class="country-grid">
        ${p.slice(0,d).map((j,S)=>`
          <article class="country-card ${S===0&&!f?"featured":""}">
            <div class="country-card-head">
              <span class="country-code">${s(j.code)}</span>
              <span class="country-rank">TOP ${S+1}</span>
            </div>
            <div class="country-name">${s(j.country)}</div>
            <div class="country-total">${j.total}<span> \u53F0\u8282\u70B9</span></div>
            <div class="country-split">
              <span>\u76F4\u8FDE ${j.direct}</span>
              <span>\u4E2D\u8F6C ${j.relay}</span>
            </div>
            <div class="country-bar"><span style="width:${Math.max(18,j.total/z*100)}%"></span></div>
            <div class="country-note">${j.providers} \u4E2A\u5382\u5546 / ${j.regions} \u4E2A\u533A\u57DF\u6807\u7B7E</div>
          </article>
        `).join("")}
      </div>
      ${p.length>d?`<div class="country-list-more">\u53E6\u6709 ${p.length-d} \u4E2A\u56FD\u5BB6\u672A\u5C55\u793A\u3002</div>`:""}
      ${K}
    `}function Q(D,i="region",d="-"){return $e(D,{scope:i,style:"compact",fallback:d})}function se(D=[]){let i=e(D),d=D.filter(b=>a(b)!=="relay"),f=new Map,p=new Map,O=new Map,z=new Set,K=[],j=new Map;function S(b){let V=String(b||"").trim();V&&z.add(V)}function E(b){let V=ge(b,{scope:"entry"})||"\u4E2D\u56FD\u5927\u9646",te=`entry:${V}`,ae=f.get(te);if(ae)return ae;let ne=It(V,{scope:"entry"});ne||S(V);let q={key:te,kind:"entry",label:V,code:yt(V,{scope:"entry"}),coord:ne,total:0,direct:0,relay:0};return f.set(te,q),q}function U(b){let V=b.relayNode?.labels?.region||b.relayNode?.labels?.country||b.relayRegionValue||b.members[0]?.networking?.relay_region||null,te=ge(V,{scope:"region"})||V,ae=`relay:${b.key}`,ne=p.get(ae);if(ne)return ne;let q=te?It(te,{scope:"region"}):null;q||S(te||b.relayLabel);let le={key:ae,kind:"relay",label:b.relayLabel,code:te?yt(te,{scope:"region"}):"RL",region:te||"\u672A\u6807\u8BB0\u533A\u57DF",coord:q?kd(q,b.key,1.18):null,total:0,direct:0,relay:0,nodeId:b.relayNode?.id||null};return p.set(ae,le),le}function B(b){let V=ge(b,{scope:"region"})||b||"\u672A\u8BC6\u522B",te=`country:${V}`,ae=O.get(te);if(ae)return ae;let ne=It(V,{scope:"region"});ne||S(V);let q={key:te,kind:"country",label:V,code:yt(V,{scope:"region"}),coord:ne,total:0,direct:0,relay:0};return O.set(te,q),q}for(let b of i){let V=E(b.entryRegion),te=U(b);V.total+=b.members.length,V.relay+=b.members.length,te.total+=b.members.length,te.relay+=b.members.length,V.coord&&te.coord&&K.push({type:"relay-entry",weight:b.members.length,fromLabel:V.label,toLabel:te.label,fromCoord:V.coord,toCoord:te.coord,count:b.members.length});let ae=new Map;for(let ne of b.members){let q=l(ne);ae.set(q,(ae.get(q)||0)+1)}for(let[ne,q]of ae){let le=B(ne);le.total+=q,le.relay+=q,te.coord&&le.coord&&K.push({type:"relay-country",weight:q,fromLabel:te.label,toLabel:le.label,fromCoord:te.coord,toCoord:le.coord,count:q,nodeId:te.nodeId})}}for(let b of d){let V=xd(b),te=l(b),ae=E(V),ne=B(te);ae.total+=1,ae.direct+=1,ne.total+=1,ne.direct+=1;let q=`${ae.key}:${ne.key}`,le=j.get(q)||{type:"direct",weight:0,fromLabel:ae.label,toLabel:ne.label,fromCoord:ae.coord,toCoord:ne.coord,count:0};le.weight+=1,le.count+=1,j.set(q,le)}for(let b of j.values())b.fromCoord&&b.toCoord&&K.push(b);return{relayGroups:i,entryPoints:[...f.values()],relayPoints:[...p.values()],countryPoints:[...O.values()],lines:K,unresolvedLabels:[...z]}}function F(D,i={}){let d=Math.max(...D.map(O=>O.weight),1),f=i.color||"rgba(125, 211, 252, 0.66)",p=i.lineType||"solid";return D.map(O=>({coords:[O.fromCoord,O.toCoord],value:O.weight,meta:O,lineStyle:{color:f,width:Number(js(O.weight,d,1.2,4.4).toFixed(2)),type:p,opacity:i.opacity??.74,curveness:i.curveness??.22}}))}function x(D){return D.filter(i=>Array.isArray(i.coord)).map(i=>({name:i.label,value:[...i.coord,i.total],meta:i}))}function M(D){let i=D?.data?.meta;if(!i)return"";if(i.type){let p=i.type==="direct"?"\u76F4\u8FDE\u94FE\u8DEF":i.type==="relay-entry"?"\u5165\u53E3\u5230\u4E2D\u8F6C":"\u4E2D\u8F6C\u5230\u843D\u5730";return`
        <div class="route-tooltip">
          <div class="route-tooltip-title">${s(p)}</div>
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
    `}function u(D){let i=D.lines.filter(j=>j.type==="relay-entry"),d=D.lines.filter(j=>j.type==="relay-country"),f=D.lines.filter(j=>j.type==="direct"),p=Math.max(...D.entryPoints.map(j=>j.total),1),O=Math.max(...D.relayPoints.map(j=>j.total),1),z=Math.max(...D.countryPoints.map(j=>j.total),1),K=Z();return{backgroundColor:"transparent",animationDuration:700,animationDurationUpdate:400,tooltip:{trigger:"item",confine:!0,borderWidth:1,borderColor:K.tooltipBorder,backgroundColor:K.tooltipBackground,textStyle:{color:K.textColor,fontSize:12},formatter:M},geo:{map:"airport-world",roam:!0,center:[96,28],zoom:1.12,scaleLimit:{min:1,max:5},silent:!0,itemStyle:{areaColor:K.mapAreaColor,borderColor:K.mapBorderColor,borderWidth:.8},emphasis:{disabled:!0}},series:[{name:"\u76F4\u8FDE\u94FE\u8DEF",type:"lines",coordinateSystem:"geo",zlevel:1,effect:{show:!1},data:F(f,{color:K.directLineColor,lineType:"dashed",opacity:.48,curveness:.16})},{name:"\u5165\u53E3\u5230\u4E2D\u8F6C",type:"lines",coordinateSystem:"geo",zlevel:2,effect:{show:i.length>0,constantSpeed:30,trailLength:.2,symbol:"circle",symbolSize:5,color:K.relayColor},data:F(i,{color:K.relayEntryLineColor,curveness:.24})},{name:"\u4E2D\u8F6C\u5230\u843D\u5730",type:"lines",coordinateSystem:"geo",zlevel:2,effect:{show:d.length>0,constantSpeed:34,trailLength:.22,symbol:"circle",symbolSize:5,color:K.countryColor},data:F(d,{color:K.relayCountryLineColor,curveness:.24})},{name:"\u5165\u53E3\u533A\u57DF",type:"effectScatter",coordinateSystem:"geo",zlevel:4,rippleEffect:{scale:3.2,brushType:"stroke"},itemStyle:{color:K.entryColor,shadowBlur:18,shadowColor:K.entryShadowColor},symbolSize(j){return js(Number(j?.[2]||0),p,8,18)},data:x(D.entryPoints)},{name:"\u4E2D\u8F6C\u8282\u70B9",type:"effectScatter",coordinateSystem:"geo",zlevel:5,rippleEffect:{scale:2.6,brushType:"stroke"},itemStyle:{color:K.relayColor,shadowBlur:18,shadowColor:K.relayShadowColor},symbolSize(j){return js(Number(j?.[2]||0),O,10,20)},data:x(D.relayPoints)},{name:"\u843D\u5730\u56FD\u5BB6",type:"scatter",coordinateSystem:"geo",zlevel:3,itemStyle:{color:K.countryColor,borderColor:K.countryBorderColor,borderWidth:1.2,shadowBlur:12,shadowColor:K.countryShadowColor},symbolSize(j){return js(Number(j?.[2]||0),z,7,16)},data:x(D.countryPoints)}]}}async function o(){let D=k.echarts;return D?typeof D.getMap=="function"&&D.getMap("airport-world")?D:(W||(W=y("/vendor/echarts/world.json").then(i=>{if(!i.ok)throw new Error(`world-map-http-${i.status}`);return i.json()}).then(i=>(D.registerMap("airport-world",i),D))),W):null}function c(D){return D.unresolvedLabels.length===0?`
        <div class="route-map-callout is-success">
          <strong>\u5750\u6807\u5DF2\u5C31\u7EEA</strong>
          <span>\u5F53\u524D\u5165\u53E3\u533A\u57DF\u3001\u4E2D\u8F6C\u533A\u57DF\u548C\u843D\u5730\u56FD\u5BB6\u90FD\u80FD\u843D\u5230\u4E16\u754C\u5730\u56FE\u4E0A\u3002</span>
        </div>
      `:`
      <div class="route-map-callout is-warning">
        <strong>\u90E8\u5206\u6807\u7B7E\u6682\u672A\u843D\u56FE</strong>
        <span>${s(D.unresolvedLabels.slice(0,4).join(" / "))}${D.unresolvedLabels.length>4?" ...":""}</span>
      </div>
    `}function v(D){let i=se(D),d=i.lines.filter(E=>E.type==="relay-entry").length,f=i.lines.filter(E=>E.type==="relay-country").length,p=i.lines.filter(E=>E.type==="direct").length,{mapped:O,unmappedCount:z}=Nt(r(D)),K=[...i.entryPoints].sort((E,U)=>U.total-E.total),j=5,S=Math.max(0,K.length-j);return`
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
            <span class="route-map-badge is-country">\u843D\u5730\u56FD\u5BB6 ${O.length}</span>
            ${z>0?`<span class="route-map-badge is-unmapped">\u672A\u8BC6\u522B\u5730\u57DF ${z}</span>`:""}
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
                <strong>${p}</strong>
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
                ${i.entryPoints.length>0?K.slice(0,j).map(E=>`
                          <div class="event">
                            <strong>${s(Q(E.label,"entry"))}</strong>
                            <p>\u603B\u94FE\u8DEF ${E.total} \xB7 \u76F4\u8FDE ${E.direct} \xB7 \u4E2D\u8F6C ${E.relay}</p>
                          </div>
                        `).join(""):'<div class="event"><strong>\u6682\u65E0\u5165\u53E3\u533A\u57DF\u6570\u636E</strong><p>\u5F55\u5165\u7ECF\u4E2D\u8F6C\u8282\u70B9\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u7EDF\u8BA1\u4E0D\u540C\u5165\u53E3\u533A\u57DF\u7684\u5206\u5E03\u3002</p></div>'}
              </div>
              ${S>0?`<div class="country-list-more">\u53E6\u6709 ${S} \u4E2A\u5165\u53E3\u533A\u57DF\u672A\u5C55\u793A\u3002</div>`:""}
            </section>
            <section class="route-map-sidecard">
              <header>
                <span>\u843D\u5730\u5206\u5E03</span>
                <strong>\u56FD\u5BB6\u5BC6\u5EA6</strong>
              </header>
              ${X(D,{limit:5,compact:!0})}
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
    `}function g(){!I||!A||typeof I.isDisposed=="function"&&I.isDisposed()||(I.setOption(u(A),!0),I.resize())}function T(){if(G!==null)return;let D=()=>{G=null,g()};if(k?.requestAnimationFrame){G=k.requestAnimationFrame(D);return}G=k?.setTimeout?.(D,0)??null,G===null&&D()}function _(){if(h)return;let D=()=>{T()};k?.addEventListener?.("themechange",D),N?.addEventListener?.("themechange",D),!R&&k?.MutationObserver&&N?.documentElement&&(R=new k.MutationObserver(i=>{i.some(d=>d.attributeName==="data-theme")&&T()}),R.observe(N.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),h=!0}async function H(D=[]){if(!N||!k)return;let i=N.getElementById("routes-world-map");if(i){if(!k.echarts){i.innerHTML='<div class="route-map-inline-error">ECharts \u8D44\u6E90\u672A\u52A0\u8F7D\uFF0C\u5168\u7403\u94FE\u8DEF\u56FE\u6682\u65F6\u4E0D\u53EF\u7528\u3002</div>';return}try{let d=await o();if(!d){i.innerHTML='<div class="route-map-inline-error">ECharts \u521D\u59CB\u5316\u5931\u8D25\uFF0C\u65E0\u6CD5\u521B\u5EFA\u5168\u7403\u94FE\u8DEF\u56FE\u3002</div>';return}let f=se(D);I&&I.dispose(),A=f,I=d.init(i,null,{renderer:"canvas"}),I.setOption(u(f),!0),I.off("click"),I.on("click",p=>{let O=p?.data?.meta;O?.nodeId&&(k.location.href=`/node.html?id=${encodeURIComponent(O.nodeId)}`)}),m||(k.addEventListener("resize",()=>{I?.resize()}),m=!0),_()}catch(d){console.error("[routes] failed to initialize world map",d),i.innerHTML='<div class="route-map-inline-error">\u4E16\u754C\u5730\u56FE\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0\u91CD\u8BD5\u3002</div>'}}}function L(D){let i=D.filter(j=>a(j)==="relay"),d=D.filter(j=>a(j)!=="relay"),f=e(D),{mapped:p,unmappedCount:O}=Nt(r(D)),z=f.length?f.map(j=>`
            <article class="route-card">
              <div class="panel-title">
                <div>
                  <div class="route-caption">\u5165\u53E3 ${Q(j.entryRegion,"entry")}</div>
                  <h3>${s(j.relayLabel)}</h3>
                  <p>${s(j.relayRegion||"-")} \xB7 \u627F\u8F7D ${j.members.length} \u53F0\u843D\u5730\u8282\u70B9</p>
                </div>
                <div class="provider-pill">${j.relayNode?"\u5DF2\u7ED1\u5B9A\u8282\u70B9":"\u4EC5\u8BB0\u5F55\u6807\u7B7E"}</div>
              </div>
              <div class="route-flow">
                <span class="route-node route-entry">${s(Q(j.entryRegion,"entry"))}</span>
                <span class="route-arrow">\u2192</span>
                <span class="route-node route-relay">${s(j.relayLabel)}</span>
                <span class="route-arrow">\u2192</span>
                <span class="route-node route-exit">\u843D\u5730\u8282\u70B9\u96C6\u7FA4</span>
              </div>
              <div class="route-members">
                ${j.members.map(S=>`
                    <a class="route-member" href="/node.html?id=${S.id}">
                      <div class="route-member-meta">
                        <strong>${s($(S))}</strong>
                        <span>${s(S.labels?.provider||"\u672A\u6807\u8BB0")} / ${s(Q(S.labels?.region,"region"))}</span>
                      </div>
                      <div class="route-member-extra">
                        <span class="${P(S.status)}">${C(S.status)}</span>
                        <span class="tiny">${s(S.networking?.route_note||n(S,D))}</span>
                      </div>
                    </a>
                  `).join("")}
              </div>
            </article>
          `).join(""):'<div class="empty">\u5F53\u524D\u8FD8\u6CA1\u6709\u914D\u7F6E\u201C\u7ECF\u4E2D\u8F6C\u201D\u7684\u8282\u70B9\u3002\u540E\u9762\u4F60\u5F55\u5165\u9999\u6E2F\u4E2D\u8F6C\u673A\u548C\u843D\u5730\u673A\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u5F62\u6210\u62D3\u6251\u89C6\u56FE\u3002</div>',K=i.filter(j=>!j.networking?.relay_node_id&&!j.networking?.relay_label).length;return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7ECF\u4E2D\u8F6C\u8282\u70B9</div><div class="stat-value">${i.length}</div><div class="stat-foot">\u9700\u8981\u5148\u8D70\u5165\u53E3\u673A\u6216\u9999\u6E2F\u4E2D\u8F6C\u673A\uFF0C\u518D\u8FDB\u5165\u843D\u5730\u8282\u70B9\u7684\u673A\u5668\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u76F4\u8FDE\u8282\u70B9</div><div class="stat-value">${d.length}</div><div class="stat-foot">\u53EF\u76F4\u63A5\u4ECE\u5165\u53E3\u533A\u57DF\u5230\u8FBE\uFF0C\u4E0D\u4F9D\u8D56\u4E2D\u8F6C\u8DF3\u677F\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u4E2D\u8F6C\u5206\u7EC4</div><div class="stat-value">${f.length}</div><div class="stat-foot">\u6309\u4E2D\u8F6C\u673A\u5F52\u5E76\u540E\u7684\u94FE\u8DEF\u7EC4\uFF0C\u4FBF\u4E8E\u89C2\u5BDF\u5355\u70B9\u4F9D\u8D56\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F85\u8865\u5173\u7CFB</div><div class="stat-value">${K}</div><div class="stat-foot">\u5DF2\u6807\u6210\u7ECF\u4E2D\u8F6C\uFF0C\u4F46\u8FD8\u6CA1\u6709\u586B\u5199\u660E\u786E\u4E2D\u8F6C\u673A\u7684\u8282\u70B9\u3002</div></div></article>
      </section>
      <section class="panel fade-up routes-map-panel">
        <div class="panel-body">
          ${v(D)}
        </div>
      </section>
      <section class="panel fade-up" style="margin-top:18px;">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u4E2D\u8F6C\u94FE\u8DEF\u5206\u7EC4</h3>
              <p>\u6309\u4E2D\u8F6C\u673A\u805A\u5408\uFF0C\u628A\u201C\u5165\u53E3\u533A\u57DF -> \u4E2D\u8F6C\u673A -> \u843D\u5730\u8282\u70B9\u201D\u7684\u5173\u7CFB\u62C6\u5F00\u7EC6\u770B\u3002</p>
            </div>
            <div class="provider-pill">\u843D\u5730\u56FD\u5BB6 ${p.length} \u4E2A${O>0?` \xB7 \u672A\u8BC6\u522B ${O} \u4E2A`:""}</div>
          </div>
          <div class="route-topology">${z}</div>
        </div>
      </section>
      <section class="grid fade-up" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));margin-top:18px;">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u7ECF\u4E2D\u8F6C\u8282\u70B9\u5217\u8868</h3><p>\u4E0A\u6E38\u94FE\u8DEF\u5173\u7CFB\u89C1\u4E0A\u65B9"\u4E2D\u8F6C\u94FE\u8DEF\u5206\u7EC4"\uFF0C\u6216\u60AC\u6D6E\u5728"\u5F52\u5C5E\u4E0E\u63A5\u5165"\u5355\u5143\u683C\u67E5\u770B\u94FE\u8DEF\u6458\u8981\u3002</p></div></div>
            ${i.length>0?w(i):'<div class="empty">\u5F53\u524D\u6CA1\u6709\u7ECF\u4E2D\u8F6C\u8282\u70B9\u3002</div>'}
          </div>
        </article>
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u76F4\u8FDE\u8282\u70B9\u5217\u8868</h3><p>\u53EF\u76F4\u63A5\u63D0\u4F9B\u63A5\u5165\u80FD\u529B\u7684\u8282\u70B9\uFF0C\u94FE\u8DEF\u4FE1\u606F\u89C1"\u5F52\u5C5E\u4E0E\u63A5\u5165"\u5355\u5143\u683C\u60AC\u6D6E\u9762\u677F\u3002</p></div></div>
            ${d.length>0?w(d):'<div class="empty">\u5F53\u524D\u6CA1\u6709\u76F4\u8FDE\u8282\u70B9\u3002</div>'}
          </div>
        </article>
      </section>
    `}return{renderCountryDistribution:X,renderRouteGraph:v,renderRoutesPage:L,setupRoutesPage:H}}function Td(){return{name:"",category:"baseline",status:"active",script_name:"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F",script_body:`#!/bin/sh
set -eu

echo "hello from system template"`,tags:"",node_group_ids:[],note:""}}function Fs(){return{title:"",template_id:"",node_group_ids:[],node_ids:[],note:""}}function Cd(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function qs(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function ui(t){let{appState:e,applySystemTemplate:s,createSystemTemplate:n,deleteSystemTemplate:a,documentRef:r,escapeHtml:l,formatDateTime:$,formatRelativeTime:w,page:P,refreshRuntimeData:C,renderCurrentContent:N,statusClassName:y,statusText:k,updateSystemTemplate:I,windowRef:A}=t,m={filter:"",selectedId:null,message:null,applyMessage:null,applyDraft:Fs(),queryHydrated:!1};function h(){return e.systemTemplates.find(u=>u.id===m.selectedId)||null}function R(u){return u?{name:String(u.name||""),category:String(u.category||"baseline"),status:String(u.status||"active"),script_name:String(u.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F"),script_body:String(u.script_body||""),tags:qs(u.tags),node_group_ids:Array.isArray(u.node_group_ids)?u.node_group_ids:[],note:String(u.note||"")}:Td()}function G(u){return e.systemTemplates.find(o=>o.id===u)?.name||u||"\u672A\u9009\u62E9\u6A21\u677F"}function W(u){let o=e.nodes.find(c=>c.id===u);return o?.facts?.hostname||o?.name||o?.id||u}function J(){if(m.queryHydrated)return!1;m.queryHydrated=!0;let u=new URLSearchParams(A.location.search),o=String(u.get("node_id")||"").trim(),c=String(u.get("template_id")||"").trim(),v=!1;return o&&e.nodes.some(g=>g.id===o)&&(m.applyDraft={...m.applyDraft,node_ids:[o],node_group_ids:[]},m.applyMessage={type:"success",text:`\u5DF2\u4ECE\u8282\u70B9\u8BE6\u60C5\u5E26\u5165\u76EE\u6807\u8282\u70B9\uFF1A${W(o)}`},v=!0),c&&e.systemTemplates.some(g=>g.id===c)&&(m.applyDraft={...m.applyDraft,template_id:c},v=!0),v}function Y(u=[]){return u.length?`
      <div class="ops-chip-list">
        ${u.map(o=>{let c=e.nodeGroups.find(v=>v.id===o);return`<span class="pill">${l(c?.name||o)}</span>`}).join("")}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u9ED8\u8BA4\u8282\u70B9\u7EC4</span>'}function Z(u){let o=Array.isArray(u.node_group_ids)?u.node_group_ids.length:0,c=Array.isArray(u.node_ids)?u.node_ids.length:0;return`${o} \u4E2A\u8282\u70B9\u7EC4 / ${c} \u53F0\u8282\u70B9`}function X(){let u=m.filter.trim().toLowerCase();return u?e.systemTemplates.filter(o=>[o.id,o.name,o.category,o.script_name,o.note,qs(o.tags)].join(" ").toLowerCase().includes(u)):e.systemTemplates}function Q(){r.getElementById("system-template-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function se(){r.getElementById("system-template-apply-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}async function F(u){if(!u)return;let o=e.systemTemplates.find(v=>v.id===u);if(!(!o||!await Se({title:"\u5220\u9664\u7CFB\u7EDF\u6A21\u677F",message:`\u786E\u8BA4\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\u201C${o.name||o.id}\u201D\u5417\uFF1F`,danger:!0})))try{await a(u),m.selectedId=m.selectedId===u?null:m.selectedId,m.message={type:"success",text:`\u5DF2\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\uFF1A${o.name||o.id}`},m.applyDraft.template_id===u&&(m.applyDraft=Fs()),await C(),N()}catch(v){m.message={type:"error",text:v instanceof Error?v.message:"\u5220\u9664\u7CFB\u7EDF\u6A21\u677F\u5931\u8D25"},N()}}function x(){let u=h(),o=R(u),c=X(),v=e.systemTemplates.filter(d=>d.status==="active").length,g=e.systemTemplates.filter(d=>Array.isArray(d.node_group_ids)&&d.node_group_ids.length>0).length,T=e.systemTemplateReleases.slice(0,8),_=Array.isArray(u?.node_group_ids)?u.node_group_ids.length:0,H=qs(u?.tags)||"\u672A\u6253\u6807\u7B7E",L=String(u?.script_body||"").split(/\r?\n/).filter(d=>d.trim()).length,D=c.length?c.map(d=>{let f=String(d.script_body||"").split(/\r?\n/).filter(p=>p.trim()).length;return`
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
                <td><span class="${y(d.status)}">${k(d.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${w(d.updated_at||d.created_at)}</strong>
                    <span class="tiny">${$(d.updated_at||d.created_at)}</span>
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
      `,i=T.length?T.map(d=>`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${l(d.title||d.id)}</strong>
                  <span class="tiny">${l(d.template_name||G(d.template_id))} \xB7 ${l(Z(d))}</span>
                  <span class="tiny">${l(`${Number(d.summary?.apply_summary?.success||0)} / ${Number(d.summary?.apply_summary?.total||0)}`)} \xB7 ${$(d.created_at)}</span>
                </div>
                <div class="ops-table-actions">
                  <span class="${y(d.status)}">${k(d.status)}</span>
                  ${d.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(d.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                </div>
              </article>
            `).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u8BB0\u5F55\u3002</div>';return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7CFB\u7EDF\u6A21\u677F</div><div class="stat-value">${e.systemTemplates.length}</div><div class="stat-foot">\u6C89\u6DC0\u6807\u51C6\u521D\u59CB\u5316\u3001\u7CFB\u7EDF\u57FA\u7EBF\u548C\u6279\u91CF\u8FD0\u7EF4\u811A\u672C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${v}</div><div class="stat-foot">\u53EF\u76F4\u63A5\u53C2\u4E0E\u4E0B\u53D1\u7684\u811A\u672C\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9ED8\u8BA4\u8303\u56F4</div><div class="stat-value">${g}</div><div class="stat-foot">\u5DF2\u7ECF\u9884\u7ED1\u5B9A\u8282\u70B9\u7EC4\u7684\u6A21\u677F\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u6700\u8FD1\u4E0B\u53D1</div><div class="stat-value">${T.length}</div><div class="stat-foot">\u6700\u8FD1 8 \u6B21\u6A21\u677F\u6267\u884C\u8BB0\u5F55\uFF0C\u53EF\u56DE\u770B\u7EC8\u7AEF\u56DE\u663E\u3002</div></div></article>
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
                <tbody>${D}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack ops-control-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${u?"\u5F53\u524D\u6A21\u677F":"\u684C\u9762\u5DE5\u4F5C\u6D41"}</h3>
                  <p>${u?"\u5148\u786E\u8BA4\u6A21\u677F\u8BED\u4E49\u548C\u9ED8\u8BA4\u8303\u56F4\uFF0C\u518D\u8FDB\u5165\u7F16\u8F91\u6216\u4E0B\u53D1\u3002":"\u5148\u4ECE\u6A21\u677F\u5217\u8868\u91CC\u9009\u4E2D\u4E00\u4E2A\u811A\u672C\uFF0C\u6216\u8005\u76F4\u63A5\u65B0\u5EFA\u7A7A\u767D\u6A21\u677F\u3002"} </p>
                </div>
              </div>
              ${u?`
                    <div class="ops-focus-summary">
                      <div class="ops-focus-strip">
                        <span class="eyebrow">\u5F53\u524D\u6A21\u677F</span>
                        <strong>${l(u.name||u.id)}</strong>
                        <p class="tiny">${l(u.script_name||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F")} / ${l(u.category||"baseline")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>\u72B6\u6001</span><strong>${k(u.status)}</strong></div>
                        <div class="kv-row"><span>\u9ED8\u8BA4\u8303\u56F4</span><strong>${l(String(_))} \u4E2A\u8282\u70B9\u7EC4</strong></div>
                        <div class="kv-row"><span>\u6807\u7B7E</span><strong>${l(H)}</strong></div>
                        <div class="kv-row"><span>\u811A\u672C\u957F\u5EA6</span><strong>${l(String(L||0))} \u884C</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u628A\u6A21\u677F\u8BED\u4E49\u62C6\u6E05\u695A</strong><p>\u521D\u59CB\u5316\u3001\u57FA\u7EBF\u3001\u52A0\u56FA\u3001\u81EA\u5B9A\u4E49\u811A\u672C\u5206\u5F00\u7EF4\u62A4\uFF0C\u540E\u7EED\u624D\u80FD\u7A33\u5B9A\u590D\u7528\u3002</p></div>
                      <div class="event"><strong>\u4E0B\u53D1\u524D\u786E\u8BA4\u9ED8\u8BA4\u8303\u56F4</strong><p>\u628A\u8282\u70B9\u7EC4\u7ED1\u5B9A\u5230\u6A21\u677F\u4E0A\uFF0C\u771F\u6B63\u6267\u884C\u65F6\u5C31\u4E0D\u9700\u8981\u91CD\u590D\u505A\u5927\u91CF\u52FE\u9009\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-system-template-form">${u?"\u7F16\u8F91\u5F53\u524D\u6A21\u677F":"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F"}</button>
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
                <h3>${u?"\u7F16\u8F91\u7CFB\u7EDF\u6A21\u677F":"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F"}</h3>
                <p>${u?"\u4FEE\u6539\u540E\u53EF\u518D\u6B21\u4E0B\u53D1\u8986\u76D6\u5230\u8282\u70B9\u3002":"\u5EFA\u8BAE\u5148\u628A Alpine \u521D\u59CB\u5316\u548C\u5E38\u7528\u786C\u5316\u52A8\u4F5C\u6C89\u6DC0\u6210\u6A21\u677F\u3002"} </p>
              </div>
              ${u?`<span class="pill mono">${l(u.id)}</span>`:""}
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
                <button class="button primary" type="submit">${u?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u6A21\u677F"}</button>
                <button class="button" type="button" id="system-template-form-reset">\u91CD\u7F6E</button>
                ${u?'<button class="button ghost" type="button" id="system-template-delete-current">\u5220\u9664\u5F53\u524D\u6A21\u677F</button>':""}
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
    `}function M(){if(P==="system-templates"){if(J()){N(),se();return}r.getElementById("focus-system-template-form")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,N(),Q()}),r.getElementById("focus-system-template-apply")?.addEventListener("click",()=>{m.applyMessage=null,N(),se()}),r.getElementById("system-template-filter")?.addEventListener("input",u=>{m.filter=u.currentTarget.value,N()}),r.getElementById("system-template-create-empty")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,N(),Q()}),r.getElementById("system-template-form-reset")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,N()}),r.getElementById("system-template-script-check")?.addEventListener("click",()=>{let u=r.getElementById("system-template-script-body")?.value||"",o=r.getElementById("system-template-script-check-output");if(!o)return;let c=String(u).trim(),v=[],g=[];c?(/^#!/.test(c)||g.push("\u7F3A\u5C11 shebang \u884C\uFF0C\u4E0B\u53D1\u65F6\u4F1A\u81EA\u52A8\u4EE5 #!/bin/sh \u5F00\u5934\u3002"),c.split(`
`).length<2&&g.push("\u811A\u672C\u53EA\u6709\u4E00\u884C\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u5B8C\u6574\u3002"),/\r\n/.test(u)&&g.push("\u5305\u542B CRLF \u6362\u884C\uFF0C\u5EFA\u8BAE\u7EDF\u4E00\u4E3A LF\u3002"),(c.includes("replace_me")||c.includes("PANEL_TOKEN="))&&v.push("\u811A\u672C\u91CC\u4ECD\u5305\u542B replace_me / PANEL_TOKEN \u5360\u4F4D\u7B26\uFF0C\u4E0B\u53D1\u5230\u771F\u5B9E\u8282\u70B9\u524D\u5FC5\u987B\u66FF\u6362\u3002")):v.push("\u811A\u672C\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u4FDD\u5B58\u524D\u9700\u8981\u586B\u5199\u3002");let T=[`\u68C0\u67E5\u7ED3\u679C\uFF1A\u5171 ${c?c.split(`
`).length:0} \u884C`];v.length?(T.push(`\u53D1\u73B0 ${v.length} \u4E2A\u95EE\u9898\uFF1A`),v.forEach(_=>T.push(`- ${_}`))):T.push("\u672A\u53D1\u73B0\u660E\u663E\u95EE\u9898\u3002"),g.forEach(_=>T.push(`- \u63D0\u793A\uFF1A${_}`)),o.textContent=T.join(`
`),o.classList.toggle("is-error",v.length>0),o.hidden=!1}),r.querySelectorAll("[data-system-template-edit]").forEach(u=>{u.addEventListener("click",o=>{let c=o.currentTarget.dataset.systemTemplateEdit||null;m.selectedId=c,m.message=null,c&&(m.applyDraft={...m.applyDraft,template_id:c}),N(),Q()})}),r.querySelectorAll("[data-system-template-delete]").forEach(u=>{u.addEventListener("click",o=>{F(o.currentTarget.dataset.systemTemplateDelete||"")})}),r.getElementById("system-template-delete-current")?.addEventListener("click",()=>{m.selectedId&&F(m.selectedId)}),r.getElementById("system-template-form")?.addEventListener("submit",async u=>{u.preventDefault();let o=u.currentTarget,c=o.querySelector('button[type="submit"]');if(c?.dataset.submitting==="true")return;let v=new FormData(o),g={name:String(v.get("name")||"").trim(),category:String(v.get("category")||"baseline").trim()||"baseline",status:String(v.get("status")||"active").trim()||"active",script_name:String(v.get("script_name")||"").trim()||"\u8FD0\u884C\u7CFB\u7EDF\u6A21\u677F",script_body:String(v.get("script_body")||"").trim(),tags:Cd(v.get("tags")),node_group_ids:v.getAll("node_group_ids").map(_=>String(_)),note:String(v.get("note")||"").trim()||null};if(!g.name){ie("\u8BF7\u5148\u586B\u5199\u7CFB\u7EDF\u6A21\u677F\u540D\u79F0\u3002",{tone:"warn"});return}if(!g.script_body){ie("\u8BF7\u5148\u586B\u5199\u811A\u672C\u5185\u5BB9\u3002",{tone:"warn"});return}let T=!!m.selectedId;c&&(c.dataset.submitting="true",c.disabled=!0,c.textContent="\u4FDD\u5B58\u4E2D...");try{let _=T?await I(m.selectedId,g):await n(g);m.message={type:"success",text:T?"\u7CFB\u7EDF\u6A21\u677F\u5DF2\u4FDD\u5B58\u3002":"\u7CFB\u7EDF\u6A21\u677F\u5DF2\u521B\u5EFA\u3002"},await C(),_?.id&&(m.selectedId=_.id,m.applyDraft={...m.applyDraft,template_id:m.applyDraft.template_id||_.id}),N(),Q()}catch(_){m.message={type:"error",text:_ instanceof Error?_.message:"\u4FDD\u5B58\u7CFB\u7EDF\u6A21\u677F\u5931\u8D25"},N(),Q()}finally{c&&(delete c.dataset.submitting,c.disabled=!1,c.textContent=T?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u6A21\u677F")}}),r.getElementById("system-template-apply-title")?.addEventListener("input",u=>{m.applyDraft={...m.applyDraft,title:u.currentTarget.value}}),r.getElementById("system-template-apply-template")?.addEventListener("change",u=>{m.applyDraft={...m.applyDraft,template_id:u.currentTarget.value}}),r.getElementById("system-template-apply-note")?.addEventListener("input",u=>{m.applyDraft={...m.applyDraft,note:u.currentTarget.value}}),r.querySelectorAll("[data-system-template-apply-group]").forEach(u=>{u.addEventListener("change",o=>{let c=o.currentTarget.value;m.applyDraft={...m.applyDraft,node_group_ids:o.currentTarget.checked?[...new Set([...m.applyDraft.node_group_ids,c])]:m.applyDraft.node_group_ids.filter(v=>v!==c)}})}),r.querySelectorAll("[data-system-template-apply-node]").forEach(u=>{u.addEventListener("change",o=>{let c=o.currentTarget.value;m.applyDraft={...m.applyDraft,node_ids:o.currentTarget.checked?[...new Set([...m.applyDraft.node_ids,c])]:m.applyDraft.node_ids.filter(v=>v!==c)}})}),r.getElementById("system-template-apply-reset")?.addEventListener("click",()=>{m.applyDraft=Fs(),m.applyMessage=null,N(),se()}),r.getElementById("system-template-apply-form")?.addEventListener("submit",async u=>{u.preventDefault();let c=u.currentTarget.querySelector('button[type="submit"]');if(c?.dataset.submitting==="true")return;let v={title:m.applyDraft.title.trim()||null,template_id:m.applyDraft.template_id,node_group_ids:m.applyDraft.node_group_ids,node_ids:m.applyDraft.node_ids,note:m.applyDraft.note.trim()||null};if(!v.template_id){ie("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u7CFB\u7EDF\u6A21\u677F\u3002",{tone:"warn"});return}c&&(c.dataset.submitting="true",c.disabled=!0,c.textContent="\u4E0B\u53D1\u4E2D...");try{let g=await s(v);m.applyMessage={type:"success",text:g?.operation?.id?`\u7CFB\u7EDF\u6A21\u677F\u5DF2\u5F00\u59CB\u4E0B\u53D1\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${g.operation.id}`:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u4EFB\u52A1\u5DF2\u521B\u5EFA\u3002"},m.applyDraft={...Fs(),template_id:v.template_id},await C(),N(),se()}catch(g){m.applyMessage={type:"error",text:g instanceof Error?g.message:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1\u5931\u8D25"},N(),se()}finally{c&&(delete c.dataset.submitting,c.disabled=!1,c.textContent="\u5F00\u59CB\u4E0B\u53D1")}})}}return{renderSystemTemplatesPage:x,setupSystemTemplatesPage:M}}function Ed(){return{name:"",username:"",uid:"",groups:"",sudo_enabled:!1,shell:"/bin/sh",home_dir:"",ssh_authorized_keys:"",status:"active",node_group_ids:[],note:""}}function ua(){return{title:"",system_user_ids:[],node_group_ids:[],node_ids:[],note:""}}function Id(t){return[...new Set(String(t||"").split(",").map(e=>e.trim()).filter(Boolean))]}function Ld(t){return[...new Set(String(t||"").split(/\r?\n/).map(e=>e.trim()).filter(Boolean))]}function zs(t){return Array.isArray(t)?t.filter(Boolean).join(", "):""}function pi(t){return Array.isArray(t)?t.filter(Boolean).join(`
`):""}function mi(t){let{appState:e,applySystemUsers:s,createSystemUser:n,deleteSystemUser:a,documentRef:r,escapeHtml:l,formatDateTime:$,formatRelativeTime:w,page:P,refreshRuntimeData:C,renderCurrentContent:N,statusClassName:y,statusText:k,updateSystemUser:I,windowRef:A}=t,m={filter:"",selectedId:null,message:null,applyMessage:null,applyDraft:ua()};function h(){return e.systemUsers.find(o=>o.id===m.selectedId)||null}function R(o){return o?{name:String(o.name||""),username:String(o.username||""),uid:Number.isInteger(o.uid)?String(o.uid):"",groups:zs(o.groups),sudo_enabled:!!o.sudo_enabled,shell:String(o.shell||"/bin/sh"),home_dir:String(o.home_dir||""),ssh_authorized_keys:pi(o.ssh_authorized_keys),status:String(o.status||"active"),node_group_ids:Array.isArray(o.node_group_ids)?o.node_group_ids:[],note:String(o.note||"")}:Ed()}function G(){let o=m.filter.trim().toLowerCase();return o?e.systemUsers.filter(c=>[c.id,c.name,c.username,zs(c.groups),pi(c.ssh_authorized_keys),c.note].join(" ").toLowerCase().includes(o)):e.systemUsers}function W(o){return e.nodeGroups.find(c=>c.id===o)?.name||o}function J(o){let c=e.nodes.find(v=>v.id===o);return c?.facts?.hostname||c?.name||c?.id||o}function Y(o=[]){return o.length?`
      <div class="ops-chip-list">
        ${o.slice(0,3).map(c=>`<span class="pill">${l(W(c))}</span>`).join("")}
        ${o.length>3?`<span class="pill">+${o.length-3}</span>`:""}
      </div>
    `:'<span class="tiny">\u672A\u7ED1\u5B9A\u9ED8\u8BA4\u8282\u70B9\u7EC4</span>'}function Z(o){let c=Array.isArray(o?.node_group_ids)?o.node_group_ids.length:0,v=Array.isArray(o?.node_ids)?o.node_ids.length:0;return`${c} \u4E2A\u8282\u70B9\u7EC4 / ${v} \u53F0\u8282\u70B9`}function X(){r.getElementById("system-user-form-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function Q(){r.getElementById("system-user-apply-panel")?.scrollIntoView({behavior:"smooth",block:"start"})}function se(o,c){m.applyDraft={...m.applyDraft,[o]:c}}function F(o,c,v){let g=new Set(Array.isArray(m.applyDraft[o])?m.applyDraft[o]:[]);v?g.add(c):g.delete(c),se(o,[...g])}async function x(o){let c=e.systemUsers.find(g=>g.id===o);if(!(!c||!await Se({title:"\u5220\u9664\u7CFB\u7EDF\u7528\u6237",message:`\u786E\u8BA4\u5220\u9664\u7CFB\u7EDF\u7528\u6237\u201C${c.name||c.username||c.id}\u201D\u5417\uFF1F`,danger:!0})))try{await a(c.id),m.selectedId===c.id&&(m.selectedId=null),m.message={type:"success",text:`\u5DF2\u5220\u9664\u7CFB\u7EDF\u7528\u6237\uFF1A${c.name||c.username||c.id}`},m.applyDraft={...m.applyDraft,system_user_ids:m.applyDraft.system_user_ids.filter(g=>g!==c.id)},await C(),N()}catch(g){m.message={type:"error",text:g instanceof Error?g.message:"\u5220\u9664\u7CFB\u7EDF\u7528\u6237\u5931\u8D25"},N()}}function M(){let o=h(),c=R(o),v=G(),g=e.systemUsers.filter(p=>p.status==="active").length,T=e.systemUsers.filter(p=>p.sudo_enabled).length,_=e.systemUsers.filter(p=>Array.isArray(p.ssh_authorized_keys)&&p.ssh_authorized_keys.length>0).length,H=(o?e.systemUserReleases.filter(p=>Array.isArray(p.system_user_ids)&&p.system_user_ids.includes(o.id)):e.systemUserReleases).slice(0,8),L=Array.isArray(o?.ssh_authorized_keys)?o.ssh_authorized_keys.length:0,D=zs(o?.groups)||"\u65E0\u9644\u52A0\u7EC4",i=Array.isArray(o?.node_group_ids)?o.node_group_ids.length:0,d=v.length?v.map(p=>{let O=Array.isArray(p.ssh_authorized_keys)?p.ssh_authorized_keys.length:0;return`
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${l(p.name||p.username||p.id)}</span>
                    <span class="node-id mono">${l(p.id||"-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong class="mono">${l(p.username||"-")}</strong>
                    <span class="tiny">${l(p.shell||"/bin/sh")} / ${p.uid?`UID ${l(String(p.uid))}`:"\u81EA\u52A8 UID"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(zs(p.groups)||"\u65E0\u9644\u52A0\u7EC4")}</strong>
                    <span class="tiny">${p.sudo_enabled?"\u81EA\u52A8 sudo":"\u4E0D\u9644\u5E26 sudo"}</span>
                  </div>
                </td>
                <td>${Y(p.node_group_ids)}</td>
                <td><span class="${y(p.status)}">${k(p.status)}</span></td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${l(String(O))} \u628A\u5BC6\u94A5</strong>
                    <span class="tiny">${p.updated_at?`\u66F4\u65B0\u4E8E ${w(p.updated_at)}`:"\u6682\u65E0\u66F4\u65B0\u8BB0\u5F55"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-system-user-edit="${l(p.id)}">\u7F16\u8F91</button>
                    <button class="button ghost" type="button" data-system-user-delete="${l(p.id)}">\u5220\u9664</button>
                  </div>
                </td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="7">
            <div class="empty">${e.systemUsers.length>0?"\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u7684\u7CFB\u7EDF\u7528\u6237\u3002":"\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u7528\u6237\u3002\u5148\u5EFA\u4E00\u4E2A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\uFF0C\u518D\u6279\u91CF\u4E0B\u53D1\u5230\u8282\u70B9\u3002"}</div>
          </td>
        </tr>
      `,f=H.length?H.map(p=>`
              <article class="ops-soft-item">
                <div class="ops-soft-main">
                  <strong>${l(p.title||p.id)}</strong>
                  <span class="tiny">${l(String(p.summary?.system_user_count||0))} \u4E2A\u7CFB\u7EDF\u7528\u6237 \xB7 ${l(Z(p))}</span>
                  <span class="tiny">${l(`${Number(p.summary?.apply_summary?.success||0)} / ${Number(p.summary?.apply_summary?.total||0)}`)} \xB7 ${$(p.created_at)}</span>
                </div>
                <div class="ops-table-actions">
                  <span class="${y(p.status)}">${k(p.status)}</span>
                  ${p.operation_id?`<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(p.operation_id)}">\u67E5\u770B\u56DE\u663E</a>`:'<span class="tiny">\u7B49\u5F85\u6267\u884C\u94FE\u8DEF</span>'}
                </div>
              </article>
            `).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u7528\u6237\u4E0B\u53D1\u8BB0\u5F55\u3002\u521B\u5EFA\u7528\u6237\u540E\u5C31\u53EF\u4EE5\u76F4\u63A5\u6279\u91CF\u5E94\u7528\u5230\u8282\u70B9\u3002</div>';return`
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7CFB\u7EDF\u7528\u6237</div><div class="stat-value">${e.systemUsers.length}</div><div class="stat-foot">\u8FD9\u5C42\u7BA1\u7406\u7684\u662F Linux \u7CFB\u7EDF\u8D26\u53F7\uFF0C\u4E0D\u662F\u4EE3\u7406\u63A5\u5165\u7528\u6237\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5F53\u524D\u542F\u7528</div><div class="stat-value">${g}</div><div class="stat-foot">\u72B6\u6001\u53EF\u76F4\u63A5\u53C2\u4E0E\u6279\u91CF\u4E0B\u53D1\u7684\u8D26\u53F7\u6570\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9644\u5E26 sudo</div><div class="stat-value">${T}</div><div class="stat-foot">\u5E73\u53F0\u4F1A\u6309\u9700\u8865\u9F50 sudo \u5E76\u5199\u5165\u514D\u5BC6\u89C4\u5219\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u5E26\u5BC6\u94A5</div><div class="stat-value">${_}</div><div class="stat-foot">\u81F3\u5C11\u914D\u7F6E\u8FC7\u4E00\u628A SSH \u516C\u94A5\u7684\u7CFB\u7EDF\u8D26\u53F7\u6570\u3002</div></div></article>
      </section>

      <section class="workspace fade-up ops-control-stage">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>\u7CFB\u7EDF\u7528\u6237\u5217\u8868</h3>
                <p>\u7EDF\u4E00\u7EF4\u62A4 SSH \u767B\u5F55\u8D26\u53F7\u3001\u9644\u52A0\u7EC4\u3001sudo \u548C\u9ED8\u8BA4\u6295\u653E\u8303\u56F4\uFF0C\u907F\u514D\u6BCF\u53F0\u8282\u70B9\u624B\u5DE5\u5EFA\u53F7\u3002</p>
              </div>
              <div class="ops-toolbar">
                <div class="field ops-inline-field">
                  <label for="system-user-filter">\u7B5B\u9009</label>
                  <input id="system-user-filter" value="${l(m.filter)}" placeholder="\u540D\u79F0 / \u7528\u6237\u540D / \u5206\u7EC4 / \u5907\u6CE8" />
                </div>
                <button class="button" type="button" id="system-user-create-empty">\u65B0\u5EFA\u7A7A\u767D\u7CFB\u7EDF\u7528\u6237</button>
              </div>
            </div>

            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>\u7CFB\u7EDF\u7528\u6237</th><th>\u8D26\u53F7</th><th>\u6743\u9650\u4E0E\u5206\u7EC4</th><th>\u9ED8\u8BA4\u8303\u56F4</th><th>\u72B6\u6001</th><th>SSH</th><th>\u64CD\u4F5C</th></tr>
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
                        <div class="kv-row"><span>\u72B6\u6001</span><strong>${k(o.status)}</strong></div>
                        <div class="kv-row"><span>\u9644\u52A0\u5206\u7EC4</span><strong>${l(D)}</strong></div>
                        <div class="kv-row"><span>SSH \u516C\u94A5</span><strong>${l(String(L))} \u628A</strong></div>
                        <div class="kv-row"><span>\u9ED8\u8BA4\u8303\u56F4</span><strong>${l(String(i))} \u4E2A\u8282\u70B9\u7EC4</strong></div>
                      </div>
                    </div>
                  `:`
                    <div class="event-list">
                      <div class="event"><strong>\u5148\u5B9A\u4E49\u8D26\u53F7\u8BED\u4E49</strong><p>\u628A\u7EDF\u4E00\u8FD0\u7EF4\u8D26\u53F7\u3001\u53EA\u8BFB\u8D26\u53F7\u3001\u4E34\u65F6\u5E94\u6025\u8D26\u53F7\u62C6\u5F00\uFF0C\u4E0D\u8981\u628A\u6240\u6709\u8282\u70B9\u90FD\u6DF7\u6210\u4E00\u4E2A root \u5165\u53E3\u3002</p></div>
                      <div class="event"><strong>\u628A\u9ED8\u8BA4\u8303\u56F4\u63D0\u524D\u5EFA\u597D</strong><p>\u628A\u5E38\u7528\u8282\u70B9\u7EC4\u548C\u7CFB\u7EDF\u7528\u6237\u7ED1\u5B9A\uFF0C\u540E\u7EED\u4E0B\u53D1\u65F6\u5C31\u4E0D\u7528\u6BCF\u6B21\u91CD\u65B0\u52FE\u9009\u3002</p></div>
                    </div>
                  `}
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-system-user-form">${o?"\u7F16\u8F91\u5F53\u524D\u7528\u6237":"\u65B0\u5EFA\u7CFB\u7EDF\u7528\u6237"}</button>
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
                <h3>${o?"\u7F16\u8F91\u7CFB\u7EDF\u7528\u6237":"\u65B0\u5EFA\u7CFB\u7EDF\u7528\u6237"}</h3>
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
                  ${e.nodeGroups.length?e.nodeGroups.map(p=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  name="node_group_ids"
                                  value="${l(p.id)}"
                                  ${c.node_group_ids.includes(p.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(p.name||p.id)}</strong>
                                  <span class="tiny">${Array.isArray(p.node_ids)?p.node_ids.length:0} \u53F0\u8282\u70B9</span>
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
                <button class="button primary" type="submit">${o?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7CFB\u7EDF\u7528\u6237"}</button>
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
                <p>\u628A\u7CFB\u7EDF\u7528\u6237\u914D\u7F6E\u6279\u91CF\u5199\u5230\u8282\u70B9\u3002\u672A\u663E\u5F0F\u9009\u62E9\u8282\u70B9\u65F6\uFF0C\u4F1A\u56DE\u843D\u5230\u7CFB\u7EDF\u7528\u6237\u81EA\u8EAB\u7ED1\u5B9A\u7684\u9ED8\u8BA4\u8282\u70B9\u7EC4\u3002</p>
              </div>
            </div>

            <form id="system-user-apply-form" class="ops-form-grid">
              <div class="field full">
                <label for="system-user-apply-title">\u4E0B\u53D1\u6807\u9898</label>
                <input id="system-user-apply-title" name="title" value="${l(m.applyDraft.title)}" placeholder="\u4F8B\u5982\uFF1A\u7EDF\u4E00\u4E0B\u53D1 vell \u8FD0\u7EF4\u8D26\u53F7" />
              </div>
              <div class="field full">
                <label>\u9009\u62E9\u7CFB\u7EDF\u7528\u6237</label>
                <div class="ops-check-grid">
                  ${e.systemUsers.length?e.systemUsers.map(p=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-user="true"
                                  value="${l(p.id)}"
                                  ${m.applyDraft.system_user_ids.includes(p.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(p.name||p.username||p.id)}</strong>
                                  <span class="tiny mono">${l(p.username||"-")}</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u8FD8\u6CA1\u6709\u7CFB\u7EDF\u7528\u6237\uFF0C\u5148\u5728\u4E0A\u65B9\u521B\u5EFA\u4E00\u4E2A\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label>\u76EE\u6807\u8282\u70B9\u7EC4</label>
                <div class="ops-check-grid">
                  ${e.nodeGroups.length?e.nodeGroups.map(p=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-group="true"
                                  value="${l(p.id)}"
                                  ${m.applyDraft.node_group_ids.includes(p.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(p.name||p.id)}</strong>
                                  <span class="tiny">${Array.isArray(p.node_ids)?p.node_ids.length:0} \u53F0\u8282\u70B9</span>
                                </span>
                              </label>
                            `).join(""):'<div class="ops-empty-block">\u5F53\u524D\u8FD8\u6CA1\u6709\u8282\u70B9\u7EC4\uFF0C\u53EF\u76F4\u63A5\u52FE\u9009\u4E0B\u9762\u7684\u5355\u53F0\u8282\u70B9\u3002</div>'}
                </div>
              </div>
              <div class="field full">
                <label>\u76F4\u63A5\u8282\u70B9</label>
                <div class="ops-check-grid">
                  ${e.nodes.length?e.nodes.map(p=>`
                              <label class="ops-check-card">
                                <input
                                  type="checkbox"
                                  data-system-user-apply-node="true"
                                  value="${l(p.id)}"
                                  ${m.applyDraft.node_ids.includes(p.id)?"checked":""}
                                />
                                <span>
                                  <strong>${l(J(p.id))}</strong>
                                  <span class="tiny">${l(p.labels?.region||"-")} / ${l((p.management?.access_mode||"direct")==="relay"?p.management?.proxy_host?"SSH \u7ECF\u4EE3\u7406":"SSH \u7ECF\u8DF3\u677F":"SSH \u76F4\u8FDE")}</span>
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
    `}function u(){P==="system-users"&&(r.getElementById("focus-system-user-form")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,N(),X()}),r.getElementById("focus-system-user-apply")?.addEventListener("click",()=>{m.applyMessage=null,N(),Q()}),r.getElementById("system-user-filter")?.addEventListener("input",o=>{m.filter=o.currentTarget.value,N()}),r.getElementById("system-user-create-empty")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,N(),X()}),r.getElementById("system-user-form-reset")?.addEventListener("click",()=>{m.selectedId=null,m.message=null,N()}),r.querySelectorAll("[data-system-user-edit]").forEach(o=>{o.addEventListener("click",c=>{let v=c.currentTarget.dataset.systemUserEdit||null;m.selectedId=v,m.message=null,v&&(m.applyDraft={...m.applyDraft,system_user_ids:[v]}),N(),X()})}),r.querySelectorAll("[data-system-user-delete]").forEach(o=>{o.addEventListener("click",c=>{x(c.currentTarget.dataset.systemUserDelete||"")})}),r.getElementById("system-user-delete-current")?.addEventListener("click",()=>{m.selectedId&&x(m.selectedId)}),r.getElementById("system-user-form")?.addEventListener("submit",async o=>{o.preventDefault();let c=o.currentTarget,v=c.querySelector('button[type="submit"]');if(v?.dataset.submitting==="true")return;let g=new FormData(c),T={name:String(g.get("name")||"").trim(),username:String(g.get("username")||"").trim(),uid:String(g.get("uid")||"").trim()?Number.parseInt(String(g.get("uid")).trim(),10):null,groups:Id(g.get("groups")),sudo_enabled:g.get("sudo_enabled")==="on",shell:String(g.get("shell")||"").trim()||"/bin/sh",home_dir:String(g.get("home_dir")||"").trim()||null,ssh_authorized_keys:Ld(g.get("ssh_authorized_keys")),status:String(g.get("status")||"active").trim()||"active",node_group_ids:g.getAll("node_group_ids").map(H=>String(H)),note:String(g.get("note")||"").trim()||null};if(!T.name){ie("\u8BF7\u5148\u586B\u5199\u7CFB\u7EDF\u7528\u6237\u540D\u79F0\u3002",{tone:"warn"});return}if(!T.username){ie("\u8BF7\u5148\u586B\u5199\u7CFB\u7EDF\u7528\u6237\u540D\u3002",{tone:"warn"});return}let _=!!m.selectedId;v&&(v.dataset.submitting="true",v.disabled=!0,v.textContent="\u4FDD\u5B58\u4E2D...");try{let H=_?await I(m.selectedId,T):await n(T);m.message={type:"success",text:_?"\u7CFB\u7EDF\u7528\u6237\u5DF2\u4FDD\u5B58\u3002":"\u7CFB\u7EDF\u7528\u6237\u5DF2\u521B\u5EFA\u3002"},await C(),H?.id&&(m.selectedId=H.id,m.applyDraft={...m.applyDraft,system_user_ids:m.applyDraft.system_user_ids.length?m.applyDraft.system_user_ids:[H.id]}),N(),X()}catch(H){m.message={type:"error",text:H instanceof Error?H.message:"\u4FDD\u5B58\u7CFB\u7EDF\u7528\u6237\u5931\u8D25"},N(),X()}finally{v&&(delete v.dataset.submitting,v.disabled=!1,v.textContent=_?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7CFB\u7EDF\u7528\u6237")}}),r.getElementById("system-user-apply-title")?.addEventListener("input",o=>{se("title",o.currentTarget.value)}),r.getElementById("system-user-apply-note")?.addEventListener("input",o=>{se("note",o.currentTarget.value)}),r.querySelectorAll("[data-system-user-apply-user]").forEach(o=>{o.addEventListener("change",c=>{F("system_user_ids",c.currentTarget.value,c.currentTarget.checked)})}),r.querySelectorAll("[data-system-user-apply-group]").forEach(o=>{o.addEventListener("change",c=>{F("node_group_ids",c.currentTarget.value,c.currentTarget.checked)})}),r.querySelectorAll("[data-system-user-apply-node]").forEach(o=>{o.addEventListener("change",c=>{F("node_ids",c.currentTarget.value,c.currentTarget.checked)})}),r.getElementById("system-user-apply-reset")?.addEventListener("click",()=>{m.applyDraft=ua(),m.applyMessage=null,N(),Q()}),r.getElementById("system-user-apply-form")?.addEventListener("submit",async o=>{o.preventDefault();let v=o.currentTarget.querySelector('button[type="submit"]');if(v?.dataset.submitting==="true")return;let g={title:m.applyDraft.title.trim()||null,system_user_ids:m.applyDraft.system_user_ids,node_group_ids:m.applyDraft.node_group_ids,node_ids:m.applyDraft.node_ids,note:m.applyDraft.note.trim()||null};if(!g.system_user_ids.length){ie("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u7CFB\u7EDF\u7528\u6237\u3002",{tone:"warn"});return}v&&(v.dataset.submitting="true",v.disabled=!0,v.textContent="\u4E0B\u53D1\u4E2D...");try{let T=await s(g);m.applyMessage={type:"success",text:T?.operation?.id?`\u7CFB\u7EDF\u7528\u6237\u5DF2\u5F00\u59CB\u4E0B\u53D1\uFF0C\u6267\u884C\u56DE\u663E ID\uFF1A${T.operation.id}`:"\u7CFB\u7EDF\u7528\u6237\u4E0B\u53D1\u4EFB\u52A1\u5DF2\u521B\u5EFA\u3002"},m.applyDraft={...ua(),system_user_ids:g.system_user_ids},await C(),N(),Q()}catch(T){m.applyMessage={type:"error",text:T instanceof Error?T.message:"\u7CFB\u7EDF\u7528\u6237\u4E0B\u53D1\u5931\u8D25"},N(),Q()}finally{v&&(delete v.dataset.submitting,v.disabled=!1,v.textContent="\u5F00\u59CB\u4E0B\u53D1")}}))}return{renderSystemUsersPage:M,setupSystemUsersPage:u}}var Pd=`#!/bin/sh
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

echo "[init] \u521D\u59CB\u5316\u5B8C\u6210"`;function fi(t){return t==="system"?"cat /etc/os-release && uname -a && uptime":t==="disk"?"df -h && free -m":t==="network"?"ip a && ss -lntp":t==="proxy"?"rc-service sing-box status || systemctl status sing-box --no-pager || pgrep -a sing-box":""}function pa(t,e){if(e==="apk"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u5B89\u88C5\u57FA\u7840\u4F9D\u8D56",t.terminal.command="apk update && apk add curl bash ca-certificates";return}if(e==="restart"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u91CD\u542F\u4EE3\u7406\u670D\u52A1",t.terminal.command="rc-service sing-box restart || systemctl restart sing-box";return}if(e==="probe"){t.terminal.mode="command",t.terminal.title="\u6279\u91CF\u7F51\u7EDC\u81EA\u68C0",t.terminal.command="ping -c 4 1.1.1.1 && ss -lntp";return}e==="bootstrap"&&(t.terminal.mode="script",t.terminal.title="Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316",t.terminal.script_name="Alpine \u8282\u70B9\u57FA\u7840\u521D\u59CB\u5316",t.terminal.script_body=Pd)}function gi(t){let{appState:e,applyTerminalPreset:s,documentRef:n=document,fetchImpl:a=fetch,getAccessMode:r,getCollectionHealth:l=()=>null,refreshOperations:$,renderCurrentContent:w,setOperations:P,windowRef:C=window}=t,N=new Set(["queued","running"]),y=5e3;function k(){let _=e.terminal.activeOperationId;return _&&e.operations.find(H=>H.id===_)||null}function I(_){return N.has(String(_?.status||"").toLowerCase())}function A(){let _=k();if(!_)return"";let H=Array.isArray(_.targets)?_.targets:[];return[`${_.id}:${_.status}:${_.summary?.total??""}:${_.summary?.success??""}:${_.summary?.failed??""}`,...H.map(L=>{let D=Array.isArray(L?.output)?L.output.length:String(L?.output??"").length;return`${L?.node_id}:${L?.status}:${L?.finished_at??""}:${D}`})].join("|")}function m(_){if(!C?.location||!C?.history?.replaceState)return;let H=new URL(C.location.href);_?H.searchParams.set("operation_id",_):H.searchParams.delete("operation_id"),C.history.replaceState({},"",`${H.pathname}${H.search}${H.hash}`)}function h(){e.terminal.message=null,w()}function R(){e.terminal.pollTimer&&(C.clearInterval(e.terminal.pollTimer),e.terminal.pollTimer=null)}async function G(){if(!I(k())){R();return}if(!(e.terminal.isPolling||n.visibilityState==="hidden")){e.terminal.isPolling=!0;try{let _=e.operations;if(await $(),l("operations")?.status==="error"){P(_);return}let H=A(),L=!I(k());L&&(R(),e.terminal.message={type:"success",text:"\u672C\u8F6E\u6267\u884C\u5DF2\u7ED3\u675F\uFF0C\u4E0B\u65B9\u56DE\u663E\u4E3A\u8282\u70B9\u6700\u7EC8\u56DE\u4F20\u7ED3\u679C\u3002"}),(L||H!==e.terminal.lastPolledSignature)&&(e.terminal.lastPolledSignature=H,w())}finally{e.terminal.isPolling=!1}}}function W(){if(!I(k())){R();return}e.terminal.pollTimer||(e.terminal.lastPolledSignature=A(),e.terminal.pollTimer=C.setInterval(()=>{G()},y))}function J(_){e.terminal.mode=_,h()}function Y(_,H){if(!_)return;let L=new Set(e.terminal.selectedNodeIds);H?L.add(_):L.delete(_),e.terminal.selectedNodeIds=[...L],h()}function Z(_){s(e,_),h()}function X(_){e.terminal.activeOperationId=_,m(_),W(),w();let H=n.getElementById("terminal-output-panel");H&&H.scrollIntoView({behavior:"smooth",block:"start"})}function Q(_){e.terminal.title=_}function se(_){e.terminal.command=_}function F(_){e.terminal.script_name=_}function x(_){e.terminal.script_body=_}function M(){e.terminal.selectedNodeIds=e.nodes.filter(_=>String(_.status).toLowerCase()==="active").map(_=>_.id),h()}function u(){e.terminal.selectedNodeIds=e.nodes.filter(_=>r(_)==="relay").map(_=>_.id),h()}function o(){e.terminal.selectedNodeIds=e.nodes.map(_=>_.id),h()}function c(){e.terminal.selectedNodeIds=[],h()}async function v(){await $(),W(),e.terminal.message={type:"success",text:"\u6267\u884C\u8BB0\u5F55\u4E0E\u56DE\u663E\u5DF2\u5237\u65B0\u3002"},w()}function g(){return{mode:e.terminal.mode,title:e.terminal.title.trim()||null,node_ids:e.terminal.selectedNodeIds,command:e.terminal.mode==="command"?e.terminal.command.trim():null,script_name:e.terminal.mode==="script"&&e.terminal.script_name.trim()||null,script_body:e.terminal.mode==="script"?e.terminal.script_body.trim():null}}async function T(){if(e.terminal.submitting)return;if(!e.terminal.selectedNodeIds.length){e.terminal.message={type:"error",text:"\u8BF7\u5148\u81F3\u5C11\u9009\u62E9\u4E00\u53F0\u76EE\u6807\u8282\u70B9\u3002"},w();return}let _=g();if(_.mode==="command"&&!_.command){e.terminal.message={type:"error",text:"\u547D\u4EE4\u6A21\u5F0F\u4E0B\u9700\u8981\u5148\u586B\u5199\u8981\u6267\u884C\u7684\u547D\u4EE4\u3002"},w();return}if(_.mode==="script"&&!_.script_body){e.terminal.message={type:"error",text:"\u811A\u672C\u6A21\u5F0F\u4E0B\u9700\u8981\u5148\u586B\u5199\u8981\u4E0B\u53D1\u7684\u811A\u672C\u5185\u5BB9\u3002"},w();return}e.terminal.submitting=!0,R();try{let H=await a("/api/v1/operations/execute",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(_)}),L=await H.json();if(!H.ok)throw new Error(L.details?.join("\uFF0C")||L.message||"\u6267\u884C\u5931\u8D25");P([L.operation,...e.operations.filter(D=>D.id!==L.operation.id)]),e.terminal.activeOperationId=L.operation.id,m(L.operation.id),e.terminal.message={type:"success",text:`\u4EFB\u52A1\u5DF2\u63D0\u4EA4\uFF0C\u6B63\u5728\u7B49\u5F85\u8282\u70B9\u56DE\u4F20${e.terminal.mode==="script"?"\u811A\u672C":"\u547D\u4EE4"}\u6267\u884C\u7ED3\u679C\u3002`}}catch(H){e.terminal.message={type:"error",text:H instanceof Error?H.message:"\u6267\u884C\u5931\u8D25"}}finally{e.terminal.submitting=!1,W(),w()}}return{applyPreset:Z,clearSelectedNodes:c,refreshExecutionRecords:v,selectActiveNodes:M,selectAllNodes:o,selectRelayNodes:u,setActiveOperation:X,setTerminalCommand:se,setTerminalMode:J,setTerminalScriptBody:x,setTerminalScriptName:F,setTerminalTitle:Q,stopOperationPoll:R,submitExecution:T,syncOperationPoll:W,toggleNodeSelection:Y}}function vi(t){let{actions:e,documentRef:s=document}=t;s.querySelectorAll("[data-terminal-mode]").forEach(n=>{n.addEventListener("click",()=>{e.setTerminalMode(n.dataset.terminalMode)})}),s.querySelectorAll("[data-terminal-node-id]").forEach(n=>{n.addEventListener("change",a=>{let r=a.currentTarget.dataset.terminalNodeId;e.toggleNodeSelection(r,!!a.currentTarget.checked)})}),s.querySelectorAll("[data-terminal-preset]").forEach(n=>{n.addEventListener("click",()=>{e.applyPreset(n.dataset.terminalPreset)})}),s.querySelectorAll("[data-operation-id]").forEach(n=>{n.addEventListener("click",()=>{e.setActiveOperation(n.dataset.operationId)})}),s.getElementById("terminal-title")?.addEventListener("input",n=>{e.setTerminalTitle(n.currentTarget.value)}),s.getElementById("terminal-command")?.addEventListener("input",n=>{e.setTerminalCommand(n.currentTarget.value)}),s.getElementById("terminal-script-name")?.addEventListener("input",n=>{e.setTerminalScriptName(n.currentTarget.value)}),s.getElementById("terminal-script-body")?.addEventListener("input",n=>{e.setTerminalScriptBody(n.currentTarget.value)}),s.getElementById("terminal-select-active")?.addEventListener("click",()=>{e.selectActiveNodes()}),s.getElementById("terminal-select-relay")?.addEventListener("click",()=>{e.selectRelayNodes()}),s.getElementById("terminal-select-all")?.addEventListener("click",()=>{e.selectAllNodes()}),s.getElementById("terminal-clear-selection")?.addEventListener("click",()=>{e.clearSelectedNodes()}),s.getElementById("terminal-refresh")?.addEventListener("click",async()=>{await e.refreshExecutionRecords()}),s.getElementById("terminal-form")?.addEventListener("submit",async n=>{n.preventDefault(),await e.submitExecution()})}function yi(t){let{appState:e}=t;function s($){return $.find(w=>w.id===e.terminal.activeOperationId)||$[0]||null}function n($,w){return $?w.filter(P=>Array.isArray(P.targets)?P.targets.some(C=>C.node_id===$.id):!1):[]}function a($,w){return!$||!Array.isArray($.targets)?null:$.targets.find(P=>P.node_id===w)||null}function r($,w){let P=n($,w);return P.find(C=>C.id===e.nodeTerminal.activeOperationId)||P[0]||null}function l($){return $?$.mode==="command"?$.command||$.title||"Shell \u547D\u4EE4":$.script_name||$.title||"\u811A\u672C\u6267\u884C":"\u672A\u547D\u540D\u64CD\u4F5C"}return{formatOperationSubject:l,getActiveNodeOperation:r,getActiveOperation:s,getNodeOperationTarget:a,getNodeOperations:n}}var Nd=new Set(["pending","queued","running"]);function hi(t){let{appState:e,escapeHtml:s,fetchImpl:n=fetch,formatAccessMode:a,formatDateTime:r,formatDuration:l,formatExitCode:$,formatNodeSshPort:w,formatOperationMode:P,formatRelativeTime:C,formatRouteSummary:N,getAccessMode:y,getCollectionHealth:k=()=>null,getNodeDisplayName:I,getRelayDisplayName:A,nodeShellScreenContent:m,nodeShellWritable:h,normalizeOperationOutput:R,page:G,refreshOperations:W,renderCurrentContent:J,resolveDurationMs:Y,resolveRelayNode:Z,resolveTransportLabel:X,setOperations:Q,shellStatusClassName:se,shellStatusText:F,statusClassName:x,statusText:M,summarizeOperationExitCode:u,summarizeOperationTransport:o,windowRef:c=window}=t,v=!1,{formatOperationSubject:g,getActiveNodeOperation:T,getActiveOperation:_,getNodeOperationTarget:H,getNodeOperations:L}=yi({appState:e}),D=gi({appState:e,applyTerminalPreset:pa,documentRef:document,fetchImpl:n,getAccessMode:y,getCollectionHealth:k,refreshOperations:W,renderCurrentContent:J,setOperations:Q,windowRef:c});function i(O){if(G!=="terminal"||v||!c?.location)return;let z=new URLSearchParams(c.location.search).get("operation_id");if(!z){v=!0;return}let K=O.find(j=>j.id===z);K&&(e.terminal.activeOperationId=K.id,Array.isArray(K.node_ids)&&K.node_ids.length>0&&(e.terminal.selectedNodeIds=K.node_ids.filter(j=>e.nodes.some(S=>S.id===j))),v=!0)}function d(O,z){i(z);let K=new Set(e.terminal.selectedNodeIds),j=O.filter(q=>K.has(q.id)),S=j.filter(q=>String(y(q)||"").toLowerCase()==="relay").length,E=Math.max(j.length-S,0),U=_(z),B=z.filter(q=>q.status==="success").length,b=z.filter(q=>q.status==="partial").length,V=z.filter(q=>["queued","running"].includes(q.status)).length,te=O.map(q=>`
    <label class="terminal-node-card ${K.has(q.id)?"selected":""}">
      <input
        class="terminal-node-check"
        type="checkbox"
        data-terminal-node-id="${q.id}"
        ${K.has(q.id)?"checked":""}
      />
      <div class="terminal-node-head">
        <div>
          <strong>${s(I(q))}</strong>
          <p>${s(q.labels?.provider||"\u672A\u6807\u8BB0")} / ${s(q.labels?.region||"-")}</p>
        </div>
        <span class="${x(q.status)}">${M(q.status)}</span>
      </div>
      <div class="terminal-node-meta">
        <span>${a(y(q))}</span>
        <span>${s(N(q,O))}</span>
      </div>
    </label>
  `).join(""),ae=z.map(q=>{let le=Number(q.summary?.total??q.targets?.length??0),ue=Number(q.summary?.success??0),me=Number(q.summary?.failed??Math.max(le-ue,0)),be=l(Y(q,q.created_at,q.finished_at)),de=q.finished_at?r(q.finished_at):"\u672A\u56DE\u4F20";return`
        <button
          class="terminal-run-item ${e.terminal.activeOperationId===q.id?"active":""}"
          type="button"
          data-operation-id="${q.id}"
        >
          <div class="terminal-run-item-head">
            <strong>${s(q.title)}</strong>
            <span class="${x(q.status)}">${M(q.status)}</span>
          </div>
          <p>${P(q.mode)} / ${le} \u53F0\u8282\u70B9 / ${C(q.created_at)}</p>
          <div class="terminal-run-meta">
            <span>\u4F20\u8F93\uFF1A${s(o(q))}</span>
            <span>\u9000\u51FA\u7801\uFF1A${s(u(q))}</span>
            <span>\u8017\u65F6\uFF1A${s(be)}</span>
            <span>\u5B8C\u6210\uFF1A${s(de)}</span>
            <span>\u7ED3\u679C\uFF1A${ue} \u6210\u529F / ${me} \u5931\u8D25</span>
          </div>
        </button>
      `}).join(""),ne=U&&Array.isArray(U.targets)&&U.targets.length>0?U.targets.map(q=>{let le=R(q.output),ue=Nd.has(String(q.status||"").toLowerCase()),me=l(Y(q,U.created_at,q.finished_at||U.finished_at)),be=q.finished_at||U.finished_at||null,de=be?r(be):"\u672A\u56DE\u4F20",ye=X(q,U),qe=$(q);return`
              <article class="terminal-output-card">
                <div class="panel-title">
                  <div>
                    <h3>${s(q.hostname)}</h3>
                    <p>${s(q.provider||"\u672A\u6807\u8BB0")} / ${s(q.region||"-")} / ${s(ye)}</p>
                  </div>
                  <span class="${x(q.status)}">${M(q.status)}</span>
                </div>
                <div class="terminal-output-meta">
                  <div class="terminal-output-kv"><span>\u4F20\u8F93</span><strong>${s(ye)}</strong></div>
                  <div class="terminal-output-kv"><span>\u9000\u51FA\u7801</span><strong class="mono">${s(qe)}</strong></div>
                  <div class="terminal-output-kv"><span>\u8017\u65F6</span><strong>${s(me)}</strong></div>
                  <div class="terminal-output-kv"><span>\u5B8C\u6210\u65F6\u95F4</span><strong>${s(de)}</strong></div>
                </div>
                <div class="terminal-window">
                  <div class="terminal-window-head">
                    <span>${s(q.summary||U.title)}</span>
                    <span>${s(U.id)}</span>
                  </div>
                  <pre class="terminal-screen">${s(le||(ue?"\u6267\u884C\u4E2D\uFF1A\u8282\u70B9\u5C1A\u672A\u56DE\u4F20\u8F93\u51FA\uFF0C\u9875\u9762\u6BCF 5 \u79D2\u81EA\u52A8\u5237\u65B0\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u4F1A\u663E\u793A\u56DE\u663E\u3002":"[\u65E0\u8F93\u51FA] \u540E\u7AEF\u672A\u8FD4\u56DE\u6807\u51C6\u8F93\u51FA/\u9519\u8BEF\u8F93\u51FA\u5185\u5BB9\u3002"))}</pre>
                </div>
              </article>
            `}).join(""):'<div class="empty">\u8FD8\u6CA1\u6709\u6267\u884C\u8BB0\u5F55\u3002\u5148\u5728\u4E0A\u65B9\u9009\u62E9\u8282\u70B9\uFF0C\u518D\u53D1\u8D77\u4E00\u8F6E\u6279\u91CF\u547D\u4EE4\u6216\u811A\u672C\u3002</div>';return D.syncOperationPoll(),`
    <section class="metrics-grid fade-up">
      <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u9009\u8282\u70B9</div><div class="stat-value">${j.length}</div><div class="stat-foot">\u672C\u8F6E\u51C6\u5907\u6267\u884C\u547D\u4EE4\u6216\u811A\u672C\u7684\u8282\u70B9\u6570\u91CF\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u6267\u884C\u8BB0\u5F55</div><div class="stat-value">${z.length}</div><div class="stat-foot">\u6700\u8FD1\u4FDD\u7559\u7684\u6279\u91CF\u6267\u884C\u5386\u53F2\uFF0C\u53EF\u56DE\u770B\u6BCF\u53F0\u8282\u70B9\u56DE\u663E\u3002</div></div></article>
      <article class="panel"><div class="panel-body"><div class="stat-label">\u5168\u90E8\u6210\u529F</div><div class="stat-value">${B}</div><div class="stat-foot">\u6240\u6709\u76EE\u6807\u8282\u70B9\u90FD\u5B8C\u6210\u6267\u884C\u7684\u6279\u6B21\u3002</div></div></article>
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
            <div class="provider-pill">\u5F53\u524D\u5DF2\u9009 ${j.length} \u53F0</div>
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
                <strong>${j.length} \u53F0</strong>
                <p>\u5DF2\u9009\u76F4\u8FDE ${E} / \u4E2D\u8F6C ${S}</p>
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
                  <span class="provider-pill">\u76F4\u8FDE ${E} / \u4E2D\u8F6C ${S}</span>
                </div>
                <div class="terminal-toolbar">
                  <button class="button ghost" type="button" id="terminal-select-active">\u9009\u62E9\u53EF\u7528\u8282\u70B9</button>
                  <button class="button ghost" type="button" id="terminal-select-relay">\u53EA\u9009\u7ECF\u4E2D\u8F6C</button>
                  <button class="button ghost" type="button" id="terminal-select-all">\u5168\u9009</button>
                  <button class="button ghost" type="button" id="terminal-clear-selection">\u6E05\u7A7A\u9009\u62E9</button>
                </div>
                <div class="terminal-node-grid">${te}</div>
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
            <p>${U?`${P(U.mode)} \xB7 ${s(U.title)} \xB7 ${Number(U.summary?.total??U.targets?.length??0)} \u53F0\u8282\u70B9`:"\u5F53\u524D\u8FD8\u6CA1\u6709\u9009\u4E2D\u7684\u6267\u884C\u8BB0\u5F55"}</p>
          </div>
          ${U?`<span class="${x(U.status)}">${M(U.status)}</span>`:""}
        </div>
        <div class="terminal-output-grid">${ne}</div>
      </div>
    </section>
  `}function f(O,z,K){let j=I(O),E=L(O,K).slice(0,8).map(ue=>{let me=H(ue,O.id);return`
        <article class="terminal-run-item">
          <div class="terminal-run-item-head">
            <strong>${s(g(ue))}</strong>
            <span class="${x(me?.status||ue.status)}">${M(me?.status||ue.status)}</span>
          </div>
          <p>${P(ue.mode)} / ${s(me?.summary||ue.title||"\u5355\u673A\u6267\u884C")} / ${C(ue.created_at)}</p>
        </article>
      `}).join(""),U=s(m()),B=F(e.nodeTerminal.sessionStatus),b=e.nodeTerminal.sessionTransportLabel,V=w(O),te=h(),ae=Z(O,z),ne=ae?I(ae):A(O,z),q=y(O)==="relay"?`\u5F53\u524D\u6807\u8BB0\u4E3A\u7ECF\u4E2D\u8F6C\uFF0C\u94FE\u8DEF\u4E3A ${N(O,z)}\u3002`:"\u5F53\u524D\u6807\u8BB0\u4E3A\u76F4\u8FDE\uFF0C\u540E\u7EED\u63A5 SSH \u65F6\u4F1A\u4F18\u5148\u5C1D\u8BD5\u76F4\u8FDE\u5F53\u524D\u8282\u70B9\u3002",le=e.nodeTerminal.sessionUpdatedAt?C(e.nodeTerminal.sessionUpdatedAt):"-";return`
    <section class="workspace fade-up" id="node-terminal" style="scroll-margin-top:24px;">
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5B9E\u65F6 Web Shell</h3>
              <p>\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u6761\u6301\u7EED\u590D\u7528\u7684\u547D\u4EE4\u4F1A\u8BDD\uFF0C\u94FE\u8DEF\u4FE1\u606F\u538B\u7F29\u5230\u5DE5\u5177\u5E26\u91CC\uFF0C\u8FDB\u5165\u9875\u9762\u5148\u770B\u5230\u7EC8\u7AEF\u672C\u8EAB\u3002</p>
            </div>
            <span class="${se(e.nodeTerminal.sessionStatus)}" id="node-shell-status">${B}</span>
          </div>
          <div class="terminal-shell-toolbar">
            <div class="chips terminal-shell-inline-meta">
              <div class="pill"><span>\u76EE\u6807</span><strong>${s(j)}</strong></div>
              <div class="pill"><span>SSH</span><strong>${s(V)}</strong></div>
              <div class="pill"><span>\u94FE\u8DEF</span><strong>${s(N(O,z))}</strong></div>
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
            <pre class="terminal-screen" id="node-shell-screen">${U}</pre>
          </div>
          <div class="single-terminal-direct-bar">
            <div class="single-terminal-direct-copy">
              <strong>\u76F4\u63A5\u4EA4\u4E92</strong>
              <p id="node-shell-input-hint">${te?"\u70B9\u51FB\u4E0A\u65B9\u7EC8\u7AEF\u540E\u53EF\u76F4\u63A5\u8F93\u5165\uFF0CEnter \u6267\u884C\uFF0CCtrl+C \u4E2D\u65AD\uFF1B\u9884\u8BBE\u547D\u4EE4\u4F1A\u76F4\u63A5\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u3002":e.nodeTerminal.sessionId?"\u4F1A\u8BDD\u6B63\u5728\u5EFA\u7ACB\u4E2D\uFF0C\u7A0D\u5019\u5373\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u8F93\u5165\u3002":"\u8BF7\u5148\u6253\u5F00 Web Shell\uFF0C\u4F1A\u8BDD\u5C31\u7EEA\u540E\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u64CD\u4F5C\u3002"}</p>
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
                <div class="kv-row"><span>\u8282\u70B9\u72B6\u6001</span><strong>${M(O.status)}</strong></div>
                <div class="kv-row"><span>\u63A5\u5165\u65B9\u5F0F</span><strong>${a(y(O))}</strong></div>
                <div class="kv-row"><span>SSH \u7AEF\u53E3</span><strong>${s(V)}</strong></div>
                <div class="kv-row"><span>\u4E2D\u8F6C\u8282\u70B9</span><strong>${y(O)==="relay"?ne:"\u65E0\u9700\u4E2D\u8F6C"}</strong></div>
                <div class="kv-row"><span>\u94FE\u8DEF\u6458\u8981</span><strong>${N(O,z)}</strong></div>
              </div>
            <div class="event-list" style="margin-top:14px;">
              <div class="event"><strong>\u4F20\u8F93\u7B56\u7565</strong><p>\u5F53\u524D\u4F1A\u4F18\u5148\u5C1D\u8BD5\u771F\u5B9E SSH\uFF1B\u82E5\u8282\u70B9\u5730\u5740\u6216\u5BC6\u94A5\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u5E73\u53F0\u4F1A\u660E\u786E\u63D0\u793A\u539F\u56E0\u5E76\u4F7F\u7528\u672C\u673A\u515C\u5E95\u6A21\u5F0F\u3002</p></div>
              <div class="event"><strong>\u94FE\u8DEF\u63D0\u793A</strong><p>${s(q)}</p></div>
            </div>
          </div>
        </section>
        <section class="panel">
          <div class="panel-body">
            <div class="panel-title"><div><h3>\u5386\u53F2\u4EFB\u52A1\u56DE\u663E</h3><p>\u8FD9\u91CC\u4FDD\u7559\u5F53\u524D\u8282\u70B9\u8FC7\u53BB\u7684\u521D\u59CB\u5316\u3001\u6279\u91CF\u811A\u672C\u548C\u547D\u4EE4\u8BB0\u5F55\u3002</p></div></div>
            <div class="terminal-run-list">
              ${E||'<div class="empty">\u8FD9\u53F0\u8282\u70B9\u8FD8\u6CA1\u6709\u5386\u53F2\u4EFB\u52A1\u8BB0\u5F55\u3002\u540E\u7EED\u521D\u59CB\u5316\u3001\u6279\u91CF\u811A\u672C\u548C\u4FEE\u590D\u52A8\u4F5C\u90FD\u4F1A\u6C89\u6DC0\u5728\u8FD9\u91CC\u3002</div>'}
            </div>
          </div>
        </section>
      </aside>
    </section>
  `}function p(){G==="terminal"&&vi({actions:D,documentRef:document})}return{applyTerminalPreset:pa,formatOperationSubject:g,getActiveNodeOperation:T,getActiveOperation:_,getNodeOperationTarget:H,getNodeOperations:L,getNodeTerminalPresetCommand:fi,renderNodeTerminalSection:f,renderTerminalPage:d,setupTerminalPage:p}}var Ad=15e3,Md=3e5;function bi(t){let{appState:e,documentRef:s=document,fetchImpl:n=fetch,getCollectionHealth:a=()=>null,getNodeDisplayName:r=i=>i?.id||"",isUnauthorizedError:l=()=>!1,refreshRuntimeData:$,renderCurrentContent:w,windowRef:P=window}=t;function C(){e.taskCenter.message=null}function N(){if(e.taskCenter.pendingActionTaskIds instanceof Set)return e.taskCenter.pendingActionTaskIds;let i=Array.isArray(e.taskCenter.pendingActionTaskIds)?new Set(e.taskCenter.pendingActionTaskIds):new Set;return e.taskCenter.pendingActionTaskIds=i,i}let y=["data-task-select","data-task-trigger","data-task-init","data-task-operation-toggle"],k={tasks:"\u4EFB\u52A1",nodes:"\u8282\u70B9",probes:"\u63A2\u6D4B","platform-context":"\u5E73\u53F0\u4E0A\u4E0B\u6587"};function I(){return Object.keys(k).filter(i=>a(i)?.status==="error")}function A(i){if(!i||i===s.body)return null;if(i.id)return{attr:"id",value:i.id};for(let d of y){let f=i.getAttribute?.(d);if(f!=null)return{attr:d,value:f}}return null}function m(i){return i?i.attr==="id"?s.getElementById?.(i.value)||null:[...s.querySelectorAll(`[${i.attr}]`)].find(d=>d.getAttribute(i.attr)===i.value)||null:null}function h(){let i=s.querySelector?.(".tasks-table-shell"),d=s.activeElement;return{scrollY:P.scrollY??0,tableScrollLeft:i?i.scrollLeft:0,focusKey:A(d),selectionStart:d?.id&&typeof d.selectionStart=="number"?d.selectionStart:null}}function R(i){let d=s.querySelector?.(".tasks-table-shell");d&&(d.scrollLeft=i.tableScrollLeft);let f=m(i.focusKey);if(f&&(f.focus({preventScroll:!0}),i.selectionStart!=null&&typeof f.setSelectionRange=="function"&&f.value!=null)){let p=Math.min(i.selectionStart,f.value.length);f.setSelectionRange(p,p)}P.scrollTo?.(0,i.scrollY)}function G(){let i=h();w(),R(i)}function W(){G()}function J(){C(),G()}function Y(i){e.taskCenter.query=i,C(),clearTimeout(e.taskCenter._queryTimer),e.taskCenter._queryTimer=setTimeout(()=>{W()},260)}function Z(i){e.taskCenter.query=i}function X(i){e.taskCenter.status=i,J()}function Q(i){e.taskCenter.type=i,J()}function se(i){e.taskCenter.onlyActionable=i,J()}function F(i){if(!i)return;let d=e.taskCenter.selectedTaskId;if(e.taskCenter.selectedTaskId=i,e.taskCenter.operationOutputExpanded=!1,d&&d!==i){let f=h();G();let p=s.querySelector?.(".tasks-detail-rail");p&&f.scrollY===P.scrollY&&p.scrollIntoView({block:"nearest"});return}if(G(),!d){let f=s.querySelector?.(".tasks-detail-rail");f&&f.scrollIntoView({block:"nearest"})}}function x(){clearTimeout(e.taskCenter._queryTimer),e.taskCenter.query="",e.taskCenter.status="all",e.taskCenter.type="all",e.taskCenter.onlyActionable=!1,e.taskCenter.operationOutputExpanded=!1,J()}function M(){e.taskCenter.operationOutputExpanded=!e.taskCenter.operationOutputExpanded,G()}function u(){return e.tasks.some(i=>{let d=String(i.status||"").toLowerCase();return d==="running"||d==="queued"||d==="new"})}function o(){return!!e.platform?.probe_scheduler?.enabled}function c(){let i=e.platform?.probe_scheduler||{};return`${e.tasks.map(f=>`${f.id}:${f.status}:${f.attempt}:${f.finished_at||""}`).join("|")}#${i.last_finished_at||""}#${i.running?1:0}`}async function v({silent:i=!1}={}){if(e.taskCenter.isRefreshing)return;let d=c();e.taskCenter.isRefreshing=!0,i||G();let f=!1;try{if(await $(),e.taskCenter.lastRefreshedAt=new Date().toISOString(),i)d===c()&&(f=!0);else{let p=I();e.taskCenter.message=p.length?{type:"error",text:`\u5DF2\u5237\u65B0\uFF0C\u4F46${p.map(O=>k[O]).join("\u3001")}\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF0C\u8FD9\u91CC\u7684 0 \u4E0D\u4EE3\u8868\u6CA1\u6709\u3002`}:{type:"success",text:"\u4EFB\u52A1\u3001\u8282\u70B9\u548C\u63A2\u6D4B\u6570\u636E\u5DF2\u5237\u65B0\u3002"}}}catch(p){l(p)?e.taskCenter.message={type:"error",text:"\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u91CD\u65B0\u767B\u5F55\u540E\u518D\u5237\u65B0\u624D\u80FD\u770B\u5230\u6700\u65B0\u4EFB\u52A1\u3002"}:e.taskCenter.message={type:"error",text:`\u5237\u65B0\u5931\u8D25\uFF1A${p?.message||"\u672A\u77E5\u539F\u56E0"}\u3002\u5F53\u524D\u5217\u8868\u53EF\u80FD\u5DF2\u7ECF\u4E0D\u662F\u6700\u65B0\u3002`}}finally{e.taskCenter.isRefreshing=!1,f||G()}}function g(){return!!e.taskCenter.autoRefresh&&(u()||o())}function T(){let i=e.taskCenter.lastRefreshedAt;return i?Date.now()-new Date(i).getTime():Number.POSITIVE_INFINITY}function _(){if(!g()){e.taskCenter._pollTimer&&(P.clearInterval(e.taskCenter._pollTimer),e.taskCenter._pollTimer=null);return}e.taskCenter._pollTimer||(e.taskCenter._pollTimer=P.setInterval(()=>{s.visibilityState!=="hidden"&&g()&&(!u()&&T()<Md||v({silent:!0}))},Ad))}function H(i){e.taskCenter.autoRefresh=!!i,_(),G()}function L(i){let d=i?.node_id;if(!d)return null;if(i.type==="init_alpine"){let f=i.template||i.payload?.template||"alpine-base",p=typeof i.payload?.system_template_id=="string"&&i.payload.system_template_id.trim()?i.payload.system_template_id.trim():typeof f=="string"&&f.startsWith("system-template:")&&f.slice(16).trim()||null,O=e.nodes.find(z=>z.id===d);return{label:"\u91CD\u65B0\u521D\u59CB\u5316",successText:"\u5DF2\u91CD\u65B0\u89E6\u53D1\u521D\u59CB\u5316\u4EFB\u52A1\u3002",confirmation:`\u91CD\u65B0\u521D\u59CB\u5316\u4F1A\u5728\u8FD9\u53F0\u8282\u70B9\u4E0A\u91CD\u65B0\u6267\u884C\u88C5\u914D\u811A\u672C\uFF1A\u4F1A\u91CD\u542F sshd \u670D\u52A1\u3001\u91CD\u5199 /etc/airport/node.env\uFF0C\u5E76\u53EF\u80FD\u8986\u76D6\u5DF2\u6709\u914D\u7F6E\u3002

\u8282\u70B9\uFF1A${r(O)}
\u6A21\u677F\uFF1A${p?`\u7CFB\u7EDF\u6A21\u677F ${p}`:f}`,url:`/api/v1/nodes/${encodeURIComponent(d)}/init`,options:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...p?{system_template_id:p,...i.payload?.template_snapshot?{template_snapshot:i.payload.template_snapshot}:{}}:{template:f}})}}}return i.type==="probe_node"?{label:"\u7ACB\u5373\u590D\u63A2",successText:"\u5DF2\u91CD\u65B0\u89E6\u53D1\u8282\u70B9\u590D\u63A2\u3002",url:`/api/v1/nodes/${encodeURIComponent(d)}/probe`,options:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({probe_type:i.payload?.probe_type||"full_stack"})}}:null}async function D(i){if(!i)return;let d=N();if(d.has(i))return;let f=e.tasks.find(O=>O.id===i);if(!f){e.taskCenter.message={type:"error",text:"\u5F53\u524D\u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u5DF2\u66F4\u65B0\u3002"},G();return}let p=L(f);if(!p){e.taskCenter.message={type:"error",text:"\u5F53\u524D\u4EFB\u52A1\u6682\u4E0D\u652F\u6301\u76F4\u63A5\u91CD\u8BD5\uFF0C\u8BF7\u524D\u5F80\u5BF9\u5E94\u8282\u70B9\u5904\u7406\u3002"},G();return}if(!(p.confirmation&&!await Se({title:p.label||"\u786E\u8BA4\u6267\u884C\u4EFB\u52A1",message:p.confirmation,confirmLabel:"\u6267\u884C",danger:!0}))){d.add(i),C(),G();try{let O=await n(p.url,p.options),z=await O.json().catch(()=>({}));if(!O.ok)throw new Error(z.details?.join("\uFF0C")||z.message||`${p.label}\u5931\u8D25`);await $(),e.taskCenter.lastRefreshedAt=new Date().toISOString(),e.taskCenter.selectedTaskId=z.task?.id||i,e.taskCenter.message={type:"success",text:p.successText},G()}catch(O){e.taskCenter.message={type:"error",text:O instanceof Error?`${p.label}\u5931\u8D25\uFF1A${O.message}`:`${p.label}\u5931\u8D25`}}finally{d.delete(i),G(),_()}}}return{refreshTasksView:v,resetTaskFilters:x,selectTask:F,setAutoRefresh:H,setOnlyActionable:se,setTaskQuery:Y,setTaskQueryDraft:Z,setTaskStatus:X,setTaskType:Q,syncAutoRefreshPoll:_,toggleOperationOutputExpanded:M,triggerTaskAction:D}}function _i(t){let{actions:e,documentRef:s=document}=t,n=s.getElementById("task-query");if(n){let a=!1;n.addEventListener("compositionstart",()=>{a=!0}),n.addEventListener("compositionend",r=>{a=!1,e.setTaskQuery(r.currentTarget.value)}),n.addEventListener("input",r=>{if(a){e.setTaskQueryDraft(r.currentTarget.value);return}e.setTaskQuery(r.currentTarget.value)})}s.getElementById("task-status")?.addEventListener("change",a=>{e.setTaskStatus(a.currentTarget.value)}),s.getElementById("task-type")?.addEventListener("change",a=>{e.setTaskType(a.currentTarget.value)}),s.getElementById("task-only-actionable")?.addEventListener("change",a=>{e.setOnlyActionable(!!a.currentTarget.checked)}),s.getElementById("task-auto-refresh")?.addEventListener("change",a=>{e.setAutoRefresh(!!a.currentTarget.checked)}),s.getElementById("task-filters-reset")?.addEventListener("click",()=>{e.resetTaskFilters()}),s.getElementById("task-filters-reset-inline")?.addEventListener("click",()=>{e.resetTaskFilters()}),s.getElementById("task-load-retry")?.addEventListener("click",async()=>{await e.refreshTasksView()}),s.getElementById("task-refresh")?.addEventListener("click",async()=>{await e.refreshTasksView()}),s.querySelectorAll("[data-task-select]").forEach(a=>{let r=a.getAttribute("data-task-select");a.addEventListener("click",()=>{e.selectTask(r)}),a.addEventListener("keydown",l=>{l.key!=="Enter"&&l.key!==" "||(l.preventDefault(),e.selectTask(r))})}),s.querySelectorAll("[data-task-trigger]").forEach(a=>{a.addEventListener("click",async r=>{r.stopPropagation(),!(a.disabled||a.getAttribute("aria-busy")==="true")&&await e.triggerTaskAction(a.getAttribute("data-task-trigger"))})}),s.querySelectorAll("[data-task-init]").forEach(a=>{a.addEventListener("click",async r=>{r.stopPropagation(),!(a.disabled||a.getAttribute("aria-busy")==="true")&&await e.triggerTaskAction(a.getAttribute("data-task-init"))})}),s.querySelectorAll("[data-task-operation-toggle]").forEach(a=>{a.addEventListener("click",()=>{e.toggleOperationOutputExpanded()})})}var $i={failed:0,running:1,queued:2,new:3,partial:4,success:5},Bd={access_mode:"\u63A5\u5165\u65B9\u5F0F",business_access_mode:"\u4E1A\u52A1\u94FE\u8DEF",entry_node_id:"\u5165\u53E3\u8282\u70B9",init_task_id:"\u521D\u59CB\u5316\u4EFB\u52A1",management_access_mode:"\u7BA1\u7406\u94FE\u8DEF",node_group_id:"\u8282\u70B9\u7EC4",profile_id:"\u534F\u8BAE\u6A21\u677F",probe_type:"\u63A2\u6D4B\u7C7B\u578B",reason:"\u89E6\u53D1\u539F\u56E0",relay_label:"\u4E2D\u8F6C\u6807\u7B7E",relay_node_id:"\u4E2D\u8F6C\u8282\u70B9",relay_strategy:"\u4E2D\u8F6C\u7B56\u7565",release_id:"\u53D1\u5E03\u8BB0\u5F55",requested_management_access_mode:"\u7533\u8BF7\u7684\u7BA1\u7406\u94FE\u8DEF",route_label:"\u94FE\u8DEF\u6807\u7B7E",ssh_user:"SSH \u7528\u6237",strategy_candidates:"\u5019\u9009\u7B56\u7565",system_template_id:"\u7CFB\u7EDF\u6A21\u677F",template:"\u521D\u59CB\u5316\u6A21\u677F",template_snapshot:"\u6A21\u677F\u5FEB\u7167",target_family:"\u76EE\u6807\u5730\u5740\u65CF",target_host:"\u76EE\u6807\u5730\u5740",target_port:"\u76EE\u6807\u7AEF\u53E3",timeout_ms:"\u8D85\u65F6",upstream_host:"\u4E0A\u6E38\u5730\u5740",upstream_port:"\u4E0A\u6E38\u7AEF\u53E3",user_ids:"\u7528\u6237\u5217\u8868"},Rd={direct:"\u76F4\u8FDE",relay:"\u4E2D\u8F6C",full_stack:"\u5168\u94FE\u8DEF",tcp:"TCP",ssh:"SSH",http:"HTTP",https:"HTTPS",ipv4:"IPv4",ipv6:"IPv6",manual_probe:"\u624B\u52A8\u590D\u63A2"},Od=6,Dd=300;function Si(t){let{appState:e,documentRef:s=document,escapeHtml:n,fetchImpl:a=fetch,formatDateTime:r,formatDuration:l,formatRelativeTime:$,formatTaskRound:w,getCollectionHealth:P=()=>null,getNodeDisplayName:C,getTaskDisplayTitle:N,getTaskSummary:y,isUnauthorizedError:k=()=>!1,nodeDetailHref:I=B=>`/node.html?id=${encodeURIComponent(B)}`,page:A,probeReasonLabel:m,probeStageLabel:h,refreshRuntimeData:R,renderCurrentContent:G,resolveDurationMs:W,resolveTaskNode:J,statusClassName:Y,statusText:Z,taskStatusClassName:X,taskStatusText:Q,terminalOperationHref:se=B=>`/terminal.html?operation_id=${encodeURIComponent(B)}#terminal-output-panel`,windowRef:F=window}=t,x=bi({appState:e,documentRef:s,fetchImpl:a,getCollectionHealth:P,getNodeDisplayName:C,isUnauthorizedError:k,refreshRuntimeData:R,renderCurrentContent:G,windowRef:F});function M(B){return B?.type==="init_alpine"||B?.type==="probe_node"}function u(B){return B?.type==="init_alpine"?"\u521D\u59CB\u5316":B?.type==="probe_node"?"\u63A2\u6D4B":B?.type||"\u4EFB\u52A1"}function o(B){let b=String(e.taskCenter.query||"").trim().toLowerCase(),V=String(e.taskCenter.status||"all").toLowerCase(),te=String(e.taskCenter.type||"all").toLowerCase(),ae=!!e.taskCenter.onlyActionable;return B.filter(ne=>{let q=J(ne,e.nodes),le=String(ne.status||"new").toLowerCase(),ue=String(ne.type||"").toLowerCase(),me=[ne.id,N(ne),y(ne),q?C(q):ne.node_id||"",ne.trigger||""].join(" ").toLowerCase();return!(b&&!me.includes(b)||V!=="all"&&le!==V||te!=="all"&&ue!==te||ae&&!M(ne))}).sort((ne,q)=>{let le=$i[String(ne.status||"new").toLowerCase()]??9,ue=$i[String(q.status||"new").toLowerCase()]??9;return le!==ue?le-ue:String(q.scheduled_at||q.created_at||"").localeCompare(String(ne.scheduled_at||ne.created_at||""))})}function c(B){if(B.length===0){e.taskCenter.selectedTaskId=null,e.taskCenter.operationOutputExpanded=!1;return}let b=e.taskCenter.selectedTaskId;b&&B.some(V=>V.id===b)||(e.taskCenter.selectedTaskId=null,e.taskCenter.operationOutputExpanded=!1)}function v(B){let b=e.taskCenter.pendingActionTaskIds;return b instanceof Set?b.has(B):Array.isArray(b)?b.includes(B):!1}function g(B,{fullLabel:b}){let V=v(B.id),te=V?"\u590D\u63A2\u4E2D":b?"\u7ACB\u5373\u590D\u63A2":"\u590D\u63A2";return`<button class="button ghost task-action-button${V?" is-loading":""}" type="button" data-task-trigger="${n(B.id)}"${V?' disabled aria-busy="true"':""}>${te}</button>`}function T(B){return B.type==="probe_node"?g(B,{fullLabel:!1}):B.type==="init_alpine"?'<span class="tiny muted">\u9009\u4E2D\u67E5\u770B\u5904\u7F6E</span>':'<span class="tiny muted">\u65E0\u76F4\u63A5\u52A8\u4F5C</span>'}function _(B){return String(B||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim()}function H(B){return B?.operation_id&&e.operations.find(b=>b.id===B.operation_id)||null}function L(B,b){return!B||!Array.isArray(B.targets)?null:B.targets.find(V=>V.node_id===b?.node_id)||B.targets[0]||null}function D(B){return!B?.id||!Array.isArray(e.probes)?null:e.probes.find(b=>b.task_id===B.id)||null}function i(B){let b=W(B);return b==null?null:l(b)}function d(B){let b=B.scheduled_at||B.created_at;if(!b)return"<span>-</span>";let V=new Date(b),te=Number.isNaN(V.getTime())?"":V.toISOString();return`<time datetime="${n(te)}" title="${n(r(b))}">${n($(b))}</time>`}function f(B){let b=Number(B||0);return b>0?`\u6BCF\u8F6E ${b} \u53F0`:"\u6BCF\u8F6E\u8986\u76D6\u5168\u90E8\u7B26\u5408\u6761\u4EF6\u8282\u70B9"}function p(B,b){return b?.status==="error"?{tone:"badge badge-degraded",label:"\u5DE1\u68C0\u72B6\u6001\u672A\u77E5",detail:`\u5E73\u53F0\u4E0A\u4E0B\u6587\u8BFB\u53D6\u5931\u8D25\uFF08${b.error||"\u672A\u77E5\u539F\u56E0"}\uFF09\uFF0C\u6B64\u5904\u7684\u542F\u7528\u72B6\u6001\u4E0D\u53EF\u4FE1\u3002${b.ok_at?`\u6700\u8FD1\u6210\u529F\u8BFB\u53D6\uFF1A${$(b.ok_at)}\u3002`:"\u5C1A\u65E0\u6210\u529F\u8BFB\u53D6\u8BB0\u5F55\u3002"}`}:B?.enabled?B.running?{tone:"badge badge-running",label:"\u5DE1\u68C0\u8FDB\u884C\u4E2D",detail:O(B)}:B.last_error?{tone:"badge badge-degraded",label:"\u5DE1\u68C0\u6700\u8FD1\u5F02\u5E38",detail:`${B.last_error}\u3002${O(B)}`}:{tone:"badge badge-active",label:"\u5DE1\u68C0\u7A7A\u95F2",detail:O(B)}:{tone:"badge badge-new",label:"\u5468\u671F\u5DE1\u68C0\u672A\u542F\u7528",detail:`\u5173\u95ED\u72B6\u6001\u4E0B\u4EFB\u52A1\u53EA\u6765\u81EA\u8282\u70B9\u6CE8\u518C\u548C\u4F60\u624B\u52A8\u89E6\u53D1\u7684\u590D\u63A2\u3002${B?.interval_ms?`\uFF08\u8282\u594F ${l(B.interval_ms)}\uFF0C${f(B.batch_size)}\uFF09`:""}`}}function O(B){let b=[];return B?.last_run_summary&&b.push(z(B.last_run_summary)),B?.last_finished_at&&b.push(`\u5B8C\u6210\u4E8E ${$(B.last_finished_at)}`),B?.next_run_at&&b.push(`\u4E0B\u4E00\u8F6E ${$(B.next_run_at)}`),b.length===0?`\u8FD8\u6CA1\u6709\u5468\u671F\u5DE1\u68C0\u8BB0\u5F55\uFF0C${f(B?.batch_size)}\u3002`:`${b.join(" \xB7 ")}\u3002`}function z(B){if(!B||typeof B!="object")return"\u8FD8\u6CA1\u6709\u5468\u671F\u5DE1\u68C0\u8BB0\u5F55";let b=Number(B.total||0),V=Number(B.success||0),te=Number(B.failed||0),ae=Number(B.skipped||0);if(b<=0&&te<=0&&ae<=0)return"\u6700\u8FD1\u4E00\u8F6E\u6CA1\u6709\u53EF\u5DE1\u68C0\u8282\u70B9";let ne=[`\u5DE1\u68C0 ${b} \u53F0`,`\u6210\u529F ${V} \u53F0`];return te>0&&ne.push(`\u5931\u8D25 ${te} \u53F0`),ae>0&&ne.push(`\u8DF3\u8FC7 ${ae} \u53F0`),ne.join(" \xB7 ")}function K(B){let b=String(B||"").toLowerCase();return{bootstrap_register:"bootstrap \u6CE8\u518C",bootstrap_refresh:"bootstrap \u5237\u65B0",bootstrap_auto_probe:"\u6CE8\u518C\u540E\u81EA\u52A8\u9996\u63A2",scheduled_probe:"\u5468\u671F\u5DE1\u68C0\u8C03\u5EA6",manual_probe:"\u624B\u52A8\u590D\u63A2",manual:"\u624B\u52A8\u89E6\u53D1",init_alpine:"\u521D\u59CB\u5316\u4EFB\u52A1",publish_proxy_config:"\u4EE3\u7406\u914D\u7F6E\u53D1\u5E03",restart_service:"\u670D\u52A1\u91CD\u542F",system_user_apply:"\u7CFB\u7EDF\u7528\u6237\u4E0B\u53D1",system_template_apply:"\u7CFB\u7EDF\u6A21\u677F\u4E0B\u53D1"}[b]||b||"-"}function j(B,b){let V=String(B||"").toLowerCase();if(typeof b=="boolean")return b?"\u662F":"\u5426";if(Array.isArray(b))return b.length>0?b.map(ae=>j(V,ae)).join(" / "):"\u7A7A";if(b!==null&&typeof b=="object")return JSON.stringify(b);let te=String(b??"");return V==="timeout_ms"?l(Number(te)||0):(V.endsWith("access_mode")||V==="probe_type"||V==="reason")&&Rd[te.toLowerCase()]||te}function S(B,{escapeHtmlFn:b}){let V=B.reason_code||B.error_message,te=V?m(V):null;return`
      <div class="task-probe-evidence">
        ${[["\u539F\u56E0",te],["\u5931\u8D25\u9636\u6BB5",B.error_stage?h(B.error_stage):null],["\u63A2\u6D4B\u76EE\u6807",B.target||null],["\u8017\u65F6",Number.isFinite(Number(B.latency_ms))?l(Number(B.latency_ms)):null],["\u5065\u5EB7\u5206",B.health_score==null?null:`${B.health_score} / 100`],["\u539F\u59CB\u9519\u8BEF",B.error_message&&m(B.error_message)!==te?B.error_message:null]].filter(([,ne])=>ne!=null&&ne!=="").map(([ne,q])=>`
              <div class="kv-row">
                <span>${b(ne)}</span>
                <strong>${b(String(q))}</strong>
              </div>
            `).join("")}
      </div>
    `}function E(){let B=e.tasks,b=e.platform?.probe_scheduler||null,V=P("tasks"),te=P("platform-context"),ae=p(b,te),ne=ce=>String(ce.status||"new").toLowerCase(),q=B.filter(ce=>ne(ce)==="failed").length,le=B.filter(ce=>ne(ce)==="running").length,ue=B.filter(ce=>ne(ce)==="success").length,me=B.filter(ce=>ne(ce)==="new"||ne(ce)==="queued").length,be=o(B);c(be);let de=be.find(ce=>ce.id===e.taskCenter.selectedTaskId)||null,ye=be.length?be.map(ce=>{let Fe=J(ce,e.nodes),ut=de?.id===ce.id,pt=i(ce);return`
              <tr class="${ut?"task-row-selected":""}" data-task-select="${n(ce.id)}" tabindex="0" aria-label="${n(`${N(ce)}\uFF0C${Fe?C(Fe):"\u672A\u5173\u8054\u8282\u70B9"}\uFF0C${Q(ce.status)}${ut?"\uFF0C\u5DF2\u9009\u4E2D":"\uFF0C\u56DE\u8F66\u67E5\u770B\u5904\u7F6E\u8BE6\u60C5"}`)}">
                <td><div class="node-meta"><span class="node-name">${n(N(ce))}</span><span class="node-id mono">${n(ce.id)}</span></div></td>
                <td class="task-node-cell">${n(Fe?C(Fe):ce.node_id||"-")}</td>
                <td><div class="task-status-cell"><span class="${X(ce.status)}">${Q(ce.status)}</span><span class="tiny muted">${n(w(ce))}${pt?` \xB7 ${n(pt)}`:""}</span></div></td>
                <td>${d(ce)}</td>
                <td class="task-summary-cell task-col-summary"><span class="task-summary-text">${n(y(ce))}</span></td>
                <td>${T(ce)}</td>
              </tr>
            `}).join(""):`
        <tr>
          <td colspan="6">
            <div class="empty">${B.length>0?'\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u5339\u914D\u4EFB\u52A1\u3002<button class="button ghost link-like" type="button" id="task-filters-reset-inline">\u6E05\u7A7A\u7B5B\u9009</button>':V?.status==="error"?`\u4EFB\u52A1\u6570\u636E\u8BFB\u53D6\u5931\u8D25\uFF08${n(V.error||"\u672A\u77E5\u539F\u56E0")}\uFF09\uFF0C\u8FD9\u91CC\u7684 0 \u6761\u4E0D\u4EE3\u8868\u6CA1\u6709\u4EFB\u52A1\u3002<button class="button ghost link-like" type="button" id="task-load-retry">\u91CD\u8BD5</button>`:"\u5F53\u524D\u8FD8\u6CA1\u6709\u771F\u5B9E\u4EFB\u52A1\u3002\u4E0B\u4E00\u53F0\u65B0\u8282\u70B9\u5B8C\u6210 bootstrap \u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u51FA\u73B0\u521D\u59CB\u5316\u548C\u9996\u63A2\u4EFB\u52A1\u3002"}</div>
          </td>
        </tr>
      `,qe=de?J(de,e.nodes):null,he=de?H(de):null,_e=de?D(de):null,fe=de&&he?L(he,de):null,He=_(fe?.output_text||fe?.output?.join(`
`)||""),Ue=He?He.split(`
`):[],Ae=!!e.taskCenter.operationOutputExpanded,Je=40,re=Ae||Ue.length<=Je?He:Ue.slice(-Je).join(`
`),we=String(de?.status||"new").toLowerCase(),Me=["success","failed","partial"].includes(we),je=de?i(de):null,dt=de?[["\u4EFB\u52A1\u7C7B\u578B",u(de)],["\u89E6\u53D1\u65B9\u5F0F",K(de.trigger)],["\u76EE\u6807\u8282\u70B9",qe?C(qe):de.node_id||"-"],["\u5F53\u524D\u72B6\u6001",Q(de.status)],["\u6267\u884C\u8F6E\u6B21",w(de)],["\u8BA1\u5212\u65F6\u95F4",r(de.scheduled_at||de.created_at)],je?["\u672C\u6B21\u8017\u65F6",je]:null,["\u5173\u8054\u6267\u884C",de.operation_id||"\u65E0"]].filter(Boolean):[],ze=de?Object.entries(de.payload||{}).filter(([,ce])=>ce!==null&&ce!==""&&ce!==!1):[],Ve=ze.slice(0,Od*2).map(([ce,Fe])=>[Bd[String(ce).toLowerCase()]||ce,j(ce,Fe)]),$t=Array.isArray(de?.log_excerpt)?de.log_excerpt:[],ct=de?N(de):null,St=he?{title:"\u5173\u8054\u6267\u884C\u56DE\u663E",lead:"\u8FD9\u91CC\u5C55\u793A\u5F53\u524D\u4EFB\u52A1\u7ED1\u5B9A\u7684\u771F\u5B9E\u6267\u884C\u7ED3\u679C\uFF0C\u5B8C\u6574\u89C6\u56FE\u53EF\u8DF3\u5230\u8FD0\u7EF4\u7EC8\u7AEF\u3002"}:_e?{title:"\u63A2\u6D4B\u7ED3\u8BBA",lead:"\u8FD9\u6761\u4EFB\u52A1\u7531\u63A7\u5236\u9762\u76F4\u63A5\u63A2\u6D4B\u5B8C\u6210\uFF0C\u4E0B\u9762\u662F\u63A2\u6D4B\u8BB0\u5F55\u91CC\u7684\u7ED3\u8BBA\u3002"}:we==="running"?{title:"\u6267\u884C\u56DE\u663E",lead:"\u4EFB\u52A1\u6B63\u5728\u6267\u884C\uFF0C\u63A7\u5236\u9762\u4F1A\u5728\u62FF\u5230\u7ED3\u679C\u540E\u5237\u65B0\u8FD9\u4E00\u680F\u3002"}:Me?{title:"\u6267\u884C\u56DE\u663E",lead:"\u8FD9\u7C7B\u4EFB\u52A1\u7531\u63A7\u5236\u9762\u76F4\u63A5\u6267\u884C\uFF0C\u6CA1\u6709\u751F\u6210\u6267\u884C\u6216\u63A2\u6D4B\u8BB0\u5F55\uFF1B\u5931\u8D25\u539F\u56E0\u770B\u4E0B\u65B9\u4EFB\u52A1\u6458\u8981\u65E5\u5FD7\u3002"}:{title:"\u6267\u884C\u56DE\u663E",lead:"\u4EFB\u52A1\u8FD8\u6CA1\u5F00\u59CB\u6267\u884C\uFF0C\u6682\u65F6\u6CA1\u6709\u53EF\u770B\u7684\u56DE\u663E\u3002"},Dt=de?`
        <aside class="aside-stack tasks-detail-rail">
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u4EFB\u52A1\u6458\u8981</h3><p>\u628A\u5F53\u524D\u4EFB\u52A1\u7684\u4E0A\u4E0B\u6587\u548C\u5904\u7F6E\u5165\u53E3\u6536\u5728\u4E00\u4FA7\u3002</p></div></div>
              <div class="detail-kv task-detail-kv">
                ${dt.map(([ce,Fe])=>`
                      <div class="kv-row">
                        <span>${n(ce)}</span>
                        <strong>${n(String(Fe))}</strong>
                      </div>
                    `).join("")}
              </div>
              <div class="task-detail-actions">
                ${qe?`<a class="button ghost" href="${I(qe.id)}">\u524D\u5F80\u8282\u70B9</a>`:""}
                ${he?`<a class="button ghost" href="${se(he.id)}">\u67E5\u770B\u5B8C\u6574\u6267\u884C</a>`:""}
                ${de.type==="probe_node"?g(de,{fullLabel:!0}):""}
                ${de.type==="init_alpine"?`<button class="button ghost task-action-button${v(de.id)?" is-loading":""}" type="button" data-task-init="${n(de.id)}"${v(de.id)?' disabled aria-busy="true"':""}>${v(de.id)?"\u521D\u59CB\u5316\u4E2D...":"\u91CD\u65B0\u521D\u59CB\u5316"}</button>`:""}
              </div>
            </div>
          </section>
          <section class="panel task-operation-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${n(St.title)}</h3>
                  <p>${n(St.lead)}</p>
                </div>
                ${he?`<span class="${Y(fe?.status||he.status)}">${Z(fe?.status||he.status)}</span>`:_e?`<span class="${_e.success?"badge badge-active":"badge badge-degraded"}">${_e.success?"\u63A2\u6D4B\u901A\u8FC7":"\u63A2\u6D4B\u5931\u8D25"}</span>`:""}
              </div>
              ${he?`
                    <div class="task-operation-meta">
                      <div class="task-operation-kv"><span>\u6267\u884C\u65B9\u5F0F</span><strong>${n(he.mode==="script"?"\u811A\u672C":"\u547D\u4EE4")}</strong></div>
                      <div class="task-operation-kv"><span>\u6267\u884C\u8BB0\u5F55</span><strong class="mono">${n(he.id)}</strong></div>
                      <div class="task-operation-kv"><span>\u76EE\u6807\u56DE\u663E</span><strong>${n(fe?.hostname||de?.node_id||"-")}</strong></div>
                      <div class="task-operation-kv"><span>\u5B8C\u6210\u65F6\u95F4</span><strong>${n(fe?.finished_at?$(fe.finished_at):he.finished_at?$(he.finished_at):"\u672A\u5B8C\u6210")}</strong></div>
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
                        <span>${n(fe?.summary||he.title||"\u6267\u884C\u56DE\u663E")}</span>
                        <span>${n(fe?.transport_label||"-")}</span>
                      </div>
                      <pre class="task-linked-output">${n(re||"[\u65E0\u5B8C\u6574\u8F93\u51FA] \u5F53\u524D\u6267\u884C\u8BB0\u5F55\u672A\u8FD4\u56DE\u6807\u51C6\u8F93\u51FA\u6216\u9519\u8BEF\u8F93\u51FA\u3002")}</pre>
                    </div>
                  `:_e?S(_e,{escapeHtmlFn:n}):'<div class="empty">\u5F53\u524D\u4EFB\u52A1\u6CA1\u6709\u53EF\u5C55\u793A\u7684\u6267\u884C\u6216\u63A2\u6D4B\u8BB0\u5F55\u3002</div>'}
            </div>
          </section>
          <section class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u4EFB\u52A1\u6458\u8981\u65E5\u5FD7</h3><p>\u4EFB\u52A1\u4FA7\u7559\u4E0B\u7684\u6458\u5F55\uFF0C\u901A\u5E38\u662F\u5224\u65AD\u5931\u8D25\u539F\u56E0\u6700\u76F4\u63A5\u7684\u4E00\u624B\u4FE1\u606F\u3002</p></div></div>
              <div class="event-list task-log-list">
                ${$t.length>0?$t.map(ce=>`
                            <div class="event">
                              <p>${n(ce)}</p>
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
                              <span>${n(ce)}</span>
                              <strong>${n(String(Fe))}</strong>
                            </div>
                          `).join("")}
                    </div>
                    ${ze.length>Ve.length?`<p class="tiny muted">\u53E6\u6709 ${ze.length-Ve.length} \u9879\u7A7A\u503C\u6216\u91CD\u590D\u53C2\u6570\u672A\u5C55\u793A\u3002</p>`:""}
                  `:'<div class="empty">\u5F53\u524D\u4EFB\u52A1\u6CA1\u6709\u989D\u5916\u53C2\u6570\u3002</div>'}
            </div>
          </section>
        </aside>
      `:"";e.taskCenter.lastRefreshedAt||(e.taskCenter.lastRefreshedAt=new Date().toISOString());let Ht=r(e.taskCenter.lastRefreshedAt),Ke=e.taskCenter.lastRefreshedAt?Math.max(0,Math.round((Date.now()-new Date(e.taskCenter.lastRefreshedAt).getTime())/1e3)):null,xt=Ke!=null&&Ke>Dd;return`
      <section class="panel fade-up tasks-list-panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u4EFB\u52A1\u6C60</h3>
              <p>\u6309\u5904\u7F6E\u4F18\u5148\u7EA7\u6392\u5E8F\uFF1A\u5931\u8D25\u548C\u5728\u6267\u884C\u7684\u4EFB\u52A1\u6392\u5728\u6700\u524D\u3002</p>
            </div>
            <div class="provider-pill">${ct?`\u5DF2\u9009\uFF1A${n(ct)}`:`\u5171 ${be.length} \u6761${V?.status==="error"?" \xB7 \u672A\u786E\u8BA4":""}`}</div>
          </div>
          <div class="tasks-status-bar">
            <div class="tasks-counts">
              <span class="tasks-count${q>0?" danger":""}"><span>\u5931\u8D25</span><strong>${q}</strong></span>
              <span class="tasks-count"><span>\u5F85\u5904\u7406</span><strong>${me}</strong></span>
              <span class="tasks-count${le>0?" running":""}"><span>\u6267\u884C\u4E2D</span><strong>${le}</strong></span>
              <span class="tasks-count${ue>0?" success":""}"><span>\u5DF2\u6210\u529F</span><strong>${ue}</strong></span>
              <span class="tasks-count muted"><span>\u7B5B\u9009\u540E</span><strong>${be.length} / ${B.length}</strong></span>
            </div>
            <div class="tasks-scheduler-note">
              <span class="${ae.tone}">${n(ae.label)}</span>
              <span class="tiny">${n(ae.detail)}</span>
            </div>
          </div>
          <div class="tasks-filter-toolbar">
            <div class="field tasks-filter-toolbar-search">
              <label for="task-query">\u641C\u7D22\u4EFB\u52A1</label>
              <input id="task-query" value="${n(e.taskCenter.query)}" placeholder="\u4EFB\u52A1\u540D / \u8282\u70B9\u540D / \u4EFB\u52A1 ID / \u89E6\u53D1\u65B9\u5F0F" />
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
            <span class="tiny muted${xt?" is-stale":""}" id="task-data-time">\u6570\u636E\u65F6\u95F4 ${n(Ht)}${xt?` \xB7 \u5DF2 ${Math.floor(Ke/60)} \u5206\u949F\u672A\u5237\u65B0\uFF0C\u53EF\u80FD\u5DF2\u8FC7\u671F`:""}</span>
          </div>
          ${e.taskCenter.message?`<div class="message ${e.taskCenter.message.type}" role="status" aria-live="polite">${n(e.taskCenter.message.text)}</div>`:""}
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
    `}function U(){A==="tasks"&&(_i({actions:x,documentRef:s}),x.syncAutoRefreshPoll())}return{renderTasksPage:E,setupTasksPage:U}}function xi(t){let{appState:e,daysUntil:s,documentRef:n,escapeHtml:a,fetchImpl:r=fetch,formatDate:l,formatRelativeTime:$,formatTokenUsage:w,getBootstrapCommand:P,getEffectiveTokenStatus:C,getPrimaryBootstrapToken:N,maskTokenValue:y,navigatorRef:k,page:I,renderCurrentContent:A,renderPlatformSshPanel:m,renderPlatformSshSummaryPanel:h,statusClassName:R,statusText:G,upsertBootstrapToken:W,windowRef:J}=t;function Y(){let X=e.tokens,Q=X.filter(o=>C(o)==="active"),se=X.filter(o=>C(o)==="disabled"),F=X.filter(o=>{let c=C(o);if(c==="expired"||c==="exhausted")return!0;let v=s(o.expires_at);return v!==null&&v<=7}),x=N(),M=e.tokenConsole.lastCreatedToken,u=X.length?X.map(o=>{let c=C(o),v=c==="disabled"?"\u91CD\u65B0\u542F\u7528":"\u505C\u7528",g=["active","disabled"].includes(c);return`
          <tr>
            <td>
              <div class="node-meta">
                <span class="node-name">${a(o.label||o.id)}</span>
                <span class="node-id mono">${a(o.id)}</span>
              </div>
            </td>
            <td><span class="${R(c)}">${G(c)}</span></td>
            <td>${w(o)}</td>
            <td>${l(o.expires_at)}</td>
            <td>
              <div class="ops-inline-meta">
                <strong>${o.last_used_at?$(o.last_used_at):"\u672A\u4F7F\u7528"}</strong>
                ${o.last_used_node_id?`<span class="tiny mono">${a(o.last_used_node_id)}</span>`:""}
              </div>
            </td>
            <td>${o.created_at?$(o.created_at):"-"}</td>
            <td>${a(o.note||"-")}</td>
            <td>
              <div class="token-actions">
                <button class="button ghost token-table-button" type="button" data-token-copy="${a(o.id)}">\u590D\u5236\u63A5\u7BA1\u547D\u4EE4</button>
                ${g?`<button class="button quiet token-inline-action" type="button" data-token-toggle="${a(o.id)}" data-next-status="${c==="disabled"?"active":"disabled"}">${v}</button>`:`<button class="button quiet token-inline-action" type="button" data-token-edit-limit="${a(o.id)}">\u8C03\u6574\u4E0A\u9650</button>`}
              </div>
              <div class="tiny token-inline-note">${a(y(o.token))}</div>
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
        <article class="panel"><div class="panel-body"><div class="stat-label">\u53EF\u7528\u4EE4\u724C</div><div class="stat-value">${Q.length}</div><div class="stat-foot">\u5F53\u524D\u8FD8\u80FD\u76F4\u63A5\u7528\u4E8E\u8282\u70B9\u7EB3\u7BA1\u7684\u5165\u53E3\u4EE4\u724C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u5DF2\u505C\u7528</div><div class="stat-value">${se.length}</div><div class="stat-foot">\u4EBA\u4E3A\u6536\u56DE\u6216\u6682\u65F6\u51BB\u7ED3\u7684\u4EE4\u724C\uFF0C\u4E0D\u4F1A\u518D\u5141\u8BB8\u65B0\u8282\u70B9\u6CE8\u518C\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u9700\u5173\u6CE8</div><div class="stat-value">${F.length}</div><div class="stat-foot">\u5DF2\u8FC7\u671F\u3001\u5DF2\u7528\u5C3D\uFF0C\u6216 7 \u5929\u5185\u5230\u671F\u7684\u4EE4\u724C\u6570\u91CF\u3002</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">\u7D2F\u8BA1\u6CE8\u518C</div><div class="stat-value">${X.reduce((o,c)=>o+Number(c.uses||0),0)}</div><div class="stat-foot">\u6240\u6709\u4EE4\u724C\u5386\u53F2\u89E6\u53D1\u8FC7\u7684\u7EB3\u7BA1\u6B21\u6570\u3002</div></div></article>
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
                <tbody>${u}</tbody>
              </table>
            </div>
          </div>
        </article>
        <aside class="aside-stack">
          ${h?h():m()}
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>\u9ED8\u8BA4\u5165\u53E3\u4EE4\u724C</h3><p>${x?"\u8FD9\u91CC\u4EC5\u4FDD\u7559\u5F53\u524D\u4F18\u5148\u4EE4\u724C\u7684\u72B6\u6001\u6458\u8981\uFF0C\u4E0D\u518D\u628A\u7EB3\u7BA1\u6B65\u9AA4\u94FA\u5728\u4EE4\u724C\u9875\u3002":"\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u4EE4\u724C\uFF0C\u8BF7\u5148\u521B\u5EFA\u4E00\u6761\u53EF\u7528\u5165\u53E3\u3002"} </p></div></div>
              <div class="detail-kv">
                <div class="kv-row"><span>\u4E3B\u4EE4\u724C</span><strong>${x?a(x.label||x.id):"\u672A\u914D\u7F6E"}</strong></div>
                <div class="kv-row"><span>\u4EE4\u724C\u503C</span><strong class="mono">${x?a(y(x.token)):"-"}</strong></div>
                <div class="kv-row"><span>\u6709\u6548\u671F</span><strong>${x?l(x.expires_at):"-"}</strong></div>
                <div class="kv-row"><span>\u7D2F\u8BA1\u4F7F\u7528</span><strong>${x?w(x):"-"}</strong></div>
              </div>
              <div class="modal-actions" style="margin-top:12px;">
                <button class="button ghost" type="button" id="copy-primary-token"${x?"":" disabled"}>\u590D\u5236\u4EE4\u724C\u503C</button>
                <a class="button primary" href="/nodes.html">\u53BB\u8282\u70B9\u6E05\u5355\u7EB3\u7BA1</a>
              </div>
            </div>
          </article>
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>${M?"\u6700\u8FD1\u521B\u5EFA":"\u8BBE\u8BA1\u91CD\u70B9"}</h3><p>${M?"\u65B9\u4FBF\u4F60\u9A6C\u4E0A\u628A\u4E09\u6B65\u53D1\u7ED9\u65B0\u673A\u5668\u3002":"\u5148\u628A\u5165\u53E3\u7BA1\u7406\u505A\u597D\uFF0C\u540E\u9762\u7EB3\u7BA1\u624D\u4E0D\u4F1A\u4E71\u3002"} </p></div></div>
              ${M?`
                    <div class="event-list">
                      <div class="event"><strong>${a(M.label||M.id)}</strong><p>\u4EE4\u724C\u503C\uFF1A<span class="mono">${a(M.token)}</span></p></div>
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
    `}function Z(){I==="tokens"&&(n.getElementById("copy-primary-token")?.addEventListener("click",async X=>{let Q=N(),se=X.currentTarget.textContent,F=await k.clipboard.writeText(Q?.token||"").then(()=>!0,()=>!1);X.currentTarget.textContent=F?"\u5DF2\u590D\u5236\u4EE4\u724C":"\u590D\u5236\u5931\u8D25",J.setTimeout(()=>{X.currentTarget.textContent=se},1600)}),n.querySelectorAll("[data-token-copy]").forEach(X=>{X.addEventListener("click",async Q=>{let se=Q.currentTarget.dataset.tokenCopy,F=e.tokens.find(u=>u.id===se),x=Q.currentTarget.textContent,M=await k.clipboard.writeText(P(F?.token||"")).then(()=>!0,()=>!1);Q.currentTarget.textContent=M?"\u5DF2\u590D\u5236\u4E09\u6B65":"\u590D\u5236\u5931\u8D25",J.setTimeout(()=>{Q.currentTarget.textContent=x},1600)})}),n.querySelectorAll("[data-token-toggle]").forEach(X=>{X.addEventListener("click",async Q=>{let se=Q.currentTarget.dataset.tokenToggle,F=Q.currentTarget.dataset.nextStatus||"disabled",x=e.tokens.find(M=>M.id===se);if(x&&!(F==="disabled"&&!await Se({title:"\u505C\u7528\u6CE8\u518C\u4EE4\u724C",message:`\u786E\u8BA4\u505C\u7528\u4EE4\u724C\u201C${x.label||x.id}\u201D\u5417\uFF1F\u505C\u7528\u540E\u8BE5\u4EE4\u724C\u65E0\u6CD5\u518D\u6CE8\u518C\u65B0\u8282\u70B9\uFF0C\u5DF2\u6CE8\u518C\u8282\u70B9\u4E0D\u53D7\u5F71\u54CD\u3002`,confirmLabel:"\u505C\u7528",danger:!0}))){Q.currentTarget.disabled=!0;try{let M=await r(`/api/v1/bootstrap-tokens/${encodeURIComponent(x.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:F})}),u=await M.json();if(!M.ok)throw new Error(u.details?.join("\uFF0C")||u.message||"\u66F4\u65B0\u5931\u8D25");W(u.token),ie(F==="disabled"?`\u5DF2\u505C\u7528\u4EE4\u724C\u201C${x.label||x.id}\u201D`:`\u5DF2\u542F\u7528\u4EE4\u724C\u201C${x.label||x.id}\u201D`,{tone:"ok"}),A()}catch(M){Q.currentTarget.disabled=!1,ie(M instanceof Error?M.message:"\u66F4\u65B0\u5931\u8D25",{tone:"danger"})}}})}),n.querySelectorAll("[data-token-edit-limit]").forEach(X=>{X.addEventListener("click",async Q=>{let se=Q.currentTarget.dataset.tokenEditLimit,F=e.tokens.find(o=>o.id===se);if(!F)return;let x=F.max_uses??"",M=await ka({title:"\u8C03\u6574\u4EE4\u724C\u4F7F\u7528\u4E0A\u9650",message:`\u4EE4\u724C\u201C${F.label||F.id}\u201D\u5F53\u524D\u5DF2\u7528 ${F.uses??0} \u6B21\u3002\u8F93\u5165\u65B0\u7684\u6700\u5927\u4F7F\u7528\u6B21\u6570\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u3002`,inputType:"number",placeholder:"\u7559\u7A7A\u8868\u793A\u4E0D\u9650",defaultValue:String(x),confirmLabel:"\u4FDD\u5B58"});if(M===null)return;let u=M.trim()===""?null:Number(M.trim());if(u!==null&&(!Number.isFinite(u)||u<0)){ie("\u8BF7\u8F93\u5165\u6709\u6548\u7684\u975E\u8D1F\u6574\u6570\uFF0C\u6216\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u3002",{tone:"warn"});return}Q.currentTarget.disabled=!0;try{let o=await r(`/api/v1/bootstrap-tokens/${encodeURIComponent(F.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({max_uses:u})}),c=await o.json();if(!o.ok)throw new Error(c.details?.join("\uFF0C")||c.message||"\u66F4\u65B0\u5931\u8D25");W(c.token),ie("\u4EE4\u724C\u6700\u5927\u4F7F\u7528\u6B21\u6570\u5DF2\u66F4\u65B0",{tone:"ok"}),A()}catch(o){Q.currentTarget.disabled=!1,ie(o instanceof Error?o.message:"\u66F4\u65B0\u5931\u8D25",{tone:"danger"})}})}))}return{renderTokensPage:Y,setupTokensPage:Z}}var Hd=Object.freeze({enabled:!1,mode:"disabled",default_version:"",mirror_base_url:"",auto_sync:!1,sync_status:"idle",last_sync_at:null,last_sync_message:"",artifact_count:0,supported_platforms:[]});function Ud(){return{...Hd,supported_platforms:[]}}function jd(t={}){let e={...Ud(),...t&&typeof t=="object"?t:{}};return e.enabled=!!e.enabled,e.auto_sync=!!e.auto_sync,e.default_version=String(e.default_version||"").trim(),e.mirror_base_url=String(e.mirror_base_url||"").trim(),e.sync_status=String(e.sync_status||"idle").trim().toLowerCase()||"idle",e.last_sync_message=String(e.last_sync_message||"").trim(),e.artifact_count=Number.isFinite(Number(e.artifact_count))?Number(e.artifact_count):0,e.supported_platforms=Array.isArray(e.supported_platforms)?e.supported_platforms.map(s=>String(s||"").trim()).filter(s=>s):[],e}function Fd(){let t=ee.platform||{},e=t.sing_box_distribution||t.singbox_distribution||t.distribution?.sing_box||t.distribution||{};return jd(e)}function qd(t){return t.sync_status==="success"&&t.enabled?"active":t.sync_status==="failed"?"failed":t.enabled&&!t.default_version||t.enabled&&!t.mirror_base_url||t.enabled?"degraded":"new"}function zd(t){return t.sync_status==="success"&&t.enabled?"\u5DF2\u5C31\u7EEA":t.sync_status==="failed"?"\u540C\u6B65\u5931\u8D25":t.enabled?!t.default_version||!t.mirror_base_url?"\u5F85\u5B8C\u5584":"\u5F85\u540C\u6B65":"\u672A\u542F\u7528"}function Gd(t){return t.enabled?t.auto_sync?"\u81EA\u52A8 + \u624B\u52A8":"\u624B\u52A8":"\u5173\u95ED"}function Vd(t){return t.sync_status==="success"?"\u6700\u8FD1\u540C\u6B65\u6210\u529F":t.sync_status==="running"?"\u540C\u6B65\u4E2D":t.sync_status==="failed"?"\u6700\u8FD1\u540C\u6B65\u5931\u8D25":t.sync_status==="never"?"\u672A\u540C\u6B65":"\u7B49\u5F85\u9996\u6B21\u540C\u6B65"}function Kd(t){let e=new Date(t);return!t||Number.isNaN(e.getTime())?"\u672A\u540C\u6B65":e.toLocaleString("zh-CN",{hour12:!1})}function Wd(t){return t.supported_platforms.length?t.supported_platforms.join(" / "):"\u5F85\u914D\u7F6E"}function wi(t={}){let{documentRef:e=document,escapeHtml:s,fetchImpl:n=fetch,formatPlatformPublicKeyPreview:a,formatPlatformSshBootstrapState:r,formatPlatformSshSource:l,getPlatformSshKeyState:$,navigatorRef:w=navigator,platformSshStatusClass:P,platformSshStatusLabel:C,renderCurrentContent:N,setPlatformContext:y,windowRef:k=window}=t;function I(){let R=Fd();return`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>sing-box \u5206\u53D1</h3>
              <p>\u914D\u7F6E\u5E73\u53F0\u9ED8\u8BA4\u4E8C\u8FDB\u5236\u5206\u53D1\u53C2\u6570\uFF0C\u4FDD\u5B58\u540E\u53EF\u624B\u52A8\u89E6\u53D1\u4E00\u6B21\u955C\u50CF\u540C\u6B65\u3002</p>
            </div>
            <span class="${qd(R)}">${zd(R)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u5206\u53D1\u6A21\u5F0F</span><strong>${Gd(R)}</strong></div>
            <div class="kv-row"><span>\u9ED8\u8BA4\u7248\u672C</span><strong class="mono">${s(R.default_version||"-")}</strong></div>
            <div class="kv-row"><span>\u955C\u50CF\u57FA\u5740</span><strong class="mono">${s(R.mirror_base_url||"-")}</strong></div>
            <div class="kv-row"><span>\u652F\u6301\u5E73\u53F0</span><strong class="mono">${s(Wd(R))}</strong></div>
            <div class="kv-row"><span>\u4EA7\u7269\u6570\u91CF</span><strong>${R.artifact_count}</strong></div>
            <div class="kv-row"><span>\u540C\u6B65\u72B6\u6001</span><strong>${Vd(R)}</strong></div>
            <div class="kv-row"><span>\u4E0A\u6B21\u540C\u6B65</span><strong>${Kd(R.last_sync_at)}</strong></div>
          </div>
          <form id="platform-singbox-distribution-form" class="ops-form-grid" style="margin-top:12px;">
            <label class="check-row">
              <input type="checkbox" name="enabled"${R.enabled?" checked":""} />
              <span>\u542F\u7528\u5E73\u53F0\u5206\u53D1</span>
            </label>
            <label class="check-row">
              <input type="checkbox" name="auto_sync"${R.auto_sync?" checked":""} />
              <span>\u542F\u7528\u81EA\u52A8\u540C\u6B65</span>
            </label>
            <div class="field">
              <label for="platform-singbox-default-version">\u9ED8\u8BA4\u7248\u672C</label>
              <input id="platform-singbox-default-version" name="default_version" value="${s(R.default_version)}" placeholder="\u4F8B\u5982\uFF1A1.11.7" />
            </div>
            <div class="field">
              <label for="platform-singbox-mirror-base-url">\u955C\u50CF\u57FA\u5740</label>
              <input id="platform-singbox-mirror-base-url" name="mirror_base_url" value="${s(R.mirror_base_url)}" placeholder="\u4F8B\u5982\uFF1Ahttps://your-panel.example.com/artifacts/sing-box" />
            </div>
          </form>
          ${R.last_sync_message?`<div class="message ${R.sync_status==="failed"?"error":"success"}" style="margin-top:10px;">${s(R.last_sync_message)}</div>`:""}
          <div class="modal-actions" style="margin-top:12px;">
            <button class="button primary" type="button" data-singbox-distribution-save>\u4FDD\u5B58\u914D\u7F6E</button>
            <button class="button ghost" type="button" data-singbox-distribution-sync>\u540C\u6B65\u955C\u50CF</button>
          </div>
        </div>
      </article>
    `}function A(){let R=$(),G=R.can_generate&&R.status!=="ready",W=!!R.public_key;return`${`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5E73\u53F0 SSH \u5BC6\u94A5</h3>
              <p>bootstrap \u6CE8\u5165\u548C\u63A7\u5236\u9762 SSH \u63A5\u7BA1\u5171\u7528\u8FD9\u4E00\u5957\u5BC6\u94A5\uFF0C\u5148\u628A\u5B83\u51C6\u5907\u597D\uFF0C\u8282\u70B9\u624D\u80FD\u771F\u6B63\u8FDB\u5165\u521D\u59CB\u5316\u3002</p>
            </div>
            <span class="${P(R)}">${C(R)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u6765\u6E90</span><strong>${l(R)}</strong></div>
            <div class="kv-row"><span>\u81EA\u52A8\u6CE8\u5165</span><strong>${r(R)}</strong></div>
            <div class="kv-row"><span>\u79C1\u94A5\u8DEF\u5F84</span><strong class="mono">${s(R.private_key_path||"-")}</strong></div>
            <div class="kv-row"><span>\u5F53\u524D\u72B6\u6001</span><strong>${s(R.note||"\u53EF\u7528\u4E8E bootstrap \u4E0E SSH \u63A5\u7BA1\u3002")}</strong></div>
          </div>
          <div class="event-list" style="margin-top:14px;">
            <div class="event">
              <strong>\u5F53\u524D\u516C\u94A5</strong>
              <p class="mono">${s(a(R))}</p>
            </div>
          </div>
          <div class="modal-actions" style="margin-top:12px;">
            ${G?'<button class="button primary" type="button" data-platform-generate-key>\u4E00\u952E\u751F\u6210\u5E73\u53F0\u5BC6\u94A5</button>':""}
            ${W?'<button class="button ghost" type="button" data-platform-copy-public-key>\u590D\u5236\u5E73\u53F0\u516C\u94A5</button>':""}
          </div>
        </div>
      </article>
    `}${I()}`}function m(){let R=$(),G=R.can_generate&&R.status!=="ready";return`
      <article class="panel">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>\u5E73\u53F0\u63A5\u7BA1</h3>
              <p>\u9996\u9875\u5148\u770B\u662F\u5426\u5177\u5907\u63A5\u7BA1\u80FD\u529B\uFF0C\u5B8C\u6574\u5BC6\u94A5\u4FE1\u606F\u653E\u5230\u4EE4\u724C\u9875\u96C6\u4E2D\u7EF4\u62A4\u3002</p>
            </div>
            <span class="${P(R)}">${C(R)}</span>
          </div>
          <div class="detail-kv">
            <div class="kv-row"><span>\u6765\u6E90</span><strong>${l(R)}</strong></div>
            <div class="kv-row"><span>\u81EA\u52A8\u6CE8\u5165</span><strong>${r(R)}</strong></div>
            <div class="kv-row"><span>\u5F53\u524D\u516C\u94A5</span><strong class="mono">${s(a(R))}</strong></div>
          </div>
          <div class="modal-actions overview-summary-actions">
            ${G?'<button class="button primary" type="button" data-platform-generate-key>\u751F\u6210\u5E73\u53F0\u5BC6\u94A5</button>':""}
            <a class="button ghost" href="/tokens.html">\u53BB\u4EE4\u724C\u9875\u67E5\u770B</a>
          </div>
        </div>
      </article>
    `}function h(){e.querySelectorAll("[data-platform-generate-key]").forEach(R=>{R.addEventListener("click",async G=>{let W=G.currentTarget,J=W.textContent;W.disabled=!0,W.textContent="\u751F\u6210\u4E2D...";try{let Y=await n("/api/v1/platform/ssh-key/generate",{method:"POST"}),Z=await Y.json();if(!Y.ok)throw new Error(Z.message||"\u751F\u6210\u5E73\u53F0 SSH \u5BC6\u94A5\u5931\u8D25");Z.platform_context&&y(Z.platform_context),N(),ie(Z.message||"\u5E73\u53F0 SSH \u5BC6\u94A5\u5DF2\u751F\u6210\uFF0C\u73B0\u5728\u65B0\u7684 bootstrap \u4F1A\u81EA\u52A8\u628A\u516C\u94A5\u5199\u5165\u8282\u70B9\u3002",{tone:"ok"})}catch(Y){W.disabled=!1,W.textContent=J,ie(Y instanceof Error?Y.message:"\u751F\u6210\u5E73\u53F0 SSH \u5BC6\u94A5\u5931\u8D25",{tone:"danger"})}})}),e.querySelectorAll("[data-platform-copy-public-key]").forEach(R=>{R.addEventListener("click",async G=>{let W=$(),J=await w.clipboard.writeText(W.public_key||"").then(()=>!0,()=>!1);G.currentTarget.textContent=J?"\u5DF2\u590D\u5236\u516C\u94A5":"\u590D\u5236\u5931\u8D25"})}),e.querySelectorAll("[data-singbox-distribution-save]").forEach(R=>{R.addEventListener("click",async G=>{let W=G.currentTarget,J=e.getElementById("platform-singbox-distribution-form");if(!J)return;let Y=W.textContent;W.disabled=!0,W.textContent="\u4FDD\u5B58\u4E2D...";try{let Z=new FormData(J),X={enabled:Z.get("enabled")==="on",auto_sync:Z.get("auto_sync")==="on",default_version:String(Z.get("default_version")||"").trim()||null,mirror_base_url:String(Z.get("mirror_base_url")||"").trim()||null},Q=await n("/api/v1/platform/sing-box-distribution",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(X)}),se=await Q.json().catch(()=>({}));if(!Q.ok)throw new Error(se.details?.join("\uFF0C")||se.message||"\u4FDD\u5B58\u5206\u53D1\u914D\u7F6E\u5931\u8D25");se.platform_context?y(se.platform_context):(se.sing_box_distribution||se.singbox_distribution)&&y({sing_box_distribution:se.sing_box_distribution||se.singbox_distribution}),N(),ie(se.message||"sing-box \u5206\u53D1\u914D\u7F6E\u5DF2\u4FDD\u5B58\u3002",{tone:"ok"})}catch(Z){W.disabled=!1,W.textContent=Y,ie(Z instanceof Error?Z.message:"\u4FDD\u5B58\u5206\u53D1\u914D\u7F6E\u5931\u8D25",{tone:"danger"})}})}),e.querySelectorAll("[data-singbox-distribution-sync]").forEach(R=>{R.addEventListener("click",async G=>{let W=G.currentTarget,J=W.textContent;W.disabled=!0,W.textContent="\u540C\u6B65\u4E2D...";try{let Y=await n("/api/v1/platform/sing-box-distribution/sync",{method:"POST"}),Z=await Y.json().catch(()=>({}));if(!Y.ok)throw new Error(Z.details?.join("\uFF0C")||Z.message||"\u89E6\u53D1\u955C\u50CF\u540C\u6B65\u5931\u8D25");Z.platform_context?y(Z.platform_context):(Z.sing_box_distribution||Z.singbox_distribution)&&y({sing_box_distribution:Z.sing_box_distribution||Z.singbox_distribution}),N(),ie(Z.message||"\u5DF2\u89E6\u53D1 sing-box \u955C\u50CF\u540C\u6B65\u3002",{tone:"ok"})}catch(Y){W.disabled=!1,W.textContent=J,ie(Y instanceof Error?Y.message:"\u89E6\u53D1\u955C\u50CF\u540C\u6B65\u5931\u8D25",{tone:"danger"})}})})}return{renderPlatformSshPanel:A,renderPlatformSshSummaryPanel:m,setupPlatformKeyActions:h}}function ki(t={}){let{windowRef:e=window}=t;function s(r){let l=new URLSearchParams(e.location.search),$=l.get("id")||l.get("node_id");return $&&r.find(w=>w.id===$)||null}function n(r){return`/node.html?id=${encodeURIComponent(r)}`}function a(r,l={}){let $=new URL("/shell.html",e.location.origin);return $.searchParams.set("node_id",r),l.autoOpen!==!1&&$.searchParams.set("auto_open_shell","1"),`${$.pathname}${$.search}`}return{getCurrentNode:s,nodeDetailHref:n,nodeShellHref:a}}function Ti(t){let{appState:e,documentRef:s=document,getNodeDisplayName:n,getNodeShellAutoLaunchHandled:a=()=>!1,getNodeTerminalPresetCommand:r,navigatorRef:l=navigator,page:$,renderCurrentContent:w,setNodeShellAutoLaunchHandled:P=()=>{},windowRef:C=window}=t;function N(I){let{clearNodeShellInputState:A,clearNodeShellPolling:m,closeNodeShellSession:h,createNodeShellSession:R,focusNodeShellTerminal:G,loadNodeShellSession:W,node:J,nodeShellScreenContent:Y,nodeShellView:Z,nodeShellWritable:X,patchNodeShellDom:Q,queuePresetCommand:se,resetNodeShellState:F,scheduleNodeShellPolling:x}=I;s.querySelectorAll("[data-node-terminal-preset]").forEach(M=>{M.addEventListener("click",async()=>{let u=r(M.dataset.nodeTerminalPreset);if(u){if(!X()){ie("\u5F53\u524D\u4F1A\u8BDD\u8FD8\u672A\u5C31\u7EEA\uFF0C\u8BF7\u5148\u6253\u5F00\u6216\u5237\u65B0 Web Shell\u3002",{tone:"warn"}),Q();return}try{await se(u),e.nodeTerminal.history=[u,...e.nodeTerminal.history.filter(o=>o!==u)].slice(0,20),e.nodeTerminal.historyIndex=-1,ie(`\u5DF2\u5C06\u201C${M.textContent.trim()}\u201D\u53D1\u9001\u5230 ${n(J)}\u3002`,{tone:"ok"}),Q(!0),G(),x(200,{resetTracker:!0})}catch(o){ie(o instanceof Error?o.message:"\u53D1\u9001\u547D\u4EE4\u5931\u8D25",{tone:"danger"}),Q()}}})}),s.getElementById("node-shell-terminal")?.addEventListener("click",()=>{G()}),s.getElementById("node-shell-open")?.addEventListener("click",async()=>{e.nodeTerminal.sessionStatus="starting",Q(!0),ie("\u6B63\u5728\u5EFA\u7ACB\u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019...",{tone:"info"});try{let M=await R(J.id);ie(`\u5DF2\u4E3A ${n(J)} \u5EFA\u7ACB Web Shell \u4F1A\u8BDD\u3002`,{tone:"ok"}),Q(!0),C.requestAnimationFrame(()=>{G()}),x(M.status==="open"?600:200,{resetTracker:!0})}catch(M){F(),ie(M instanceof Error?M.message:"\u521B\u5EFA\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),Q()}}),s.getElementById("node-shell-refresh")?.addEventListener("click",async()=>{if(e.nodeTerminal.sessionId)try{await W(e.nodeTerminal.sessionId,{forceScroll:!0}),ie("\u5F53\u524D Web Shell \u4F1A\u8BDD\u5DF2\u5237\u65B0\u3002",{tone:"ok"}),Q(!0),G(),x(600,{resetTracker:!0})}catch(M){ie(M instanceof Error?M.message:"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),Q()}}),s.getElementById("node-shell-close")?.addEventListener("click",async()=>{if(!(!e.nodeTerminal.sessionId||!await Se({title:"\u7ED3\u675F Web Shell \u4F1A\u8BDD",message:"\u4F1A\u8BDD\u4E2D\u6B63\u5728\u8FD0\u884C\u7684\u8FDB\u7A0B\u53EF\u80FD\u88AB\u7EC8\u6B62\u3002",confirmLabel:"\u7ED3\u675F\u4F1A\u8BDD",danger:!0})))try{await h(e.nodeTerminal.sessionId),A(),m(),ie("\u5F53\u524D Web Shell \u4F1A\u8BDD\u5DF2\u7ED3\u675F\u3002",{tone:"ok"}),Q(!0)}catch(u){ie(u instanceof Error?u.message:"\u5173\u95ED\u4F1A\u8BDD\u5931\u8D25",{tone:"danger"}),Q()}}),s.getElementById("node-shell-copy-output")?.addEventListener("click",async M=>{let u=Z.cleanTerminalScreenOutput(e.nodeTerminal.sessionOutput||Y()),o=M.currentTarget.textContent,c=await l.clipboard.writeText(u).then(()=>!0,()=>!1);M.currentTarget.textContent=c?"\u5DF2\u590D\u5236\u8F93\u51FA":"\u590D\u5236\u5931\u8D25",C.setTimeout(()=>{M.currentTarget.textContent=o},1600)})}function y(){let I=new URLSearchParams(C.location.search);if($==="shell"&&I.get("auto_open_shell")==="1"&&!a()){P(!0),C.setTimeout(()=>{s.getElementById("node-shell-open")?.click()},160);let A=new URL(C.location.href);A.searchParams.delete("auto_open_shell"),C.history.replaceState({},"",`${A.pathname}${A.search}${A.hash}`)}}function k(I,A){let{clearNodeShellPolling:m,focusNodeShellTerminal:h,scheduleNodeShellPolling:R}=A;if(I){R(1200),C.requestAnimationFrame(()=>{h()});return}m()}return{bindNodeShellEvents:N,handleNodeShellAutoOpen:y,handleNodeShellInitialFocus:k}}function Ci(t){let{isWritable:e,getSessionId:s,sendInput:n,onSendSuccess:a=()=>{},onError:r=()=>{},setTimeoutImpl:l=setTimeout,clearTimeoutImpl:$=clearTimeout}=t,w="",P=[],C=null,N=!1;function y(){C&&($(C),C=null),w="",P=[],N=!1}function k(){w&&(P.push(w),w="")}async function I(){if(N||P.length===0)return;if(!e()){y();return}let m=s();if(!m){y();return}let h=P.shift();if(h){N=!0;try{await n(m,h),a()}catch(R){y(),r(R);return}finally{N=!1}P.length>0&&I()}}function A(m,h={}){return!m||!e()?!1:h.immediate===!0?(k(),P.push(m),I(),!0):(w+=m,C&&$(C),C=l(()=>{C=null,k(),I()},60),!0)}return{clear:y,queue:A}}function Ei(t){let{getSessionId:e,getSessionStatus:s,getSnapshot:n,isContextActive:a,loadSession:r,onError:l=()=>{},setTimeoutImpl:$=setTimeout,clearTimeoutImpl:w=clearTimeout}=t,P=null,C=!1,N=0,y="";function k(){N=0,y=""}function I(){let G=n();return G?G===y?(N+=1,!1):(y=G,N=0,!0):(k(),!1)}function A(){return s()==="starting"?350:900}function m(){let G=s();return G==="starting"?!0:G!=="open"?!1:N<3}function h(){P&&(w(P),P=null),C=!1}function R(G=1200,W={}){if(h(),!a()||!e())return;W.resetTracker===!0&&k();let J=async()=>{if(C){P=$(J,A());return}let Y=e();if(!Y){h();return}C=!0;try{await r(Y)}catch(Z){l(Z),h();return}finally{C=!1}a()&&Y===e()&&m()?P=$(J,A()):P=null};P=$(J,G)}return{clear:h,recordActivity:I,resetTracker:k,schedule:R}}function Ii(t){let{appState:e,documentRef:s=document,escapeHtml:n,formatRelativeTime:a,isWritable:r,onQueueInput:l,onDisposeTerminal:$=()=>{},page:w,shellStatusClassName:P,shellStatusText:C,windowRef:N=window,getScreenContent:y}=t,k=null,I=null,A=null,m="",h=!1,R=null,G=null,W=0;function J(M){return String(M||"").replace(/\u001b\[[0-9;?]*[ -/]*[@-~]/g,"")}function Y(){return w==="shell"&&typeof N<"u"&&typeof N.Terminal=="function"}function Z(){m="",h=!1}function X(){typeof N<"u"&&R&&N.removeEventListener("resize",R),R=null,G?.disconnect(),G=null,W&&(N.cancelAnimationFrame(W),W=0),I=null,$(),k&&k.dispose(),k=null,A=null,Z()}function Q(){let M=s.getElementById("node-shell-terminal"),u=M?.closest(".single-terminal-window");if(!M||!Y())return u?.classList.remove("shell-xterm-ready"),null;if(k&&A===M)return u?.classList.add("shell-xterm-ready"),k;X();try{k=new N.Terminal({convertEol:!0,disableStdin:!r(),cursorBlink:!0,cursorStyle:"bar",fontFamily:'"SF Mono", "Cascadia Code", "JetBrains Mono", Consolas, monospace',fontSize:13,lineHeight:1.45,scrollback:5e3,scrollOnUserInput:!1,theme:{background:"#000000",foreground:"#f2f2f7",cursor:"#0a84ff",selectionBackground:"rgba(10, 132, 255, 0.24)",black:"#48484a",brightBlack:"#6e6e73",red:"#ff453a",green:"#30d158",yellow:"#ff9f0a",blue:"#0a84ff",magenta:"#bf5af2",cyan:"#64d2ff",white:"#f2f2f7"}}),N.FitAddon?.FitAddon&&(I=new N.FitAddon.FitAddon,k.loadAddon(I)),k.open(M),k.onData(c=>{let v=/[\r\n\u0003\u0004\u0009\u007f\u001b]/.test(c)||c.length>24;l(c,{immediate:v})}),k.attachCustomWheelEventHandler(c=>{let v=M.querySelector(".xterm-viewport");return v?v.scrollHeight>v.clientHeight:!0}),A=M,u?.classList.add("shell-xterm-ready");let o=()=>{W&&N.cancelAnimationFrame(W),W=N.requestAnimationFrame(()=>{W=0,I?.fit()})};return typeof N.ResizeObserver=="function"?(G=new N.ResizeObserver(o),G.observe(M)):(R=o,N.addEventListener("resize",R)),o(),k}catch{return X(),u?.classList.remove("shell-xterm-ready"),null}}function se(M={}){let u=s.getElementById("node-shell-screen"),o=Q(),c=!!e.nodeTerminal.sessionOutput,v=c?String(e.nodeTerminal.sessionOutput):y(),g=c?J(e.nodeTerminal.sessionOutput):v;if(!o){u&&(u.textContent=g);return}u&&(u.textContent=g);let T=!c;if(!M.forceReset&&!T&&!h&&v.startsWith(m)){let H=v.slice(m.length);H&&o.write(H)}else(v!==m||T!==h)&&(o.reset(),o.write(v));m=v,h=T,M.focusTerminal&&r()&&o.focus(),M.forceScroll&&o.scrollToBottom()}function F(M={}){let u=M.forceScroll===!0,o=e.nodeTerminal.sessionStatus,c=e.nodeTerminal.sessionId,v=r(),g=s.getElementById("node-shell-status"),T=s.getElementById("node-shell-transport"),_=s.getElementById("node-shell-note"),H=s.getElementById("node-shell-session-id"),L=s.getElementById("node-shell-updated-at"),D=s.getElementById("node-shell-head-left"),i=s.getElementById("node-shell-head-right"),d=s.getElementById("node-terminal-message"),f=s.getElementById("node-shell-open"),p=s.getElementById("node-shell-close"),O=s.getElementById("node-shell-refresh"),z=s.getElementById("node-shell-copy-output"),K=s.getElementById("node-shell-input-hint"),j=s.querySelector(".single-terminal-window");g&&(g.className=P(o),g.textContent=C(o)),T&&(T.textContent=e.nodeTerminal.sessionTransportLabel),_&&(_.textContent=e.nodeTerminal.sessionTransportNote),H&&(H.textContent=c||"\u672A\u521B\u5EFA"),L&&(L.textContent=e.nodeTerminal.sessionUpdatedAt?a(e.nodeTerminal.sessionUpdatedAt):"-"),D&&(D.textContent=e.nodeTerminal.sessionTransportLabel),i&&(i.textContent=c||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD"),d&&(d.innerHTML=e.nodeTerminal.message?`<div class="message ${e.nodeTerminal.message.type}">${n(e.nodeTerminal.message.text)}</div>`:""),f&&(f.disabled=o==="starting"||o==="open"),p&&(p.disabled=!c),O&&(O.disabled=!c),z&&(z.disabled=!e.nodeTerminal.sessionOutput&&o!=="open"),K&&(K.textContent=v?"\u70B9\u51FB\u4E0A\u65B9\u7EC8\u7AEF\u540E\u53EF\u76F4\u63A5\u8F93\u5165\uFF0CEnter \u6267\u884C\uFF0CCtrl+C \u4E2D\u65AD\uFF1B\u9884\u8BBE\u547D\u4EE4\u4F1A\u76F4\u63A5\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u3002":c?"\u4F1A\u8BDD\u6B63\u5728\u5EFA\u7ACB\u4E2D\uFF0C\u7A0D\u5019\u5373\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u8F93\u5165\u3002":"\u8BF7\u5148\u6253\u5F00 Web Shell\uFF0C\u4F1A\u8BDD\u5C31\u7EEA\u540E\u53EF\u76F4\u63A5\u5728\u7EC8\u7AEF\u91CC\u64CD\u4F5C\u3002"),j?.classList.toggle("shell-interactive",v),k&&(k.options.disableStdin=!v),se({forceScroll:u,focusTerminal:v&&u})}function x(){let M=Q();return!M||!r()?!1:(M.focus(),!0)}return{cleanTerminalScreenOutput:J,disposeTerminal:X,focusTerminal:x,patchDom:F,resetViewportCache:Z}}function Li(t){let{appState:e,documentRef:s=document,escapeHtml:n,fetchImpl:a=fetch,formatRelativeTime:r,getCurrentNode:l,getNodeDisplayName:$,getNodeTerminalPresetCommand:w,getNodeShellAutoLaunchHandled:P=()=>!1,navigatorRef:C=navigator,page:N,renderCurrentContent:y,setNodeShellAutoLaunchHandled:k=()=>{},shellStatusClassName:I,shellStatusText:A,windowRef:m=window}=t,h=null,R=null,G=null,{bindNodeShellEvents:W,handleNodeShellAutoOpen:J,handleNodeShellInitialFocus:Y}=Ti({appState:e,documentRef:s,getNodeDisplayName:$,getNodeShellAutoLaunchHandled:P,getNodeTerminalPresetCommand:w,navigatorRef:C,page:N,renderCurrentContent:y,setNodeShellAutoLaunchHandled:k,windowRef:m});function Z(){return e.nodeTerminal.sessionStatus==="open"&&!!e.nodeTerminal.sessionId}function X(){h?.clear()}function Q(){e.nodeTerminal.sessionId=null,e.nodeTerminal.sessionStatus="idle",e.nodeTerminal.sessionTransportLabel="\u672A\u5EFA\u7ACB\u4F1A\u8BDD",e.nodeTerminal.sessionTransportNote="\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5C1D\u8BD5\u4E3A\u5F53\u524D\u8282\u70B9\u5EFA\u7ACB\u4E00\u4E2A\u5B9E\u65F6\u4F1A\u8BDD\u3002",e.nodeTerminal.sessionOutput="",e.nodeTerminal.sessionUpdatedAt=null,e.nodeTerminal.sessionClosedAt=null,e.nodeTerminal.historyIndex=-1,X(),R?.resetTracker(),G?.resetViewportCache()}function se(d){if(!d){Q();return}e.nodeTerminal.sessionId&&d.id&&e.nodeTerminal.sessionId!==d.id&&(X(),R?.resetTracker(),G?.resetViewportCache()),e.nodeTerminal.sessionId=d.id||null,e.nodeTerminal.sessionStatus=d.status||"idle",e.nodeTerminal.sessionTransportLabel=d.transport_label||"\u672A\u5EFA\u7ACB\u4F1A\u8BDD",e.nodeTerminal.sessionTransportNote=d.transport_note||"\u5F53\u524D\u4F1A\u8BDD\u672A\u8FD4\u56DE\u989D\u5916\u8BF4\u660E\u3002",e.nodeTerminal.sessionOutput=d.output||"",e.nodeTerminal.sessionUpdatedAt=d.updated_at||null,e.nodeTerminal.sessionClosedAt=d.closed_at||null}function F(){return JSON.stringify({sessionId:e.nodeTerminal.sessionId||"",status:e.nodeTerminal.sessionStatus||"idle",updatedAt:e.nodeTerminal.sessionUpdatedAt||"",closedAt:e.nodeTerminal.sessionClosedAt||"",outputLength:String(e.nodeTerminal.sessionOutput||"").length})}function x(){return R?.recordActivity()??!1}function M(){return e.nodeTerminal.sessionOutput?G.cleanTerminalScreenOutput(e.nodeTerminal.sessionOutput):e.nodeTerminal.sessionStatus==="starting"?"\u6B63\u5728\u5EFA\u7ACB Web Shell \u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019...":`\u5F53\u524D\u8FD8\u6CA1\u6709\u6253\u5F00\u5B9E\u65F6 Web Shell\u3002
\u70B9\u51FB\u201C\u6253\u5F00 Web Shell\u201D\u540E\uFF0C\u5E73\u53F0\u4F1A\u5148\u5C1D\u8BD5 SSH\uFF1B\u5982\u679C\u6682\u65F6\u65E0\u6CD5\u5EFA\u7ACB\u771F\u5B9E\u4F1A\u8BDD\uFF0C\u4F1A\u663E\u793A\u539F\u56E0\u5E76\u56DE\u9000\u5230\u672C\u673A\u515C\u5E95\u6A21\u5F0F\u3002`}function u(d=!1){["node-detail","shell"].includes(N)&&G.patchDom({forceScroll:d})}function o(){R?.clear()}function c(d=1200,f={}){R?.schedule(d,f)}async function v(d,f={}){if(!d)return;let p=await a(`/api/v1/shell/sessions/${encodeURIComponent(d)}`),O=await p.json();if(!p.ok)throw new Error(O.message||O.error||"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25");se(O.session),x(),u(f.forceScroll===!0)}async function g(d){let f=await a("/api/v1/shell/sessions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({node_id:d})}),p=await f.json();if(!f.ok)throw new Error(p.details?.join("\uFF0C")||p.message||"\u521B\u5EFA\u4F1A\u8BDD\u5931\u8D25");return se(p.session),p.session}async function T(d,f){let p=await a(`/api/v1/shell/sessions/${encodeURIComponent(d)}/input`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({data:f})}),O=await p.json();if(!p.ok)throw new Error(O.details?.join("\uFF0C")||O.message||"\u53D1\u9001\u547D\u4EE4\u5931\u8D25");return se(O.session),O.session}async function _(d){let f=await a(`/api/v1/shell/sessions/${encodeURIComponent(d)}`,{method:"DELETE"}),p=await f.json();if(!f.ok)throw new Error(p.message||p.error||"\u5173\u95ED\u4F1A\u8BDD\u5931\u8D25");return se(p.session),p.session}function H(d,f={}){return h?.queue(d,f)??!1}function L(){return G.focusTerminal()}async function D(d){await T(e.nodeTerminal.sessionId,`${d}
`)}h=Ci({getSessionId:()=>e.nodeTerminal.sessionId,isWritable:Z,onError:d=>{e.nodeTerminal.message={type:"error",text:d instanceof Error?d.message:"\u53D1\u9001\u8F93\u5165\u5931\u8D25"},u()},onSendSuccess:()=>{u(!0),c(200,{resetTracker:!0})},sendInput:T}),G=Ii({appState:e,documentRef:s,escapeHtml:n,formatRelativeTime:r,getScreenContent:M,isWritable:Z,onDisposeTerminal:X,onQueueInput:H,page:N,shellStatusClassName:I,shellStatusText:A,windowRef:m}),R=Ei({getSessionId:()=>e.nodeTerminal.sessionId,getSessionStatus:()=>e.nodeTerminal.sessionStatus,getSnapshot:F,isContextActive:()=>["node-detail","shell"].includes(N),loadSession:v,onError:d=>{e.nodeTerminal.message={type:"error",text:d instanceof Error?d.message:"\u83B7\u53D6\u4F1A\u8BDD\u5931\u8D25"},u()}});function i(){if(!["node-detail","shell"].includes(N)){o(),X(),G.disposeTerminal();return}let d=l(e.nodes);if(!d){o(),X(),G.disposeTerminal();return}W({clearNodeShellInputState:X,clearNodeShellPolling:o,closeNodeShellSession:_,createNodeShellSession:g,focusNodeShellTerminal:L,loadNodeShellSession:v,node:d,nodeShellScreenContent:M,nodeShellView:G,nodeShellWritable:Z,patchNodeShellDom:u,queuePresetCommand:D,resetNodeShellState:Q,scheduleNodeShellPolling:c}),u(!0),J(),Y(!!e.nodeTerminal.sessionId,{clearNodeShellPolling:o,focusNodeShellTerminal:L,scheduleNodeShellPolling:c})}return{nodeShellScreenContent:M,nodeShellWritable:Z,setupNodeTerminal:i}}var va="airport-control-plane.themePreference",fa="light",Vs="system",Jd=["light","dark",Vs],Gs={light:"\u6D45\u8272",dark:"\u6DF1\u8272",system:"\u8DDF\u968F\u7CFB\u7EDF"},Pi={light:"\u2600",dark:"\u263E",system:"\u25D0"},ga=new Set,ma=null,Ni=!1,Ai=!1;function et(){return typeof window>"u"?null:window}function is(){return typeof document>"u"?null:document}function Ot(t){return Jd.includes(t)?t:fa}function Yd(t){if(!t)return null;try{return t.getItem(va)}catch(e){return console.warn("theme preference storage read failed",e),null}}function Qd(t,e){if(t)try{t.setItem(va,e)}catch(s){console.warn("theme preference storage write failed",s)}}function ya(t,e){if(e)return e;try{return t?.localStorage||null}catch(s){return console.warn("theme preference storage unavailable",s),null}}function Bi(t=et()){return t?.matchMedia&&t.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function Xd(t=et()){return t?.matchMedia?(ma||(ma=t.matchMedia("(prefers-color-scheme: dark)")),ma):null}function ls({windowRef:t=et(),storageRef:e=null}={}){let s=ya(t,e);return Ot(Yd(s))}function Zd(t=ls(),{windowRef:e=et()}={}){let s=Ot(t);return s===Vs?Bi(e):s}function ec(t,e){if(!t?.head)return;let s=t.querySelector('meta[name="color-scheme"]');s||(s=t.createElement("meta"),s.name="color-scheme",t.head.appendChild(s)),s.content=e==="dark"?"dark light":"light dark"}function tc(t){ga.forEach(e=>{try{e(t)}catch(s){console.error("theme preference subscriber failed",s)}})}function sc(t,e=et()){!e?.dispatchEvent||typeof e.CustomEvent!="function"||e.dispatchEvent(new e.CustomEvent("themechange",{detail:t}))}function _t(t=ls(),{documentRef:e=is(),windowRef:s=et(),notify:n=!0}={}){let a=Ot(t),r=Zd(a,{windowRef:s}),l=e?.documentElement;l&&(l.dataset.themePreference=a,l.dataset.theme=r,l.style.colorScheme=r),ec(e,r);let $={preference:a,resolvedTheme:r,systemTheme:Bi(s)};return n&&(tc($),sc($,s)),$}function nc(t,{documentRef:e=is(),windowRef:s=et(),storageRef:n=null}={}){let a=Ot(t),r=ya(s,n);return Qd(r,a),_t(a,{documentRef:e,windowRef:s})}function ac(t){return typeof t!="function"?()=>{}:(ga.add(t),()=>{ga.delete(t)})}function rc({documentRef:t=is(),windowRef:e=et(),storageRef:s=null}={}){let n=Xd(e);if(!n||Ni)return;Ni=!0;let a=()=>{let r=ls({windowRef:e,storageRef:s});r===Vs&&_t(r,{documentRef:t,windowRef:e})};n.addEventListener?n.addEventListener("change",a):n.addListener&&n.addListener(a)}function oc({documentRef:t=is(),windowRef:e=et(),storageRef:s=null}={}){!e||Ai||(Ai=!0,e.addEventListener("storage",n=>{if(n.key!==va)return;let a=Ot(n.newValue);_t(a,{documentRef:t,windowRef:e})}))}function ic(t,e,s){if(!t)return;let n=Gs[s.preference]||Gs[fa],a=Gs[s.resolvedTheme]||n,r=s.preference===Vs?`\u4E3B\u9898\uFF1A${n}\uFF0C\u5F53\u524D${a}`:`\u4E3B\u9898\uFF1A${n}`;t.setAttribute("aria-label",r),t.setAttribute("title",r),e&&(e.textContent=Pi[s.preference]||Pi[fa])}function Mi(t,e=null){let s=e||_t(ls(),{documentRef:t,notify:!1}),n=t?.getElementById("theme-preference-trigger"),a=t?.getElementById("theme-preference-icon"),r=t?.getElementById("theme-preference-menu");ic(n,a,s),r&&(r.dataset.themePreference=s.preference),t?.querySelectorAll("[data-theme-preference-option]").forEach(l=>{let $=Ot(l.dataset.themePreferenceOption),w=$===s.preference,P=Gs[$]||$;l.setAttribute("aria-checked",w?"true":"false"),l.setAttribute("title",`\u5207\u6362\u5230${P}\u4E3B\u9898`),l.textContent=`${w?"\u2713 ":""}${P}`})}function Ri({documentRef:t=is(),windowRef:e=et(),storageRef:s=null}={}){let n=ya(e,s),a=_t(ls({windowRef:e,storageRef:n}),{documentRef:t,notify:!1,windowRef:e});rc({documentRef:t,windowRef:e,storageRef:n}),oc({documentRef:t,windowRef:e,storageRef:n}),Mi(t,a);let r=ac($=>{Mi(t,$)}),l=t?.getElementById("theme-preference-menu");return!l||l.dataset.bound==="true"||(l.dataset.bound="true",l.addEventListener("toggle",()=>{t.getElementById("theme-preference-trigger")?.setAttribute("aria-expanded",l.open?"true":"false")}),l.addEventListener("click",$=>{let w=$.target.closest("[data-theme-preference-option]");w&&(nc(w.dataset.themePreferenceOption,{documentRef:t,windowRef:e,storageRef:n}),l.open=!1,t.getElementById("theme-preference-trigger")?.focus())}),t.addEventListener("click",$=>{!l.open||l.contains($.target)||(l.open=!1)}),t.addEventListener("keydown",$=>{$.key!=="Escape"||!l.open||(l.open=!1,t.getElementById("theme-preference-trigger")?.focus())})),r}_t(void 0,{notify:!1});var Oe=document.body.dataset.page||"overview",lt=(t,e={})=>ot(t,e,{windowRef:window}),Oi={overview:{title:"\u603B\u89C8",subtitle:"\u5148\u770B\u63A7\u5236\u9762\u5F53\u524D\u72B6\u6001\uFF0C\u518D\u770B\u8282\u70B9\u8FDB\u5165\u5E73\u53F0\u540E\u7684\u4E3B\u94FE\u8DEF\u3002",actions:[{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"default",id:"open-manual-modal"},{label:"\u7EB3\u7BA1\u65B0\u8282\u70B9",kind:"primary",id:"open-enroll-modal"}]},nodes:{title:"\u8282\u70B9\u6E05\u5355",subtitle:"\u7EDF\u4E00\u67E5\u770B\u8282\u70B9\u72B6\u6001\u3001\u914D\u7F6E\u89C4\u683C\u3001\u5230\u671F\u4FE1\u606F\u548C\u63A5\u5165\u94FE\u8DEF\u3002",actions:[{label:"\u6279\u91CF\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"default",id:"open-manual-modal"},{label:"\u7EB3\u7BA1\u65B0\u8282\u70B9",kind:"primary",id:"open-enroll-modal"}]},"node-detail":{title:"\u8282\u70B9\u8BE6\u60C5",subtitle:"\u67E5\u770B\u5355\u4E2A\u8282\u70B9\u7684\u4E8B\u5B9E\u4FE1\u606F\u3001\u72B6\u6001\u3001\u6700\u8FD1\u4EFB\u52A1\u548C\u540E\u7EED\u52A8\u4F5C\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"}]},shell:{title:"\u8282\u70B9\u7EC8\u7AEF",subtitle:"\u4E3A\u5355\u53F0\u8282\u70B9\u6253\u5F00\u72EC\u7ACB Web Shell\uFF0C\u4F1A\u8BDD\u3001\u56DE\u663E\u548C\u5FEB\u6377\u64CD\u4F5C\u90FD\u5355\u72EC\u627F\u8F7D\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"},{label:"\u6279\u91CF\u7EC8\u7AEF",kind:"default",href:"/terminal.html"}]},tasks:{title:"\u4EFB\u52A1\u4E2D\u5FC3",subtitle:"\u628A\u521D\u59CB\u5316\u3001\u91CD\u8BD5\u3001\u4FEE\u590D\u3001\u7EB3\u7BA1\u8FD9\u4E9B\u52A8\u4F5C\u53D8\u6210\u53EF\u8FFD\u8E2A\u7684\u4EFB\u52A1\u6D41\u3002",actions:[{label:"\u6279\u91CF\u6267\u884C",kind:"default",href:"/terminal.html"},{label:"\u7BA1\u7406\u7CFB\u7EDF\u6A21\u677F",kind:"default",href:"/system-templates.html"}]},metrics:{title:"\u8282\u70B9\u76D1\u63A7",subtitle:"\u770B\u6BCF\u53F0\u673A\u5668\u5B9E\u9645\u88AB\u914D\u989D\u5361\u5728\u54EA\uFF1ACPU\u3001\u5185\u5B58\u3001\u78C1\u76D8\u3001\u6D41\u91CF\uFF0C\u4EE5\u53CA\u8C01\u5728\u76D1\u542C\u7AEF\u53E3\u3002",actions:[{label:"\u5237\u65B0",kind:"default",id:"metrics-reload"},{label:"\u5168\u90E8\u91C7\u96C6",kind:"primary",id:"metrics-collect-all"}]},terminal:{title:"\u8FD0\u7EF4\u7EC8\u7AEF",subtitle:"\u5728\u4E00\u4E2A\u63A7\u5236\u53F0\u91CC\u6279\u91CF\u6311\u9009\u8282\u70B9\u3001\u4E0B\u53D1\u547D\u4EE4\u6216\u811A\u672C\uFF0C\u5E76\u67E5\u770B\u9010\u53F0\u56DE\u663E\u7ED3\u679C\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"}]},tokens:{title:"\u6CE8\u518C\u4EE4\u724C",subtitle:"\u7528\u53EF\u5BA1\u8BA1\u3001\u53EF\u5931\u6548\u3001\u53EF\u5206\u7EC4\u7684\u4EE4\u724C\u7BA1\u7406\u8282\u70B9\u5165\u7F51\u5165\u53E3\u3002",actions:[{label:"\u521B\u5EFA\u65B0\u4EE4\u724C",kind:"primary",id:"open-token-modal"}]},providers:{title:"\u4E91\u5382\u5546",subtitle:"\u7BA1\u7406\u4F9B\u5E94\u5546\u8D26\u6237\u3001\u533A\u57DF\u3001\u81EA\u52A8\u5EFA\u673A\u80FD\u529B\u548C\u5230\u671F\u4FE1\u606F\u6765\u6E90\u3002",actions:[{label:"\u540C\u6B65\u4E91\u8D44\u6E90",kind:"default",id:"providers-sync-placeholder"},{label:"\u63A5\u5165\u65B0\u5382\u5546",kind:"primary",id:"focus-provider-form"}]},"access-users":{title:"\u63A5\u5165\u7528\u6237",subtitle:"\u96C6\u4E2D\u7EF4\u62A4\u4EE3\u7406\u63A5\u5165\u8EAB\u4EFD\u3001\u6709\u6548\u671F\u3001\u6302\u8F7D\u6A21\u677F\u548C\u6295\u653E\u8303\u56F4\u3002",actions:[{label:"\u67E5\u770B\u53D1\u5E03\u4E2D\u5FC3",kind:"default",href:"/releases.html"},{label:"\u65B0\u5EFA\u63A5\u5165\u7528\u6237",kind:"primary",id:"focus-access-user-form"}]},"system-users":{title:"\u7CFB\u7EDF\u7528\u6237",subtitle:"\u96C6\u4E2D\u7EF4\u62A4 Linux \u7CFB\u7EDF\u8D26\u53F7\u3001SSH \u516C\u94A5\u3001sudo \u6743\u9650\u548C\u9ED8\u8BA4\u6295\u653E\u8303\u56F4\u3002",actions:[{label:"\u67E5\u770B\u8FD0\u7EF4\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u6279\u91CF\u4E0B\u53D1",kind:"default",id:"focus-system-user-apply"},{label:"\u65B0\u5EFA\u7CFB\u7EDF\u7528\u6237",kind:"primary",id:"focus-system-user-form"}]},"system-templates":{title:"\u7CFB\u7EDF\u6A21\u677F",subtitle:"\u6C89\u6DC0\u4E00\u952E\u521D\u59CB\u5316\u3001\u7CFB\u7EDF\u57FA\u7EBF\u548C\u6279\u91CF\u8FD0\u7EF4\u811A\u672C\uFF0C\u7EDF\u4E00\u4E0B\u53D1\u5230\u8282\u70B9\u3002",actions:[{label:"\u67E5\u770B\u8FD0\u7EF4\u7EC8\u7AEF",kind:"default",href:"/terminal.html"},{label:"\u6279\u91CF\u4E0B\u53D1",kind:"default",id:"focus-system-template-apply"},{label:"\u65B0\u5EFA\u7CFB\u7EDF\u6A21\u677F",kind:"primary",id:"focus-system-template-form"}]},"proxy-profiles":{title:"\u534F\u8BAE\u6A21\u677F",subtitle:"\u7EF4\u62A4 VLESS \u7B49\u534F\u8BAE\u6A21\u677F\uFF0C\u628A\u7AEF\u53E3\u3001\u4F20\u8F93\u548C\u5B89\u5168\u53C2\u6570\u7EDF\u4E00\u8D77\u6765\u3002",actions:[{label:"\u67E5\u770B\u63A5\u5165\u7528\u6237",kind:"default",href:"/access-users.html"},{label:"\u65B0\u5EFA\u534F\u8BAE\u6A21\u677F",kind:"primary",id:"focus-proxy-profile-form"}]},releases:{title:"\u53D1\u5E03\u4E2D\u5FC3",subtitle:"\u628A\u7528\u6237\u3001\u6A21\u677F\u548C\u8282\u70B9\u7EC4\u62FC\u6210\u4E00\u6B21\u53EF\u8FFD\u8E2A\u7684\u914D\u7F6E\u53D1\u5E03\u52A8\u4F5C\u3002",actions:[{label:"\u7BA1\u7406\u8282\u70B9\u7EC4",kind:"default",id:"focus-node-group-form"},{label:"\u53D1\u8D77\u53D1\u5E03",kind:"primary",id:"focus-release-builder"}]},routes:{title:"\u4E2D\u8F6C\u62D3\u6251",subtitle:"\u628A\u76F4\u8FDE\u8282\u70B9\u548C\u7ECF\u4E2D\u8F6C\u8282\u70B9\u5206\u5F00\u770B\uFF0C\u907F\u514D\u94FE\u8DEF\u5173\u7CFB\u53EA\u7559\u5728\u5907\u6CE8\u91CC\u3002",actions:[{label:"\u8FD4\u56DE\u8282\u70B9\u6E05\u5355",kind:"default",href:"/nodes.html"},{label:"\u624B\u52A8\u5F55\u5165\u8282\u70B9",kind:"primary",id:"open-manual-modal"}]}},Ks=!1,ha=null,{getCurrentNode:ds,nodeDetailHref:cs,nodeShellHref:us}=ki({windowRef:window});function De(){return ha?.renderCurrentContent()}async function lc(){return ha?.renderPage()}var{assetModalTemplate:dc,manualModalTemplate:cc,setupAssetModal:uc,setupManualModal:pc}=Po({appState:ee,documentRef:document,escapeHtml:xe,fetchImpl:lt,formatDateInput:Ea,getCurrentNode:ds,getNodeDisplayName:Le,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,toNumberOrNull:an,upsertNode:Gn}),{enrollModalTemplate:mc,formatPlatformPublicKeyPreview:fc,formatPlatformSshBootstrapState:Di,formatPlatformSshSource:gc,getBootstrapCommand:vc,getBootstrapEnrollCommand:yc,getBootstrapMirrorCommand:hc,getBootstrapPrepareCommand:bc,platformSshStatusClass:_c,platformSshStatusLabel:ba,refreshBootstrapCommandDom:Hi,renderBootstrapCommandPair:Ui,setupModal:$c,setupTokenModal:Sc,shouldShowBootstrapHero:xc,shouldShowProvisioningChips:wc,tokenModalTemplate:kc}=Mo({appState:ee,documentRef:document,escapeHtml:xe,fetchImpl:lt,getBootstrapScriptUrl:cr,getPlatformBaseUrl:Es,getPlatformSshKeyState:Is,getPrimaryBootstrapToken:En,navigatorRef:navigator,page:Oe,renderCurrentContent:De,shellQuote:La,toNumberOrNull:an,upsertBootstrapToken:Cn,windowRef:window}),{renderNodeConfigurationCell:Tc,renderPublicIpCell:Cc}=Ho({escapeHtml:xe,formatIpSourceLabel:Ua,formatNodeConfigMeta:Ha,formatNodeConfigSpecs:Da,formatNodeConfiguration:Ft,formatNodeSshPort:qt,getPrimaryPublicIpRecord:on,getPublicIpRecords:hs,shortenIpAddress:ja}),{renderPlatformSshPanel:Ec,renderPlatformSshSummaryPanel:Ic,setupPlatformKeyActions:Lc}=wi({documentRef:document,escapeHtml:xe,fetchImpl:lt,formatPlatformPublicKeyPreview:fc,formatPlatformSshBootstrapState:Di,formatPlatformSshSource:gc,getPlatformSshKeyState:Is,navigatorRef:navigator,platformSshStatusClass:_c,platformSshStatusLabel:ba,renderCurrentContent:De,setPlatformContext:Yt,windowRef:window}),{buildNodeRecommendations:Pc,nodeTable:_a}=So({daysUntil:Tt,escapeHtml:xe,formatAccessMode:jt,formatDate:gt,formatExpiryCountdown:qa,formatProbeCapability:cn,formatProbeLatencyBreakdown:$s,formatProbeLongSummary:dn,formatNodeStatusProbeSummary:Ka,formatProbeStageCompact:un,formatProbeSummary:Gt,formatProbeType:ln,formatRelativeTime:Re,formatRenewal:Qs,formatRouteSummary:Jt,formatTraffic:Xs,getAccessMode:Qe,getExpiryTone:za,getLatestProbeForNode:t=>bn(t,ee.probes,Ns)[0]||null,getNodeCountry:Pt,getNodeCostSnapshot:t=>ee.costs.nodes.find(e=>e.node_id===t)||null,getNodeDisplayName:Le,getProbeSchedulerState:In,getProbeSshStage:nt,getRouteNodes:()=>ee.nodes,nodeDetailHref:cs,nodeShellHref:us,normalizeProbeCode:Xe,renderNodeConfigurationCell:Tc,renderPublicIpCell:Cc,statusClassName:Ge,statusText:Be}),{setupHoverPanels:Nc}=Ga({documentRef:document,windowRef:window}),{renderCountryDistribution:Ac,renderRouteGraph:xf,renderRoutesPage:Mc,setupRoutesPage:Bc}=ci({buildCurvePath:tr,buildRelayGroups:yn,buildRouteGraph:sr,documentRef:document,escapeHtml:xe,formatRouteSummary:Jt,getAccessMode:Qe,getCountryStats:hn,getNodeCountry:Pt,getNodeDisplayName:Le,nodeTable:_a,statusClassName:Ge,statusText:Be,windowRef:window}),{renderTokensPage:Rc,setupTokensPage:Oc}=xi({appState:ee,daysUntil:Tt,documentRef:document,escapeHtml:xe,fetchImpl:lt,formatDate:gt,formatRelativeTime:Re,formatTokenUsage:Pa,getBootstrapCommand:vc,getBootstrapEnrollCommand:yc,getBootstrapMirrorCommand:hc,getBootstrapPrepareCommand:bc,getEffectiveTokenStatus:ft,getPrimaryBootstrapToken:En,maskTokenValue:Zs,navigatorRef:navigator,page:Oe,renderBootstrapCommandPair:Ui,renderCurrentContent:De,renderPlatformSshPanel:Ec,renderPlatformSshSummaryPanel:Ic,statusClassName:Ge,statusText:Be,upsertBootstrapToken:Cn,windowRef:window}),{renderNodesPage:Dc,setupNodesFilters:Hc}=Zo({appState:ee,daysUntil:Tt,documentRef:document,getAccessMode:Qe,nodeTable:_a,page:Oe,pageMeta:Oi,renderCurrentContent:De}),{renderTasksPage:Uc,setupTasksPage:jc}=Si({appState:ee,documentRef:document,escapeHtml:xe,fetchImpl:lt,formatDateTime:kt,formatDuration:sn,formatRelativeTime:Re,formatTaskRound:xn,getCollectionHealth:Cs,getNodeDisplayName:Le,getTaskDisplayTitle:$n,getTaskSummary:Sn,isUnauthorizedError:bt,nodeDetailHref:cs,page:Oe,probeReasonLabel:ke,probeStageLabel:Va,refreshRuntimeData:Ze,renderCurrentContent:De,resolveDurationMs:tn,resolveTaskNode:ar,statusClassName:Ge,statusText:Be,taskStatusClassName:rr,taskStatusText:ks,windowRef:window}),{renderMetricsPage:Fc,setupMetricsPage:qc}=Xo({appState:ee,collectNodeMetrics:Hr,documentRef:document,escapeHtml:xe,formatRelativeTime:Re,getCollectionHealth:Cs,getNodeDisplayName:Le,nodeDetailHref:cs,page:Oe,refreshMetrics:Qn,renderCurrentContent:De,statusClassName:Ge,statusText:Be,windowRef:window}),{renderProvidersPage:zc,setupProvidersPage:Gc}=si({appState:ee,createProvider:io,deleteProvider:co,documentRef:document,escapeHtml:xe,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateProvider:lo,windowRef:window}),{renderAccessUsersPage:Vc,setupAccessUsersPage:Kc}=Do({appState:ee,createAccessUser:Vr,deleteAccessUser:Wr,documentRef:document,escapeHtml:xe,formatDate:gt,formatRelativeTime:Re,getAccessUserShare:Jr,regenerateAccessUserShareToken:Yr,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateAccessUser:Kr,windowRef:window}),{renderSystemUsersPage:Wc,setupSystemUsersPage:Jc}=mi({appState:ee,applySystemUsers:go,createSystemUser:eo,deleteSystemUser:so,documentRef:document,escapeHtml:xe,formatDateTime:kt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateSystemUser:to,windowRef:window}),{renderSystemTemplatesPage:Yc,setupSystemTemplatesPage:Qc}=ui({appState:ee,applySystemTemplate:vo,createSystemTemplate:no,deleteSystemTemplate:ro,documentRef:document,escapeHtml:xe,formatDateTime:kt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateSystemTemplate:ao,windowRef:window}),{renderProxyProfilesPage:Xc,setupProxyProfilesPage:Zc}=li({appState:ee,createProxyProfile:Qr,deleteProxyProfile:Zr,documentRef:document,escapeHtml:xe,formatDate:gt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,statusClassName:Ge,statusText:Be,updateProxyProfile:Xr,windowRef:window}),{renderReleasesPage:eu,setupReleasesPage:tu}=di({appState:ee,createConfigRelease:mo,createNodeGroup:oo,deleteNodeGroup:po,documentRef:document,escapeHtml:xe,formatDate:gt,formatDateTime:kt,formatRelativeTime:Re,page:Oe,refreshRuntimeData:Ze,renderCurrentContent:De,rollbackConfigRelease:fo,statusClassName:Ge,statusText:Be,updateNodeGroup:uo,windowRef:window}),{renderOverview:su}=Bo({daysUntil:Tt,escapeHtml:xe,formatNodeConfiguration:Ft,formatPlatformSshBootstrapState:Di,formatRelativeTime:Re,getCountryStats:hn,getEffectiveTokenStatus:ft,getNodeDisplayName:Le,getProbeSchedulerState:In,getPlatformSshKeyState:Is,getCostSummary:()=>ee.costs.summary,getTokens:()=>ee.tokens,maskTokenValue:Zs,nodeDetailHref:cs,nodeShellHref:us,nodeTable:_a,platformSshStatusLabel:ba,renderCountryDistribution:Ac,statusText:Be}),Ws=null,{getNodeOperations:nu,getNodeTerminalPresetCommand:au,renderNodeTerminalSection:ru,renderTerminalPage:ou,setupTerminalPage:iu}=hi({appState:ee,escapeHtml:xe,fetchImpl:lt,formatAccessMode:jt,formatDateTime:kt,formatDuration:sn,formatExitCode:nn,formatNodeSshPort:qt,formatOperationMode:Na,formatRelativeTime:Re,formatRouteSummary:Jt,getAccessMode:Qe,getCollectionHealth:Cs,getNodeDisplayName:Le,getRelayDisplayName:Wt,nodeShellScreenContent:(...t)=>Ws?.nodeShellScreenContent(...t)||"",nodeShellWritable:(...t)=>Ws?.nodeShellWritable(...t)||!1,normalizeOperationOutput:en,page:Oe,refreshOperations:zr,renderCurrentContent:De,resolveDurationMs:tn,resolveRelayNode:Kt,resolveTransportLabel:fs,setOperations:ht,shellStatusClassName:vs,shellStatusText:gs,statusClassName:Ge,statusText:Be,summarizeOperationExitCode:Ma,summarizeOperationTransport:Aa,windowRef:window});Ws=Li({appState:ee,documentRef:document,escapeHtml:xe,fetchImpl:lt,formatRelativeTime:Re,getCurrentNode:ds,getNodeDisplayName:Le,getNodeTerminalPresetCommand:au,getNodeShellAutoLaunchHandled:()=>Ks,navigatorRef:navigator,page:Oe,renderCurrentContent:De,setNodeShellAutoLaunchHandled:t=>{Ks=t},shellStatusClassName:vs,shellStatusText:gs,windowRef:window});var{nodeShellScreenContent:wf,nodeShellWritable:kf,setupNodeTerminal:lu}=Ws,{renderNodeShellEntry:du,renderNodeShellPage:cu}=Jo({appState:ee,escapeHtml:xe,formatAccessMode:jt,formatManagementAccessMode:rn,formatNodeConfiguration:Ft,formatNodeSshPort:qt,formatRelativeTime:Re,getAccessMode:Qe,getCurrentNode:ds,getNodeDisplayName:Le,getNodeOperations:nu,nodeDetailHref:cs,nodeShellHref:us,renderNodeTerminalSection:ru,shellStatusClassName:vs,shellStatusText:gs}),{renderNodeDetail:uu}=Wo({appState:ee,buildNodeRecommendations:Pc,daysUntil:Tt,escapeHtml:xe,formatAccessMode:jt,formatDate:gt,formatManagementAccessMode:rn,formatNodeConfiguration:Ft,formatNodeIpOwnershipSummary:Fa,formatNodeSshPort:qt,formatProbeCapability:cn,formatProbeLatencyBreakdown:$s,formatProbeLongSummary:dn,formatProbeStageCompact:un,formatProbeSummary:Gt,formatProbeType:ln,formatRelativeTime:Re,formatRenewal:Qs,formatRouteSummary:Jt,formatTaskRound:xn,formatTraffic:Xs,getAccessMode:Qe,getCurrentNode:ds,getNodeCostSnapshot:t=>ee.costs.nodes.find(e=>e.node_id===t)||null,getDiagnostics:()=>ee.diagnostics,getDiagnosticsForNode:_n,getNodeDisplayName:Le,getOperations:()=>ee.operations,getPrimaryPublicIpRecord:on,getProbes:()=>ee.probes,getProbesForNode:bn,getPublicIpRecords:hs,getRelayDisplayName:Wt,getSystemTemplateReleases:()=>ee.systemTemplateReleases,getTaskDisplayTitle:$n,getTasks:()=>ee.tasks,getTaskSummary:Sn,getTasksForNode:nr,nodeShellHref:us,renderNodeShellEntry:du,resolveRelayNode:Kt,sortDiagnostics:As,sortProbes:Ns,sortTasks:Ln,statusClassName:Ge,statusText:Be}),pu=[{label:"\u8282\u70B9\u8FD0\u7EF4",items:[{key:"overview",label:"\u603B\u89C8",href:"/",icon:"gauge"},{key:"nodes",label:"\u8282\u70B9\u6E05\u5355",href:"/nodes.html",icon:"server"},{key:"terminal",label:"\u8FD0\u7EF4\u7EC8\u7AEF",href:"/terminal.html",icon:"terminal"},{key:"tasks",label:"\u4EFB\u52A1\u4E2D\u5FC3",href:"/tasks.html",icon:"tasks"},{key:"metrics",label:"\u8282\u70B9\u76D1\u63A7",href:"/metrics.html",icon:"pulse"}]},{label:"\u914D\u7F6E\u53D1\u5E03",items:[{key:"tokens",label:"\u6CE8\u518C\u4EE4\u724C",href:"/tokens.html",icon:"key"},{key:"access-users",label:"\u63A5\u5165\u7528\u6237",href:"/access-users.html",icon:"users"},{key:"proxy-profiles",label:"\u534F\u8BAE\u6A21\u677F",href:"/proxy-profiles.html",icon:"sliders"},{key:"releases",label:"\u53D1\u5E03\u4E2D\u5FC3",href:"/releases.html",icon:"send"}]},{label:"\u7CFB\u7EDF\u7BA1\u7406",items:[{key:"system-users",label:"\u7CFB\u7EDF\u7528\u6237",href:"/system-users.html",icon:"user"},{key:"system-templates",label:"\u7CFB\u7EDF\u6A21\u677F",href:"/system-templates.html",icon:"layers"},{key:"routes",label:"\u4E2D\u8F6C\u62D3\u6251",href:"/routes.html",icon:"network"},{key:"providers",label:"\u4E91\u5382\u5546",href:"/providers.html",icon:"cloud"}]}],{shellTemplate:mu}=xo({assetModalTemplate:dc,enrollModalTemplate:mc,escapeHtml:xe,getPlatformBaseUrl:Es,manualModalTemplate:cc,navGroups:pu,platformSshStatusLabel:ba,renderBootstrapCommandPair:Ui,shouldShowBootstrapHero:xc,shouldShowProvisioningChips:wc,tokenModalTemplate:kc});dr({onBootstrapStateChange:()=>Hi()});var{setupNodeDeleteActions:fu,setupNodeDetailActions:gu}=ho({appState:ee,documentRef:document,fetchImpl:lt,getCurrentNode:ds,getDiagnosticsForNode:_n,getNodeDisplayName:Le,getNodeShellAutoLaunchHandled:()=>Ks,nodeShellHref:us,page:Oe,refreshRuntimeData:Ze,runNodeDiagnostic:Gr,renderCurrentContent:De,setNodeShellAutoLaunchHandled:t=>{Ks=t},setDiagnostics:At,setOperations:ht,setProbes:Qt,sortDiagnostics:As,statusText:Be,upsertDiagnostic:mr,upsertNode:Gn,upsertTask:pr,windowRef:window});ha=ni({appState:ee,documentRef:document,hydrateRuntimeStore:qr,page:Oe,pageMeta:Oi,refreshBootstrapCommandDom:Hi,refreshMetrics:Qn,renderAccessUsersPage:Vc,renderMetricsPage:Fc,renderNodeDetail:uu,renderNodeShellPage:cu,renderNodesPage:Dc,renderOverview:su,renderProvidersPage:zc,renderProxyProfilesPage:Xc,renderReleasesPage:eu,renderRoutesPage:Mc,renderSystemTemplatesPage:Yc,renderSystemUsersPage:Wc,renderTasksPage:Uc,renderTerminalPage:ou,renderTokensPage:Rc,setupAccessUsersPage:Kc,setupAssetModal:uc,setupManualModal:pc,setupMetricsPage:qc,setupModal:$c,setupNodeDeleteActions:fu,setupNodeDetailActions:gu,setupNodeTerminal:lu,setupHoverPanels:Nc,setupNodesFilters:Hc,setupPlatformKeyActions:Lc,setupProvidersPage:Gc,setupProxyProfilesPage:Zc,setupReleasesPage:tu,setupRoutesPage:Bc,setupSystemTemplatesPage:Qc,setupSystemUsersPage:Jc,setupTasksPage:jc,setupTerminalPage:iu,setupTokenModal:Sc,setupTokensPage:Oc,shellTemplate:mu});function vu(t){let e=document.getElementById("operator-session-pill"),s=document.getElementById("operator-session-label"),n=document.getElementById("operator-logout-button");e&&(t?.authenticated?e.dataset.authState="authenticated":t?.reason==="error"||t?.reason==="network_error"?e.dataset.authState="disabled":e.dataset.authState=t?.enabled?"guest":"disabled"),s&&(t?.authenticated?s.textContent=br(t):t?.reason==="error"||t?.reason==="network_error"?s.textContent="\u9274\u6743\u5F02\u5E38":t?.enabled?s.textContent="\u672A\u767B\u5F55":s.textContent="\u672A\u542F\u7528\u9274\u6743"),n&&(n.hidden=!t?.authenticated)}function yu(){let t=document.getElementById("operator-logout-button");!t||t.dataset.bound==="true"||(t.dataset.bound="true",t.addEventListener("click",async()=>{t.disabled=!0,t.textContent="\u9000\u51FA\u4E2D...";try{await $r()}catch(e){console.error("logout failed",e)}window.location.assign(Wn("/",window))}))}function hu(){let t=document.querySelector(".sidebar"),e=document.getElementById("mobile-nav-toggle");!t||!e||e.dataset.bound==="true"||(e.dataset.bound="true",e.addEventListener("click",()=>{let s=t.classList.toggle("mobile-nav-open");e.setAttribute("aria-expanded",String(s)),e.textContent=s?"\u6536\u8D77":"\u83DC\u5355"}))}async function bu(){let t=window.__AIRPORT_OPERATOR_SESSION__||await _r({windowRef:window});if(delete window.__AIRPORT_OPERATOR_SESSION__,t!==null)try{await lc(),Ri(),vu(t),yu(),hu()}catch(e){if(e?.status===401||e?.code==="UNAUTHORIZED")return;console.error("render page failed",e)}}bu();
