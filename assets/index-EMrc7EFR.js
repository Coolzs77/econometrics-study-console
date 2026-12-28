const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MockExamCanvas-D9AWD_K_.js","assets/react-vendor-DxqGBJq2.js","assets/index-BT2evPsy.js","assets/katex-Dc8nsIP1.js","assets/PracticeCanvas-Cmh_Cw4X.js","assets/HandbookCanvas-D8C5qgBY.js","assets/SyncModal-DywIyZ9F.js","assets/qrcode-DpynCwP9.js"])))=>i.map(i=>d[i]);
var Ba=Object.defineProperty;var Pa=(e,a,s)=>a in e?Ba(e,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[a]=s;var fe=(e,a,s)=>Pa(e,typeof a!="symbol"?a+"":a,s);import{r as qa,a as za,g as Va,b as i,S as lt,X as mt,B as St,T as Ka,P as Ua,c as Ha,R as Ga,d as Qa,e as Za,f as Ja,M as er,h as Yt,i as oa,j as tr,k as At,l as ar,L as Ft,A as rr,C as ia,m as sr,n as or,o as le,p as pt,q as na,s as ir,t as nr,u as cr,E as Et,v as It,w as lr,x as dr,y as ur,z as mr,D as pr,F as Wt,H as br,G as hr,U as _r,I as fr,Z as xr}from"./react-vendor-DxqGBJq2.js";import{k as gr}from"./katex-Dc8nsIP1.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))o(c);new MutationObserver(c=>{for(const l of c)if(l.type==="childList")for(const m of l.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&o(m)}).observe(document,{childList:!0,subtree:!0});function s(c){const l={};return c.integrity&&(l.integrity=c.integrity),c.referrerPolicy&&(l.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?l.credentials="include":c.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(c){if(c.ep)return;c.ep=!0;const l=s(c);fetch(c.href,l)}})();var wt={exports:{}},Ve={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ot;function Sr(){if(Ot)return Ve;Ot=1;var e=qa(),a=Symbol.for("react.element"),s=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,c=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function m(d,x,y){var k,I={},w=null,D=null;y!==void 0&&(w=""+y),x.key!==void 0&&(w=""+x.key),x.ref!==void 0&&(D=x.ref);for(k in x)o.call(x,k)&&!l.hasOwnProperty(k)&&(I[k]=x[k]);if(d&&d.defaultProps)for(k in x=d.defaultProps,x)I[k]===void 0&&(I[k]=x[k]);return{$$typeof:a,type:d,key:w,ref:D,props:I,_owner:c.current}}return Ve.Fragment=s,Ve.jsx=m,Ve.jsxs=m,Ve}var Bt;function yr(){return Bt||(Bt=1,wt.exports=Sr()),wt.exports}var t=yr(),nt={},Pt;function kr(){if(Pt)return nt;Pt=1;var e=za();return nt.createRoot=e.createRoot,nt.hydrateRoot=e.hydrateRoot,nt}var Cr=kr();const wr=Va(Cr),vr="modulepreload",Lr=function(e){return"/econometrics-study-console/"+e},qt={},yt=function(a,s,o){let c=Promise.resolve();if(s&&s.length>0){let m=function(y){return Promise.all(y.map(k=>Promise.resolve(k).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),x=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));c=m(s.map(y=>{if(y=Lr(y),y in qt)return;qt[y]=!0;const k=y.endsWith(".css"),I=k?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${I}`))return;const w=document.createElement("link");if(w.rel=k?"stylesheet":vr,k||(w.as="script"),w.crossOrigin="",w.href=y,x&&w.setAttribute("nonce",x),document.head.appendChild(w),k)return new Promise((D,W)=>{w.addEventListener("load",D),w.addEventListener("error",()=>W(new Error(`Unable to preload CSS for ${y}`)))})}))}function l(m){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=m,window.dispatchEvent(d),!d.defaultPrevented)throw m}return c.then(m=>{for(const d of m||[])d.status==="rejected"&&l(d.reason);return a().catch(l)})},bt=14,ht=24,Ue=17,$r=[{id:"ivory",name:"道林考卷",swatch:"#f9f5eb",darkSwatch:"#191815",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(176,158,128,0.12) 100%)"},{id:"parchment",name:"古典羊皮纸",swatch:"#f2e5c6",darkSwatch:"#1c1813",previewPattern:"radial-gradient(circle at 50% 45%, transparent 45%, rgba(139,98,42,0.22) 100%)"},{id:"sage",name:"豆沙护眼",swatch:"#edf5ee",darkSwatch:"#141b17",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(114,148,124,0.14) 100%)"},{id:"kraft",name:"温润牛皮",swatch:"#eadac0",darkSwatch:"#1b1713",previewPattern:"radial-gradient(circle at 50% 50%, transparent 40%, rgba(110,80,42,0.2) 100%)"},{id:"grid",name:"康奈尔方格",swatch:"#fbf9f3",darkSwatch:"#141820",previewPattern:"linear-gradient(to right, rgba(100,116,139,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.22) 1px, transparent 1px)"},{id:"lined",name:"横线稿纸",swatch:"#fcfaf3",darkSwatch:"#171614",previewPattern:"linear-gradient(to right, transparent 6px, rgba(225,29,72,0.32) 6px, rgba(225,29,72,0.32) 7px, transparent 7px), repeating-linear-gradient(to bottom, transparent 0px, transparent 5px, rgba(59,130,246,0.22) 5px, rgba(59,130,246,0.22) 6px)"},{id:"default",name:"极简白纸",swatch:"#fcfcfd",darkSwatch:"#151b26",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(148,163,184,0.1) 100%)"}],Er=[{id:"system",name:"现代黑体",previewFont:'-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'},{id:"song",name:"印刷宋体",previewFont:'"Songti SC", "SimSun", "Source Han Serif SC", "Noto Serif SC", serif'},{id:"kai",name:"标准正楷",previewFont:'"KaiTi", "STKaiti", "Kaiti SC", "Kaiyuan Kai SC", "cwTeXKai", serif'},{id:"fangsong",name:"清秀仿宋",previewFont:'"FangSong", "STFangsong", "FangSong_GB2312", "Noto Serif SC", serif'},{id:"yuanti",name:"柔和圆体",previewFont:'"Hiragino Sans GB", "YouYuan", "STYuanti", "Microsoft YaHei", sans-serif'},{id:"serif-mix",name:"学术混排",previewFont:'"Times New Roman", "Songti SC", "SimSun", "Noto Serif SC", serif'},{id:"mono-clean",name:"等宽精读",previewFont:'"JetBrains Mono", "Cascadia Code", "Consolas", "Microsoft YaHei", monospace'}],Ir=({searchQuery:e,onSearchChange:a,onOpenSync:s,onOpenHandbook:o,onGoHome:c,onToggleMobileRightDrawer:l,isRightCollapsed:m=!1,onToggleRightCollapsed:d,paperTheme:x="ivory",onChangePaperTheme:y,fontTheme:k="system",onChangeFontTheme:I,fontSize:w=Ue,onChangeFontSize:D,activeMode:W})=>{const[T,B]=i.useState(()=>typeof document<"u"&&document.documentElement.classList.contains("dark")),C=()=>{const X=!T;B(X);const Y=document.querySelector('meta[name="theme-color"]');if(X){document.documentElement.classList.add("dark");try{localStorage.setItem("econ_theme","dark")}catch{}Y&&Y.setAttribute("content","#0f0d0a")}else{document.documentElement.classList.remove("dark");try{localStorage.setItem("econ_theme","light")}catch{}Y&&Y.setAttribute("content","#e7dfd0")}},[R,V]=i.useState("stopwatch"),[P,z]=i.useState(0),[$,u]=i.useState(1500),[g,b]=i.useState(!1),[L,A]=i.useState(!1),[S,j]=i.useState(!1),[E,r]=i.useState(!1),n=i.useRef(null),h=i.useRef(null),p=i.useRef(null),_=i.useRef(null);i.useEffect(()=>{const X=Y=>{const G=Y.target,H=G&&(["INPUT","TEXTAREA","SELECT"].includes(G.tagName)||G.isContentEditable);Y.key==="/"&&!H&&!Y.ctrlKey&&!Y.metaKey&&!Y.altKey?(Y.preventDefault(),n.current&&n.current.offsetParent!==null?n.current.focus():(r(!0),requestAnimationFrame(()=>{var ie;return(ie=h.current)==null?void 0:ie.focus()}))):Y.key==="Escape"&&(L&&A(!1),S&&j(!1),G&&(G===n.current||G===h.current)&&(e&&a(""),G.blur(),r(!1)))};return window.addEventListener("keydown",X),()=>window.removeEventListener("keydown",X)},[L,S,e,a]),i.useEffect(()=>{if(!L&&!S)return;const X=Y=>{L&&p.current&&!p.current.contains(Y.target)&&A(!1),S&&_.current&&!_.current.contains(Y.target)&&j(!1)};return document.addEventListener("mousedown",X),()=>document.removeEventListener("mousedown",X)},[L,S]),i.useEffect(()=>{let X=null;return g&&(X=setInterval(()=>{R==="stopwatch"?z(Y=>Y+1):u(Y=>Y<=1?(b(!1),0):Y-1)},1e3)),()=>{X&&clearInterval(X)}},[g,R]);const v=X=>{const Y=Math.floor(X/60),G=X%60;return`${Y.toString().padStart(2,"0")}:${G.toString().padStart(2,"0")}`},N=()=>{b(!1),R==="stopwatch"?z(0):u(1500)},q=W==="handbook";return t.jsxs("header",{className:"sticky top-0 z-40 w-full backdrop-blur-md paper-chrome-surface transition-colors",children:[t.jsxs("div",{className:"w-full px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-3",children:[t.jsx("div",{className:"flex items-center gap-2 min-w-0 shrink-0",children:c?t.jsxs("button",{type:"button",onClick:c,title:"返回控制台首页","aria-label":"返回控制台首页",className:"flex items-center gap-2 shrink-0 rounded-xl pr-1.5 py-0.5 hover:opacity-85 active:scale-[0.98] transition cursor-pointer",children:[t.jsx("div",{className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-sky-500 text-white flex items-center justify-center font-bold text-base sm:text-lg clay-button-shadow select-none shrink-0",children:"计"}),t.jsx("h1",{className:"text-base sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap",children:"计量经济学"})]}):t.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[t.jsx("div",{className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-sky-500 text-white flex items-center justify-center font-bold text-base sm:text-lg clay-button-shadow select-none shrink-0",children:"计"}),t.jsx("h1",{className:"text-base sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap",children:"计量经济学"})]})}),t.jsx("div",{className:"flex-1 max-w-xs lg:max-w-md hidden md:block relative",children:t.jsxs("div",{className:"relative",children:[t.jsx(lt,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500","aria-hidden":"true"}),t.jsx("input",{ref:n,type:"text",name:"globalSearch","aria-label":"搜索题目或关键词",autoComplete:"off",value:e,onChange:X=>a(X.target.value),placeholder:"搜索题目、公式或关键词…",className:"w-full pl-10 pr-9 py-1.5 text-sm rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 focus:border-sky-500 transition-colors clay-inset-groove"}),e&&t.jsx("button",{onClick:()=>a(""),"aria-label":"清空搜索",className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:t.jsx(mt,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})}),t.jsxs("div",{className:"flex items-center gap-1 sm:gap-2.5 shrink-0",children:[o&&t.jsxs("button",{type:"button",onClick:o,"aria-label":"全本讲义","aria-pressed":q,title:"全本零基础讲义（含 EViews 读表与历年真题）",className:`p-2 lg:px-2.5 lg:py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 clay-button-shadow clay-squash transition-colors cursor-pointer shrink-0 ${q?"bg-teal-600 text-white border-teal-700":"text-teal-700 dark:text-teal-300 hover:text-teal-800 dark:hover:text-teal-200 bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"}`,children:[t.jsx(St,{className:"w-4 h-4 shrink-0","aria-hidden":"true"}),t.jsx("span",{className:"hidden lg:inline whitespace-nowrap",children:"全本讲义"})]}),t.jsx("button",{onClick:()=>{r(X=>!X),requestAnimationFrame(()=>{var X;return(X=h.current)==null?void 0:X.focus()})},"aria-label":"搜索题目","aria-expanded":E,className:"md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 clay-button-shadow clay-squash",children:t.jsx(lt,{className:"w-4 h-4","aria-hidden":"true"})}),t.jsxs("div",{className:"hidden sm:block relative",ref:p,children:[t.jsxs("div",{className:"flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 text-xs font-mono font-medium clay-badge-shadow",children:[t.jsxs("button",{onClick:()=>A(!L),"aria-label":"切换计时模式","aria-expanded":L,"aria-haspopup":"menu",className:"flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors",children:[t.jsx(Ka,{className:"w-3.5 h-3.5 text-sky-500","aria-hidden":"true"}),t.jsx("span",{className:"tabular-nums",children:v(R==="stopwatch"?P:$)})]}),t.jsx("button",{onClick:()=>b(!g),"aria-label":g?"暂停计时":"开始计时",className:"p-0.5 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400",children:g?t.jsx(Ua,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(Ha,{className:"w-3.5 h-3.5","aria-hidden":"true"})}),t.jsx("button",{onClick:N,"aria-label":"重置计时",className:"p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:t.jsx(Ga,{className:"w-3 h-3","aria-hidden":"true"})})]}),L&&t.jsxs("div",{className:"absolute right-0 mt-2 w-48 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl z-50 text-xs",children:[t.jsx("div",{className:"font-semibold text-slate-700 dark:text-slate-300 mb-1.5 px-2",children:"计时模式"}),t.jsx("button",{onClick:()=>{V("stopwatch"),b(!1),z(0),A(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${R==="stopwatch"?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"正向计时"}),t.jsx("button",{onClick:()=>{V("pomodoro"),b(!1),u(1500),A(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${R==="pomodoro"&&$===1500?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"番茄钟 25m"}),t.jsx("button",{onClick:()=>{V("pomodoro"),b(!1),u(2700),A(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${R==="pomodoro"&&$===2700?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"长专注 45m"})]})]}),t.jsx("button",{onClick:s,"aria-label":"跨设备同步与数据备份",title:"跨设备云端同步",className:"p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:t.jsx(Qa,{className:"w-4 h-4","aria-hidden":"true"})}),(y||I||D)&&t.jsxs("div",{className:"relative",ref:_,children:[t.jsx("button",{type:"button",onClick:()=>j(X=>!X),"aria-label":"纸张与字体设置","aria-expanded":S,"aria-haspopup":"menu",className:`p-2 rounded-xl border clay-button-shadow clay-squash transition-colors cursor-pointer ${S?"bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700":"text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"}`,children:t.jsx(Za,{className:"w-4 h-4","aria-hidden":"true"})}),S&&t.jsxs("div",{role:"menu","aria-label":"纸张质感与阅读字体",className:"absolute right-0 mt-2 w-[calc(100vw-1.5rem)] max-w-80 sm:w-80 p-3.5 rounded-2xl bg-white dark:bg-[#151b26] border border-slate-200 dark:border-slate-700 shadow-2xl z-50 space-y-3.5 overscroll-contain",children:[y&&t.jsxs("div",{className:"space-y-2",children:[t.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"纸张质感 (7)"}),t.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:$r.map(X=>{const Y=x===X.id;return t.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":Y,onClick:()=>y(X.id),className:`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left ${Y?"border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300":"border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"}`,children:[t.jsx("span",{className:"w-4 h-4 rounded-md border border-black/15 dark:border-white/20 shrink-0",style:{backgroundColor:T?X.darkSwatch:X.swatch,backgroundImage:X.previewPattern},"aria-hidden":"true"}),t.jsx("span",{className:"truncate",children:X.name})]},X.id)})})]}),I&&t.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800",children:[t.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"阅读字体 (7)"}),t.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:Er.map(X=>{const Y=k===X.id;return t.jsx("button",{type:"button",role:"menuitemradio","aria-checked":Y,onClick:()=>I(X.id),style:{fontFamily:X.previewFont},className:`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left truncate ${Y?"border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300":"border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"}`,children:X.name},X.id)})})]}),D&&t.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800",children:[t.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"正文字号"}),t.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[t.jsx("button",{type:"button",onClick:()=>D(Math.max(bt,w-1)),disabled:w<=bt,"aria-label":"减小字号",className:"py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 disabled:opacity-40 transition-colors cursor-pointer",children:"A-"}),t.jsxs("button",{type:"button",onClick:()=>D(Ue),"aria-label":`恢复默认字号 ${Ue}px`,"aria-live":"polite",className:"py-1.5 rounded-xl text-xs font-semibold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer tabular-nums",children:["A ",w,"px"]}),t.jsx("button",{type:"button",onClick:()=>D(Math.min(ht,w+1)),disabled:w>=ht,"aria-label":"增大字号",className:"py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 disabled:opacity-40 transition-colors cursor-pointer",children:"A+"})]})]})]})]}),t.jsx("button",{onClick:C,"aria-label":T?"切换至明亮模式":"切换至暗黑模式",className:"p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:T?t.jsx(Ja,{className:"w-4 h-4","aria-hidden":"true"}):t.jsx(er,{className:"w-4 h-4","aria-hidden":"true"})}),d&&W!=="handbook"&&t.jsx("button",{onClick:d,"aria-label":m?"展开右侧栏":"折叠右侧栏",className:"hidden lg:inline-flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash transition-colors cursor-pointer",children:m?t.jsx(Yt,{className:"w-4 h-4","aria-hidden":"true"}):t.jsx(oa,{className:"w-4 h-4","aria-hidden":"true"})}),l&&W!=="handbook"&&t.jsx("button",{onClick:l,"aria-label":"打开题号矩阵与大纲",className:"lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:t.jsx(Yt,{className:"w-4 h-4","aria-hidden":"true"})})]})]}),E&&t.jsx("div",{className:"md:hidden px-4 pb-3",children:t.jsxs("div",{className:"relative",children:[t.jsx(lt,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500","aria-hidden":"true"}),t.jsx("input",{ref:h,type:"text",name:"mobileGlobalSearch","aria-label":"搜索题目或关键词",autoComplete:"off",value:e,onChange:X=>a(X.target.value),placeholder:"搜索题目、公式或关键词…",className:"w-full pl-10 pr-9 py-2 text-sm rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 focus:border-sky-500 clay-inset-groove"}),e&&t.jsx("button",{onClick:()=>a(""),"aria-label":"清空搜索",className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:t.jsx(mt,{className:"w-4 h-4","aria-hidden":"true"})})]})})]})},Xr=["导读","第一卷 零基础8章","第二卷 专题与题型","第三卷 复习与真题"],ca=[{id:"intro",label:"讲义导读与学习路径",shortLabel:"导读",badge:"序",group:"导读"},{id:"ch1",label:"第一章 绪论",shortLabel:"绪论",badge:"01",group:"第一卷 零基础8章"},{id:"ch2",label:"第二章 一元线性回归模型",shortLabel:"一元回归",badge:"02",group:"第一卷 零基础8章"},{id:"ch3",label:"第三章 多元线性回归模型",shortLabel:"多元回归",badge:"03",group:"第一卷 零基础8章"},{id:"ch4",label:"第四章 非线性回归模型的线性化",shortLabel:"非线性",badge:"04",group:"第一卷 零基础8章"},{id:"ch5",label:"第五章 异方差性",shortLabel:"异方差",badge:"05",group:"第一卷 零基础8章"},{id:"ch6",label:"第六章 序列相关性（自相关）",shortLabel:"自相关",badge:"06",group:"第一卷 零基础8章"},{id:"ch7",label:"第七章 多重共线性",shortLabel:"共线性",badge:"07",group:"第一卷 零基础8章"},{id:"ch8",label:"第八章 特殊解释变量",shortLabel:"特殊变量",badge:"08",group:"第一卷 零基础8章"},{id:"eviews",label:"专题 A：EViews 回归表逐行拆解",shortLabel:"EViews读表",badge:"A",group:"第二卷 专题与题型"},{id:"types",label:"专题 B：全 9 大题型保姆级解法",shortLabel:"9大题型",badge:"B",group:"第二卷 专题与题型"},{id:"cases",label:"老师精选 5 大计量案例",shortLabel:"5大案例",badge:"案",group:"第二卷 专题与题型"},{id:"bank-summary",label:"第一部分 复习总结",shortLabel:"复习总结",badge:"总",group:"第三卷 复习与真题"},{id:"bank-quizzes",label:"第二部分 复习题与试题一至九",shortLabel:"复习试题",badge:"练",group:"第三卷 复习与真题"},{id:"bank-finals",label:"2019–2020 与 2022–2023 期末真题",shortLabel:"期末真题",badge:"真",group:"第三卷 复习与真题"}],Ar=new Set(ca.map(e=>e.id));function Rr(e){const a=(e||"").replace(/^#/,"").trim();return a?Ar.has(a)?{sectionId:a,hash:""}:/^sec8_[1-4]$/.test(a)?{sectionId:"ch8",hash:a}:/^type[1-9]$/.test(a)?{sectionId:"types",hash:a}:/^case[1-5]$/.test(a)?{sectionId:"cases",hash:a}:a==="bank"?{sectionId:"bank-summary",hash:""}:a==="bank-papers"||a==="paper-r1"||/^paper-[1-9]$/.test(a)?{sectionId:"bank-quizzes",hash:a}:a==="paper-2019"||a==="paper-2022"?{sectionId:"bank-finals",hash:a}:{sectionId:"ch1",hash:""}:{sectionId:"ch1",hash:""}}function jr(e,a){return e.chapterId!==void 0?e.chapterId===a:e.chapterRange?new RegExp(`第\\s*0?${a}\\s*章|[^\\d]${a}[^\\d]`).test(e.chapterRange)||e.chapterRange.includes(`第${a}章`):!1}const Nr=({currentMode:e,onSelectMode:a,chapters:s,selectedChapterId:o,onSelectChapter:c,onOpenHandbookChapter:l,onOpenHandbookSection:m,activeHandbookSection:d="ch1",memorizedList:x,recitationQuestions:y,homeworkCompleted:k,homeworkQuestions:I,practiceProgress:w,className:D="",onCloseMobile:W,isCollapsed:T=!1,onToggleCollapse:B,onQuickFilter:C,activeQuickFilter:R=null})=>{const V=[{id:"recitation",name:"全书速记",icon:At,color:"text-blue-600 dark:text-blue-400"},{id:"homework",name:"平时作业本",icon:ar,color:"text-emerald-600 dark:text-emerald-400"},{id:"practice",name:"题型专项",icon:Ft,color:"text-indigo-600 dark:text-indigo-400"},{id:"mock-exam",name:"期末模考",icon:rr,color:"text-amber-600 dark:text-amber-400"},{id:"handbook",name:"全本讲义",icon:St,color:"text-teal-600 dark:text-teal-400"}],P=u=>{if(e==="homework"){const S=I.filter(n=>n.chapterId===u),j=S.length,E=S.filter(n=>k.includes(n.id)).length,r=j>0?Math.round(E/j*100):0;return{completed:E,total:j,pct:r,correct:E,wrong:0,correctPct:r,wrongPct:0}}if(e==="practice"&&w){const S=w.items.filter(N=>jr(N,u)),j=S.length,E=new Set(w.wrongIds||[]),r=S.filter(N=>E.has(N.id)).length,n=S.filter(N=>w.completedIds.includes(N.id)&&!E.has(N.id)).length,h=n+r,p=j>0?Math.round(h/j*100):0,_=j>0?Math.round(n/j*100):0,v=j>0?Math.min(100-_,Math.round(r/j*100)):0;return{completed:h,total:j,pct:p,correct:n,wrong:r,correctPct:_,wrongPct:v}}const g=y.filter(S=>S.chapterId===u),b=g.length,L=g.filter(S=>x.includes(S.id)).length,A=b>0?Math.round(L/b*100):0;return{completed:L,total:b,pct:A,correct:L,wrong:0,correctPct:A,wrongPct:0}},z=e==="homework"?"章节 · 作业":e==="practice"?`章节 · ${(w==null?void 0:w.tabLabel)||"专项"}`:e==="mock-exam"?"章节 · 速记总览":e==="handbook"?"章节 · 讲义直达":"章节 · 速记",$=u=>["📘","📈","🧮","〰️","📊","⏱️","🔗","🧩"][u-1]||"📌";if(T){const u=e==="homework",g=e==="practice"&&!!w,b=g?w.items.length:u?I.length:y.length,L=g?w.items.filter(r=>w.completedIds.includes(r.id)).length:u?k.length:x.length,A=Math.max(0,b-L),S=g?`${w.tabLabel}${w.isChoiceTab?"未做":"未掌握"} ${A} 题`:u?`未做 ${A} 题`:`未背 ${A} 题`,j=g?`${w.tabLabel}${w.isChoiceTab?"已做":"已掌握"} ${L} 题`:u?`已做 ${L} 题`:`已背 ${L} 题`,E=e!=="mock-exam"&&e!=="handbook";return t.jsxs("aside",{className:`w-11 sm:w-12 flex-shrink-0 flex flex-col items-center h-[calc(100dvh-3.5rem)] sticky top-14 border-r paper-chrome-surface backdrop-blur-md pt-2 pb-4 px-1 gap-2.5 transition-colors duration-200 ${D}`,children:[B&&t.jsx("button",{type:"button",onClick:B,"aria-label":"展开左侧导航栏",className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer",children:t.jsx(tr,{className:"w-4 h-4 sm:w-[18px] sm:h-[18px]"})}),t.jsx("div",{className:"w-6 h-px bg-[var(--paper-border)]"}),t.jsx("div",{className:"flex flex-col gap-2",children:V.map(r=>{const n=r.icon,h=e===r.id;return t.jsx("button",{onClick:()=>a(r.id),"aria-label":r.name,title:r.name,className:`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${h?r.id==="handbook"?"bg-teal-600 text-white shadow-md shadow-teal-500/25":"bg-blue-600 text-white shadow-md shadow-blue-500/25":"text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:t.jsx(n,{className:`w-4 h-4 sm:w-[18px] sm:h-[18px] ${h?"text-white":r.color}`})},r.id)})}),E&&t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"w-6 h-px bg-[var(--paper-border)] my-0.5"}),t.jsxs("div",{className:"flex flex-col items-center gap-2",children:[t.jsxs("button",{type:"button",onClick:()=>C==null?void 0:C("pending"),"aria-label":`筛选${S}`,"aria-pressed":R==="pending",title:S,className:`w-8 sm:w-9 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 ${R==="pending"?"bg-rose-500 text-white shadow-md shadow-rose-500/25":"text-rose-500 dark:text-rose-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:[t.jsx(ia,{className:"w-3.5 h-3.5"}),t.jsx("span",{className:"text-[10px] font-mono font-bold leading-none tabular-nums",children:A})]}),t.jsxs("button",{type:"button",onClick:()=>C==null?void 0:C("done"),"aria-label":`筛选${j}`,"aria-pressed":R==="done",title:j,className:`w-8 sm:w-9 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 ${R==="done"?"bg-emerald-600 text-white shadow-md shadow-emerald-500/25":"text-emerald-600 dark:text-emerald-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:[t.jsx(sr,{className:"w-3.5 h-3.5"}),t.jsx("span",{className:"text-[10px] font-mono font-bold leading-none tabular-nums",children:L})]})]})]})]})}return t.jsxs("aside",{className:`w-76 lg:w-80 flex-shrink-0 flex flex-col h-[calc(100dvh-3.5rem)] sticky top-14 border-r paper-chrome-surface backdrop-blur-md p-4 overflow-y-auto overscroll-contain gap-5 transition-colors duration-200 ${D}`,children:[t.jsxs("div",{className:"flex items-center justify-between px-1 pb-2 border-b border-[var(--paper-border)]",children:[t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx(Ft,{className:"w-4 h-4 text-amber-700 dark:text-amber-400"}),t.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400",children:"目录"})]}),B&&t.jsx("button",{type:"button",onClick:B,"aria-label":"折叠左侧导航栏",className:"inline-flex p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer",children:t.jsx(or,{className:"w-4 h-4"})})]}),t.jsx("div",{className:"flex flex-col",children:V.map(u=>{const g=u.icon,b=e===u.id;return t.jsxs("button",{onClick:()=>{a(u.id),W&&W()},className:`flex items-center justify-between px-3 py-2.5 text-xs sm:text-sm font-semibold border-b border-dashed border-stone-300/70 dark:border-stone-800 border-l-2 transition-colors cursor-pointer ${b?u.id==="handbook"?"border-l-teal-600 dark:border-l-teal-400 bg-teal-500/10 text-stone-900 dark:text-teal-100 font-bold":"border-l-amber-600 dark:border-l-amber-400 bg-amber-500/10 text-stone-900 dark:text-amber-100 font-bold":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:[t.jsxs("div",{className:"flex items-center gap-2.5",children:[t.jsx(g,{className:`w-4 h-4 ${b?u.id==="handbook"?"text-teal-700 dark:text-teal-400":"text-amber-700 dark:text-amber-400":u.color}`}),t.jsx("span",{children:u.name})]}),u.id==="handbook"&&t.jsx("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-500/12 text-teal-700 dark:text-teal-300",children:"全本"})]},u.id)})}),t.jsxs("div",{className:"flex flex-col gap-2 flex-1 min-h-0",children:[t.jsxs("div",{className:"flex items-center justify-between px-1",children:[t.jsx("span",{className:"text-[11px] font-semibold text-stone-600 dark:text-stone-400",children:z}),e!=="handbook"&&t.jsx("button",{onClick:()=>c(null),className:`text-xs font-semibold transition-colors cursor-pointer ${o===null?"text-amber-700 dark:text-amber-400 font-bold":"text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"}`,children:"全部章节"})]}),t.jsx("div",{className:"flex flex-col overflow-y-auto overscroll-contain pr-0.5",children:e==="handbook"?Xr.map(u=>t.jsxs("div",{className:"mb-2 last:mb-0",children:[t.jsx("div",{className:"px-2 pt-1.5 pb-1 text-[10px] font-bold tracking-wide text-stone-500 dark:text-stone-400",children:u}),ca.filter(g=>g.group===u).map(g=>{const b=d===g.id;return t.jsx("button",{type:"button",onClick:()=>{m?m(g.id):l&&/^ch[1-8]$/.test(g.id)&&l(Number(g.id.slice(2))),W&&W()},className:`w-full text-left px-2.5 py-2 border-b border-dashed border-stone-300/70 dark:border-stone-800/90 border-l-2 transition-colors flex items-center justify-between gap-2 text-xs cursor-pointer ${b?"border-l-teal-600 dark:border-l-teal-400 bg-teal-500/10 font-bold text-stone-900 dark:text-teal-100":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:t.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[t.jsx("span",{className:`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 leading-none ${b?"bg-teal-600/15 text-teal-700 dark:text-teal-300":"bg-stone-200/70 dark:bg-stone-800 text-stone-500 dark:text-stone-400"}`,children:g.badge}),t.jsx("span",{className:"truncate font-semibold",children:g.label})]})},g.id)})]},u)):s.map(u=>{const g=o===u.id,b=P(u.id),L=u.title.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"");return t.jsxs("button",{onClick:()=>{c(g?null:u.id),W&&W()},className:`text-left px-2.5 py-2.5 border-b border-dashed border-stone-300/70 dark:border-stone-800/90 border-l-2 transition-colors flex flex-col gap-1.5 text-xs cursor-pointer ${g?"border-l-amber-600 dark:border-l-amber-400 bg-amber-500/10 font-semibold text-stone-900 dark:text-amber-100":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:[t.jsxs("div",{className:"flex items-center justify-between gap-1.5 w-full",children:[t.jsxs("div",{className:"flex items-center gap-2 truncate",children:[t.jsx("span",{className:"text-sm shrink-0",children:$(u.id)}),t.jsxs("span",{className:"truncate font-semibold",children:["第",u.id,"章 ",L]})]}),t.jsxs("span",{className:`text-[11px] font-mono font-bold flex-shrink-0 tabular-nums ${b.pct===100&&b.wrong===0?"text-emerald-700 dark:text-emerald-400":"text-stone-600 dark:text-stone-400"}`,children:[b.completed,"/",b.total]})]}),t.jsxs("div",{className:"w-full h-1 rounded-full bg-stone-300/70 dark:bg-stone-800 overflow-hidden flex",children:[b.correctPct>0&&t.jsx("div",{className:`h-full transition-all duration-300 ${b.correctPct===100||b.wrong>0?"bg-emerald-500":"bg-amber-600 dark:bg-amber-500"}`,style:{width:`${b.correctPct}%`}}),b.wrongPct>0&&t.jsx("div",{className:"h-full bg-rose-500 transition-all duration-300",style:{width:`${b.wrongPct}%`}})]})]},u.id)})})]})]})},la=["计量经济学","经济理论","数学方法","统计学推断","伪回归","数理经济学","随机干扰项","随机误差项","样本残差","被解释变量","解释变量","内生变量","外生变量","截面数据","时间序列数据","面板数据","真实性","完整性","可比性","充分性","理论模型设计","样本数据收集","模型参数估计","经济意义检验","统计学检验","计量经济学检验","模型预测检验","结构分析","边际分析","弹性分析","乘数分析","经济预测","政策评价","总体回归函数","PRF","样本回归函数","SRF","条件期望","全期望公式","迭代期望法则","残差","离差平方和","经典线性回归模型","CLRM","参数线性","非随机","零条件均值","同方差性","无自相关","正态性假定","高斯-马尔可夫假定","普通最小二乘法","OLS","正规方程","代数性质","样本重心","正交","高斯-马尔可夫定理","最佳线性无偏估计量","BLUE","线性性","无偏性","最小方差性","有效性","最大似然估计","ML","自由度","总平方和","TSS","回归平方和","ESS","残差平方和","RSS","可决系数","判定系数","拟合优度","标准误","显著性检验","t检验","F检验","置信区间","均值预测","个值预测","预测误差方差","点预测","区间预测","多元线性回归模型","偏回归系数","设计矩阵","满列秩","矩阵OLS","协方差矩阵","调整可决系数","联合检验","受约束回归","无约束模型","受约束模型","规模报酬不变","邹氏检验","Chow检验","结构突变检验","AIC","SC","非线性回归模型","双对数模型","半对数模型","对数-线性模型","线性-对数模型","倒数模型","多项式模型","常弹性","半弹性","拐点","边际效应","柯布-道格拉斯生产函数","明瑟工资方程","异方差性","图示法","斯皮尔曼等级相关检验","Spearman检验","戈德菲尔德-匡特检验","G-Q检验","怀特检验","White检验","戈里瑟检验","Glejser检验","加权最小二乘法","WLS","可行广义最小二乘法","FGLS","广义最小二乘法","GLS","对数变换","White稳健标准误","稳健标准误","序列相关性","自相关","一阶自回归","AR(1)","正自相关","负自相关","白噪声","德宾-沃森检验","DW检验","盲区","BG检验","LM检验","Durbin h检验","广义差分法","一阶差分法","科克伦-奥科特迭代法","C-O迭代法","HAC稳健标准误","Newey-West","多重共线性","完全多重共线性","不完全多重共线性","方差膨胀因子","VIF","辅助回归","剔除变量","增大样本容量","先验信息","逐步回归","岭回归","随机解释变量","内生性","遗漏重要变量","测量误差","双向因果","联立性偏误","一致性","依概率收敛","工具变量法","IV","相关性","排他性","二阶段最小二乘法","2SLS","过度识别","Hausman检验","滞后变量模型","分布滞后模型","自回归模型","短期乘数","动态乘数","长期乘数","科伊克变换","Koyck变换","自适应预期模型","局部调整模型","阿尔蒙多项式法","格兰杰因果检验","虚拟变量","虚拟变量陷阱","基准组","参照组","加法引入","乘法引入","交互项","混合引入","换基准组","时间趋势项","趋势平稳","确定性趋势","差分平稳","随机性趋势","随机游走","平稳性","单位根检验","ADF检验","协整","EViews","回归报告","Prob.","t-Statistic","F-statistic","Adjusted R-squared","Durbin-Watson stat","Sum squared resid"],da=/(\$\$[\s\S]+?\$\$|\\\([\s\S]+?\\\))/g;function $e(e,a){return gr.renderToString(e.trim(),{displayMode:a,throwOnError:!1})}function Dr(e){const a=e.trim();if(!a.includes("|")||!a.includes("-"))return!1;const s=_t(a);return s.length>=2&&s.every(o=>/^:?-{2,}:?$/.test(o.trim()))}function zt(e){const a=e.trim();if(!a.includes("|"))return!1;const s=(a.match(/\|/g)||[]).length;return a.startsWith("|")&&a.endsWith("|")||s>=2}function _t(e){let a=e.trim();a.startsWith("|")&&(a=a.slice(1)),a.endsWith("|")&&(a=a.slice(0,-1));const s=[];let o="",c=!1,l=!1;for(let m=0;m<a.length;m++){if(a[m]==="\\"&&a[m+1]==="("){c=!0,o+="\\(",m++;continue}if(a[m]==="\\"&&a[m+1]===")"){c=!1,o+="\\)",m++;continue}if(a[m]==="$"&&a[m+1]==="$"){l=!l,o+="$$",m++;continue}if(a[m]==="|"&&!c&&!l){s.push(o.trim()),o="";continue}o+=a[m]}return s.push(o.trim()),s}function Tr(e){return _t(e).map(a=>{const s=a.trim();return s.startsWith(":")&&s.endsWith(":")?"center":s.endsWith(":")?"right":"left"})}function Mr(e,a){return e.includes("**")?e.split(/(\*\*[^*]+\*\*)/g).map((o,c)=>o.startsWith("**")&&o.endsWith("**")&&o.length>4?t.jsx("strong",{className:"font-semibold text-slate-900 dark:text-slate-100",children:o.slice(2,-2)},`${a}-b-${c}`):t.jsx(le.Fragment,{children:o},`${a}-t-${c}`)):e}const Vt=({text:e,className:a})=>{if(!e)return null;const s=e.split(`
`);return t.jsx("span",{className:a,children:s.map((o,c)=>{const m=o.trim().match(/^\$\$([^$]+)\$\$$/);if(m)return t.jsx("span",{className:"block my-1.5 overflow-x-auto max-w-full",dangerouslySetInnerHTML:{__html:$e(m[1],!0)}},c);const d=o.split(da);return t.jsxs(le.Fragment,{children:[c>0&&t.jsx("br",{}),d.map((x,y)=>x.startsWith("$$")&&x.endsWith("$$")&&x.length>4?t.jsx("span",{dangerouslySetInnerHTML:{__html:$e(x.slice(2,-2),!1)}},y):x.startsWith("\\(")&&x.endsWith("\\)")&&x.length>4?t.jsx("span",{dangerouslySetInnerHTML:{__html:$e(x.slice(2,-2),!1)}},y):t.jsx(le.Fragment,{children:Mr(x,`${c}-${y}`)},y))]},c)})})},Kt=(la||[]).slice().sort((e,a)=>a.length-e.length).map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),Yr=Kt.length?new RegExp(`(${Kt.join("|")})`,"g"):null,ft=({content:e,keywords:a,maskKeywords:s=!1,maskHeadings:o=!1,onToggleClozeAll:c=!1,stemMode:l=!1})=>{const[m,d]=i.useState(new Set),[x,y]=i.useState(new Set),k=le.useMemo(()=>l?[]:a&&a.length>0?a.slice().sort((u,g)=>g.length-u.length):la||[],[a,l]),I=le.useMemo(()=>{if(l)return null;if(a&&a.length>0){const u=k.map(g=>g.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return new RegExp(`(${u.join("|")})`,"g")}return Yr},[k,a,l]);le.useEffect(()=>{s||d(new Set)},[s,e]),le.useEffect(()=>{y(new Set)},[o,e]);const w=(u,g)=>{g.stopPropagation(),y(b=>{const L=new Set(b);return L.has(u)?L.delete(u):L.add(u),L})},D=(u,g)=>{if(!o)return t.jsx("h4",{className:"font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide",children:u});const b=!x.has(g);return t.jsx("h4",{className:"font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide",children:t.jsxs("span",{role:"button",tabIndex:0,"aria-label":b?"点击显露要点标题":"点击重新遮挡要点标题","aria-pressed":!b,"data-mask-kind":"head","data-masked":b?"true":"false",onClick:L=>w(g,L),onKeyDown:L=>{(L.key==="Enter"||L.key===" ")&&(L.preventDefault(),w(g,L))},className:"paper-mask-m2",children:[t.jsx("span",{className:"paper-mask-text",children:u}),t.jsx("span",{className:"paper-mask-cover","aria-hidden":"true"})]})})};let W=0;const T=(u,g)=>{g.stopPropagation(),d(b=>{const L=new Set(b);return L.has(u)?L.delete(u):L.add(u),L})},B=(u,g)=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),T(u,g))},C=(u,g=!1,b="kw")=>u?I?u.split(I).map((A,S)=>{if(!A)return null;if(k.includes(A)){const E=W++,r=!s||c||m.has(E);return s&&!c?t.jsxs("span",{role:"button",tabIndex:0,"aria-pressed":r,"data-mask-kind":"kw","data-masked":r?"false":"true",onClick:n=>T(E,n),onKeyDown:n=>B(E,n),className:"paper-mask-m2",children:[t.jsx("strong",{className:"paper-mask-text font-semibold text-rose-600 dark:text-rose-400",children:A}),t.jsx("span",{className:"paper-mask-cover","aria-hidden":"true"})]},`${b}-${S}`):t.jsx("strong",{className:"font-semibold text-rose-600 dark:text-rose-400",children:A},`${b}-${S}`)}return g?t.jsx("strong",{className:"font-bold text-slate-900 dark:text-slate-100",children:A},`${b}-${S}`):t.jsx("span",{children:A},`${b}-${S}`)}):g?t.jsx("strong",{className:"font-semibold text-slate-900 dark:text-slate-100",children:u}):t.jsx("span",{children:u}):null,R=u=>{const g=u.match(/\t*==(\d+)==/);let b=u,L=null;g?(b=u.replace(/\t*==(\d+)==/,""),L=g[1]):b=u.replace(/\t*==\d+==/g,"");const A=b.split(da),S=(j,E)=>{const r=j.split(/(\*\*[^*]+\*\*)/g);return r.map((n,h)=>{if(n.startsWith("**")&&n.endsWith("**")&&n.length>=4){const _=n.slice(2,-2);if(l)return t.jsx("strong",{className:"font-semibold text-slate-900 dark:text-slate-100",children:_},`${E}-${h}`);const v=r[h+1]||"";if(/^[：:]/.test(v)||_.endsWith("：")||_.endsWith(":"))return t.jsx("strong",{className:"font-bold text-indigo-700 dark:text-indigo-300",children:_},`${E}-${h}`);if(_.length<=15&&!_.includes("。")&&!_.includes("；")){const Y=W++,G=!s||c||m.has(Y);return s&&!c?t.jsxs("span",{role:"button",tabIndex:0,"aria-pressed":G,"data-mask-kind":"kw","data-masked":G?"false":"true",onClick:H=>T(Y,H),onKeyDown:H=>B(Y,H),className:"paper-mask-m2",children:[t.jsx("strong",{className:"paper-mask-text font-semibold text-rose-600 dark:text-rose-400",children:_}),t.jsx("span",{className:"paper-mask-cover","aria-hidden":"true"})]},`${E}-${h}`):t.jsx("strong",{className:"font-semibold text-rose-600 dark:text-rose-400",children:_},`${E}-${h}`)}return t.jsx(le.Fragment,{children:C(_,!0,`bold-${E}-${h}`)},`${E}-${h}`)}const p=n.split(/(\*[^*]+\*)/g);return t.jsx(le.Fragment,{children:p.map((_,v)=>{if(_.startsWith("*")&&_.endsWith("*")&&_.length>=2){const N=_.slice(1,-1);return t.jsx("span",{className:"font-semibold text-slate-800 dark:text-slate-200",children:C(N,!1,`it-${E}-${h}-${v}`)},v)}return t.jsx(le.Fragment,{children:C(_,!1,`txt-${E}-${h}-${v}`)},v)})},`${E}-${h}`)})};return t.jsxs("span",{className:"leading-relaxed",children:[A.map((j,E)=>j.startsWith("$$")&&j.endsWith("$$")&&j.length>4?t.jsx("span",{dangerouslySetInnerHTML:{__html:$e(j.slice(2,-2),!1)}},`math-${E}`):j.startsWith("\\(")&&j.endsWith("\\)")&&j.length>4?t.jsx("span",{dangerouslySetInnerHTML:{__html:$e(j.slice(2,-2),!1)}},`math-${E}`):t.jsx(le.Fragment,{children:S(j,E)},`plain-${E}`)),L&&t.jsxs("span",{className:"ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle",children:["共 ",L," 点"]})]})},V=(u,g,b,L)=>{const A=_t(u),S=Tr(g),j=E=>{const r=S[E]||"left";return r==="center"?"text-center":r==="right"?"text-right":"text-left"};return t.jsx("div",{className:"my-3 overflow-x-auto max-w-full",children:t.jsxs("table",{className:"w-full border-collapse text-[0.86em] tabular-nums border-t-2 border-b-2 border-stone-600/80 dark:border-stone-400/70",children:[t.jsx("thead",{children:t.jsx("tr",{className:"border-b border-stone-500/70 dark:border-stone-500/70",children:A.map((E,r)=>t.jsx("th",{className:`py-2 px-2.5 font-semibold text-stone-900 dark:text-stone-100 whitespace-nowrap ${j(r)}`,children:t.jsx(Vt,{text:E})},r))})}),t.jsx("tbody",{children:b.map((E,r)=>{const n=_t(E);return t.jsx("tr",{className:"hover:bg-stone-200/35 dark:hover:bg-stone-800/35 transition-colors",children:A.map((h,p)=>t.jsx("td",{className:`py-1.5 px-2.5 text-stone-800 dark:text-stone-200 align-top ${j(p)}`,children:t.jsx(Vt,{text:n[p]??""})},p))},r)})})]})},`tbl-${L}`)},P=e.split(`
`),z=[];let $=0;for(;$<P.length;){const u=P[$],g=u.trim();if(!g){$++;continue}if(g==="$$"||g.startsWith("$$")&&!g.endsWith("$$")){let p=g.replace(/^\$\$/,"");for($++;$<P.length;){const _=P[$].trim();if(_.endsWith("$$")){p+=`
`+_.replace(/\$\$$/,""),$++;break}p+=`
`+P[$],$++}z.push(t.jsx("div",{className:"my-2 overflow-x-auto max-w-full",dangerouslySetInnerHTML:{__html:$e(p,!0)}},`dmath-${$}`));continue}const b=g.match(/^\$\$([^$]+)\$\$$/);if(b){z.push(t.jsx("div",{className:"my-2 overflow-x-auto max-w-full",dangerouslySetInnerHTML:{__html:$e(b[1],!0)}},`bmath-${$}`)),$++;continue}if($+1<P.length&&zt(g)&&Dr(P[$+1])){const p=g,_=P[$+1],v=[];for($+=2;$<P.length&&zt(P[$].trim());)v.push(P[$].trim()),$++;z.push(V(p,_,v,$));continue}const L=$;$++;const A=u.search(/\S|$/),S=A>=4||u.startsWith("    -"),E=!(A>=2&&A<4||u.startsWith("  -"))&&!S;let r=g;if(r.startsWith("- ")&&(r=r.slice(2)),l){z.push(t.jsx("div",{className:"text-[0.96rem] font-normal leading-[1.85] text-slate-800 dark:text-slate-200",children:R(r)},`stem-${L}`));continue}if(/^(根据课件|根据教材|根据讲义)/.test(r)){const p=r.match(/\t*==(\d+)==/),_=p?p[1]:null,v=r.replace(/\t*==\d+==/g,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1");z.push(t.jsxs("div",{className:"text-[0.92em] text-slate-500 dark:text-slate-400 leading-relaxed mb-2.5",children:[t.jsx("span",{children:v}),_&&t.jsxs("span",{className:"ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle",children:["共 ",_," 点"]})]},L));continue}const n=/[:：].+$/.test(r);if(!S&&n){const p=r.match(/^([（\(][一二三四五六七八九十0-9]+[）\)][^：:]{1,30}|\d+[\.、]\s*\*\*[^*]+\*\*|\d+[\.、]\s*[^：:]{1,30}|[一二三四五六七八九十]+[、.][^：:]{1,30}|\*[^*]+\*|[^*。；\n：:]{2,25})[：:]([\s\S]+)$/);if(p){const _=p[1].replace(/[:：]$/,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/^[*_]+|[*_]+$/g,"").trim(),N=p[2].trim().split(/[；;]\s*/).map(q=>q.trim()).filter(Boolean);z.push(t.jsxs("div",{className:"mt-3.5 mb-1 pt-0.5 first:mt-0 first:pt-0 space-y-1",children:[D(_,L),t.jsx("div",{className:"space-y-1",children:N.map((q,X)=>t.jsxs("div",{className:"flex items-start gap-2 text-[1em] leading-relaxed pl-4 py-0.5 text-slate-800 dark:text-slate-200",children:[t.jsx("span",{className:"text-slate-400 mt-1 select-none text-xs font-mono shrink-0",children:"•"}),t.jsx("div",{className:"flex-1 min-w-0",children:R(q)})]},X))})]},L));continue}}if((/^[\\*]*[（\(][一二三四五六七八九十0-9]+[）\)][^。；\n]*[:：]?$/.test(r)||/^[\\*]*[一二三四五六七八九十]+[、.][^。；\n]*[:：]?$/.test(r)||/^\*[^*]+\*[:：]?$/.test(r)&&!r.includes("**")||/^\*\*[^*]+\*\*[:：]?$/.test(r)&&r.length<=40||/^\d+[\.、][^。；\n]{1,30}[:：]?$/.test(r)&&!r.includes("。")&&!r.includes("；"))&&!n){const p=r.replace(/[:：]$/,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/^[*_]+|[*_]+$/g,"").trim();z.push(t.jsx("div",{className:"mt-4 mb-1 pt-1 first:mt-0 first:pt-0",children:D(p,L)},L));continue}if(E){z.push(t.jsx("div",{className:"text-[1.02em] font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-2.5",children:R(r)},L));continue}z.push(t.jsxs("div",{className:`flex items-start gap-2 text-[1em] leading-relaxed ${S?"pl-4 py-0.5 text-slate-700 dark:text-slate-300":"pl-1 py-0.5 text-slate-800 dark:text-slate-200"}`,children:[t.jsx("span",{className:"text-slate-400 mt-1 select-none text-xs font-mono shrink-0",children:"•"}),t.jsx("div",{className:"flex-1 min-w-0",children:R(r)})]},L))}return t.jsx("div",{className:l?"space-y-1.5 text-slate-800 dark:text-slate-200":"space-y-2 text-slate-700 dark:text-slate-300",children:z})},Fr=[{id:"sec-terms",title:"一、名词解释",meta:"5题 · 15分"},{id:"sec-choice",title:"二、单项选择题",meta:"10题 · 10分"},{id:"sec-fill",title:"三、填空题",meta:"10题 · 10分"},{id:"sec-calc",title:"四、计算与读表题",meta:"2题 · 20分"},{id:"sec-short",title:"五、简答题",meta:"4题 · 25分"},{id:"sec-essay",title:"六、综合证明与论述",meta:"1题 · 20分"}],Ut=({currentMode:e,recitationQuestions:a,currentRecitationQuestionId:s,onSelectRecitationQuestionId:o,memorizedList:c,starredList:l,homeworkQuestions:m,currentHomeworkQuestionId:d,onSelectHomeworkQuestionId:x,homeworkCompletedList:y,selectedHomeworkChapter:k,terminologyList:I,currentTermId:w,onSelectTermId:D,termMemorizedList:W,termStarredList:T=[],choiceMemorizedList:B=[],choiceStarredList:C=[],multiMemorizedList:R=[],multiStarredList:V=[],calcMemorizedList:P=[],calcStarredList:z=[],fillMemorizedList:$=[],fillStarredList:u=[],shortMemorizedList:g=[],shortStarredList:b=[],essayMemorizedList:L=[],essayStarredList:A=[],practiceTab:S="terms",choiceCount:j=50,multiCount:E=0,calcCount:r=12,fillCount:n=40,shortCount:h=20,essayCount:p=6,currentChoiceIndex:_=0,onSelectChoiceIndex:v,currentMultiIndex:N=0,onSelectMultiIndex:q,currentCalcIndex:X=0,onSelectCalcIndex:Y,currentFillIndex:G=0,onSelectFillIndex:H,currentShortIndex:ie=0,onSelectShortIndex:Ee,currentEssayIndex:ne=0,onSelectEssayIndex:Ie,currentChapterId:ue,currentSectionId:Xe,currentQuestionText:Ae="",chapters:me=[],onSelectSection:xe,onJumpToPracticeTerm:pe,isCollapsed:He=!1,onToggleCollapse:be,className:Ge=""})=>{const[ce,Qe]=i.useState("matrix"),[se,Be]=i.useState(""),[ge,Ze]=i.useState(null),Je=i.useMemo(()=>{const M=new Map,K=new Set(c);for(const ae of a){const Q=`${ae.chapterId}:${ae.sectionId}`,Z=M.get(Q)||{total:0,memorized:0};Z.total+=1,K.has(ae.id)&&(Z.memorized+=1),M.set(Q,Z)}return M},[a,c]),Re=i.useMemo(()=>{const M=se.trim().toLowerCase(),K=Ae.toLowerCase();return(M?I.filter(Q=>Q.term.toLowerCase().includes(M)||Q.definition.toLowerCase().includes(M)):I).map(Q=>{const Z=Q.term.split(/[（(]/)[0].trim().toLowerCase(),ee=!!K&&(K.includes(Q.term.toLowerCase())||Z.length>=2&&K.includes(Z));return{term:Q,isRelated:ee}}).sort((Q,Z)=>Q.isRelated!==Z.isRelated?Q.isRelated?-1:1:Q.term.id-Z.term.id)},[I,se,Ae]),he=i.useMemo(()=>{if(e==="exam")return null;if(e==="recitation"){const Z=new Set(c),ee=new Set(l);return{summaryLabel:"全书速记",progressText:`已背 ${c.length}/${a.length}`,showStarLegend:!0,cells:a.map(U=>({key:U.id,label:U.id,isCurr:s===U.id,isDone:Z.has(U.id),isStar:ee.has(U.id),onClick:()=>o(U.id)}))}}if(e==="homework"){const Z=new Set(y),ee=k?m.filter(U=>U.chapterId===k):m;return{summaryLabel:k?`第 ${k} 章作业`:"平时作业",progressText:`已做 ${y.length}/${m.length}`,showStarLegend:!1,cells:ee.map(U=>({key:U.id,label:U.id,isCurr:d===U.id,isDone:Z.has(U.id),isStar:!1,onClick:()=>x(U.id)}))}}if(S==="terms"){const Z=new Set(W),ee=new Set(T);return{summaryLabel:"名词解释",progressText:`已掌握 ${W.length}/${I.length}`,showStarLegend:!0,cells:I.map(U=>({key:U.id,label:U.id,isCurr:w===U.id,isDone:Z.has(U.id),isStar:ee.has(U.id),onClick:()=>D(U.id)}))}}const K={fill:{label:"填空题",count:n,currentIdx:G,memorized:$,starred:u,onSelect:H},choice:{label:"单选题",count:j,currentIdx:_,memorized:B,starred:C,onSelect:v},multi:{label:"多选题",count:E,currentIdx:N,memorized:R,starred:V,onSelect:q},calc:{label:"计算与读表",count:r,currentIdx:X,memorized:P,starred:z,onSelect:Y},short:{label:"简答题",count:h,currentIdx:ie,memorized:g,starred:b,onSelect:Ee},essay:{label:"证明与论述",count:p,currentIdx:ne,memorized:L,starred:A,onSelect:Ie}}[S],ae=new Set(K.memorized),Q=new Set(K.starred);return{summaryLabel:K.label,progressText:`已掌握 ${K.memorized.length}/${K.count}`,showStarLegend:!0,cells:Array.from({length:K.count},(Z,ee)=>{const U=ee+1;return{key:U,label:U,isCurr:K.currentIdx===ee,isDone:ae.has(U),isStar:Q.has(U),onClick:()=>{var de;return(de=K.onSelect)==null?void 0:de.call(K,ee)}}})}},[e,a,s,o,c,l,m,d,x,y,k,S,I,w,D,W,T,n,G,$,u,H,j,_,B,C,v,E,N,R,V,q,r,X,P,z,Y,h,ie,g,b,Ee,p,ne,L,A,Ie]);if(He)return null;const je=M=>{const K=document.getElementById(M);K&&K.scrollIntoView({behavior:"smooth",block:"start"})};return t.jsxs("aside",{"aria-label":"辅助导航栏",className:`w-80 shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 paper-chrome-surface border-l flex flex-col overflow-hidden text-stone-800 dark:text-stone-200 backdrop-blur-md transition-colors duration-200 ${Ge}`,children:[t.jsxs("div",{className:"px-3 py-2.5 border-b border-[var(--paper-border)] flex items-center gap-2 shrink-0",children:[t.jsx("div",{role:"tablist","aria-label":"右侧栏视图",className:"flex-1 grid grid-cols-3 p-0.5 rounded-md bg-stone-200/70 dark:bg-stone-800/80",children:[{id:"matrix",label:"题号"},{id:"outline",label:"大纲"},{id:"terms",label:"名词"}].map(M=>{const K=ce===M.id;return t.jsx("button",{type:"button",role:"tab","aria-selected":K,onClick:()=>Qe(M.id),className:`py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${K?"bg-[#fbf8f1] dark:bg-stone-900 text-stone-900 dark:text-amber-300 shadow-xs":"text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"}`,children:M.label},M.id)})}),be&&t.jsx("button",{type:"button",onClick:be,"aria-label":"折叠右侧栏",className:"hidden lg:inline-flex w-8 h-8 rounded-md items-center justify-center text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0",children:t.jsx(oa,{className:"w-4 h-4"})})]}),ce==="matrix"&&t.jsx("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:e==="exam"?t.jsxs("div",{className:"flex-1 overflow-y-auto overscroll-contain p-3.5 space-y-2",children:[t.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-stone-300/70 dark:border-stone-800",children:[t.jsxs("span",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-1.5",children:[t.jsx(ia,{className:"w-3.5 h-3.5 text-purple-600 dark:text-purple-400"}),t.jsx("span",{children:"试卷大题跳转"})]}),t.jsx("span",{className:"text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400",children:"100分"})]}),t.jsx("div",{className:"divide-y divide-stone-200/80 dark:divide-stone-800/80",children:Fr.map(M=>t.jsxs("button",{type:"button",onClick:()=>je(M.id),className:"w-full px-2 py-2.5 hover:bg-stone-200/50 dark:hover:bg-stone-800/50 flex items-center justify-between text-left transition-colors cursor-pointer",children:[t.jsx("span",{className:"text-xs font-semibold text-stone-800 dark:text-stone-200",children:M.title}),t.jsx("span",{className:"text-xs font-mono tabular-nums text-purple-600 dark:text-purple-400",children:M.meta})]},M.id))})]}):he&&t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"px-3.5 py-2.5 border-b border-slate-200/80 dark:border-slate-800 space-y-2 shrink-0",children:[t.jsxs("div",{className:"flex items-center justify-between text-xs",children:[t.jsx("span",{className:"font-semibold text-slate-700 dark:text-slate-300",children:he.summaryLabel}),t.jsx("span",{className:"font-mono tabular-nums font-semibold text-blue-600 dark:text-blue-400",children:he.progressText})]}),t.jsxs("div",{className:"flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400",children:[t.jsxs("span",{className:"inline-flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-xs bg-blue-600"}),"当前"]}),t.jsxs("span",{className:"inline-flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-xs bg-emerald-500"}),"已掌握"]}),he.showStarLegend&&t.jsxs("span",{className:"inline-flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-xs bg-amber-400"}),"收藏"]})]})]}),t.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain p-3.5",children:t.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:he.cells.map(M=>{let K="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";return M.isCurr?K="bg-blue-600 text-white ring-2 ring-blue-400/70 font-semibold":M.isDone?K="bg-emerald-500/90 text-white hover:bg-emerald-600":M.isStar&&(K="bg-amber-400/90 text-amber-950 hover:bg-amber-400"),t.jsx("button",{type:"button",onClick:M.onClick,"aria-label":`第 ${M.label} 题`,"aria-current":M.isCurr?"true":void 0,className:`h-8 rounded-lg text-xs font-mono tabular-nums flex items-center justify-center transition-colors cursor-pointer ${K}`,children:M.label},M.key)})})})]})}),ce==="outline"&&t.jsxs("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:[t.jsxs("div",{className:"px-3.5 py-2.5 border-b border-stone-300/70 dark:border-stone-800 flex items-center justify-between shrink-0",children:[t.jsx("span",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300",children:"章节大纲"}),t.jsxs("span",{className:"text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400",children:[me.length," 章"]})]}),t.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain px-3 divide-y divide-stone-200/80 dark:divide-stone-800/80",children:me.map(M=>{var Q,Z;const K=M.id===ue,ae=((Z=(Q=M.sections)==null?void 0:Q[0])==null?void 0:Z.id)||"";return t.jsxs("div",{className:`py-2 transition-colors ${K?"border-l-2 border-l-amber-600 dark:border-l-amber-400 pl-2":""}`,children:[t.jsxs("button",{type:"button",onClick:()=>xe==null?void 0:xe(M.id,ae),className:`w-full px-1 py-1 text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${K?"text-amber-800 dark:text-amber-300":"text-stone-800 dark:text-stone-200 hover:text-amber-700 dark:hover:text-amber-400"}`,children:[t.jsx("span",{className:"truncate",children:M.title}),t.jsxs("span",{className:"text-[11px] font-mono tabular-nums text-stone-400 shrink-0",children:[M.totalQuestions,"题"]})]}),M.sections&&M.sections.length>0&&t.jsx("div",{className:"pl-2 pt-1 space-y-0.5",children:M.sections.map(ee=>{const U=K&&ee.id===Xe,de=Je.get(`${M.id}:${ee.id}`),Pe=(de==null?void 0:de.total)??ee.questionCount,et=(de==null?void 0:de.memorized)??0;return t.jsxs("button",{type:"button",onClick:()=>xe==null?void 0:xe(M.id,ee.id),className:`w-full px-2 py-1 rounded text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${U?"bg-amber-600 text-white font-medium":"text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-200"}`,children:[t.jsx("span",{className:"truncate",children:ee.title}),t.jsxs("span",{className:`text-[11px] font-mono tabular-nums shrink-0 ${U?"text-amber-100":"text-stone-400 dark:text-stone-500"}`,children:[et,"/",Pe]})]},ee.id)})})]},M.id)})})]}),ce==="terms"&&t.jsxs("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:[t.jsxs("div",{className:"p-3 border-b border-stone-300/70 dark:border-stone-800 space-y-2 shrink-0",children:[t.jsxs("div",{className:"flex items-center justify-between text-xs",children:[t.jsxs("span",{className:"font-semibold text-stone-700 dark:text-stone-300 tabular-nums",children:["名词 (",I.length,")"]}),se.trim()&&t.jsxs("span",{className:"text-[11px] font-mono tabular-nums text-stone-500 dark:text-stone-400",children:["匹配 ",Re.length," 条"]})]}),t.jsxs("div",{className:"relative",children:[t.jsx(lt,{className:"w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"}),t.jsx("input",{type:"text","aria-label":"搜索核心名词",placeholder:"搜索名词或释义…",value:se,onChange:M=>Be(M.target.value),className:"w-full pl-8 pr-8 py-1.5 text-xs rounded-md bg-white/70 dark:bg-stone-900 border border-stone-300/80 dark:border-stone-700 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-amber-600 transition-colors"}),se&&t.jsx("button",{type:"button",onClick:()=>Be(""),"aria-label":"清空搜索",className:"absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer",children:t.jsx(mt,{className:"w-3.5 h-3.5"})})]})]}),t.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain px-3 divide-y divide-stone-200/80 dark:divide-stone-800/80",children:Re.length===0?t.jsx("div",{className:"py-8 text-center text-xs text-stone-400 dark:text-stone-500",children:"未找到匹配名词"}):Re.map(({term:M,isRelated:K})=>{const ae=W.includes(M.id),Q=ge===M.id;return t.jsxs("div",{className:`transition-colors ${Q?"bg-amber-500/5 dark:bg-amber-500/5":""}`,children:[t.jsxs("button",{type:"button","aria-expanded":Q,onClick:()=>Ze(Q?null:M.id),className:"w-full px-1 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer",children:[t.jsxs("div",{className:"flex items-center gap-1.5 min-w-0",children:[t.jsx("span",{className:"text-[11px] font-mono tabular-nums text-stone-400 shrink-0",children:M.id}),t.jsx("span",{className:"text-xs font-semibold text-stone-800 dark:text-stone-100 truncate",children:M.term}),K&&t.jsx("span",{className:"px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 shrink-0",children:"相关"})]}),t.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[ae&&t.jsx(pt,{className:"w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"}),t.jsx(na,{className:`w-3.5 h-3.5 text-stone-400 transition-transform duration-150 ${Q?"rotate-180":""}`})]})]}),Q&&t.jsxs("div",{className:"px-2 pb-3 pt-1.5 border-t border-dashed border-stone-200/80 dark:border-stone-800 space-y-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300",children:[t.jsx(ft,{content:M.definition,maskKeywords:!1}),pe&&t.jsx("div",{className:"flex justify-end",children:t.jsxs("button",{type:"button",onClick:()=>pe(M.id),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 transition-colors cursor-pointer",children:[t.jsx("span",{children:"专项练习"}),t.jsx(ir,{className:"w-3 h-3"})]})})]})]},M.id)})})]})]})},ua=({currentIndex:e,totalFiltered:a,onPrev:s,onNext:o,onJumpToIndex:c,allItemIds:l,completedItemIds:m,starredItemIds:d=[],attemptedItemIds:x=[],wrongItemIds:y=[],isMemorized:k,onToggleMemorized:I,actionLabel:w="背会",isStarred:D,onToggleStar:W,revealed:T,onToggleRevealed:B,toggleLabel:C="遮挡",revealIconMode:R="answer",onCopy:V,isCopied:P,modeBadge:z,compactIcons:$=!1,isImmersive:u=!1,onToggleImmersive:g})=>{const[b,L]=i.useState(!1),A=w!=null&&w.startsWith("已")?w:`已${w||"背会"}`,S=R==="mask",j=S?T?"关闭挖空遮挡":"开启挖空遮挡":T?`隐藏${C||"答案"}`:`显示${C||"答案"}`,E=k?`取消${A}`:`标记为${A}`,r=D?"取消收藏":"收藏本题",n=P?"已复制":"复制本题",h=u?"退出沉浸 (F)":"沉浸做题 (F)";return t.jsxs("div",{className:"flex flex-col gap-2",children:[t.jsxs("div",{className:`sticky top-0 z-10 flex flex-wrap items-center justify-between bg-[var(--paper-surface,#fbf8f1)]/94 dark:bg-[#191815]/94 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.35))] rounded-xl transition-colors ${$?"gap-1.5 px-2.5 py-1.5":"gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5"}`,children:[t.jsxs("div",{className:"flex items-center gap-1",children:[z&&t.jsx("span",{className:$?"sr-only":"hidden sm:inline-flex items-center h-7 px-2.5 rounded-lg text-[11.5px] font-semibold text-stone-600 dark:text-stone-300 bg-stone-500/8",children:z}),t.jsxs("button",{type:"button",onClick:s,disabled:e<=0,"aria-label":"上一题",title:"上一题 (← / J)",className:$?"paper-btn-icon":"paper-btn paper-btn-compact",children:[t.jsx(nr,{className:"w-3.5 h-3.5","aria-hidden":"true"}),t.jsx("span",{className:$?"sr-only":"hidden sm:inline",children:"上一题"})]}),t.jsx("button",{type:"button",onClick:()=>L(!b),"aria-expanded":b,title:"快速跳转题号",className:"paper-btn paper-btn-compact font-mono tabular-nums",children:t.jsxs("span",{children:[e+1," / ",a," ▾"]})}),t.jsxs("button",{type:"button",onClick:o,disabled:e>=a-1,"aria-label":"下一题",title:"下一题 (→ / K)",className:$?"paper-btn-icon":"paper-btn paper-btn-compact",children:[t.jsx("span",{className:$?"sr-only":"hidden sm:inline",children:"下一题"}),t.jsx(cr,{className:"w-3.5 h-3.5","aria-hidden":"true"})]})]}),t.jsxs("div",{className:"flex items-center gap-1",children:[B&&t.jsxs("button",{type:"button",onClick:B,"aria-label":C||"遮挡","aria-pressed":!!T,title:`${j} (Space)`,"data-tone":S?"amber":"green",className:`${$?"paper-btn-icon":"paper-btn paper-btn-compact"}${T?" is-active":""}`,children:[S?T?t.jsx(Et,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(It,{className:"w-3.5 h-3.5","aria-hidden":"true"}):$?T?t.jsx(It,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(Et,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(lr,{className:"w-3.5 h-3.5","aria-hidden":"true"}),t.jsx("span",{className:$?"sr-only":"",children:C||"遮挡"})]}),t.jsxs("button",{type:"button",onClick:I,"aria-label":w||"背会","aria-pressed":k,title:`${E} (M)`,"data-tone":"green",className:`${$?"paper-btn-icon":"paper-btn paper-btn-compact"}${k?" is-active":""}`,children:[t.jsx(pt,{className:`w-3.5 h-3.5 ${k?"stroke-[2.5]":""}`,"aria-hidden":"true"}),t.jsx("span",{className:$?"sr-only":"",children:w||"背会"})]}),t.jsxs("button",{type:"button",onClick:W,"aria-label":"收藏","aria-pressed":D,title:`${r} (S)`,"data-tone":"amber",className:`${$?"paper-btn-icon":"paper-btn paper-btn-compact"}${D?" is-active":""}`,children:[t.jsx(dr,{className:`w-3.5 h-3.5 ${D?"fill-current":""}`,"aria-hidden":"true"}),t.jsx("span",{className:$?"sr-only":"",children:"收藏"})]}),t.jsxs("button",{type:"button",onClick:V,"aria-label":"复制",title:n,"data-tone":"green",className:`${$?"paper-btn-icon":"paper-btn paper-btn-compact"}${P?" is-active":""}`,children:[P?t.jsx(pt,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(ur,{className:"w-3.5 h-3.5","aria-hidden":"true"}),t.jsx("span",{className:$?"sr-only":"",children:"复制"})]}),g&&t.jsxs("button",{type:"button",onClick:g,"aria-label":u?"退出沉浸":"沉浸","aria-pressed":u,title:h,"data-tone":"blue",className:`${$?"paper-btn-icon":"paper-btn paper-btn-compact"}${u?" is-active":""}`,children:[u?t.jsx(mr,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(pr,{className:"w-3.5 h-3.5","aria-hidden":"true"}),t.jsx("span",{className:$?"sr-only":"",children:u?"退出沉浸":"沉浸"})]})]})]}),b&&t.jsxs("div",{className:"paper-popover bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#191815] rounded-xl p-3.5 border border-[var(--paper-border,rgba(162,142,112,0.35))] shadow-sm",children:[t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 dark:border-slate-800",children:[t.jsx("span",{className:"text-xs font-bold text-slate-700 dark:text-slate-300",children:"快速定位题目"}),t.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] text-slate-500",children:[t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 inline-block"}),A]}),y.length>0&&t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-500 inline-block"}),"答错"]}),x.length>0&&t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400 inline-block"}),"已练"]}),d.length>0&&t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400 inline-block"}),"已收藏"]}),t.jsxs("span",{className:"flex items-center gap-1",children:[t.jsx("span",{className:"w-2 h-2 rounded-full bg-blue-600 inline-block"}),"当前"]})]})]}),t.jsx("div",{className:"flex flex-wrap gap-1.5 max-h-52 overflow-y-auto overscroll-contain p-1",children:l.map((p,_)=>{const v=_===e,N=m.includes(p),q=y.includes(p),X=x.includes(p),Y=d.includes(p);let G="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200";return v?G="bg-blue-600 text-white ring-2 ring-blue-400 font-bold":N?G="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-400 font-bold":q?G="bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-400 font-bold":X?G="bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-400/70 font-semibold":Y&&(G="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300"),t.jsxs("button",{onClick:()=>{c(_),L(!1)},className:`w-7 h-7 rounded-lg text-xs font-bold font-mono transition-colors relative cursor-pointer ${G}`,children:[_+1,N&&!v&&t.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold",children:"✓"}),!N&&q&&!v&&t.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold",children:"×"})]},p)})})]})]})};function Wr(e){return e.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"")}const ma=({chapters:e,selectedChapterId:a,onSelectChapter:s,compact:o=!1,className:c=""})=>{var W;const[l,m]=i.useState(!1),[d,x]=i.useState(0),y=i.useRef(null),k=i.useMemo(()=>[{id:null,badge:"全部",label:"全部章节"},...e.map(T=>({id:T.id,badge:String(T.id).padStart(2,"0"),label:`第${T.id}章 ${Wr(T.title)}`}))],[e]),I=Math.max(0,k.findIndex(T=>T.id===a)),w=((W=k[I])==null?void 0:W.label)??"全部章节",D=o?a===null?"章节":`第${a}章`:w;return i.useEffect(()=>{if(!l)return;x(I);const T=C=>{y.current&&!y.current.contains(C.target)&&m(!1)},B=C=>{if(C.key==="Escape")C.preventDefault(),m(!1);else if(C.key==="ArrowDown")C.preventDefault(),x(R=>(R+1)%k.length);else if(C.key==="ArrowUp")C.preventDefault(),x(R=>(R-1+k.length)%k.length);else if(C.key==="Enter"||C.key===" "){C.preventDefault();const R=k[d];R&&(s(R.id),m(!1))}};return document.addEventListener("mousedown",T),document.addEventListener("keydown",B),()=>{document.removeEventListener("mousedown",T),document.removeEventListener("keydown",B)}},[l,I,d,k,s]),t.jsxs("div",{ref:y,className:`relative inline-block ${c}`,children:[t.jsxs("button",{type:"button","aria-haspopup":"listbox","aria-expanded":l,"aria-label":"选择章节",title:w,onClick:()=>m(T=>!T),className:`paper-btn justify-between ${o?"paper-btn-compact":"max-w-[220px]"}`,children:[t.jsx("span",{className:"truncate",children:D}),t.jsx(na,{className:`w-3.5 h-3.5 shrink-0 opacity-60 transition-transform duration-150 ${l?"rotate-180":""}`,"aria-hidden":"true"})]}),l&&t.jsx("ul",{role:"listbox","aria-label":"章节列表",className:"paper-popover absolute right-0 mt-1.5 z-40 w-64 max-h-72 overflow-y-auto overscroll-contain rounded-xl bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#1b1916] border border-[var(--paper-border,rgba(162,142,112,0.4))] shadow-lg p-1.5 space-y-0.5",children:k.map((T,B)=>{const C=T.id===a,R=B===d;return t.jsxs("li",{role:"option","aria-selected":C,onMouseEnter:()=>x(B),onClick:()=>{s(T.id),m(!1)},className:`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${C?"bg-sky-500/12 dark:bg-sky-500/20 text-sky-800 dark:text-sky-200 font-bold":R?"bg-stone-200/60 dark:bg-stone-800/80 text-stone-900 dark:text-stone-100":"text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-stone-800/60"}`,children:[t.jsx("span",{className:`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${C?"bg-sky-600/15 text-sky-700 dark:text-sky-300":"bg-stone-200/70 dark:bg-stone-800 text-stone-500 dark:text-stone-400"}`,children:T.badge}),t.jsx("span",{className:"flex-1 truncate",children:T.label}),C&&t.jsx(pt,{className:"w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0","aria-hidden":"true"})]},T.id??"all")})})]})},Or="econ_stylus_v1:",Br=600;function Rt(){return typeof localStorage<"u"&&typeof localStorage.getItem=="function"&&typeof localStorage.setItem=="function"&&typeof localStorage.removeItem=="function"}function xt(e){return`${Or}${e}`}function Ht(e){return Math.round(e*1e4)/1e4}function pa(e){if(!Array.isArray(e))return[];const a=[];for(const s of e.slice(-200)){if(!s||typeof s!="object")continue;const o=s,c=o.tool==="highlighter"?"highlighter":"pen",l=typeof o.color=="string"&&o.color.trim()?o.color:"#dc2626",m=Number.isFinite(o.width)&&o.width>0?Number(o.width):c==="highlighter"?16:2;if(!Array.isArray(o.points)||o.points.length<1)continue;const d=[];for(const x of o.points.slice(0,Br)){if(!x||typeof x!="object")continue;const y=Number(x.rx),k=Number(x.ry);if(!Number.isFinite(y)||!Number.isFinite(k))continue;const I={rx:Ht(Math.min(1.05,Math.max(-.05,y))),ry:Ht(Math.min(1.05,Math.max(-.05,k)))},w=Number(x.p);Number.isFinite(w)&&w>0&&(I.p=Math.round(w*100)/100),d.push(I)}d.length>0&&a.push({tool:c,color:l,width:m,points:d})}return a}function Gt(e){if(!e||!Rt())return[];try{const a=localStorage.getItem(xt(e));return a?pa(JSON.parse(a)):[]}catch{return[]}}function vt(e,a){if(!e||!Rt())return!1;try{const s=pa(a);if(s.length===0)return localStorage.removeItem(xt(e)),!0;const o=JSON.stringify(s);return o.length>350*1024?!1:(localStorage.setItem(xt(e),o),!0)}catch{return!1}}function Pr(e){if(!(!e||!Rt()))try{localStorage.removeItem(xt(e))}catch{}}const qr=[{hex:"#dc2626",label:"红墨"},{hex:"#2563eb",label:"蓝墨"},{hex:"#059669",label:"绿墨"},{hex:"#d97706",label:"琥珀"},{hex:"#1e293b",label:"深墨"}],zr=[{value:2,label:"细"},{value:3.6,label:"中"}];function Qt(e,a,s,o){const c=a.points;if(!c||c.length===0)return;if(e.save(),e.lineCap=a.tool==="highlighter"?"square":"round",e.lineJoin="round",e.strokeStyle=a.color,e.lineWidth=a.width,a.tool==="highlighter"?(e.globalAlpha=.34,e.globalCompositeOperation="multiply"):e.globalAlpha=.92,c.length===1){e.fillStyle=a.color,e.beginPath(),e.arc(c[0].rx*s,c[0].ry*o,a.width/2,0,Math.PI*2),e.fill(),e.restore();return}e.beginPath(),e.moveTo(c[0].rx*s,c[0].ry*o);for(let m=1;m<c.length;m++){const d=c[m-1],x=c[m],y=(d.rx+x.rx)/2*s,k=(d.ry+x.ry)/2*o;e.quadraticCurveTo(d.rx*s,d.ry*o,y,k)}const l=c[c.length-1];e.lineTo(l.rx*s,l.ry*o),e.stroke(),e.restore()}const ba=({scopeKey:e,children:a,className:s=""})=>{const[o,c]=i.useState(!1),[l,m]=i.useState("pen"),[d,x]=i.useState("#dc2626"),[y,k]=i.useState(2),[I,w]=i.useState(()=>Gt(e)),[D,W]=i.useState([]),T=i.useRef(null),B=i.useRef(null),C=i.useRef(!1),R=i.useRef(null),V=i.useRef(I);V.current=I,i.useEffect(()=>{const r=Gt(e);w(r),V.current=r,W([]),C.current=!1,R.current=null},[e]);const P=i.useRef(I.length>0);P.current=I.length>0;const z=i.useRef(o);z.current=o;const $=i.useCallback((r=!1)=>{const n=B.current,h=T.current;if(!n||!h)return;const p=P.current||!!R.current;if(!p&&!z.current&&!r)return;const _=h.offsetWidth,v=h.offsetHeight;if(_<=0||v<=0)return;const N=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,q=16384,X=v*N>q?Math.max(.25,q/v):N,Y=Math.max(1,Math.round(_*X)),G=Math.max(1,Math.min(q,Math.round(v*X)));(n.width!==Y||n.height!==G)&&(n.width=Y,n.height=G);const H=n.getContext("2d");if(H&&(H.setTransform(X,0,0,X,0,0),H.clearRect(0,0,_,v),!!p)){for(const ie of V.current)Qt(H,ie,_,v);R.current&&Qt(H,R.current,_,v)}},[]);i.useEffect(()=>{$(I.length===0)},[I,o,$]),i.useEffect(()=>{const r=T.current;if(!r)return;let n=null;typeof ResizeObserver<"u"&&(n=new ResizeObserver(()=>$()),n.observe(r));const h=()=>$();return window.addEventListener("resize",h),()=>{n==null||n.disconnect(),window.removeEventListener("resize",h)}},[$]);const u=r=>{const n=B.current;if(!n)return null;const h=n.getBoundingClientRect();return h.width<=0||h.height<=0?null:{rx:(r.clientX-h.left)/h.width,ry:(r.clientY-h.top)/h.height,p:r.pressure&&r.pressure>0?r.pressure:void 0}},g=r=>{const n=B.current;if(!n)return;const h=n.getBoundingClientRect(),p=20,_=r.rx*h.width,v=r.ry*h.height,N=V.current,q=N.filter(X=>!X.points.some(Y=>Math.hypot(Y.rx*h.width-_,Y.ry*h.height-v)<p));q.length!==N.length&&(w(q),vt(e,q))},b=r=>{if(!o)return;r.preventDefault(),r.stopPropagation();try{r.currentTarget.setPointerCapture(r.pointerId)}catch{}const n=u(r);if(n){if(l==="eraser"){W(h=>[...h.slice(-19),V.current]),C.current=!0,g(n);return}C.current=!0,R.current={tool:l,color:d,width:l==="highlighter"?16:y,points:[n]},$()}},L=r=>{if(!o||!C.current)return;r.preventDefault(),r.stopPropagation();const n=u(r);if(!n)return;if(l==="eraser"){g(n);return}const h=R.current;if(!h)return;const p=h.points[h.points.length-1];p&&Math.hypot(n.rx-p.rx,n.ry-p.ry)<.0015||(h.points.push(n),$())},A=r=>{if(!C.current)return;if(C.current=!1,r)try{r.currentTarget.releasePointerCapture(r.pointerId)}catch{}if(l==="eraser")return;const n=R.current;if(R.current=null,n&&n.points.length>0){const h=V.current;W(_=>[..._.slice(-19),h]);const p=[...h,n];w(p),vt(e,p)}else $()},S=()=>{if(D.length===0)return;const r=D[D.length-1];W(n=>n.slice(0,-1)),w(r),vt(e,r)},j=()=>{I.length!==0&&(W(r=>[...r.slice(-19),I]),w([]),Pr(e))},E=I.length>0;return t.jsxs("div",{ref:T,"data-stylus-scope":e,className:`relative ${s}`,children:[t.jsx("div",{"data-stylus-toolbar":"true",onClick:r=>r.stopPropagation(),className:`flex items-center justify-end gap-1 mb-1.5 ${o?"sticky top-1 z-30":"relative z-20"}`,children:o?t.jsxs("div",{className:"flex flex-wrap items-center gap-1 px-2 py-1 rounded-lg bg-[var(--paper-surface,#fbf8f1)]/96 dark:bg-[#1b1916]/96 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.45))] shadow-sm text-[11px]",children:[t.jsxs("button",{type:"button",onClick:()=>m("pen"),"aria-pressed":l==="pen",title:"普通画笔",className:`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${l==="pen"?"bg-teal-600 text-white":"text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800"}`,children:[t.jsx(Wt,{className:"w-3 h-3","aria-hidden":"true"}),t.jsx("span",{className:"hidden sm:inline",children:"画笔"})]}),l==="pen"&&t.jsx("div",{className:"flex items-center gap-0.5 border-r border-[var(--paper-border)] pr-1 mr-0.5",children:zr.map(r=>t.jsx("button",{type:"button",onClick:()=>k(r.value),"aria-pressed":y===r.value,title:`笔触：${r.label}`,className:`h-6 w-6 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${y===r.value?"bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900":"text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800"}`,children:r.label},r.value))}),t.jsxs("button",{type:"button",onClick:()=>m("highlighter"),"aria-pressed":l==="highlighter",title:"荧光高亮笔",className:`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${l==="highlighter"?"bg-amber-500 text-white":"text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800"}`,children:[t.jsx(br,{className:"w-3 h-3","aria-hidden":"true"}),t.jsx("span",{className:"hidden sm:inline",children:"荧光"})]}),t.jsxs("button",{type:"button",onClick:()=>m("eraser"),"aria-pressed":l==="eraser",title:"橡皮擦",className:`h-6 px-1.5 rounded-md inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${l==="eraser"?"bg-rose-600 text-white":"text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800"}`,children:[t.jsx(hr,{className:"w-3 h-3","aria-hidden":"true"}),t.jsx("span",{className:"hidden sm:inline",children:"橡皮"})]}),l!=="eraser"&&t.jsx("div",{className:"flex items-center gap-1 px-1 border-x border-[var(--paper-border)]",children:qr.map(r=>t.jsx("button",{type:"button",onClick:()=>x(r.hex),"aria-label":r.label,title:r.label,style:{backgroundColor:r.hex},className:`w-3.5 h-3.5 rounded-full border border-black/20 transition-transform cursor-pointer ${d===r.hex?"scale-125 ring-2 ring-teal-500 ring-offset-1":""}`},r.hex))}),t.jsx("button",{type:"button",onClick:S,disabled:D.length===0,"aria-label":"撤销上一笔",title:"撤销",className:"h-6 w-6 rounded-md inline-flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 disabled:opacity-30 transition-colors cursor-pointer",children:t.jsx(_r,{className:"w-3 h-3","aria-hidden":"true"})}),t.jsxs("button",{type:"button",onClick:j,disabled:I.length===0,"aria-label":"清空批注",title:"清空",className:"h-6 px-1.5 rounded-md inline-flex items-center gap-0.5 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 disabled:opacity-30 font-semibold transition-colors cursor-pointer",children:[t.jsx(fr,{className:"w-3 h-3","aria-hidden":"true"}),t.jsx("span",{className:"hidden sm:inline",children:"清空"})]}),t.jsxs("button",{type:"button",onClick:()=>c(!1),"aria-label":"退出批注模式",title:"退出批注",className:"h-6 px-1.5 rounded-md inline-flex items-center gap-0.5 bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:bg-stone-300/80 dark:hover:bg-stone-700 font-semibold transition-colors cursor-pointer",children:[t.jsx(mt,{className:"w-3 h-3","aria-hidden":"true"}),t.jsx("span",{children:"退出"})]})]}):t.jsxs("button",{type:"button",onClick:()=>c(!0),"aria-label":"开启手写批注",title:"开启手写批注（仅本地保存）",className:"paper-btn paper-btn-compact relative",children:[t.jsx(Wt,{className:"w-3 h-3","aria-hidden":"true"}),t.jsx("span",{children:"批注"}),E&&t.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-rose-500","aria-label":"已有手写笔迹"})]})}),t.jsx("div",{className:"relative z-10",children:a}),t.jsx("canvas",{ref:B,"aria-hidden":"true",onPointerDown:b,onPointerMove:L,onPointerUp:A,onPointerCancel:A,onPointerLeave:A,style:{touchAction:o?"none":"auto"},className:`absolute inset-0 w-full h-full z-20 rounded-inherit ${o?l==="eraser"?"pointer-events-auto cursor-cell":"pointer-events-auto cursor-crosshair":"pointer-events-none"}`})]})};function ha(e){return e.replace(/\s*[（(][^()（）]*(?:讲义|课件|p|P|真题|复习|EViews|第\d+周)[^()（）]*[）)]\s*$/,"").trim()}const Zt={},Jt={},Ss={},ys={},ks={},Cs={},ws={},vs={};function _a(e,a){const[s,o]=i.useState(""),c=i.useRef(e),l=i.useRef(a);return i.useEffect(()=>{const m=c.current,d=l.current;if(c.current=e,l.current=a,m===e&&d===a)return;if(a>d)o("book-turn-next");else if(a<d)o("book-turn-prev");else{o("");return}const x=window.setTimeout(()=>{o("")},320);return()=>{window.clearTimeout(x)}},[e,a]),s}const Vr=({questions:e,currentIndex:a,onPrev:s,onNext:o,onJumpToIndex:c,memorizedList:l,starredList:m,onToggleMemorized:d,onToggleStar:x,activeFilter:y="all",onSelectFilter:k,totalCount:I,memorizedCount:w,starredCount:D,chapters:W=[],selectedChapterId:T=null,onSelectChapter:B,onOpenHandbook:C})=>{const[R,V]=i.useState(!1),[P,z]=i.useState(!1),$=Math.min(Math.max(0,a),Math.max(0,e.length-1)),u=e[$]||e[0],g=_a((u==null?void 0:u.id)??0,$),b=()=>{if(!u)return;const p=`【第 ${u.id} 题】${u.title} (${u.points}点)

${u.content}`;navigator.clipboard.writeText(p),z(!0),setTimeout(()=>z(!1),2e3)};i.useEffect(()=>{const p=_=>{["INPUT","TEXTAREA","SELECT"].includes(_.target.tagName)||(_.code==="Space"?(_.preventDefault(),V(v=>!v)):_.key==="j"||_.key==="J"||_.key==="ArrowLeft"?(_.preventDefault(),s()):_.key==="k"||_.key==="K"||_.key==="ArrowRight"?(_.preventDefault(),o()):_.key==="m"||_.key==="M"?u&&(_.preventDefault(),d(u.id)):(_.key==="s"||_.key==="S")&&u&&(_.preventDefault(),x(u.id)))};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[s,o,u,d,x]);const L=I??e.length,A=w??l.length,S=Math.max(0,L-A),j=D??m.length,E=k||B?t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-1",children:[k&&t.jsx("div",{role:"group","aria-label":"背诵题筛选",className:"flex flex-wrap items-center gap-1.5",children:[{key:"all",label:"全部",count:L,tone:"blue"},{key:"unmemorized",label:"未背",count:S,tone:"blue"},{key:"memorized",label:"已背",count:A,tone:"green"},{key:"starred",label:"收藏",count:j,tone:"amber"}].map(p=>{const _=y===p.key;return t.jsxs("button",{type:"button",onClick:()=>k(p.key),"aria-pressed":_,"data-tone":p.tone,className:`paper-btn paper-btn-compact${_?" is-active":""}`,children:[t.jsx("span",{children:p.label}),t.jsx("span",{className:"cnt",children:p.count})]},p.key)})}),B&&W.length>0&&t.jsx(ma,{chapters:W,selectedChapterId:T,onSelectChapter:B,className:"ml-auto"})]}):null;if(!u)return t.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100vh-4rem)]",children:[E,t.jsx("div",{className:"book-stage mt-1 mb-6 flex flex-col items-center justify-center",children:t.jsxs("div",{className:"book-page w-full max-w-2xl p-10 text-center flex flex-col items-center text-stone-600 dark:text-stone-400",children:[t.jsx(At,{className:"w-12 h-12 mb-3 text-stone-300 dark:text-stone-600"}),t.jsx("p",{className:"text-base font-medium mb-3",children:"未找到符合条件的背诵题"}),k&&t.jsx("button",{type:"button",onClick:()=>k("all"),"data-tone":"blue",className:"paper-btn is-active",children:"查看全部"})]})})]});const r=l.includes(u.id),n=m.includes(u.id),h=e.map(p=>p.id);return t.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-2.5 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100vh-4rem)] select-text",children:[E,t.jsx(ua,{currentIndex:$,totalFiltered:e.length,onPrev:s,onNext:o,onJumpToIndex:c,allItemIds:h,completedItemIds:l,starredItemIds:m,isMemorized:r,onToggleMemorized:()=>d(u.id),actionLabel:"背会",isStarred:n,onToggleStar:()=>x(u.id),revealed:R,onToggleRevealed:()=>V(p=>!p),toggleLabel:"遮挡",revealIconMode:"mask",onCopy:b,isCopied:P,modeBadge:"全书速记",compactIcons:!0}),t.jsx("div",{className:"book-stage mt-1 mb-6",children:t.jsx("article",{className:`book-page ${g} p-4 sm:p-9 lg:px-11 lg:py-9`,children:t.jsxs(ba,{scopeKey:`recitation:${u.id}`,children:[t.jsxs("div",{className:"book-marginalia flex flex-wrap items-center justify-between gap-2.5 pb-3 text-[0.82em] text-stone-600 dark:text-stone-400",children:[t.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[t.jsx("span",{className:"font-bold text-stone-800 dark:text-stone-200",children:u.chapterTitle}),u.isCore&&t.jsxs("span",{className:"inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400",children:[t.jsx(xr,{className:"w-3.5 h-3.5"}),"核心必背"]})]}),t.jsx("div",{className:"font-medium text-stone-600 dark:text-stone-400",children:u.sectionTitle})]}),t.jsxs("h2",{className:"py-3 text-[1.06rem] font-semibold leading-relaxed text-slate-900 dark:text-white",children:[t.jsxs("span",{className:"font-mono font-semibold mr-1.5 text-slate-700 dark:text-slate-300",children:[u.id,"."]}),t.jsx("span",{children:ha(u.title)}),Zt[u.id]&&t.jsxs("span",{className:"font-mono text-[0.78em] font-medium text-stone-600 dark:text-stone-400 ml-1",children:["（",Zt[u.id],"）"]})]}),t.jsx("hr",{className:"book-divider-double my-3"}),t.jsx("div",{className:"pt-2",children:t.jsx(ft,{content:u.content,keywords:u.keywords,maskHeadings:R})}),C&&t.jsxs("div",{className:"flex items-center justify-between gap-2 pt-4 mt-6 border-t border-dashed border-stone-300/70 dark:border-stone-700/70",children:[t.jsx("span",{className:"text-xs text-stone-500 dark:text-stone-400",children:u.chapterTitle}),t.jsxs("button",{type:"button",onClick:()=>C(`ch${u.chapterId}`),title:`直达讲义第 ${u.chapterId} 章`,className:"paper-link-handbook shrink-0",children:[t.jsx(St,{className:"w-3.5 h-3.5","aria-hidden":"true"}),t.jsx("span",{children:"直达讲义"})]})]})]})})})]})};function Kr(e){const a=e.trim();return!a||/^-?\d/.test(a)?!1:/[_?？]/.test(a)||/\(\s*_+\s*\)/.test(a)?!0:/^[\(\[\{]?\s*[a-zA-Z]+\s*[\)\]\}]?$/.test(a)&&a.length<=6}const Ur=({table:e,className:a=""})=>{const s=Math.max(e.statsLeft.length,e.statsRight.length);return t.jsxs("div",{className:`my-3 ${a}`,children:[e.title&&t.jsxs("div",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5 flex items-center gap-1.5",children:[t.jsx("span",{className:"inline-block w-1.5 h-3.5 rounded-sm bg-teal-600/80 dark:bg-teal-400/80","aria-hidden":"true"}),t.jsx("span",{children:e.title})]}),t.jsx("div",{className:"overflow-x-auto rounded-lg border border-stone-400/55 dark:border-stone-700 bg-[#fffdf8] dark:bg-[#171613] shadow-xs",children:t.jsxs("div",{className:"min-w-[560px] px-3.5 py-2.5 font-mono text-[12px] leading-[1.55] text-stone-900 dark:text-stone-100 tabular-nums",children:[t.jsxs("div",{className:"space-y-0.5 pb-2 border-b border-stone-500/70 dark:border-stone-600",children:[t.jsxs("div",{children:[t.jsx("span",{className:"text-stone-600 dark:text-stone-400",children:"Dependent Variable: "}),t.jsx("span",{className:"font-semibold text-stone-900 dark:text-white",children:e.dependentVar})]}),t.jsxs("div",{children:[t.jsx("span",{className:"text-stone-600 dark:text-stone-400",children:"Method: "}),t.jsx("span",{children:e.method||"Least Squares"})]}),e.sample&&t.jsxs("div",{children:[t.jsx("span",{className:"text-stone-600 dark:text-stone-400",children:"Sample: "}),t.jsx("span",{children:e.sample})]}),t.jsxs("div",{children:[t.jsx("span",{className:"text-stone-600 dark:text-stone-400",children:"Included observations: "}),t.jsx("span",{className:"font-medium",children:e.includedObs})]}),e.extraNote&&t.jsx("div",{className:"text-[11px] text-amber-800 dark:text-amber-300 pt-0.5",children:e.extraNote})]}),t.jsxs("table",{className:"w-full border-collapse my-1",children:[t.jsx("thead",{children:t.jsxs("tr",{className:"border-b border-stone-500/70 dark:border-stone-600 text-[11.5px]",children:[t.jsx("th",{className:"py-1.5 pr-3 text-left font-semibold text-stone-800 dark:text-stone-200",children:"Variable"}),t.jsx("th",{className:"py-1.5 px-2 text-right font-semibold text-stone-800 dark:text-stone-200",children:"Coefficient"}),t.jsx("th",{className:"py-1.5 px-2 text-right font-semibold text-stone-800 dark:text-stone-200",children:"Std. Error"}),t.jsx("th",{className:"py-1.5 px-2 text-right font-semibold text-stone-800 dark:text-stone-200",children:"t-Statistic"}),t.jsx("th",{className:"py-1.5 pl-2 text-right font-semibold text-stone-800 dark:text-stone-200",children:"Prob."})]})}),t.jsx("tbody",{children:e.rows.map((o,c)=>{const l=(m,d,x)=>{const y=!!(o.highlightBlank&&Kr(m));return t.jsx("td",{className:`py-1 ${x} ${d} whitespace-nowrap`,children:y?t.jsx("span",{className:"inline-block px-1.5 py-0.2 rounded bg-amber-200/80 dark:bg-amber-900/60 text-amber-950 dark:text-amber-200 border border-amber-500/50 font-bold",children:m}):m})};return t.jsxs("tr",{className:"hover:bg-stone-200/35 dark:hover:bg-stone-800/40 transition-colors",children:[t.jsx("td",{className:"py-1 pr-3 text-left font-semibold text-stone-800 dark:text-stone-200 whitespace-nowrap",children:o.variable}),l(o.coef,"text-right","px-2"),l(o.stdError,"text-right","px-2"),l(o.tStat,"text-right","px-2"),l(o.prob,"text-right","pl-2")]},`${o.variable}-${c}`)})})]}),s>0&&t.jsx("div",{className:"pt-2 border-t border-b-2 border-stone-500/75 dark:border-stone-600 pb-1.5",children:t.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0.5 text-[11.5px]",children:[t.jsx("div",{className:"space-y-0.5",children:e.statsLeft.map(([o,c],l)=>t.jsxs("div",{className:"flex items-baseline justify-between gap-3",children:[t.jsx("span",{className:"text-stone-700 dark:text-stone-300 truncate",children:o}),t.jsx("span",{className:"font-medium whitespace-nowrap",children:c})]},`l-${l}`))}),t.jsx("div",{className:"space-y-0.5",children:e.statsRight.map(([o,c],l)=>t.jsxs("div",{className:"flex items-baseline justify-between gap-3",children:[t.jsx("span",{className:"text-stone-700 dark:text-stone-300 truncate",children:o}),t.jsx("span",{className:"font-medium whitespace-nowrap",children:c})]},`r-${l}`))})]})})]})})]})},Hr=({questions:e,currentIndex:a,onPrev:s,onNext:o,onJumpToIndex:c,completedList:l,onToggleCompleted:m,starredList:d=[],onToggleStar:x=()=>{},activeFilter:y="all",onSelectFilter:k,totalCount:I,completedCount:w,starredCount:D,chapters:W=[],selectedChapterId:T=null,onSelectChapter:B,onOpenHandbook:C})=>{const[R,V]=i.useState(!1),[P,z]=i.useState(!1),[$,u]=i.useState(!1),g=Math.min(Math.max(0,a),Math.max(0,e.length-1)),b=e[g]||e[0],L=_a((b==null?void 0:b.id)??0,g),A=()=>{if(!b)return;const v=`【第 ${b.chapterId} 章 · 第 ${b.id} 题】${b.question}

参考答案：
${b.answer}`;navigator.clipboard.writeText(v),u(!0),setTimeout(()=>u(!1),2e3)};i.useEffect(()=>{const v=N=>{["INPUT","TEXTAREA","SELECT"].includes(N.target.tagName)||(N.code==="Space"?(N.preventDefault(),V(q=>!q)):N.key==="j"||N.key==="J"||N.key==="ArrowLeft"?(N.preventDefault(),s()):N.key==="k"||N.key==="K"||N.key==="ArrowRight"?(N.preventDefault(),o()):(N.key==="m"||N.key==="M")&&b&&(N.preventDefault(),m(b.id)))};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[s,o,b,m]);const S=I??e.length,j=w??l.length,E=Math.max(0,S-j),r=D??d.length,n=k||B?t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-1",children:[k&&t.jsx("div",{role:"group","aria-label":"作业题筛选",className:"flex flex-wrap items-center gap-1.5",children:[{key:"all",label:"全部",count:S,tone:"blue"},{key:"uncompleted",label:"未做",count:E,tone:"blue"},{key:"completed",label:"已做",count:j,tone:"green"},{key:"starred",label:"收藏",count:r,tone:"amber"}].map(v=>{const N=y===v.key;return t.jsxs("button",{type:"button",onClick:()=>k(v.key),"aria-pressed":N,"data-tone":v.tone,className:`paper-btn paper-btn-compact${N?" is-active":""}`,children:[t.jsx("span",{children:v.label}),t.jsx("span",{className:"cnt",children:v.count})]},v.key)})}),B&&W.length>0&&t.jsx(ma,{chapters:W,selectedChapterId:T,onSelectChapter:B,className:"ml-auto"})]}):null;if(!b)return t.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100vh-4rem)]",children:[n,t.jsx("div",{className:"book-stage mt-1 mb-6 flex flex-col items-center justify-center",children:t.jsxs("div",{className:"book-page w-full max-w-2xl p-10 text-center flex flex-col items-center text-stone-600 dark:text-stone-400",children:[t.jsx(At,{className:"w-12 h-12 mb-3 text-stone-300 dark:text-stone-600"}),t.jsx("p",{className:"text-base font-medium mb-3",children:"当前章节暂无作业题"}),k&&t.jsx("button",{type:"button",onClick:()=>k("all"),"data-tone":"blue",className:"paper-btn is-active",children:"查看全部"})]})})]});const h=l.includes(b.id),p=d.includes(b.id),_=e.map(v=>v.id);return t.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-2.5 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100vh-4rem)] select-text",children:[n,t.jsx(ua,{currentIndex:g,totalFiltered:e.length,onPrev:s,onNext:o,onJumpToIndex:c,allItemIds:_,completedItemIds:l,starredItemIds:d,isMemorized:h,onToggleMemorized:()=>m(b.id),actionLabel:"已做",isStarred:p,onToggleStar:()=>x(b.id),revealed:!R,onToggleRevealed:()=>V(v=>!v),toggleLabel:"答案",onCopy:A,isCopied:$,modeBadge:"平时作业本",compactIcons:!0}),t.jsx("div",{className:"book-stage mt-1 mb-6",children:t.jsx("article",{className:`book-page ${L} p-4 sm:p-9 lg:px-11 lg:py-9`,children:t.jsxs(ba,{scopeKey:`homework:${b.id}`,children:[t.jsx("div",{className:"book-marginalia flex flex-wrap items-center justify-between gap-2.5 pb-3 text-[0.82em] text-stone-600 dark:text-stone-400",children:t.jsx("span",{className:"font-bold text-stone-800 dark:text-stone-200",children:b.chapterTitle||"计量经济学"})}),t.jsxs("div",{className:"py-3 space-y-2.5",children:[t.jsxs("h2",{className:"text-[1.02rem] font-semibold text-slate-900 dark:text-white flex items-baseline gap-2",children:[t.jsxs("span",{className:"font-mono text-teal-700 dark:text-teal-400",children:["专题 #",b.id]}),Jt[b.id]&&t.jsxs("span",{className:"font-mono text-xs font-medium text-stone-500 dark:text-stone-400",children:["（",Jt[b.id],"）"]})]}),t.jsx(ft,{content:ha(b.question),stemMode:!0}),b.eviewsTables&&b.eviewsTables.length>0&&t.jsx("div",{className:"space-y-2 pt-1",children:b.eviewsTables.map((v,N)=>t.jsx(Ur,{table:v},N))})]}),t.jsx("hr",{className:"book-divider-double my-3"}),t.jsxs("div",{className:"pt-2",children:[t.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3",children:[t.jsx("span",{className:"text-xs font-bold text-stone-600 dark:text-stone-400 tracking-wider",children:"参考解析"}),t.jsx("button",{type:"button",onClick:()=>z(v=>!v),"aria-label":P?"显露关键词":"挖空遮挡","aria-pressed":P,title:P?"显露关键词":"挖空遮挡关键词","data-tone":"rose",className:`paper-btn-icon${P?" is-active":""}`,children:P?t.jsx(Et,{className:"w-3.5 h-3.5","aria-hidden":"true"}):t.jsx(It,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]}),t.jsx(ft,{content:b.answer,keywords:b.keywords,maskKeywords:P,maskHeadings:R})]}),C&&t.jsxs("div",{className:"flex items-center justify-between gap-2 pt-4 mt-6 border-t border-dashed border-stone-300/70 dark:border-stone-700/70",children:[t.jsx("span",{className:"text-xs text-stone-500 dark:text-stone-400",children:b.chapterTitle||"计量经济学"}),t.jsxs("button",{type:"button",onClick:()=>C(`ch${b.chapterId}`),title:`直达讲义第 ${b.chapterId} 章`,className:"paper-link-handbook shrink-0",children:[t.jsx(St,{className:"w-3.5 h-3.5","aria-hidden":"true"}),t.jsx("span",{children:"直达讲义"})]})]})]})})})]})},Gr="https://dweet.cc/dweet/for/",Qr="https://dweet.cc/get/latest/dweet/for/",Zr="econ_v1:",Xt="ECON:",Jr=12e3;function ke(){return typeof localStorage<"u"&&typeof localStorage.getItem=="function"}const es=e=>{const a=new TextEncoder().encode(e),s=[];for(let x=0;x<a.length;x++)s[x>>2]=(s[x>>2]||0)|a[x]<<24-x%4*8;const o=a.length*8;s[o>>5]=(s[o>>5]||0)|128<<24-o%32,s[(o+64>>9<<4)+15]=o;const c=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];let l=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];const m=(x,y)=>x>>>y|x<<32-y,d=new Array(64);for(let x=0;x<s.length;x+=16){for(let C=0;C<16;C++)d[C]=s[x+C]||0;for(let C=16;C<64;C++){const R=m(d[C-15],7)^m(d[C-15],18)^d[C-15]>>>3,V=m(d[C-2],17)^m(d[C-2],19)^d[C-2]>>>10;d[C]=d[C-16]+R+d[C-7]+V|0}let[y,k,I,w,D,W,T,B]=l;for(let C=0;C<64;C++){const R=m(D,6)^m(D,11)^m(D,25),V=D&W^~D&T,P=B+R+V+c[C]+d[C]|0,z=m(y,2)^m(y,13)^m(y,22),$=y&k^y&I^k&I,u=z+$|0;B=T,T=W,W=D,D=w+P|0,w=I,I=k,k=y,y=P+u|0}l=l.map((C,R)=>C+[y,k,I,w,D,W,T,B][R]|0)}return l.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("")};function ts(e){let a="";for(let o=0;o<e.length;o++)a+=String.fromCharCode(e[o]);return(typeof btoa=="function"?btoa(a):"").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function as(e){const a=e.replace(/-/g,"+").replace(/_/g,"/"),s=(4-a.length%4)%4,o=atob(a+"=".repeat(s)),c=new Uint8Array(o.length);for(let l=0;l<o.length;l++)c[l]=o.charCodeAt(l);return c}function F(e){return Array.isArray(e)?e.map(Number).filter(a=>Number.isFinite(a)):[]}function fa(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const a={};for(const[s,o]of Object.entries(e)){const c=Number(s);Number.isFinite(c)&&(o==="A"||o==="B"||o==="C"||o==="D")&&(a[c]=o)}return a}function xa(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const a=new Set(["A","B","C","D","E"]),s={};for(const[o,c]of Object.entries(e)){const l=Number(o);if(!Number.isFinite(l)||!Array.isArray(c))continue;const m=Array.from(new Set(c.map(d=>String(d).toUpperCase()).filter(d=>a.has(d)))).sort();m.length>0&&(s[l]=m)}return s}function gt(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const a={};for(const[s,o]of Object.entries(e)){const c=Number(s),l=Number(o);Number.isFinite(c)&&Number.isFinite(l)&&l>0&&(a[c]=Math.floor(l))}return a}function ga(e){var o,c,l,m,d,x,y,k,I,w,D,W,T,B,C,R,V,P,z,$,u,g,b,L,A,S,j;const a={};(o=e.memorized)!=null&&o.length&&(a.m=e.memorized),(c=e.starred)!=null&&c.length&&(a.s=e.starred),(l=e.homeworkCompleted)!=null&&l.length&&(a.h=e.homeworkCompleted),(m=e.termMemorized)!=null&&m.length&&(a.tm=e.termMemorized),(d=e.termStarred)!=null&&d.length&&(a.ts=e.termStarred),(x=e.choiceMemorized)!=null&&x.length&&(a.cm=e.choiceMemorized),(y=e.choiceStarred)!=null&&y.length&&(a.cs=e.choiceStarred),(k=e.multiMemorized)!=null&&k.length&&(a.mm=e.multiMemorized),(I=e.multiStarred)!=null&&I.length&&(a.ms=e.multiStarred),(w=e.calcMemorized)!=null&&w.length&&(a.km=e.calcMemorized),(D=e.calcStarred)!=null&&D.length&&(a.ks=e.calcStarred),(W=e.tfMemorized)!=null&&W.length&&(a.tfm=e.tfMemorized),(T=e.tfStarred)!=null&&T.length&&(a.tfs=e.tfStarred),(B=e.fillMemorized)!=null&&B.length&&(a.fm=e.fillMemorized),(C=e.fillStarred)!=null&&C.length&&(a.fs=e.fillStarred),(R=e.shortMemorized)!=null&&R.length&&(a.sm=e.shortMemorized),(V=e.shortStarred)!=null&&V.length&&(a.ss=e.shortStarred),(P=e.essayMemorized)!=null&&P.length&&(a.em=e.essayMemorized),(z=e.essayStarred)!=null&&z.length&&(a.es=e.essayStarred),e.practiceChoiceAnswers&&Object.keys(e.practiceChoiceAnswers).length>0&&(a.pa=e.practiceChoiceAnswers),e.practiceChoiceWrongCounts&&Object.keys(e.practiceChoiceWrongCounts).length>0&&(a.pw=e.practiceChoiceWrongCounts),e.practiceMultiAnswers&&Object.keys(e.practiceMultiAnswers).length>0&&(a.ma=e.practiceMultiAnswers),e.practiceMultiWrongCounts&&Object.keys(e.practiceMultiWrongCounts).length>0&&(a.mw=e.practiceMultiWrongCounts);const s=e.practiceAttempted;if(s){const E={};($=s.terms)!=null&&$.length&&(E.t=s.terms),(u=s.fill)!=null&&u.length&&(E.f=s.fill),(g=s.choice)!=null&&g.length&&(E.c=s.choice),(b=s.multi)!=null&&b.length&&(E.m=s.multi),(L=s.calc)!=null&&L.length&&(E.k=s.calc),(A=s.short)!=null&&A.length&&(E.s=s.short),(S=s.essay)!=null&&S.length&&(E.e=s.essay),Object.keys(E).length>0&&(a.at=E)}return(j=e.examHistory)!=null&&j.length&&(a.eh=e.examHistory),a}function rs(e){const a=e.at&&typeof e.at=="object"?e.at:{};return{memorized:F(e.m),starred:F(e.s),homeworkCompleted:F(e.h),termMemorized:F(e.tm),termStarred:F(e.ts),choiceMemorized:F(e.cm),choiceStarred:F(e.cs),multiMemorized:F(e.mm),multiStarred:F(e.ms),calcMemorized:F(e.km),calcStarred:F(e.ks),tfMemorized:F(e.tfm),tfStarred:F(e.tfs),fillMemorized:F(e.fm),fillStarred:F(e.fs),shortMemorized:F(e.sm),shortStarred:F(e.ss),essayMemorized:F(e.em),essayStarred:F(e.es),practiceChoiceAnswers:fa(e.pa),practiceChoiceWrongCounts:gt(e.pw),practiceMultiAnswers:xa(e.ma),practiceMultiWrongCounts:gt(e.mw),practiceAttempted:{terms:F(a.t),fill:F(a.f),choice:F(a.c),multi:F(a.m),calc:F(a.k),short:F(a.s),essay:F(a.e)},examHistory:Array.isArray(e.eh)?e.eh:[]}}function ss(e){const a=e.practiceAttempted;return{memorized:F(e.memorized),starred:F(e.starred),homeworkCompleted:F(e.homeworkCompleted),termMemorized:F(e.termMemorized),termStarred:F(e.termStarred),choiceMemorized:F(e.choiceMemorized),choiceStarred:F(e.choiceStarred),multiMemorized:F(e.multiMemorized),multiStarred:F(e.multiStarred),calcMemorized:F(e.calcMemorized),calcStarred:F(e.calcStarred),tfMemorized:F(e.tfMemorized),tfStarred:F(e.tfStarred),fillMemorized:F(e.fillMemorized),fillStarred:F(e.fillStarred),shortMemorized:F(e.shortMemorized),shortStarred:F(e.shortStarred),essayMemorized:F(e.essayMemorized),essayStarred:F(e.essayStarred),practiceChoiceAnswers:fa(e.practiceChoiceAnswers),practiceChoiceWrongCounts:gt(e.practiceChoiceWrongCounts),practiceMultiAnswers:xa(e.practiceMultiAnswers),practiceMultiWrongCounts:gt(e.practiceMultiWrongCounts),practiceAttempted:{terms:F(a==null?void 0:a.terms),fill:F(a==null?void 0:a.fill),choice:F(a==null?void 0:a.choice),multi:F(a==null?void 0:a.multi),calc:F(a==null?void 0:a.calc),short:F(a==null?void 0:a.short),essay:F(a==null?void 0:a.essay)},examHistory:Array.isArray(e.examHistory)?e.examHistory:[]}}function Lt(e){const a=JSON.stringify(ga(e)),s=new TextEncoder().encode(a);return`${Xt}${ts(s)}`}function ea(e){const a=(e||"").trim();if(!a)return null;try{if(a.startsWith(Xt)){const s=a.slice(Xt.length).trim(),o=as(s),c=new TextDecoder().decode(o),l=JSON.parse(c);return!l||typeof l!="object"||Array.isArray(l)?null:rs(l)}if(a.startsWith("{")){const s=JSON.parse(a);if(!s||typeof s!="object"||Array.isArray(s))return null;const o=s.data??s;return!o||typeof o!="object"||Array.isArray(o)?null:ss(o)}return null}catch{return null}}function Ke(e){return JSON.stringify(ga(e))}async function ta(e,a){const s=new AbortController,o=setTimeout(()=>s.abort(),Jr);try{return await fetch(e,{...a,signal:s.signal})}finally{clearTimeout(o)}}function aa(e,a){if(e&&typeof e=="object"){const s=e;if(s.name==="AbortError")return"连接云端超时，请稍后重试";if(s.message)return s.message}return a}class os{constructor(){fe(this,"accountKey","econ_sync_account");fe(this,"autoSyncKey","econ_auto_sync_enabled");fe(this,"lastSyncedKey","econ_last_synced_time");fe(this,"channel",null);fe(this,"debounceTimer",null);fe(this,"listeners",new Set);fe(this,"isSyncing",!1);fe(this,"lastSyncedDigest","");fe(this,"onExternalUpdate",null);if(typeof window<"u"&&"BroadcastChannel"in window)try{this.channel=new BroadcastChannel("econ_study_sync_channel"),this.channel.onmessage=a=>{var s,o,c;if(((s=a.data)==null?void 0:s.type)==="STATE_UPDATE"&&((o=a.data)!=null&&o.state)){const l=a.data.state;this.lastSyncedDigest=Ke(l),(c=this.onExternalUpdate)==null||c.call(this,l),this.emitStatus("已与同设备其他标签页同步")}}}catch(a){console.warn("BroadcastChannel error",a)}}registerExternalUpdateHandler(a){this.onExternalUpdate=a}subscribe(a){return this.listeners.add(a),a(this.getStatus()),()=>this.listeners.delete(a)}getCloudKey(a){const s=a.trim().toLowerCase();return`econ_v1_${es(Zr+s).slice(0,28)}`}getAccount(){return ke()?(localStorage.getItem(this.accountKey)||"").trim():""}setAccount(a,s=!1){const o=a.trim();ke()&&(o?(localStorage.setItem(this.accountKey,o),s&&localStorage.setItem(this.autoSyncKey,"true")):(localStorage.removeItem(this.accountKey),localStorage.removeItem(this.lastSyncedKey))),this.emitStatus()}clearAccount(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),ke()&&(localStorage.removeItem(this.accountKey),localStorage.removeItem(this.lastSyncedKey)),this.lastSyncedDigest="",this.emitStatus("已退出账号")}isAutoSyncEnabled(){return ke()?localStorage.getItem(this.autoSyncKey)!=="false":!0}setAutoSyncEnabled(a){ke()&&localStorage.setItem(this.autoSyncKey,a?"true":"false"),this.emitStatus(a?"自动同步已开启":"自动同步已暂停")}getLastSyncedAt(){if(!ke())return null;const a=localStorage.getItem(this.lastSyncedKey);return a?parseInt(a,10):null}setLastSyncedAt(a){ke()&&localStorage.setItem(this.lastSyncedKey,a.toString())}getStatus(a){const s=this.getAccount(),o=this.isAutoSyncEnabled(),c=a||(this.isSyncing?"正在同步中...":s?o?`自动同步已开启 (${s})`:`已填账号 (${s})，可手动同步`:"输入账号即可开启多端同步");return{account:s,autoSyncEnabled:o,isSyncing:this.isSyncing,lastSyncedAt:this.getLastSyncedAt(),statusText:c}}emitStatus(a){const s=this.getStatus(a);this.listeners.forEach(o=>o(s))}markSyncedDigest(a){this.lastSyncedDigest=Ke(a)}triggerAutoSync(a){const s=this.getAccount();!s||!this.isAutoSyncEnabled()||Ke(a)===this.lastSyncedDigest||(this.debounceTimer&&clearTimeout(this.debounceTimer),this.debounceTimer=setTimeout(()=>{this.backupToCloud(s,a,!1).catch(c=>console.warn("Auto sync fail",c))},2e3))}broadcastLocalChange(a){var s;try{(s=this.channel)==null||s.postMessage({type:"STATE_UPDATE",state:a})}catch(o){console.warn("Broadcast error",o)}}async backupToCloud(a,s,o=!0){var m,d;const c=a.trim();if(!c)return{ok:!1,error:"请先输入自定义备考账号（如：zsz）"};this.setAccount(c,!0);const l=Ke(s);if(!o&&l===this.lastSyncedDigest)return{ok:!0,updatedAt:this.getLastSyncedAt()||Date.now()};this.isSyncing=!0,this.emitStatus("正在备份到云端...");try{const x=this.getCloudKey(c),y=Lt(s),k=Date.now(),I=new URLSearchParams({v:"3",ts:String(k),p:y}),w=await ta(`${Gr}${x}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:I.toString()});if(!w.ok)throw new Error(`HTTP ${w.status}`);const D=await w.json();if((D==null?void 0:D.this)!=="succeeded"||((d=(m=D==null?void 0:D.with)==null?void 0:m.content)==null?void 0:d.p)!==y)throw new Error("云端写入校验失败，数据未保存");return this.lastSyncedDigest=l,this.setLastSyncedAt(k),this.isSyncing=!1,this.emitStatus(`已备份到云端 (${c})`),{ok:!0,updatedAt:k}}catch(x){this.isSyncing=!1;const y=aa(x,"网络请求失败");return this.emitStatus(`备份失败: ${y}`),{ok:!1,error:y}}}async syncFromCloud(a){var o;const s=a.trim();if(!s)return{ok:!1,error:"请先输入自定义备考账号（如：zsz）"};this.setAccount(s,!0),this.isSyncing=!0,this.emitStatus("正在从云端同步...");try{const c=this.getCloudKey(s),l=await ta(`${Qr}${c}?_t=${Date.now()}`,{method:"GET",cache:"no-store"});if(!l.ok)throw new Error(`HTTP ${l.status}`);const m=await l.json();if((m==null?void 0:m.this)==="failed"||!Array.isArray(m==null?void 0:m.with)||m.with.length===0)return this.isSyncing=!1,this.emitStatus(`云端暂无「${s}」的备份`),{ok:!0,found:!1};const d=(o=m.with[0])==null?void 0:o.content,x=typeof(d==null?void 0:d.p)=="string"?ea(d.p):null;if(!x)return this.isSyncing=!1,this.emitStatus("云端数据格式无法识别"),{ok:!1,error:"云端数据格式无法识别"};const y=Number(d==null?void 0:d.ts)||Date.now();return this.lastSyncedDigest=Ke(x),this.setLastSyncedAt(y),this.isSyncing=!1,this.emitStatus(`已从云端同步 (${s})`),{ok:!0,found:!0,state:x,updatedAt:y}}catch(c){this.isSyncing=!1;const l=aa(c,"拉取失败");return this.emitStatus(`同步失败: ${l}`),{ok:!1,error:l}}}pushToCloud(a,s=!1){return this.backupToCloud(this.getAccount(),a,s)}pullFromCloud(a){return this.syncFromCloud(a??this.getAccount())}generateMobileDirectUrl(a,s){const o=(s??this.getAccount()).trim()||"guest",c=typeof window<"u"?window.location.origin+window.location.pathname:"https://coolzs77.github.io/econometrics-study-console/",l=Lt(a);let m=`${c}?account=${encodeURIComponent(o)}&p=${encodeURIComponent(l)}`;if(m.length>2e3){const d=Lt({...a,examHistory:[]});m=`${c}?account=${encodeURIComponent(o)}&p=${encodeURIComponent(d)}`}return m.length>2e3&&(m=`${c}?account=${encodeURIComponent(o)}&sync=pull`),m}checkUrlParamsOnStartup(a){if(typeof window>"u")return null;try{const s=new URLSearchParams(window.location.search),o=(s.get("account")||s.get("syncId")||"").trim(),c=s.get("p")||s.get("syncCode"),l=s.get("sync")==="pull",m=()=>{try{window.history.replaceState({},document.title,window.location.pathname+window.location.hash)}catch{}};if(o&&this.setAccount(o,!0),c){const d=ea(c);return d&&(this.markSyncedDigest(d),a(d),this.setLastSyncedAt(Date.now()),this.emitStatus("已通过直达链接恢复进度")),m(),o||null}return o&&l&&this.syncFromCloud(o).then(d=>{d.ok&&d.found&&d.state&&a(d.state),m()}),o||null}catch{return null}}}const ve=new os,ra="econ_study_console_v1",dt={memorized:[],starred:[],homeworkCompleted:[],termMemorized:[],termStarred:[],choiceMemorized:[],choiceStarred:[],multiMemorized:[],multiStarred:[],calcMemorized:[],calcStarred:[],fillMemorized:[],fillStarred:[],shortMemorized:[],shortStarred:[],essayMemorized:[],essayStarred:[],practiceChoiceAnswers:{},practiceChoiceWrongCounts:{},practiceMultiAnswers:{},practiceMultiWrongCounts:{},practiceAttempted:{terms:[],fill:[],choice:[],multi:[],calc:[],short:[],essay:[]},examHistory:[]};function ut(e){return{terms:Array.isArray(e==null?void 0:e.terms)?e.terms:[],fill:Array.isArray(e==null?void 0:e.fill)?e.fill:[],choice:Array.isArray(e==null?void 0:e.choice)?e.choice:[],multi:Array.isArray(e==null?void 0:e.multi)?e.multi:[],calc:Array.isArray(e==null?void 0:e.calc)?e.calc:[],short:Array.isArray(e==null?void 0:e.short)?e.short:[],essay:Array.isArray(e==null?void 0:e.essay)?e.essay:[]}}function is(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const a=new Set(["A","B","C","D","E"]),s={};for(const[o,c]of Object.entries(e)){const l=Number(o);if(!Number.isFinite(l)||!Array.isArray(c))continue;const m=Array.from(new Set(c.map(d=>String(d).toUpperCase()).filter(d=>a.has(d)))).sort();m.length>0&&(s[l]=m)}return s}function ns(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const a={};for(const[s,o]of Object.entries(e)){const c=Number(s);Number.isFinite(c)&&(o==="A"||o==="B"||o==="C"||o==="D")&&(a[c]=o)}return a}function sa(e){if(!e||typeof e!="object"||Array.isArray(e))return{};const a={};for(const[s,o]of Object.entries(e)){const c=Number(s),l=Number(o);Number.isFinite(c)&&Number.isFinite(l)&&l>0&&(a[c]=Math.floor(l))}return a}function $t(e){return e?{memorized:Array.isArray(e.memorized)?e.memorized:[],starred:Array.isArray(e.starred)?e.starred:[],homeworkCompleted:Array.isArray(e.homeworkCompleted)?e.homeworkCompleted:[],termMemorized:Array.isArray(e.termMemorized)?e.termMemorized:[],termStarred:Array.isArray(e.termStarred)?e.termStarred:[],choiceMemorized:Array.isArray(e.choiceMemorized)?e.choiceMemorized:[],choiceStarred:Array.isArray(e.choiceStarred)?e.choiceStarred:[],multiMemorized:Array.isArray(e.multiMemorized)?e.multiMemorized:[],multiStarred:Array.isArray(e.multiStarred)?e.multiStarred:[],calcMemorized:Array.isArray(e.calcMemorized)?e.calcMemorized:[],calcStarred:Array.isArray(e.calcStarred)?e.calcStarred:[],fillMemorized:Array.isArray(e.fillMemorized)?e.fillMemorized:[],fillStarred:Array.isArray(e.fillStarred)?e.fillStarred:[],shortMemorized:Array.isArray(e.shortMemorized)?e.shortMemorized:[],shortStarred:Array.isArray(e.shortStarred)?e.shortStarred:[],essayMemorized:Array.isArray(e.essayMemorized)?e.essayMemorized:[],essayStarred:Array.isArray(e.essayStarred)?e.essayStarred:[],practiceChoiceAnswers:ns(e.practiceChoiceAnswers),practiceChoiceWrongCounts:sa(e.practiceChoiceWrongCounts),practiceMultiAnswers:is(e.practiceMultiAnswers),practiceMultiWrongCounts:sa(e.practiceMultiWrongCounts),practiceAttempted:ut(e.practiceAttempted),examHistory:Array.isArray(e.examHistory)?e.examHistory:[]}:dt}function cs(){const[e,a]=i.useState(()=>{try{if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return dt;const r=localStorage.getItem(ra);if(r)return $t(JSON.parse(r))}catch(r){console.error("Failed to load study state:",r)}return dt}),s=i.useRef(!1);i.useEffect(()=>{try{if(typeof localStorage<"u"&&typeof localStorage.setItem=="function"&&localStorage.setItem(ra,JSON.stringify(e)),!s.current){s.current=!0,ve.markSyncedDigest(e);return}ve.triggerAutoSync(e),ve.broadcastLocalChange(e)}catch(r){console.error("Failed to persist study state:",r)}},[e]),i.useEffect(()=>{ve.registerExternalUpdateHandler(r=>{a(n=>{const h=$t({...n,...r});return ve.markSyncedDigest(h),h})})},[]);const o=i.useCallback(r=>{a(n=>{const h=n.memorized.includes(r);return{...n,memorized:h?n.memorized.filter(p=>p!==r):[...n.memorized,r]}})},[]),c=i.useCallback(r=>{a(n=>{const h=n.starred.includes(r);return{...n,starred:h?n.starred.filter(p=>p!==r):[...n.starred,r]}})},[]),l=i.useCallback(r=>{a(n=>{const h=n.homeworkCompleted.includes(r);return{...n,homeworkCompleted:h?n.homeworkCompleted.filter(p=>p!==r):[...n.homeworkCompleted,r]}})},[]),m=i.useCallback(r=>{a(n=>{const h=n.termMemorized.includes(r);return{...n,termMemorized:h?n.termMemorized.filter(p=>p!==r):[...n.termMemorized,r]}})},[]),d=i.useCallback((r,n)=>{a(h=>{const p=Array.isArray(h[r])?h[r]:[],_=p.includes(n);return{...h,[r]:_?p.filter(v=>v!==n):[...p,n]}})},[]),x=i.useCallback(r=>d("termStarred",r),[d]),y=i.useCallback(r=>d("choiceMemorized",r),[d]),k=i.useCallback(r=>d("choiceStarred",r),[d]),I=i.useCallback(r=>d("multiMemorized",r),[d]),w=i.useCallback(r=>d("multiStarred",r),[d]),D=i.useCallback(r=>d("calcMemorized",r),[d]),W=i.useCallback(r=>d("calcStarred",r),[d]),T=i.useCallback(r=>d("fillMemorized",r),[d]),B=i.useCallback(r=>d("fillStarred",r),[d]),C=i.useCallback(r=>d("shortMemorized",r),[d]),R=i.useCallback(r=>d("shortStarred",r),[d]),V=i.useCallback(r=>d("essayMemorized",r),[d]),P=i.useCallback(r=>d("essayStarred",r),[d]),z=i.useCallback((r,n,h)=>{a(p=>{const _=p.practiceChoiceAnswers||{},v=p.practiceChoiceWrongCounts||{},N=ut(p.practiceAttempted),q=N.choice||[],X=Array.isArray(p.choiceMemorized)?p.choiceMemorized:[],Y=!h&&_[r]!==n;return{...p,practiceChoiceAnswers:{..._,[r]:n},practiceChoiceWrongCounts:Y?{...v,[r]:(v[r]||0)+1}:v,practiceAttempted:{...N,choice:q.includes(r)?q:[...q,r]},choiceMemorized:h&&!X.includes(r)?[...X,r]:X}})},[]),$=i.useCallback(r=>{a(n=>{const h={...n.practiceChoiceAnswers||{}};return delete h[r],{...n,practiceChoiceAnswers:h}})},[]),u=i.useCallback(()=>{a(r=>({...r,practiceChoiceAnswers:{}}))},[]),g=i.useCallback((r,n,h)=>{const p=Array.from(new Set(n.map(_=>_.toUpperCase()))).sort();a(_=>{const v=_.practiceMultiAnswers||{},N=_.practiceMultiWrongCounts||{},q=ut(_.practiceAttempted),X=q.multi||[],Y=Array.isArray(_.multiMemorized)?_.multiMemorized:[],G=(v[r]||[]).join(","),H=p.join(","),ie=!h&&G!==H;return{..._,practiceMultiAnswers:{...v,[r]:p},practiceMultiWrongCounts:ie?{...N,[r]:(N[r]||0)+1}:N,practiceAttempted:{...q,multi:X.includes(r)?X:[...X,r]},multiMemorized:h&&!Y.includes(r)?[...Y,r]:Y}})},[]),b=i.useCallback(r=>{a(n=>{const h={...n.practiceMultiAnswers||{}};return delete h[r],{...n,practiceMultiAnswers:h}})},[]),L=i.useCallback(()=>{a(r=>({...r,practiceMultiAnswers:{}}))},[]),A=i.useCallback((r,n)=>{a(h=>{const p=ut(h.practiceAttempted),_=p[r]||[];return _.includes(n)?h:{...h,practiceAttempted:{...p,[r]:[..._,n]}}})},[]),S=i.useCallback(r=>{a(n=>({...n,examHistory:[r,...n.examHistory]}))},[]),j=i.useCallback(r=>{const n=$t(r);ve.markSyncedDigest(n),a(n)},[]),E=i.useCallback(()=>{a(dt)},[]);return{state:e,toggleMemorized:o,toggleStarred:c,toggleHomeworkCompleted:l,toggleTermMemorized:m,toggleTermStarred:x,toggleChoiceMemorized:y,toggleChoiceStarred:k,toggleMultiMemorized:I,toggleMultiStarred:w,toggleCalcMemorized:D,toggleCalcStarred:W,toggleFillMemorized:T,toggleFillStarred:B,toggleShortMemorized:C,toggleShortStarred:R,toggleEssayMemorized:V,toggleEssayStarred:P,setChoiceAnswer:z,clearChoiceAnswer:$,clearAllChoiceAnswers:u,setMultiAnswer:g,clearMultiAnswer:b,clearAllMultiAnswers:L,markPracticeAttempted:A,addExamRecord:S,importState:j,resetAllProgress:E}}const ct=[{id:1,title:"第一章 绪论",totalQuestions:6,totalPoints:20,sections:[{id:"1.1",title:"第一节 计量经济学概述与模型要素",questionCount:3,points:10},{id:"1.2",title:"第二节 变量、数据类型与建模步骤",questionCount:3,points:10}]},{id:2,title:"第二章 一元线性回归模型",totalQuestions:12,totalPoints:42,sections:[{id:"2.1",title:"第一节 总体回归、样本回归与古典假定",questionCount:4,points:14},{id:"2.2",title:"第二节 OLS 估计、BLUE 证明与拟合优度",questionCount:4,points:14},{id:"2.3",title:"第三节 显著性检验、置信区间与预测",questionCount:4,points:14}]},{id:3,title:"第三章 多元线性回归模型",totalQuestions:9,totalPoints:32,sections:[{id:"3.1",title:"第一节 模型设定、矩阵 OLS 与自由度",questionCount:3,points:11},{id:"3.2",title:"第二节 调整可决系数、t/F 检验与受约束回归",questionCount:4,points:14},{id:"3.3",title:"第三节 多元回归预测与偏回归系数解释",questionCount:2,points:7}]},{id:4,title:"第四章 非线性回归模型的线性化",totalQuestions:5,totalPoints:18,sections:[{id:"4.1",title:"第一节 双对数、半对数、倒数与多项式模型",questionCount:3,points:11},{id:"4.2",title:"第二节 弹性/半弹性解释与拐点计算",questionCount:2,points:7}]},{id:5,title:"第五章 异方差性",totalQuestions:7,totalPoints:25,sections:[{id:"5.1",title:"第一节 异方差来源、后果与检验方法",questionCount:4,points:14},{id:"5.2",title:"第二节 WLS、FGLS 与 White 稳健标准误",questionCount:3,points:11}]},{id:6,title:"第六章 序列相关性（自相关）",totalQuestions:7,totalPoints:25,sections:[{id:"6.1",title:"第一节 自相关来源、后果与 DW/BG 检验",questionCount:4,points:14},{id:"6.2",title:"第二节 广义差分、C-O 迭代与 HAC 矫正",questionCount:3,points:11}]},{id:7,title:"第七章 多重共线性",totalQuestions:5,totalPoints:18,sections:[{id:"7.1",title:"第一节 产生原因、OLS 后果与 VIF 诊断",questionCount:3,points:11},{id:"7.2",title:"第二节 缓解与修正多重共线性的方法",questionCount:2,points:7}]},{id:8,title:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",totalQuestions:13,totalPoints:46,sections:[{id:"8.1",title:"第一节 随机解释变量、内生性与 IV/2SLS",questionCount:4,points:14},{id:"8.2",title:"第二节 滞后变量模型与 Koyck 变换",questionCount:3,points:11},{id:"8.3",title:"第三节 虚拟变量设定、陷阱与换基准组",questionCount:3,points:11},{id:"8.4",title:"第四节 时间变量、平稳性、单位根与伪回归",questionCount:3,points:10}]}],jt=[{id:1,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.1",sectionTitle:"第一节 计量经济学概述与模型要素",title:"计量经济学的定义、“三位一体”与学科归属 (§1.1)",points:4,isCore:!0,keywords:["计量经济学","经济理论","数学方法","统计学推断","伪回归"],content:`- 根据第1章（§1.1），理解计量经济学必须抓住以下 4 个要点：	==4==

  - *（一）生活直觉*
    - 微观/宏观经济学只讲**方向**（如涨价销量降），计量经济学用真实数据算出**具体数字**（涨价 10% 销量降 15% 还是 40%）。

  - *（二）弗里希“三位一体”定义*
    - $$\\text{计量经济学} = \\text{经济理论} + \\text{数学方法} + \\text{统计学推断}$$
    - 缺**经济理论**易陷入毫无因果关系的**伪回归**；缺**统计学推断**与数据则退化为数理经济学。

  - *（三）学科本质与归属*
    - 计量经济学是**一门经济学学科**，不是数学或统计学分支。
    - 评判模型优劣的第一标准永远是**经济学意义是否合理**。

  - *（四）理论与应用分支*
    - 按研究性质分为**理论计量经济学**（推导方法与估计量性质）与**应用计量经济学**（解决现实经济问题）。`},{id:2,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.1",sectionTitle:"第一节 计量经济学概述与模型要素",title:"随机干扰项 u 的含义与四大来源 (§1.1)",points:3,isCore:!0,keywords:["随机干扰项","遗漏重要变量","测量误差","内在随机性"],content:`- 根据第1章（§1.1，2022–2023 期末简答真题），随机干扰项 \\(u\\) 产生于以下 4 类原因：	==3==

  - *（一）数学形式*
    - $$Y = f(X_1, X_2, \\dots, X_k) + u$$
    - 同等收入的两个家庭消费不同，说明经济关系不是物理公式那样的确定性关系。

  - *（二）未纳入模型与内在随机性*
    - **遗漏重要变量**或次要/不可观测因素（如消费习惯、心理预期、人口结构）。
    - 人类经济行为的**内在随机性**（同样条件下的随机决策波动）。

  - *（三）数据与函数设定误差*
    - 数据的统计与**测量误差**（问卷偏差、抽样误差、四舍五入）。
    - 函数形式设定的简化近似误差（真实关系微弯却用直线近似）。`},{id:3,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.1",sectionTitle:"第一节 计量经济学概述与模型要素",title:"计量经济学模型的三大成功要素与四大应用 (§1.1/§1.3)",points:3,isCore:!1,keywords:["结构分析","经济预测","政策评价","边际分析","弹性分析"],content:`- 根据第1章（§1.1、§1.3），建模成败与实际用途如下：	==3==

  - *（一）模型成功的三要素*
    - **理论**（经济规律指引方向）、**数据**（真实可比样本）、**方法**（匹配数据特征的估计与检验手段），缺一不可。

  - *（二）结构分析与经济预测*
    - **结构分析**：借助**边际分析**（\\(\\partial Y/\\partial X\\)）、**弹性分析**（\\(\\frac{\\partial Y/Y}{\\partial X/X}\\)）与乘数分析衡量变量影响力度。
    - **经济预测**：代入未来解释变量值，给出点预测与置信区间。

  - *（三）政策评价与理论检验*
    - **政策评价**：进行反事实政策模拟（如测算调高个税起征点的财政与消费影响）。
    - **检验与发展经济理论**：用真实数据验证凯恩斯消费函数等理论假说。`},{id:4,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.2",sectionTitle:"第二节 变量、数据类型与建模步骤",title:"三大样本数据类型对比与常见“通病” (§1.2)",points:4,isCore:!0,keywords:["截面数据","时间序列数据","面板数据","异方差性","序列相关性"],content:`- 根据第1章（§1.2），建模数据按观测维度分为以下 3 类：	==4==

  - *（一）截面数据（Cross-sectional）*
    - 通俗比喻为“**同一张照片**”，同一时间点拍多个对象（如 2023 年 31 省人均收入与消费）。
    - 因个体规模差异悬殊，最容易出现**异方差性**。

  - *（二）时间序列数据（Time-series）*
    - 通俗比喻为“**一部纪录片**”，连续时间拍同一对象（如 1978–2023 年我国 GDP 与消费）。
    - 因经济惯性与共同趋势，最容易出现**序列相关性**与伪回归；货币值须用 CPI 平减消除通胀。

  - *（三）面板数据（Panel Data）*
    - 通俗比喻为“**多部纪录片**”，同时覆盖多个对象与多个时间点（如 31 省 2010–2023 年研发与专利），兼具二维信息与较大样本量。

  - *（四）数据质量四原则*
    - 要求满足**真实性**、**完整性**、**可比性**（统计口径与价格基期一致）和**充分性**（\\(n \\gg k+1\\)）。`},{id:5,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.2",sectionTitle:"第二节 变量、数据类型与建模步骤",title:"建立经典单方程模型的四大步骤与四大检验 (§1.2)",points:3,isCore:!0,keywords:["理论模型设计","经济意义检验","统计学检验","计量经济学检验","模型预测检验"],content:`- 根据第1章（§1.2，2022–2023 填空真题），经典建模闭环包括以下 4 步与 4 项检验：	==3==

  - *（一）四大建模步骤*
    - ① **理论模型设计**（选定变量、确定函数形式与干扰项假定）；② **样本数据收集**；③ **模型参数估计**（OLS/ML/IV/GLS）；④ **模型检验与实际应用**。

  - *（二）前两重检验：经济与统计*
    - **经济意义检验**：核对参数符号与数值区间是否合乎经济常识（如 \\(0 < \\text{MPC} < 1\\)）。
    - **统计学检验**：拟合优度（\\(R^2, \\bar{R}^2\\)）、单变量 **t检验** 与总体 **F检验**。

  - *（三）后两重检验：计量与预测*
    - **计量经济学检验**：排查异方差、自相关、多重共线性与内生性等违背古典假定问题。
    - **模型预测检验**：验证样本外推预测精度，防止样本内过拟合。`},{id:6,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.2",sectionTitle:"第二节 变量、数据类型与建模步骤",title:"相关分析与回归分析的区别 & 变量分类 (§1.2)",points:3,isCore:!1,keywords:["被解释变量","解释变量","内生变量","外生变量","非随机"],content:`- 根据第1章（§1.2），建模前必须厘清变量关系与分类：	==3==

  - *（一）相关分析 vs 回归分析*
    - **相关分析**：两变量地位对称、无因果方向，只度量线性紧密程度（相关系数 \\(r_{XY}=r_{YX}\\)）。
    - **回归分析**：具有明确单向依存关系，用**解释变量**解释**被解释变量**，不可随意对调。

  - *（二）按随机性与模型地位分类*
    - 经典假设下**被解释变量** \\(Y\\) 是随机变量，**解释变量** \\(X\\) 通常假设为**非随机**（确定性）。
    - 联立方程模型中，由系统内部决定的叫**内生变量**，由系统外部给定的叫**外生变量**。

  - *（三）模型设定三项核心要求*
    - 正确设定的模型应同时明确：① 包含的变量；② 数学函数形式；③ 参数的理论预期范围及随机干扰项假定。`},{id:7,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.1",sectionTitle:"第一节 总体回归、样本回归与古典假定",title:"条件期望与总体回归函数（PRF）(§2.1)",points:4,isCore:!0,keywords:["总体回归函数","PRF","条件期望","全期望公式","迭代期望法则"],content:`- 根据第2章（§2.1），总体回归函数描述的是给定 \\(X\\) 时 \\(Y\\) 的平均规律：	==4==

  - *（一）生活直觉*
    - 同为本科学历（\\(X=16\\) 年），不同人的月薪各异；把所有本科生月薪求平均，就得到**条件期望** \\(E(Y\\mid X=16)\\)。

  - *（二）总体回归函数（PRF）的两种形式*
    - 确定形式（条件均值轨迹）：$$E(Y \\mid X_i) = \\beta_0 + \\beta_1 X_i$$
    - 随机形式（单个体真实观测）：$$Y_i = \\beta_0 + \\beta_1 X_i + u_i$$

  - *（三）参数含义*
    - \\(\\beta_0\\) 为总体截距项；\\(\\beta_1 = \\frac{dE(Y\\mid X)}{dX}\\) 为总体斜率项，表示 \\(X\\) 每增加 1 单位，\\(Y\\) 的条件均值平均改变 \\(\\beta_1\\) 单位。

  - *（四）全期望公式（迭代期望法则）*
    - 先分组求均值、再对组均值求总均值等于总体均值：\\(E_X[E(Y \\mid X)] = E(Y)\\)。`},{id:8,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.1",sectionTitle:"第一节 总体回归、样本回归与古典假定",title:"样本回归函数（SRF）与干扰项 u vs 残差 e (§2.1)",points:3,isCore:!0,keywords:["样本回归函数","SRF","随机干扰项","样本残差"],content:`- 根据第2章（§2.1），由于总体未知，我们通过抽样得到拟合直线：	==3==

  - *（一）样本回归函数（SRF）*
    - 拟合直线为 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)，观测值写成 \\(Y_i = \\hat{Y}_i + e_i\\)。

  - *（二）随机干扰项 \\(u_i\\) 与样本残差 \\(e_i\\) 的定义*
    - **随机干扰项**：\\(u_i = Y_i - (\\beta_0 + \\beta_1 X_i)\\)，属于总体回归模型。
    - **样本残差**：\\(e_i = Y_i - (\\hat{\\beta}_0 + \\hat{\\beta}_1 X_i)\\)，属于样本回归模型。

  - *（三）核心区别*
    - \\(u_i\\) 含未知真参数，**不可观测**；\\(e_i\\) 由样本估计值算出，**可直接观测**，是 \\(u_i\\) 的现实代理。`},{id:9,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.1",sectionTitle:"第一节 总体回归、样本回归与古典假定",title:"经典线性回归模型（CLRM）七大基本假定 (§2.2)",points:4,isCore:!0,keywords:["经典线性回归模型","CLRM","参数线性","同方差性","无自相关","正态性假定"],content:`- 根据第2章（§2.2），高斯-马尔可夫假定与小样本正态假定如下：	==4==

  - *（一）模型与解释变量假定（1–3）*
    - **假定 1（参数线性）**：方程对待估参数 \\(\\beta_0, \\beta_1\\) 线性，对变量 \\(X\\) 可非线性（如 \\(X^2, \\ln X\\)）。
    - **假定 2（非随机）**：重复抽样中 \\(X_i\\) 取固定值（或与 \\(u_i\\) 独立）。
    - **假定 3（有变异性）**：样本 \\(X\\) 不全相同，即 \\(\\sum (X_i - \\bar{X})^2 > 0\\)。

  - *（二）零条件均值假定（4）*
    - \\(E(u_i \\mid X_i) = 0\\)（最核心！保证无偏性）。

  - *（三）球型干扰项假定（5–6）*
    - **同方差性**：\\(\\operatorname{Var}(u_i \\mid X_i) = E(u_i^2 \\mid X_i) = \\sigma^2\\)（常数）。
    - **无自相关**：\\(\\operatorname{Cov}(u_i, u_j \\mid X) = E(u_i u_j \\mid X) = 0\\)（\\(i \\neq j\\)）。

  - *（四）正态性假定（7，用于小样本推断）*
    - \\(u_i \\sim N(0, \\sigma^2)\\)，确保小样本下 **t检验** 与 **F检验** 统计量精确服从相应分布。`},{id:10,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.1",sectionTitle:"第一节 总体回归、样本回归与古典假定",title:"为什么必须写零条件均值 E(u|X)=0 而不是 E(u)=0 (§2.2)",points:3,isCore:!1,keywords:["零条件均值","全期望公式","外生性"],content:`- 根据第2章（§2.2），零条件均值是保证 OLS 无偏性的灵魂条件：	==3==

  - *（一）反例直觉*
    - 若富人误差平均 \\(+5000\\)、穷人误差平均 \\(-5000\\)，总体无条件均值 \\(E(u_i)=0\\) 成立，但误差已与 \\(X\\) 挂钩，拟合直线必然跑偏。

  - *（二）严格定义*
    - \\(E(u_i \\mid X_i) = 0\\) 要求无论 \\(X_i\\) 取何值，干扰项的条件平均数都严格为 0。

  - *（三）两条黄金推论*
    - 推论 1（无条件均值为 0）：\\(E(u_i) = E_X[E(u_i \\mid X_i)] = 0\\)。
    - 推论 2（\\(X\\) 与 \\(u\\) 不相关）：$$\\operatorname{Cov}(X_i, u_i) = E(X_i u_i) = E_X[X_i E(u_i \\mid X_i)] = 0$$`},{id:11,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.2",sectionTitle:"第二节 OLS 估计、BLUE 证明与拟合优度",title:"【必考证明】OLS 正规方程组与参数公式零跳步推导 (§2.3)",points:4,isCore:!0,keywords:["普通最小二乘法","OLS","正规方程","样本重心"],content:`- 根据第2章（§2.3），OLS 通过最小化残差平方和求解待估参数：	==4==

  - *（一）目标函数与求导准备*
    - 残差有正有负直接加会抵消，故最小化平方和：$$\\min Q(\\hat{\\beta}_0, \\hat{\\beta}_1) = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 X_i)^2$$

  - *（二）对 \\(\\hat{\\beta}_0\\) 求偏导得正规方程（1）*
    - $$\\frac{\\partial Q}{\\partial \\hat{\\beta}_0} = -2\\sum (Y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 X_i) = 0 \\implies \\sum e_i = 0$$
    - 展开 \\(n\\hat{\\beta}_0 + \\hat{\\beta}_1 \\sum X_i = \\sum Y_i\\)，同除 \\(n\\) 得 \\(\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X}\\)（必过**样本重心**）。

  - *（三）对 \\(\\hat{\\beta}_1\\) 求偏导得正规方程（2）*
    - $$\\frac{\\partial Q}{\\partial \\hat{\\beta}_1} = -2\\sum X_i (Y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 X_i) = 0 \\implies \\sum X_i e_i = 0$$

  - *（四）消去 \\(\\hat{\\beta}_0\\) 解出斜率离差公式*
    - 记离差 \\(x_i = X_i - \\bar{X},\\; y_i = Y_i - \\bar{Y}\\)，代入 \\(\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X}\\) 得 \\(\\hat{\\beta}_1 \\sum X_i x_i = \\sum X_i y_i\\)。
    - 因 \\(\\sum x_i = \\sum y_i = 0\\)，分子分母各减去 \\(\\bar{X}\\sum y_i = 0\\) 与 \\(\\bar{X}\\sum x_i = 0\\)，解得：
    $$\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2}$$`},{id:12,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.2",sectionTitle:"第二节 OLS 估计、BLUE 证明与拟合优度",title:"【压轴证明】高斯-马尔可夫定理（BLUE）完整四步证明 (§2.3)",points:4,isCore:!0,keywords:["高斯-马尔可夫定理","最佳线性无偏估计量","BLUE","线性性","无偏性","最小方差性"],content:`- 根据第2章（§2.3，期末最高频证明大题），定义已知权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)（满足 \\(\\sum k_i = 0,\\; \\sum k_i X_i = 1,\\; \\sum k_i^2 = \\frac{1}{\\sum x_i^2}\\)）：	==4==

  - *（一）第一步：线性性*
    - $$\\hat{\\beta}_1 = \\frac{\\sum x_i(Y_i - \\bar{Y})}{\\sum x_i^2} = \\sum k_i Y_i - \\bar{Y}\\sum k_i = \\sum_{i=1}^n k_i Y_i$$
    - 可见 \\(\\hat{\\beta}_1\\) 是观测值 \\(Y_i\\) 的线性组合。

  - *（二）第二步：无偏性*
    - 代入真实模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)：\\(\\hat{\\beta}_1 = \\beta_0\\sum k_i + \\beta_1\\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i\\)。
    - 取条件期望并代入 \\(E(u_i\\mid X)=0\\)：\\(E(\\hat{\\beta}_1\\mid X) = \\beta_1 + \\sum k_i E(u_i\\mid X) = \\beta_1\\)。同理 \\(E(\\hat{\\beta}_0\\mid X) = \\beta_0\\)。

  - *（三）第三步：OLS 方差公式*
    - 由同方差 \\(E(u_i^2\\mid X)=\\sigma^2\\) 与无自相关 \\(E(u_i u_j\\mid X)=0\\)，交叉项归零：
    $$\\operatorname{Var}(\\hat{\\beta}_1\\mid X) = \\sigma^2 \\sum k_i^2 = \\frac{\\sigma^2}{\\sum x_i^2}$$

  - *（四）第四步：最小方差性（Best）*
    - 设任意竞争线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum c_i Y_i\\)，无偏性强制 \\(\\sum c_i = 0,\\; \\sum c_i X_i = 1\\)。
    - 令 \\(d_i = c_i - k_i\\)，则 \\(\\sum d_i = 0,\\; \\sum d_i X_i = 0\\)，故交叉项 \\(\\sum k_i d_i = \\frac{1}{\\sum x_i^2}(\\sum X_i d_i - \\bar{X}\\sum d_i) = 0\\)。
    $$\\begin{aligned} \\operatorname{Var}(\\tilde{\\beta}_1) &= \\sigma^2 \\sum (k_i + d_i)^2 \\\\ &= \\sigma^2 \\sum k_i^2 + \\sigma^2 \\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1) \\end{aligned}$$
    - 当且仅当 \\(d_i \\equiv 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号，**BLUE 证毕**。`},{id:13,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.2",sectionTitle:"第二节 OLS 估计、BLUE 证明与拟合优度",title:"OLS 估计量的 5 条代数性质与 ML 方差估计对比 (§2.3)",points:3,isCore:!0,keywords:["代数性质","正交","样本重心","最大似然估计","自由度"],content:`- 根据第2章（§2.3），只要执行 OLS 就无条件成立以下性质：	==3==

  - *（一）均值与重心性质（1–3）*
    - ① 残差之和为 0：\\(\\sum e_i = 0 \\implies \\bar{e} = 0\\)；
    - ② 回归线必过**样本重心**：\\(\\bar{Y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{X}\\)；
    - ③ 拟合值均值等于观测值均值：\\(\\bar{\\hat{Y}} = \\bar{Y}\\)。

  - *（二）两条正交性质（4–5，高频选择辨析）*
    - ④ 残差与解释变量**正交**（不相关）：\\(\\sum X_i e_i = 0\\)；
    - ⑤ 残差与拟合值正交：\\(\\sum \\hat{Y}_i e_i = \\hat{\\beta}_0\\sum e_i + \\hat{\\beta}_1\\sum X_i e_i = 0\\)。

  - *（三）OLS 与最大似然估计（ML）方差无偏性对比*
    - 正态假定下 \\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) 的 ML 与 OLS 解相同；
    - 但 \\(\\hat{\\sigma}^2_{ML} = \\frac{\\sum e_i^2}{n}\\) 小样本**有偏**，无偏估计必须除以**自由度** \\(n-2\\)：\\(\\hat{\\sigma}^2_{OLS} = \\frac{\\sum e_i^2}{n-2}\\)。`},{id:14,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.2",sectionTitle:"第二节 OLS 估计、BLUE 证明与拟合优度",title:"【必考证明】离差平方和分解 TSS = ESS + RSS 与 R² (§2.4)",points:3,isCore:!0,keywords:["总平方和","TSS","回归平方和","ESS","残差平方和","RSS","可决系数"],content:`- 根据第2章（§2.4），考场先写中文名防教材符号差异（部分书将 ESS/RSS 记作 SSR/SSE）：	==3==

  - *（一）总离差拆解与平方求和*
    - 恒等拆解：\\(Y_i - \\bar{Y} = (\\hat{Y}_i - \\bar{Y}) + (Y_i - \\hat{Y}_i) = (\\hat{Y}_i - \\bar{Y}) + e_i\\)。
    - 两边平方求和：$$\\sum (Y_i - \\bar{Y})^2 = \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum e_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y})e_i$$

  - *（二）证明交叉项恒等于 0*
    - 利用 \\(\\hat{Y}_i - \\bar{Y} = \\hat{\\beta}_1(X_i - \\bar{X})\\) 及正规方程性质：
    $$\\sum (\\hat{Y}_i - \\bar{Y})e_i = \\hat{\\beta}_1\\left(\\sum X_i e_i - \\bar{X}\\sum e_i\\right) = \\hat{\\beta}_1(0 - 0) = 0$$

  - *（三）得出分解定理与可决系数 \\(R^2\\)*
    - **总平方和 (TSS) = 回归平方和 (ESS) + 残差平方和 (RSS)**。
    - **可决系数**：\\(R^2 = \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS} \\in [0, 1]\\)，衡量回归直线解释了总波动的占比；一元回归中 \\(R^2 = r_{XY}^2\\)。`},{id:15,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.3",sectionTitle:"第三节 显著性检验、置信区间与预测",title:"变量显著性 t 检验的原理与判定步骤 (§2.4)",points:4,isCore:!0,keywords:["显著性检验","t检验","标准误","自由度"],content:`- 根据第2章（§2.4），当总体方差 \\(\\sigma^2\\) 未知时，不能用正态分布而必须用 **t检验**：	==4==

  - *（一）为什么是 t 分布（消去未知 σ）*
    - 标准正态变量除以独立的 \\(\\sqrt{\\chi^2(n-2)/(n-2)} = \\hat{\\sigma}/\\sigma\\)，恰好消掉未知 \\(\\sigma\\)：
    $$t = \\frac{\\hat{\\beta}_1 - \\beta_1}{SE(\\hat{\\beta}_1)} \\sim t(n - 2), \\qquad SE(\\hat{\\beta}_1) = \\frac{\\hat{\\sigma}}{\\sqrt{\\sum x_i^2}}$$

  - *（二）设定原假设与备择假设*
    - 检验 \\(X\\) 对 \\(Y\\) 是否有显著线性影响：\\(H_0: \\beta_1 = 0\\)，\\(H_1: \\beta_1 \\neq 0\\)（双侧检验）。

  - *（三）计算统计量*
    - 原假设成立时，\\(t = \\frac{\\hat{\\beta}_1}{SE(\\hat{\\beta}_1)}\\)（直接看 EViews 的 「t-Statistic」 列）。

  - *（四）判定规则（双侧 \\(\\alpha\\)）*
    - 若 \\(|t| > t_{\\alpha/2}(n-2)\\) 或 「Prob.」 \\(< \\alpha\\)，则拒绝 \\(H_0\\)，说明斜率在水平 \\(\\alpha\\) 下显著异于 0。`},{id:16,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.3",sectionTitle:"第三节 显著性检验、置信区间与预测",title:"回归参数的置信区间构造与影响因素 (§2.4)",points:3,isCore:!0,keywords:["置信区间","标准误","自由度","t检验"],content:`- 根据第2章（§2.4），参数置信区间与双侧 **t检验** 互为对偶：	==3==

  - *（一）标准置信区间公式*
    - 在置信度 \\(1 - \\alpha\\) 下：
    $$\\hat{\\beta}_1 \\pm t_{\\alpha/2}(n - 2) \\cdot SE(\\hat{\\beta}_1)$$

  - *（二）区间宽度由哪 3 个因素决定*
    - ① **置信度 \\(1-\\alpha\\) 越高**，临界值 \\(t_{\\alpha/2}\\) 越大，区间越宽；
    - ② **干扰项方差 \\(\\hat{\\sigma}^2\\) 越大**，**标准误**越大，区间越宽；
    - ③ **样本量 \\(n\\) 越大或 \\(\\sum x_i^2\\) 越大**，标准误越小，估计越精确、区间越窄。

  - *（三）与假设检验的快速等价判定*
    - 若 95% 置信区间**不包含 0**，则等价于在 \\(\\alpha = 0.05\\) 下拒绝 \\(H_0: \\beta_1 = 0\\)（参数显著）。`},{id:17,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.3",sectionTitle:"第三节 显著性检验、置信区间与预测",title:"一元回归中 t 检验与 F 检验的等价关系 (§2.4)",points:3,isCore:!1,keywords:["t检验","F检验","可决系数","自由度"],content:`- 根据第2章（§2.4，2019–2020 与 2022–2023 判断题高频考点）：	==3==

  - *（一）数学恒等关系*
    - 一元线性回归（\\(k = 1\\)）中：$$F = \\frac{ESS / 1}{RSS / (n - 2)} = \\frac{R^2}{(1 - R^2)/(n - 2)} = t^2$$

  - *（二）自由度与临界值对应*
    - 分布满足 \\(F(1, n-2) = [t(n-2)]^2\\)，临界值满足 \\(F_\\alpha(1, n-2) = [t_{\\alpha/2}(n-2)]^2\\)。

  - *（三）结论辨析*
    - 一元回归中，斜率显著性 **t检验** 与方程整体显著性 **F检验** 结论**完全一致**（双侧检验且 「Prob.」 相等）。`},{id:18,chapterId:2,chapterTitle:"第二章 一元线性回归模型",sectionId:"2.3",sectionTitle:"第三节 显著性检验、置信区间与预测",title:"均值预测与个值预测的误差方差推导与对比 (§2.5)",points:4,isCore:!0,keywords:["均值预测","个值预测","预测误差方差","置信区间"],content:`- 根据第2章（§2.5，2019–2020 判断与 2022–2023 填空真题），给定样本外 \\(X_0\\) 的点预测为 \\(\\hat{Y}_0 = \\bar{Y} + \\hat{\\beta}_1(X_0 - \\bar{X})\\)：	==4==

  - *（一）条件均值预测误差方差*
    - 误差 \\(\\hat{Y}_0 - E(Y_0) = \\bar{u} + (\\hat{\\beta}_1 - \\beta_1)(X_0 - \\bar{X})\\)，因 \\(\\operatorname{Cov}(\\bar{u}, \\hat{\\beta}_1) = 0\\)：
    $$\\operatorname{Var}\\big(\\hat{Y}_0 - E(Y_0)\\big) = \\sigma^2\\left[\\frac{1}{n} + \\frac{(X_0 - \\bar{X})^2}{\\sum x_i^2}\\right]$$

  - *（二）个值预测误差方差*
    - 个值多了一个未来随机扰动 \\(u_0\\)（独立于样本误差，方差为 \\(\\sigma^2\\)）：
    $$\\operatorname{Var}(\\hat{Y}_0 - Y_0) = \\sigma^2\\left[1 + \\frac{1}{n} + \\frac{(X_0 - \\bar{X})^2}{\\sum x_i^2}\\right]$$

  - *（三）直觉对比*
    - 预测“所有本科生平均月薪”比预测“张三一个人的具体月薪”波动小，因此**个值预测区间总比均值预测区间更宽**。

  - *（四）喇叭口规律*
    - 当 \\(X_0 = \\bar{X}\\) 时方差最小、区间最窄；\\(X_0\\) 离样本均值越远，\\((X_0 - \\bar{X})^2\\) 越大，预测越不准。`},{id:19,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.1",sectionTitle:"第一节 模型设定、矩阵 OLS 与自由度",title:"多元线性回归模型的矩阵表达与维度规则 (§3.1)",points:4,isCore:!0,keywords:["多元线性回归模型","设计矩阵","满列秩","偏回归系数"],content:`- 根据第3章（§3.1，2019–2020 选择真题高频），带截距的 \\(k\\) 元线性回归模型（样本量 \\(n\\)）：	==4==

  - *（一）方程形式*
    - $$\\begin{aligned} Y_i &= \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i \\\\ &\\iff \\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u} \\end{aligned}$$

  - *（二）各矩阵与向量维度（易错必背）*
    - \\(\\mathbf{Y}\\)：\\(n \\times 1\\) 被解释变量列向量；\\(\\mathbf{u}\\)：\\(n \\times 1\\) 随机误差项列向量。
    - \\(\\mathbf{X}\\)：**\\(n \\times (k+1)\\)** **设计矩阵**（第 1 列全为 1，对应截距项！）；\\(\\boldsymbol{\\beta}\\)：\\((k+1) \\times 1\\) 参数向量。

  - *（三）新增核心假定——无完全多重共线性*
    - 要求 \\(\\operatorname{rank}(\\mathbf{X}) = k + 1 < n\\)（**满列秩**），确保 \\(\\mathbf{X}'\\mathbf{X}\\) 为可逆对称方阵。

  - *（四）偏回归系数的含义*
    - \\(\\beta_j\\) 表示在**其他解释变量保持不变**的条件下，\\(X_j\\) 每增加 1 单位，\\(Y\\) 的条件均值平均改变 \\(\\beta_j\\) 单位。`},{id:20,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.1",sectionTitle:"第一节 模型设定、矩阵 OLS 与自由度",title:"【必考证明】矩阵 OLS 估计量、无偏性与协方差矩阵 (§3.2)",points:4,isCore:!0,keywords:["矩阵OLS","协方差矩阵","无偏性","满列秩"],content:`- 根据第3章（§3.2），牢记两条矩阵求导规则：\\(\\frac{\\partial(\\mathbf{a}'\\boldsymbol{\\beta})}{\\partial\\boldsymbol{\\beta}} = \\mathbf{a}\\)、对称阵 \\(\\frac{\\partial(\\boldsymbol{\\beta}'\\mathbf{A}\\boldsymbol{\\beta})}{\\partial\\boldsymbol{\\beta}} = 2\\mathbf{A}\\boldsymbol{\\beta}\\)：	==4==

  - *（一）展开残差平方和*
    - 标量转置等于自身（\\(\\hat{\\boldsymbol{\\beta}}'\\mathbf{X}'\\mathbf{Y} = \\mathbf{Y}'\\mathbf{X}\\hat{\\boldsymbol{\\beta}}\\)）：
    $$\\begin{aligned} \\mathbf{e}'\\mathbf{e} &= (\\mathbf{Y}-\\mathbf{X}\\hat{\\boldsymbol{\\beta}})'(\\mathbf{Y}-\\mathbf{X}\\hat{\\boldsymbol{\\beta}}) \\\\ &= \\mathbf{Y}'\\mathbf{Y} - 2\\hat{\\boldsymbol{\\beta}}'\\mathbf{X}'\\mathbf{Y} + \\hat{\\boldsymbol{\\beta}}'\\mathbf{X}'\\mathbf{X}\\hat{\\boldsymbol{\\beta}} \\end{aligned}$$

  - *（二）求偏导解出矩阵 OLS 估计量*
    - $$\\begin{aligned} \\frac{\\partial(\\mathbf{e}'\\mathbf{e})}{\\partial\\hat{\\boldsymbol{\\beta}}} &= -2\\mathbf{X}'\\mathbf{Y} + 2\\mathbf{X}'\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{0} \\\\ \\implies \\hat{\\boldsymbol{\\beta}} &= (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'\\mathbf{Y} \\end{aligned}$$

  - *（三）无偏性证明*
    - 代入 \\(\\mathbf{Y}=\\mathbf{X}\\boldsymbol{\\beta}+\\mathbf{u}\\) 得 \\(\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{\\beta} + (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'\\mathbf{u}\\)，取条件期望得 \\(E(\\hat{\\boldsymbol{\\beta}}\\mid\\mathbf{X}) = \\boldsymbol{\\beta}\\)。

  - *（四）协方差矩阵（维度为 (k+1)×(k+1) 对称方阵）*
    - 由 \\(E(\\mathbf{u}\\mathbf{u}'\\mid\\mathbf{X})=\\sigma^2\\mathbf{I}_n\\)：
    $$\\begin{aligned} \\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}\\mid\\mathbf{X}) &= (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'(\\sigma^2\\mathbf{I}_n)\\mathbf{X}(\\mathbf{X}'\\mathbf{X})^{-1} \\\\ &= \\sigma^2(\\mathbf{X}'\\mathbf{X})^{-1} \\end{aligned}$$
    - 主对角线是各参数方差（一般不相等），非对角线是两两协方差。`},{id:21,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.1",sectionTitle:"第一节 模型设定、矩阵 OLS 与自由度",title:"多元回归三大平方和自由度与 σ² 无偏估计 (§3.2)",points:3,isCore:!0,keywords:["自由度","总平方和","回归平方和","残差平方和"],content:`- 根据第3章（§3.2，2019–2020 与 2022–2023 填空选择真题），带截距的 \\(k\\) 元回归（共 \\(k+1\\) 个参数，样本量 \\(n\\)）：	==3==

  - *（一）三大平方和自由度恒等式*
    - **总平方和** \\(TSS\\) 自由度：\\(n - 1\\)（均值约束消耗 1 个）；
    - **回归平方和** \\(ESS\\) 自由度：\\(k\\)（等于解释变量个数，不含截距）；
    - **残差平方和** \\(RSS\\) 自由度：\\(n - k - 1\\)（\\(k+1\\) 个正规方程消耗 \\(k+1\\) 个），满足 \\(n-1 = k + (n-k-1)\\)。

  - *（二）误差项方差的无偏估计*
    - $$\\hat{\\sigma}^2 = \\frac{\\mathbf{e}'\\mathbf{e}}{n - k - 1} = \\frac{RSS}{n - k - 1}$$
    - 回归标准误（EViews 的 「S.E. of regression」）即 \\(\\hat{\\sigma} = \\sqrt{RSS/(n-k-1)}\\)。

  - *（三）真题速算示例*
    - 若带截距的 3 元模型 \\(n=20\\)，则 \\(k=3\\)，\\(ESS\\) 自由度为 3，\\(RSS\\) 自由度为 \\(20-3-1=16\\)。`},{id:22,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.2",sectionTitle:"第二节 调整可决系数、t/F 检验与受约束回归",title:"为什么必须用调整可决系数 R̄² 及其性质 (§3.3)",points:3,isCore:!0,keywords:["调整可决系数","可决系数","自由度","拟合优度"],content:`- 根据第3章（§3.3，2022–2023 选择真题），多元模型比较必须使用**调整可决系数** \\(\\bar{R}^2\\)：	==3==

  - *（一）普通 \\(R^2\\) 的缺陷*
    - 往方程里哪怕乱塞一个毫无关系的变量，\\(RSS\\) 也绝不会变大，普通 \\(R^2\\) **只增不减**，易诱发过度拟合。

  - *（二）调整可决系数公式*
    - 用各自自由度同时惩罚 \\(RSS\\) 与 \\(TSS\\)：
    $$\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)} = 1 - (1 - R^2)\\frac{n-1}{n-k-1}$$

  - *（三）三大核心性质（高频易错）*
    - ① 当 \\(k \\ge 1\\) 且 \\(R^2 < 1\\) 时，恒有 \\(\\bar{R}^2 < R^2\\)；② 变量个数越多，二者差距越大；
    - ③ **\\(\\bar{R}^2\\) 可以为负数**（真题爱错写成“均非负”！）；④ 仅当新加入变量的 \\(|t| > 1\\) 时，\\(\\bar{R}^2\\) 才会上升。`},{id:23,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.2",sectionTitle:"第二节 调整可决系数、t/F 检验与受约束回归",title:"方程总体显著性 F 检验与 t 检验的协同关系 (§3.3)",points:4,isCore:!0,keywords:["F检验","t检验","联合检验","自由度"],content:`- 根据第3章（§3.3），多元回归必须同时执行总体 **F检验** 和单变量 **t检验**：	==4==

  - *（一）原假设与统计量*
    - 原假设：\\(H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_k = 0\\)（**不含截距项 \\(\\beta_0\\)**！）。
    - 备择假设：\\(H_1\\)：至少有一个 \\(\\beta_j \\neq 0\\)。
    $$F = \\frac{ESS / k}{RSS / (n - k - 1)} = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)} \\sim F(k,\\; n - k - 1)$$

  - *（二）判定规则*
    - 若 \\(F > F_\\alpha(k, n-k-1)\\) 或 「Prob(F-statistic)」 \\(< \\alpha\\)，拒绝 \\(H_0\\)，说明所有解释变量联合起来对 \\(Y\\) 有显著线性影响。

  - *（三）做了 F 检验为什么还要做 t 检验*
    - **F检验** 显著仅说明“**至少有一个**变量有用”，无法区分谁显著、谁无用。
    - 必须再逐个进行 **t检验** 筛选出每一个统计显著的解释变量。

  - *（四）与可决系数的联动*
    - 上式表明 \\(R^2\\) 与 **F检验** 严格单调正相关；\\(R^2=0\\) 时 \\(F=0\\)，\\(R^2\\to 1\\) 时 \\(F\\to\\infty\\)。`},{id:24,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.2",sectionTitle:"第二节 调整可决系数、t/F 检验与受约束回归",title:"受约束回归 F 检验与规模报酬不变检验 (§3.5)",points:3,isCore:!0,keywords:["受约束回归","无约束模型","受约束模型","规模报酬不变","F检验"],content:`- 根据第3章（§3.5，2022–2023 填空与计算常考），检验线性参数约束（如 \\(H_0: \\beta_1 + \\beta_2 = 1\\)）：	==3==

  - *（一）定义与直觉*
    - 对参数施加 \\(q\\) 个线性约束条件的模型叫**受约束模型**；施加约束后拟合只会变差，故必有 \\(RSS_R \\ge RSS_U\\)。

  - *（二）检验步骤与 F 统计量*
    - ① 对原**无约束模型** OLS 得 \\(RSS_U\\)；② 把约束代入原模型做 OLS 得 \\(RSS_R\\)；③ 计算：
    $$F = \\frac{(RSS_R - RSS_U) / q}{RSS_U / (n - k - 1)} \\sim F(q,\\; n - k - 1)$$

  - *（三）决策准则*
    - 若 \\(RSS_R\\) 比 \\(RSS_U\\) 暴增导致 \\(F > F_\\alpha(q, n-k-1)\\)，拒绝约束 \\(H_0\\)（如否定**规模报酬不变**）。`},{id:25,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.2",sectionTitle:"第二节 调整可决系数、t/F 检验与受约束回归",title:"邹氏（Chow）结构突变检验完整流程 (§3.5)",points:4,isCore:!0,keywords:["邹氏检验","Chow检验","结构突变检验","受约束回归","F检验"],content:`- 根据第3章（§3.5），用于检验某政策断点（如加入 WTO）前后回归参数是否发生整体突变：	==4==

  - *（一）核心假设*
    - \\(H_0\\)：前后两时期参数完全相等（无结构突变）；\\(H_1\\)：至少有一个参数发生改变。

  - *（二）切分回归求 RSS*
    - 全样本合并回归（样本 \\(n=n_1+n_2\\)）得受约束残差平方和 \\(RSS_R\\)；
    - 断点前后两段分别回归得 \\(RSS_1, RSS_2\\)，无约束残差平方和 \\(RSS_U = RSS_1 + RSS_2\\)。

  - *（三）构造 Chow F 统计量*
    - 约束个数 \\(q = k + 1\\)（全部截距与斜率均受约束），无约束自由度为 \\(n - 2(k+1) = n - 2k - 2\\)：
    $$F = \\frac{(RSS_R - RSS_1 - RSS_2)/(k+1)}{(RSS_1 + RSS_2)/(n - 2k - 2)} \\sim F(k+1,\\; n - 2k - 2)$$

  - *（四）适用前提与判定*
    - 前提：两子时期误差项同方差且 \\(n_1 > k+1,\\; n_2 > k+1\\)；若 \\(F > F_\\alpha\\) 则拒绝稳定假设，认定存在结构突变。`},{id:26,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.3",sectionTitle:"第三节 多元回归预测与偏回归系数解释",title:"多元模型选择准则：R̄²、AIC 与 SC（信息准则）(§3.3)",points:4,isCore:!1,keywords:["调整可决系数","AIC","SC","拟合优度","可比性"],content:`- 根据第3章（§3.3），在比较多个备选多元模型时遵循以下原则：	==4==

  - *（一）可比前提（高频避坑）*
    - **被解释变量形式必须完全相同**！绝对不能直接拿 \\(\\ln Y\\) 模型的 \\(R^2\\) 和原 \\(Y\\) 模型的 \\(R^2\\) 比较。

  - *（二）调整可决系数 \\(\\bar{R}^2\\)*
    - 在同等被解释变量下，**越大越好**；它同时兼顾拟合精度与自由度损失。

  - *（三）赤池与施瓦茨信息准则（AIC / SC）*
    - EViews 底部常报 「Akaike info criterion」 (AIC) 与 「Schwarz criterion」 (SC)，二者对增加无关变量施加惩罚，**越小越好**（SC 惩罚更严厉）。

  - *（四）经济与统计综合把关*
    - 不可盲目追求高 \\(\\bar{R}^2\\) 或低 AIC，仍须优先满足经济理论合理性及古典假定检验通过。`},{id:27,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.3",sectionTitle:"第三节 多元回归预测与偏回归系数解释",title:"偏回归系数的精准解读与多元回归预测 (§3.1/§3.3)",points:3,isCore:!0,keywords:["偏回归系数","点预测","区间预测","置信区间"],content:`- 根据第3章（§3.1、§3.3），多元回归的解释与预测必须严守“控制其他变量”原则：	==3==

  - *（一）偏回归系数标准表述模板*
    - 在**其他解释变量保持不变**的条件下，\\(X_j\\) 每增加 1 单位，被解释变量 \\(Y\\) 的期望值平均变动 \\(\\hat{\\beta}_j\\) 单位。

  - *（二）控制变量的直觉作用*
    - 若遗漏重要变量（如估房价时漏掉学区与地铁），已有变量的系数会吸收遗漏因素的作用，产生偏误。

  - *（三）多元点预测与区间预测*
    - 给定新向量 \\(\\mathbf{x}_0' = (1, X_{10}, \\dots, X_{k0})\\)，点预测 \\(\\hat{Y}_0 = \\mathbf{x}_0'\\hat{\\boldsymbol{\\beta}}\\)。
    - 同样满足**个值预测方差 > 均值预测方差**（个值多出 \\(\\sigma^2\\)），且 \\(\\mathbf{x}_0\\) 离样本均值中心越远区间越宽。`},{id:28,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",sectionId:"4.1",sectionTitle:"第一节 双对数、半对数、倒数与多项式模型",title:"可线性化 vs 不可线性化模型判定（参数线性铁律）(§4.1)",points:4,isCore:!0,keywords:["非线性回归模型","参数线性","柯布-道格拉斯生产函数","双对数模型"],content:`- 根据第4章（§4.1，2019–2020 与 2022–2023 选择真题），线性回归指的是**对参数线性**：	==4==

  - *（一）判定铁律*
    - 只要经代数代换或取对数后能写成参数 \\(\\beta\\) 的一次线性组合，就属于可线性化模型，可直接用 OLS 估计。

  - *（二）典型的“变量非线性、参数线性”模型*
    - 多项式模型：\\(Y_i = \\beta_0 + \\beta_1 X_i + \\beta_2 X_i^2 + u_i\\)（如 2019–2020 工资二次项模型，仍是线性回归模型！）。
    - 倒数模型：\\(Y_i = \\beta_0 + \\beta_1 \\frac{1}{X_i} + u_i\\)；双对数模型：\\(\\ln Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\)。

  - *（三）典型的“参数非线性”模型（不可直接 OLS）*
    - 如 \\(Y_i = \\beta_0 + \\beta_1^2 X_i + u_i\\)、\\(Y_i = \\beta_0 + \\sqrt{\\beta_1} X_i + u_i\\)、\\(Y_i = \\beta_0 + \\frac{X_i}{\\beta_1} + u_i\\)。

  - *（四）乘性误差项前提*
    - **柯布-道格拉斯生产函数** \\(Q = A K^\\alpha L^\\beta e^u\\) 取自然对数后变为线性：\\(\\ln Q = \\ln A + \\alpha \\ln K + \\beta \\ln L + u\\)。`},{id:29,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",sectionId:"4.1",sectionTitle:"第一节 双对数、半对数、倒数与多项式模型",title:"双对数模型与两类半对数模型的形式及适用场景 (§4.1)",points:4,isCore:!0,keywords:["双对数模型","半对数模型","对数-线性模型","线性-对数模型","明瑟工资方程"],content:`- 根据第4章（§4.1），经济学论文中最常用的三种对数模型如下：	==4==

  - *（一）双对数模型（幂函数）*
    - 原始形式 \\(Y = A X^{\\beta_1} e^u \\implies \\ln Y = \\beta_0 + \\beta_1 \\ln X + u\\)。
    - 适用于需求函数、生产函数等弹性恒定的场景，且消除单位量纲影响。

  - *（二）对数-线性模型（半对数①）*
    - 原始形式 \\(Y = e^{\\beta_0 + \\beta_1 X + u} \\implies \\ln Y = \\beta_0 + \\beta_1 X + u\\)。
    - 典型案例：时间趋势增长率模型（\\(X = t\\)）与**明瑟工资方程**（\\(\\ln \\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + u\\)）。

  - *（三）线性-对数模型（半对数②）*
    - 形式 \\(Y = \\beta_0 + \\beta_1 \\ln X + u\\)（令 \\(Z = \\ln X\\)）。
    - 典型案例：恩格尔消费曲线（食品支出随收入增长但边际增速逐渐放缓）。

  - *（四）共同避坑点*
    - 取对数要求原变量**严格大于 0**；且 \\(\\ln Y\\) 模型与原 \\(Y\\) 模型的普通 \\(R^2\\) **不能直接比较**。`},{id:30,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",sectionId:"4.1",sectionTitle:"第一节 双对数、半对数、倒数与多项式模型",title:"倒数模型与多项式模型的结构特征与经济案例 (§4.1)",points:3,isCore:!1,keywords:["倒数模型","多项式模型","边际效应","拐点"],content:`- 根据第4章（§4.1），两类非对数非线性变换模型如下：	==3==

  - *（一）倒数模型*
    - 方程 \\(Y_i = \\beta_0 + \\beta_1 \\frac{1}{X_i} + u_i\\)，边际效应为 \\(\\frac{dY}{dX} = -\\frac{\\beta_1}{X^2}\\)。
    - 当 \\(X \\to \\infty\\) 时 \\(Y\\) 趋近渐近线 \\(\\beta_0\\)，经典案例为**菲利普斯曲线**（通胀率对失业率倒数）与平均固定成本曲线。

  - *（二）二次多项式模型*
    - 方程 \\(Y_i = \\beta_0 + \\beta_1 X_i + \\beta_2 X_i^2 + u_i\\)，允许边际效应随 \\(X\\) 线性改变：\\(\\frac{dY}{dX} = \\beta_1 + 2\\beta_2 X\\)。
    - 经典案例：拉弗曲线（税收与税率）、工资-工作年限倒 U 型曲线、U 型平均成本曲线。

  - *（三）建模注意事项*
    - 多项式次数不宜过高（一般不超过 2–3 次），以防 \\(X\\) 与 \\(X^2, X^3\\) 引发严重多重共线性与过拟合。`},{id:31,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",sectionId:"4.2",sectionTitle:"第二节 弹性/半弹性解释与拐点计算",title:"五大模型斜率 β₁ 的精准中文解读话术（考场直套）(§4.2)",points:4,isCore:!0,keywords:["常弹性","半弹性","双对数模型","对数-线性模型","线性-对数模型"],content:`- 根据第4章（§4.2，2022–2023 选择真题高频），记住“带 \\(\\ln\\) 读百分比，不带 \\(\\ln\\) 读单位”：	==4==

  - *（一）双对数模型（\\(\\ln Y\\) 对 \\(\\ln X\\)）*
    - \\(\\beta_1\\) 为**常弹性**：其他条件不变，\\(X\\) 每变动 **1%**，\\(Y\\) 平均变动 **\\(\\beta_1\\%\\)**。
    - 例：\\(\\ln \\hat{Y} = 2.00 + 0.75\\ln X\\)，收入增 1%，消费增 **0.75%**。

  - *（二）对数-线性模型（\\(\\ln Y\\) 对 \\(X\\)）*
    - \\(\\beta_1\\) 为**半弹性**（增长率近似）：\\(X\\) 每增加 **1 单位**，\\(Y\\) 平均变动 **\\((100\\beta_1)\\%\\)**。
    - 若 \\(\\beta_1\\) 较大，精确百分比变动为 \\((e^{\\beta_1}-1)\\times 100\\%\\)。

  - *（三）线性-对数模型（\\(Y\\) 对 \\(\\ln X\\)）*
    - \\(X\\) 每变动 **1%**，\\(Y\\) 的绝对量平均变动 **\\(0.01\\beta_1\\) 单位**。

  - *（四）线性模型（\\(Y\\) 对 \\(X\\)）与倒数模型*
    - 线性模型：\\(X\\) 增 1 单位，\\(Y\\) 变 \\(\\beta_1\\) 单位；倒数模型：边际效应为 \\(-\\frac{\\beta_1}{X^2}\\)。`},{id:32,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",sectionId:"4.2",sectionTitle:"第二节 弹性/半弹性解释与拐点计算",title:"二次多项式模型的边际效应与拐点极值计算 (§4.2)",points:3,isCore:!0,keywords:["多项式模型","拐点","边际效应"],content:`- 根据第4章（§4.2，2019–2020 期末工资二次项真题）：	==3==

  - *（一）求导定位拐点公式*
    - 对模型 \\(Y = \\beta_0 + \\beta_1 X + \\beta_2 X^2 + u\\) 关于 \\(X\\) 求一阶导并令为 0：
    $$\\frac{dY}{dX} = \\beta_1 + 2\\beta_2 X = 0 \\implies X^* = -\\frac{\\beta_1}{2\\beta_2}$$

  - *（二）判定极大值还是极小值*
    - 若 \\(\\beta_2 < 0\\)（开口向下，**倒 U 型**），\\(X^*\\) 为**最大值点**；若 \\(\\beta_2 > 0\\)（开口向上，U 型），\\(X^*\\) 为**最小值点**。

  - *（三）2019–2020 期末真题验算*
    - 估计得 \\(\\widehat{wage} = 16.2292 + 0.6960\\,exper - 0.012563\\,exper^2\\)，则最高工资对应工作年限：
    $$exper^* = -\\frac{0.695976}{2 \\times (-0.012563)} \\approx 27.70 \\approx 28\\text{（年）}$$`},{id:33,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.1",sectionTitle:"第一节 异方差来源、后果与检验方法",title:"异方差性的定义、生活直觉与四大成因 (§5.1)",points:3,isCore:!0,keywords:["异方差性","截面数据","遗漏重要变量","测量误差"],content:`- 根据第5章（§5.1），异方差放宽了经典模型中的同方差假定：	==3==

  - *（一）生活直觉与数学定义*
    - 低收入家庭消费集中、波动小，高收入家庭消费差异大、波动大，残差呈“喇叭口”散开。
    - $$\\operatorname{Var}(u_i \\mid X_i) = E(u_i^2 \\mid X_i) = \\sigma_i^2 \\neq \\text{常数}$$

  - *（二）多见于哪类数据*
    - **截面数据**中最常见（不同省份、企业或家庭规模悬殊）；常见类型有单调递增、单调递减与复杂型。

  - *（三）四大产生原因*
    - ① **遗漏重要变量**（随 \\(X\\) 变化）；② 模型函数形式设定不当；
    - ③ 截面个体规模差异悬殊（如大企业与小微企业同框）；④ **测量误差**随规模增大而放大。`},{id:34,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.1",sectionTitle:"第一节 异方差来源、后果与检验方法",title:"异方差性对 OLS 估计量与统计检验的四大后果 (§5.1)",points:4,isCore:!0,keywords:["异方差性","无偏性","BLUE","t检验","F检验"],content:`- 根据第5章（§5.1，高频选择判断与简答），异方差下 OLS **无偏但失效**：	==4==

  - *（一）仍保持线性、无偏、一致*
    - 回看第2章 **无偏性** 证明，仅依赖零条件均值 \\(E(u_i\\mid X)=0\\)，未用到同方差假定。

  - *（二）不再有效（失去 BLUE 性质）*
    - 真实方差变为 \\(\\operatorname{Var}(\\hat{\\beta}_1) = \\frac{\\sum x_i^2 \\sigma_i^2}{(\\sum x_i^2)^2}\\)，不再达到最小方差，失去 **BLUE** 地位。

  - *（三）标准误有偏，t/F 检验与置信区间失效*
    - 软件仍按同方差公式计算标准误 \\(SE\\)（注意：未必一定高估，也可能低估！），导致 **t检验**、**F检验** 和置信区间失真。

  - *（四）预测精度下降*
    - 基于错误方差构造的预测区间宽度失真，预测可靠性降低。`},{id:35,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.1",sectionTitle:"第一节 异方差来源、后果与检验方法",title:"图示法、Spearman 等级相关检验与 G-Q 检验 (§5.1)",points:4,isCore:!0,keywords:["图示法","斯皮尔曼等级相关检验","Spearman检验","戈德菲尔德-匡特检验","G-Q检验"],content:`- 根据第5章（§5.1，含白老师课堂重点 Spearman 检验），三种经典异方差检验法如下：	==4==

  - *（一）图示法*
    - 先做 OLS 求出残差，绘制 \\(e_i^2\\) 对 \\(X_i\\) 或 \\(\\hat{Y}_i\\) 的散点图；若呈现喇叭口或单调趋势则怀疑存在异方差。

  - *（二）斯皮尔曼等级相关检验（Spearman检验）*
    - 将残差绝对值 \\(|e_i|\\) 与 \\(X_i\\) 分别排序求等级差 \\(d_i\\)，不要求正态分布：
    $$r_s = 1 - \\frac{6\\sum d_i^2}{n(n^2-1)}, \\qquad t = \\frac{r_s\\sqrt{n-2}}{\\sqrt{1-r_s^2}} \\sim t(n-2)$$
    - 若 \\(|t| > t_{\\alpha/2}(n-2)\\)，拒绝同方差原假设。

  - *（三）戈德菲尔德-匡特检验（G-Q检验）*
    - 按 \\(X\\) 从小到大排序，剔除中间约 \\(1/4\\)（\\(c\\) 个）样本，前后两段分别 OLS 得 \\(RSS_1, RSS_2\\)。
    - 构造 \\(F = \\frac{RSS_{\\text{大}}}{RSS_{\\text{小}}} \\sim F\\left(\\frac{n-c}{2}-k-1,\\; \\frac{n-c}{2}-k-1\\right)\\)，适合单调递增/递减异方差。

  - *（四）G-Q 检验注意点*
    - 需事先知道导致异方差的变量并排序；去掉中间样本是为了放大前后两组方差差异。`},{id:36,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.1",sectionTitle:"第一节 异方差来源、后果与检验方法",title:"怀特（White）检验与戈里瑟（Glejser）检验 (§5.1)",points:3,isCore:!0,keywords:["怀特检验","White检验","戈里瑟检验","Glejser检验","辅助回归"],content:`- 根据第5章（§5.1），现代最常用的两种异方差辅助回归检验法：	==3==

  - *（一）怀特（White）检验步骤*
    - ① 对原模型 OLS 得残差平方 \\(e_i^2\\)；
    - ② 以 \\(e_i^2\\) 对原解释变量、平方项及两两交叉项做**辅助回归**，得 \\(R^2\\)；
    - ③ 大样本下构造统计量 \\(nR^2 \\sim \\chi^2(p)\\)（\\(p\\) 为辅助回归不含截距的解释变量个数）。若 \\(nR^2 > \\chi^2_\\alpha(p)\\) 则存在异方差。

  - *（二）White 检验优势*
    - 无需事先假定异方差的具体函数形式，适用面最广（EViews 直接提供菜单检验）。

  - *（三）戈里瑟（Glejser）检验*
    - 用残差绝对值 \\(|e_i|\\) 分别对 \\(X_i,\\; \\sqrt{X_i},\\; 1/X_i,\\; 1/\\sqrt{X_i}\\) 等回归，既可检验有无异方差，又能反推 \\(\\sigma_i\\) 的具体形式。`},{id:37,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.2",sectionTitle:"第二节 WLS、FGLS 与 White 稳健标准误",title:"【必考推导】加权最小二乘法（WLS）恢复同方差证明 (§5.2)",points:4,isCore:!0,keywords:["加权最小二乘法","WLS","同方差性","广义最小二乘法","GLS"],content:`- 根据第5章（§5.2，2022–2023 选择真题），WLS 的核心思想是给波动大的样本降权、波动小的样本加权：	==4==

  - *（一）模型变换（权重 \\(w_i = 1/\\sigma_i\\)）*
    - 已知 \\(\\operatorname{Var}(u_i) = \\sigma_i^2\\)，在原模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 两边同除以 \\(\\sigma_i\\)：
    $$\\frac{Y_i}{\\sigma_i} = \\beta_0 \\frac{1}{\\sigma_i} + \\beta_1 \\frac{X_i}{\\sigma_i} + \\frac{u_i}{\\sigma_i}$$

  - *（二）证明新误差项满足同方差性*
    - 记 \\(u_i^* = \\frac{u_i}{\\sigma_i}\\)，则：
    $$\\begin{aligned} \\operatorname{Var}(u_i^*) &= \\operatorname{Var}\\left(\\frac{u_i}{\\sigma_i}\\right) = \\frac{1}{\\sigma_i^2}\\operatorname{Var}(u_i) \\\\ &= \\frac{\\sigma_i^2}{\\sigma_i^2} = 1 = \\text{常数} \\end{aligned}$$

  - *（三）常见特例权重速记（考场秒选）*
    - 若 \\(\\sigma_i^2 = \\sigma^2 X_i^2\\)，两边同除 \\(X_i\\)（权重 \\(w_i = 1/X_i\\)）；
    - 若 \\(\\sigma_i^2 = \\sigma^2 X_i\\) 或 \\(\\sigma^2 f(X_i)\\)，两边同除 \\(\\sqrt{X_i}\\) 或 \\(\\sqrt{f(X_i)}\\)。

  - *（四）恢复 BLUE 性质*
    - 对变换后的模型执行 OLS（即 **WLS**，属于 **GLS** 的特例），估计量重新满足 **BLUE**。`},{id:38,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.2",sectionTitle:"第二节 WLS、FGLS 与 White 稳健标准误",title:"可行广义最小二乘法（FGLS）与对数变换法 (§5.2)",points:4,isCore:!1,keywords:["可行广义最小二乘法","FGLS","对数变换","加权最小二乘法"],content:`- 根据第5章（§5.2），现实中 \\(\\sigma_i^2\\) 往往未知，需借助以下两类实用手段处理异方差：	==4==

  - *（一）可行广义最小二乘法（FGLS）思路*
    - ① 先用 OLS 估计原模型得残差 \\(e_i\\)；② 对 \\(\\ln(e_i^2)\\) 做辅助回归估计出 \\(\\hat{\\sigma}_i^2\\)；③ 以 \\(w_i = 1/\\hat{\\sigma}_i\\) 做加权最小二乘回归。

  - *（二）FGLS 的统计性质*
    - 因权重由样本估计而来，FGLS 小样本未必无偏，但在**大样本下具有一致性与渐近有效性**。

  - *（三）对数变换法（模型重设定）*
    - 将原始水平值改为自然对数（如双对数模型），能大幅压缩极值差异（例如从万元量级压缩到个位数），常能直接消除异方差。

  - *（四）先排查找形式再加权*
    - 实证中应先检查是否因遗漏重要变量或函数形式不当引发“假异方差”，修正模型后再决定是否加权。`},{id:39,chapterId:5,chapterTitle:"第五章 异方差性",sectionId:"5.2",sectionTitle:"第二节 WLS、FGLS 与 White 稳健标准误",title:"White 异方差稳健标准误的原理与适用场景 (§5.2)",points:3,isCore:!0,keywords:["White稳健标准误","稳健标准误","异方差性","t检验"],content:`- 根据第5章（§5.2），现代实证论文和 EViews 中处理异方差最常用的方法是 **White稳健标准误**：	==3==

  - *（一）核心原理*
    - 不改动 OLS 回归系数本身（因为原系数已经无偏且一致），只用考虑了异方差结构的“三明治公式”重新计算标准误。

  - *（二）矫正前后对比*
    - 回归系数、\\(R^2\\)、\\(\\bar{R}^2\\)、残差平方和 \\(RSS\\) 全部保持**不变**；
    - 发生变化的是标准误 \\(SE\\)、**t检验** 统计量、「Prob.」 与置信区间（使其在大样本下恢复有效）。

  - *（三）优点与局限*
    - 优点：无需事先知道异方差的具体形式，不易因误设权重导致新偏误；局限：依赖**大样本**，且未提高估计效率（非最小方差）。`},{id:40,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.1",sectionTitle:"第一节 自相关来源、后果与 DW/BG 检验",title:"序列相关性（自相关）的定义、AR(1) 与五大成因 (§6.1)",points:3,isCore:!0,keywords:["序列相关性","自相关","一阶自回归","AR(1)","正自相关","负自相关"],content:`- 根据第6章（§6.1），序列相关主要出现在**时间序列数据**中：	==3==

  - *（一）定义与最常见形式*
    - 不同时期的随机误差项彼此相关：\\(\\operatorname{Cov}(u_t, u_s) \\neq 0\\)（\\(t \\neq s\\)）。
    - 最经典为**一阶自回归 AR(1)**：$$u_t = \\rho u_{t-1} + v_t, \\qquad |\\rho| < 1$$
    - 其中 \\(v_t\\) 为**白噪声**；\\(\\rho > 0\\) 为**正自相关**（最常见），\\(\\rho < 0\\) 为**负自相关**。

  - *（二）经济与模型设定成因（1–3）*
    - ① 经济系统的**惯性**（GDP、物价具有黏性，今年危机明年还在疼）；② 遗漏随时间持续变化的重要变量；③ 函数形式设定偏误（用直线硬拟合曲线）。

  - *（三）周期与数据成因（4–5）*
    - ④ **蛛网现象**（农产品价格与产量交替波动易引发负自相关）；⑤ 对时间序列进行插值、平滑等数据处理。`},{id:41,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.1",sectionTitle:"第一节 自相关来源、后果与 DW/BG 检验",title:"自相关性对 OLS 估计量与统计检验的后果 (§6.1)",points:4,isCore:!0,keywords:["自相关","正自相关","无偏性","t检验","F检验"],content:`- 根据第6章（§6.1），自相关不会破坏无偏性，但会严重扭曲显著性检验：	==4==

  - *（一）仍线性、无偏，但非有效*
    - 只要外生性 \\(E(u_t\\mid X)=0\\) 成立，OLS 仍无偏；但因违反无自相关假定，失去最小方差（非 BLUE）。

  - *（二）正自相关下的致命误判*
    - 在最常见的**正自相关（\\(\\rho > 0\\)）**下，常规 OLS 公式会**严重低估**干扰项方差 \\(\\sigma^2\\)。
    - 这导致标准误偏小、**t值虚高**，极易把无关变量误判为显著（增大犯第一类错误概率）。

  - *（三）t/F 检验与置信区间失效*
    - 基于有偏方差算出的 **t检验**、**F检验** 和置信区间不再可信，且 \\(R^2\\) 可能虚高。

  - *（四）预测精度下降*
    - 若忽视自相关直接外推预测，预测误差方差增大，未利用前一期的已知冲击信息。`},{id:42,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.1",sectionTitle:"第一节 自相关来源、后果与 DW/BG 检验",title:"【必考推导】DW 统计量推导、ρ 近似与五区间判定 (§6.1)",points:4,isCore:!0,keywords:["德宾-沃森检验","DW检验","盲区","正自相关","负自相关"],content:`- 根据第6章（§6.1，2022–2023 选择与计算真题）：	==4==

  - *（一）DW 近似公式零跳步推导*
    - $$\\begin{aligned} DW &= \\frac{\\sum_{t=2}^n (e_t - e_{t-1})^2}{\\sum_{t=1}^n e_t^2} \\\\ &= \\frac{\\sum_{t=2}^n e_t^2 + \\sum_{t=2}^n e_{t-1}^2 - 2\\sum_{t=2}^n e_t e_{t-1}}{\\sum_{t=1}^n e_t^2} \\end{aligned}$$
    - 大样本下 \\(\\sum_{t=2}^n e_t^2 \\approx \\sum_{t=2}^n e_{t-1}^2 \\approx \\sum_{t=1}^n e_t^2\\)，代入 \\(\\hat{\\rho} = \\frac{\\sum e_t e_{t-1}}{\\sum e_t^2}\\) 得：
    $$DW \\approx 2(1 - \\hat{\\rho}) \\in [0,\\; 4] \\iff \\hat{\\rho} \\approx 1 - \\frac{DW}{2}$$

  - *（二）三个记忆锚点*
    - \\(\\hat{\\rho}=0 \\Rightarrow DW\\approx 2\\)（无自相关）；\\(\\hat{\\rho}=+1 \\Rightarrow DW\\approx 0\\)（完全正自相关）；\\(\\hat{\\rho}=-1 \\Rightarrow DW\\approx 4\\)（完全负自相关）。

  - *（三）五区间查表判定法（临界值 \\(d_L, d_U\\)）*
    - \\(0 \\le DW < d_L\\)：存在**正自相关**；\\(d_U < DW < 4 - d_U\\)：**无一阶自相关**；\\(4 - d_L < DW \\le 4\\)：存在**负自相关**。

  - *（四）两个无法判定的盲区*
    - \\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\) 为无法确定区间（**盲区**），落入其中时应改用 **BG检验**。`},{id:43,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.1",sectionTitle:"第一节 自相关来源、后果与 DW/BG 检验",title:"DW 检验四大局限性 & 高阶自相关 BG/LM 与 Durbin h 检验 (§6.1)",points:3,isCore:!0,keywords:["DW检验","BG检验","LM检验","Durbin h检验","盲区"],content:`- 根据第6章（§6.1，2019–2020 判断选择真题）：	==3==

  - *（一）DW 检验的四大局限（适用条件）*
    - ① 存在两个无法判定的**盲区**；② **只能检验一阶自相关**；
    - ③ 原模型**必须包含截距项**且样本连续无缺失；④ **解释变量不能含因变量滞后项 \\(Y_{t-1}\\)**（否则 DW 偏向 2 掩盖自相关）。

  - *（二）BG / LM 检验（高阶通杀）*
    - 用残差 \\(e_t\\) 对原解释变量及滞后残差 \\(e_{t-1}, \\dots, e_{t-p}\\) 做辅助回归，构造：
    $$LM = (n - p)R^2 \\sim \\chi^2(p)$$
    - 可检验任意 \\(p\\) 阶自相关，且允许模型包含 \\(Y_{t-1}\\)。

  - *（三）Durbin h 检验*
    - 当模型含 \\(Y_{t-1}\\) 且检验一阶自相关时，可改用 **Durbin h检验**（渐近服从标准正态分布 \\(N(0,1)\\)）。`},{id:44,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.2",sectionTitle:"第二节 广义差分、C-O 迭代与 HAC 矫正",title:"【必考推导】广义差分法（GLS）消除 AR(1) 自相关 (§6.2)",points:4,isCore:!0,keywords:["广义差分法","一阶差分法","白噪声","广义最小二乘法"],content:`- 根据第6章（§6.2，2022–2023 填空选择真题），设 \\(u_t = \\rho u_{t-1} + v_t\\)（\\(v_t\\) 为白噪声）：	==4==

  - *（一）滞后乘 ρ*
    - 原方程：\\(Y_t = \\beta_0 + \\beta_1 X_t + u_t\\)；滞后一期并同乘 \\(\\rho\\)：\\(\\rho Y_{t-1} = \\rho\\beta_0 + \\rho\\beta_1 X_{t-1} + \\rho u_{t-1}\\)。

  - *（二）两式相减消除自相关*
    - $$\\begin{aligned} (Y_t - \\rho Y_{t-1}) &= \\beta_0(1 - \\rho) + \\beta_1(X_t - \\rho X_{t-1}) \\\\ &\\quad + \\underbrace{(u_t - \\rho u_{t-1})}_{v_t} \\end{aligned}$$

  - *（三）新模型与参数恢复*
    - 令 \\(Y_t^* = Y_t - \\rho Y_{t-1},\\; X_t^* = X_t - \\rho X_{t-1}\\)，新误差 \\(v_t\\) 无自相关，跑 OLS 即恢复 BLUE（样本从 \\(t=2\\) 开始，损失 1 个样本；首期可做普莱斯-温斯滕变换保留）。

  - *（四）特例：一阶差分法*
    - 当 \\(\\rho \\approx 1\\)（即 \\(DW \\approx 0\\)）时，直接取 \\(\\Delta Y_t = \\beta_1 \\Delta X_t + v_t\\)，常用于消除随机游走与强正自相关。`},{id:45,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.2",sectionTitle:"第二节 广义差分、C-O 迭代与 HAC 矫正",title:"未知自相关系数 ρ 的估计与科克伦-奥科特迭代法 (§6.2)",points:3,isCore:!1,keywords:["科克伦-奥科特迭代法","C-O迭代法","广义差分法","DW检验"],content:`- 根据第6章（§6.2），实际建模中 \\(\\rho\\) 未知，常用以下 3 种估计手段：	==3==

  - *（一）DW 统计量近似法（考场最常用）*
    - 由 \\(\\hat{\\rho} \\approx 1 - \\frac{DW}{2}\\) 快速算出；如 2022–2023 选择真题中 \\(DW=0.74 \\Rightarrow \\hat{\\rho} = 1 - 0.37 = 0.63\\)。

  - *（二）残差回归一步法*
    - 先 OLS 得残差 \\(e_t\\)，再跑无截距回归 \\(e_t = \\rho e_{t-1} + v_t\\) 估计出 \\(\\hat{\\rho}\\)（如 2022–2023 交通事故图 2）。

  - *（三）科克伦-奥科特迭代法（C-O迭代法）*
    - 反复执行“用 \\(\\hat{\\rho}\\) 做广义差分得新系数 → 算原方程新残差 → 重估 \\(\\hat{\\rho}\\)”，直至相邻两轮 \\(\\hat{\\rho}\\) 变化小于给定阈值收敛。`},{id:46,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",sectionId:"6.2",sectionTitle:"第二节 广义差分、C-O 迭代与 HAC 矫正",title:"HAC（Newey-West）稳健标准误矫正与结果解读 (§6.2)",points:4,isCore:!0,keywords:["HAC稳健标准误","Newey-West","自相关","异方差性","t检验"],content:`- 根据第6章（§6.2，2022–2023 期末压轴第 7 题）：	==4==

  - *（一）含义与核心优势*
    - HAC = 异方差与自相关一致协方差估计（Heteroskedasticity and Autocorrelation Consistent），又称 **Newey-West** 方法。
    - 可在不改动回归模型设定的前提下，同时修正**异方差性**和**自相关**造成的标准误偏误。

  - *（二）矫正后保持不变的指标*
    - OLS 参数估计值（系数）、\\(R^2\\)、\\(\\bar{R}^2\\)、残差平方和 \\(RSS\\)、「S.E. of regression」、普通 「F-statistic」、AIC/SC 与 **DW统计量** 均**完全不变**！

  - *（三）矫正后发生变化的指标*
    - 各参数的**标准误 「Std. Error」**、「t-Statistic」、「Prob.」 得到修正，并在表格底部新增稳健的 **「Wald F-statistic」** 与对应 p 值。

  - *（四）实操注意*
    - 在 EViews 10 方程估计弹窗 「Options -> Coefficient covariance matrix」 中选择 「HAC (Newey-West)」；大样本下有效。`},{id:47,chapterId:7,chapterTitle:"第七章 多重共线性",sectionId:"7.1",sectionTitle:"第一节 产生原因、OLS 后果与 VIF 诊断",title:"完全 vs 不完全多重共线性的定义与产生原因 (§7.1)",points:3,isCore:!0,keywords:["多重共线性","完全多重共线性","不完全多重共线性","满列秩"],content:`- 根据第7章（§7.1，2019–2020 与 2022–2023 判断选择真题）：	==3==

  - *（一）完全多重共线性（精确线性相关）*
    - 存在不全为零的常数使得 \\(c_1 X_{1i} + \\dots + c_k X_{ki} = 0\\)（无随机项！如同时放入摄氏温度与华氏温度）。
    - 设计矩阵不满列秩（\\(\\operatorname{rank}(\\mathbf{X}) < k+1\\)），\\((\\mathbf{X}'\\mathbf{X})^{-1}\\) 不存在，**参数根本无法求解**。

  - *（二）不完全多重共线性（近似线性相关）*
    - 满足 \\(c_1 X_{1i} + \\dots + c_k X_{ki} + v_i = 0\\)（含随机项 \\(v_i\\)），解释变量高度同步变动（如化肥与农药）。

  - *（三）常见产生原因*
    - ① 经济变量普遍具有共同时间趋势；② 模型引入过多滞后变量（如 \\(X_t, X_{t-1}, X_{t-2}\\)）；③ 样本数据受限或同类指标重复放入；④ 虚拟变量误设陷阱。`},{id:48,chapterId:7,chapterTitle:"第七章 多重共线性",sectionId:"7.1",sectionTitle:"第一节 产生原因、OLS 后果与 VIF 诊断",title:"【最高频易错】不完全多重共线性下 OLS 仍是 BLUE 吗？(§7.1)",points:4,isCore:!0,keywords:["多重共线性","BLUE","方差膨胀因子","VIF","t检验"],content:`- 根据第7章（§7.1，2019–2020 选择真题与第 15 周重点）：	==4==

  - *（一）核心结论：仍然是 BLUE*
    - 不完全多重共线性**不违背古典假定**！OLS 估计量仍保持线性、**无偏性**与相对其他线性无偏估计量的最小方差（**BLUE**）。

  - *（二）为什么实际中依然“很难用”*
    - 虽然相对最小，但**绝对方差急剧膨胀**！以二元回归为例：
    $$\\operatorname{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{\\sum x_{1i}^2(1 - r_{12}^2)} = \\frac{\\sigma^2}{\\sum x_{1i}^2} \\cdot VIF_1$$

  - *（三）典型“发病症状”*
    - 整体 \\(R^2\\) 极高、**F检验** 高度显著，但单个解释变量的 **t检验大多不显著**；
    - 系数符号反常（违背经济常识），增删少数样本参数剧烈波动。

  - *（四）预测功能辨析*
    - 若仅用于样本内/相同共线结构下的总体预测，模型预测结果**依然有意义**（单变量归因则失灵）。`},{id:49,chapterId:7,chapterTitle:"第七章 多重共线性",sectionId:"7.1",sectionTitle:"第一节 产生原因、OLS 后果与 VIF 诊断",title:"多重共线性的四大诊断方法与 VIF 计算 (§7.1)",points:4,isCore:!0,keywords:["方差膨胀因子","VIF","辅助回归","多重共线性"],content:`- 根据第7章（§7.1，2019–2020 填空与 2022–2023 选择真题）：	==4==

  - *（一）综合症状观察法*
    - 看到“高 \\(R^2\\)、显著 \\(F\\) 与绝大多数不显著 \\(t\\) 并存”，或系数正负号明显违背经济理论时，应立刻怀疑多重共线性。

  - *（二）简单相关系数矩阵*
    - 若两两解释变量相关系数 \\(|r_{ij}| > 0.8\\) 提示共线风险；但该方法**漏检三个及以上变量的组合共线性**。

  - *（三）方差膨胀因子（VIF）——最核心定量指标*
    - 将 \\(X_j\\) 对其余解释变量做**辅助回归**得可决系数 \\(R_j^2\\)：
    $$VIF_j = \\frac{1}{1 - R_j^2}$$
    - 经验警戒线：**\\(VIF_j \\ge 10\\)**（即 \\(R_j^2 \\ge 0.9\\)）判定存在严重多重共线性（如 \\(R_j^2=0.99 \\Rightarrow VIF=100\\)，标准误放大 10 倍）。

  - *（四）辅助回归 F 检验与特征值法*
    - 检验每个辅助回归的 \\(F\\) 统计量是否显著，或计算 \\(\\mathbf{X}'\\mathbf{X}\\) 的条件数。`},{id:50,chapterId:7,chapterTitle:"第七章 多重共线性",sectionId:"7.2",sectionTitle:"第二节 缓解与修正多重共线性的方法",title:"缓解与修正多重共线性的 6 大实操方法 (§7.2)",points:4,isCore:!0,keywords:["剔除变量","增大样本容量","先验信息","逐步回归","岭回归"],content:`- 根据第7章（§7.2，高频简答），记住以下 6 大常用修正策略：	==4==

  - *（一）剔除变量与逐步回归*
    - **剔除变量**：删去次要或与其他变量高度共线的解释变量（但需警惕引发**遗漏重要变量**偏误！）。
    - **逐步回归**：按贡献度逐步引入与剔除变量，保留显著核心解释变量。

  - *（二）补充信息*
    - **增大样本容量**：增加 \\(n\\) 能增大 \\(\\sum x_j^2\\)，有效降低估计方差。
    - 利用**先验信息**：借助经济理论或截面-时序数据结合，先单独确定某个参数的取值（如规模报酬不变约束）。

  - *（三）变量变换与有偏估计*
    - 变量变换：对共同增长的时序变量取**一阶差分**或转化为**人均比率**；
    - 采用**岭回归**（Ridge）或主成分回归，牺牲极小无偏性换取方差大幅下降。

  - *（四）何种情况下“可以不处理”*
    - 若模型**仅用于预测**且预测期内解释变量之间的共线关系保持不变，可不处理。`},{id:51,chapterId:7,chapterTitle:"第七章 多重共线性",sectionId:"7.2",sectionTitle:"第二节 缓解与修正多重共线性的方法",title:"剔除共线变量时的“两难权衡”与防范遗漏偏误 (§7.2)",points:3,isCore:!1,keywords:["剔除变量","遗漏重要变量","多重共线性","内生性"],content:`- 根据第7章（§7.2），修正多重共线性不能“无脑删变量”：	==3==

  - *（一）方差与偏误的权衡*
    - 保留高度共线变量：系数**无偏但方差大**（不精确）；
    - 强行删除真实相关的重要变量：方差虽变小，但会导致严重**遗漏重要变量偏误**（估计量有偏且不一致！）。

  - *（二）正确决策顺序*
    - 先检查理论重要性：若是核心研究变量，优先采用增大样本、差分/比率变换或先验信息，而非直接删除。

  - *（三）判别辅助准则*
    - 若剔除某变量后，其余核心系数符号恢复合理、\\(\\bar{R}^2\\) 上升且 AIC/SC 下降，则支持剔除；否则应保留。`},{id:52,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.1",sectionTitle:"第一节 随机解释变量、内生性与 IV/2SLS",title:"随机解释变量的三种情形与内生性三大来源 (§8.1)",points:3,isCore:!0,keywords:["随机解释变量","内生性","遗漏重要变量","测量误差","双向因果"],content:`- 根据第8章（§8.1），放宽“解释变量非随机”假定后会出现三类情形：	==3==

  - *（一）三种相关性情形对比*
    - ① \\(X\\) 与 \\(u\\) **相互独立**：OLS 仍无偏、一致、渐近有效；
    - ② \\(X\\) 与 \\(u\\) **同期不相关、异期相关**（如无自相关 AR 模型中的 \\(Y_{t-1}\\)）：OLS 小样本有偏，但大样本**一致**；
    - ③ \\(X\\) 与 \\(u\\) **同期相关（内生性，\\(\\operatorname{Cov}(X,u)\\neq 0\\)）**：OLS **既非无偏，也非一致**！

  - *（二）内生性三大来源（必背）*
    - ① **遗漏重要变量**（如教育回报方程漏掉个人天赋，天赋同时影响学历与工资）；
    - ② 解释变量存在**测量误差**（会引起衰减偏误）；
    - ③ **双向因果（联立性偏误）**（如价格与供求相互决定）。

  - *（三）为什么它是四大违背假定中最严重的*
    - 异方差、自相关、共线性下 OLS 均仍无偏/一致，唯独**内生性**让样本量 \\(n\\to\\infty\\) 也算不准真值。`},{id:53,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.1",sectionTitle:"第一节 随机解释变量、内生性与 IV/2SLS",title:"【必考证明】内生性下 OLS 为什么不一致？(§8.1)",points:4,isCore:!0,keywords:["内生性","一致性","依概率收敛","OLS"],content:`- 根据第8章（§8.1），用概率极限 \\(\\operatorname{plim}\\) 证明大样本下 OLS 仍会算错：	==4==

  - *（一）什么是一致性*
    - \\(\\operatorname{plim}_{n\\to\\infty} \\hat{\\beta}_1 = \\beta_1\\) 表示样本越多越逼近真值；否则哪怕普查全人类结果也是错的。

  - *（二）将真实模型代入一元 OLS 公式*
    - 由 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 得离差形式 \\(y_i = \\beta_1 x_i + (u_i - \\bar{u})\\)，代入斜率公式：
    $$\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\beta_1 + \\frac{\\sum x_i u_i}{\\sum x_i^2}$$

  - *（三）分子分母同除 n 并取概率极限*
    - 由大数定律，样本协方差收敛于总体协方差、样本方差收敛于总体方差：
    $$\\begin{aligned} \\operatorname{plim}_{n\\to\\infty} \\hat{\\beta}_1 &= \\beta_1 + \\frac{\\operatorname{plim}\\left(\\frac{1}{n}\\sum x_i u_i\\right)}{\\operatorname{plim}\\left(\\frac{1}{n}\\sum x_i^2\\right)} \\\\ &= \\beta_1 + \\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)} \\end{aligned}$$

  - *（四）得出结论*
    - 只要存在**内生性** \\(\\operatorname{Cov}(X, u) \\neq 0\\)，右侧偏误项永不归零，故 \\(\\operatorname{plim}\\hat{\\beta}_1 \\neq \\beta_1\\)，**OLS 不一致证毕**。`},{id:54,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.1",sectionTitle:"第一节 随机解释变量、内生性与 IV/2SLS",title:"【必考证明】工具变量法（IV）两大铁律与一致性证明 (§8.1)",points:4,isCore:!0,keywords:["工具变量法","IV","相关性","排他性","一致性"],content:`- 根据第8章（§8.1，2019–2020 填空与选择真题），找干净“替身” \\(Z\\) 替代内生变量 \\(X\\)：	==4==

  - *（一）工具变量 Z 必须满足的两大铁律*
    - ① **相关性**：\\(\\operatorname{Cov}(Z, X) \\neq 0\\)（\\(Z\\) 必须高度解释 \\(X\\)，防弱工具变量）；
    - ② **外生性（排他性）**：\\(\\operatorname{Cov}(Z, u) = 0\\)（\\(Z\\) 只通过 \\(X\\) 影响 \\(Y\\)，与干扰项无关）。
    - （注意：工具变量**可以是随机变量**！真题常把“不能是随机变量”设成错项。）

  - *（二）IV 估计量表达式*
    - 矩阵形式：\\(\\hat{\\boldsymbol{\\beta}}_{IV} = (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'\\mathbf{Y}\\)；一元形式：\\(\\hat{\\beta}_{1,IV} = \\frac{\\sum z_i y_i}{\\sum z_i x_i}\\)。

  - *（三）一致性完整证明*
    - 代入 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\) 并整理：
    $$\\begin{aligned} \\hat{\\boldsymbol{\\beta}}_{IV} &= (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'(\\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}) \\\\ &= \\boldsymbol{\\beta} + \\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{X}\\right)^{-1}\\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{u}\\right) \\end{aligned}$$
    - 取概率极限：由相关性 \\(\\operatorname{plim}(\\frac{1}{n}\\mathbf{Z}'\\mathbf{X}) = \\Sigma_{ZX}\\) 非奇异，由排他性 \\(\\operatorname{plim}(\\frac{1}{n}\\mathbf{Z}'\\mathbf{u}) = \\mathbf{0}\\)。

  - *（四）结论*
    - \\(\\operatorname{plim}\\hat{\\boldsymbol{\\beta}}_{IV} = \\boldsymbol{\\beta} + \\Sigma_{ZX}^{-1}\\cdot \\mathbf{0} = \\boldsymbol{\\beta}\\)，**IV 估计量大样本一致证毕**。`},{id:55,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.1",sectionTitle:"第一节 随机解释变量、内生性与 IV/2SLS",title:"二阶段最小二乘法（2SLS）与 Hausman 内生性检验 (§8.1)",points:3,isCore:!0,keywords:["二阶段最小二乘法","2SLS","过度识别","Hausman检验","工具变量法"],content:`- 根据第8章（§8.1），当工具变量个数大于内生解释变量个数（**过度识别**）时使用 **2SLS**：	==3==

  - *（一）2SLS 两步操作流程*
    - **第一阶段**：用内生变量 \\(X\\) 对所有外生变量和工具变量 \\(Z\\) 做 OLS，分离出干净的拟合值 \\(\\hat{X}\\)（剔除与 \\(u\\) 相关的内生噪音）。
    - **第二阶段**：用 \\(\\hat{X}\\) 替换原方程中的 \\(X\\) 再做 OLS，得到一致的参数估计量（注意标准误须按软件 2SLS 公式矫正）。

  - *（二）Hausman 内生性检验*
    - 原假设 \\(H_0: X\\) 为外生变量（OLS 与 IV 均一致，优先选更有效的 OLS）；
    - 若拒绝 \\(H_0\\)，说明存在显著**内生性**，必须使用 **IV / 2SLS**。

  - *（三）工具变量有效性配套检验*
    - 第一阶段 \\(F > 10\\) 排查弱工具变量；过度识别时用 Sargan / Hansen J 检验验证工具变量整体外生性。`},{id:56,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.2",sectionTitle:"第二节 滞后变量模型与 Koyck 变换",title:"滞后变量模型分类与三大乘数含义 (§8.2)",points:4,isCore:!0,keywords:["滞后变量模型","分布滞后模型","自回归模型","短期乘数","长期乘数"],content:`- 根据第8章（§8.2），经济政策效应往往跨越多个时期（如今年降息、明后年投资才爆发）：	==4==

  - *（一）分布滞后模型（仅含 X 的滞后项）*
    - $$Y_t = \\alpha + \\beta_0 X_t + \\beta_1 X_{t-1} + \\beta_2 X_{t-2} + \\dots + u_t$$
    - 分为有限分布滞后（滞后阶数有限）与无限分布滞后（滞后阶数无穷）。

  - *（二）自回归模型（含因变量滞后项）*
    - 解释变量中包含被解释变量的滞后项（如 \\(Y_{t-1}\\)），形如 \\(Y_t = \\alpha + \\beta_0 X_t + \\lambda Y_{t-1} + u_t\\)。

  - *（三）三大乘数的经济含义*
    - **短期（即期）乘数**：\\(\\beta_0\\)（当期 \\(X_t\\) 变 1 单位，当期 \\(Y_t\\) 变多少）；
    - **动态（延迟）乘数**：\\(\\beta_i\\)（影响第 \\(t+i\\) 期多少）；
    - **长期（总）乘数**：\\(\\sum \\beta_i\\)（全部累积效应，Koyck 下等于 \\(\\frac{\\beta_0}{1-\\lambda}\\)）。

  - *（四）直接估计分布滞后模型的困难*
    - 自由度耗竭、滞后项高度共线性、未知最大滞后阶数，因而常需借助 **Koyck变换** 或 **阿尔蒙多项式法**。`},{id:57,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.2",sectionTitle:"第二节 滞后变量模型与 Koyck 变换",title:"【必考推导】科伊克（Koyck）变换与新误差项两大难题 (§8.2)",points:4,isCore:!0,keywords:["科伊克变换","Koyck变换","分布滞后模型","自相关","内生性"],content:`- 根据第8章（§8.2，必考推导与高频简答），假定滞后权重按等比衰减 \\(\\beta_i = \\beta_0 \\lambda^i\\)（\\(0 < \\lambda < 1\\)）：	==4==

  - *（一）写原方程与滞后乘 λ 方程*
    - ①：\\(Y_t = \\alpha + \\beta_0 X_t + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + u_t\\)
    - ②：\\(\\lambda Y_{t-1} = \\alpha\\lambda + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1}\\)

  - *（二）① − ② 错位相减消去无穷项*
    - $$Y_t - \\lambda Y_{t-1} = \\alpha(1-\\lambda) + \\beta_0 X_t + (u_t - \\lambda u_{t-1})$$

  - *（三）移项得最终自回归模型*
    - $$Y_t = \\alpha(1-\\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t, \\qquad v_t = u_t - \\lambda u_{t-1}$$

  - *（四）新误差项 \\(v_t\\) 引发的两大难题与解法*
    - ① 存在一阶 MA(1) **自相关**（含 \\(u_t\\) 与 \\(u_{t-1}\\)）；② 与 \\(Y_{t-1}\\) 同期相关（**内生性**！）。
    - 因此直接 OLS **有偏且不一致**、不能用 DW 检验；须改用**工具变量法**（如以 \\(X_{t-1}\\) 作 \\(Y_{t-1}\\) 的工具变量）。`},{id:58,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.2",sectionTitle:"第二节 滞后变量模型与 Koyck 变换",title:"自适应预期、局部调整、Almon 多项式与 Granger 因果 (§8.2)",points:3,isCore:!1,keywords:["自适应预期模型","局部调整模型","阿尔蒙多项式法","格兰杰因果检验"],content:`- 根据第8章（§8.2），滞后变量模型的四大重要延伸：	==3==

  - *（一）自适应预期 vs 局部调整模型*
    - 两者都能化为含 \\(Y_{t-1}\\) 的自回归模型；区别在于**局部调整模型**的误差项不发生差分转换、无固有自相关，若原误差白噪声则 OLS 小样本有偏但大样本一致。

  - *（二）阿尔蒙（Almon）多项式法*
    - 针对**有限分布滞后**模型，将滞后系数 \\(\\beta_i\\) 近似为关于滞后阶数 \\(i\\) 的低阶多项式，大幅减少待估参数并缓解多重共线性。

  - *（三）格兰杰（Granger）因果检验*
    - 检验的是统计意义上的“**领先预测能力**”（加入 \\(X\\) 的滞后项能否显著提高对 \\(Y\\) 的预测精度），不等同于哲学上的绝对因果关系；要求变量平稳。`},{id:59,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.3",sectionTitle:"第三节 虚拟变量设定、陷阱与换基准组",title:"虚拟变量的引入方式：加法、乘法（交互项）与混合 (§8.3)",points:3,isCore:!0,keywords:["虚拟变量","加法引入","乘法引入","交互项","混合引入"],content:`- 根据第8章（§8.3，2019–2020 判断与案例压轴真题），虚拟变量 \\(D\\) 是只取 0 或 1 的人工变量：	==3==

  - *（一）加法引入（改变截距）*
    - \\(Y = \\beta_0 + \\beta_1 X + \\gamma D + u\\)：两条回归直线**平行**，\\(\\gamma\\) 表示 \\(D=1\\) 组相对 \\(D=0\\) 组的截距差值。

  - *（二）乘法引入（改变斜率）*
    - \\(Y = \\beta_0 + \\beta_1 X + \\delta (D \\cdot X) + u\\)：两组截距相同但边际效应相差 \\(\\delta\\)（**交互项**系数）。

  - *（三）混合引入（截距斜率同时变）*
    - 同时加入 \\(\\gamma D\\) 与 \\(\\delta (D \\cdot X)\\)，等价于分组回归并可检验结构差异；如 2019–2020 工资案例用 「BLACK*FEMALE」 检验种族与性别交互影响。`},{id:60,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.3",sectionTitle:"第三节 虚拟变量设定、陷阱与换基准组",title:"【必考证明】“虚拟变量陷阱”与 m−1 条设定铁律 (§8.3)",points:4,isCore:!0,keywords:["虚拟变量陷阱","虚拟变量","基准组","完全多重共线性","满列秩"],content:`- 根据第8章（§8.3，2019–2020 与 2022–2023 高频真题）：	==4==

  - *（一）黄金设定铁律*
    - 若定性因素有 \\(m\\) 个互斥类别（如四季 \\(m=4\\)、月份 \\(m=12\\)），且模型**含截距项**，则最多只能引入 **\\(m - 1\\)** 个虚拟变量（个数与样本量无关！）。
    - 被省略的那一类作为**基准组**（参照组），其均值水平体现在截距项 \\(\\beta_0\\) 中。

  - *（二）矩阵不满秩证明（虚拟变量陷阱）*
    - 若保留截距项（\\(\\mathbf{X}\\) 第 1 列全为 1）又同时引入全部 \\(m\\) 个虚拟变量，因每个样本必且只属一类：
    $$D_{1i} + D_{2i} + \\dots + D_{mi} \\equiv 1$$

  - *（三）后果*
    - 设计矩阵第 1 列恰好等于后 \\(m\\) 列之和，\\(\\operatorname{rank}(\\mathbf{X}) < k+1\\)，触发**完全多重共线性**，\\((\\mathbf{X}'\\mathbf{X})^{-1}\\) 不可逆，OLS 无法唯一求解。

  - *（四）两种避坑写法*
    - ① **保留截距项** + 放 \\(m-1\\) 个虚拟变量（最常用）；② **去掉截距项** + 放全部 \\(m\\) 个虚拟变量。`},{id:61,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.3",sectionTitle:"第三节 虚拟变量设定、陷阱与换基准组",title:"虚拟变量“换基准组”系数换算万能法（2022–2023 考法）(§8.3)",points:4,isCore:!0,keywords:["换基准组","基准组","虚拟变量","参照组"],content:`- 根据第8章（§8.3，2022–2023 期末第 4 题必考套路），记住“**先算各组绝对高度，再减新基准组**”：	==4==

  - *（一）核心直觉（量身高比喻）*
    - 原模型以 A 组为地面（0 米），各组系数只是“比 A 高多少”。换 B 组做新地面后，每个人真实身高不变，只是全部改写为“比 B 高多少”。

  - *（二）万能三步换算公式*
    - 设原模型省去 A 组（截距 \\(\\hat{\\beta}_0\\)），现改为省去 B 组（新截距 \\(\\hat{\\alpha}_0\\)）：
    - ① **新截距** = B 组绝对高度 = \\(\\hat{\\alpha}_0 = \\hat{\\beta}_0 + \\hat{\\beta}_B\\)；
    - ② **任意其他组 C 新系数** = C 高度 − B 高度 = \\(\\hat{\\alpha}_C = \\hat{\\beta}_C - \\hat{\\beta}_B\\)；
    - ③ **定量变量斜率完全不变**（如失业率系数 \\(\\hat{\\alpha}_{UNEM} = \\hat{\\beta}_{UNEM}\\)）。

  - *（三）2022–2023 期末真题验算（1 月基准换 12 月基准）*
    - 已知 \\(\\hat{\\beta}_1 = 0.729122,\\; \\hat{\\beta}_{10(OCT)} = 0.114739,\\; \\hat{\\beta}_{12(DEC)} = 0.019150,\\; \\hat{\\beta}_{13(UNEM)} = 0.010225\\)：
    - \\(\\hat{\\alpha}_1 = 0.729122 + 0.019150 = 0.7483\\)；\\(\\hat{\\alpha}_{11(OCT)} = 0.114739 - 0.019150 = 0.0956\\)；\\(\\hat{\\alpha}_{13} = 0.0102\\)。

  - *（四）不变性质*
    - 换基准组不改变拟合值、残差、\\(R^2\\)、\\(\\bar{R}^2\\)、\\(F\\) 统计量及定量变量系数与标准误。`},{id:62,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.4",sectionTitle:"第四节 时间变量、平稳性、单位根与伪回归",title:"时间趋势项 t 的作用与“伪回归”现象 (§8.4)",points:3,isCore:!0,keywords:["时间趋势项","伪回归","时间序列数据","平稳性"],content:`- 根据第8章（§8.4），在**时间序列数据**回归中经常出现虚假高相关的陷阱：	==3==

  - *（一）什么是伪回归（Spurious Regression）*
    - 两个毫无因果关系的非平稳变量（如我国历年 GDP 与南极企鹅数量），只要随时间共同单调增长，直接 OLS 会得出极高 \\(R^2\\) 与极显著 \\(t\\) 值（常伴随 **DW 统计量远小于 R²** 警示）。

  - *（二）引入时间趋势项 \\(t = 1, 2, \\dots, T\\)*
    - 在模型中加入 \\(t\\)：\\(Y_t = \\beta_0 + \\beta_1 X_t + \\gamma t + u_t\\)。

  - *（三）两大工程作用*
    - ① 吸收技术进步、制度演进等随时间稳定演化的综合未观测因素；
    - ② 分离出变量之间的共同线性趋势，降低**伪回归**风险。`},{id:63,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.4",sectionTitle:"第四节 时间变量、平稳性、单位根与伪回归",title:"确定性趋势 vs 随机性趋势 & 平稳性定义 (§8.4)",points:4,isCore:!0,keywords:["确定性趋势","趋势平稳","随机性趋势","差分平稳","随机游走","平稳性"],content:`- 根据第8章（§8.4），区分两类趋势决定你该“加 \\(t\\)”还是“做差分”：	==4==

  - *（一）宽平稳（弱平稳）三条件*
    - 时间序列的均值常数、方差常数、自协方差仅取决于时间间隔 \\(k\\) 而与时点 \\(t\\) 无关。

  - *（二）确定性趋势（趋势平稳）*
    - 模型：\\(Y_t = \\alpha + \\beta t + u_t\\)（\\(u_t\\) 平稳）。冲击是暂时的，序列会回归趋势线。
    - **处理方法**：在回归中**引入时间趋势项 \\(t\\)（去趋势法）**。

  - *（三）随机性趋势（差分平稳 / 随机游走）*
    - 模型：\\(Y_t = Y_{t-1} + u_t\\)（含单位根）。每次冲击都会永久留下痕迹、方差随时间无限扩张。
    - **处理方法**：对变量做**一阶差分** \\(\\Delta Y_t = Y_t - Y_{t-1}\\) 消除非平稳性。

  - *（四）错用后果*
    - 若对随机游走仅加时间趋势项 \\(t\\)，无法消除非平稳性，依然可能产生伪回归！`},{id:64,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",sectionId:"8.4",sectionTitle:"第四节 时间变量、平稳性、单位根与伪回归",title:"单位根检验（ADF）、差分与协整概念入门 (§8.4)",points:3,isCore:!1,keywords:["单位根检验","ADF检验","协整","伪回归","平稳性"],content:`- 根据第8章（§8.4），实证检验时间序列平稳性与长期均衡的标准链路：	==3==

  - *（一）单位根检验（ADF检验）*
    - 原假设 \\(H_0\\)：序列存在单位根（**非平稳**）；备择假设 \\(H_1\\)：序列平稳。
    - 检验统计量低于临界值（或 p < 0.05）时拒绝 \\(H_0\\)，认定序列平稳；否则需差分后再检（一阶差分平稳记作 \\(I(1)\\)）。

  - *（二）协整（Cointegration）防丢信息*
    - 两个同阶非平稳序列（如都是 \\(I(1)\\)），若其某线性组合（回归残差）本身是**平稳**的 \\(I(0)\\)，则称二者存在**协整关系**（长期均衡），此时直接水平值回归**不是伪回归**！

  - *（三）判断口诀*
    - “先检平稳再回归，非平稳看协整；有协整谈长期均衡，无协整用差分建模。”`}];jt.length;jt.reduce((e,a)=>e+a.points,0);const Ce=jt,Le=[{id:1,chapterId:1,chapterTitle:"第一章 绪论",question:`某研究组拟分析“2010–2023 年全国 31 个省份的人均研发投入对专利申请量的影响”。请判断：
（1）该数据集属于哪一类样本数据？货币型研发投入应如何预处理？
（2）请完整列出建立该计量经济学模型的四大步骤与四大检验体系。`,points:4,keywords:["面板数据","可比性","经济意义检验","计量经济学检验"],answer:`- 根据第1章（§1.2），本题考察数据类型识别与经典建模闭环：	==4==

  - *（一）数据类型与货币数据预处理*
    - 该数据同时涵盖“31 个省份（截面维度）”和“2010–2023 年（时间维度）”，属于**面板数据**（Panel Data）。
    - 跨年份货币变量须按**可比性**原则，用 CPI 或价格指数平减为同一基期的不变价（剔除通货膨胀干扰）。

  - *（二）建模四大步骤*
    - 第 1 步：**理论模型设计**（依据经济学理论选变量、定函数形式与误差项假定）；
    - 第 2 步：**样本数据收集**（满足真实性、完整性、可比性、充分性）；
    - 第 3 步：**模型参数估计**（选用匹配的 OLS / GLS / IV / 面板估计方法）；
    - 第 4 步：**模型检验与实际应用**（结构分析、预测、政策评价、理论检验）。

  - *（三）四大检验体系（缺一不可）*
    - **经济意义检验**：核对系数正负号与大小是否符合研发促进创新的理论预期；
    - **统计学检验**：拟合优度（\\(R^2, \\bar{R}^2\\)）、单变量 **t检验** 与总体 **F检验**；
    - **计量经济学检验**：排查异方差、自相关、多重共线性与内生性；
    - **模型预测检验**：检验样本外推预测误差，避免过拟合。`},{id:2,chapterId:2,chapterTitle:"第二章 一元线性回归模型",question:`【手算 OLS 全流程】已知 5 个家庭的月收入 \\(X\\)（万元）与月消费 \\(Y\\)（万元）观测值：

| 样本编号 \\(i\\) | 1 | 2 | 3 | 4 | 5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 月收入 \\(X_i\\)（万元） | 1 | 2 | 3 | 4 | 5 |
| 月消费 \\(Y_i\\)（万元） | 0.9 | 1.5 | 2.2 | 2.7 | 3.7 |

请逐步手算：（1）均值与离差平方和/乘积和；（2）OLS 估计方程；（3）残差平方和 \\(RSS\\)、无偏方差估计 \\(\\hat{\\sigma}^2\\) 及可决系数 \\(R^2\\)。`,points:6,keywords:["普通最小二乘法","OLS","残差平方和","可决系数"],answer:`- 根据第2章（§2.3–§2.4），按“算均值 → 列离差 → 套公式”逐步手算：	==6==

  - *（一）计算均值与离差汇总*
    - \\(\\bar{X} = \\frac{1+2+3+4+5}{5} = 3\\)，\\(\\bar{Y} = \\frac{0.9+1.5+2.2+2.7+3.7}{5} = \\frac{11.0}{5} = 2.2\\)。
    - 离差 \\(x_i = X_i - 3\\)：\\(-2, -1, 0, 1, 2\\)，故 \\(\\sum x_i^2 = 4 + 1 + 0 + 1 + 4 = 10\\)。
    - 离差 \\(y_i = Y_i - 2.2\\)：\\(-1.3, -0.7, 0, 0.5, 1.5\\)。
    - 交叉乘积和：$$\\begin{aligned} \\sum x_i y_i &= (-2)(-1.3) + (-1)(-0.7) + 0 + (1)(0.5) + (2)(1.5) \\\\ &= 2.6 + 0.7 + 0 + 0.5 + 3.0 = 6.8 \\end{aligned}$$

  - *（二）求 OLS 参数与回归直线*
    - 斜率：$$\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{6.8}{10} = 0.68$$
    - 截距：$$\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X} = 2.2 - 0.68 \\times 3 = 0.16$$
    - 样本回归直线：\\(\\hat{Y}_i = 0.16 + 0.68 X_i\\)（边际消费倾向为 0.68，合理）。

  - *（三）求 TSS、ESS、RSS、σ̂² 与 R²*
    - 总平方和：\\(TSS = \\sum y_i^2 = 1.69 + 0.49 + 0 + 0.25 + 2.25 = 4.68\\)。
    - 回归平方和：\\(ESS = \\hat{\\beta}_1^2 \\sum x_i^2 = 0.68^2 \\times 10 = 4.624\\)。
    - **残差平方和**：\\(RSS = TSS - ESS = 4.68 - 4.624 = 0.056\\)。
    - 无偏误差方差：\\(\\hat{\\sigma}^2 = \\frac{RSS}{n - 2} = \\frac{0.056}{3} \\approx 0.0187\\)。
    - **可决系数**：$$R^2 = \\frac{ESS}{TSS} = \\frac{4.624}{4.68} \\approx 0.9880$$`},{id:3,chapterId:2,chapterTitle:"第二章 一元线性回归模型",question:"【必考证明】试在经典线性回归模型假定下，完整证明一元 OLS 斜率估计量 \\(\\hat{\\beta}_1\\) 的无偏性与最小方差性（即最佳线性无偏估计量 BLUE），并说明证明过程中每一步分别用到了哪条经典假定。",points:8,keywords:["高斯-马尔可夫定理","BLUE","零条件均值","同方差性","无自相关"],answer:`- 根据第2章（§2.3），引入确定性权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)（\\(\\sum k_i = 0,\\; \\sum k_i X_i = 1,\\; \\sum k_i^2 = \\frac{1}{\\sum x_i^2}\\)）：	==8==

  - *（一）线性性（用到：X 非随机、有变异性）*
    - \\(\\hat{\\beta}_1 = \\frac{\\sum x_i(Y_i - \\bar{Y})}{\\sum x_i^2} = \\sum k_i Y_i - \\bar{Y}\\sum k_i = \\sum k_i Y_i\\)，因 \\(k_i\\) 全为常数，故是 \\(Y_i\\) 的线性组合。

  - *（二）无偏性（用到：零条件均值 E(u|X)=0）*
    - 代入 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 得 \\(\\hat{\\beta}_1 = \\beta_0\\sum k_i + \\beta_1\\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i\\)。
    - 取条件期望：$$E(\\hat{\\beta}_1\\mid X) = \\beta_1 + \\sum k_i E(u_i\\mid X) = \\beta_1$$

  - *（三）方差公式（用到：同方差性 + 无自相关）*
    - 交叉项因无自相关归零，方差因同方差提出来：
    $$\\begin{aligned} \\operatorname{Var}(\\hat{\\beta}_1\\mid X) &= \\sum k_i^2 E(u_i^2\\mid X) + 2\\sum_{i<j} k_i k_j E(u_i u_j\\mid X) \\\\ &= \\sigma^2\\sum k_i^2 = \\frac{\\sigma^2}{\\sum x_i^2} \\end{aligned}$$

  - *（四）最小方差性（Best）*
    - 设任一竞争线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum c_i Y_i\\)，无偏性强制 \\(\\sum c_i = 0,\\; \\sum c_i X_i = 1\\)。
    - 令 \\(d_i = c_i - k_i\\)，则 \\(\\sum d_i = 0,\\; \\sum d_i X_i = 0\\)，于是 \\(\\sum k_i d_i = \\frac{1}{\\sum x_i^2}(\\sum X_i d_i - \\bar{X}\\sum d_i) = 0\\)。
    $$\\begin{aligned} \\operatorname{Var}(\\tilde{\\beta}_1) &= \\sigma^2\\sum (k_i + d_i)^2 = \\sigma^2\\sum k_i^2 + \\sigma^2\\sum d_i^2 \\\\ &= \\operatorname{Var}(\\hat{\\beta}_1) + \\sigma^2\\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1) \\end{aligned}$$
    - 当且仅当 \\(d_i \\equiv 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号，BLUE 证毕。`},{id:4,chapterId:3,chapterTitle:"第三章 多元线性回归模型",question:"【受约束 F 检验与规模报酬不变】用 \\(n=28\\) 个行业样本估计柯布-道格拉斯生产函数 \\(\\ln Y = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u\\)，无约束回归得 \\(RSS_U = 0.25\\)；施加规模报酬不变约束 \\(\\beta_1 + \\beta_2 = 1\\) 后回归得 \\(RSS_R = 0.30\\)。在 \\(\\alpha=0.05\\)（\\(F_{0.05}(1,25)=4.24\\)）下检验该行业是否规模报酬不变。",points:5,keywords:["受约束回归","规模报酬不变","F检验","自由度"],answer:`- 根据第3章（§3.5），按“写假设 → 找参数 → 算 F → 判结论”四步求解：	==5==

  - *（一）提出原假设与备择假设*
    - \\(H_0: \\beta_1 + \\beta_2 = 1\\)（规模报酬不变）；\\(H_1: \\beta_1 + \\beta_2 \\neq 1\\)。

  - *（二）确定受约束模型写法与自由度*
    - 将 \\(\\beta_2 = 1 - \\beta_1\\) 代入原方程，整理得受约束回归：
    $$\\ln(Y/L) = \\beta_0 + \\beta_1 \\ln(K/L) + u$$
    - 本题样本量 \\(n = 28\\)，原解释变量个数 \\(k = 2\\)，约束个数 \\(q = 1\\)，分母自由度 \\(n - k - 1 = 28 - 2 - 1 = 25\\)。

  - *（三）计算受约束 F 统计量*
    - $$\\begin{aligned} F &= \\frac{(RSS_R - RSS_U)/q}{RSS_U/(n - k - 1)} = \\frac{(0.30 - 0.25)/1}{0.25 / 25} \\\\ &= \\frac{0.05}{0.01} = 5.00 \\end{aligned}$$

  - *（四）结论*
    - 因 \\(F = 5.00 > F_{0.05}(1, 25) = 4.24\\)，在 5% 显著性水平下**拒绝原假设** \\(H_0\\)，说明该行业不满足规模报酬不变。`},{id:5,chapterId:3,chapterTitle:"第三章 多元线性回归模型",question:"【Chow 结构突变检验】研究我国某商品出口函数（\\(k=2\\)，含截距项）在加入 WTO 前后是否发生结构突变。总样本 \\(n=30\\)（前段 \\(n_1=14\\)，后段 \\(n_2=16\\)），合并回归 \\(RSS_R = 48.0\\)，前段 \\(RSS_1 = 16.0\\)，后段 \\(RSS_2 = 20.0\\)。已知 \\(F_{0.05}(3, 24) = 3.01\\)，试进行检验。",points:5,keywords:["邹氏检验","Chow检验","结构突变检验","F检验"],answer:`- 根据第3章（§3.5），Chow 检验本质上是参数全相等的**受约束回归** F 检验：	==5==

  - *（一）设定假设与计算无约束残差平方和*
    - \\(H_0\\)：加入 WTO 前后回归模型的截距与全部斜率均相等（结构稳定）。
    - 无约束残差平方和：\\(RSS_U = RSS_1 + RSS_2 = 16.0 + 20.0 = 36.0\\)。

  - *（二）确定分子与分母自由度*
    - 约束个数 \\(q = k + 1 = 2 + 1 = 3\\)；
    - 无约束自由度：\\(n - 2(k+1) = 30 - 2 \\times 3 = 24\\)（也等于 \\((14-3)+(16-3)=24\\)）。

  - *（三）计算 Chow F 统计量*
    - $$\\begin{aligned} F &= \\frac{(RSS_R - RSS_U)/(k+1)}{RSS_U/(n - 2k - 2)} = \\frac{(48.0 - 36.0)/3}{36.0 / 24} \\\\ &= \\frac{4.0}{1.5} \\approx 2.6667 \\end{aligned}$$

  - *（四）判定结论*
    - 因 \\(F = 2.6667 < F_{0.05}(3, 24) = 3.01\\)，在 5% 显著性水平下**不能拒绝原假设**，没有充分证据表明存在结构突变。`},{id:6,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",question:`【2019–2020 期末真题第 1 题】在工资调查（\\(n=9799\\)）中分别用 EViews 估计如下两个模型，完整回归报告见下方表格。
$$\\begin{aligned} wage_i &= \\beta_1 + \\beta_2 exper_i + u_{1i} \\quad (1) \\\\ wage_i &= \\alpha_1 + \\alpha_2 exper_i + \\alpha_3 exper_i^2 + u_{2i} \\quad (2) \\end{aligned}$$
请回答：
（1）两个模型都是线性回归模型吗？
（2）哪个拟合更好？
（3）计算 \\(exper\\) 系数的 95% 置信区间（\\(t_{0.975}(9796)=1.9602\\)，\\(t_{0.95}(9796)=1.6450\\)，保留 4 位小数）；
（4）最高工资对应的工作年数（保留整数）。`,points:10,keywords:["参数线性","调整可决系数","置信区间","拐点","多项式模型"],eviewsTables:[{title:"模型(1)：WAGE ~ C + EXPER",dependentVar:"WAGE",method:"Least Squares",sample:"1 9799",includedObs:"9799",rows:[{variable:"C",coef:"21.20411",stdError:"0.327554",tStat:"64.73461",prob:"0.0000"},{variable:"EXPER",coef:"0.099198",stdError:"0.012522",tStat:"7.922147",prob:"0.0000"}],statsLeft:[["R-squared","0.006365"],["Adjusted R-squared","0.006264"],["S.E. of regression","16.02263"],["Sum squared resid","2515131."],["Log likelihood","-41085.62"],["F-statistic","62.76041"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","23.46008"],["S.D. dependent var","16.07305"],["Akaike info criterion","8.386085"],["Schwarz criterion","8.387552"],["Hannan-Quinn criter.","8.386582"],["Durbin-Watson stat","1.699728"]]},{title:"模型(2)：WAGE ~ C + EXPER + EXPER^2",dependentVar:"WAGE",method:"Least Squares",sample:"1 9799",includedObs:"9799",rows:[{variable:"C",coef:"16.22919",stdError:"0.480134",tStat:"33.80140",prob:"0.0000"},{variable:"EXPER",coef:"0.695976",stdError:"0.044243",tStat:"15.73093",prob:"0.0000"},{variable:"EXPER^2",coef:"-0.012563",stdError:"0.000894",tStat:"-14.05179",prob:"0.0000"}],statsLeft:[["R-squared","0.025998"],["Adjusted R-squared","0.025799"],["S.E. of regression","15.86436"],["Sum squared resid","2465436."],["Log likelihood","-40987.85"],["F-statistic","130.7358"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","23.46008"],["S.D. dependent var","16.07305"],["Akaike info criterion","8.366333"],["Schwarz criterion","8.368534"],["Hannan-Quinn criter.","8.367079"],["Durbin-Watson stat","1.708656"]]}],answer:`- 根据 2019–2020 期末真题及第4章（§4.1–§4.2），逐小题分步解答：	==10==

  - *（一）模型(1)与模型(2)都是线性回归模型吗*
    - **都是线性回归模型**。计量经济学中的“线性”指的是**对参数线性**。
    - 模型(2)虽然含变量的平方项 \\(exper^2\\)，但对待估参数 \\(\\alpha_1, \\alpha_2, \\alpha_3\\) 仍是一次线性关系，令 \\(Z = exper^2\\) 即可直接跑 OLS。

  - *（二）哪个模型拟合得更好*
    - **模型(2)拟合更好**。两模型被解释变量均为 WAGE（可直接比较）：
    - 模型(2)的 **调整可决系数** \\(\\bar{R}^2 = 0.025799 > 0.006264\\)；残差平方和 \\(SSR = 2465436 < 2515131\\)；且 AIC（8.366333 < 8.386085）与 SC（8.368534 < 8.387552）均更小。

  - *（三）EXPER 参数的 95% 置信区间（保留 4 位小数）*
    - 临界值：双侧 \\(\\alpha = 0.05\\) 查 \\(t_{0.975}(9796) = 1.9602\\)（不要误选单侧值 1.6450！）。
    - 误差边际：\\(1.9602 \\times 0.044243 \\approx 0.086725\\)。
    - 下限：\\(0.695976 - 0.086725 = 0.609251 \\approx 0.6093\\)。
    - 上限：\\(0.695976 + 0.086725 = 0.782701 \\approx 0.7827\\)。
    - 故 95% 置信区间为 **\\([0.6093,\\; 0.7827]\\)**（不含 0，参数显著）。

  - *（四）最高工资对应的工作年限（拐点）*
    - 二次项系数 \\(-0.012563 < 0\\)（开口向下，存在最大值）。对 \\(exper\\) 求导并令为 0：
    $$\\begin{aligned} \\frac{d\\,\\widehat{wage}}{d\\,exper} &= 0.695976 + 2\\times(-0.012563)\\,exper = 0 \\\\ exper^* &= \\frac{0.695976}{0.025126} \\approx 27.6994 \\approx 28\\text{（年）} \\end{aligned}$$`},{id:7,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",question:`【计量案例二：美国咖啡需求双对数与线性弹性对比】下表为 1970–1980 年美国咖啡人均每日消费量 \\(Y\\)（杯）与实际零售价格 \\(X\\)（美元/磅）数据（\\(n=11\\)）：

| 年份 | 1970 | 1971 | 1972 | 1973 | 1974 | 1975 | 1976 | 1977 | 1978 | 1979 | 1980 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 消费 \\(Y\\) | 2.57 | 2.50 | 2.35 | 2.30 | 2.25 | 2.20 | 2.11 | 1.94 | 1.97 | 2.06 | 2.02 |
| 价格 \\(X\\) | 0.77 | 0.74 | 0.72 | 0.73 | 0.76 | 0.75 | 1.08 | 1.81 | 1.39 | 1.20 | 1.17 |

下方给出双对数模型（\\(\\ln Y\\) 对 \\(\\ln X\\)）与线性模型（\\(Y\\) 对 \\(X\\)）的完整 EViews 回归报告。
请解答：
（1）写出双对数模型的估计式并解释斜率系数 \\(-0.253046\\) 的经济含义；
（2）利用样本均值 \\(\\bar{X}, \\bar{Y}\\) 计算线性模型的平均价格弹性，并比较它与双对数常弹性的异同；
（3）能否直接比较两个模型的普通 \\(R^2\\)？应注意什么？`,points:6,keywords:["双对数模型","常弹性","弹性分析","可比性"],eviewsTables:[{title:"表 1：咖啡需求双对数模型 LY ~ C + LX（1970–1980）",dependentVar:"LY",method:"Least Squares",sample:"1970 1980",includedObs:"11",rows:[{variable:"C",coef:"0.777418",stdError:"0.015242",tStat:"51.00455",prob:"0.0000"},{variable:"LX",coef:"-0.253046",stdError:"0.049374",tStat:"-5.125086",prob:"0.0006"}],statsLeft:[["R-squared","0.744800"],["Adjusted R-squared","0.716445"],["S.E. of regression","0.050148"],["Sum squared resid","0.022633"],["Log likelihood","18.41600"],["F-statistic","26.26651"],["Prob(F-statistic)","0.000624"]],statsRight:[["Mean dependent var","0.787284"],["S.D. dependent var","0.094174"],["Akaike info criterion","-2.984727"],["Schwarz criterion","-2.912383"],["Durbin-Watson stat","0.680136"]]},{title:"表 2：咖啡需求线性模型 Y ~ C + X（1970–1980）",dependentVar:"Y",method:"Least Squares",sample:"1970 1980",includedObs:"11",rows:[{variable:"C",coef:"2.691124",stdError:"0.121622",tStat:"22.12686",prob:"0.0000"},{variable:"X",coef:"-0.479529",stdError:"0.114022",tStat:"-4.205592",prob:"0.0023"}],statsLeft:[["R-squared","0.662757"],["Adjusted R-squared","0.625286"],["S.E. of regression","0.128703"],["Sum squared resid","0.149080"],["Log likelihood","8.048108"],["F-statistic","17.68700"],["Prob(F-statistic)","0.002288"]],statsRight:[["Mean dependent var","2.206364"],["S.D. dependent var","0.210251"],["Akaike info criterion","-1.099656"],["Schwarz criterion","-1.027311"],["Durbin-Watson stat","0.726590"]]}],answer:`- 根据《计量案例.doc》案例二及第4章（§4.1–§4.2）：	==6==

  - *（一）双对数模型估计式与弹性含义*
    - 估计方程：$$\\widehat{\\ln Y_t} = 0.777418 - 0.253046\\,\\ln X_t$$
    - 斜率系数 \\(-0.253046\\) 即**常弹性**：咖啡实际零售价格每上涨 **1%**，人均每日咖啡需求量平均减少 **0.2530%**（约 0.25%）。
    - 因弹性绝对值 \\(|-0.253| < 1\\)，表明美国消费者对咖啡的需求属于**缺乏价格弹性**（具有日常饮品刚性）。

  - *（二）线性模型的样本均值弹性计算与对比*
    - 样本均值：\\(\\bar{X} = 1.010909\\)（美元/磅），\\(\\bar{Y} = 2.206364\\)（杯/日）。
    - 线性斜率 \\(-0.479529\\) 表示价格每涨 1 美元/磅，每人每日少喝约 0.48 杯。在均值处的点弹性：
    $$E_p = \\hat{\\beta}_1 \\cdot \\frac{\\bar{X}}{\\bar{Y}} = -0.479529 \\times \\frac{1.010909}{2.206364} \\approx -0.2197$$
    - **对比异同**：数值接近（均为缺乏弹性）；但线性模型弹性随 \\((X,Y)\\) 取值点变化，而双对数模型在任意价格点上弹性恒为 **-0.2530**。

  - *（三）关于 R² 可比性的严谨提示（考试高频陷阱）*
    - 原案例直观提到双对数 \\(R^2=0.7448\\) 高于线性 \\(R^2=0.6628\\)，但**严格计量学上不能直接比较因变量不同（\\(\\ln Y\\) vs \\(Y\\)）的两个普通 \\(R^2\\)**；应先将 \\(\\widehat{\\ln Y}\\) 还原回 \\(Y\\) 的预测值再比较残差平方和，或采用 Box-Cox / 修正 AIC 准则。
    - 同时注意两模型 「DW ≈ 0.68–0.73」，提示均存在正自相关，后续实证应进一步做自相关检验与矫正。`},{id:8,chapterId:5,chapterTitle:"第五章 异方差性",question:`【计量案例五：高技术行业 R&D 支出异方差全流程】下表为 2003 年我国 15 个高技术行业大中型工业企业销售收入 \\(X\\)（万元）与 R&D 经费 \\(Y\\)（万元）截面数据及 Spearman 排序结果：

| 序号 | 行业名称 | 销售收入 \\(X\\) | R&D 经费 \\(Y\\) | \\(X\\) 秩 | \\(\\|e\\|\\) 秩 | \\(d_i\\) | \\(d_i^2\\) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 化学药品原药 | 6138364 | 79993 | 9 | 5 | 4 | 16 |
| 2 | 化学药品制剂 | 6119040 | 87986 | 8 | 2 | 6 | 36 |
| 3 | 生物生化制品 | 1042836 | 15238 | 4 | 6 | 2 | 4 |
| 4 | 航空航天器 | 5227228 | 222590 | 7 | 12 | -5 | 25 |
| 5 | 通信设备制造 | 30145417 | 776355 | 14 | 15 | -1 | 1 |
| 6 | 雷达及配套 | 589635 | 13478 | 2 | 1 | 1 | 1 |
| 7 | 广播电视设备 | 228104 | 5791 | 1 | 3 | -2 | 4 |
| 8 | 电子器件制造 | 15398967 | 210412 | 10 | 8 | 2 | 4 |
| 9 | 电子元件制造 | 15749754 | 126238 | 11 | 11 | 0 | 0 |
| 10 | 家用视听设备 | 20641606 | 225139 | 13 | 10 | 3 | 9 |
| 11 | 其它电子设备 | 1982900 | 27605 | 5 | 4 | 1 | 1 |
| 12 | 计算机整机 | 30940208 | 172070 | 15 | 14 | 1 | 1 |
| 13 | 计算机外设 | 18620663 | 59556 | 12 | 13 | -1 | 1 |
| 14 | 医疗仪器器械 | 869452 | 10883 | 3 | 7 | -4 | 16 |
| 15 | 仪器仪表制造 | 3747445 | 71778 | 6 | 9 | -3 | 9 |

下方给出原 OLS、Glejser 辅助回归（\\(|e|\\) 对销售收入 \\(X\\)）与 WLS（权重 \\(1/E\\)）的 3 张完整 EViews 回归报告。
请解答：
（1）根据 \\(\\sum d_i^2 = 128\\) 计算 Spearman 等级相关系数 \\(r_s\\) 与 \\(t\\) 统计量（已知 \\(t_{0.025}(13)=2.1604\\)），并结合 Glejser 报告判断是否存在异方差；
（2）比较原 OLS 与 WLS 报告的斜率系数与标准误，说明本案例中 OLS 标准误偏误的方向。`,points:8,keywords:["斯皮尔曼等级相关检验","Spearman检验","戈里瑟检验","异方差性","WLS"],eviewsTables:[{title:"表 1：原 OLS 回归报告 R&D ~ C + 销售收入（n=15）",dependentVar:"R&D",method:"Least Squares",sample:"1 15",includedObs:"15",rows:[{variable:"C",coef:"7555.035",stdError:"52744.76",tStat:"0.143238",prob:"0.8883"},{variable:"产品销售收入",coef:"0.012651",stdError:"0.003585",tStat:"3.528735",prob:"0.0037"}],statsLeft:[["R-squared","0.489234"],["Adjusted R-squared","0.449944"],["S.E. of regression","143143.5"],["Sum squared resid","2.66E+11"],["Log likelihood","-198.2849"],["F-statistic","12.45197"],["Prob(F-statistic)","0.003704"]],statsRight:[["Mean dependent var","140340.8"],["S.D. dependent var","193004.9"],["Akaike info criterion","26.70465"],["Schwarz criterion","26.79906"],["Durbin-Watson stat","1.222721"]]},{title:"表 2：Glejser 辅助回归 |e| ~ 产品销售收入（无截距）",dependentVar:"|e|",method:"Least Squares",sample:"1 15",includedObs:"15",rows:[{variable:"产品销售收入",coef:"0.007801",stdError:"0.001230",tStat:"6.339790",prob:"0.0000"}],statsLeft:[["R-squared","0.620822"],["Adjusted R-squared","0.620822"],["S.E. of regression","70108.71"],["Sum squared resid","6.88E+10"],["Log likelihood","-188.1337"]],statsRight:[["Mean dependent var","75228.82"],["S.D. dependent var","113854.6"],["Akaike info criterion","25.21782"],["Schwarz criterion","25.26503"],["Durbin-Watson stat","1.158573"]]},{title:"表 3：WLS 加权回归报告（Weighting series: 1/E）",dependentVar:"Y",method:"Least Squares",sample:"1 15",includedObs:"15",extraNote:"Weighting series: 1/E（Weighted Statistics 下方为 Unweighted Statistics）",rows:[{variable:"C",coef:"4946.260",stdError:"1361.723",tStat:"3.632354",prob:"0.0030"},{variable:"X",coef:"0.013169",stdError:"0.000369",tStat:"35.64895",prob:"0.0000"}],statsLeft:[["Weighted R-squared","0.990271"],["Weighted Adj. R-squared","0.989523"],["Weighted S.E. of reg.","6631.286"],["Weighted SSR","5.72E+08"],["Log likelihood","-152.2041"],["Weighted F-statistic","1270.847"],["Prob(F-statistic)","0.000000"]],statsRight:[["Unweighted R-squared","0.488182"],["Unweighted Adj. R²","0.448812"],["Unweighted S.E. of reg.","143290.8"],["Unweighted SSR","2.67E+11"],["Durbin-Watson stat","1.356682"]]}],answer:`- 根据《计量案例.doc》案例五及第5章（§5.1–§5.2）：	==8==

  - *（一）Spearman 等级相关检验与 Glejser 交叉印证*
    - 代入 \\(n = 15,\\; \\sum d_i^2 = 128\\)：
    $$\\begin{aligned} r_s &= 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6 \\times 128}{15 \\times 224} \\\\ &= 1 - \\frac{768}{3360} \\approx 0.771429 \\end{aligned}$$
    - 计算 **t检验** 统计量（自由度 \\(n - 2 = 13\\)）：
    $$\\begin{aligned} t &= \\frac{r_s\\sqrt{n - 2}}{\\sqrt{1 - r_s^2}} = \\frac{0.771429 \\times \\sqrt{13}}{\\sqrt{1 - 0.771429^2}} \\\\ &= \\frac{2.781425}{0.636316} \\approx 4.3711 \\end{aligned}$$
    - 因 \\(|t| = 4.3711 > t_{0.025}(13) = 2.1604\\)，拒绝同方差原假设；同时 **Glejser 回归** 中销售收入系数为 **0.007801**（t=6.3398, p=0.0000），高度显著，双重证实存在显著**异方差性**（且 \\(|e_i|\\) 与 \\(X_i\\) 近似成正比）。

  - *（二）OLS 与 WLS 报告关键对比*
    - **斜率系数**：OLS 为 **0.012651**，WLS 为 **0.013169**，二者相差甚微（印证异方差下 OLS 仍**无偏**）。
    - **标准误与 t 值**：OLS 斜率标准误为 **0.003585**（t=3.5287），WLS 降至 **0.000369**（t=35.6490）；常数项也由不显著（p=0.8883）变为高度显著（p=0.0030）。

  - *（三）偏误方向结论（高频易错提示）*
    - 在本案例中，OLS **高估**了斜率标准误（偏误方向向上），印证异方差下标准误偏误方向无法事先预知。
    - 不可直接用 WLS 的 「Weighted R² = 0.9903」 与原 OLS 的 「R² = 0.4892」 比大小，须看 「Unweighted R² = 0.4882」。`},{id:9,chapterId:5,chapterTitle:"第五章 异方差性",question:`【WLS 同方差变换推导与权重选取】已知一元回归 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 存在异方差，且 \\(\\operatorname{Var}(u_i) = \\sigma^2 X_i^2\\)。请：
（1）推导加权变换后的回归方程并证明新误差项满足同方差性；
（2）对比若 \\(\\operatorname{Var}(u_i) = \\sigma^2 X_i\\) 时权重应如何选取，并写出 EViews 10 中执行 WLS 与 White 稳健标准误的操作步骤。`,points:5,keywords:["加权最小二乘法","WLS","同方差性","White稳健标准误","EViews"],answer:`- 根据第5章（§5.2）及 EViews 10 实操指南：	==5==

  - *（一）确定权重并变换原方程*
    - 因 \\(\\sigma_i = \\sigma X_i\\)，应选择权重 \\(w_i = 1/X_i\\)（方程两边同除以 \\(X_i\\)）：
    $$\\frac{Y_i}{X_i} = \\beta_0 \\frac{1}{X_i} + \\beta_1 + \\frac{u_i}{X_i}$$
    - 注意：变换后原截距 \\(\\beta_0\\) 变成了变量 \\(1/X_i\\) 的斜率，原斜率 \\(\\beta_1\\) 变成了新常数项！

  - *（二）证明新误差项满足同方差性*
    - 记 \\(u_i^* = u_i / X_i\\)，计算其方差：
    $$\\begin{aligned} \\operatorname{Var}(u_i^*) &= \\operatorname{Var}\\left(\\frac{u_i}{X_i}\\right) = \\frac{1}{X_i^2}\\operatorname{Var}(u_i) \\\\ &= \\frac{\\sigma^2 X_i^2}{X_i^2} = \\sigma^2 = \\text{常数} \\end{aligned}$$
    - 新误差项方差恒为 \\(\\sigma^2\\)，彻底恢复同方差性，对其跑 OLS 即重新满足 BLUE。

  - *（三）常见权重速查与 EViews 10 实操*
    - 若 \\(\\operatorname{Var}(u_i) = \\sigma^2 X_i\\)，则标准差为 \\(\\sigma\\sqrt{X_i}\\)，应选权重 \\(w_i = 1/\\sqrt{X_i}\\)（两边同除以 \\(\\sqrt{X_i}\\)）。
    - **WLS 法**：方程估计窗口 → 「Options」 → 勾选 「Weight」 → 选 「Type: Inverse std. dev.」，或直接输入变换后方程 「ls (y/x) (1/x) c」。
    - **White 稳健标准误法**：方程窗口 → 「Options」 → 「Coefficient covariance matrix」 下拉选择 「Huber-White-Hinkley (HC1)」。`},{id:10,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",question:`【2022–2023 期末真题：交通事故回归表 1–3 小题 + 基准组切换】1981M01–1989M12 月度数据（\\(n=108\\)）建立如下回归模型，完整 EViews 报告见下方表格：
$$\\begin{aligned} PRCFAT_t &= \\beta_1 + \\beta_2 FEB_t + \\beta_3 MAR_t + \\dots + \\beta_{12} DEC_t \\\\ &\\quad + \\beta_{13} UNEM_t + u_t \\end{aligned}$$
请解答：
（1）指出基准组及期望致命事故率的理论表达式；
（2）\\(UNEM=10\\) 时 10 月份估计值（保留 2 位小数）；
（3）补全表格中的琥珀色空白项 a、b、c（保留 4 位小数）；
（4）若模型(2)改为保留截距 \\(\\alpha_1\\)、省去 12 月 DEC（以 12 月为新基准组），求 \\(\\hat{\\alpha}_1\\)、\\(\\hat{\\alpha}_{11}\\)（OCT）、\\(\\hat{\\alpha}_{13}\\)（UNEM）（保留 4 位小数）。`,points:10,keywords:["基准组","换基准组","t-Statistic","Adjusted R-squared","F-statistic"],eviewsTables:[{title:"图 1：交通事故 OLS 回归报告（1981M01–1989M12）",dependentVar:"PRCFAT",method:"Least Squares",sample:"1981M01 1989M12",includedObs:"108",rows:[{variable:"C",coef:"0.729122",stdError:"0.039315",tStat:"18.54564",prob:"0.0000"},{variable:"FEB",coef:"-0.004413",stdError:"0.033790",tStat:"-0.130588",prob:"0.8964"},{variable:"MAR",coef:"0.004964",stdError:"0.033822",tStat:"0.146775",prob:"0.8836"},{variable:"APR",coef:"0.069838",stdError:"0.033915",tStat:"2.059235",prob:"0.0422"},{variable:"MAY",coef:"0.096234",stdError:"0.034032",tStat:"2.827713",prob:"0.0057"},{variable:"JUN",coef:"0.116009",stdError:"0.033918",tStat:"3.420254",prob:"0.0009"},{variable:"JUL",coef:"0.175646",stdError:"0.033798",tStat:"5.196869",prob:"0.0000"},{variable:"AUG",coef:"0.203946",stdError:"0.033926",tStat:"6.011451",prob:"0.0000"},{variable:"SEP",coef:"0.176106",stdError:"0.034049",tStat:"5.172256",prob:"0.0000"},{variable:"OCT",coef:"0.114739",stdError:"0.034038",tStat:"3.370942",prob:"0.0911"},{variable:"NOV",coef:"0.022436",stdError:"0.033992",tStat:"0.660009",prob:"0.5108"},{variable:"DEC",coef:"0.019150",stdError:"0.034054",tStat:"0.562330",prob:"0.5752"},{variable:"UNEM",coef:"0.010225",stdError:"0.003975",tStat:"a (____)",prob:"0.0118",highlightBlank:!0}],statsLeft:[["R-squared","0.541818"],["Adjusted R-squared","b (____)"],["S.E. of regression","0.071677"],["Sum squared resid","0.488077"],["Log likelihood","138.3230"],["F-statistic","c (____)"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","0.885636"],["S.D. dependent var","0.099778"],["Akaike info criterion","-2.320795"],["Schwarz criterion","-1.997946"],["Hannan-Quinn criter.","-2.189892"],["Durbin-Watson stat","0.844303"]]}],answer:`- 根据 2022–2023 期末真题图 1（共 \\(n=108\\)，11 个月份虚拟变量 + 1 个失业率，故 \\(k=12,\\; n-k-1=95\\)）：	==10==

  - *（一）基准组及其期望致命事故率理论表达式*
    - 12 个月份中唯一被省略的是 1 月（JAN），故**基准组为 1 月份（JAN）**。
    - 令 「FEB=...=DEC=0」，得基准组理论表达式：
    $$E(PRCFAT_t \\mid JAN_t=1,\\; UNEM_t) = \\beta_1 + \\beta_{13}\\,UNEM_t$$

  - *（二）UNEM=10 时 10 月份估计值（保留 2 位小数）*
    - 10 月份取 「OCT=1」，其余月份虚拟变量全为 0，代入系数：
    $$\\begin{aligned} \\widehat{PRCFAT} &= 0.729122 + 0.114739 + 0.010225 \\times 10 \\\\ &= 0.946111 \\approx 0.95 \\end{aligned}$$

  - *（三）补全空白项 a、b、c（保留 4 位小数）*
    - $$a = t_{UNEM} = \\frac{0.010225}{0.003975} \\approx 2.5723$$
    - $$\\begin{aligned} b = \\bar{R}^2 &= 1 - (1 - 0.541818)\\times\\frac{107}{95} \\approx 0.4839 \\\\ c = F &= \\frac{0.541818 / 12}{0.458182 / 95} = \\frac{0.0451515}{0.0048230} \\approx 9.3618 \\end{aligned}$$

  - *（四）换基准组求 α̂₁、α̂₁₁、α̂₁₃（先算绝对高度，再减新基准组）*
    - 新截距（12 月绝对高度）：$$\\hat{\\alpha}_1 = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483$$
    - 10 月相对 12 月差值：$$\\hat{\\alpha}_{11} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956$$
    - 失业率斜率不变：$$\\hat{\\alpha}_{13} = 0.010225 \\approx 0.0102$$
    - （反验：UNEM=10 时 10 月预测值 \\(0.748272 + 0.095589 + 0.102250 = 0.946111\\)，完全一致！）`},{id:11,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",question:`【2022–2023 期末真题：第 4、6、7 小题（DW 与 HAC 矫正）】承接交通事故案例（\\(n=108\\)，原回归 \\(DW=0.844303\\)，95% 置信度临界值 \\(d_L=1.42,\\; d_U=1.94\\)），残差辅助回归与矫正报告见下方两张 EViews 表。
请解答：
（1）执行 DW 检验并计算一阶自相关系数估计值 \\(\\hat{\\rho}\\)（保留 4 位小数），并与图 2 辅助回归结果相互印证；
（2）说明图 3 采用的矫正方法名称及矫正前后的主要变化；
（3）结合换基准组结果简述为什么改变基准组不会影响 DW 与 \\(R^2\\)。`,points:9,keywords:["DW检验","正自相关","HAC稳健标准误","Newey-West"],eviewsTables:[{title:"图 2：残差一阶辅助回归 ET ~ ET(-1)",dependentVar:"ET",method:"Least Squares",sample:"1981M02 1989M12",includedObs:"107 after adjustments",rows:[{variable:"ET(-1)",coef:"0.569560",stdError:"0.079004",tStat:"7.209270",prob:"0.0000"}],statsLeft:[["R-squared","0.328893"],["Adjusted R-squared","0.328893"],["S.E. of regression","0.055110"],["Sum squared resid","0.321931"],["Log likelihood","158.8078"],["Durbin-Watson stat","2.171208"]],statsRight:[["Mean dependent var","-0.000851"],["S.D. dependent var","0.067272"],["Akaike info criterion","-2.949679"],["Schwarz criterion","-2.924699"],["Hannan-Quinn criter.","-2.939552"]]},{title:"图 3：Newey-West HAC 稳健标准误矫正报告",dependentVar:"PRCFAT",method:"Least Squares",sample:"1981M01 1989M12",includedObs:"108",extraNote:"HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = 5.0000)",rows:[{variable:"C",coef:"0.729122",stdError:"0.032158",tStat:"22.67322",prob:"0.0000"},{variable:"FEB",coef:"-0.004413",stdError:"0.019286",tStat:"-0.228800",prob:"0.8195"},{variable:"MAR",coef:"0.004964",stdError:"0.025108",tStat:"0.197722",prob:"0.8437"},{variable:"APR",coef:"0.069838",stdError:"0.029779",tStat:"2.345218",prob:"0.0211"},{variable:"MAY",coef:"0.096234",stdError:"0.024874",tStat:"3.868792",prob:"0.0002"},{variable:"JUN",coef:"0.116009",stdError:"0.038660",tStat:"3.000752",prob:"0.0034"},{variable:"JUL",coef:"0.175646",stdError:"0.042875",tStat:"4.096730",prob:"0.0001"},{variable:"AUG",coef:"0.203946",stdError:"0.033239",tStat:"6.135676",prob:"0.0000"},{variable:"SEP",coef:"0.176108",stdError:"0.033052",tStat:"5.328139",prob:"0.0000"},{variable:"OCT",coef:"0.114739",stdError:"0.030239",tStat:"3.794433",prob:"0.0003"},{variable:"NOV",coef:"0.022435",stdError:"0.029942",tStat:"0.749279",prob:"0.4555"},{variable:"DEC",coef:"0.019150",stdError:"0.027293",tStat:"0.701624",prob:"0.4846"},{variable:"UNEM",coef:"0.010225",stdError:"0.004102",tStat:"2.492857",prob:"0.0144"}],statsLeft:[["R-squared","0.541818"],["Adjusted R-squared","0.483943"],["S.E. of regression","0.071677"],["Sum squared resid","0.488077"],["Log likelihood","138.3230"],["F-statistic","9.361782"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","0.885636"],["S.D. dependent var","0.099778"],["Akaike info criterion","-2.320795"],["Schwarz criterion","-1.997946"],["Hannan-Quinn criter.","-2.189892"],["Durbin-Watson stat","0.844303"],["Wald F-statistic","8.876869 (p=0.0000)"]]}],answer:`- 根据 2022–2023 期末真题及第6章（§6.1–§6.2）：	==9==

  - *（一）德宾-沃森（DW）检验与 ρ̂ 印证*
    - 假设：\\(H_0: \\rho = 0\\)（无一阶自相关）；\\(H_1: \\rho \\neq 0\\)。
    - 因 \\(DW = 0.844303 < d_L = 1.42\\)，落入正自相关拒绝域，**拒绝 \\(H_0\\)**，判定存在显著**一阶正自相关**。
    - 一阶自相关系数估计：$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 0.5778$$
    - 图 2 残差辅助回归给出 「ET(-1) = 0.569560」（t=7.2093, p=0.0000），与 DW 近似值 0.5778 高度一致，双重印证正自相关。

  - *（二）图 3 矫正方法与前后主要变化*
    - 矫正方法为 **HAC（Newey-West）稳健标准误**（Bartlett 核，固定带宽 5.0000）。
    - **保持不变**：所有回归系数（如 C=0.729122, UNEM=0.010225）、\\(R^2=0.541818\\)、\\(\\bar{R}^2=0.483943\\)、SSR=0.488077、DW=0.844303 与普通 F=9.361782。
    - **发生变化**：各变量 「Std. Error」、「t-Statistic」、「Prob.」 得到矫正（如 UNEM 的 t 值由 2.5723 修正为 2.4929、p 值由 0.0118 变为 0.0144），并新增稳健统计量 「Wald F-statistic = 8.876869」（p=0.000000）。

  - *（三）换基准组为何不改变 DW 与 R²*
    - 更换基准组只是对虚拟变量列做可逆线性重排，设计矩阵列空间完全不变，故每个样本的拟合值 \\(\\hat{Y}_t\\) 与残差 \\(e_t\\) 恒等不变，从而 \\(R^2\\)、\\(\\bar{R}^2\\)、SSR 与 DW 统计量均保持不变。`},{id:12,chapterId:7,chapterTitle:"第七章 多重共线性",question:`【多重共线性 VIF 诊断 + 案例四消费收入财富先验合并】下表为《计量案例.doc》案例四中 10 个家庭的消费支出 \\(Y\\)、收入 \\(X_1\\) 与财富 \\(X_2\\) 截面数据：

| 样本 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 消费 \\(Y\\) | 70 | 65 | 90 | 95 | 110 | 115 | 120 | 140 | 155 | 150 |
| 收入 \\(X_1\\) | 80 | 100 | 120 | 140 | 160 | 180 | 200 | 220 | 240 | 260 |
| 财富 \\(X_2\\) | 810 | 1009 | 1273 | 1425 | 1633 | 1876 | 2052 | 2201 | 2435 | 2686 |

二元回归显示整体 \\(R^2 \\approx 0.96\\)、\\(F\\) 高度显著，但 \\(X_1, X_2\\) 各自 \\(t\\) 检验均不显著且 \\(X_2\\) 符号为负；辅助回归 \\(X_2\\) 对 \\(X_1\\) 的可决系数高达 \\(R_2^2 \\approx 0.9979\\)。请解答：
（1）计算方差膨胀因子 \\(VIF\\) 并诊断问题；
（2）说明如何利用**先验信息**（假定 \\(\\beta_2 = 0.1\\beta_1\\)）合并变量并求解。`,points:6,keywords:["多重共线性","方差膨胀因子","VIF","先验信息","辅助回归"],answer:`- 根据《计量案例.doc》案例四及第7章（§7.1–§7.2）：	==6==

  - *（一）综合症状与 VIF 定量诊断*
    - 整体 \\(R^2 \\approx 0.96\\) 很高、**F检验** 极显著，但单个解释变量 **t检验** 均不显著且财富系数符号为负（违背经济常识），呈现典型严重**多重共线性**特征。
    - 计算方差膨胀因子：$$VIF_2 = \\frac{1}{1 - R_2^2} = \\frac{1}{1 - 0.9979} \\approx 476.19 \\gg 10$$
    - 观察表格可见每期 \\(X_2 \\approx 10 X_1\\)，两变量近似完全线性相关，导致参数方差膨胀约 476 倍、标准误放大约 21.8 倍。

  - *（二）利用先验信息合并变量消除共线性*
    - 依据理论先验信息假定 \\(\\beta_2 = \\frac{1}{10}\\beta_1 = 0.1\\beta_1\\)，代入原方程 \\(Y_i = \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + u_i\\)：
    $$Y_i = \\beta_0 + \\beta_1 (X_{1i} + 0.1 X_{2i}) + u_i = \\beta_0 + \\beta_1 Z_i + u_i$$
    - 构造合成变量 \\(Z_i = X_{1i} + 0.1 X_{2i}\\) 做一元 OLS 估计出 \\(\\hat{\\beta}_1\\)，再由 \\(\\hat{\\beta}_2 = 0.1\\hat{\\beta}_1\\) 反推出财富系数，彻底回避共线性干扰。

  - *（三）其他常用缓解手段*
    - 还可结合增大样本容量、将截面与时间序列信息融合、逐步回归或岭回归等方法（警惕随意删减核心变量引发**遗漏重要变量**偏误）。`},{id:13,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",question:`【2019–2020 期末真题第 2 题：完备虚拟变量与交互项】工资调查（\\(n=9799\\)）建立如下含虚拟变量与交互项的回归模型，完整 EViews 报告见下方表格：
$$\\begin{aligned} wage_i &= \\gamma_1 + \\gamma_2 educ_i + \\gamma_3 exper_i + \\gamma_4 west_i + \\gamma_5 mid_i \\\\ &\\quad + \\gamma_6 south_i + \\gamma_7 black_i + \\gamma_8 female_i + \\gamma_9 black\\cdot female_i + v_i \\end{aligned}$$
请回答：
（1）基础组是谁？
（2）东北、白人、男性且 \\(educ=14\\)、\\(exper=23\\) 的期望工资（保留 2 位小数）；
（3）其余三区与东北的工资差及 5% 显著性；
（4）性别与种族是否存在显著交互影响？`,points:10,keywords:["虚拟变量","基准组","交互项","Prob."],eviewsTables:[{title:"图 3：完备虚拟变量与交互项工资回归（Sample: 1 9799）",dependentVar:"WAGE",method:"Least Squares",sample:"1 9799",includedObs:"9799",rows:[{variable:"C",coef:"-15.32428",stdError:"0.920388",tStat:"-16.64980",prob:"0.0000"},{variable:"EDUC",coef:"2.619504",stdError:"0.053171",tStat:"49.26547",prob:"0.0000"},{variable:"EXPER",coef:"0.191707",stdError:"0.011291",tStat:"16.97901",prob:"0.0000"},{variable:"WEST",coef:"0.291797",stdError:"0.438966",tStat:"0.664737",prob:"0.5062"},{variable:"MID",coef:"-2.174738",stdError:"0.429589",tStat:"-5.062371",prob:"0.0000"},{variable:"SOUTH",coef:"-0.681550",stdError:"0.413749",tStat:"-1.647255",prob:"0.0995"},{variable:"BLACK",coef:"-4.317660",stdError:"0.744270",tStat:"-5.801200",prob:"0.0000"},{variable:"FEMALE",coef:"-4.209497",stdError:"0.304749",tStat:"-13.81301",prob:"0.0000"},{variable:"BLACK*FEMALE",coef:"3.260838",stdError:"1.009984",tStat:"3.228605",prob:"0.0012"}],statsLeft:[["R-squared","0.218129"],["Adjusted R-squared","0.217490"],["S.E. of regression","14.21815"],["Sum squared resid","1979105."],["Log likelihood","-39911.31"],["F-statistic","341.4065"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","23.46008"],["S.D. dependent var","16.07305"],["Akaike info criterion","8.147833"],["Schwarz criterion","8.154437"],["Hannan-Quinn criter.","8.150071"],["Durbin-Watson stat","1.855476"]]}],answer:`- 根据 2019–2020 期末真题图 3 及第8章（§8.3）：	==10==

  - *（一）确定参照组（基础组）*
    - 地区省去东北（NORTHEAST），种族省去白人（WHITE），性别省去男性（MALE）。
    - 故不考虑定量变量时，基础组为：**东北地区、白人、男性**。

  - *（二）计算目标群体的期望工资（保留 2 位小数）*
    - 所有虚拟变量取 0，仅代入截距、「EDUC=14」 与 「EXPER=23」：
    $$\\begin{aligned} \\widehat{WAGE} &= -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23 \\\\ &= -15.32428 + 36.673056 + 4.409261 = 25.758037 \\approx 25.76 \\end{aligned}$$

  - *（三）其余三地区与东北的工资差及 5% 显著性检验*
    - **西部地区（WEST）**：高 **0.2918**，但 「Prob. = 0.5062 > 0.05」，**不显著**；
    - **中部地区（MID）**：低 **2.1747**，「Prob. = 0.0000 < 0.05」，**高度显著**；
    - **南部地区（SOUTH）**：低 **0.6816**，「Prob. = 0.0995 > 0.05」（在 10% 显著，但在 **5% 水平下不显著**）。

  - *（四）性别与种族的交互影响判定*
    - **存在显著交互影响**。交互项 「BLACK*FEMALE」 系数为 **3.260838**，「Prob. = 0.0012 < 0.05」（t=3.2286），在 1% 水平下高度显著异于 0；表明黑人女性相对白人男性的工资差距小于“黑人效应+女性效应”的简单相加。`},{id:14,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",question:`【IV 工具变量一致性证明 + Koyck 分布滞后乘数推导】请分别完成：
（1）用矩阵形式证明内生性下工具变量估计量 \\(\\hat{\\boldsymbol{\\beta}}_{IV} = (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'\\mathbf{Y}\\) 具有一致性；
（2）对无限分布滞后模型 \\(Y_t = \\alpha + \\sum \\beta_0 \\lambda^i X_{t-i} + u_t\\) 进行 Koyck 变换推导，计算 \\(\\lambda=0.6,\\; \\beta_0=0.4\\) 时的短期与长期乘数，并指出变换后新误差项带来的两个问题。`,points:8,keywords:["工具变量法","一致性","科伊克变换","长期乘数","内生性"],answer:`- 根据第8章（§8.1–§8.2），两道最核心推导一次打通：	==8==

  - *（一）IV 估计量一致性证明（满足相关性 Σ_{ZX} 非奇异、外生性 plim(Z'u/n)=0）*
    - 将真实模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\) 代入：
    $$\\begin{aligned} \\hat{\\boldsymbol{\\beta}}_{IV} &= (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'(\\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}) \\\\ &= \\boldsymbol{\\beta} + \\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{X}\\right)^{-1}\\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{u}\\right) \\end{aligned}$$
    - 两边取概率极限（\\(n \\to \\infty\\)）：
    $$\\operatorname{plim}\\hat{\\boldsymbol{\\beta}}_{IV} = \\boldsymbol{\\beta} + \\Sigma_{ZX}^{-1} \\cdot \\mathbf{0} = \\boldsymbol{\\beta}$$
    - 故 **IV 估计量在大样本下一致**。

  - *（二）Koyck 错位相减推导*
    - ①：\\(Y_t = \\alpha + \\beta_0 X_t + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + u_t\\)；
    - ②（滞后乘 \\(\\lambda\\)）：\\(\\lambda Y_{t-1} = \\alpha\\lambda + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1}\\)。
    - ① − ② 移项得：
    $$\\begin{aligned} Y_t &= \\alpha(1-\\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t \\\\ v_t &= u_t - \\lambda u_{t-1} \\end{aligned}$$

  - *（三）短期与长期乘数计算（β₀=0.4, λ=0.6）*
    - **短期（即期）乘数**：\\(\\beta_0 = 0.4\\)。
    - **长期（总）乘数**：\\(\\frac{\\beta_0}{1 - \\lambda} = \\frac{0.4}{1 - 0.6} = 1.0\\)。

  - *（四）新误差项 v_t 的两大问题与对策*
    - ① 含 \\(u_t\\) 与 \\(u_{t-1}\\) 导致一阶 MA(1) **自相关**；② 与 \\(Y_{t-1}\\) 同期相关引发**内生性**。
    - 不可直接 OLS 或用 DW 检验，须改用**工具变量法**（如以 \\(X_{t-1}\\) 作 \\(Y_{t-1}\\) 的工具变量）。`}];Le.length;const ls=[{id:1,term:"计量经济学 (Econometrics)",definition:"由挪威经济学家弗里希提出，是以揭示经济活动中客观存在的**数量关系**为内容的分支学科，是**经济理论、统计学和数学**三者的有机结合，主要借助随机性数学方程（回归模型）进行定量实证分析。",chapterId:1,chapterTitle:"第一章 绪论",source:"2019–2020期末填空第1题 / 复习总结",sourceCategory:"past_exam",sourceLabel:"2019–2020期末填空第1题"},{id:2,term:"内生变量与外生变量",definition:"**内生变量**是由模型系统内部因素决定、受其他变量影响的随机变量（模型求解的“果”）；**外生变量**是由模型系统之外的因素决定、在模型求解前即已给定的非随机变量（外生原因）。外生变量与滞后变量合称为**前定变量**。",chapterId:1,chapterTitle:"第一章 绪论",source:"总题库第1章 / 复习总结第4–7条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:3,term:"截面数据、时间序列数据与面板数据",definition:"**截面数据**是同一时点不同统计单位的相同指标；**时间序列数据**是同一统计单位按时间顺序记录的指标（易出现自相关与非平稳）；**面板数据**是同时包含多个个体与多个时期的二维混合数据。",chapterId:1,chapterTitle:"第一章 绪论",source:"总题库第1章 / 试题一填空",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:4,term:"随机干扰项（随机误差项）",definition:"总体回归模型中除解释变量外，反映所有**未被纳入模型的因素**对被解释变量综合影响的**不可观测随机变量**（记为 \\(u_i\\)），主要来源于遗漏变量、函数形式设定偏误、测量误差、数据残缺与内在随机性。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"2022–2023期末简答第2题 / 课件",sourceCategory:"past_exam",sourceLabel:"2022–2023期末简答第2题"},{id:5,term:"总体回归函数 (PRF)",definition:"描述在给定解释变量 \\(X_i\\) 取值条件下，被解释变量 \\(Y_i\\) 的**总体条件期望（均值）**随 \\(X_i\\) 变化的规律，写作 \\(E(Y \\mid X_i) = f(X_i)\\)；线性形式为 \\(E(Y \\mid X_i) = \\beta_0 + \\beta_1 X_i\\)。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"2019–2020 / 2022–2023期末填空第2题",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:6,term:"样本回归函数 (SRF)",definition:"根据抽样得到的**样本观测数据**估计出的回归函数，是总体回归函数的估计式，写作 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)；由于样本具有随机性，样本回归函数会随样本改变而变动。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结 / 试题二简答第2题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题二简答第2题"},{id:7,term:"残差 (Residual)",definition:"样本回归模型中，被解释变量的**实际观测值与样本回归拟合值之差**（\\(e_i = Y_i - \\hat{Y}_i\\)），是总体随机干扰项 \\(u_i\\) 在样本中的可观测对应物，但不等同于 \\(u_i\\)（包含参数估计误差）。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结第21条 / 2019–2020判断",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:8,term:"普通最小二乘法 (OLS)",definition:"通过选取参数估计值，使被解释变量实际观测值 \\(Y_i\\) 与样本拟合值 \\(\\hat{Y}_i\\) 之差的平方和（残差平方和 \\(RSS = \\sum e_i^2\\)）达到**最小**的参数估计方法。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"总题库第2章 / 复习总结第12条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章"},{id:9,term:"最佳线性无偏估计量 (BLUE)",definition:"根据**高斯—马尔可夫定理**，在满足经典线性回归基本假定（无需正态性）下，普通最小二乘估计量（OLS）同时具备**线性性、无偏性**和所有线性无偏估计量中的**最小方差性（有效性）**，即 BLUE。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结第13条 / 简答第11题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 复习总结"},{id:10,term:"拟合优度与可决系数 \\(R^2\\)",definition:"衡量样本回归直线对样本观测值拟合程度的指标，定义为回归平方和与总离差平方和之比：\\(R^2 = \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS}\\)，取值范围为 \\([0, 1]\\)，越接近 1 拟合程度越高。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结第18/20条 / 试题一计算第3题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一计算第3题"},{id:11,term:"调整的可决系数 (\\(\\bar{R}^2\\))",definition:"用**自由度修正**后的可决系数：\\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)}\\)，用于克服普通 \\(R^2\\) 随解释变量增加而单调不减的缺陷，便于比较解释变量个数不同的多元回归模型。",chapterId:3,chapterTitle:"第三章 多元线性回归模型",source:"复习总结第26条 / 2022–2023期末计算",sourceCategory:"past_exam",sourceLabel:"2022–2023期末计算"},{id:12,term:"偏回归系数与偏相关系数",definition:"**偏回归系数** \\(\\beta_j\\) 表示其余解释变量保持不变时，\\(X_j\\) 每增加 1 单位引起的 \\(E(Y)\\) 平均变动量；**偏相关系数** \\(R_{Y2 \\cdot 1}\\) 表示剔除 \\(X_1\\) 线性影响后，\\(Y\\) 与 \\(X_2\\) 之间的净线性相关程度。",chapterId:3,chapterTitle:"第三章 多元线性回归模型",source:"总题库第3章 / 复习总结第27条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章"},{id:13,term:"受约束回归 (Restricted Regression)",definition:"对回归模型中的待估参数施加一个或多个**线性约束条件**（如某些参数为 0 或之和为 1）后进行的回归估计；常通过对比受约束与无约束残差平方和构造 **F 检验**来验证约束是否成立。",chapterId:3,chapterTitle:"第三章 多元线性回归模型",source:"2022–2023期末填空第4题 / 第3章课件",sourceCategory:"past_exam",sourceLabel:"2022–2023期末填空第4题"},{id:14,term:"参数线性回归模型",definition:"指回归函数关于**待估参数 \\(\\beta\\) 呈线性**的模型（变量本身可以是平方、对数或倒数等非线性形式），如 \\(Y_i = \\beta_0 + \\beta_1 X_i^2 + u_i\\)；只有参数线性模型才能直接使用 OLS 估计。",chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",source:"2019–2020单选第2题 / 2022–2023单选第2题",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:15,term:"双对数模型与常弹性",definition:"将解释变量与被解释变量同时取自然对数的模型：\\(\\ln Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\)。其中斜率 \\(\\beta_1\\) 直接衡量 \\(Y\\) 对 \\(X\\) 的**弹性**（\\(X\\) 每变动 1%，\\(Y\\) 平均变动 \\(\\beta_1\\%\\)）。",chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",source:"2022–2023单选第1题 / 案例二咖啡需求",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:16,term:"异方差性 (Heteroscedasticity)",definition:"违背同方差假定的现象，即随机干扰项的条件方差不再是常数，而随样本点（或解释变量取值）不同而变化：\\(\\operatorname{Var}(u_i \\mid X_i) = \\sigma_i^2 \\neq \\text{常数}\\)，在**横截面数据**中尤为常见。",chapterId:5,chapterTitle:"第五章 异方差性",source:"复习总结第28条 / 试题七单选第8题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题七单选第8题"},{id:17,term:"戈德菲尔德—匡特检验 (G-Q Test)",definition:"用于检验单调递增或递减异方差的分段比较法：按引起异方差的变量升序排列，通常剔除中间约 1/4 样本，对前后两段子样本分别回归，比较残差均方之比 \\(F = \\frac{RSS_2/df_2}{RSS_1/df_1}\\) 是否显著大于 1。",chapterId:5,chapterTitle:"第五章 异方差性",source:"总题库第5章 / 复习总结第29条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章"},{id:18,term:"怀特检验 (White Test)",definition:"不需要预先假设异方差具体函数形式的一般性异方差检验：将 OLS 残差平方 \\(e_i^2\\) 对各解释变量、其平方项及交叉项做辅助回归，在大样本下 \\(n R^2 \\sim \\chi^2(df)\\)。",chapterId:5,chapterTitle:"第五章 异方差性",source:"总题库第5章 / 复习总结第30条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章"},{id:19,term:"加权最小二乘法 (WLS)",definition:"修正异方差性的经典方法（广义最小二乘法的特例）：对残差波动较小的观测点赋予**较大权重**，对波动较大的赋予**较小权重**（通常同除以 \\(\\sigma_i\\) 或 \\(\\sqrt{f(X_i)}\\)），使变换后模型恢复同方差再做 OLS 估计。",chapterId:5,chapterTitle:"第五章 异方差性",source:"复习总结简答第18条 / 2022–2023填空第6题",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:20,term:"异方差稳健标准误 (White SE)",definition:"在不改变 OLS **点估计值**的前提下，利用残差平方 \\(e_i^2\\) 替代未知的 \\(\\sigma_i^2\\) 对参数估计量的方差协方差矩阵进行修正的方法，从而在大样本下恢复 \\(t\\) 检验和 \\(F\\) 检验的可靠性。",chapterId:5,chapterTitle:"第五章 异方差性",source:"第5章课件 / 第15周复习总结",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 复习总结"},{id:21,term:"序列相关性（自相关）",definition:"违背无自相关假定的现象，即不同样本点或时期的随机干扰项之间存在相关关系：\\(\\operatorname{Cov}(u_i, u_j) \\neq 0 \\;(i \\neq j)\\)，在**时间序列数据**中因经济惯性与滞后效应而普遍存在。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"复习总结第32条 / 试题八单选第14题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题八单选第14题"},{id:22,term:"DW 检验 (Durbin-Watson Test)",definition:"德宾和沃森于 1951 年提出的检验**一阶自相关**（AR(1)）的小样本方法，统计量 \\(DW = \\frac{\\sum (e_t - e_{t-1})^2}{\\sum e_t^2} \\approx 2(1 - \\hat{\\rho})\\)，取值在 \\([0, 4]\\) 之间，\\(DW \\approx 2\\) 表示无一阶自相关。局限在于存在两个**不确定区间**且要求含截距、无滞后被解释变量。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"2019–2020填空第5题 / 2022–2023计算第6题",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:23,term:"广义差分法与科克伦—奥克特迭代法",definition:"**广义差分法**通过 \\(Y_t - \\rho Y_{t-1}\\) 与 \\(X_t - \\rho X_{t-1}\\) 变换消除一阶自相关；当 \\(\\rho\\) 未知时，**科克伦—奥克特（C-O）迭代法**反复利用残差估计 \\(\\hat{\\rho}\\) 并执行广义差分回归，直至 \\(\\hat{\\rho}\\) 收敛稳定。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"2022–2023填空第6题 / 复习总结第39条",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:24,term:"虚假序列相关",definition:"并非误差项本身具有真实惯性，而是由于模型设定偏误（如**遗漏重要解释变量**或**选错函数形式**）把系统性因素挤进了残差项，导致残差呈现出虚假自相关现象；修正之道是改善模型设定而非盲目差分。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"总题库第6章 / 复习总结第33条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:25,term:"多重共线性 (Multicollinearity)",definition:"多元线性回归模型中，两个或多个**解释变量**之间存在完全线性关系（\\(\\sum c_j X_{ji} = 0\\)）或高度近似线性关系的现象。注意它属于**样本特征**，不完全共线性下 OLS 仍无偏但方差被放大、\\(t\\) 检验易失效。",chapterId:7,chapterTitle:"第七章 多重共线性",source:"复习总结第42条 / 2022–2023单选第7题",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:26,term:"方差膨胀因子 (VIF)",definition:"度量多重共线性严重程度的定量指标，定义为 \\(VIF_j = \\frac{1}{1 - R_j^2}\\)（其中 \\(R_j^2\\) 是将 \\(X_j\\) 对其余解释变量做辅助回归的可决系数）。经验上 \\(VIF_j > 10\\)（即 \\(R_j^2 > 0.9\\)）表明存在严重多重共线性。",chapterId:7,chapterTitle:"第七章 多重共线性",source:"2019–2020填空第5题 / 2022–2023单选第5题",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:27,term:"内生解释变量（内生性）",definition:"违背“解释变量与随机干扰项不相关”假定的情形，即 \\(\\operatorname{Cov}(X_i, u_i) \\neq 0\\)。主要由**遗漏重要变量、联立方程双向因果、解释变量测量误差**引起，会导致 OLS 估计量**有偏且不一致**。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"2019–2020填空第6题 / 第8.1节课件",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:28,term:"工具变量 (IV) 与两阶段最小二乘法 (2SLS)",definition:"工具变量 \\(Z\\) 需同时满足**相关性**（与内生变量 \\(X\\) 高度相关）和**外生性**（与干扰项 \\(u\\) 不相关）。当存在多个工具变量时，2SLS 第一阶段用外生变量与工具变量回归得到 \\(\\hat{X}\\)，第二阶段用 \\(\\hat{X}\\) 替代 \\(X\\) 做 OLS，得到**有偏但一致**的估计量。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"总题库第8章 / 2019–2020单选第9题",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:29,term:"滞后变量与 Koyck 变换",definition:"滞后变量包括滞后解释变量与滞后被解释变量。针对系数按几何级数递减（\\(\\beta_j = \\beta_0 \\lambda^j\\)）的无限分布滞后模型，**Koyck 变换**通过滞后一期乘以 \\(\\lambda\\) 后错位相减，将其化简为仅含 \\(X_t\\) 与 \\(Y_{t-1}\\) 的有限自回归模型。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"第8.2节课件 / 零基础全本详讲",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:30,term:"虚拟变量与虚拟变量陷阱",definition:"虚拟变量是将定性属性量化为取 **0 或 1** 的人工变量。若模型包含截距项，且一个定性因素有 \\(m\\) 个互斥类别，则只能引入 **\\(m-1\\)** 个虚拟变量（余下一类为基准组）；若引入全部 \\(m\\) 个，各虚拟变量之和恒等于 1，与截距列形成**完全多重共线性**，即“虚拟变量陷阱”。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"总题库第8章 / 2022–2023单选第10题",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:31,term:"模型设定偏误",definition:"指设定回归模型时，解释变量的构成（如**遗漏重要相关变量**或**多选无关变量**）、函数形式或对随机干扰项的假定与客观经济现实不一致所引发的误差；可用 RESET 检验诊断。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"总题库第8章 / 复习总结第45条",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章"},{id:32,term:"时间趋势项与伪回归",definition:"在时间序列回归中加入线性时间变量 \\(t=1,2,\\dots,T\\) 可分离变量共同的确定性趋势。若将两个**非平稳**（含单位根、无协整关系）的时间序列直接做 OLS 回归，常会得到虚高的 \\(R^2\\) 和显著的 \\(t\\) 值（同时伴有极低的 \\(DW\\) 值），这种缺乏真实因果关系的假象称为**伪回归**。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"第8.4节课件 / 零基础全本详讲",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"}],Se=ls,Me=[{id:1,stem:"“计量经济学”的英文是_____，它是由挪威经济学家弗里希提出，是经济理论、统计学和数学三者的结合。",answers:["Econometrics","econometrics"],points:1,chapterId:1,recitationQuestionId:1,explanation:"2019–2020 期末填空第 1 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末填空第 1 题"},{id:2,stem:"计量经济学是以揭示经济活动中客观存在的_____关系为内容的分支学科。",answers:["数量","定量"],points:1,chapterId:1,recitationQuestionId:1,explanation:"2019–2020 期末填空第 1 题 / 试题一第 1 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末填空第 1 题"},{id:3,stem:"计量经济学模型成功的三要素是理论、方法和_____。",answers:["数据"],points:1,chapterId:1,recitationQuestionId:2,explanation:"第一章核心考点，三者缺一不可。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:4,stem:"样本数据的质量通常从完整性、准确性、可比性和_____四个方面进行评价。",answers:["一致性"],points:1,chapterId:1,recitationQuestionId:4,explanation:"试题二填空第 1 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题二填空第 1 题"},{id:5,stem:"计量经济模型的检验一般包括_____检验、统计学检验、计量经济学检验和预测检验。",answers:["经济意义","经济理论"],points:1,chapterId:1,recitationQuestionId:5,explanation:"2022–2023 期末填空第 1 题。",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末填空第 1 题"},{id:6,stem:"选择计量经济模型数学形式的主要依据是_____。",answers:["经济行为理论","经济理论"],points:1,chapterId:1,recitationQuestionId:3,explanation:"试题三填空第 3 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题三填空第 3 题"},{id:7,stem:"研究经济问题常用的三类样本数据是时间序列数据、_____数据和面板数据。",answers:["截面","横截面"],points:1,chapterId:1,recitationQuestionId:4,explanation:"试题三填空第 4 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题三填空第 4 题"},{id:8,stem:"给定解释变量 \\(X\\) 条件下，被解释变量 \\(Y\\) 的期望的轨迹被称为_____。",answers:["总体回归线","总体回归函数"],points:1,chapterId:2,recitationQuestionId:7,explanation:"2019–2020 / 2022–2023 期末填空第 2 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:9,stem:"对样本数据进行直线拟合得到的轨迹被称为_____。",answers:["样本回归线","样本回归函数"],points:1,chapterId:2,recitationQuestionId:7,explanation:"2019–2020 / 2022–2023 期末填空第 2 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:10,stem:"被解释变量观测值 \\(Y_i\\) 与其回归估计值 \\(\\hat{Y}_i\\) 之间的偏差称为_____。",answers:["残差","样本残差"],points:1,chapterId:2,recitationQuestionId:8,explanation:"试题一填空第 2 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一填空第 2 题"},{id:11,stem:"被解释变量观测值 \\(Y_i\\) 与其总体均值 \\(\\bar{Y}\\) 之离差的平方和称为_____，简记为 TSS。",answers:["总离差平方和","总变差","总体平方和"],points:1,chapterId:2,recitationQuestionId:13,explanation:"试题四 / 复习总结。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题四"},{id:12,stem:"在经典线性回归假设下，普通最小二乘估计量（OLS）具备线性性、无偏性和_____（最小方差性）。",answers:["有效性","最优性"],points:1,chapterId:2,recitationQuestionId:12,explanation:"试题一填空第 5 题，合称 BLUE。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一填空第 5 题"},{id:13,stem:"普通最小二乘估计（OLS）的准则函数是使_____达到最小。",answers:["残差平方和","剩余平方和"],points:1,chapterId:2,recitationQuestionId:11,explanation:"数学表达为 \\(\\min \\sum (Y_i - \\hat{Y}_i)^2\\)。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:14,stem:"一元线性回归模型中，随机干扰项方差 \\(\\sigma^2\\) 的无偏估计量 \\(\\hat{\\sigma}^2 = \\frac{\\sum e_i^2}{n - \\_\\_}\\)。",answers:["2"],points:1,chapterId:2,recitationQuestionId:14,explanation:"扣除截距与斜率 2 个待估参数，自由度为 \\(n - 2\\)。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:15,stem:"在给定显著性水平 \\(\\alpha\\) 下，均值 \\(E(Y \\mid X = X_0)\\) 预测置信区间总是_____个值 \\(Y \\mid X = X_0\\) 预测的置信区间。",answers:["窄于","小于","短于"],points:1,chapterId:2,recitationQuestionId:18,explanation:"2022–2023 期末填空第 5 题；个值预测方差多出一项 \\(\\sigma^2\\)。",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末填空第 5 题"},{id:16,stem:"在样本容量一定时，区间预测的置信带宽度在解释变量 \\(X\\) 的_____处最窄，预测精度最高。",answers:["均值","平均值"],points:1,chapterId:2,recitationQuestionId:18,explanation:"方差项 \\((X_0 - \\bar{X})^2 / \\sum x_i^2\\) 在 \\(X_0 = \\bar{X}\\) 时取 0。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:17,stem:"对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则回归平方和 ESS 的自由度为_____。",answers:["3"],points:1,chapterId:3,recitationQuestionId:22,explanation:"2019–2020 / 2022–2023 期末填空第 3 题；ESS 自由度等于解释变量个数 \\(k = 3\\)。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:18,stem:"对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则残差平方和 RSS 的自由度为_____。",answers:["16"],points:1,chapterId:3,recitationQuestionId:22,explanation:"2022–2023 期末填空第 3 题；\\(n - k - 1 = 20 - 3 - 1 = 16\\)。",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末填空第 3 题"},{id:19,stem:"对于含截距的三元线性回归模型 \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + u\\)，运用 OLS 求得参数估计量的最小样本容量应满足 \\(n \\ge\\)_____。",answers:["4"],points:1,chapterId:3,recitationQuestionId:21,explanation:"共有 4 个待估参数，至少需要 4 组观测值。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:20,stem:"多元线性回归模型的矩阵 OLS 估计量公式为 \\(\\hat{\\boldsymbol{\\beta}} =\\)_____。",answers:["(X'X)^(-1)X'Y","(X^TX)^{-1}X^TY","(X′X)⁻¹X′Y"],points:1,chapterId:3,recitationQuestionId:20,explanation:"前提是矩阵 \\(X\\) 列满秩（不存在完全多重共线性）。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:21,stem:"对参数施加若干个线性约束条件的计量经济模型，一般被称为_____。",answers:["受约束回归","受约束回归模型","受约束模型"],points:1,chapterId:3,recitationQuestionId:25,explanation:"2022–2023 期末填空第 4 题。",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末填空第 4 题"},{id:22,stem:"一般而言，受约束回归模型的残差平方和 \\(RSS_R\\) 总是_____无约束回归模型的残差平方和 \\(RSS_U\\)。",answers:["大于等于","不小于","大于"],points:1,chapterId:3,recitationQuestionId:25,explanation:"施加约束限制了优化空间，最小 RSS 不可能变小。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:23,stem:"调整的可决系数 \\(\\bar{R}^2\\) 通过引入_____惩罚项，消除了解释变量个数对 \\(R^2\\) 的影响。",answers:["自由度"],points:1,chapterId:3,recitationQuestionId:23,explanation:"公式为 \\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)}\\)。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:24,stem:"双对数模型 \\(\\ln Y = \\beta_0 + \\beta_1 \\ln X + u\\) 中，参数 \\(\\beta_1\\) 衡量的是 \\(Y\\) 关于 \\(X\\) 的_____。",answers:["弹性","常弹性"],points:1,chapterId:4,recitationQuestionId:30,explanation:"\\(X\\) 每增加 1%，\\(Y\\) 平均变化 \\(\\beta_1\\%\\)。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:25,stem:"将非线性回归模型转化为线性回归模型常用的数学处理方法有直接置换法、_____和级数展开法。",answers:["对数变换法","对数变换"],points:1,chapterId:4,recitationQuestionId:28,explanation:"试题四填空第 5 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题四填空第 5 题"},{id:26,stem:"以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在异方差性。",answers:["截面","横截面"],points:1,chapterId:5,recitationQuestionId:33,explanation:"试题三填空第 2 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题三填空第 2 题"},{id:27,stem:"加权最小二乘法（WLS）常用于修正模型存在的_____问题。",answers:["异方差","异方差性"],points:1,chapterId:5,recitationQuestionId:37,explanation:"2022–2023 期末填空第 6 题。",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末填空第 6 题"},{id:28,stem:"普通最小二乘法（OLS）和加权最小二乘法（WLS）都是_____的特例。",answers:["广义最小二乘法","GLS"],points:1,chapterId:5,recitationQuestionId:38,explanation:"试题二填空第 5 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题二填空第 5 题"},{id:29,stem:"以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在序列相关性。",answers:["时间序列","时序"],points:1,chapterId:6,recitationQuestionId:40,explanation:"试题一填空第 4 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一填空第 4 题"},{id:30,stem:"Durbin-Watson 检验法（DW 检验）常用于检验模型是否存在_____问题。",answers:["序列相关","自相关","一阶自相关","序列相关性"],points:1,chapterId:6,recitationQuestionId:42,explanation:"2019–2020 期末填空第 5 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末填空第 5 题"},{id:31,stem:"广义差分方程法常用于修正模型存在的_____问题。",answers:["序列相关","自相关","序列相关性"],points:1,chapterId:6,recitationQuestionId:44,explanation:"2022–2023 期末填空第 6 题。",sourceCategory:"past_exam",sourceLabel:"2022–2023 期末填空第 6 题"},{id:32,stem:"DW 统计量与残差一阶自相关系数 \\(\\hat{\\rho}\\) 的近似关系式为 \\(DW \\approx\\)_____。",answers:["2(1-ρ)","2(1-\\rho)","2(1 - ρ)"],points:1,chapterId:6,recitationQuestionId:42,explanation:"当 \\(\\rho=0\\) 时 \\(DW \\approx 2\\)；\\(\\rho=1\\) 时 \\(DW \\approx 0\\)；\\(\\rho=-1\\) 时 \\(DW \\approx 4\\)。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:33,stem:"用于检验高阶序列相关的 LM 检验（BG 检验）在大样本下统计量 \\(LM = (T - p)R^2\\) 渐近服从_____分布。",answers:["卡方","χ²(p)","chi-square"],points:1,chapterId:6,recitationQuestionId:43,explanation:"自由度为检验的滞后阶数 \\(p\\)。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:34,stem:"在多元线性回归模型中，解释变量之间呈现高度线性关系的现象称为_____。",answers:["多重共线性"],points:1,chapterId:7,recitationQuestionId:47,explanation:"试题一填空第 3 题。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一填空第 3 题"},{id:35,stem:"方差膨胀因子（VIF）常用于检验模型是否存在_____问题。",answers:["多重共线性"],points:1,chapterId:7,recitationQuestionId:49,explanation:"2019–2020 期末填空第 5 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末填空第 5 题"},{id:36,stem:"计量模型一旦出现内生解释变量（\\(\\operatorname{Cov}(X, u) \\neq 0\\)），OLS 估计量失效，此时可改用_____法（写一种即可）。",answers:["工具变量","IV","两阶段最小二乘","2SLS"],points:1,chapterId:8,recitationQuestionId:53,explanation:"2019–2020 期末填空第 6 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末填空第 6 题"},{id:37,stem:"狭义工具变量法（IV）参数估计量在小样本下是有偏的，但在大样本下具有_____。",answers:["一致性","渐近无偏性"],points:1,chapterId:8,recitationQuestionId:54,explanation:"复习题库填空第 5 题：小样本有偏，大样本一致。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 复习题库填空"},{id:38,stem:"对于分类定性变量，建模时常构造成只取 0 或 1 的人工变量，这类变量称为_____。",answers:["虚拟变量"],points:1,chapterId:8,recitationQuestionId:59,explanation:"2019–2020 期末填空第 4 题。",sourceCategory:"past_exam",sourceLabel:"2019–2020 期末填空第 4 题"},{id:39,stem:"对包含截距项的回归模型，若将四季（春、夏、秋、冬）引入模型，需设置_____个季节虚拟变量。",answers:["3"],points:1,chapterId:8,recitationQuestionId:60,explanation:"试题二填空第 3 题；\\(m - 1 = 4 - 1 = 3\\)。",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题二填空第 3 题"},{id:40,stem:"若将两个非平稳且不存在协整关系的时间序列直接回归，出现高 \\(R^2\\) 与低 DW 值的假象称为_____。",answers:["伪回归","谬误回归"],points:1,chapterId:8,recitationQuestionId:64,explanation:"第 8.4 节核心考点，需先做单位根检验与差分/协整分析。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"}],we=[{id:1,stem:"弗里希将计量经济学定义为（ ）三者的结合。",options:{A:"经济理论、统计学和数学",B:"管理学、统计学和数学",C:"管理学、会计学和数学",D:"经济学、会计学和数学"},correctKey:"A",rationale:"Econometrics = 经济理论（定性指导）+ 统计学（数据收集与检验）+ 数学（方程表达与推导）。",points:1,chapterId:1,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:2,stem:"狭义计量经济学模型是指（ ）。",options:{A:"投入产出模型",B:"数学规划模型",C:"包含随机方程的经济数学模型",D:"模糊数学模型"},correctKey:"C",rationale:"计量经济模型用随机性数学方程（包含随机干扰项 \\(u\\)）刻画经济变量间的数量因果关系。",points:1,chapterId:1,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:3,stem:"在同一时点上，由不同统计单位的相同统计指标组成的数据是（ ）。",options:{A:"时间序列数据",B:"面板数据",C:"横截面数据",D:"混合数据"},correctKey:"C",rationale:"时间固定、个体变化为横截面数据（如某年全国 31 省 GDP）；个体固定、时间变化为时间序列数据。",points:1,chapterId:1,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:4,stem:"下列哪一项不属于计量经济学理论模型设计环节的要求？（ ）",options:{A:"确定模型所包含的变量",B:"确定模型的函数形式",C:"拟定待估计参数的理论期望符号或范围",D:"收集和分析样本数据"},correctKey:"D",rationale:"2019–2020 期末单选第 3 题：收集样本数据是建模中独立的数据获取步骤，不属于理论模型设定。",points:1,chapterId:1,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 3 题"},{id:5,stem:"下列哪一项不属于计量经济学检验的内容？（ ）",options:{A:"模型整体线性的显著性检验",B:"多重共线性检验",C:"异方差检验",D:"序列相关性检验"},correctKey:"A",rationale:"2019–2020 期末单选第 1 题：模型整体 F 检验属于“统计学检验”，不是“计量经济学准则检验”。",points:1,chapterId:1,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 1 题"},{id:6,stem:"下列回归结果中，没有通过经济意义检验的是（ ）。",options:{A:"消费 = 500 + 0.8 × 收入",B:"商品需求量 = 10 + 0.8 × 收入 + 0.9 × 价格",C:"商品供给量 = 20 + 0.75 × 价格",D:"产出 = 0.65 × 资本^0.6 × 劳动^0.4"},correctKey:"B",rationale:"需求定律要求商品需求量与自身价格呈负相关，选项 B 中价格系数为 +0.9，违背经济理论。",points:1,chapterId:1,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:7,stem:"在计量经济模型中，由模型系统内部因素决定、表现为具一定概率分布且受其他变量影响的随机变量称为（ ）。",options:{A:"内生变量",B:"外生变量",C:"滞后变量",D:"前定变量"},correctKey:"A",rationale:"原题库文档误标为 B，正确应为 **A 内生变量**！内生变量是模型求解的“果”；外生变量与滞后变量合称前定变量。",points:1,chapterId:1,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章第6题（勘误修正）"},{id:8,stem:"经济计量分析工作的四个基本步骤依次是（ ）。",options:{A:"设定模型、检验模型、估计模型、改进模型",B:"设定模型、估计参数、检验模型、应用模型",C:"估计模型、应用模型、检验模型、改进模型",D:"检验模型、估计参数、设定模型、应用模型"},correctKey:"B",rationale:"标准流程：设定模型 → 收集数据与估计参数 → 四大检验 → 结构分析/预测/政策评价。",points:1,chapterId:1,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:9,stem:"计量经济学成为一门独立学科的标志是（ ）。",options:{A:"1930 年世界计量经济学会成立",B:"1933 年《计量经济学》（Econometrica）会刊创刊",C:"1969 年诺贝尔经济学奖设立",D:"1926 年弗里希提出 Econometrics 一词"},correctKey:"B",rationale:"1933 年创刊《Econometrica》标志着计量经济学作为独立学科正式诞生。",points:1,chapterId:1,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:10,stem:"外生变量和滞后变量统称为（ ）。",options:{A:"控制变量",B:"解释变量",C:"被解释变量",D:"前定变量"},correctKey:"D",rationale:"在当期模型求解之前已经确定数值的变量（外生变量与滞后变量）统称为前定变量。",points:1,chapterId:1,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:11,stem:"同一统计指标、同一统计单位按时间先后顺序记录形成的数据列是（ ）。",options:{A:"时期数据",B:"混合数据",C:"时间序列数据",D:"横截面数据"},correctKey:"C",rationale:"按时间顺序排列、反映同一主体动态演变的数据即为时间序列数据。",points:1,chapterId:1,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:12,stem:"描述微观主体经济活动中变量关系的计量经济模型称为（ ）。",options:{A:"微观计量经济模型",B:"宏观计量经济模型",C:"理论计量经济模型",D:"应用计量经济模型"},correctKey:"A",rationale:"按研究经济对象层次划分，分为微观与宏观计量经济模型。",points:1,chapterId:1,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:13,stem:"计量经济学是（ ）的一个分支学科。",options:{A:"统计学",B:"数学",C:"经济学",D:"数理统计学"},correctKey:"C",rationale:"计量经济学本质上是运用数学与统计工具揭示经济规律的经济学分支学科。",points:1,chapterId:1,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章"},{id:14,stem:"相关分析与回归分析中，对变量随机性的典型假定区别是：回归分析中（ ）。",options:{A:"解释变量和被解释变量都是随机变量",B:"解释变量为非随机变量，被解释变量为随机变量",C:"解释变量和被解释变量都为非随机变量",D:"解释变量为随机变量，被解释变量为非随机变量"},correctKey:"B",rationale:"相关分析中两变量地位对称且均随机；经典回归中 \\(Y\\) 随机，\\(X\\) 非随机（或在给定 \\(X\\) 条件下分析）。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:15,stem:"下列哪一个式子正确表示了总体回归模型（PRM）？（ ）",options:{A:"\\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)",B:"\\(E(Y_i \\mid X_i) = \\beta_0 + \\beta_1 X_i\\)",C:"\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)",D:"\\(Y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i + e_i\\)"},correctKey:"C",rationale:"含真实参数 \\(\\beta\\) 与随机干扰项 \\(u_i\\) 的为总体回归模型；B 为总体回归函数；D 为样本回归模型。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:16,stem:"经典假定中随机干扰项 \\(u_i\\) 具有零均值是指（ ）。",options:{A:"\\(E(u_i \\mid X_i) = 0\\)",B:"残差项 \\(e_i\\) 的期望恒为 0",C:"每个观测点的 \\(u_i\\) 取值都等于 0",D:"\\(u_i\\) 的样本观测平均值必然为 0"},correctKey:"A",rationale:"零均值是总体条件期望性质 \\(E(u_i \\mid X_i) = 0\\)，不是说每个具体误差都为零。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:17,stem:"普通最小二乘法（OLS）确定样本回归方程的准则是使（ ）最小。",options:{A:"\\(\\left|\\sum (Y_i - \\hat{Y}_i)\\right|\\)",B:"\\(\\sum |Y_i - \\hat{Y}_i|\\)",C:"\\(\\sum (Y_i - \\hat{Y}_i)^2\\)",D:"\\(\\sum (Y_i - \\bar{Y})^2\\)"},correctKey:"C",rationale:"OLS 最小化残差平方和 \\(RSS = \\sum e_i^2 = \\sum (Y_i - \\hat{Y}_i)^2\\)。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:18,stem:"假定满足经典线性回归假设，关于 OLS 样本回归直线 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\) 的性质，不正确的是（ ）。",options:{A:"必然通过样本均值点 \\((\\bar{X}, \\bar{Y})\\)",B:"残差 \\(e_i\\) 的均值为 0（常数）",C:"拟合值 \\(\\hat{Y}_i\\) 的平均值与 \\(Y_i\\) 的平均值相等",D:"残差 \\(e_i\\) 与解释变量 \\(X_i\\) 之间存在一定相关性"},correctKey:"D",rationale:"2022–2023 期末单选第 3 题：由 OLS 正规方程必有 \\(\\sum e_i X_i = 0\\)，残差与 \\(X_i\\) 样本正交不相关。",points:1,chapterId:2,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 3 题"},{id:19,stem:"参数估计量 \\(\\hat{\\beta}\\) 具备“有效性”是指（ ）。",options:{A:"\\(\\operatorname{Var}(\\hat{\\beta}) = 0\\)",B:"在所有线性无偏估计量中 \\(\\operatorname{Var}(\\hat{\\beta})\\) 最小",C:"\\(\\hat{\\beta} - \\beta = 0\\)",D:"残差平方和为零"},correctKey:"B",rationale:"有效性即最小方差性：相同样本下估计量的抽样波动最小。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:20,stem:"总离差平方和 TSS、回归平方和 ESS 与残差平方和 RSS 的恒等关系是（ ）。",options:{A:"\\(RSS = TSS + ESS\\)",B:"\\(TSS = ESS + RSS\\)",C:"\\(ESS = RSS - TSS\\)",D:"\\(ESS = TSS + RSS\\)"},correctKey:"B",rationale:"总波动 = 被回归线解释的波动 + 未被解释的残差波动，即 \\(TSS = ESS + RSS\\)。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:21,stem:"下面哪一组一元回归方程与相关系数必定是错误的？（ ）",options:{A:"\\(\\hat{Y} = 30 + 0.2X, \\; r = 0.8\\)",B:"\\(\\hat{Y} = -75 + 1.5X, \\; r = 0.91\\)",C:"\\(\\hat{Y} = 5 - 2.1X, \\; r = 0.78\\)",D:"\\(\\hat{Y} = -12 - 3.5X, \\; r = -0.96\\)"},correctKey:"C",rationale:"一元回归中斜率 \\(\\hat{\\beta}_1 = r \\cdot \\frac{S_Y}{S_X}\\)，故斜率与相关系数 \\(r\\) 必须同号！C 中斜率负而 \\(r\\) 正，必错。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:22,stem:"已知两个正相关变量的一元线性回归模型 \\(R^2 = 0.64\\)，则二者的相关系数 \\(r\\) 为（ ）。",options:{A:"0.32",B:"0.40",C:"0.64",D:"0.80"},correctKey:"D",rationale:"一元回归中 \\(r^2 = R^2 = 0.64\\)，且两变量正相关，故 \\(r = +\\sqrt{0.64} = 0.80\\)。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:23,stem:"用样本量 \\(n = 30\\) 估计一元线性回归模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)，在 \\(\\alpha = 0.05\\) 下检验 \\(H_0: \\beta_1 = 0\\)（双侧）的临界值为（ ）。",options:{A:"\\(t_{0.05}(30)\\)",B:"\\(t_{0.025}(30)\\)",C:"\\(t_{0.05}(28)\\)",D:"\\(t_{0.025}(28)\\)"},correctKey:"D",rationale:"双侧检验用 \\(\\alpha/2 = 0.025\\)，一元回归自由度为 \\(n - 2 = 30 - 2 = 28\\)。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:24,stem:"在区间预测中，如果总体随机误差项方差 \\(\\sigma^2\\) 越大，则（ ）。",options:{A:"预测区间越宽，预测精度越低",B:"预测区间越宽，预测误差越小",C:"预测区间越窄，预测精度越高",D:"预测区间宽度不变"},correctKey:"A",rationale:"预测区间半宽正比于 \\(\\hat{\\sigma}\\)，随机波动越大，区间越宽、精度越低。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:25,stem:"回归方程 \\(\\hat{Y} = 356 - 1.5X\\)（\\(X\\) 为产量台数，\\(Y\\) 为单位成本元/台）说明（ ）。",options:{A:"产量每增加 1 台，单位成本增加 356 元",B:"产量每增加 1 台，单位成本精确减少 1.5 元",C:"产量每增加 1 台，单位成本平均增加 356 元",D:"产量每增加 1 台，单位成本平均减少 1.5 元"},correctKey:"D",rationale:"回归方程刻画的是条件期望变化，必须强调“平均”减少 1.5 元。",points:1,chapterId:2,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:26,stem:"变量之间的关系可以分为两大类，分别是（ ）。",options:{A:"函数关系与相关关系",B:"线性相关关系和非线性相关关系",C:"正相关关系和负相关关系",D:"简单相关关系和复杂相关关系"},correctKey:"A",rationale:"确定性关系为函数关系，不确定性统计依存关系为相关关系。",points:1,chapterId:2,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章"},{id:27,stem:"相关关系是指（ ）。",options:{A:"变量间的非独立关系",B:"变量间的确定因果关系",C:"变量间的函数关系",D:"变量间不确定性的依存关系"},correctKey:"D",rationale:"相关关系不唯一确定取值，但存在统计上的相互依存趋势。",points:1,chapterId:2,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章"},{id:28,stem:"对一元线性回归模型进行斜率 \\(t\\) 检验时，若 \\(|t| > t_{\\alpha/2}(n-2)\\)，则（ ）。",options:{A:"拒绝 \\(H_0: \\beta_1 = 0\\)，说明解释变量显著",B:"接受 \\(H_0: \\beta_1 = 0\\)，说明解释变量不显著",C:"说明 \\(\\hat{\\beta}_1\\) 必然无偏",D:"说明模型拟合优度 \\(R^2 = 1\\)"},correctKey:"A",rationale:"\\(|t|\\) 落入拒绝域，以 \\(1 - \\alpha\\) 的置信度拒绝斜率为零的原假设。",points:1,chapterId:2,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章"},{id:29,stem:"在一元线性回归中，\\(Y_i\\) 的拟合值与观测值的残差平方和 \\(\\sum e_i^2 = 0\\) 意味着（ ）。",options:{A:"样本相关系数 \\(r = 0\\)",B:"\\(R^2 = 1\\)，所有样本点完全落在回归直线上",C:"斜率估计值 \\(\\hat{\\beta}_1 = 0\\)",D:"截距项 \\(\\hat{\\beta}_0 = 0\\)"},correctKey:"B",rationale:"\\(RSS = 0\\) 说明无任何拟合残差，\\(R^2 = 1 - 0 = 1\\)。",points:1,chapterId:2,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章"},{id:30,stem:"在样本量不变的条件下，欲缩小回归参数置信区间的宽度，应当（ ）。",options:{A:"降低置信度 \\(1 - \\alpha\\) 或提高拟合优度",B:"提高置信度 \\(1 - \\alpha\\)",C:"使 \\(X\\) 的观测值更加集中",D:"减小样本容量 \\(n\\)"},correctKey:"A",rationale:"降低置信度减小临界值 \\(t_{\\alpha/2}\\)，提高拟合优度减小 \\(\\hat{\\sigma}\\)，均会收窄置信区间。",points:1,chapterId:2,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章"},{id:31,stem:"与一元线性回归相比，多元线性回归模型新增的一条基本假定是（ ）。",options:{A:"随机干扰项期望为零",B:"随机干扰项同方差",C:"随机干扰项无自相关",D:"解释变量之间无完全多重共线性"},correctKey:"D",rationale:"多元回归需要 \\((X'X)\\) 可逆，因此必须新增解释变量矩阵 \\(X\\) 列满秩（无完全多重共线性）假定。",points:1,chapterId:3,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:32,stem:"对于有截距的 \\(k\\) 元线性模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\)（样本量为 \\(n\\)），下列说法错误的是（ ）。",options:{A:"\\(\\mathbf{Y}\\) 是 \\(n \\times 1\\) 列向量",B:"\\(\\mathbf{X}\\) 是 \\(n \\times k\\) 矩阵",C:"\\(\\boldsymbol{\\beta}\\) 是 \\((k+1) \\times 1\\) 列向量",D:"\\(\\mathbf{u}\\) 是 \\(n \\times 1\\) 列向量"},correctKey:"B",rationale:"2019–2020 期末单选第 4 题：因为包含截距项，设计矩阵 \\(\\mathbf{X}\\) 必须多一列全 1 向量，维度应为 \\(n \\times (k+1)\\)。",points:1,chapterId:3,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 4 题"},{id:33,stem:"在经典假设下用 OLS 估计有截距的 \\(k\\) 元模型，关于 \\(\\hat{\\boldsymbol{\\beta}}\\) 方差协方差矩阵的说法错误的是（ ）。",options:{A:"理论公式为 \\(\\sigma^2 (\\mathbf{X}'\\mathbf{X})^{-1}\\)",B:"它的对角线元素全部相等",C:"它的维度是 \\((k+1) \\times (k+1)\\)",D:"它是一个对称方阵"},correctKey:"B",rationale:"2019–2020 期末单选第 6 题：对角线元素为各参数的方差 \\(\\operatorname{Var}(\\hat{\\beta}_j)\\)，一般互不相等。",points:1,chapterId:3,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 6 题"},{id:34,stem:"带截距的三元线性回归模型估计得 \\(\\sum e_i^2 = 800\\)，样本容量 \\(n = 24\\)，则 \\(\\hat{\\sigma}^2\\) 为（ ）。",options:{A:"33.33",B:"40.00",C:"38.09",D:"36.36"},correctKey:"B",rationale:"2022–2023 期末单选第 4 题：带截距三元共有 4 个参数，自由度 \\(24 - 4 = 20\\)，故 \\(\\hat{\\sigma}^2 = 800 / 20 = 40\\)。",points:1,chapterId:3,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 4 题"},{id:35,stem:"关于调整可决系数 \\(\\bar{R}^2\\) 与普通可决系数 \\(R^2\\) 的关系，叙述不正确的是（ ）。",options:{A:"\\(\\bar{R}^2\\) 与 \\(R^2\\) 均非负",B:"判断多元回归模型拟合优度时一般使用 \\(\\bar{R}^2\\)",C:"模型包含的解释变量个数越多，\\(\\bar{R}^2\\) 与 \\(R^2\\) 相差越大",D:"只要包含截距在内的参数个数大于 1 且 \\(R^2 < 1\\)，则 \\(\\bar{R}^2 < R^2\\)"},correctKey:"A",rationale:"2022–2023 期末单选第 6 题：当拟合很差且解释变量过多时，\\(\\bar{R}^2\\) 完全可能为**负值**！",points:1,chapterId:3,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 6 题"},{id:36,stem:"多元回归模型整体显著性 F 检验统计量（含截距，\\(k\\) 为解释变量个数）表示为（ ）。",options:{A:"\\(\\frac{ESS/(n-k-1)}{RSS/k}\\)",B:"\\(\\frac{ESS/k}{RSS/(n-k-1)}\\)",C:"\\(\\frac{R^2/(n-k-1)}{(1-R^2)/k}\\)",D:"\\(\\frac{TSS/k}{RSS/(n-k-1)}\\)"},correctKey:"B",rationale:"分子是解释部分的均方 \\(ESS/k\\)，分母是残差均方 \\(RSS/(n-k-1)\\)，等价于 \\(\\frac{R^2/k}{(1-R^2)/(n-k-1)}\\)。",points:1,chapterId:3,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:37,stem:"当多元回归模型的 \\(R^2 = 1\\) 时，整体显著性检验统计量 \\(F\\) 的取值为（ ）。",options:{A:"-1",B:"0",C:"1",D:"\\(+\\infty\\)"},correctKey:"D",rationale:"\\(R^2 = 1\\) 时分母 \\(1 - R^2 = 0\\)，故 \\(F \\to +\\infty\\)。",points:1,chapterId:3,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:38,stem:"在 \\(n = 30\\)、包含 3 个解释变量的带截距多元回归中，\\(R^2 = 0.8500\\)，则 \\(\\bar{R}^2\\) 约为（ ）。",options:{A:"0.8603",B:"0.8389",C:"0.8655",D:"0.8327"},correctKey:"D",rationale:"\\(\\bar{R}^2 = 1 - (1 - 0.85) \\times \\frac{30-1}{30-3-1} = 1 - 0.15 \\times \\frac{29}{26} \\approx 0.8327\\)。",points:1,chapterId:3,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:39,stem:"多元线性回归中，每新增一个解释变量，普通可决系数 \\(R^2\\) 将（ ）。",options:{A:"一定减小",B:"不变或增大（单调不减）",C:"先增大后减小",D:"可能变为负数"},correctKey:"B",rationale:"加入新变量不会增大最小 RSS，故 \\(R^2\\) 绝不会下降，必须使用 \\(\\bar{R}^2\\) 判断是否真的改善拟合。",points:1,chapterId:3,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章"},{id:40,stem:"含截距二元模型 \\(Y_i = \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + u_i\\) 总体 F 检验的原假设是（ ）。",options:{A:"\\(H_0: \\beta_0 = \\beta_1 = \\beta_2 = 0\\)",B:"\\(H_0: \\beta_1 = \\beta_2 = 0\\)",C:"\\(H_0: \\beta_1 = 0\\)",D:"\\(H_0: \\beta_2 \\neq 0\\)"},correctKey:"B",rationale:"整体 F 检验只检验**斜率参数**是否同时为 0，不包含截距项 \\(\\beta_0\\)。",points:1,chapterId:3,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章"},{id:41,stem:"某不含截距的三元回归估计得 \\(\\sum e_t^2 = 800\\)，样本容量 \\(n = 24\\)，则 \\(\\hat{\\sigma}^2\\) 为（ ）。",options:{A:"33.33",B:"40.00",C:"38.10",D:"36.36"},correctKey:"C",rationale:"不含截距仅 3 个参数，自由度为 \\(24 - 3 = 21\\)，故 \\(\\hat{\\sigma}^2 = 800 / 21 \\approx 38.10\\)（对比带截距题为 40）。",points:1,chapterId:3,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章"},{id:42,stem:"利用 Chow 检验检验两组样本回归结构是否发生突变时，检验统计量服从（ ）。",options:{A:"正态分布",B:"t 分布",C:"F 分布",D:"均匀分布"},correctKey:"C",rationale:"Chow 检验本质上是受约束回归 F 检验，比较合并回归 \\(RSS_R\\) 与分组回归 \\(RSS_1 + RSS_2\\)。",points:1,chapterId:3,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章"},{id:43,stem:"以下模型中，属于（参数）线性回归模型的是（ ）。",options:{A:"\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i^2\\)",B:"\\(E(Y_i \\mid X_i) = \\beta_1 + \\sqrt{\\beta_2} X_i\\)",C:"\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2^2 X_i\\)",D:"\\(Y_i = \\beta_1 + X_i / \\beta_2 + u_i\\)"},correctKey:"A",rationale:"2022–2023 期末单选第 2 题：只需看待估参数 \\(\\beta\\) 是否都是一次线性进入，变量 \\(X_i^2\\) 平方完全不影响参数线性性。",points:1,chapterId:4,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 2 题"},{id:44,stem:"以下模型中，不属于参数线性回归模型的是（ ）。",options:{A:"\\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)",B:"\\(Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i\\)",C:"\\(Y_i = \\beta_1 + \\beta_2^2 X_i + u_i\\)",D:"\\(Y_i = \\beta_1 + \\beta_2 (1/X_i) + u_i\\)"},correctKey:"C",rationale:"2019–2020 期末单选第 2 题：C 中参数出现平方项 \\(\\beta_2^2\\)，不是参数线性模型。",points:1,chapterId:4,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 2 题"},{id:45,stem:"估计得人均消费对人均收入的回归方程为 \\(\\ln \\hat{Y}_i = 2.00 + 0.75 \\ln X_i\\)，这表示收入每增加 1%，消费支出平均增加（ ）。",options:{A:"0.20%",B:"0.75%",C:"2.00%",D:"7.50%"},correctKey:"B",rationale:"2022–2023 期末单选第 1 题：双对数模型的斜率直接就是弹性，即 0.75%。",points:1,chapterId:4,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 1 题"},{id:46,stem:"在半对数模型 \\(Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\) 中，参数 \\(\\beta_1\\) 表示（ ）。",options:{A:"\\(X\\) 的绝对变化引起 \\(Y\\) 的绝对变化",B:"\\(Y\\) 关于 \\(X\\) 的弹性",C:"\\(X\\) 的相对变化引起 \\(Y\\) 期望值的绝对变化",D:"\\(X\\) 的绝对变化引起 \\(Y\\) 的相对变化"},correctKey:"C",rationale:"线性-对数模型（lin-log）：\\(\\Delta Y \\approx \\beta_1 (\\Delta X / X)\\)，即 \\(X\\) 变 1%，\\(Y\\) 平均变 \\(\\beta_1/100\\) 单位。",points:1,chapterId:4,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:47,stem:"在柯布—道格拉斯生产函数 \\(\\ln Q = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u\\) 中，若 \\(\\beta_1 + \\beta_2 = 1\\)，则表明（ ）。",options:{A:"规模报酬递增",B:"规模报酬递减",C:"规模报酬不变",D:"资本与劳动弹性相等"},correctKey:"C",rationale:"\\(\\beta_1 + \\beta_2 > 1\\) 递增、\\(= 1\\) 不变、\\(< 1\\) 递减。",points:1,chapterId:4,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:48,stem:"在半对数增长模型 \\(\\ln Y_t = \\beta_0 + \\beta_1 t + u_t\\) 中，斜率 \\(\\beta_1\\) 近似表示 \\(Y\\) 的（ ）。",options:{A:"每期绝对增长量",B:"每期相对变化率（瞬时增长率）",C:"长期弹性",D:"边际倾向"},correctKey:"B",rationale:"\\(\\frac{d \\ln Y}{dt} = \\frac{dY/Y}{dt} = \\beta_1\\)，乘以 100% 即为每期百分比增长率。",points:1,chapterId:4,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第4章"},{id:49,stem:"关于比较两个回归模型的 \\(R^2\\) 大小，下列做法正确的是（ ）。",options:{A:"直接比较 \\(Y \\sim X\\) 与 \\(\\ln Y \\sim \\ln X\\) 的 \\(R^2\\)",B:"直接比较 \\(\\ln Y \\sim X\\) 与 \\(\\ln Y \\sim \\ln X\\) 的 \\(R^2\\)",C:"直接比较 \\(1/Y \\sim X\\) 与 \\(Y \\sim X\\) 的 \\(R^2\\)",D:"任何两个模型的 \\(R^2\\) 都可直接比较"},correctKey:"B",rationale:"只有**被解释变量形式完全相同**（TSS 相同）的模型才允许直接比较 \\(R^2\\) 或 \\(\\bar{R}^2\\)！",points:1,chapterId:4,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第4章"},{id:50,stem:"下列哪一种数学表达式刻画了随机干扰项存在异方差性？（ ）",options:{A:"\\(E(u_i) = 0\\)",B:"\\(E(u_i u_j) = 0 \\;(i \\neq j)\\)",C:"\\(E(u_i^2) = \\sigma^2\\)（常数）",D:"\\(E(u_i^2) = \\sigma_i^2\\)（随 \\(i\\) 变化）"},correctKey:"D",rationale:"异方差即不同观测点的干扰项方差不再是同一常数，而是 \\(\\sigma_i^2\\)。",points:1,chapterId:5,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:51,stem:"若回归模型存在异方差性，则普通最小二乘（OLS）估计量（ ）。",options:{A:"无偏且有效",B:"无偏且一致，但非有效",C:"有偏但有效",D:"有偏且非有效"},correctKey:"B",rationale:"异方差不破坏线性性与无偏性，但破坏最小方差性（非有效），且常规标准误有偏导致 t/F 检验失真。",points:1,chapterId:5,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:52,stem:"下列方法中，不是用于检验异方差性的是（ ）。",options:{A:"怀特检验（White）",B:"戈里瑟检验（Glejser）",C:"戈德菲尔德—匡特检验（G-Q）",D:"方差膨胀因子检验（VIF）"},correctKey:"D",rationale:"VIF 是检验多重共线性的指标，不是检验异方差的方法。",points:1,chapterId:5,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:53,stem:"给定模型 \\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)，已知 \\(\\operatorname{Var}(u_i) = \\sigma^2 f(X_i)\\)，正确的 WLS 变换是两端同时（ ）。",options:{A:"除以 \\(f(X_i)\\)",B:"除以 \\(\\sqrt{f(X_i)}\\)",C:"除以 \\(f^2(X_i)\\)",D:"乘以 \\(f(X_i)\\)"},correctKey:"B",rationale:"2022–2023 期末单选第 8 题：除以标准差比例因子 \\(\\sqrt{f(X_i)}\\)，新误差方差为 \\(\\frac{\\sigma^2 f(X_i)}{f(X_i)} = \\sigma^2\\)。",points:1,chapterId:5,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 8 题"},{id:54,stem:"如果随机干扰项方差正比于 \\(X_i^2\\)，用加权最小二乘法（WLS）修正时，乘数权重 \\(w_i\\) 应选为（ ）。",options:{A:"\\(w_i = 1 / S_{Y_i}\\)",B:"\\(w_i = 1 / X_i\\)",C:"\\(w_i = 1 / \\sqrt{X_i}\\)",D:"\\(w_i = 1 / \\hat{Y}_i\\)"},correctKey:"B",rationale:"2019–2020 期末单选第 7 题：\\(\\sqrt{X_i^2} = |X_i|\\)，故模型两边同除以 \\(X_i\\)（权重 \\(1/X_i\\)）。",points:1,chapterId:5,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 7 题"},{id:55,stem:"加权最小二乘法克服异方差的主要原理是通过赋予不同观测点不同权数，即（ ）。",options:{A:"重视大误差的作用，轻视小误差的作用",B:"重视小误差的作用，轻视大误差的作用",C:"给所有观测点赋予相同权重",D:"直接剔除方差大的全部样本"},correctKey:"B",rationale:"方差小的点信息更可靠，赋较大权数 \\(1/\\sigma_i\\)；方差大的点噪声大，赋较小权数。",points:1,chapterId:5,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章"},{id:56,stem:"Goldfeld-Quandt（G-Q）检验异方差时，排序后将样本分成两部分分别回归，其检验统计量服从（ ）。",options:{A:"t 分布",B:"F 分布",C:"卡方分布",D:"标准正态分布"},correctKey:"B",rationale:"两组残差均方之比 \\(F = \\frac{RSS_2/df_2}{RSS_1/df_1} \\sim F(df_2, df_1)\\)。",points:1,chapterId:5,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章"},{id:57,stem:"White 异方差稳健标准误法的主要特点是（ ）。",options:{A:"同时改变 OLS 点估计值与标准误",B:"不改变 OLS 点估计值，仅修正标准误与 t/F 检验",C:"必须事先知道异方差的具体函数形式",D:"只能用于时间序列数据"},correctKey:"B",rationale:"White SE 直接沿用 \\(\\hat{\\beta}_{OLS}\\)，利用 \\(e_i^2\\) 构建大样本一致的协方差矩阵。",points:1,chapterId:5,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章"},{id:58,stem:"在 White 异方差检验中，若辅助回归含 \\(m\\) 个回归元（不含常数项），样本量为 \\(n\\)，统计量 \\(n R^2\\) 渐近服从（ ）。",options:{A:"\\(\\chi^2(m)\\)",B:"\\(\\chi^2(n - m)\\)",C:"\\(F(m, n-m)\\)",D:"\\(t(n - m)\\)"},correctKey:"A",rationale:"LM 型检验统计量 \\(n R^2\\) 渐近服从自由度为辅助回归斜率项个数 \\(m\\) 的卡方分布。",points:1,chapterId:5,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章"},{id:59,stem:"正确表达随机干扰项存在序列相关（自相关）的是（ ）。",options:{A:"\\(\\operatorname{Cov}(u_i, u_j) \\neq 0 \\;(i \\neq j)\\)",B:"\\(\\operatorname{Cov}(u_i, u_j) = 0 \\;(i \\neq j)\\)",C:"\\(\\operatorname{Cov}(X_i, X_j) \\neq 0 \\;(i \\neq j)\\)",D:"\\(\\operatorname{Cov}(X_i, u_i) \\neq 0\\)"},correctKey:"A",rationale:"序列相关专指不同时期/个体随机干扰项之间相关，不是 \\(X\\) 自身相关。",points:1,chapterId:6,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:60,stem:"关于 Durbin-Watson（DW）检验适用条件的说法，错误的是（ ）。",options:{A:"解释变量 \\(X\\) 非随机",B:"主模型不包含截距项",C:"随机干扰项为一阶自回归 AR(1) 形式",D:"解释变量中不含因变量的滞后项"},correctKey:"B",rationale:"2019–2020 期末单选第 10 题：DW 检验**必须**要求主模型**包含截距项**！",points:1,chapterId:6,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 10 题"},{id:61,stem:"已知回归模型 DW 统计量的值为 0.74，则相应的广义差分变量应为（ ）。",options:{A:"\\(Y_t - 0.63 Y_{t-1}, \\; X_t - 0.63 X_{t-1}\\)",B:"\\(Y_t - 0.74 Y_{t-1}, \\; X_t - 0.74 X_{t-1}\\)",C:"\\(Y_t - 0.26 Y_{t-1}, \\; X_t - 0.26 X_{t-1}\\)",D:"\\(Y_t - 0.37 Y_{t-1}, \\; X_t - 0.37 X_{t-1}\\)"},correctKey:"A",rationale:"2022–2023 期末单选第 9 题：\\(\\hat{\\rho} = 1 - DW/2 = 1 - 0.74/2 = 0.63\\)。",points:1,chapterId:6,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 9 题"},{id:62,stem:"在 DW 检验中，若计算得到的 \\(DW\\) 值落在 \\(d_L < DW < d_U\\) 区间内，则结论是（ ）。",options:{A:"存在一阶正自相关",B:"存在一阶负自相关",C:"不存在一阶自相关",D:"无法判定（不确定区域）"},correctKey:"D",rationale:"\\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\) 是 DW 检验的两个盲区，不能下结论。",points:1,chapterId:6,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:63,stem:"一阶差分法修正自相关主要适用于一阶自相关系数 \\(\\rho\\) 满足（ ）的情形。",options:{A:"\\(\\rho \\approx 0\\)",B:"\\(\\rho \\approx 1\\)",C:"\\(\\rho \\approx -1\\)",D:"\\(0 < \\rho < 0.3\\)"},correctKey:"B",rationale:"一阶差分相当于取 \\(\\rho = 1\\) 的广义差分特例，仅在 \\(\\rho\\) 非常接近 1 时效果好。",points:1,chapterId:6,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:64,stem:"若样本残差一阶自相关系数接近于 \\(-1\\)，则 DW 统计量近似等于（ ）。",options:{A:"0",B:"1",C:"2",D:"4"},correctKey:"D",rationale:"\\(DW \\approx 2(1 - (-1)) = 4\\)。",points:1,chapterId:6,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:65,stem:"下列哪一种序列相关可以直接使用 DW 检验？（ ）",options:{A:"\\(u_t = \\rho u_{t-1} + v_t\\)",B:"\\(u_t = \\rho_1 u_{t-1} + \\rho_2 u_{t-2} + v_t\\)",C:"\\(u_t = v_t + \\theta v_{t-1}\\)",D:"模型包含滞后因变量 \\(Y_{t-1}\\) 时的自相关"},correctKey:"A",rationale:"DW 检验仅适用于一阶自回归 AR(1) 且不含滞后被解释变量的模型。",points:1,chapterId:6,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:66,stem:"当模型包含滞后被解释变量 \\(Y_{t-1}\\) 时，应选用哪一种统计量检验一阶自相关？（ ）",options:{A:"DW 检验",B:"Durbin h 检验或 BG（LM）检验",C:"G-Q 检验",D:"VIF 检验"},correctKey:"B",rationale:"含 \\(Y_{t-1}\\) 时 DW 偏向 2 失效，应使用大样本 Durbin h 检验或拉格朗日乘数 BG 检验。",points:1,chapterId:6,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:67,stem:"在时间序列存在常见正自相关时，直接用 OLS 估计通常会导致（ ）。",options:{A:"低估标准误，虚高 \\(|t|\\) 值，产生假显著",B:"高估标准误，压低 \\(|t|\\) 值",C:"参数估计量必然大样本不一致",D:"产生完全多重共线性"},correctKey:"A",rationale:"正自相关与趋势型 \\(X\\) 结合时会严重低估残差方差估计，使 t 检验过度拒绝原假设。",points:1,chapterId:6,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:68,stem:"Newey-West HAC 稳健标准误法主要解决（ ）。",options:{A:"完全多重共线性",B:"内生解释变量偏误",C:"异方差与序列相关并存时的标准误与推断失真",D:"虚拟变量陷阱"},correctKey:"C",rationale:"HAC（Heteroskedasticity and Autocorrelation Consistent）不改变点估计，仅修正方差协方差矩阵。",points:1,chapterId:6,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:69,stem:"对于二元回归模型，下列哪种关系表明存在多重共线性但不是完全共线性？（ ）",options:{A:"\\(X_{1i} + \\frac{1}{2} X_{2i} = 0\\)",B:"\\(X_{1i} e^{X_{2i}} + v_i = 0\\)",C:"\\(X_{1i} + \\frac{1}{2} X_{2i} + v_i = 0\\)（\\(v_i\\) 为小随机项）",D:"\\(X_{1i} + e^{X_{2i}} + v_i = 0\\)"},correctKey:"C",rationale:"2022–2023 期末单选第 7 题：A 是完全共线性；B、D 是非线性关系；C 是带随机项的近似线性关系。",points:1,chapterId:7,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 7 题"},{id:70,stem:"用方差膨胀因子（VIF）诊断多重共线性时，经验上当 \\(VIF_j\\) 大于（ ）时认为存在严重多重共线性。",options:{A:"1",B:"3",C:"5",D:"10"},correctKey:"D",rationale:"2022–2023 期末单选第 5 题：教材与本课采用经验阈值 \\(VIF_j > 10\\)（对应辅助回归 \\(R_j^2 > 0.9\\)）。",points:1,chapterId:7,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 5 题"},{id:71,stem:"如果模型存在较严重的多重共线性但仍坚持用 OLS 估计，下列说法错误的是（ ）。",options:{A:"在相同相关结构下模型的预测功能仍可能有意义",B:"参数估计量仍旧是无偏的",C:"在线性无偏估计量中 OLS 方差仍旧是最小的",D:"变量的显著性检验（t 检验）必然更显著"},correctKey:"D",rationale:"2019–2020 期末单选第 8 题：多重共线性会放大方差、压小 \\(|t|\\) 值，导致变量显著性检验难以拒绝原假设。",points:1,chapterId:7,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 8 题"},{id:72,stem:"在二元回归模型中，两解释变量相关系数 \\(r_{12} = 0.5\\) 与 \\(r_{12} = 0\\) 相比，参数估计量方差会变为原来的（ ）倍。",options:{A:"1.00",B:"1.33",C:"1.80",D:"2.00"},correctKey:"B",rationale:"\\(VIF = \\frac{1}{1 - r_{12}^2} = \\frac{1}{1 - 0.5^2} = \\frac{1}{0.75} \\approx 1.33\\)。",points:1,chapterId:7,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章"},{id:73,stem:"下列哪一种症状是多元回归存在严重多重共线性的典型表现？（ ）",options:{A:"\\(R^2\\) 很高且 F 显著，但单个解释变量的 t 检验大多不显著",B:"\\(R^2\\) 很低且 F 不显著，但所有 t 检验高度显著",C:"DW 统计量接近 0",D:"残差平方和恰好为 0"},correctKey:"A",rationale:"解释变量高度共线导致无法区分各自独立贡献，表现为整体显著但单个不显著。",points:1,chapterId:7,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章"},{id:74,stem:"若将某解释变量完全相同的数值以不同单位（如元和万元）同时放入同一回归模型，会导致（ ）。",options:{A:"异方差性",B:"序列相关性",C:"完全多重共线性",D:"模型内生性"},correctKey:"C",rationale:"\\(X_2 = 10000 X_1\\) 属于精确线性相关，矩阵 \\(X'X\\) 不可逆。",points:1,chapterId:7,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章"},{id:75,stem:"选择工具变量 \\(Z\\) 替代内生解释变量时，不需要满足的条件是（ ）。",options:{A:"与所替代的内生解释变量高度相关",B:"与随机干扰项不相关",C:"工具变量不能是随机变量",D:"与模型中其他外生解释变量不高度相关"},correctKey:"C",rationale:"2019–2020 期末单选第 9 题：工具变量完全可以是随机变量（如父母受教育年限、季度出生虚拟变量等），只要满足相关性与外生性即可。",points:1,chapterId:8,sourceCategory:"past_exam",sourceLabel:"2019–2020 期末单选第 9 题"},{id:76,stem:"使用两阶段最小二乘法（2SLS）或工具变量法（IV）得到的参数估计量具有的统计性质是（ ）。",options:{A:"小样本无偏、大样本一致",B:"小样本有偏、大样本一致",C:"小样本无偏、大样本不一致",D:"小样本有偏、大样本不一致"},correctKey:"B",rationale:"IV/2SLS 属于大样本渐近估计方法，小样本通常有偏，但样本量足够大时依概率收敛于真值（一致）。",points:1,chapterId:8,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"},{id:77,stem:"对于含有截距项的线性回归模型，将具有 \\(m\\) 个互斥属性的定性变量引入模型，需要设置的虚拟变量个数是（ ）。",options:{A:"\\(m\\)",B:"\\(m - 1\\)",C:"\\(m + 1\\)",D:"\\(m - k\\)"},correctKey:"B",rationale:"2022–2023 期末单选第 10 题：留出一个类别作为基准组（由截距承载），避免虚拟变量陷阱。",points:1,chapterId:8,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末单选第 10 题"},{id:78,stem:"假定正确模型为 \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + u\\)，若遗漏了与 \\(X_1\\) 相关的变量 \\(X_2\\)，则 \\(\\hat{\\beta}_1\\) 的 OLS 估计量是（ ）。",options:{A:"无偏且一致",B:"无偏但不一致",C:"有偏但一致",D:"有偏且不一致"},correctKey:"D",rationale:"遗漏与保留变量相关的变量会导致 \\(X_1\\) 产生内生性，OLS 既小样本有偏又大样本不一致。",points:1,chapterId:8,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章"},{id:79,stem:"若模型误加入了与真实模型无关的解释变量 \\(X_3\\)，则其余参数的 OLS 估计量是（ ）。",options:{A:"有偏且不一致",B:"有偏但一致",C:"无偏且一致，但方差变大（丧失有效性）",D:"无偏且方差更小"},correctKey:"C",rationale:"加入无关变量不破坏外生性故仍无偏一致，但浪费自由度并放大估计量方差。",points:1,chapterId:8,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章"},{id:80,stem:"检验解释变量是否存在内生性（即与误差项相关），最常用的检验是（ ）。",options:{A:"White 检验",B:"Hausman 检验",C:"DW 检验",D:"G-Q 检验"},correctKey:"B",rationale:"Hausman 检验通过比较 OLS 与 IV/2SLS 估计量（或第一阶段残差显著性）判断内生性。",points:1,chapterId:8,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章"},{id:81,stem:"在模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + \\beta_2 D_i X_i + u_i\\)（\\(D=1\\) 表示城镇，\\(D=0\\) 表示农村）中，这属于（ ）。",options:{A:"纯截距变动（加法）模型",B:"纯斜率变动（乘法）模型",C:"虚拟变量陷阱模型",D:"双对数弹性模型"},correctKey:"B",rationale:"交互项 \\(D_i X_i\\) 只改变了城镇与农村组的斜率（\\(\\beta_1 + \\beta_2\\) vs \\(\\beta_1\\)），截距相同。",points:1,chapterId:8,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章"},{id:82,stem:"当两个时间序列本身不平稳且无协整关系时直接做 OLS 回归，最容易出现（ ）。",options:{A:"高 \\(R^2\\)、高 \\(t\\) 值、极低 \\(DW\\) 值的伪回归",B:"低 \\(R^2\\)、低 \\(t\\) 值、\\(DW \\approx 2\\)",C:"完全多重共线性",D:"虚拟变量陷阱"},correctKey:"A",rationale:"Granger-Newbold 经验法则：若 \\(R^2 > DW\\)，需高度警惕非平稳时间序列引发的伪回归。",points:1,chapterId:8,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"}],ds=[{id:1,stem:"计量经济学是以下哪些学科相结合的综合性学科？（ ）",options:{A:"统计学",B:"数理经济学",C:"经济统计学",D:"数学",E:"经济学"},correctKeys:["A","D","E"],rationale:"弗里希将计量经济学定义为**经济学、统计学和数学**三者的有机结合。",points:2,chapterId:1,source:"总题库第1章多选第1题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章多选第1题"},{id:2,stem:"从内容角度看，计量经济学可分为（ ）。",options:{A:"理论计量经济学",B:"狭义计量经济学",C:"应用计量经济学",D:"广义计量经济学",E:"金融计量经济学"},correctKeys:["A","C"],rationale:"按研究内容划分，分为理论计量经济学与应用计量经济学。",points:2,chapterId:1,source:"总题库第1章多选第2题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章多选第2题"},{id:3,stem:"从变量因果关系角度看，经济变量可分为（ ）。",options:{A:"解释变量",B:"被解释变量",C:"内生变量",D:"外生变量",E:"控制变量"},correctKeys:["A","B"],rationale:"按因果地位分为解释变量（因）与被解释变量（果）；按是否由系统决定分为内生与外生变量。",points:2,chapterId:1,source:"总题库第1章多选第4题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章多选第4题"},{id:4,stem:"从变量是否由模型系统内部决定看，经济变量可分为（ ）。",options:{A:"解释变量",B:"被解释变量",C:"内生变量",D:"外生变量",E:"控制变量"},correctKeys:["C","D"],rationale:"系统内部决定为内生变量，系统外部给定为外生变量。",points:2,chapterId:1,source:"总题库第1章多选第5题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章多选第5题"},{id:5,stem:"使用时序数据进行经济计量分析时，要求指标统计在哪些方面具有可比性？（ ）",options:{A:"对象及范围可比",B:"时间可比",C:"口径可比",D:"计算方法可比",E:"内容可比"},correctKeys:["A","B","C","D","E"],rationale:"样本数据质量要求统计对象、时间、口径、计算方法与内容全面可比。",points:2,chapterId:1,source:"总题库第1章多选第6题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章多选第6题"},{id:6,stem:"一个完整的单方程计量经济模型由以下哪些部分构成？（ ）",options:{A:"变量",B:"参数",C:"随机误差项",D:"方程式",E:"虚拟变量"},correctKeys:["A","B","C","D"],rationale:"变量、参数、随机误差项和数学方程式是必备要素；虚拟变量只是按需引入的特殊解释变量。",points:2,chapterId:1,source:"总题库第1章多选第7题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第1章多选第7题"},{id:7,stem:"可以作为单方程计量经济学模型解释变量的有（ ）。",options:{A:"外生经济变量",B:"外生条件变量",C:"外生政策变量",D:"滞后被解释变量",E:"当期联立内生变量"},correctKeys:["A","B","C","D"],rationale:"外生变量与滞后被解释变量均属前定变量，可作为单方程解释变量；当期联立内生变量会引发内生性偏误。",points:2,chapterId:1,source:"试题七多选第24题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题七多选第24题"},{id:8,stem:"经济计量模型的评价与检验准则主要有（ ）。",options:{A:"经济理论准则",B:"数学准则",C:"统计准则",D:"预测准则",E:"经济计量准则"},correctKeys:["A","C","D","E"],rationale:"四大检验：经济意义检验、统计检验、计量经济学检验、模型预测检验（不含单独的“数学准则”）。",points:2,chapterId:1,source:"试题六多选第21题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题六多选第21题"},{id:9,stem:"应用计量经济模型进行结构分析的主要方法有（ ）。",options:{A:"均值分析",B:"弹性分析",C:"比较静力分析",D:"方差分析",E:"乘数分析"},correctKeys:["B","C","E"],rationale:"结构分析常用弹性分析、乘数分析与比较静力分析。",points:2,chapterId:1,source:"试题九多选第25题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题九多选第25题"},{id:10,stem:"下列现象中属于相关关系（而非确定函数关系）的有（ ）。",options:{A:"家庭消费支出与收入",B:"商品销售额与销售量、销售价格",C:"物价水平与商品需求量",D:"小麦亩产与施肥量",E:"学习成绩总分与各门课程分数"},correctKeys:["A","C","D"],rationale:"B（销售额=量×价）和 E（总分=各科之和）是精确恒等的函数关系，其余为随机相关关系。",points:2,chapterId:2,source:"总题库第2章多选第1题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章多选第1题"},{id:11,stem:"回归分析中估计待估参数的主要方法有（ ）。",options:{A:"相关系数法",B:"方差分析法",C:"最小二乘估计法 (OLS)",D:"极大似然法 (ML)",E:"矩估计法 (MM)"},correctKeys:["C","D","E"],rationale:"OLS、ML、MM 是参数估计的三大核心方法；经典正态假设下 OLS 与 ML 的系数估计量一致。",points:2,chapterId:2,source:"总题库第2章多选第6题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章多选第6题"},{id:12,stem:"对于经典线性回归模型，参数 OLS 估计量在满足基本假设时具有的优良小样本性质（BLUE）包括（ ）。",options:{A:"线性性",B:"无偏性",C:"最小方差性（有效性）",D:"确定性",E:"零误差性"},correctKeys:["A","B","C"],rationale:"BLUE = Best（最小方差/有效）Linear（线性）Unbiased（无偏）Estimator。",points:2,chapterId:2,source:"总题库第2章多选第8题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第2章多选第8题"},{id:13,stem:"含截距一元线性回归模型中，OLS 残差 \\(e_i = Y_i - \\hat{Y}_i\\) 恒满足的代数性质有（ ）。",options:{A:"\\(\\sum e_i = 0\\)",B:"\\(\\sum e_i Y_i = 0\\)",C:"\\(\\sum e_i X_i = 0\\)",D:"\\(\\sum e_i \\hat{Y}_i = 0\\)",E:"\\(\\sum e_i^2 = 0\\)"},correctKeys:["A","C","D"],rationale:"由正规方程直接得 \\(\\sum e_i = 0\\)、\\(\\sum e_i X_i = 0\\)，进而推出 \\(\\sum e_i \\hat{Y}_i = 0\\)；而 \\(\\sum e_i Y_i = \\sum e_i^2 > 0\\)。",points:2,chapterId:2,source:"试题八多选第21题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题八多选第21题"},{id:14,stem:"下列关于总体回归模型（PRM）与样本回归模型（SRF）的表述中，正确的有（ ）。",options:{A:"\\(Y = \\beta_0 + \\beta_1 X\\)",B:"\\(Y = \\beta_0 + \\beta_1 X + u\\)",C:"\\(\\hat{Y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 X\\)",D:"\\(E(Y \\mid X) = \\beta_0 + \\beta_1 X\\)",E:"\\(Y = \\hat{\\beta}_0 + \\hat{\\beta}_1 X + e\\)"},correctKeys:["B","C","D","E"],rationale:"B 是 PRM，D 是 PRF，C 是 SRF，E 是 SRM；A 漏掉了随机干扰项 \\(u\\)。",points:2,chapterId:2,source:"试题八多选第24题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题八多选第24题"},{id:15,stem:"关于调整可决系数 \\(\\bar{R}^2\\)（设 \\(k\\) 为含截距在内的参数总个数），下列正确表达式有（ ）。",options:{A:"\\(1 - \\frac{TSS/(n-1)}{RSS/(n-k)}\\)",B:"\\(1 - \\frac{RSS/(n-k)}{TSS/(n-1)}\\)",C:"\\(1 - (1 - R^2)\\frac{n-1}{n-k}\\)",D:"\\(1 - (1 - R^2)\\frac{n-k}{n-1}\\)",E:"\\(1 - (1 + R^2)\\frac{n-k}{n-1}\\)"},correctKeys:["B","C"],rationale:"注意分子是残差均方 \\(RSS/(n-k)\\)，分母是总均方 \\(TSS/(n-1)\\)，化简得 \\(1 - (1-R^2)\\frac{n-1}{n-k}\\)。",points:2,chapterId:3,source:"试题八多选第25题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题八多选第25题"},{id:16,stem:"多元回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + u_i\\) 通过了整体显著性 F 检验，则真实参数可能的情况有（ ）。",options:{A:"\\(\\beta_2 = 0, \\beta_3 = 0\\)",B:"\\(\\beta_2 \\neq 0, \\beta_3 \\neq 0\\)",C:"\\(\\beta_2 = 0, \\beta_3 \\neq 0\\)",D:"\\(\\beta_2 \\neq 0, \\beta_3 = 0\\)",E:"\\(\\beta_1 = 0, \\beta_2 = 0, \\beta_3 = 0\\)"},correctKeys:["B","C","D"],rationale:"拒绝 \\(H_0: \\beta_2 = \\beta_3 = 0\\) 仅意味着两个斜率参数**不全为零**（至少一个不为零）。",points:2,chapterId:3,source:"试题六多选第22题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题六多选第22题"},{id:17,stem:"设 \\(k\\) 为含截距在内的参数总个数，多元回归整体显著性 F 检验统计量的正确表达式有（ ）。",options:{A:"\\(\\frac{ESS/(n-k)}{RSS/(k-1)}\\)",B:"\\(\\frac{ESS/(k-1)}{RSS/(n-k)}\\)",C:"\\(\\frac{R^2/(k-1)}{(1-R^2)/(n-k)}\\)",D:"\\(\\frac{(1-R^2)/(n-k)}{R^2/(k-1)}\\)",E:"\\(\\frac{R^2/(n-k)}{(1-R^2)/(k-1)}\\)"},correctKeys:["B","C"],rationale:"分子自由度为斜率个数 \\(k-1\\)，分母自由度为残差自由度 \\(n-k\\)。",points:2,chapterId:3,source:"试题九多选第23题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题九多选第23题"},{id:18,stem:"在多元线性回归分析中，关于调整可决系数 \\(\\bar{R}^2\\) 与普通 \\(R^2\\) 的关系，正确的有（ ）。",options:{A:"一般有 \\(\\bar{R}^2 < R^2\\)（\\(k > 1, R^2 < 1\\)）",B:"\\(\\bar{R}^2 \\ge R^2\\)",C:"\\(\\bar{R}^2\\) 只能大于零",D:"\\(\\bar{R}^2\\) 可能为负值",E:"新变量 \\(|t| > 1\\) 时 \\(\\bar{R}^2\\) 才会上升"},correctKeys:["A","D","E"],rationale:"引入自由度惩罚后 \\(\\bar{R}^2 < R^2\\)，极差拟合下可能为负，且仅当新变量 \\(|t| > 1\\) 时才提高 \\(\\bar{R}^2\\)。",points:2,chapterId:3,source:"总题库第3章多选第7题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章多选第7题"},{id:19,stem:"关于回归平方和 ESS（\\(\\sum \\hat{y}_i^2\\)），下列说法正确的有（ ）。",options:{A:"观测值 \\(Y_i\\) 与均值 \\(\\bar{Y}\\) 离差平方和",B:"拟合值 \\(\\hat{Y}_i\\) 与均值 \\(\\bar{Y}\\) 离差平方和",C:"TSS 与 RSS 之差",D:"反映解释变量变动所解释的 \\(Y\\) 的离差大小",E:"反映随机因素造成的不可解释波动"},correctKeys:["B","C","D"],rationale:"A 是 TSS，E 是 RSS；B、C、D 均准确刻画回归平方和 ESS。",points:2,chapterId:3,source:"试题六多选第24题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题六多选第24题"},{id:20,stem:"将非线性回归模型转换为线性回归模型，常用的数学处理方法有（ ）。",options:{A:"直接置换法",B:"对数变换法",C:"级数展开法",D:"广义最小二乘法",E:"加权最小二乘法"},correctKeys:["A","B","C"],rationale:"D、E 是修正异方差/自相关的估计方法，不是非线性模型线性化变换法。",points:2,chapterId:4,source:"总题库第3章多选第1题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第3章多选第1题"},{id:21,stem:"在双对数模型 \\(\\ln Y_i = \\ln \\beta_0 + \\beta_1 \\ln X_i + u_i\\) 中，下列判断正确的有（ ）。",options:{A:"\\(Y\\) 与 \\(X\\) 是非线性的",B:"\\(Y\\) 与 \\(\\beta_1\\) 是非线性的",C:"\\(\\ln Y\\) 与 \\(\\beta_1\\) 是线性的",D:"\\(\\ln Y\\) 与 \\(\\ln X\\) 是线性的",E:"\\(Y\\) 与 \\(\\ln X\\) 是线性的"},correctKeys:["A","B","C","D"],rationale:"对数变换后在 \\((\\ln Y, \\ln X)\\) 空间及参数 \\(\\beta_1\\) 上呈线性，但在原变量 \\((Y, X)\\) 上是非线性幂函数。",points:2,chapterId:4,source:"试题五多选第24题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题五多选第24题"},{id:22,stem:"下列计量经济分析中，最可能存在异方差问题的有（ ）。",options:{A:"用横截面数据建立家庭消费支出对家庭收入的回归",B:"用横截面数据建立企业产出对资本和劳动的回归",C:"同一国家 10 年 GDP 恒等式核算",D:"用小样本时间序列回归",E:"对企业规模差异悬殊的 15 个行业做 R&D 支出回归"},correctKeys:["A","B","E"],rationale:"横截面数据且个体规模差异悬殊（如高低收入家庭、大小企业/行业）是异方差最高发场景。",points:2,chapterId:5,source:"总题库第5章多选第1题 / 案例五",sourceCategory:"case_study",sourceLabel:"老师案例 · 案例五"},{id:23,stem:"在存在异方差的条件下，普通最小二乘（OLS）估计量仍具备的统计性质有（ ）。",options:{A:"线性性",B:"无偏性",C:"最小方差性",D:"一致性",E:"有效性"},correctKeys:["A","B","D"],rationale:"异方差不改变 \\(E(u \\mid X) = 0\\)，故 OLS 仍线性、无偏、一致，但丧失最小方差性（非有效）。",points:2,chapterId:5,source:"总题库第5章多选第2题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章多选第2题"},{id:24,stem:"异方差性将会导致哪些不良后果？（ ）",options:{A:"OLS 估计量有偏且不一致",B:"OLS 估计量非有效（不再是 BLUE）",C:"常规方差公式估计的标准误有偏",D:"常规 t 检验与 F 检验失效",E:"基于 OLS 的区间预测不可靠"},correctKeys:["B","C","D","E"],rationale:"A 错！异方差下 OLS 仍无偏且一致，真正被破坏的是有效性及标准误/显著性检验/区间预测。",points:2,chapterId:5,source:"总题库第5章多选第3题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章多选第3题"},{id:25,stem:"下列哪些方法可用于检验异方差性？（ ）",options:{A:"残差图分析法",B:"方差膨胀因子法 (VIF)",C:"Goldfeld-Quandt 分段比较法",D:"DW 检验法",E:"White 检验与 Glejser 检验"},correctKeys:["A","C","E"],rationale:"VIF 检多重共线性，DW 检一阶自相关；其余均为异方差检验方法。",points:2,chapterId:5,source:"总题库第5章多选第4题 / 试题七",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第5章多选第4题"},{id:26,stem:"设模型 \\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)，\\(\\operatorname{Var}(u_i) = \\sigma^2 f(X_i)\\)，为消除异方差对原模型变换的错误形式有（ ）。",options:{A:"保持原模型不变",B:"两边同除以 \\(\\sqrt{f(X_i)}\\)",C:"两边同除以 \\(f^2(X_i)\\)",D:"两边同乘以 \\(f(X_i)\\)",E:"两边同除以 \\(f(X_i)\\)"},correctKeys:["A","C","D","E"],rationale:"只有两边同除以标准差比例因子 **\\(\\sqrt{f(X_i)}\\)** 才能使新误差方差恒为 \\(\\sigma^2\\)。",points:2,chapterId:5,source:"复习题一多选第4题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 复习题一多选第4题"},{id:27,stem:"当模型存在一阶自回归序列相关时，DW 检验不适用的情况有（ ）。",options:{A:"高阶线性自回归形式的序列相关",B:"模型不含截距项",C:"模型包含滞后被解释变量 \\(Y_{t-1}\\)",D:"样本数据存在缺失值",E:"正的一阶线性自回归形式 AR(1)"},correctKeys:["A","B","C","D"],rationale:"DW 检验专用于含截距、无滞后被解释变量、无缺失值的一阶自回归 AR(1) 误差项。",points:2,chapterId:6,source:"总题库第6章多选第1/3题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章多选第1"},{id:28,stem:"已知 DW 临界值为 \\(d_L\\) 和 \\(d_U\\)，则 DW 检验的“不能确定（不确定）”区间包括（ ）。",options:{A:"\\(d_U \\le DW \\le 4 - d_U\\)",B:"\\(4 - d_U \\le DW \\le 4 - d_L\\)",C:"\\(d_L \\le DW \\le d_U\\)",D:"\\(4 - d_L \\le DW \\le 4\\)",E:"\\(0 \\le DW \\le d_L\\)"},correctKeys:["B","C"],rationale:"左右两个过渡盲区 \\([d_L, d_U]\\) 和 \\([4-d_U, 4-d_L]\\) 无法判定是否存在自相关。",points:2,chapterId:6,source:"总题库第6章多选第2题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章多选第2题"},{id:29,stem:"下列哪些方法可用于检验序列相关性（含一阶与高阶）？（ ）",options:{A:"残差图法",B:"DW 检验法",C:"Breusch-Godfrey (BG/LM) 检验",D:"Durbin h 检验",E:"Glejser 检验"},correctKeys:["A","B","C","D"],rationale:"Glejser 检验用于异方差；其余四种均用于检验序列相关。",points:2,chapterId:6,source:"试题九多选第22题拓展",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题九多选第22题拓展"},{id:30,stem:"序列相关情形下，常用的参数估计与矫正方法有（ ）。",options:{A:"一阶差分法（\\(\\rho \\approx 1\\)）",B:"广义差分法",C:"科克伦—奥克特 (C-O) 迭代法",D:"Newey-West HAC 稳健标准误法",E:"岭回归估计法"},correctKeys:["A","B","C","D"],rationale:"岭回归用于多重共线性；其余四种均针对序列相关性。",points:2,chapterId:6,source:"试题八多选第22题拓展",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题八多选第22题拓展"},{id:31,stem:"下列哪些回归分析中很可能出现多重共线性问题？（ ）",options:{A:"资本投入与劳动投入同时作为生产函数解释变量",B:"仅含单一收入变量的简单消费函数",C:"当期收入与前期收入同时作为消费的解释变量",D:"价格、地区与消费风俗同时作为解释变量",E:"施肥量与施肥量平方同时作为小麦亩产解释变量"},correctKeys:["A","C","E"],rationale:"资本与劳动具共同趋势（A）、滞后变量高度相关（C）、一次项与二次项高度相关（E），易产生共线性。",points:2,chapterId:7,source:"总题库第7章多选第1题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章多选第1题"},{id:32,stem:"当模型中解释变量之间存在高度（不完全）多重共线性时，会导致（ ）。",options:{A:"各个解释变量对被解释变量的单独影响难以精确鉴别",B:"部分解释变量与随机误差项高度相关",C:"参数估计量的方差放大、精度大幅下降",D:"系数估计值对样本数据微小变动十分敏感",E:"随机误差项必然产生序列相关"},correctKeys:["A","C","D"],rationale:"多重共线性是解释变量之间的样本问题，不破坏外生性（B 错），也不会直接造成误差项自相关（E 错）。",points:2,chapterId:7,source:"总题库第7章多选第2题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章多选第2题"},{id:33,stem:"下述统计量可以用来诊断多重共线性严重程度的有（ ）。",options:{A:"简单相关系数 \\(r\\)",B:"DW 值",C:"方差膨胀因子 (VIF)",D:"辅助回归判定系数 \\(R_j^2\\)",E:"误差项一阶自相关系数"},correctKeys:["A","C","D"],rationale:"B、E 用于诊断序列相关；相关系数、VIF 与辅助回归 \\(R_j^2\\) 均用于诊断多重共线性。",points:2,chapterId:7,source:"总题库第7章多选第3题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章多选第3题"},{id:34,stem:"常见的缓解或处理多重共线性的方法有（ ）。",options:{A:"保留重要解释变量，剔除次要共线变量",B:"利用先验信息合并变量或施加参数约束",C:"增大样本容量",D:"变量差分或对数/比值转换",E:"岭回归与主成分回归"},correctKeys:["A","B","C","D","E"],rationale:"以上五类均为教材与总题库认可的多重共线性常用缓解手段。",points:2,chapterId:7,source:"总题库第7章多选第5题 / 试题五",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章多选第5题"},{id:35,stem:"在包含内生解释变量的回归模型中，可用作合格工具变量 \\(Z\\) 的变量必须具备的条件有（ ）。",options:{A:"与所替代的内生解释变量高度相关（相关性）",B:"与其他外生解释变量高度相关",C:"与随机干扰项高度相关",D:"与所替代的内生解释变量不相关",E:"与随机干扰项不相关（外生性）"},correctKeys:["A","E"],rationale:"工具变量的黄金双条件：**相关**（与内生 \\(X\\)）且**外生**（与干扰项 \\(u\\) 不相关）。",points:2,chapterId:8,source:"总题库第8章多选第2题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章多选第2题"},{id:36,stem:"关于虚拟变量的表述，正确的有（ ）。",options:{A:"是定性（质的）因素的数量化",B:"通常取值为 0 或 1",C:"主要用于代表质的因素",D:"在分段回归中也可辅助刻画数量因素的门槛效应",E:"含截距时 \\(m\\) 类属性需引入 \\(m\\) 个虚拟变量"},correctKeys:["A","B","C","D"],rationale:"E 错！含截距时 \\(m\\) 类互斥属性只能引入 \\(m - 1\\) 个虚拟变量，否则陷入虚拟变量陷阱。",points:2,chapterId:8,source:"总题库第8章多选第3题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章多选第3题"},{id:37,stem:"在消费（\\(Y\\)）对收入（\\(X\\)）回归中引入性别虚拟变量 \\(D\\)（男=1，女=0），以下设定合理的有（ ）。",options:{A:"\\(Y = \\beta_0 + \\alpha_0 D + \\beta_1 X + u\\)（加法变截距）",B:"\\(Y = \\beta_0 + \\beta_1 X + \\alpha_1 (DX) + u\\)（乘法变斜率）",C:"\\(Y = \\beta_0 + \\alpha_0 D + \\beta_1 X + \\alpha_1 (DX) + u\\)（截距斜率同变）",D:"\\(Y = \\beta_0 + \\alpha_0 D + \\alpha_1 (1-D) + \\beta_1 X + u\\)",E:"\\(Y = \\beta_0 + \\beta_1 X + u\\)（仅在无性别差异假设下）"},correctKeys:["A","B","C"],rationale:"D 中 \\(D + (1-D) = 1\\) 与截距列完全共线，陷入虚拟变量陷阱！A/B/C 为三种经典合理设定。",points:2,chapterId:8,source:"试题五多选第23题",sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题五多选第23题"},{id:38,stem:"关于非平稳时间序列、伪回归与协整关系的说法，正确的有（ ）。",options:{A:"两个无协整关系的非平稳序列直接回归易产生伪回归",B:"伪回归常表现为高 \\(R^2\\)、显著 \\(t\\) 值与极低的 \\(DW\\) 值",C:"当 \\(R^2 > DW\\) 时需高度警惕伪回归",D:"若非平稳序列之间存在协整关系，则仍可能存在长期均衡",E:"所有时间序列只要样本量足够大就不会出现伪回归"},correctKeys:["A","B","C","D"],rationale:"E 错！伪回归在大样本下不仅不会消失，反而会使虚高 t 值更加显著（拒绝真零假设的概率趋于 1）。",points:2,chapterId:8,source:"第8.4节课件综合",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考知识点"}],Ye=[{id:1,chapterId:4,title:"【2019–2020真题】工资二次项模型：线性判定、拟合对比、置信区间与拐点",question:`研究者收集了 \\(n = 9799\\) 名劳动者的工资（\\(WAGE\\)）与工作年限（\\(EXPER\\)）数据，分别构建了两个回归模型：

$$
\\begin{aligned}
(1)\\quad wage_i &= \\beta_1 + \\beta_2 exper_i + u_{1i} \\\\
(2)\\quad wage_i &= \\alpha_1 + \\alpha_2 exper_i + \\alpha_3 exper_i^2 + u_{2i}
\\end{aligned}
$$

两份完整 EViews 10 回归报告如下表所示。已知 \\(t_{0.975}(9796) = 1.9602\\)，\\(t_{0.95}(9796) = 1.6450\\)。

1. 请判断模型 (1) 和模型 (2) 是否都是线性回归模型？简要说明理由。
2. 对比两份 EViews 报告，哪个模型对样本数据拟合得更好？说明理由。
3. 根据模型 (2)，给定 \\(\\alpha = 0.05\\)，计算 \\(exper\\) 系数 \\(\\alpha_2\\) 的 95% 置信区间（保留 4 位小数）。
4. 根据模型 (2)，为获得最高工资水平，工作年限 \\(exper\\) 应为多少年？（保留整数）`,totalPoints:10,recitationQuestionId:31,eviewsTables:[{title:"表 1：模型 (1) EViews 回归输出（WAGE ~ C + EXPER）",dependentVar:"WAGE",method:"Least Squares",sample:"1 9799",includedObs:"9799",rows:[{variable:"C",coef:"21.20411",stdError:"0.327554",tStat:"64.73461",prob:"0.0000"},{variable:"EXPER",coef:"0.099198",stdError:"0.012522",tStat:"7.922147",prob:"0.0000"}],statsLeft:[["R-squared","0.006365"],["Adjusted R-squared","0.006264"],["S.E. of regression","16.02263"],["Sum squared resid","2515131."],["Log likelihood","-41085.62"],["F-statistic","62.76041"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","23.46008"],["S.D. dependent var","16.07305"],["Akaike info criterion","8.386085"],["Schwarz criterion","8.387552"],["Hannan-Quinn criter.","8.386582"],["Durbin-Watson stat","1.699728"]]},{title:"表 2：模型 (2) EViews 回归输出（WAGE ~ C + EXPER + EXPER^2）",dependentVar:"WAGE",method:"Least Squares",sample:"1 9799",includedObs:"9799",rows:[{variable:"C",coef:"16.22919",stdError:"0.480134",tStat:"33.80140",prob:"0.0000"},{variable:"EXPER",coef:"0.695976",stdError:"0.044243",tStat:"15.73093",prob:"0.0000"},{variable:"EXPER^2",coef:"-0.012563",stdError:"0.000894",tStat:"-14.05179",prob:"0.0000"}],statsLeft:[["R-squared","0.025998"],["Adjusted R-squared","0.025799"],["S.E. of regression","15.86436"],["Sum squared resid","2465436."],["Log likelihood","-40987.85"],["F-statistic","130.7358"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","23.46008"],["S.D. dependent var","16.07305"],["Akaike info criterion","8.366333"],["Schwarz criterion","8.368534"],["Hannan-Quinn criter.","8.367079"],["Durbin-Watson stat","1.708656"]]}],sampleAnswer:`**第 1 步：判断是否为线性回归模型（2分）**
都是线性回归模型。
理由：计量经济学的“线性”指的是**对参数 \\(\\beta, \\alpha\\) 线性**，不要求对变量 \\(exper\\) 线性；模型 (2) 中虽然出现 \\(exper^2\\)，但待估参数 \\(\\alpha_1, \\alpha_2, \\alpha_3\\) 全是一次项。

**第 2 步：比较拟合优度（2分）**
模型 (2) 拟合更好。
因为与模型 (1) 相比，模型 (2) 的：
- 调整可决系数更大：\\(\\bar{R}^2: 0.025799 > 0.006264\\)；
- 回归标准误更小：\\(SER: 15.86436 < 16.02263\\)；
- 残差平方和更小：\\(RSS: 2465436 < 2515131\\)；
- AIC/SC 更小（\\(8.3663 < 8.3861\\)），且 \\(EXPER^2\\) 高度显著（\\(p = 0.0000\\)）。

**第 3 步：计算 \\(\\alpha_2\\) 的 95% 置信区间（4分）**
找数：\\(\\hat{\\alpha}_2 = 0.695976\\)，\\(se(\\hat{\\alpha}_2) = 0.044243\\)，双侧临界值 \\(t_{0.025}(9796) = 1.9602\\)。
算半宽：
$$1.9602 \\times 0.044243 = 0.086725$$
算下限与上限：
$$
\\begin{aligned}
\\text{下限} &= 0.695976 - 0.086725 = 0.609251 \\approx 0.6093 \\\\
\\text{上限} &= 0.695976 + 0.086725 = 0.782701 \\approx 0.7827
\\end{aligned}
$$
结论：\\(\\alpha_2\\) 的 95% 置信区间为 \\([0.6093, \\; 0.7827]\\)。

**第 4 步：求最高工资对应工作年限拐点（2分）**
因二次项系数 \\(\\hat{\\alpha}_3 = -0.012563 < 0\\)，抛物线开口向下，存在最大值。
令一阶导数为 0：
$$
\\begin{aligned}
\\frac{\\partial \\widehat{wage}}{\\partial exper} &= 0.695976 + 2 \\times (-0.012563) \\cdot exper = 0 \\\\
exper^* &= -\\frac{0.695976}{2 \\times (-0.012563)} = 27.6994 \\approx 28\\text{（年）}
\\end{aligned}
$$`,rubricPoints:[{point:"正确判断两模型均为参数线性回归模型",score:2},{point:"依据 \\(\\bar{R}^2\\)/SER/RSS/AIC 正确判断模型(2)拟合更好",score:2},{point:"正确算出 \\(\\alpha_2\\) 的 95% 置信区间 [0.6093, 0.7827]",score:4},{point:"正确求导求出最高工资拐点约 28 年",score:2}],sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:2,chapterId:8,title:"【2019–2020真题】工资完备虚拟变量与交互项模型读表分析",question:`基于同一批工资调查数据（\\(n = 9799\\)），定性变量地区（东北/西部/中部/南部）、种族（白人/黑人）、性别（男性/女性）引入如下模型 (3)：

$$
\\begin{aligned}
wage_i &= \\gamma_1 + \\gamma_2 educ_i + \\gamma_3 exper_i + \\gamma_4 west_i + \\gamma_5 mid_i + \\gamma_6 south_i \\\\
       &\\quad + \\gamma_7 black_i + \\gamma_8 female_i + \\gamma_9 (black_i \\cdot female_i) + v_i
\\end{aligned}
$$

完整 EViews 回归输出如下表所示。请依次回答：
1. 在不考虑定量变量（\\(educ\\) 与 \\(exper\\)）时，指出该模型的参照组（基准组）群体是什么？
2. 计算“东北地区、白人、男性，受教育 14 年、工作经历 23 年”群体的期望工资（保留 2 位小数）。
3. 相对东北地区，其他三个地区的工资差值分别是多少？在 5% 显著性水平下是否统计显著？
4. 性别和种族对工资是否存在显著的交互影响？简要说明理由。`,totalPoints:10,recitationQuestionId:60,eviewsTables:[{title:"图 3：模型 (3) 完备虚拟变量与交互项 EViews 回归输出",dependentVar:"WAGE",method:"Least Squares",sample:"1 9799",includedObs:"9799",rows:[{variable:"C",coef:"-15.32428",stdError:"0.920388",tStat:"-16.64980",prob:"0.0000"},{variable:"EDUC",coef:"2.619504",stdError:"0.053171",tStat:"49.26547",prob:"0.0000"},{variable:"EXPER",coef:"0.191707",stdError:"0.011291",tStat:"16.97901",prob:"0.0000"},{variable:"WEST",coef:"0.291797",stdError:"0.438966",tStat:"0.664737",prob:"0.5062"},{variable:"MID",coef:"-2.174738",stdError:"0.429589",tStat:"-5.062371",prob:"0.0000"},{variable:"SOUTH",coef:"-0.681550",stdError:"0.413749",tStat:"-1.647255",prob:"0.0995"},{variable:"BLACK",coef:"-4.317660",stdError:"0.744270",tStat:"-5.801200",prob:"0.0000"},{variable:"FEMALE",coef:"-4.209497",stdError:"0.304749",tStat:"-13.81301",prob:"0.0000"},{variable:"BLACK*FEMALE",coef:"3.260838",stdError:"1.009984",tStat:"3.228605",prob:"0.0012"}],statsLeft:[["R-squared","0.218129"],["Adjusted R-squared","0.217490"],["S.E. of regression","14.21815"],["Sum squared resid","1979105."],["Log likelihood","-39911.31"],["F-statistic","341.4065"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","23.46008"],["S.D. dependent var","16.07305"],["Akaike info criterion","8.147833"],["Schwarz criterion","8.154437"],["Hannan-Quinn criter.","8.150071"],["Durbin-Watson stat","1.855476"]]}],sampleAnswer:`**第 1 步：找参照组/基准组（2分）**
把模型里**未放入**的类别找回来：
- 地区缺 \\(northeast\\) → **东北地区**；
- 种族缺 \\(white\\) → **白人**；
- 性别缺 \\(male\\) → **男性**。
故参照组群体为：**东北地区、白人、男性**。

**第 2 步：计算基准组特定个体期望工资（3分）**
该个体属于基准组，全部虚拟变量取 0：
$$
\\begin{aligned}
E(wage) &= \\hat{\\gamma}_1 + \\hat{\\gamma}_2 \\times 14 + \\hat{\\gamma}_3 \\times 23 \\\\
        &= -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23 \\\\
        &= -15.32428 + 36.673056 + 4.409261 \\\\
        &= 25.758037 \\approx 25.76
\\end{aligned}
$$

**第 3 步：三地区相对东北地区的差值与 5% 显著性（3分）**
对照上表系数与 \\(Prob.\\) 值（显著性水平 \\(\\alpha = 0.05\\)）：
- 西部（WEST）：差值 **+0.2918**，\\(p = 0.5062 > 0.05\\)，**不显著**；
- 中部（MID）：差值 **-2.1747**，\\(p = 0.0000 < 0.05\\)，**显著**（比东北显著低约 2.17）；
- 南部（SOUTH）：差值 **-0.6816**，\\(p = 0.0995 > 0.05\\)，**不显著**（仅在 10% 水平显著）。

**第 4 步：判断种族 × 性别交互影响（2分）**
存在显著的交互影响。
上表中交互项 \\(BLACK \\times FEMALE\\) 的系数为 \\(3.260838\\)，\\(t = 3.228605\\)，\\(p = 0.0012 < 0.05\\)，拒绝“无交互作用”的原假设。`,rubricPoints:[{point:"正确指出基准组为“东北地区、白人、男性”",score:2},{point:"正确算出期望工资 25.76",score:3},{point:"准确列出三地区差值并正确用 p 值判断 5% 显著性",score:3},{point:"正确依据交互项 p=0.0012 判断存在显著交互影响",score:2}],sourceCategory:"past_exam",sourceLabel:"2019–2020 期末真题"},{id:3,chapterId:3,title:"【2022–2023真题第1–3题】交通事故回归表基准组、预测与空白项 a/b/c 求解",question:`收集 1981M01–1989M12 月度数据（\\(n = 108\\)），部分样本与变量定义见下表：

| year | month | PRCFAT | UNEM |
|---:|:---:|---:|---:|
| 1981 | JAN | 0.90 | 7.9 |
| 1981 | FEB | 0.91 | 8.0 |
| 1981 | MAR | 0.91 | 7.4 |
| 1981 | APR | 0.98 | 7.2 |
| 1981 | JUN | 1.08 | 6.7 |
| 1981 | JUL | 1.22 | 7.4 |
| 1989 | AUG | 0.98 | 4.7 |
| 1989 | OCT | 0.87 | 4.6 |
| 1989 | DEC | 0.84 | 4.8 |

| 变量 | 定义 | 取值说明 |
|:---|:---|:---|
| month | 月度 | 定性变量，转为 12 个虚拟变量 \\(JAN_t \\dots DEC_t\\) |
| PRCFAT | 交通事故率 | 定量变量，致命交通事故百分数 |
| UNEM | 失业率 | 定量变量，百分数值（%） |

研究人员构建模型 (1)：

$$
\\begin{aligned}
PRCFAT_t &= \\beta_1 + \\beta_2 FEB_t + \\beta_3 MAR_t + \\beta_4 APR_t + \\beta_5 MAY_t + \\beta_6 JUN_t \\\\
         &\\quad + \\beta_7 JUL_t + \\beta_8 AUG_t + \\beta_9 SEP_t + \\beta_{10} OCT_t + \\beta_{11} NOV_t + \\beta_{12} DEC_t \\\\
         &\\quad + \\beta_{13} UNEM_t + u_t
\\end{aligned}
$$

请结合下方完整 EViews 输出（挖空项 \\(a, b, c\\) 已高亮）回答：
1. 指出基础组是什么，并写出基础组期望致命交通事故率的理论表达式。
2. 给定失业率 \\(UNEM = 10\\)，计算 10 月份（\\(OCT = 1\\)）致命交通事故率估计值（保留 2 位小数）。
3. 分别计算空白项 \\(a\\)、\\(b\\)、\\(c\\)（保留 4 位小数）。`,totalPoints:10,recitationQuestionId:23,eviewsTables:[{title:"图 1：交通事故模型 (1) EViews OLS 报告（含挖空项 a / b / c）",dependentVar:"PRCFAT",method:"Least Squares",sample:"1981M01 1989M12",includedObs:"108",rows:[{variable:"C",coef:"0.729122",stdError:"0.039315",tStat:"18.54564",prob:"0.0000"},{variable:"FEB",coef:"-0.004413",stdError:"0.033790",tStat:"-0.130588",prob:"0.8964"},{variable:"MAR",coef:"0.004964",stdError:"0.033822",tStat:"0.146775",prob:"0.8836"},{variable:"APR",coef:"0.069838",stdError:"0.033915",tStat:"2.059235",prob:"0.0422"},{variable:"MAY",coef:"0.096234",stdError:"0.034032",tStat:"2.827713",prob:"0.0057"},{variable:"JUN",coef:"0.116009",stdError:"0.033918",tStat:"3.420254",prob:"0.0009"},{variable:"JUL",coef:"0.175646",stdError:"0.033798",tStat:"5.196869",prob:"0.0000"},{variable:"AUG",coef:"0.203946",stdError:"0.033926",tStat:"6.011451",prob:"0.0000"},{variable:"SEP",coef:"0.176106",stdError:"0.034049",tStat:"5.172256",prob:"0.0000"},{variable:"OCT",coef:"0.114739",stdError:"0.034038",tStat:"3.370942",prob:"0.0911"},{variable:"NOV",coef:"0.022436",stdError:"0.033992",tStat:"0.660009",prob:"0.5108"},{variable:"DEC",coef:"0.019150",stdError:"0.034054",tStat:"0.562330",prob:"0.5752"},{variable:"UNEM",coef:"0.010225",stdError:"0.003975",tStat:"a (____)",prob:"0.0118",highlightBlank:!0}],statsLeft:[["R-squared","0.541818"],["Adjusted R-squared","b (____)"],["S.E. of regression","0.071677"],["Sum squared resid","0.488077"],["Log likelihood","138.3230"],["F-statistic","c (____)"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","0.885636"],["S.D. dependent var","0.099778"],["Akaike info criterion","-2.320795"],["Schwarz criterion","-1.997946"],["Hannan-Quinn criter.","-2.189892"],["Durbin-Watson stat","0.844303"]]}],sampleAnswer:`**第 1 步：确定基础组与理论表达式（2分）**
12 个月中唯独未放入模型的是 1 月份（\\(JAN\\)），故基础组为 **1 月份**。
当 \\(FEB = MAR = \\dots = DEC = 0\\) 时：
$$E(PRCFAT_t \\mid \\text{1月}, UNEM_t) = \\beta_1 + \\beta_{13} UNEM_t$$

**第 2 步：计算 10 月、\\(UNEM = 10\\) 的估计值（2分）**
$$
\\begin{aligned}
\\widehat{PRCFAT} &= \\hat{\\beta}_1 + \\hat{\\beta}_{10} + \\hat{\\beta}_{13} \\times 10 \\\\
                  &= 0.729122 + 0.114739 + 0.010225 \\times 10 \\\\
                  &= 0.946111 \\approx 0.95
\\end{aligned}
$$

**第 3 步：求解空白项 a、b、c（6分）**
模型含 11 个月度虚拟变量 + 1 个失业率 = **\\(k = 12\\)** 个解释变量（共 13 个待估参数），\\(n = 108\\)，残差自由度 \\(n - k - 1 = 95\\)。
- **求 \\(a\\)**：
$$a = \\frac{0.010225}{0.003975} \\approx 2.5723$$
- **求 \\(b\\)**：
$$b = 1 - (1 - 0.541818) \\times \\frac{107}{95} = 1 - 0.516057 \\approx 0.4839$$
- **求 \\(c\\)**：
$$c = \\frac{0.541818 / 12}{0.458182 / 95} = \\frac{0.0451515}{0.00482297} \\approx 9.3618$$`,rubricPoints:[{point:"正确指出 1 月为基准组并写出理论表达式",score:2},{point:"正确算出 10 月估计值 0.95",score:2},{point:"正确算出 a = 2.5723",score:2},{point:"正确算出 b = 0.4839",score:2},{point:"正确算出 c = 9.3618",score:2}],sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:4,chapterId:8,title:"【2022–2023真题第4题】虚拟变量“换基准组”系数换算",question:`延续上题交通事故案例，原模型 (1) 以 **1 月** 为基准组：

$$
\\begin{aligned}
(1)\\quad PRCFAT_t &= \\beta_1 + \\beta_2 FEB_t + \\dots + \\beta_{10} OCT_t + \\beta_{11} NOV_t \\\\
                   &\\quad + \\beta_{12} DEC_t + \\beta_{13} UNEM_t + u_t
\\end{aligned}
$$

已知原估计值：\\(\\hat{\\beta}_1 = 0.729122\\)，\\(\\hat{\\beta}_{10} = 0.114739\\)，\\(\\hat{\\beta}_{12} = 0.019150\\)，\\(\\hat{\\beta}_{13} = 0.010225\\)。

现在改用 **12 月** 为新基准组，建立模型 (2)：

$$
\\begin{aligned}
(2)\\quad PRCFAT_t &= \\alpha_1 + \\alpha_2 JAN_t + \\dots + \\alpha_{11} OCT_t + \\alpha_{12} NOV_t \\\\
                   &\\quad + \\alpha_{13} UNEM_t + u_t
\\end{aligned}
$$

求 \\(\\hat{\\alpha}_1\\)、\\(\\hat{\\alpha}_{11}\\)、\\(\\hat{\\alpha}_{13}\\)（保留 4 位小数），并用“绝对高度法”反验 10 月、\\(UNEM=10\\) 的预测值是否完全一致。`,totalPoints:10,recitationQuestionId:61,sampleAnswer:`**小白直觉（“量身高”原理）**
换基准组只是**换了一把尺子的零刻度**，每个月自己的“真实绝对高度”和失业率斜率根本没变！

**第 1 步：算出各月“绝对截距高度”（3分）**
- 1 月高度 = \\(\\hat{\\beta}_1 = 0.729122\\)
- 10 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{10} = 0.729122 + 0.114739 = 0.843861\\)
- 12 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272\\)

**第 2 步：算出新模型 (2) 的 3 个目标系数（5分）**
$$
\\begin{aligned}
\\hat{\\alpha}_1 &= \\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483 \\\\
\\hat{\\alpha}_{11} &= \\hat{\\beta}_{10} - \\hat{\\beta}_{12} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956 \\\\
\\hat{\\alpha}_{13} &= \\hat{\\beta}_{13} = 0.010225 \\approx 0.0102
\\end{aligned}
$$

**第 3 步：代入反验（2分）**
用模型 (2) 算 10 月、\\(UNEM = 10\\) 的预测值：
$$\\widehat{PRCFAT} = 0.748272 + 0.095589 + 0.010225 \\times 10 = 0.946111 \\approx 0.95$$
与模型 (1) 算出的 \\(0.946111\\) 小数点后 6 位完全一致！`,rubricPoints:[{point:"正确求得新截距 \\(\\hat{\\alpha}_1 = 0.7483\\)",score:3},{point:"正确求得新 10 月系数 \\(\\hat{\\alpha}_{11} = 0.0956\\)",score:3},{point:"明确指出斜率 \\(\\hat{\\alpha}_{13} = 0.0102\\) 不变",score:2},{point:"成功反验预测值仍为 0.9461（0.95）",score:2}],sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:5,chapterId:6,title:"【2022–2023真题第5–7题】DW 检验、残差辅助回归与 Newey-West HAC 矫正全表",question:`延续交通事故模型 (1)（\\(n = 108\\)），原 OLS 报告中 \\(DW = 0.844303\\)，已知 95% 置信水平下临界值 \\(d_L = 1.42\\)，\\(d_U = 1.94\\)。研究者进一步做了残差辅助回归（图 2）以及某种稳健矫正报告（图 3），完整 EViews 输出如下。

1. 完成 DW 检验并给出检验结论。
2. 用 DW 计算 \\(\\hat{\\rho}\\)（保留 4 位小数），并与图 2 残差辅助回归系数比较。
3. 指出图 3 所采用的矫正方法名称，并对比矫正前后哪些指标不变、哪些指标改变。`,totalPoints:10,recitationQuestionId:45,eviewsTables:[{title:"图 2：残差一阶自相关辅助回归 EViews 报告（ET ~ ET(-1)）",dependentVar:"ET",method:"Least Squares",sample:"1981M02 1989M12",includedObs:"107 after adjustments",rows:[{variable:"ET(-1)",coef:"0.569560",stdError:"0.079004",tStat:"7.209270",prob:"0.0000"}],statsLeft:[["R-squared","0.328893"],["Adjusted R-squared","0.328893"],["S.E. of regression","0.055110"],["Sum squared resid","0.321931"],["Log likelihood","158.8078"],["Durbin-Watson stat","2.171208"]],statsRight:[["Mean dependent var","-0.000851"],["S.D. dependent var","0.067272"],["Akaike info criterion","-2.949679"],["Schwarz criterion","-2.924699"],["Hannan-Quinn criter.","-2.939552"]]},{title:"图 3：Newey-West HAC 矫正后 EViews 回归报告",dependentVar:"PRCFAT",method:"Least Squares",sample:"1981M01 1989M12",includedObs:"108",extraNote:"HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = 5.0000)",rows:[{variable:"C",coef:"0.729122",stdError:"0.032158",tStat:"22.67322",prob:"0.0000"},{variable:"FEB",coef:"-0.004413",stdError:"0.019286",tStat:"-0.228800",prob:"0.8195"},{variable:"MAR",coef:"0.004964",stdError:"0.025108",tStat:"0.197722",prob:"0.8437"},{variable:"APR",coef:"0.069838",stdError:"0.029779",tStat:"2.345218",prob:"0.0211"},{variable:"MAY",coef:"0.096234",stdError:"0.024874",tStat:"3.868792",prob:"0.0002"},{variable:"JUN",coef:"0.116009",stdError:"0.038660",tStat:"3.000752",prob:"0.0034"},{variable:"JUL",coef:"0.175646",stdError:"0.042875",tStat:"4.096730",prob:"0.0001"},{variable:"AUG",coef:"0.203946",stdError:"0.033239",tStat:"6.135676",prob:"0.0000"},{variable:"SEP",coef:"0.176108",stdError:"0.033052",tStat:"5.328139",prob:"0.0000"},{variable:"OCT",coef:"0.114739",stdError:"0.030239",tStat:"3.794433",prob:"0.0003"},{variable:"NOV",coef:"0.022435",stdError:"0.029942",tStat:"0.749279",prob:"0.4555"},{variable:"DEC",coef:"0.019150",stdError:"0.027293",tStat:"0.701624",prob:"0.4846"},{variable:"UNEM",coef:"0.010225",stdError:"0.004102",tStat:"2.492857",prob:"0.0144"}],statsLeft:[["R-squared","0.541818"],["Adjusted R-squared","0.483943"],["S.E. of regression","0.071677"],["Sum squared resid","0.488077"],["Log likelihood","138.3230"],["F-statistic","9.361782"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","0.885636"],["S.D. dependent var","0.099778"],["Akaike info criterion","-2.320795"],["Schwarz criterion","-1.997946"],["Hannan-Quinn criter.","-2.189892"],["Durbin-Watson stat","0.844303"],["Wald F-statistic","8.876869"],["Prob(Wald F-statistic)","0.000000"]]}],sampleAnswer:`**第 1 步：完成 DW 检验（4分）**
- 假设：\\(H_0: \\rho = 0\\)（不存在一阶自相关）；\\(H_1: \\rho \\neq 0\\)（存在一阶自相关）。
- 判断：\\(0 < DW = 0.844303 < d_L = 1.42\\)。
- 结论：拒绝 \\(H_0\\)，模型存在显著的**一阶正自相关**。

**第 2 步：估算 \\(\\hat{\\rho}\\) 并对比图 2（3分）**
$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 0.577848 \\approx 0.5778$$
图 2 残差无截距辅助回归得 \\(\\hat{\\rho} = 0.569560\\)（\\(t = 7.2093, \\; p = 0.0000\\)），二者高度吻合，互相印证一阶正自相关。

**第 3 步：识别矫正方法及前后变化（3分）**
- 方法：**Newey-West HAC 稳健标准误法**（Bartlett 核函数，带宽 5）。
- **不变项**：所有回归系数点估计值（Coefficient）、\\(R^2\\)、\\(\\bar{R}^2\\)、RSS、SER、AIC/SC 与 DW 值均完全不变。
- **变化项**：标准误（Std. Error）、\\(t\\) 值与 \\(p\\) 值被修正（如 \\(UNEM\\) 的 \\(se\\) 从 0.003975 变为 0.004102，\\(t\\) 从 2.5723 变为 2.4929，\\(p\\) 从 0.0118 变为 0.0144），并新增报告 **Wald F-statistic = 8.876869**（\\(p = 0.0000\\)）。`,rubricPoints:[{point:"规范写出假设并准确判定存在一阶正自相关",score:4},{point:"正确算出 \\(\\hat{\\rho} = 0.5778\\) 并与辅助回归 0.5696 对比",score:3},{point:"准确识别 Newey-West HAC 法并列出不变/变化指标",score:3}],sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:6,chapterId:6,title:"【试题一经典】国债发行量与 GDP 双对数 EViews 表读表、DW 检验与广义差分",question:`利用 1985–2003 年共 19 年数据研究经济增长与国债发行的关系，建立双对数模型 \\(\\ln(GDP_t) = \\beta_0 + \\beta_1 \\ln(DEBT_t) + u_t\\)，完整 EViews 输出如下表所示。已知 \\(\\alpha = 0.05\\) 时 \\(d_L = 1.074\\)，\\(d_U = 1.536\\)。

1. 写出样本回归方程并解释斜率系数 \\(0.65\\) 的经济含义。
2. 完成 DW 检验，判断模型是否存在一阶自相关？
3. 利用 DW 计算近似一阶自相关系数 \\(\\hat{\\rho}\\)，并写出修正后的广义差分回归方程。`,totalPoints:10,recitationQuestionId:44,eviewsTables:[{title:"试题一原表：LOG(GDP) ~ C + LOG(DEBT) EViews 回归输出",dependentVar:"LOG(GDP)",method:"Least Squares",sample:"1985 2003",includedObs:"19",extraNote:"注：原试题印刷的 Adjusted R-squared (0.983) 高于 R-squared (0.981) 属原卷排版笔误，理论上应为 1-(1-0.981)×18/17 ≈ 0.980。",rows:[{variable:"C",coef:"6.03",stdError:"0.14",tStat:"43.2",prob:"0.0000"},{variable:"LOG(DEBT)",coef:"0.65",stdError:"0.02",tStat:"32.8",prob:"0.0000"}],statsLeft:[["R-squared","0.981"],["Adjusted R-squared","0.983*"],["S.E. of regression","0.11"],["Sum squared resid","0.21"],["Log likelihood","15.8"],["F-statistic","1075.5"],["Prob(F-statistic)","0.0000"]],statsRight:[["Mean dependent var","10.53"],["S.D. dependent var","0.86"],["Akaike info criterion","-1.46"],["Schwarz criterion","-1.36"],["Durbin-Watson stat","0.81"]]}],sampleAnswer:`**第 1 步：回归方程与经济含义（3分）**
$$\\widehat{\\ln(GDP_t)} = 6.03 + 0.65 \\ln(DEBT_t)$$
双对数模型斜率即为弹性：国债发行量 \\(DEBT\\) 每增加 **1%**，国内生产总值 \\(GDP\\) 平均增长 **0.65%**。

**第 2 步：DW 检验（3分）**
- 假设：\\(H_0: \\rho = 0\\)；\\(H_1: \\rho \\neq 0\\)。
- 比较：\\(0 < DW = 0.81 < d_L = 1.074\\)。
- 结论：拒绝 \\(H_0\\)，模型存在显著的**一阶正自相关**。

**第 3 步：估算 \\(\\hat{\\rho}\\) 并写广义差分方程（4分）**
$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.81}{2} = 0.595 \\approx 0.60$$
将原方程滞后一期乘以 \\(0.60\\)，与当期方程相减（修正原卷印刷笔误 \\(0.60.6\\) 与 \\(T-1\\)）：
$$
\\begin{aligned}
\\ln(GDP_t) - 0.60\\ln(GDP_{t-1}) &= 0.40\\beta_0 + \\beta_1\\bigl(\\ln(DEBT_t) - 0.60\\ln(DEBT_{t-1})\\bigr) + v_t
\\end{aligned}
$$
对变换后的新模型执行 OLS 即可消除一阶正自相关。`,rubricPoints:[{point:"正确写出回归方程并解释弹性 0.65 含义",score:3},{point:"正确依据 DW=0.81 < dL=1.074 判定一阶正自相关",score:3},{point:"正确算出 ρ≈0.595（0.60）并写出准确广义差分方程",score:4}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一经典"},{id:7,chapterId:3,title:"【试题七经典】农村居民消费支出双对数模型完整 EViews 读表与四大检验",question:`考察从事农业经营收入（\\(X_1\\)）和其他收入（\\(X_2\\)）对农村居民消费支出（\\(Y\\)）的影响，建立双对数模型 \\(\\ln Y = b_0 + b_1 \\ln X_1 + b_2 \\ln X_2 + u\\)，完整 EViews 输出如下表所示。已知 \\(t_{0.025}(28) = 2.048\\)，\\(F_{0.05}(2, 28) = 3.34\\)，\\(d_U = 1.57\\)。

请完成：
1. 写出回归方程并解释 \\(b_1, b_2\\) 的经济含义。
2. 完成单个变量显著性 \\(t\\) 检验（\\(\\alpha = 0.05\\)）。
3. 校验 \\(\\bar{R}^2\\) 与整体显著性 \\(F\\) 统计量并下结论。
4. 判断模型是否存在一阶自相关。`,totalPoints:10,recitationQuestionId:24,eviewsTables:[{title:"试题七原表：LNY ~ C + LNX1 + LNX2 EViews 回归输出",dependentVar:"LNY",method:"Least Squares",sample:"1 31",includedObs:"31",rows:[{variable:"C",coef:"1.602583",stdError:"0.860976",tStat:"1.861356",prob:"0.0732"},{variable:"LNX1",coef:"0.325408",stdError:"0.103769",tStat:"3.135885",prob:"0.0040"},{variable:"LNX2",coef:"0.507078",stdError:"0.048599",tStat:"10.43388",prob:"0.0000"}],statsLeft:[["R-squared","0.796507"],["Adjusted R-squared","0.781971"],["S.E. of regression","0.170267"],["Sum squared resid","0.811744"],["Log likelihood","12.47256"],["F-statistic","54.79831"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","7.448706"],["S.D. dependent var","0.364648"],["Akaike info criterion","-0.611133"],["Schwarz criterion","-0.472360"],["Durbin-Watson stat","1.964715"]]}],sampleAnswer:`**第 1 步：回归方程与经济含义（3分）**
$$\\widehat{\\ln Y} = 1.602583 + 0.325408 \\ln X_1 + 0.507078 \\ln X_2$$
- 其他收入不变时，人均经营收入每增加 **1%**，人均消费支出平均增加 **0.3254%**；
- 经营收入不变时，人均其他收入每增加 **1%**，人均消费支出平均增加 **0.5071%**。

**第 2 步：变量显著性 t 检验（2分）**
自由度 \\(n - k - 1 = 31 - 2 - 1 = 28\\)，临界值 \\(t_{0.025}(28) = 2.048\\)：
- \\(t_1 = 3.1359 > 2.048\\)（\\(p = 0.0040 < 0.05\\)），\\(LNX1\\) 显著；
- \\(t_2 = 10.4339 > 2.048\\)（\\(p = 0.0000 < 0.05\\)），\\(LNX2\\) 高度显著。

**第 3 步：校验 \\(\\bar{R}^2\\) 与整体 F 检验（3分）**
$$
\\begin{aligned}
\\bar{R}^2 &= 1 - (1 - 0.796507) \\times \\frac{30}{28} \\approx 0.781972 \\\\
F &= \\frac{0.796507 / 2}{(1 - 0.796507) / 28} \\approx 54.7984 > 3.34
\\end{aligned}
$$
且 \\(Prob(F) = 0.000000\\)，故方程整体高度显著，两类收入共同解释消费对数总变差的 **79.65%**。

**第 4 步：自相关 DW 检验（2分）**
\\(d_U = 1.57 < DW = 1.964715 < 4 - d_U = 2.43\\)（且接近 2），故在 95% 置信水平下**不存在一阶自相关**。`,rubricPoints:[{point:"正确写出方程并解释双对数偏弹性含义",score:3},{point:"正确用自由度 28 或 p 值完成 t 检验",score:2},{point:"正确验算 adj-R² 与 F 统计量并判整体显著",score:3},{point:"正确依据 dU < DW < 4-dU 判无一阶自相关",score:2}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题七经典"},{id:8,chapterId:4,title:"【案例二】美国咖啡需求函数：双对数弹性模型与线性模型对比",question:`基于 1970–1980 年美国咖啡消费量 \\(Y\\)（杯/日·人）与实际零售价格 \\(X\\)（美元/磅）数据（\\(n = 11\\)，均值 \\(\\bar{Y} = 2.206364\\)，\\(\\bar{X} = 1.010909\\)），分别估计双对数模型与线性模型，完整 EViews 输出如下两表。

1. 写出双对数模型与线性模型的回归方程。
2. 解释双对数模型价格弹性 \\(-0.2530\\) 的含义，判断咖啡是否富有价格弹性。
3. 计算线性模型在样本均值处的平均价格弹性，并与双对数模型常弹性对比。
4. 提示：能否直接对比两表的 \\(R^2\\)（0.7448 vs 0.6628）来决定模型优劣？说明理由。`,totalPoints:10,recitationQuestionId:30,eviewsTables:[{title:"案例二表 1：双对数模型 EViews 输出（LY ~ C + LX）",dependentVar:"LY",method:"Least Squares",sample:"1970 1980",includedObs:"11",rows:[{variable:"C",coef:"0.777418",stdError:"0.015242",tStat:"51.00455",prob:"0.0000"},{variable:"LX",coef:"-0.253046",stdError:"0.049374",tStat:"-5.125086",prob:"0.0006"}],statsLeft:[["R-squared","0.744800"],["Adjusted R-squared","0.716445"],["S.E. of regression","0.050148"],["Sum squared resid","0.022633"],["Log likelihood","18.41600"],["F-statistic","26.26651"],["Prob(F-statistic)","0.000624"]],statsRight:[["Mean dependent var","0.787284"],["S.D. dependent var","0.094174"],["Akaike info criterion","-2.984727"],["Schwarz criterion","-2.912383"],["Durbin-Watson stat","0.680136"]]},{title:"案例二表 2：线性模型 EViews 输出（Y ~ C + X）",dependentVar:"Y",method:"Least Squares",sample:"1970 1980",includedObs:"11",rows:[{variable:"C",coef:"2.691124",stdError:"0.121622",tStat:"22.12686",prob:"0.0000"},{variable:"X",coef:"-0.479529",stdError:"0.114022",tStat:"-4.205592",prob:"0.0023"}],statsLeft:[["R-squared","0.662757"],["Adjusted R-squared","0.625286"],["S.E. of regression","0.128703"],["Sum squared resid","0.149080"],["Log likelihood","8.048108"],["F-statistic","17.68700"],["Prob(F-statistic)","0.002288"]],statsRight:[["Mean dependent var","2.206364"],["S.D. dependent var","0.210251"],["Akaike info criterion","-1.099656"],["Schwarz criterion","-1.027311"],["Durbin-Watson stat","0.726590"]]}],sampleAnswer:`**第 1 步：写出两模型回归方程（2分）**
$$
\\begin{aligned}
\\widehat{\\ln Y} &= 0.777418 - 0.253046 \\ln X \\\\
\\hat{Y} &= 2.691124 - 0.479529 X
\\end{aligned}
$$

**第 2 步：双对数弹性解释（2分）**
咖啡实际零售价格每上涨 **1%**，每日人均咖啡需求量平均下降 **0.2530%**。因 \\(|-0.2530| < 1\\)，说明咖啡需求**缺乏价格弹性**（生活刚需/习惯品特征）。

**第 3 步：计算线性模型均值弹性并对比（3分）**
$$E = \\hat{\\beta}_1 \\cdot \\frac{\\bar{X}}{\\bar{Y}} = -0.479529 \\times \\frac{1.010909}{2.206364} \\approx -0.2197$$
线性模型的弹性随价格与消费量水平不断变动；双对数模型在整个样本区间内弹性恒定为 **-0.2530**，经济学含义更直观。

**第 4 步：能否直接比较两个 \\(R^2\\)？（3分）**
**严格来说不能直接比较！**
因为两模型的被解释变量分别是 \\(\\ln Y\\) 与 \\(Y\\)，总离差平方和 TSS 量纲与数值完全不同；只有先将 \\(\\widehat{\\ln Y}\\) 还原成 \\(\\hat{Y} = \\exp(\\widehat{\\ln Y})\\) 再计算同量纲残差平方和，或结合散点图线性度/经济含义判断，才是严谨做法。此外两表 \\(DW\\) 均在 0.68~0.73，提示时序存在正自相关。`,rubricPoints:[{point:"正确写出双对数与线性两回归方程",score:2},{point:"正确解释弹性 -0.2530 并判定缺乏弹性",score:2},{point:"正确算出均值弹性 -0.2197 并说明常弹性与变弹性区别",score:3},{point:"准确指出因变量形式不同不可直接比较原始 R²",score:3}],sourceCategory:"case_study",sourceLabel:"老师案例 · 案例二"},{id:9,chapterId:5,title:"【案例五】高技术行业 R&D 支出异方差：OLS、Glejser 检验与 WLS 全对比",question:`利用我国 2003 年 15 个高技术行业（\\(n = 15\\)）的销售收入 \\(X\\) 与研发经费 \\(Y\\)（R&D）截面数据，依次得到初始 OLS、Glejser 无截距辅助回归（\\(|e_i| \\sim X_i\\)）以及 WLS 加权回归的完整 EViews 报告如下。

1. 根据 Glejser 辅助回归表，判断是否拒绝同方差原假设？
2. 对比初始 OLS 与 WLS 回归表，说明斜率系数、标准误与 \\(t\\) 值发生了怎样的变化？
3. 本案例中初始 OLS 对斜率标准误是高估了还是低估了？给出量化比例。`,totalPoints:10,recitationQuestionId:37,eviewsTables:[{title:"案例五表 1：初始 OLS 回归输出（R&D ~ C + X）",dependentVar:"R&D",method:"Least Squares",sample:"1 15",includedObs:"15",rows:[{variable:"C",coef:"7555.035",stdError:"52744.76",tStat:"0.143238",prob:"0.8883"},{variable:"X (产品销售收入)",coef:"0.012651",stdError:"0.003585",tStat:"3.528735",prob:"0.0037"}],statsLeft:[["R-squared","0.489234"],["Adjusted R-squared","0.449944"],["S.E. of regression","143143.5"],["Sum squared resid","2.66E+11"],["F-statistic","12.45197"],["Prob(F-statistic)","0.003704"]],statsRight:[["Mean dependent var","140340.8"],["S.D. dependent var","193004.9"],["Akaike info criterion","26.70465"],["Schwarz criterion","26.79906"],["Durbin-Watson stat","1.222721"]]},{title:"案例五表 2：Glejser 异方差检验辅助回归（|E| ~ X）",dependentVar:"ABS(E)",method:"Least Squares",sample:"1 15",includedObs:"15",rows:[{variable:"X (产品销售收入)",coef:"0.007801",stdError:"0.001230",tStat:"6.339790",prob:"0.0000"}],statsLeft:[["R-squared","0.620822"],["Adjusted R-squared","0.620822"],["S.E. of regression","70108.71"],["Sum squared resid","6.88E+10"]],statsRight:[["Mean dependent var","75228.82"],["S.D. dependent var","113854.6"],["Durbin-Watson stat","1.158573"]]},{title:"案例五表 3：WLS 加权最小二乘回归输出（权重 1/E）",dependentVar:"Y (R&D)",method:"Least Squares (WLS)",sample:"1 15",includedObs:"15",extraNote:"Weighting series: 1/E（加权后统计量）",rows:[{variable:"C",coef:"4946.260",stdError:"1361.723",tStat:"3.632354",prob:"0.0030"},{variable:"X",coef:"0.013169",stdError:"0.000369",tStat:"35.64895",prob:"0.0000"}],statsLeft:[["R-squared (Weighted)","0.990271"],["Adjusted R-squared","0.989523"],["S.E. of regression","6631.286"],["Sum squared resid","5.72E+08"],["F-statistic","1270.847"],["Prob(F-statistic)","0.000000"]],statsRight:[["Mean dependent var","49541.99"],["S.D. dependent var","64785.77"],["Akaike info criterion","20.56055"],["Schwarz criterion","20.65496"],["Durbin-Watson stat","1.356682"]]}],sampleAnswer:`**第 1 步：Glejser 异方差检验结论（3分）**
辅助回归 \\(|e_i| = 0.007801 X_i\\) 中，销售收入系数 \\(t = 6.339790\\)，\\(p = 0.0000 < 0.01\\)，高度显著。
故**拒绝同方差原假设**，表明模型存在严重的异方差性（残差波动随行业规模增大而放大）。

**第 2 步：OLS 与 WLS 对比（4分）**
- **斜率系数变化很小**：从 \\(0.012651\\) 变为 \\(0.013169\\)（因为异方差不破坏 OLS 的无偏性）；
- **标准误大幅下降**：从 \\(0.003585\\) 降至 \\(0.000369\\)；
- **t 统计量显著提升**：从 \\(3.5287\\) 升至 \\(35.6490\\)（截距项也从不显著变为显著，\\(p = 0.0030\\)）。

**第 3 步：偏误方向与量化比例（3分）**
本案例中初始 OLS **高估了斜率标准误**。
$$\\frac{se_{WLS}}{se_{OLS}} = \\frac{0.000369}{0.003585} \\approx 0.1029$$
即 WLS 标准误仅为初始 OLS 的约 **10.3%**（初始 OLS 标准误约高估了近 **9.7 倍**），说明异方差下标准误偏误方向事前不可知、必须检测并修正。`,rubricPoints:[{point:"依据 Glejser t=6.3398 (p=0.0000) 拒绝同方差",score:3},{point:"准确对比斜率近似、标准误大幅下降与 t 值变化",score:4},{point:"正确指出 OLS 高估标准误并给出量化比例 10.3%",score:3}],sourceCategory:"case_study",sourceLabel:"老师案例 · 案例五"},{id:10,chapterId:2,title:"【试题五第26题】一元线性回归 OLS 手算与可决系数",question:`根据某地区居民过去 10 年（\\(n = 10\\)）的人均年储蓄额 \\(Y\\) 和人均年收入额 \\(X\\) 的历史数据，算得：
- \\(\\sum X_i = 293\\)
- \\(\\sum Y_i = 81\\)
- \\(\\sum (X_i - \\bar{X})(Y_i - \\bar{Y}) = 200.7\\)
- \\(\\sum (X_i - \\bar{X})^2 = 992.1\\)
- \\(\\sum (Y_i - \\bar{Y})^2 = 44.9\\)

求：（1）储蓄 \\(Y\\) 关于收入 \\(X\\) 的 OLS 线性回归方程；（2）该回归方程的可决系数 \\(R^2\\)（结果均保留 4 位小数）。`,totalPoints:10,recitationQuestionId:11,sampleAnswer:`**第 1 步：算均值（2分）**
$$\\bar{X} = \\frac{293}{10} = 29.3, \\qquad \\bar{Y} = \\frac{81}{10} = 8.1$$

**第 2 步：算斜率 \\(\\hat{\\beta}_1\\)（3分）**
$$\\hat{\\beta}_1 = \\frac{200.7}{992.1} \\approx 0.2023$$

**第 3 步：算截距 \\(\\hat{\\beta}_0\\)（2分）**
$$\\hat{\\beta}_0 = 8.1 - 0.202298 \\times 29.3 \\approx 2.1727$$
样本回归方程：\\(\\hat{Y}_i = 2.1727 + 0.2023 X_i\\)。

**第 4 步：算可决系数 \\(R^2\\)（3分）**
$$ESS = \\frac{200.7^2}{992.1} \\approx 40.6012, \\qquad R^2 = \\frac{40.6012}{44.9} \\approx 0.9043$$
含义：收入变动能解释人均年储蓄额总波动的 **90.43%**。`,rubricPoints:[{point:"正确算出均值 29.3 和 8.1",score:2},{point:"正确算出斜率 0.2023",score:3},{point:"正确算出截距 2.1727 并写出回归方程",score:2},{point:"正确算出可决系数 0.9043",score:3}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题五第26题"},{id:11,chapterId:5,title:"【试题五第27题】Goldfeld-Quandt（G-Q）分段异方差检验",question:`收集某商品在 \\(n = 26\\) 个城市的销售量 \\(Y\\) 和销售价格 \\(X\\) 的横截面数据，做一元线性回归。将 26 组数据按 \\(X\\) 从大到小排序，中间剔除 \\(c = 0\\) 组：
- 前 13 组（高价组）回归残差平方和 \\(RSS_1 = 1536.8\\)；
- 后 13 组（低价组）回归残差平方和 \\(RSS_2 = 377.17\\)。

已知 \\(F_{0.05}(11, 11) = 2.82\\)，\\(F_{0.05}(12, 12) = 2.69\\)。
1. 在 5% 显著性水平下检验是否存在异方差性。
2. 简要说明存在异方差会对 OLS 分析造成什么影响。`,totalPoints:10,recitationQuestionId:35,sampleAnswer:`**第 1 步：确定假设与自由度（3分）**
- \\(H_0\\)：同方差（\\(\\sigma_1^2 = \\sigma_2^2\\)）；\\(H_1\\)：存在异方差（\\(\\sigma_1^2 > \\sigma_2^2\\)）。
- 一元回归含 2 个参数，每组自由度均为：\\(df_1 = df_2 = 13 - 2 = 11\\)。

**第 2 步：计算 G-Q 检验 F 统计量（4分）**
$$F = \\frac{1536.8 / 11}{377.17 / 11} = \\frac{139.7091}{34.2882} \\approx 4.0746 > F_{0.05}(11, 11) = 2.82$$
故拒绝原假设，模型存在显著的**异方差性**。

**第 3 步：说明异方差后果（3分）**
1. OLS 估计量仍线性、无偏、一致，但**非有效**（非 BLUE）；
2. 常规方差估计有偏，\\(t/F\\) 检验与置信区间**失效**；
3. 区间预测精度下降。`,rubricPoints:[{point:"正确写出原/备择假设及自由度 (11, 11)",score:3},{point:"正确算出 F = 4.0746 > 2.82 并判定存在异方差",score:4},{point:"准确答出无偏非有效、检验失效、预测精度下降",score:3}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题五第27题"},{id:12,chapterId:2,title:"【试题一/八经典】系数、标准误与 t 值三角反推及置信区间",question:`（1）基于 1990–2003 年共 14 年数据估计 GDP 对 M1 的双对数模型：
$$\\widehat{\\ln(GDP)} = 1.37 + 0.76 \\ln(M1)$$
已知截距标准误 \\(se(\\hat{\\beta}_0) = 0.15\\)，斜率 \\(t\\) 值 \\(= 23\\)。请补全 \\(se(\\hat{\\beta}_1)\\) 和 \\(t(\\hat{\\beta}_0)\\)。

（2）基于 12 年数据估计消费函数 \\(\\hat{Y} = -231.80 + 0.7194 X\\)，\\(se = (0.9453, \\; 0.0217)\\)。已知 \\(t_{0.025}(10) = 2.228\\)，\\(t_{0.025}(12) = 2.179\\)。请检验斜率显著性并求其 95% 置信区间（保留 4 位小数）。`,totalPoints:10,recitationQuestionId:17,sampleAnswer:`**核心三角公式**：\\(t = \\frac{\\hat{\\beta}}{se(\\hat{\\beta})} \\iff se = \\frac{\\hat{\\beta}}{t}\\)

**第（1）题：补全空白项（4分）**
$$se(\\hat{\\beta}_1) = \\frac{0.76}{23} \\approx 0.0330, \\qquad t(\\hat{\\beta}_0) = \\frac{1.37}{0.15} \\approx 9.1333$$

**第（2）题：斜率显著性检验（3分）**
自由度 \\(n - 2 = 10\\)，临界值 \\(t_{0.025}(10) = 2.228\\)。
$$t_1 = \\frac{0.7194}{0.0217} \\approx 33.152 > 2.228$$
拒绝 \\(H_0\\)，斜率高度显著。

**第（2）题：95% 置信区间（3分）**
$$
\\begin{aligned}
\\text{半宽} &= 2.228 \\times 0.0217 = 0.048348 \\\\
\\text{区间} &= [0.7194 - 0.048348, \\; 0.7194 + 0.048348] \\approx [0.6711, \\; 0.7677]
\\end{aligned}
$$`,rubricPoints:[{point:"正确反推 se = 0.0330 和 t = 9.1333",score:4},{point:"选对自由度 10 并算出 t1 = 33.152 显著",score:3},{point:"正确求出斜率 95% 置信区间 [0.6711, 0.7677]",score:3}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一"},{id:13,chapterId:3,title:"【试题一/八经典】方差分析表（ANOVA）三线表补全与生产函数 F 检验",question:`（1）某含截距三变量回归模型（\\(k = 2\\) 个解释变量）方差分析表如下：

| 方差来源 | 平方和 (SS) | 自由度 (d.f.) | 均方 (MS) |
|:---|---:|---:|---:|
| 来自回归 (ESS) | 65965 | （a） | （d） |
| 来自残差 (RSS) | （c） | （b） | （e） |
| 总离差 (TSS) | 66042 | 14 | — |

求样本容量 \\(n\\)、空白项（a）–（e）、可决系数 \\(R^2\\) 与调整可决系数 \\(\\bar{R}^2\\)（保留 4 位小数）。

（2）用 30 年数据估计生产函数 \\(\\widehat{\\ln Y} = 1.655 + 0.358 \\ln L + 0.745 \\ln K\\)，\\(R^2 = 0.955\\)。已知 \\(F_{0.05}(2, 27) = 3.42\\)。检验方程整体显著性并说明规模报酬情况。`,totalPoints:10,recitationQuestionId:24,sampleAnswer:`**第（1）题：补全 ANOVA 三线表（6分）**
- 样本容量：\\(n - 1 = 14 \\implies n = 15\\)。
- （a）ESS 自由度 \\(= k = 2\\)；
- （b）RSS 自由度 \\(= n - k - 1 = 15 - 2 - 1 = 12\\)；
- （c）\\(RSS = 66042 - 65965 = 77\\)；
- （d）回归均方 \\(MS_E = 65965 / 2 = 32982.5\\)；
- （e）残差均方 \\(MS_R = 77 / 12 \\approx 6.4167\\)；
- 可决系数：\\(R^2 = 65965 / 66042 \\approx 0.9988\\)；
- 调整可决系数：\\(\\bar{R}^2 = 1 - (1 - 0.998834) \\times \\frac{14}{12} \\approx 0.9986\\)。

**第（2）题：生产函数整体 F 检验（4分）**
$$F = \\frac{0.955 / 2}{(1 - 0.955) / 27} = \\frac{0.4775}{0.001667} = 286.5 > F_{0.05}(2, 27) = 3.42$$
方程整体高度显著；弹性之和 \\(0.358 + 0.745 = 1.103 > 1\\)，点估计初步显示可能存在**规模报酬递增**。`,rubricPoints:[{point:"正确求出 n=15、RSS=77 及全部自由度与均方",score:3},{point:"正确求出 R²=0.9988 与 adj-R²=0.9986",score:3},{point:"正确算出 F=286.5 并判定整体显著、解释弹性之和",score:4}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题一"},{id:14,chapterId:3,title:"受约束回归 F 检验：检验多余变量是否可以联合剔除",question:`用 \\(n = 30\\) 组样本估计含截距、\\(k_U = 4\\) 个解释变量的无约束模型：
$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + u$$
测得 \\(RSS_U = 100\\)。欲检验 \\(H_0: \\beta_3 = \\beta_4 = 0\\)，重估受约束模型得 \\(RSS_R = 120\\)。
已知 \\(F_{0.05}(2, 25) = 3.39\\)。执行受约束 F 检验并下结论。`,totalPoints:10,recitationQuestionId:25,sampleAnswer:`**第 1 步：假设（2分）**
\\(H_0: \\beta_3 = \\beta_4 = 0\\)；\\(H_1: \\beta_3, \\beta_4\\) 不全为零。

**第 2 步：约束个数与自由度（3分）**
\\(q = 2\\)，无约束参数总数 \\(k_U + 1 = 5\\)，分母自由度 \\(30 - 5 = 25\\)。

**第 3 步：计算受约束 F 统计量（3分）**
$$F = \\frac{(120 - 100) / 2}{100 / 25} = \\frac{10}{4} = 2.5000$$

**第 4 步：结论（2分）**
因 \\(2.5000 < F_{0.05}(2, 25) = 3.39\\)，**不能拒绝原假设 \\(H_0\\)**，可考虑将 \\(X_3, X_4\\) 联合剔除。`,rubricPoints:[{point:"正确写出原/备择假设",score:2},{point:"准确算出 q=2 与分母自由度 25",score:3},{point:"正确计算 F = 2.5000",score:3},{point:"正确与 3.39 比较并得出不拒绝原假设结论",score:2}],sourceCategory:"textbook_core",sourceLabel:"教材核心 · 经典计算专题"},{id:15,chapterId:7,title:"VIF 多重共线性计算与 WLS 异方差模型变换（试题二第3题整合）",question:`（1）某三元回归模型中，将 \\(X_1\\) 对 \\(X_2, X_3\\) 辅助回归得 \\(R_1^2 = 0.92\\)；\\(X_2\\) 对 \\(X_1, X_3\\) 得 \\(R_2^2 = 0.95\\)；\\(X_3\\) 对 \\(X_1, X_2\\) 得 \\(R_3^2 = 0.40\\)。计算三个变量的 \\(VIF\\) 并判断共线性严重程度。

（2）若模型 \\(Y_t = \\beta_1 + \\beta_2 X_t + u_t\\) 存在异方差 \\(\\operatorname{Var}(u_t) = \\sigma^2 X_t^3\\)（\\(X_t > 0\\)），写出 WLS 变换模型并证明新误差项同方差。`,totalPoints:10,recitationQuestionId:49,sampleAnswer:`**第（1）题：计算 VIF（5分）**
- \\(VIF_1 = \\frac{1}{1 - 0.92} = 12.50 > 10\\)（严重多重共线性）
- \\(VIF_2 = \\frac{1}{1 - 0.95} = 20.00 > 10\\)（严重多重共线性）
- \\(VIF_3 = \\frac{1}{1 - 0.40} \\approx 1.67 < 10\\)（无严重共线性）
结论：\\(X_1\\) 与 \\(X_2\\) 之间存在严重的多重共线性。

**第（2）题：WLS 变换及证明（5分）**
两边同除以 \\(\\sqrt{X_t^3} = X_t^{3/2}\\)：
$$\\frac{Y_t}{X_t^{3/2}} = \\beta_1 \\frac{1}{X_t^{3/2}} + \\beta_2 \\frac{X_t}{X_t^{3/2}} + \\frac{u_t}{X_t^{3/2}}$$
令 \\(v_t = u_t / X_t^{3/2}\\)：
$$\\operatorname{Var}(v_t) = \\frac{1}{X_t^3} \\operatorname{Var}(u_t) = \\frac{1}{X_t^3} \\cdot \\sigma^2 X_t^3 = \\sigma^2$$
恢复同方差，再做无截距 OLS 即可。`,rubricPoints:[{point:"正确算出 VIF1=12.50, VIF2=20.00, VIF3=1.67",score:3},{point:"准确指出 X1 与 X2 严重共线性",score:2},{point:"正确写出同除以 X^(3/2) 的 WLS 模型",score:3},{point:"完整证明 Var(v_t) = σ²",score:2}],sourceCategory:"prof_bank",sourceLabel:"老师题库 · 试题二第3题整合）"},{id:16,chapterId:8,title:"Koyck 几何分布滞后模型：短期乘数、长期乘数与平均滞后期",question:`某消费对收入的无限分布滞后模型满足 Koyck 几何递减假设（\\(\\beta_j = \\beta_0 \\lambda^j, \\; 0 < \\lambda < 1\\)），经 Koyck 变换后估计得自回归模型：
$$\\hat{Y}_t = 12.5 + 0.40 X_t + 0.60 Y_{t-1}$$
请计算：（1）短期乘数 \\(\\beta_0\\)；（2）滞后 1 期与 2 期乘数 \\(\\beta_1, \\beta_2\\)；（3）长期总乘数 \\(\\beta\\)；（4）平均滞后期 \\(\\bar{j}\\)。`,totalPoints:10,recitationQuestionId:57,sampleAnswer:`对照标准形式 \\(Y_t = \\alpha(1-\\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + (u_t - \\lambda u_{t-1})\\)，得 \\(\\hat{\\beta}_0 = 0.40\\)，\\(\\hat{\\lambda} = 0.60\\)。

1. **短期乘数**（2分）：\\(\\beta_0 = 0.40\\)；
2. **滞后 1 期与 2 期乘数**（3分）：\\(\\beta_1 = 0.40 \\times 0.60 = 0.24\\)，\\(\\beta_2 = 0.40 \\times 0.60^2 = 0.144\\)；
3. **长期总乘数**（3分）：\\(\\beta = \\frac{0.40}{1 - 0.60} = 1.00\\)；
4. **平均滞后期**（2分）：\\(\\bar{j} = \\frac{0.60}{1 - 0.60} = 1.5\\text{（期）}\\)。`,rubricPoints:[{point:"正确识别 β₀=0.40 与 λ=0.60",score:2},{point:"正确算出 β₁=0.24 与 β₂=0.144",score:3},{point:"正确算出长期总乘数 1.00",score:3},{point:"正确算出平均滞后期 1.5 期",score:2}],sourceCategory:"textbook_core",sourceLabel:"教材核心 · 经典计算专题"}],us=[{id:1,chapterId:2,title:"【2022–2023真题】正确设定的回归模型",question:"正确设置的回归模型，应该包含的内容有哪些？",totalPoints:6,sampleAnswer:`1. **选择了正确的变量**（2分）：纳入所有相关重要解释变量，不遗漏关键变量、不随意塞入无关变量。
2. **选择了正确的函数形式**（2分）：如线性、双对数、半对数或多项式等，符合经济理论与数据特征。
3. **符合随机干扰项与参数约束假设**（2分）：误差项满足零均值等基本假定，且能用随机数学方程准确刻画经济关系。`,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:2,chapterId:2,title:"【2022–2023真题】随机误差项存在的原因",question:"在计量经济模型中，为什么会存在随机误差项（随机干扰项）？",totalPoints:6,sampleAnswer:`1. **被遗漏的影响因素**（1.5分）：理论或认知所限未纳入模型的重要或未知变量。
2. **众多细小随机因素与内在随机性**（1.5分）：大量微小偶然因素及人类经济行为的内在随机波动。
3. **数据残缺与测量误差**（1.5分）：统计调查、口径差异或代理变量引入的观测误差。
4. **模型函数形式设定偏误**（1.5分）：用线性方程近似现实非线性关系产生的逼近误差。`,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:3,chapterId:3,title:"【2022–2023真题】多元经典线性回归基本假设",question:"针对多元线性回归分析，经典线性回归模型（CLRM）假设包括哪些？",totalPoints:7,sampleAnswer:`1. **模型设定正确且参数线性**：变量选取与函数形式正确。
2. **解释变量具变异性且无完全多重共线性**：设计矩阵 \\(X\\) 列满秩（\\(\\operatorname{rank}(X) = k+1\\)）。
3. **条件零均值（严格外生性）**：\\(E(u_i \\mid X) = 0\\)。
4. **同方差性**：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)。
5. **无序列相关性**：\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。
6. **正态性假设**：\\(u_i \\mid X \\sim N(0, \\sigma^2)\\)（用于精确小样本 \\(t/F\\) 检验）。`,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:4,chapterId:2,title:"【2022–2023真题】OLS 估计量统计性质与符号表达",question:"在满足古典假定条件下，一元线性回归模型的 OLS 估计量有哪些统计性质？并用符号（\\(\\beta_0, \\beta_1\\)）简要说明。",totalPoints:6,sampleAnswer:`1. **线性性**（2分）：\\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) 均为观测值 \\(Y_i\\) 的线性组合。
2. **无偏性**（2分）：\\(E(\\hat{\\beta}_0) = \\beta_0\\)，\\(E(\\hat{\\beta}_1) = \\beta_1\\)。
3. **有效性（最小方差性）**（2分）：在所有线性无偏估计量 \\(\\tilde{\\beta}_0, \\tilde{\\beta}_1\\) 中方差最小：\\(\\operatorname{Var}(\\hat{\\beta}_j) \\le \\operatorname{Var}(\\tilde{\\beta}_j)\\)。三者合称 **BLUE**。`,sourceCategory:"past_exam",sourceLabel:"2022–2023 期末真题"},{id:5,chapterId:1,title:"计量经济学与相关学科的关系",question:"简述计量经济学与经济学、统计学、数学三者之间的关系。",totalPoints:6,sampleAnswer:`1. **与经济学**：经济学提供定性理论与因果假设，计量经济学负责定量验证与发展。
2. **与统计学**：统计学提供数据收集与整理方法，计量经济学运用其数据估计与检验。
3. **与数学**：数学提供方程表达与推导工具，计量经济学专用于经济领域且强调随机误差项。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:6,chapterId:1,title:"计量经济模型四大应用领域",question:"简述计量经济模型的主要应用领域及各自原理。",totalPoints:6,sampleAnswer:`1. **结构分析**：通过弹性、乘数和比较静力分析研究定量影响。
2. **经济预测**：模拟历史规律进行点预测与区间预测。
3. **政策评价**：通过工具-目标法或政策模拟比较方案效果。
4. **检验与发展经济理论**：用样本数据验证理论假说是否符合客观事实。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:7,chapterId:1,title:"建立计量经济模型的步骤与四大检验",question:"简述建立计量经济模型的基本步骤以及对模型的四类检验。",totalPoints:6,sampleAnswer:`**步骤**：设定理论模型 → 收集高质量样本数据 → 参数估计 → 四大检验 → 模型应用。
**四大检验**：① 经济意义检验；② 统计检验（\\(R^2, t, F\\)）；③ 计量经济学检验（异方差、自相关、共线性、内生性、设定偏误）；④ 模型预测检验（稳定性与样本外预测）。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:8,chapterId:2,title:"总体回归模型与样本回归模型的区别与联系",question:"简述总体回归模型（PRM）与样本回归模型（SRF）的区别与联系。",totalPoints:6,sampleAnswer:`**区别**：① 描述对象不同（总体 vs 样本）；② 参数随机性不同（固定未知常数 vs 随样本变化的随机变量）；③ 误差项不同（不可观测 \\(u_i\\) vs 可观测残差 \\(e_i\\)）。
**联系**：SRF 是 PRM 的估计式，建立 SRF 是为了推断未知的 PRM。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:9,chapterId:2,title:"回归分析与相关分析的区别与联系",question:"简述回归分析与相关分析的联系与区别。",totalPoints:6,sampleAnswer:`**联系**：均研究非确定性统计依赖关系，一元回归中 \\(r^2 = R^2\\) 且斜率与 \\(r\\) 同号。
**区别**：① 回归区分因果、相关地位对称；② 回归 \\(Y\\) 对 \\(X\\) 与 \\(X\\) 对 \\(Y\\) 不同，而 \\(r_{XY} = r_{YX}\\)；③ 经典回归假定 \\(Y\\) 随机而 \\(X\\) 非随机，相关要求均随机。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:10,chapterId:3,title:"多元回归为何做完 F 检验还要做 t 检验",question:"对于多元线性回归模型，为什么在通过了整体显著性 F 检验之后，还要对每个回归系数分别进行 t 检验？",totalPoints:6,sampleAnswer:`1. F 检验检验所有解释变量的**联合影响**，拒绝 \\(H_0\\) 只说明“**至少有一个**”参数不为 0。
2. 不能据此推断每个变量都显著（可能存在共线性或无关变量），因此必须逐个做 \\(t\\) 检验。
3. 仅在一元回归中 \\(F = t^2\\)，二者完全等价。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:11,chapterId:3,title:"调整可决系数的公式与作用",question:"写出调整的可决系数 \\(\\bar{R}^2\\) 的公式，并说明其主要作用与与普通 \\(R^2\\) 的区别。",totalPoints:6,sampleAnswer:`**公式**：\\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)} = 1 - (1 - R^2)\\frac{n-1}{n-k-1}\\)。
**作用**：消除解释变量数量干扰（仅当新变量 \\(|t| > 1\\) 才上升），便于跨模型比较；区别在于普通 \\(R^2 \\in [0, 1]\\)，而 \\(\\bar{R}^2\\) 在极差拟合下可能为负。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:12,chapterId:3,title:"受约束回归残差平方和性质",question:"为什么对回归模型施加约束条件后，残差平方和总是不会比无约束回归小？什么情况下两者相等？",totalPoints:6,sampleAnswer:`1. 施加约束缩小了参数优化的可行域，受限最小值 \\(RSS_R\\) 必然 \\(\\ge\\) 全局最小值 \\(RSS_U\\)。
2. 当无约束 OLS 估计值恰好满足所施加的约束条件时，\\(RSS_R = RSS_U\\)。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:13,chapterId:5,title:"异方差性的产生原因与后果",question:"简述异方差性的主要产生原因及对 OLS 估计量的后果。",totalPoints:6,sampleAnswer:`**原因**：① 遗漏变量或设定偏误；② 横截面个体规模差异悬殊；③ 测量误差随观测值变化；④ 数据汇总方式差异。
**后果**：① 仍**线性、无偏、一致**；② **丧失有效性**（非 BLUE）；③ 方差估计有偏致 \\(t/F\\) 检验失效；④ 区间预测精度降低。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:14,chapterId:5,title:"加权最小二乘法（WLS）基本思想",question:"什么是加权最小二乘法（WLS）？它的基本思想是什么？",totalPoints:6,sampleAnswer:"WLS 是 GLS 的特例。因不同观测点误差波动不同——\\(\\sigma_i^2\\) 小的点信息更可靠，所以对小波动点赋**较大权数**、对大波动点赋**较小权数**（\\(w_i = 1/\\sigma_i\\)），最小化 \\(\\sum w_i^2 e_i^2\\)，从而恢复同方差并重获 BLUE。",sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:15,chapterId:5,title:"异方差常见检验方法与 G-Q 思想",question:"简述检验异方差性的主要方法（至少写出 4 种）及 G-Q 检验的基本思想。",totalPoints:6,sampleAnswer:`**方法**：① 残差图示法；② Goldfeld-Quandt（G-Q）检验；③ White 检验；④ Park 与 Glejser 检验；⑤ BP 检验。
**G-Q 思想**：按引起异方差的 \\(X\\) 排序，分成前后两段子样本分别回归，比较均方比 \\(F = \\frac{RSS_2/df_2}{RSS_1/df_1}\\) 是否显著大于 1。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:16,chapterId:6,title:"序列相关性的产生原因与后果",question:"简述序列相关性（自相关）产生的原因及对 OLS 估计量的后果。",totalPoints:6,sampleAnswer:`**原因**：① 经济变量惯性；② 经济行为滞后；③ 模型设定偏误（虚假序列相关）；④ 数据平滑插值处理。
**后果**：① 无滞后 \\(Y\\) 时仍**线性、无偏、一致**；② **丧失有效性**；③ 常见正自相关下**低估**标准误、虚高 \\(t\\) 值；④ 预测区间不可靠。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:17,chapterId:6,title:"DW 检验的前提条件与两大局限性",question:"简述 DW 检验的适用前提条件与主要局限性。",totalPoints:7,sampleAnswer:`**前提**：① 含截距项；② \\(X\\) 非随机；③ 误差项为 AR(1)；④ 不含滞后被解释变量 \\(Y_{t-1}\\)；⑤ 无缺失值。
**局限**：① 存在两个无法判定的盲区 \\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\)；② 仅能检验一阶自相关，高阶需改用 BG/LM 检验。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:18,chapterId:6,title:"广义差分与一阶差分的区别",question:"简述一阶差分法与广义差分法的主要区别及适用条件。",totalPoints:6,sampleAnswer:`1. **形式区别**：广义差分用 \\(Y_t - \\rho Y_{t-1}\\) 对 \\(X_t - \\rho X_{t-1}\\) 回归；一阶差分直接取 \\(\\rho = 1\\)（\\(\\Delta Y_t\\) 对 \\(\\Delta X_t\\)）。
2. **适用条件**：一阶差分是广义差分的特例，仅在 **\\(\\rho \\approx 1\\)** 时效果好；广义差分适用于任意已知或可估的 \\(\\rho\\)（如 C-O 迭代法）。`,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:19,chapterId:6,title:"虚假序列相关与处理",question:"什么是虚假序列相关？遇到虚假序列相关时应如何处理？",totalPoints:6,sampleAnswer:`1. **含义**：误差项本身未必有真实惯性，而是因为**遗漏重要解释变量**或**函数形式设定错误**，把系统性变化挤进残差项而呈现出表面自相关。
2. **处理**：应首先排查并**重新设定模型**（补入遗漏变量、调整函数形式），而不是盲目执行差分法。`,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第6章"},{id:20,chapterId:7,title:"多重共线性的后果与补救措施",question:"简述不完全多重共线性对 OLS 估计量的影响及常见补救措施。",totalPoints:6,sampleAnswer:`**后果**：① 理论上仍为 **BLUE**；② 方差与标准误大幅放大（\\(VIF > 10\\)），常现**高 \\(R^2\\)、显著 \\(F\\)，但单个 \\(t\\) 不显著**；③ 系数对微调极敏感，符号可能失真。
**补救**：① t 显著且仅用于预测时可不处理；② 剔除次要共线变量；③ 增样本量；④ 先验约束/差分/比值变换；⑤ 岭回归或主成分回归。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:21,chapterId:7,title:"多重共线性的诊断症状",question:"从哪些回归现象或指标可以诊断模型可能存在严重的多重共线性？",totalPoints:6,sampleAnswer:`1. **整体显著但局部不显著**：\\(R^2\\) 与 \\(F\\) 值很高，但各变量 \\(t\\) 检验不显著。
2. **符号反常与极度敏感**：增加或删减少量样本/变量后，系数大小剧变甚至正负号翻转。
3. **定量指标预警**：两两简单相关系数 \\(|r|\\) 接近 1，或辅助回归 \\(R_j^2 > 0.9\\)（即 **\\(VIF_j > 10\\)**）。`,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第7章"},{id:22,chapterId:8,title:"内生性产生原因、后果及工具变量双条件",question:"简述解释变量产生内生性的三大原因、对 OLS 的后果，以及合格工具变量必须满足的条件。",totalPoints:7,sampleAnswer:`**三大原因**：① 遗漏重要变量（且与保留变量相关）；② 联立方程双向因果；③ 解释变量测量误差。
**后果**：OLS 估计量**有偏且不一致**。
**工具变量条件**：① 相关性（与内生 \\(X\\) 高度相关）；② 外生性（\\(\\operatorname{Cov}(Z, u) = 0\\)）；③ 与其余外生解释变量无严重共线性。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:23,chapterId:8,title:"虚拟变量引入原则及加法/乘法模式",question:"简述虚拟变量的引入原则，以及加法模式和乘法模式的区别。",totalPoints:6,sampleAnswer:`**原则**：含截距时 \\(m\\) 个互斥类别只能引入 **\\(m-1\\)** 个虚拟变量（余下作基准组），否则陷入虚拟变量陷阱；无截距时可引入 \\(m\\) 个。
**方式**：① **加法模式**（\\(+\\gamma D_i\\)）仅改变截距高度；② **乘法模式**（\\(+\\delta D_i X_i\\)）改变斜率，亦可两者并用实现截距与斜率同时变化。`,sourceCategory:"textbook_core",sourceLabel:"教材核心 · 简答必背"},{id:24,chapterId:8,title:"遗漏变量与多选无关变量后果对比",question:"模型设定偏误中，遗漏重要相关变量与多选无关变量对 OLS 估计量各有什么后果？",totalPoints:6,sampleAnswer:`1. **遗漏相关变量**：若遗漏变量与保留变量相关，则 OLS 估计量**有偏且不一致**，方差估计也有偏，\\(t/F\\) 检验失真（最严重）。
2. **多选无关变量**：OLS 估计量仍**无偏且一致**，但浪费自由度且一般导致参数方差增大（**丧失有效性**），后果相对较轻。`,sourceCategory:"prof_bank",sourceLabel:"老师题库 · 第8章"}],Fe=us.map(e=>{const a=Math.floor(e.totalPoints/2);return{...e,points:e.totalPoints,rubricPoints:[{point:"核心定义、公式或前提条件表述准确",score:a},{point:"分点逻辑完整、关键结论与辨析无遗漏",score:e.totalPoints-a}]}}),We=[{id:1,chapterId:2,topicCategory:"theory-proof",title:"高斯—马尔可夫定理：一元 OLS 斜率估计量 BLUE 完整证明",chapterRange:"第2章",question:"写出经典线性回归模型满足高斯—马尔可夫假定时的条件，并完整证明一元线性回归模型中 OLS 斜率估计量 \\(\\hat{\\beta}_1\\) 是最佳线性无偏估计量（BLUE）。",points:20,totalPoints:20,sampleAnswer:`**一、前提假定（4分）**
1. 模型正确设定：\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)；
2. \\(X_i\\) 在样本中具变异性（\\(\\sum x_i^2 > 0\\)，其中 \\(x_i = X_i - \\bar{X}\\)）；
3. 零均值：\\(E(u_i \\mid X) = 0\\)；
4. 同方差且无自相关：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)，\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。
（注：证明 BLUE **不需要正态性假定**！）

**二、第 1 步：证明线性性（4分）**
令权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)，则 \\(\\hat{\\beta}_1 = \\frac{\\sum x_i Y_i}{\\sum x_i^2} = \\sum k_i Y_i\\)，且满足：
$$\\sum k_i = 0, \\qquad \\sum k_i X_i = \\sum k_i x_i = 1, \\qquad \\sum k_i^2 = \\frac{1}{\\sum x_i^2}$$

**三、第 2 步：证明无偏性（4分）**
$$
\\begin{aligned}
\\hat{\\beta}_1 &= \\beta_0 \\sum k_i + \\beta_1 \\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i \\\\
E(\\hat{\\beta}_1 \\mid X) &= \\beta_1 + \\sum k_i E(u_i \\mid X) = \\beta_1
\\end{aligned}
$$

**四、第 3 步：证明最小方差性（6分）**
任取另一线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum (k_i + d_i) Y_i\\)。由无偏性知 \\(\\sum d_i = 0\\)、\\(\\sum d_i X_i = \\sum d_i x_i = 0\\)，故交叉项 \\(\\sum k_i d_i = 0\\)。
$$
\\begin{aligned}
\\operatorname{Var}(\\tilde{\\beta}_1 \\mid X) &= \\sigma^2 \\sum (k_i + d_i)^2 \\\\
&= \\sigma^2 \\sum k_i^2 + \\sigma^2 \\sum d_i^2 + 2\\sigma^2 \\sum k_i d_i \\\\
&= \\operatorname{Var}(\\hat{\\beta}_1 \\mid X) + \\sigma^2 \\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1 \\mid X)
\\end{aligned}
$$
当且仅当所有 \\(d_i = 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号。

**五、结论（2分）**
OLS 估计量同时具备线性性、无偏性与最小方差性，即为 BLUE。`,rubric:{theory:{desc:"完整陈述高斯—马尔可夫四条假定并指出无需正态性",score:4},mechanism:{desc:"严密完成线性性与无偏性推导，准确给出权重三条性质",score:8},practice:{desc:"引入任意线性无偏估计量并完整证明交叉项为 0 与方差不等式",score:6},conclusion:{desc:"清晰点明取等号条件并总结 BLUE 含义",score:2}},sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考证明与综合"},{id:2,chapterId:2,topicCategory:"theory-proof",title:"总离差平方和分解 TSS = ESS + RSS 证明及统计量恒等关系",chapterRange:"第2-3章",question:"利用 OLS 正规方程完整证明 \\(TSS = ESS + RSS\\)，并推导可决系数 \\(R^2\\)、调整可决系数 \\(\\bar{R}^2\\) 与整体显著性检验 \\(F\\) 统计量之间的数量关系。",points:20,totalPoints:20,sampleAnswer:`**一、基本定义（4分）**
\\(TSS = \\sum (Y_i - \\bar{Y})^2\\)，\\(ESS = \\sum (\\hat{Y}_i - \\bar{Y})^2\\)，\\(RSS = \\sum e_i^2\\)。

**二、证明 TSS = ESS + RSS（8分）**
$$
\\begin{aligned}
Y_i - \\bar{Y} &= (\\hat{Y}_i - \\bar{Y}) + e_i \\\\
\\sum (Y_i - \\bar{Y})^2 &= \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum e_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y}) e_i
\\end{aligned}
$$
由含截距正规方程 \\(\\sum e_i = 0\\) 与 \\(\\sum X_{ji} e_i = 0\\)，得：
$$\\sum (\\hat{Y}_i - \\bar{Y}) e_i = \\hat{\\beta}_0 \\sum e_i + \\sum_{j=1}^k \\hat{\\beta}_j \\sum X_{ji} e_i - \\bar{Y}\\sum e_i = 0$$
故 \\(TSS = ESS + RSS\\)。

**三、推导 \\(R^2, \\bar{R}^2, F\\) 三者关系（6分）**
$$
\\begin{aligned}
R^2 &= \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS} \\\\
\\bar{R}^2 &= 1 - (1 - R^2)\\frac{n - 1}{n - k - 1} \\\\
F &= \\frac{ESS / k}{RSS / (n - k - 1)} = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)} \\\\
\\bar{R}^2 &= 1 - \\frac{n - 1}{n - k - 1 + kF}
\\end{aligned}
$$

**四、适用边界（2分）**
关键依赖“模型含截距项”；无截距回归中该分解一般不成立。`,rubric:{theory:{desc:"准确写出 TSS、ESS、RSS 定义与正规方程条件",score:4},mechanism:{desc:"零跳步展开交叉项并严密证明其恒为 0",score:8},practice:{desc:"完整推出 R²、adj-R² 与 F 统计量之间的代数恒等式",score:6},conclusion:{desc:"指出“必须含截距项”这一重要适用边界",score:2}},sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考证明与综合"},{id:3,chapterId:5,topicCategory:"violation-remedy",title:"异方差下 WLS 同方差恢复证明与三大修正方法对比",chapterRange:"第5章",question:"设多元回归模型存在异方差 \\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2 h_i\\)（\\(h_i > 0\\)）。证明 WLS 变换后误差项满足同方差性，并全面对比 WLS、FGLS 与 White 异方差稳健标准误的异同。",points:20,totalPoints:20,sampleAnswer:`**一、异方差对 OLS 的影响（4分）**
异方差不破坏 \\(E(u_i \\mid X) = 0\\)，OLS 仍线性、无偏、一致；但 \\(\\operatorname{Var}(\\hat{\\beta}) = (X'X)^{-1}X'\\Omega X(X'X)^{-1} \\neq \\sigma^2(X'X)^{-1}\\)，丧失有效性且常规 \\(t/F\\) 检验失效。

**二、WLS 变换与同方差证明（8分）**
两边同乘权重 \\(w_i = 1/\\sqrt{h_i}\\)，令 \\(u_i^* = u_i/\\sqrt{h_i}\\)：
$$
\\begin{aligned}
E(u_i^* \\mid X) &= \\frac{1}{\\sqrt{h_i}} E(u_i \\mid X) = 0 \\\\
\\operatorname{Var}(u_i^* \\mid X) &= \\frac{1}{h_i} \\cdot \\sigma^2 h_i = \\sigma^2 \\\\
\\operatorname{Cov}(u_i^*, u_j^* \\mid X) &= 0 \\quad (i \\neq j)
\\end{aligned}
$$
对变换模型做无新增常数项 OLS，即可重获 **BLUE**。

**三、三大方法对比（6分）**
1. **WLS（已知 \\(h_i\\)）**：点估计改变，小样本精确 BLUE；
2. **FGLS（未知 \\(h_i\\) 时先估 \\(\\hat{h}_i\\)）**：大样本渐近有效，小样本有偏；
3. **White 稳健标准误**：**不改变 OLS 点估计**，不需猜测 \\(h_i\\) 形式，仅修正标准误与 \\(t/F\\) 检验，是实证标配。

**四、结论（2分）**
先用 White/BP 确诊，再按样本量与对方差结构的先验掌握选择 White SE 或 WLS/FGLS。`,rubric:{theory:{desc:"准确写出异方差下 OLS 无偏但非有效及方差矩阵公式",score:4},mechanism:{desc:"严密验证变换后零均值、同方差与无自相关三条性质",score:8},practice:{desc:"清晰对比 WLS、FGLS、White 稳健标准误的原理与优缺点",score:6},conclusion:{desc:"给出合理的实证检验与修正选择流程",score:2}},sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考证明与综合"},{id:4,chapterId:8,topicCategory:"violation-remedy",title:"内生性导致 OLS 不一致与工具变量（IV）一致性证明",chapterRange:"第8章",question:"在一元模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 中，若 \\(\\operatorname{Cov}(X, u) \\neq 0\\)，证明 OLS 估计量 \\(\\hat{\\beta}_1^{OLS}\\) 是不一致的，并证明合格工具变量 \\(Z_i\\) 对应的 IV 估计量是一致估计量。",points:20,totalPoints:20,sampleAnswer:`**一、内生性来源（4分）**
遗漏重要变量、联立方程双向因果、解释变量测量误差会导致 \\(\\operatorname{Cov}(X, u) \\neq 0\\)。

**二、证明 OLS 不一致（8分）**
$$
\\begin{aligned}
\\hat{\\beta}_1^{OLS} &= \\beta_1 + \\frac{\\frac{1}{n}\\sum (X_i - \\bar{X}) u_i}{\\frac{1}{n}\\sum (X_i - \\bar{X})^2} \\\\
\\operatorname{plim} \\hat{\\beta}_1^{OLS} &= \\beta_1 + \\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)} \\neq \\beta_1
\\end{aligned}
$$
偏误项随样本量增大永不消失；正相关高估、负相关低估。

**三、证明 IV 一致性（6分）**
取满足 \\(\\operatorname{Cov}(Z, X) \\neq 0\\) 与 \\(\\operatorname{Cov}(Z, u) = 0\\) 的工具变量 \\(Z\\)：
$$
\\begin{aligned}
\\hat{\\beta}_1^{IV} &= \\frac{\\sum (Z_i - \\bar{Z})(Y_i - \\bar{Y})}{\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})} = \\beta_1 + \\frac{\\frac{1}{n}\\sum (Z_i - \\bar{Z}) u_i}{\\frac{1}{n}\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})} \\\\
\\operatorname{plim} \\hat{\\beta}_1^{IV} &= \\beta_1 + \\frac{\\operatorname{Cov}(Z, u)}{\\operatorname{Cov}(Z, X)} = \\beta_1
\\end{aligned}
$$

**四、警示与结论（2分）**
IV 在小样本下仍有偏，且需防范弱工具变量（第一阶段 \\(F > 10\\)）。`,rubric:{theory:{desc:"准确陈述内生性三大来源与工具变量双条件",score:4},mechanism:{desc:"严密推导 OLS 概率极限偏误项 Cov(X,u)/Var(X) 并指出偏误方向",score:8},practice:{desc:"完整写出 IV 估计量并证明其概率极限收敛于真值 β₁",score:6},conclusion:{desc:"点明小样本有偏特性及弱工具变量风险",score:2}},sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考证明与综合"},{id:5,chapterId:8,topicCategory:"model-specification",title:"Koyck 变换完整推导、新误差项三大病症与解法",chapterRange:"第8章",question:"针对无限分布滞后模型 \\(Y_t = \\alpha + \\sum_{j=0}^{\\infty} \\beta_j X_{t-j} + u_t\\)，完整推导 Koyck 几何递减变换过程，深入剖析变换后模型面临的三大计量经济学病症，并给出相应的估计方法。",points:20,totalPoints:20,sampleAnswer:`**一、Koyck 几何递减假设（4分）**
无限滞后参数无穷多无法估计；假定 \\(\\beta_j = \\beta_0 \\lambda^j\\)（\\(0 < \\lambda < 1\\)）。

**二、错位相减推导（8分）**
$$
\\begin{aligned}
Y_t &= \\alpha + \\beta_0 X_t + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + u_t \\\\
\\lambda Y_{t-1} &= \\lambda \\alpha + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1} \\\\
Y_t - \\lambda Y_{t-1} &= \\alpha(1 - \\lambda) + \\beta_0 X_t + (u_t - \\lambda u_{t-1}) \\\\
Y_t &= \\alpha(1 - \\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t, \\quad v_t = u_t - \\lambda u_{t-1}
\\end{aligned}
$$

**三、新误差项三大病症（6分）**
1. **内生性**：\\(\\operatorname{Cov}(Y_{t-1}, v_t) = -\\lambda \\sigma^2 \\neq 0\\)，OLS 有偏且不一致；
2. **MA(1) 自相关**：\\(\\operatorname{Cov}(v_t, v_{t-1}) = -\\lambda \\sigma^2 \\neq 0\\)；
3. **DW 检验失效**：因含滞后被解释变量 \\(Y_{t-1}\\)，需改用 **Durbin h 检验**或 LM 检验。

**四、解法（2分）**
常用 \\(X_{t-1}\\) 作为 \\(Y_{t-1}\\) 的工具变量执行 **IV** 估计以获一致性。`,rubric:{theory:{desc:"阐明无限滞后模型三大难点与几何衰减假设",score:4},mechanism:{desc:"严密完成错位相减并化简出最终方程与 v_t = u_t - λu_{t-1}",score:8},practice:{desc:"准确剖析内生性、MA(1) 自相关、DW 失效三大病症",score:6},conclusion:{desc:"正确给出 X_{t-1} 作工具变量与 Durbin h 检验结论",score:2}},sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考证明与综合"},{id:6,chapterId:8,topicCategory:"violation-remedy",title:"虚拟变量陷阱矩阵证明与第 15 周四大违背假定全景对比",chapterRange:"第5-8章",question:"（1）用线性代数证明为何含截距模型引入全部 \\(m\\) 个互斥虚拟变量会产生“虚拟变量陷阱”；（2）系统构建“异方差、序列相关、多重共线性、内生解释变量”四大违背假定问题的全景对比分析框架。",points:20,totalPoints:20,sampleAnswer:`**一、虚拟变量陷阱证明（6分）**
对任意观测点 \\(i\\) 恒有 \\(D_{1i} + D_{2i} + \\dots + D_{mi} = 1\\)。若模型同时保留截距列 \\(\\mathbf{1}\\) 与全部 \\(m\\) 列 \\(\\mathbf{D}_1, \\dots, \\mathbf{D}_m\\)，则：
$$1 \\cdot \\mathbf{1} - \\mathbf{D}_1 - \\mathbf{D}_2 - \\dots - \\mathbf{D}_m = \\mathbf{0}$$
设计矩阵 \\(\\mathbf{X}\\) 列不满秩，\\(\\mathbf{X}'\\mathbf{X}\\) 奇异不可逆，OLS 无唯一解。
**规避方法**：保留截距仅设 \\(m-1\\) 个虚拟变量，或去截距设 \\(m\\) 个。

**二、第 15 周四大违背假定全景对比（12分）**

| 维度 | 异方差性（第5章） | 序列相关性（第6章） | 多重共线性（第7章） | 内生解释变量（第8章） |
|:---|:---|:---|:---|:---|
| **高发数据** | 横截面数据 | 时间序列数据 | 宏观时序/滞后项 | 遗漏变量/双向因果 |
| **违背假定** | 同方差 \\(\\operatorname{Var}(u_i)=\\sigma^2\\) | 无自相关 \\(\\operatorname{Cov}(u_i,u_j)=0\\) | 无完全共线性（样本特征） | 严格外生 \\(\\operatorname{Cov}(X,u)=0\\) |
| **OLS 无偏/一致** | 无偏、一致 | 无偏、一致（无滞后 \\(Y\\)） | 不完全：无偏、一致 | **有偏且不一致！** |
| **OLS 有效性** | 非有效 | 非有效 | 不完全：仍 BLUE（方差大） | 失效 |
| **检验方法** | White / BP / G-Q / Glejser | DW / BG(LM) / Durbin h | VIF / 辅助回归 \\(R_j^2\\) | Hausman / 过度识别检验 |
| **修正措施** | WLS / FGLS / White SE | 广义差分 / C-O / HAC | 增样本 / 删变量 / 岭回归 | 工具变量 IV / 2SLS |

**三、核心记忆口诀（2分）**
- 异方差与自相关：不毁无偏毁方差，加权/差分或稳健 SE；
- 不完全共线性：仍是 BLUE 只是虚胖，看 \\(VIF > 10\\) 再动手；
- 内生性最致命：大样本也不收敛，必须上 IV / 2SLS。`,rubric:{theory:{desc:"用设计矩阵列线性相关严密证明虚拟变量陷阱并给出两种规避方式",score:6},mechanism:{desc:"准确对比四大问题的 OLS 无偏性、一致性与有效性差异",score:6},practice:{desc:"完整列出四大问题的高发数据、检验方法与修正措施",score:6},conclusion:{desc:"总结清晰好记的考场判别口诀与应对策略",score:2}},sourceCategory:"textbook_core",sourceLabel:"教材核心 · 必考证明与综合"}],ms=i.lazy(()=>yt(()=>import("./MockExamCanvas-D9AWD_K_.js"),__vite__mapDeps([0,1,2,3])).then(e=>({default:e.MockExamCanvas}))),ps=i.lazy(()=>yt(()=>import("./PracticeCanvas-Cmh_Cw4X.js"),__vite__mapDeps([4,1,3])).then(e=>({default:e.PracticeCanvas}))),bs=i.lazy(()=>yt(()=>import("./HandbookCanvas-D8C5qgBY.js"),__vite__mapDeps([5,1,3])).then(e=>({default:e.HandbookCanvas}))),hs=i.lazy(()=>yt(()=>import("./SyncModal-DywIyZ9F.js"),__vite__mapDeps([6,1,2,7,3])).then(e=>({default:e.SyncModal}))),Oe=ds||[];function _s(){const{state:e,toggleMemorized:a,toggleStarred:s,toggleHomeworkCompleted:o,toggleTermMemorized:c,toggleTermStarred:l,toggleChoiceMemorized:m,toggleChoiceStarred:d,toggleMultiMemorized:x,toggleMultiStarred:y,toggleCalcMemorized:k,toggleCalcStarred:I,toggleFillMemorized:w,toggleFillStarred:D,toggleShortMemorized:W,toggleShortStarred:T,toggleEssayMemorized:B,toggleEssayStarred:C,setChoiceAnswer:R,clearChoiceAnswer:V,clearAllChoiceAnswers:P,setMultiAnswer:z,clearMultiAnswer:$,clearAllMultiAnswers:u,markPracticeAttempted:g,addExamRecord:b,importState:L}=cs(),A=i.useMemo(()=>{try{if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return{};const f=localStorage.getItem("econ_nav_state");if(f)return JSON.parse(f)}catch{}return{}},[]),[S,j]=i.useState(A.currentMode||"recitation"),[E,r]=i.useState(A.handbookAnchor||"ch1"),[n,h]=i.useState(A.selectedChapterId??null),[p,_]=i.useState(""),[v,N]=i.useState("all"),[q,X]=i.useState("all"),[Y,G]=i.useState("all"),[H,ie]=i.useState(A.practiceTab||"terms"),[Ee,ne]=i.useState(A.recitationIndex||0),[Ie,ue]=i.useState(A.homeworkIndex||0),[Xe,Ae]=i.useState(A.practiceTermIndex||0),[me,xe]=i.useState(A.practiceChoiceIndex||0),[pe,He]=i.useState(A.practiceMultiIndex||0),[be,Ge]=i.useState(A.practiceCalcIndex||0),[ce,Qe]=i.useState(A.practiceFillIndex||0),[se,Be]=i.useState(A.practiceShortIndex||0),[ge,Ze]=i.useState(A.practiceEssayIndex||0);i.useEffect(()=>{try{if(typeof localStorage>"u"||typeof localStorage.setItem!="function")return;localStorage.setItem("econ_nav_state",JSON.stringify({currentMode:S,handbookAnchor:E,selectedChapterId:n,practiceTab:H,recitationIndex:Ee,homeworkIndex:Ie,practiceTermIndex:Xe,practiceChoiceIndex:me,practiceMultiIndex:pe,practiceCalcIndex:be,practiceFillIndex:ce,practiceShortIndex:se,practiceEssayIndex:ge}))}catch{}},[S,E,n,H,Ee,Ie,Xe,me,pe,be,ce,se,ge]);const[Je,Re]=i.useState(!1),[he,je]=i.useState(!1),[M,K]=i.useState(()=>typeof window<"u"?window.innerWidth<768:!1);i.useEffect(()=>{const f=()=>K(window.innerWidth<768);return window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)},[]);const[ae,Q]=i.useState(!1),[Z,ee]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?!1:localStorage.getItem("econ_left_sidebar_collapsed")==="true"}catch{return!1}}),[U,de]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?!1:localStorage.getItem("econ_right_sidebar_collapsed")==="true"}catch{return!1}}),[Pe,et]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?!1:localStorage.getItem("econ_immersive_mode")==="true"}catch{return!1}}),Nt=i.useCallback(()=>{et(f=>{const O=!f;try{typeof localStorage<"u"&&typeof localStorage.setItem=="function"&&localStorage.setItem("econ_immersive_mode",String(O))}catch{}return O})},[]),tt=(S==="practice"||S==="handbook")&&Pe,[at,Sa]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?"ivory":localStorage.getItem("econ_paper_theme")||"ivory"}catch{return"ivory"}}),[rt,ya]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?"system":localStorage.getItem("econ_font_theme")||"system"}catch{return"system"}}),[kt,ka]=i.useState(()=>{try{if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return Ue;const f=Number(localStorage.getItem("econ_font_size"));if(Number.isFinite(f)&&f>=bt&&f<=ht)return f}catch{}return Ue}),Ca=i.useCallback(f=>{Sa(f);try{localStorage.setItem("econ_paper_theme",f)}catch{}},[]),wa=i.useCallback(f=>{ya(f);try{localStorage.setItem("econ_font_theme",f)}catch{}},[]),va=i.useCallback(f=>{const O=Math.min(ht,Math.max(bt,Math.round(f)));ka(O);try{localStorage.setItem("econ_font_size",String(O))}catch{}},[]),Ne=i.useCallback(f=>{f&&r(f),j("handbook")},[]),La=i.useCallback(()=>{j("recitation"),et(!1);try{typeof localStorage<"u"&&typeof localStorage.setItem=="function"&&localStorage.setItem("econ_immersive_mode","false")}catch{}},[]);i.useEffect(()=>{if(!ae)return;const f=O=>{O.key==="Escape"&&Q(!1)};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[ae]);const Dt=i.useCallback(()=>{ee(f=>{const O=!f;try{localStorage.setItem("econ_left_sidebar_collapsed",String(O))}catch{}return O})},[]),Tt=i.useCallback(()=>{de(f=>{const O=!f;try{localStorage.setItem("econ_right_sidebar_collapsed",String(O))}catch{}return O})},[]),De=i.useMemo(()=>Ce.filter(f=>{if(n&&f.chapterId!==n)return!1;if(p.trim()){const O=p.toLowerCase();if(!f.title.toLowerCase().includes(O)&&!f.content.toLowerCase().includes(O))return!1}return!(v==="memorized"&&!e.memorized.includes(f.id)||v==="unmemorized"&&e.memorized.includes(f.id)||v==="starred"&&!e.starred.includes(f.id))}),[n,p,v,e.memorized,e.starred]),Te=i.useMemo(()=>Le.filter(f=>{if(n&&f.chapterId!==n)return!1;if(p.trim()){const O=p.toLowerCase();if(!f.question.toLowerCase().includes(O)&&!f.answer.toLowerCase().includes(O))return!1}return!(q==="completed"&&!e.homeworkCompleted.includes(f.id)||q==="uncompleted"&&e.homeworkCompleted.includes(f.id)||q==="starred"&&!e.starred.includes(f.id))}),[n,p,q,e.homeworkCompleted,e.starred]),qe=i.useMemo(()=>Ce.filter(f=>!n||f.chapterId===n),[n]),$a=qe.length,Ea=i.useMemo(()=>qe.filter(f=>e.memorized.includes(f.id)).length,[qe,e.memorized]),Ia=i.useMemo(()=>qe.filter(f=>e.starred.includes(f.id)).length,[qe,e.starred]),ze=i.useMemo(()=>Le.filter(f=>!n||f.chapterId===n),[n]),Xa=ze.length,Aa=i.useMemo(()=>ze.filter(f=>e.homeworkCompleted.includes(f.id)).length,[ze,e.homeworkCompleted]),Ra=i.useMemo(()=>ze.filter(f=>e.starred.includes(f.id)).length,[ze,e.starred]),ja=i.useCallback(f=>{N(f),ne(0)},[]),Na=i.useCallback(f=>{X(f),ue(0)},[]),st=i.useCallback(f=>{h(f),ne(0),ue(0)},[]),Da=i.useCallback(f=>{const O=De.findIndex(te=>te.id===f);if(O!==-1){ne(O);return}const J=Ce.findIndex(te=>te.id===f);if(J!==-1){const te=Ce[J];n&&te.chapterId!==n&&h(null),v!=="all"&&N("all"),p.trim()&&_(""),ne(J)}},[De,n,v,p]),Ta=i.useCallback(f=>{const O=Te.findIndex(te=>te.id===f);if(O!==-1){ue(O);return}const J=Le.findIndex(te=>te.id===f);if(J!==-1){const te=Le[J];n&&te.chapterId!==n&&h(null),q!=="all"&&X("all"),p.trim()&&_(""),ue(J)}},[Te,n,q,p]),Ma=i.useCallback((f,O)=>{j("recitation"),h(f),N("all"),_("");const te=Ce.filter(re=>re.chapterId===f).findIndex(re=>re.sectionId===O);ne(te!==-1?te:0)},[]),Ya=i.useCallback(f=>{j("practice"),ie("terms");const O=Se.findIndex(J=>J.id===f);O!==-1&&Ae(O)},[]),ot=Math.min(Math.max(0,Ee),Math.max(0,De.length-1)),it=Math.min(Math.max(0,Ie),Math.max(0,Te.length-1)),oe=De[ot],_e=Te[it],ye=Se[Xe]||Se[0],Fa=i.useMemo(()=>{if(S==="recitation"&&oe)return`${oe.title}
${oe.content}`;if(S==="homework"&&_e)return`${_e.question}
${_e.answer}`;if(S==="practice"){if(H==="terms"&&ye)return`${ye.term}
${ye.definition}`;if(H==="fill"&&Me[ce])return Me[ce].stem;if(H==="choice"&&we[me])return we[me].stem;if(H==="multi"&&Oe[pe])return Oe[pe].stem;if(H==="calc"&&Ye[be])return Ye[be].question;if(H==="short"&&Fe[se])return Fe[se].question;if(H==="essay"&&We[ge])return We[ge].question}return""},[S,oe,_e,H,ye,ce,me,pe,be,se,ge]);i.useEffect(()=>{ve.checkUrlParamsOnStartup(L)},[L]);const Mt={currentMode:S==="mock-exam"?"exam":S==="handbook"?"recitation":S,recitationQuestions:Ce,currentRecitationQuestionId:(oe==null?void 0:oe.id)||1,onSelectRecitationQuestionId:Da,memorizedList:e.memorized,starredList:e.starred,activeFilter:v,onSelectFilter:N,homeworkQuestions:Le,currentHomeworkQuestionId:(_e==null?void 0:_e.id)||1,onSelectHomeworkQuestionId:Ta,homeworkCompletedList:e.homeworkCompleted,selectedHomeworkChapter:n,onSelectHomeworkChapter:st,terminologyList:Se,currentTermId:(ye==null?void 0:ye.id)||1,onSelectTermId:f=>{const O=Se.findIndex(J=>J.id===f);O!==-1&&Ae(O)},termMemorizedList:e.termMemorized,termStarredList:e.termStarred||[],choiceMemorizedList:e.choiceMemorized||[],choiceStarredList:e.choiceStarred||[],multiMemorizedList:e.multiMemorized||[],multiStarredList:e.multiStarred||[],calcMemorizedList:e.calcMemorized||[],calcStarredList:e.calcStarred||[],fillMemorizedList:e.fillMemorized||[],fillStarredList:e.fillStarred||[],shortMemorizedList:e.shortMemorized||[],shortStarredList:e.shortStarred||[],essayMemorizedList:e.essayMemorized||[],essayStarredList:e.essayStarred||[],practiceTab:H,choiceCount:we.length,multiCount:Oe.length,calcCount:Ye.length,fillCount:Me.length,shortCount:Fe.length,essayCount:We.length,currentChoiceIndex:me,onSelectChoiceIndex:xe,currentMultiIndex:pe,onSelectMultiIndex:He,currentCalcIndex:be,onSelectCalcIndex:Ge,currentFillIndex:ce,onSelectFillIndex:Qe,currentShortIndex:se,onSelectShortIndex:Be,currentEssayIndex:ge,onSelectEssayIndex:Ze,currentChapterId:S==="homework"?(_e==null?void 0:_e.chapterId)||1:(oe==null?void 0:oe.chapterId)||1,currentSectionId:oe==null?void 0:oe.sectionId,currentQuestionText:Fa,onSelectSection:Ma,onJumpToPracticeTerm:Ya,isCollapsed:U,onToggleCollapse:Tt,chapters:ct},Wa=i.useMemo(()=>{switch(H){case"choice":{const f=e.practiceChoiceAnswers||{},O=Object.keys(f).map(Number),J=we.filter(re=>f[re.id]&&f[re.id]!==re.correctKey).map(re=>re.id),te=Array.from(new Set([...e.choiceMemorized||[],...O]));return{tabLabel:"单选题",isChoiceTab:!0,items:we,completedIds:te,wrongIds:J}}case"multi":{const f=e.practiceMultiAnswers||{},O=Object.keys(f).map(Number),J=Oe.filter(re=>{const Ct=f[re.id];return!Ct||Ct.length===0?!1:Ct.slice().sort().join(",")!==re.correctKeys.slice().sort().join(",")}).map(re=>re.id),te=Array.from(new Set([...e.multiMemorized||[],...O]));return{tabLabel:"多选题",isChoiceTab:!0,items:Oe,completedIds:te,wrongIds:J}}case"terms":return{tabLabel:"名词解释",items:Se,completedIds:e.termMemorized||[]};case"fill":return{tabLabel:"填空题",items:Me,completedIds:e.fillMemorized||[]};case"calc":return{tabLabel:"计算与读表",items:Ye,completedIds:e.calcMemorized||[]};case"short":return{tabLabel:"简答题",items:Fe,completedIds:e.shortMemorized||[]};case"essay":default:return{tabLabel:"证明与论述",items:We,completedIds:e.essayMemorized||[]}}},[H,e.practiceChoiceAnswers,e.choiceMemorized,e.practiceMultiAnswers,e.multiMemorized,e.termMemorized,e.fillMemorized,e.calcMemorized,e.shortMemorized,e.essayMemorized]),Oa=!tt&&S!=="handbook";return t.jsxs("div",{"data-paper":at,"data-font":rt,className:"paper-canvas min-h-screen w-full overflow-x-hidden text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200",children:[t.jsx("a",{href:"#main-content",className:"sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-xl focus:text-xs focus:font-bold focus:shadow-lg",children:"跳至主内容"}),!tt&&t.jsx(Ir,{searchQuery:p,onSearchChange:_,onOpenSync:()=>Re(!0),onOpenHandbook:()=>Ne(n?`ch${n}`:E),onGoHome:La,onToggleMobileMenu:()=>je(!he),onToggleMobileRightDrawer:()=>Q(f=>!f),isLeftCollapsed:Z,onToggleLeftCollapsed:Dt,isRightCollapsed:U,onToggleRightCollapsed:Tt,paperTheme:at,onChangePaperTheme:Ca,fontTheme:rt,onChangeFontTheme:wa,fontSize:kt,onChangeFontSize:va,activeMode:S}),t.jsxs("div",{className:"flex-1 w-full flex items-start overflow-hidden",children:[!tt&&t.jsx(Nr,{currentMode:S,onSelectMode:j,chapters:ct||[],selectedChapterId:n,onSelectChapter:st,onOpenHandbookChapter:f=>Ne(`ch${f}`),onOpenHandbookSection:f=>Ne(f),activeHandbookSection:Rr(E).sectionId,memorizedList:e.memorized,recitationQuestions:Ce||[],homeworkCompleted:e.homeworkCompleted,homeworkQuestions:Le||[],practiceProgress:Wa,className:he?"fixed inset-y-0 left-0 z-[45] flex shadow-2xl":"flex",onCloseMobile:()=>je(!1),isCollapsed:he?!1:M||Z,onToggleCollapse:()=>{M?je(f=>!f):Dt()},activeQuickFilter:S==="homework"?q==="uncompleted"?"pending":q==="completed"?"done":null:S==="practice"?Y==="unmemorized"?"pending":Y==="memorized"?"done":null:S==="recitation"?v==="unmemorized"?"pending":v==="memorized"?"done":null:null,onQuickFilter:f=>{if(S==="homework"){const O=f==="pending"?"uncompleted":"completed";X(J=>J===O?"all":O),ue(0)}else if(S==="practice"){const O=f==="pending"?"unmemorized":"memorized";G(J=>J===O?"all":O)}else{j("recitation");const O=f==="pending"?"unmemorized":"memorized";N(J=>J===O?"all":O),ne(0)}}}),he&&t.jsx("div",{className:"fixed inset-0 bg-slate-900/40 z-[42] md:hidden backdrop-blur-sm",onClick:()=>je(!1)}),t.jsxs("main",{id:"main-content","data-paper":at,"data-font":rt,style:{"--reader-font-size":`${kt}px`,"--reader-font-scale":String(kt/16)},className:`bg-transparent flex-1 w-full min-w-0 overflow-hidden flex flex-col ${tt?"h-screen":S==="handbook"?"h-[calc(100dvh-3.5rem)]":"min-h-[calc(100dvh-3.5rem)] sm:h-[calc(100vh-3.5rem)]"}`,children:[S==="recitation"&&t.jsx(Vr,{questions:De,currentIndex:ot,onPrev:()=>ne(Math.max(0,ot-1)),onNext:()=>ne(Math.min(Math.max(0,De.length-1),ot+1)),onJumpToIndex:ne,memorizedList:e.memorized,starredList:e.starred,onToggleMemorized:a,onToggleStar:s,activeFilter:v,onSelectFilter:ja,totalCount:$a,memorizedCount:Ea,starredCount:Ia,chapters:ct,selectedChapterId:n,onSelectChapter:st,onOpenHandbook:Ne}),S==="homework"&&t.jsx(Hr,{questions:Te,currentIndex:it,onPrev:()=>ue(Math.max(0,it-1)),onNext:()=>ue(Math.min(Math.max(0,Te.length-1),it+1)),onJumpToIndex:ue,completedList:e.homeworkCompleted,onToggleCompleted:o,starredList:e.starred,onToggleStar:s,activeFilter:q,onSelectFilter:Na,totalCount:Xa,completedCount:Aa,starredCount:Ra,chapters:ct,selectedChapterId:n,onSelectChapter:st,onOpenHandbook:Ne}),S==="practice"&&t.jsx(i.Suspense,{fallback:t.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载中…"}),children:t.jsx(ps,{terms:Se,currentTermIndex:Xe,onJumpToTermIndex:Ae,singleChoices:we,currentChoiceIndex:me,onJumpToChoiceIndex:xe,multiChoices:Oe,currentMultiIndex:pe,onJumpToMultiIndex:He,calculations:Ye,currentCalcIndex:be,onJumpToCalcIndex:Ge,fillIns:Me,currentFillIndex:ce,onJumpToFillIndex:Qe,shortAnswers:Fe,currentShortIndex:se,onJumpToShortIndex:Be,essays:We,currentEssayIndex:ge,onJumpToEssayIndex:Ze,termMemorized:e.termMemorized,onToggleTermMemorized:c,termStarred:e.termStarred||[],onToggleTermStarred:l,choiceMemorized:e.choiceMemorized||[],onToggleChoiceMemorized:m,choiceStarred:e.choiceStarred||[],onToggleChoiceStarred:d,multiMemorized:e.multiMemorized||[],onToggleMultiMemorized:x,multiStarred:e.multiStarred||[],onToggleMultiStarred:y,calcMemorized:e.calcMemorized||[],onToggleCalcMemorized:k,calcStarred:e.calcStarred||[],onToggleCalcStarred:I,fillMemorized:e.fillMemorized||[],onToggleFillMemorized:w,fillStarred:e.fillStarred||[],onToggleFillStarred:D,shortMemorized:e.shortMemorized||[],onToggleShortMemorized:W,shortStarred:e.shortStarred||[],onToggleShortStarred:T,essayMemorized:e.essayMemorized||[],onToggleEssayMemorized:B,essayStarred:e.essayStarred||[],onToggleEssayStarred:C,choiceAnswers:e.practiceChoiceAnswers||{},choiceWrongCounts:e.practiceChoiceWrongCounts||{},onSetChoiceAnswer:R,onClearChoiceAnswer:V,onClearAllChoiceAnswers:P,multiAnswers:e.practiceMultiAnswers||{},multiWrongCounts:e.practiceMultiWrongCounts||{},onSetMultiAnswer:z,onClearMultiAnswer:$,onClearAllMultiAnswers:u,practiceAttempted:e.practiceAttempted,onMarkAttempted:g,isImmersive:Pe,onToggleImmersive:Nt,activePracticeTab:H,onPracticeTabChange:ie,statusFilter:Y,onStatusFilterChange:G,searchQuery:p,selectedChapterId:n,onSelectChapter:h,onOpenHandbook:Ne})}),S==="mock-exam"&&t.jsx(i.Suspense,{fallback:t.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载中…"}),children:t.jsx(ms,{termsBank:Se,fillInsBank:Me,singleChoicesBank:we,calculationsBank:Ye,shortAnswersBank:Fe,essaysBank:We,onFinishExam:b})}),S==="handbook"&&t.jsx(i.Suspense,{fallback:t.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载全本讲义中…"}),children:t.jsx(bs,{anchor:E,onAnchorChange:r,paperTheme:at,fontTheme:rt,isImmersive:Pe,onToggleImmersive:Nt})})]}),Oa&&t.jsx(Ut,{...Mt,className:"hidden lg:flex"}),ae&&S!=="handbook"&&t.jsxs("div",{className:"fixed inset-0 z-[45] lg:hidden flex justify-end",children:[t.jsx("div",{className:"fixed inset-0 z-[42] bg-slate-900/40 backdrop-blur-sm",onClick:()=>Q(!1),"aria-hidden":"true"}),t.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"题号矩阵与大纲",className:"relative z-[45] h-full max-w-full bg-white dark:bg-slate-900 shadow-2xl overscroll-contain flex",children:t.jsx(Ut,{...Mt,isCollapsed:!1,onToggleCollapse:()=>Q(!1),className:"flex h-full"})})]})]}),t.jsx(i.Suspense,{fallback:Je?t.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm text-sm text-white",children:"加载中…"}):null,children:t.jsx(hs,{isOpen:Je,onClose:()=>Re(!1),state:e,onImportState:L})})]})}wr.createRoot(document.getElementById("root")).render(t.jsx(le.StrictMode,{children:t.jsx(_s,{})}));export{ma as C,Ur as E,ys as F,ca as H,ft as M,ba as S,Ss as T,Vt as a,ua as b,ct as c,ks as d,Cs as e,ws as f,vs as g,Xr as h,Lt as i,t as j,ea as k,Rr as r,ve as s,_a as u};
