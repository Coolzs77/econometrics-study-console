const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MockExamCanvas-Clng_8H4.js","assets/react-vendor-m3IPD0_S.js","assets/index-Bvfux-ZF.js","assets/katex-Dc8nsIP1.js","assets/PracticeCanvas-CpIbMer7.js","assets/HandbookCanvas-BMmQxWby.js","assets/SyncModal-D_6QYo1p.js","assets/qrcode-DpynCwP9.js"])))=>i.map(i=>d[i]);
var xa=Object.defineProperty;var ga=(t,a,r)=>a in t?xa(t,a,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[a]=r;var me=(t,a,r)=>ga(t,typeof a!="symbol"?a+"":a,r);import{r as Sa,a as ka,g as ya,b as i,S as tt,X as ut,B as ot,T as $a,P as wa,c as Ca,R as Xa,d as va,e as Ia,f as ja,M as Ra,h as yt,i as Yt,j as Ea,k as _t,l as Ta,L as $t,A as Na,C as Ft,m as La,n as Aa,o as oe,p as rt,q as Mt,s as Ya,t as Fa,u as Ma,E as Dt,v as Ot,w as Da,x as Oa,y as Wa,z as Pa,D as za,Z as Ba}from"./react-vendor-m3IPD0_S.js";import{k as qa}from"./katex-Dc8nsIP1.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const m of d)if(m.type==="childList")for(const p of m.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&l(p)}).observe(document,{childList:!0,subtree:!0});function r(d){const m={};return d.integrity&&(m.integrity=d.integrity),d.referrerPolicy&&(m.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?m.credentials="include":d.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function l(d){if(d.ep)return;d.ep=!0;const m=r(d);fetch(d.href,m)}})();var dt={exports:{}},De={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wt;function Va(){if(wt)return De;wt=1;var t=Sa(),a=Symbol.for("react.element"),r=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function p(c,b,k){var _,j={},y=null,T=null;k!==void 0&&(y=""+k),b.key!==void 0&&(y=""+b.key),b.ref!==void 0&&(T=b.ref);for(_ in b)l.call(b,_)&&!m.hasOwnProperty(_)&&(j[_]=b[_]);if(c&&c.defaultProps)for(_ in b=c.defaultProps,b)j[_]===void 0&&(j[_]=b[_]);return{$$typeof:a,type:c,key:y,ref:T,props:j,_owner:d.current}}return De.Fragment=r,De.jsx=p,De.jsxs=p,De}var Ct;function Ua(){return Ct||(Ct=1,dt.exports=Va()),dt.exports}var e=Ua(),Je={},Xt;function Ha(){if(Xt)return Je;Xt=1;var t=ka();return Je.createRoot=t.createRoot,Je.hydrateRoot=t.hydrateRoot,Je}var Ka=Ha();const Ga=ya(Ka),Qa="modulepreload",Za=function(t){return"/econometrics-study-console/"+t},vt={},nt=function(a,r,l){let d=Promise.resolve();if(r&&r.length>0){let p=function(k){return Promise.all(k.map(_=>Promise.resolve(_).then(j=>({status:"fulfilled",value:j}),j=>({status:"rejected",reason:j}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),b=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));d=p(r.map(k=>{if(k=Za(k),k in vt)return;vt[k]=!0;const _=k.endsWith(".css"),j=_?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${k}"]${j}`))return;const y=document.createElement("link");if(y.rel=_?"stylesheet":Qa,_||(y.as="script"),y.crossOrigin="",y.href=k,b&&y.setAttribute("nonce",b),document.head.appendChild(y),_)return new Promise((T,X)=>{y.addEventListener("load",T),y.addEventListener("error",()=>X(new Error(`Unable to preload CSS for ${k}`)))})}))}function m(p){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=p,window.dispatchEvent(c),!c.defaultPrevented)throw p}return d.then(p=>{for(const c of p||[])c.status==="rejected"&&m(c.reason);return a().catch(m)})},st=14,it=24,We=17,Ja=[{id:"ivory",name:"道林考卷",swatch:"#f9f5eb",darkSwatch:"#191815",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(176,158,128,0.12) 100%)"},{id:"parchment",name:"古典羊皮纸",swatch:"#f2e5c6",darkSwatch:"#1c1813",previewPattern:"radial-gradient(circle at 50% 45%, transparent 45%, rgba(139,98,42,0.22) 100%)"},{id:"sage",name:"豆沙护眼",swatch:"#edf5ee",darkSwatch:"#141b17",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(114,148,124,0.14) 100%)"},{id:"kraft",name:"温润牛皮",swatch:"#eadac0",darkSwatch:"#1b1713",previewPattern:"radial-gradient(circle at 50% 50%, transparent 40%, rgba(110,80,42,0.2) 100%)"},{id:"grid",name:"康奈尔方格",swatch:"#fbf9f3",darkSwatch:"#141820",previewPattern:"linear-gradient(to right, rgba(100,116,139,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.22) 1px, transparent 1px)"},{id:"lined",name:"横线稿纸",swatch:"#fcfaf3",darkSwatch:"#171614",previewPattern:"linear-gradient(to right, transparent 6px, rgba(225,29,72,0.32) 6px, rgba(225,29,72,0.32) 7px, transparent 7px), repeating-linear-gradient(to bottom, transparent 0px, transparent 5px, rgba(59,130,246,0.22) 5px, rgba(59,130,246,0.22) 6px)"},{id:"default",name:"极简白纸",swatch:"#fcfcfd",darkSwatch:"#151b26",previewPattern:"linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(148,163,184,0.1) 100%)"}],er=[{id:"system",name:"现代黑体",previewFont:'-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'},{id:"song",name:"印刷宋体",previewFont:'"Songti SC", "SimSun", "Source Han Serif SC", "Noto Serif SC", serif'},{id:"kai",name:"标准正楷",previewFont:'"KaiTi", "STKaiti", "Kaiti SC", "Kaiyuan Kai SC", "cwTeXKai", serif'},{id:"fangsong",name:"清秀仿宋",previewFont:'"FangSong", "STFangsong", "FangSong_GB2312", "Noto Serif SC", serif'},{id:"yuanti",name:"柔和圆体",previewFont:'"Hiragino Sans GB", "YouYuan", "STYuanti", "Microsoft YaHei", sans-serif'},{id:"serif-mix",name:"学术混排",previewFont:'"Times New Roman", "Songti SC", "SimSun", "Noto Serif SC", serif'},{id:"mono-clean",name:"等宽精读",previewFont:'"JetBrains Mono", "Cascadia Code", "Consolas", "Microsoft YaHei", monospace'}],tr=({searchQuery:t,onSearchChange:a,onOpenSync:r,onOpenHandbook:l,onToggleMobileRightDrawer:d,isRightCollapsed:m=!1,onToggleRightCollapsed:p,paperTheme:c="ivory",onChangePaperTheme:b,fontTheme:k="system",onChangeFontTheme:_,fontSize:j=We,onChangeFontSize:y,activeMode:T})=>{const[X,B]=i.useState(()=>typeof document<"u"&&document.documentElement.classList.contains("dark")),N=()=>{const R=!X;B(R);const W=document.querySelector('meta[name="theme-color"]');if(R){document.documentElement.classList.add("dark");try{localStorage.setItem("econ_theme","dark")}catch{}W&&W.setAttribute("content","#0f0d0a")}else{document.documentElement.classList.remove("dark");try{localStorage.setItem("econ_theme","light")}catch{}W&&W.setAttribute("content","#e7dfd0")}},[g,V]=i.useState("stopwatch"),[I,v]=i.useState(0),[C,$]=i.useState(1500),[n,w]=i.useState(!1),[h,o]=i.useState(!1),[s,f]=i.useState(!1),[x,Y]=i.useState(!1),S=i.useRef(null),A=i.useRef(null),P=i.useRef(null),O=i.useRef(null);i.useEffect(()=>{const R=W=>{const K=W.target,pe=K&&(["INPUT","TEXTAREA","SELECT"].includes(K.tagName)||K.isContentEditable);W.key==="/"&&!pe&&!W.ctrlKey&&!W.metaKey&&!W.altKey?(W.preventDefault(),S.current&&S.current.offsetParent!==null?S.current.focus():(Y(!0),requestAnimationFrame(()=>{var ee;return(ee=A.current)==null?void 0:ee.focus()}))):W.key==="Escape"&&(h&&o(!1),s&&f(!1),K&&(K===S.current||K===A.current)&&(t&&a(""),K.blur(),Y(!1)))};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[h,s,t,a]),i.useEffect(()=>{if(!h&&!s)return;const R=W=>{h&&P.current&&!P.current.contains(W.target)&&o(!1),s&&O.current&&!O.current.contains(W.target)&&f(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[h,s]),i.useEffect(()=>{let R=null;return n&&(R=setInterval(()=>{g==="stopwatch"?v(W=>W+1):$(W=>W<=1?(w(!1),0):W-1)},1e3)),()=>{R&&clearInterval(R)}},[n,g]);const M=R=>{const W=Math.floor(R/60),K=R%60;return`${W.toString().padStart(2,"0")}:${K.toString().padStart(2,"0")}`},q=()=>{w(!1),g==="stopwatch"?v(0):$(1500)},L=T==="handbook";return e.jsxs("header",{className:"sticky top-0 z-40 w-full backdrop-blur-md paper-chrome-surface transition-colors",children:[e.jsxs("div",{className:"w-full px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-3",children:[e.jsx("div",{className:"flex items-center gap-2 min-w-0 shrink-0",children:e.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[e.jsx("div",{className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-sky-500 text-white flex items-center justify-center font-bold text-base sm:text-lg clay-button-shadow select-none shrink-0",children:"计"}),e.jsx("h1",{className:"text-base sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap",children:"计量经济学"})]})}),e.jsx("div",{className:"flex-1 max-w-xs lg:max-w-md hidden md:block relative",children:e.jsxs("div",{className:"relative",children:[e.jsx(tt,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500","aria-hidden":"true"}),e.jsx("input",{ref:S,type:"text",name:"globalSearch","aria-label":"搜索题目或关键词",autoComplete:"off",value:t,onChange:R=>a(R.target.value),placeholder:"搜索题目、公式或关键词…",className:"w-full pl-10 pr-9 py-1.5 text-sm rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 focus:border-sky-500 transition-colors clay-inset-groove"}),t&&e.jsx("button",{onClick:()=>a(""),"aria-label":"清空搜索",className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:e.jsx(ut,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})}),e.jsxs("div",{className:"flex items-center gap-1 sm:gap-2.5 shrink-0",children:[l&&e.jsxs("button",{type:"button",onClick:l,"aria-label":"全本讲义","aria-pressed":L,title:"全本零基础讲义（含 EViews 读表与历年真题）",className:`p-2 lg:px-2.5 lg:py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 clay-button-shadow clay-squash transition-colors cursor-pointer shrink-0 ${L?"bg-teal-600 text-white border-teal-700":"text-teal-700 dark:text-teal-300 hover:text-teal-800 dark:hover:text-teal-200 bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"}`,children:[e.jsx(ot,{className:"w-4 h-4 shrink-0","aria-hidden":"true"}),e.jsx("span",{className:"hidden lg:inline whitespace-nowrap",children:"全本讲义"})]}),e.jsx("button",{onClick:()=>{Y(R=>!R),requestAnimationFrame(()=>{var R;return(R=A.current)==null?void 0:R.focus()})},"aria-label":"搜索题目","aria-expanded":x,className:"md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 clay-button-shadow clay-squash",children:e.jsx(tt,{className:"w-4 h-4","aria-hidden":"true"})}),e.jsxs("div",{className:"hidden sm:block relative",ref:P,children:[e.jsxs("div",{className:"flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 text-xs font-mono font-medium clay-badge-shadow",children:[e.jsxs("button",{onClick:()=>o(!h),"aria-label":"切换计时模式","aria-expanded":h,"aria-haspopup":"menu",className:"flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors",children:[e.jsx($a,{className:"w-3.5 h-3.5 text-sky-500","aria-hidden":"true"}),e.jsx("span",{className:"tabular-nums",children:M(g==="stopwatch"?I:C)})]}),e.jsx("button",{onClick:()=>w(!n),"aria-label":n?"暂停计时":"开始计时",className:"p-0.5 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400",children:n?e.jsx(wa,{className:"w-3.5 h-3.5","aria-hidden":"true"}):e.jsx(Ca,{className:"w-3.5 h-3.5","aria-hidden":"true"})}),e.jsx("button",{onClick:q,"aria-label":"重置计时",className:"p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:e.jsx(Xa,{className:"w-3 h-3","aria-hidden":"true"})})]}),h&&e.jsxs("div",{className:"absolute right-0 mt-2 w-48 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl z-50 text-xs",children:[e.jsx("div",{className:"font-semibold text-slate-700 dark:text-slate-300 mb-1.5 px-2",children:"计时模式"}),e.jsx("button",{onClick:()=>{V("stopwatch"),w(!1),v(0),o(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${g==="stopwatch"?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"正向计时"}),e.jsx("button",{onClick:()=>{V("pomodoro"),w(!1),$(1500),o(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${g==="pomodoro"&&C===1500?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"番茄钟 25m"}),e.jsx("button",{onClick:()=>{V("pomodoro"),w(!1),$(2700),o(!1)},className:`w-full text-left px-2 py-1.5 rounded-lg transition-colors ${g==="pomodoro"&&C===2700?"bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium":"hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,children:"长专注 45m"})]})]}),e.jsx("button",{onClick:r,"aria-label":"跨设备同步与数据备份",title:"跨设备云端同步",className:"p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:e.jsx(va,{className:"w-4 h-4","aria-hidden":"true"})}),(b||_||y)&&e.jsxs("div",{className:"relative",ref:O,children:[e.jsx("button",{type:"button",onClick:()=>f(R=>!R),"aria-label":"纸张与字体设置","aria-expanded":s,"aria-haspopup":"menu",className:`p-2 rounded-xl border clay-button-shadow clay-squash transition-colors cursor-pointer ${s?"bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700":"text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60"}`,children:e.jsx(Ia,{className:"w-4 h-4","aria-hidden":"true"})}),s&&e.jsxs("div",{role:"menu","aria-label":"纸张质感与阅读字体",className:"absolute right-0 mt-2 w-[calc(100vw-1.5rem)] max-w-80 sm:w-80 p-3.5 rounded-2xl bg-white dark:bg-[#151b26] border border-slate-200 dark:border-slate-700 shadow-2xl z-50 space-y-3.5 overscroll-contain",children:[b&&e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"纸张质感 (7)"}),e.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:Ja.map(R=>{const W=c===R.id;return e.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":W,onClick:()=>b(R.id),className:`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left ${W?"border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300":"border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"}`,children:[e.jsx("span",{className:"w-4 h-4 rounded-md border border-black/15 dark:border-white/20 shrink-0",style:{backgroundColor:X?R.darkSwatch:R.swatch,backgroundImage:R.previewPattern},"aria-hidden":"true"}),e.jsx("span",{className:"truncate",children:R.name})]},R.id)})})]}),_&&e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"阅读字体 (7)"}),e.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:er.map(R=>{const W=k===R.id;return e.jsx("button",{type:"button",role:"menuitemradio","aria-checked":W,onClick:()=>_(R.id),style:{fontFamily:R.previewFont},className:`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-left truncate ${W?"border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300":"border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"}`,children:R.name},R.id)})})]}),y&&e.jsxs("div",{className:"space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800",children:[e.jsx("div",{className:"text-[11px] font-bold text-slate-500 dark:text-slate-400",children:"正文字号"}),e.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>y(Math.max(st,j-1)),disabled:j<=st,"aria-label":"减小字号",className:"py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 disabled:opacity-40 transition-colors cursor-pointer",children:"A-"}),e.jsxs("button",{type:"button",onClick:()=>y(We),"aria-label":`恢复默认字号 ${We}px`,"aria-live":"polite",className:"py-1.5 rounded-xl text-xs font-semibold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer tabular-nums",children:["A ",j,"px"]}),e.jsx("button",{type:"button",onClick:()=>y(Math.min(it,j+1)),disabled:j>=it,"aria-label":"增大字号",className:"py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 disabled:opacity-40 transition-colors cursor-pointer",children:"A+"})]})]})]})]}),e.jsx("button",{onClick:N,"aria-label":X?"切换至明亮模式":"切换至暗黑模式",className:"p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:X?e.jsx(ja,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(Ra,{className:"w-4 h-4","aria-hidden":"true"})}),p&&T!=="handbook"&&e.jsx("button",{onClick:p,"aria-label":m?"展开右侧栏":"折叠右侧栏",className:"hidden lg:inline-flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash transition-colors cursor-pointer",children:m?e.jsx(yt,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(Yt,{className:"w-4 h-4","aria-hidden":"true"})}),d&&T!=="handbook"&&e.jsx("button",{onClick:d,"aria-label":"打开题号矩阵与大纲",className:"lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 clay-button-shadow clay-squash",children:e.jsx(yt,{className:"w-4 h-4","aria-hidden":"true"})})]})]}),x&&e.jsx("div",{className:"md:hidden px-4 pb-3",children:e.jsxs("div",{className:"relative",children:[e.jsx(tt,{className:"w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500","aria-hidden":"true"}),e.jsx("input",{ref:A,type:"text",name:"mobileGlobalSearch","aria-label":"搜索题目或关键词",autoComplete:"off",value:t,onChange:R=>a(R.target.value),placeholder:"搜索题目、公式或关键词…",className:"w-full pl-10 pr-9 py-2 text-sm rounded-xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 focus:border-sky-500 clay-inset-groove"}),t&&e.jsx("button",{onClick:()=>a(""),"aria-label":"清空搜索",className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",children:e.jsx(ut,{className:"w-4 h-4","aria-hidden":"true"})})]})})]})},ar=["导读","第一卷 零基础8章","第二卷 专题与题型","第三卷 复习与真题"],Wt=[{id:"intro",label:"讲义导读与学习路径",shortLabel:"导读",badge:"序",group:"导读"},{id:"ch1",label:"第一章 绪论",shortLabel:"绪论",badge:"01",group:"第一卷 零基础8章"},{id:"ch2",label:"第二章 一元线性回归模型",shortLabel:"一元回归",badge:"02",group:"第一卷 零基础8章"},{id:"ch3",label:"第三章 多元线性回归模型",shortLabel:"多元回归",badge:"03",group:"第一卷 零基础8章"},{id:"ch4",label:"第四章 非线性回归模型的线性化",shortLabel:"非线性",badge:"04",group:"第一卷 零基础8章"},{id:"ch5",label:"第五章 异方差性",shortLabel:"异方差",badge:"05",group:"第一卷 零基础8章"},{id:"ch6",label:"第六章 序列相关性（自相关）",shortLabel:"自相关",badge:"06",group:"第一卷 零基础8章"},{id:"ch7",label:"第七章 多重共线性",shortLabel:"共线性",badge:"07",group:"第一卷 零基础8章"},{id:"ch8",label:"第八章 特殊解释变量",shortLabel:"特殊变量",badge:"08",group:"第一卷 零基础8章"},{id:"eviews",label:"专题 A：EViews 回归表逐行拆解",shortLabel:"EViews读表",badge:"A",group:"第二卷 专题与题型"},{id:"types",label:"专题 B：全 9 大题型保姆级解法",shortLabel:"9大题型",badge:"B",group:"第二卷 专题与题型"},{id:"bank-summary",label:"第一部分 复习总结",shortLabel:"复习总结",badge:"总",group:"第三卷 复习与真题"},{id:"bank-quizzes",label:"第二部分 复习题与试题一至九",shortLabel:"复习试题",badge:"练",group:"第三卷 复习与真题"},{id:"bank-finals",label:"2019–2020 与 2022–2023 期末真题",shortLabel:"期末真题",badge:"真",group:"第三卷 复习与真题"}],rr=new Set(Wt.map(t=>t.id));function sr(t){const a=(t||"").replace(/^#/,"").trim();return a?rr.has(a)?{sectionId:a,hash:""}:/^sec8_[1-4]$/.test(a)?{sectionId:"ch8",hash:a}:/^type[1-9]$/.test(a)?{sectionId:"types",hash:a}:a==="bank"?{sectionId:"bank-summary",hash:""}:a==="bank-papers"||a==="paper-r1"||/^paper-[1-9]$/.test(a)?{sectionId:"bank-quizzes",hash:a}:a==="paper-2019"||a==="paper-2022"?{sectionId:"bank-finals",hash:a}:{sectionId:"ch1",hash:""}:{sectionId:"ch1",hash:""}}function ir(t,a){return t.chapterId!==void 0?t.chapterId===a:t.chapterRange?new RegExp(`第\\s*0?${a}\\s*章|[^\\d]${a}[^\\d]`).test(t.chapterRange)||t.chapterRange.includes(`第${a}章`):!1}const or=({currentMode:t,onSelectMode:a,chapters:r,selectedChapterId:l,onSelectChapter:d,onOpenHandbookChapter:m,onOpenHandbookSection:p,activeHandbookSection:c="ch1",memorizedList:b,recitationQuestions:k,homeworkCompleted:_,homeworkQuestions:j,practiceProgress:y,className:T="",onCloseMobile:X,isCollapsed:B=!1,onToggleCollapse:N,onQuickFilter:g,activeQuickFilter:V=null})=>{const I=[{id:"recitation",name:"全书速记",icon:_t,color:"text-blue-600 dark:text-blue-400"},{id:"homework",name:"平时作业本",icon:Ta,color:"text-emerald-600 dark:text-emerald-400"},{id:"practice",name:"题型专项",icon:$t,color:"text-indigo-600 dark:text-indigo-400"},{id:"mock-exam",name:"期末模考",icon:Na,color:"text-amber-600 dark:text-amber-400"},{id:"handbook",name:"全本讲义",icon:ot,color:"text-teal-600 dark:text-teal-400"}],v=n=>{if(t==="homework"){const f=j.filter(A=>A.chapterId===n),x=f.length,Y=f.filter(A=>_.includes(A.id)).length,S=x>0?Math.round(Y/x*100):0;return{completed:Y,total:x,pct:S,correct:Y,wrong:0,correctPct:S,wrongPct:0}}if(t==="practice"&&y){const f=y.items.filter(L=>ir(L,n)),x=f.length,Y=new Set(y.wrongIds||[]),S=f.filter(L=>Y.has(L.id)).length,A=f.filter(L=>y.completedIds.includes(L.id)&&!Y.has(L.id)).length,P=A+S,O=x>0?Math.round(P/x*100):0,M=x>0?Math.round(A/x*100):0,q=x>0?Math.min(100-M,Math.round(S/x*100)):0;return{completed:P,total:x,pct:O,correct:A,wrong:S,correctPct:M,wrongPct:q}}const w=k.filter(f=>f.chapterId===n),h=w.length,o=w.filter(f=>b.includes(f.id)).length,s=h>0?Math.round(o/h*100):0;return{completed:o,total:h,pct:s,correct:o,wrong:0,correctPct:s,wrongPct:0}},C=t==="homework"?"章节 · 作业":t==="practice"?`章节 · ${(y==null?void 0:y.tabLabel)||"专项"}`:t==="mock-exam"?"章节 · 速记总览":t==="handbook"?"章节 · 讲义直达":"章节 · 速记",$=n=>["📘","📈","🧮","〰️","📊","⏱️","🔗","🧩"][n-1]||"📌";if(B){const n=t==="homework",w=t==="practice"&&!!y,h=w?y.items.length:n?j.length:k.length,o=w?y.items.filter(S=>y.completedIds.includes(S.id)).length:n?_.length:b.length,s=Math.max(0,h-o),f=w?`${y.tabLabel}${y.isChoiceTab?"未做":"未掌握"} ${s} 题`:n?`未做 ${s} 题`:`未背 ${s} 题`,x=w?`${y.tabLabel}${y.isChoiceTab?"已做":"已掌握"} ${o} 题`:n?`已做 ${o} 题`:`已背 ${o} 题`,Y=t!=="mock-exam"&&t!=="handbook";return e.jsxs("aside",{className:`w-11 sm:w-12 flex-shrink-0 flex flex-col items-center h-[calc(100dvh-3.5rem)] sticky top-14 border-r paper-chrome-surface backdrop-blur-md pt-2 pb-4 px-1 gap-2.5 transition-colors duration-200 ${T}`,children:[N&&e.jsx("button",{type:"button",onClick:N,"aria-label":"展开左侧导航栏",className:"w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer",children:e.jsx(Ea,{className:"w-4 h-4 sm:w-[18px] sm:h-[18px]"})}),e.jsx("div",{className:"w-6 h-px bg-[var(--paper-border)]"}),e.jsx("div",{className:"flex flex-col gap-2",children:I.map(S=>{const A=S.icon,P=t===S.id;return e.jsx("button",{onClick:()=>a(S.id),"aria-label":S.name,title:S.name,className:`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${P?S.id==="handbook"?"bg-teal-600 text-white shadow-md shadow-teal-500/25":"bg-blue-600 text-white shadow-md shadow-blue-500/25":"text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:e.jsx(A,{className:`w-4 h-4 sm:w-[18px] sm:h-[18px] ${P?"text-white":S.color}`})},S.id)})}),Y&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"w-6 h-px bg-[var(--paper-border)] my-0.5"}),e.jsxs("div",{className:"flex flex-col items-center gap-2",children:[e.jsxs("button",{type:"button",onClick:()=>g==null?void 0:g("pending"),"aria-label":`筛选${f}`,"aria-pressed":V==="pending",title:f,className:`w-8 sm:w-9 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 ${V==="pending"?"bg-rose-500 text-white shadow-md shadow-rose-500/25":"text-rose-500 dark:text-rose-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:[e.jsx(Ft,{className:"w-3.5 h-3.5"}),e.jsx("span",{className:"text-[10px] font-mono font-bold leading-none tabular-nums",children:s})]}),e.jsxs("button",{type:"button",onClick:()=>g==null?void 0:g("done"),"aria-label":`筛选${x}`,"aria-pressed":V==="done",title:x,className:`w-8 sm:w-9 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 ${V==="done"?"bg-emerald-600 text-white shadow-md shadow-emerald-500/25":"text-emerald-600 dark:text-emerald-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70"}`,children:[e.jsx(La,{className:"w-3.5 h-3.5"}),e.jsx("span",{className:"text-[10px] font-mono font-bold leading-none tabular-nums",children:o})]})]})]})]})}return e.jsxs("aside",{className:`w-76 lg:w-80 flex-shrink-0 flex flex-col h-[calc(100dvh-3.5rem)] sticky top-14 border-r paper-chrome-surface backdrop-blur-md p-4 overflow-y-auto overscroll-contain gap-5 transition-colors duration-200 ${T}`,children:[e.jsxs("div",{className:"flex items-center justify-between px-1 pb-2 border-b border-[var(--paper-border)]",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx($t,{className:"w-4 h-4 text-amber-700 dark:text-amber-400"}),e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400",children:"目录"})]}),N&&e.jsx("button",{type:"button",onClick:N,"aria-label":"折叠左侧导航栏",className:"inline-flex p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer",children:e.jsx(Aa,{className:"w-4 h-4"})})]}),e.jsx("div",{className:"flex flex-col",children:I.map(n=>{const w=n.icon,h=t===n.id;return e.jsxs("button",{onClick:()=>{a(n.id),X&&X()},className:`flex items-center justify-between px-3 py-2.5 text-xs sm:text-sm font-semibold border-b border-dashed border-stone-300/70 dark:border-stone-800 border-l-2 transition-colors cursor-pointer ${h?n.id==="handbook"?"border-l-teal-600 dark:border-l-teal-400 bg-teal-500/10 text-stone-900 dark:text-teal-100 font-bold":"border-l-amber-600 dark:border-l-amber-400 bg-amber-500/10 text-stone-900 dark:text-amber-100 font-bold":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx(w,{className:`w-4 h-4 ${h?n.id==="handbook"?"text-teal-700 dark:text-teal-400":"text-amber-700 dark:text-amber-400":n.color}`}),e.jsx("span",{children:n.name})]}),n.id==="handbook"&&e.jsx("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-500/12 text-teal-700 dark:text-teal-300",children:"全本"})]},n.id)})}),e.jsxs("div",{className:"flex flex-col gap-2 flex-1 min-h-0",children:[e.jsxs("div",{className:"flex items-center justify-between px-1",children:[e.jsx("span",{className:"text-[11px] font-semibold text-stone-600 dark:text-stone-400",children:C}),t!=="handbook"&&e.jsx("button",{onClick:()=>d(null),className:`text-xs font-semibold transition-colors cursor-pointer ${l===null?"text-amber-700 dark:text-amber-400 font-bold":"text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"}`,children:"全部章节"})]}),e.jsx("div",{className:"flex flex-col overflow-y-auto overscroll-contain pr-0.5",children:t==="handbook"?ar.map(n=>e.jsxs("div",{className:"mb-2 last:mb-0",children:[e.jsx("div",{className:"px-2 pt-1.5 pb-1 text-[10px] font-bold tracking-wide text-stone-500 dark:text-stone-400",children:n}),Wt.filter(w=>w.group===n).map(w=>{const h=c===w.id;return e.jsx("button",{type:"button",onClick:()=>{p?p(w.id):m&&/^ch[1-8]$/.test(w.id)&&m(Number(w.id.slice(2))),X&&X()},className:`w-full text-left px-2.5 py-2 border-b border-dashed border-stone-300/70 dark:border-stone-800/90 border-l-2 transition-colors flex items-center justify-between gap-2 text-xs cursor-pointer ${h?"border-l-teal-600 dark:border-l-teal-400 bg-teal-500/10 font-bold text-stone-900 dark:text-teal-100":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:e.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[e.jsx("span",{className:`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 leading-none ${h?"bg-teal-600/15 text-teal-700 dark:text-teal-300":"bg-stone-200/70 dark:bg-stone-800 text-stone-500 dark:text-stone-400"}`,children:w.badge}),e.jsx("span",{className:"truncate font-semibold",children:w.label})]})},w.id)})]},n)):r.map(n=>{const w=l===n.id,h=v(n.id),o=n.title.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"");return e.jsxs("button",{onClick:()=>{d(w?null:n.id),X&&X()},className:`text-left px-2.5 py-2.5 border-b border-dashed border-stone-300/70 dark:border-stone-800/90 border-l-2 transition-colors flex flex-col gap-1.5 text-xs cursor-pointer ${w?"border-l-amber-600 dark:border-l-amber-400 bg-amber-500/10 font-semibold text-stone-900 dark:text-amber-100":"border-l-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/40 dark:hover:bg-stone-800/40"}`,children:[e.jsxs("div",{className:"flex items-center justify-between gap-1.5 w-full",children:[e.jsxs("div",{className:"flex items-center gap-2 truncate",children:[e.jsx("span",{className:"text-sm shrink-0",children:$(n.id)}),e.jsxs("span",{className:"truncate font-semibold",children:["第",n.id,"章 ",o]})]}),e.jsxs("span",{className:`text-[11px] font-mono font-bold flex-shrink-0 tabular-nums ${h.pct===100&&h.wrong===0?"text-emerald-700 dark:text-emerald-400":"text-stone-600 dark:text-stone-400"}`,children:[h.completed,"/",h.total]})]}),e.jsxs("div",{className:"w-full h-1 rounded-full bg-stone-300/70 dark:bg-stone-800 overflow-hidden flex",children:[h.correctPct>0&&e.jsx("div",{className:`h-full transition-all duration-300 ${h.correctPct===100||h.wrong>0?"bg-emerald-500":"bg-amber-600 dark:bg-amber-500"}`,style:{width:`${h.correctPct}%`}}),h.wrongPct>0&&e.jsx("div",{className:"h-full bg-rose-500 transition-all duration-300",style:{width:`${h.wrongPct}%`}})]})]},n.id)})})]})]})},Pt=["计量经济学","经济理论","数学方法","统计学推断","伪回归","数理经济学","随机干扰项","随机误差项","样本残差","被解释变量","解释变量","内生变量","外生变量","截面数据","时间序列数据","面板数据","真实性","完整性","可比性","充分性","理论模型设计","样本数据收集","模型参数估计","经济意义检验","统计学检验","计量经济学检验","模型预测检验","结构分析","边际分析","弹性分析","乘数分析","经济预测","政策评价","总体回归函数","PRF","样本回归函数","SRF","条件期望","全期望公式","迭代期望法则","残差","离差平方和","经典线性回归模型","CLRM","参数线性","非随机","零条件均值","同方差性","无自相关","正态性假定","高斯-马尔可夫假定","普通最小二乘法","OLS","正规方程","代数性质","样本重心","正交","高斯-马尔可夫定理","最佳线性无偏估计量","BLUE","线性性","无偏性","最小方差性","有效性","最大似然估计","ML","自由度","总平方和","TSS","回归平方和","ESS","残差平方和","RSS","可决系数","判定系数","拟合优度","标准误","显著性检验","t检验","F检验","置信区间","均值预测","个值预测","预测误差方差","点预测","区间预测","多元线性回归模型","偏回归系数","设计矩阵","满列秩","矩阵OLS","协方差矩阵","调整可决系数","联合检验","受约束回归","无约束模型","受约束模型","规模报酬不变","邹氏检验","Chow检验","结构突变检验","AIC","SC","非线性回归模型","双对数模型","半对数模型","对数-线性模型","线性-对数模型","倒数模型","多项式模型","常弹性","半弹性","拐点","边际效应","柯布-道格拉斯生产函数","明瑟工资方程","异方差性","图示法","斯皮尔曼等级相关检验","Spearman检验","戈德菲尔德-匡特检验","G-Q检验","怀特检验","White检验","戈里瑟检验","Glejser检验","加权最小二乘法","WLS","可行广义最小二乘法","FGLS","广义最小二乘法","GLS","对数变换","White稳健标准误","稳健标准误","序列相关性","自相关","一阶自回归","AR(1)","正自相关","负自相关","白噪声","德宾-沃森检验","DW检验","盲区","BG检验","LM检验","Durbin h检验","广义差分法","一阶差分法","科克伦-奥科特迭代法","C-O迭代法","HAC稳健标准误","Newey-West","多重共线性","完全多重共线性","不完全多重共线性","方差膨胀因子","VIF","辅助回归","剔除变量","增大样本容量","先验信息","逐步回归","岭回归","随机解释变量","内生性","遗漏重要变量","测量误差","双向因果","联立性偏误","一致性","依概率收敛","工具变量法","IV","相关性","排他性","二阶段最小二乘法","2SLS","过度识别","Hausman检验","滞后变量模型","分布滞后模型","自回归模型","短期乘数","动态乘数","长期乘数","科伊克变换","Koyck变换","自适应预期模型","局部调整模型","阿尔蒙多项式法","格兰杰因果检验","虚拟变量","虚拟变量陷阱","基准组","参照组","加法引入","乘法引入","交互项","混合引入","换基准组","时间趋势项","趋势平稳","确定性趋势","差分平稳","随机性趋势","随机游走","平稳性","单位根检验","ADF检验","协整","EViews","回归报告","Prob.","t-Statistic","F-statistic","Adjusted R-squared","Durbin-Watson stat","Sum squared resid"],zt=/(\$\$[\s\S]+?\$\$|\\\([\s\S]+?\\\))/g;function Ae(t,a){return qa.renderToString(t.trim(),{displayMode:a,throwOnError:!1})}const nr=({text:t,className:a})=>{if(!t)return null;const r=t.split(`
`);return e.jsx("span",{className:a,children:r.map((l,d)=>{const p=l.trim().match(/^\$\$([^$]+)\$\$$/);if(p)return e.jsx("span",{className:"block my-1.5 overflow-x-auto max-w-full",dangerouslySetInnerHTML:{__html:Ae(p[1],!0)}},d);const c=l.split(zt);return e.jsxs(oe.Fragment,{children:[d>0&&e.jsx("br",{}),c.map((b,k)=>b.startsWith("$$")&&b.endsWith("$$")&&b.length>4?e.jsx("span",{dangerouslySetInnerHTML:{__html:Ae(b.slice(2,-2),!1)}},k):b.startsWith("\\(")&&b.endsWith("\\)")&&b.length>4?e.jsx("span",{dangerouslySetInnerHTML:{__html:Ae(b.slice(2,-2),!1)}},k):e.jsx(oe.Fragment,{children:b},k))]},d)})})},It=(Pt||[]).slice().sort((t,a)=>a.length-t.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),lr=It.length?new RegExp(`(${It.join("|")})`,"g"):null,ft=({content:t,keywords:a,maskKeywords:r=!1,maskHeadings:l=!1,onToggleClozeAll:d=!1})=>{const[m,p]=i.useState(new Set),[c,b]=i.useState(new Set),k=oe.useMemo(()=>a&&a.length>0?a.slice().sort((I,v)=>v.length-I.length):Pt||[],[a]),_=oe.useMemo(()=>{if(a&&a.length>0){const I=k.map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return new RegExp(`(${I.join("|")})`,"g")}return lr},[k,a]);oe.useEffect(()=>{r||p(new Set)},[r,t]),oe.useEffect(()=>{b(new Set)},[l,t]);const j=(I,v)=>{v.stopPropagation(),b(C=>{const $=new Set(C);return $.has(I)?$.delete(I):$.add(I),$})},y=(I,v)=>l&&!c.has(v)?e.jsx("h4",{className:"font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide",children:e.jsxs("span",{role:"button",tabIndex:0,"aria-label":"点击显露要点标题","aria-pressed":!1,onClick:$=>j(v,$),onKeyDown:$=>{($.key==="Enter"||$.key===" ")&&($.preventDefault(),j(v,$))},className:"inline-flex items-center justify-center relative px-2 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.01] align-baseline",style:{background:"repeating-linear-gradient(135deg, rgba(167, 243, 208, 0.85) 0px, rgba(167, 243, 208, 0.85) 6px, rgba(209, 250, 229, 0.9) 6px, rgba(209, 250, 229, 0.9) 12px)",boxShadow:"inset 0 0 0 1px rgba(16, 185, 129, 0.35)"},children:[e.jsx("span",{className:"opacity-0 select-none pointer-events-none",children:I}),e.jsx("span",{className:"absolute inset-0 flex items-center justify-center text-xs text-emerald-700/80 font-bold pointer-events-none select-none tracking-widest",children:"···"})]})}):e.jsx("h4",{onClick:l?$=>j(v,$):void 0,className:`font-extrabold text-[1.06em] text-emerald-600 dark:text-emerald-400 tracking-wide ${l?"cursor-pointer":""}`,children:I});let T=0;const X=(I,v)=>{v.stopPropagation(),p(C=>{const $=new Set(C);return $.has(I)?$.delete(I):$.add(I),$})},B=(I,v)=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),X(I,v))},N=(I,v=!1,C="kw")=>I?_?I.split(_).map((n,w)=>{if(!n)return null;if(k.includes(n)){const o=T++,s=!r||d||m.has(o);return s?e.jsx("strong",{onClick:f=>r&&X(o,f),className:`font-semibold text-rose-600 dark:text-rose-400 transition-colors ${r?"cursor-pointer hover:opacity-75":""}`,children:n},`${C}-${w}`):e.jsxs("span",{role:"button",tabIndex:0,"aria-pressed":s,onClick:f=>X(o,f),onKeyDown:f=>B(o,f),className:"inline-flex items-center justify-center relative mx-1 px-1.5 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] align-baseline shadow-xs",style:{background:"repeating-linear-gradient(135deg, rgba(254, 215, 170, 0.95) 0px, rgba(254, 215, 170, 0.95) 6px, rgba(251, 207, 232, 0.95) 6px, rgba(251, 207, 232, 0.95) 12px)",boxShadow:"0 1px 2px rgba(244, 63, 94, 0.15), inset 0 0 0 1px rgba(244, 114, 182, 0.35)",borderRadius:"3px",verticalAlign:"baseline"},children:[e.jsx("span",{className:"opacity-0 select-none pointer-events-none font-bold inline-block leading-normal",children:n}),e.jsx("span",{className:"absolute inset-0 flex items-center justify-center text-[10px] text-rose-400/80 font-bold pointer-events-none select-none tracking-widest",children:"···"})]},`${C}-${w}`)}return v?e.jsx("strong",{className:"font-bold text-slate-900 dark:text-slate-100",children:n},`${C}-${w}`):e.jsx("span",{children:n},`${C}-${w}`)}):v?e.jsx("strong",{className:"font-bold text-slate-900 dark:text-slate-100",children:I}):e.jsx("span",{children:I}):null,g=I=>{const v=I.match(/\t*==(\d+)==/);let C=I,$=null;v?(C=I.replace(/\t*==(\d+)==/,""),$=v[1]):C=I.replace(/\t*==\d+==/g,"");const n=C.split(zt),w=(h,o)=>{const s=h.split(/(\*\*[^*]+\*\*)/g);return s.map((f,x)=>{if(f.startsWith("**")&&f.endsWith("**")&&f.length>=4){const S=f.slice(2,-2),A=s[x+1]||"";if(/^[：:]/.test(A)||S.endsWith("：")||S.endsWith(":"))return e.jsx("strong",{className:"font-bold text-indigo-700 dark:text-indigo-300",children:S},`${o}-${x}`);if(S.length<=15&&!S.includes("。")&&!S.includes("；")){const q=T++,L=!r||d||m.has(q);return L?e.jsx("strong",{onClick:R=>r&&X(q,R),className:`font-semibold text-rose-600 dark:text-rose-400 transition-colors ${r?"cursor-pointer hover:opacity-75":""}`,children:S},`${o}-${x}`):e.jsxs("span",{role:"button",tabIndex:0,"aria-pressed":L,onClick:R=>X(q,R),onKeyDown:R=>B(q,R),className:"inline-flex items-center justify-center relative mx-1 px-1.5 py-0.5 rounded cursor-pointer select-none transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] align-baseline shadow-xs",style:{background:"repeating-linear-gradient(135deg, rgba(254, 215, 170, 0.95) 0px, rgba(254, 215, 170, 0.95) 6px, rgba(251, 207, 232, 0.95) 6px, rgba(251, 207, 232, 0.95) 12px)",boxShadow:"0 1px 2px rgba(244, 63, 94, 0.15), inset 0 0 0 1px rgba(244, 114, 182, 0.35)",borderRadius:"3px",verticalAlign:"baseline"},children:[e.jsx("span",{className:"opacity-0 select-none pointer-events-none font-bold inline-block leading-normal",children:S}),e.jsx("span",{className:"absolute inset-0 flex items-center justify-center text-[10px] text-rose-400/80 font-bold pointer-events-none select-none tracking-widest",children:"···"})]},`${o}-${x}`)}return e.jsx(oe.Fragment,{children:N(S,!0,`bold-${o}-${x}`)},`${o}-${x}`)}const Y=f.split(/(\*[^*]+\*)/g);return e.jsx(oe.Fragment,{children:Y.map((S,A)=>{if(S.startsWith("*")&&S.endsWith("*")&&S.length>=2){const P=S.slice(1,-1);return e.jsx("span",{className:"font-semibold text-slate-800 dark:text-slate-200",children:N(P,!1,`it-${o}-${x}-${A}`)},A)}return e.jsx(oe.Fragment,{children:N(S,!1,`txt-${o}-${x}-${A}`)},A)})},`${o}-${x}`)})};return e.jsxs("span",{className:"leading-relaxed",children:[n.map((h,o)=>h.startsWith("$$")&&h.endsWith("$$")&&h.length>4?e.jsx("span",{dangerouslySetInnerHTML:{__html:Ae(h.slice(2,-2),!1)}},`math-${o}`):h.startsWith("\\(")&&h.endsWith("\\)")&&h.length>4?e.jsx("span",{dangerouslySetInnerHTML:{__html:Ae(h.slice(2,-2),!1)}},`math-${o}`):e.jsx(oe.Fragment,{children:w(h,o)},`plain-${o}`)),$&&e.jsxs("span",{className:"ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle",children:["共 ",$," 点"]})]})},V=t.split(`
`);return e.jsx("div",{className:"space-y-2 text-slate-700 dark:text-slate-300",children:V.map((I,v)=>{const C=I.trim();if(!C)return null;const $=C.match(/^\$\$([^$]+)\$\$$/);if($)return e.jsx("div",{className:"my-2 overflow-x-auto max-w-full",dangerouslySetInnerHTML:{__html:Ae($[1],!0)}},v);const n=I.search(/\S|$/),w=n>=4||I.startsWith("    -"),o=!(n>=2&&n<4||I.startsWith("  -"))&&!w;let s=C;if(s.startsWith("- ")&&(s=s.slice(2)),/^(根据课件|根据教材|根据讲义)/.test(s)){const Y=s.match(/\t*==(\d+)==/),S=Y?Y[1]:null,A=s.replace(/\t*==\d+==/g,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1");return e.jsxs("div",{className:"text-[0.92em] text-slate-500 dark:text-slate-400 leading-relaxed mb-2.5",children:[e.jsx("span",{children:A}),S&&e.jsxs("span",{className:"ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 select-none align-middle",children:["共 ",S," 点"]})]},v)}const f=/[:：].+$/.test(s);if(!w&&f){const Y=s.match(/^([（\(][一二三四五六七八九十0-9]+[）\)][^：:]{1,30}|\d+[\.、]\s*\*\*[^*]+\*\*|\d+[\.、]\s*[^：:]{1,30}|[一二三四五六七八九十]+[、.][^：:]{1,30}|\*[^*]+\*|[^*。；\n：:]{2,25})[：:]([\s\S]+)$/);if(Y){const S=Y[1].replace(/[:：]$/,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/^[*_]+|[*_]+$/g,"").trim(),P=Y[2].trim().split(/[；;]\s*/).map(O=>O.trim()).filter(Boolean);return e.jsxs("div",{className:"mt-3.5 mb-1 pt-0.5 first:mt-0 first:pt-0 space-y-1",children:[y(S,v),e.jsx("div",{className:"space-y-1",children:P.map((O,M)=>e.jsxs("div",{className:"flex items-start gap-2 text-[1em] leading-relaxed pl-4 py-0.5 text-slate-800 dark:text-slate-200",children:[e.jsx("span",{className:"text-slate-400 mt-1 select-none text-xs font-mono shrink-0",children:"•"}),e.jsx("div",{className:"flex-1 min-w-0",children:g(O)})]},M))})]},v)}}if((/^[\\*]*[（\(][一二三四五六七八九十0-9]+[）\)][^。；\n]*[:：]?$/.test(s)||/^[\\*]*[一二三四五六七八九十]+[、.][^。；\n]*[:：]?$/.test(s)||/^\*[^*]+\*[:：]?$/.test(s)&&!s.includes("**")||/^\*\*[^*]+\*\*[:：]?$/.test(s)&&s.length<=40||/^\d+[\.、][^。；\n]{1,30}[:：]?$/.test(s)&&!s.includes("。")&&!s.includes("；"))&&!f){const Y=s.replace(/[:：]$/,"").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/^[*_]+|[*_]+$/g,"").trim();return e.jsx("div",{className:"mt-4 mb-1 pt-1 first:mt-0 first:pt-0",children:y(Y,v)},v)}return o?e.jsx("div",{className:"text-[1.02em] font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-2.5",children:g(s)},v):e.jsxs("div",{className:`flex items-start gap-2 text-[1em] leading-relaxed ${w?"pl-4 py-0.5 text-slate-700 dark:text-slate-300":"pl-1 py-0.5 text-slate-800 dark:text-slate-200"}`,children:[e.jsx("span",{className:"text-slate-400 mt-1 select-none text-xs font-mono shrink-0",children:"•"}),e.jsx("div",{className:"flex-1 min-w-0",children:g(s)})]},v)})})},cr=[{id:"sec-terms",title:"一、名词解释",meta:"5题 · 15分"},{id:"sec-choice",title:"二、单项选择题",meta:"10题 · 10分"},{id:"sec-fill",title:"三、填空题",meta:"10题 · 10分"},{id:"sec-calc",title:"四、计算与读表题",meta:"2题 · 20分"},{id:"sec-short",title:"五、简答题",meta:"4题 · 25分"},{id:"sec-essay",title:"六、综合证明与论述",meta:"1题 · 20分"}],jt=({currentMode:t,recitationQuestions:a,currentRecitationQuestionId:r,onSelectRecitationQuestionId:l,memorizedList:d,starredList:m,homeworkQuestions:p,currentHomeworkQuestionId:c,onSelectHomeworkQuestionId:b,homeworkCompletedList:k,selectedHomeworkChapter:_,terminologyList:j,currentTermId:y,onSelectTermId:T,termMemorizedList:X,termStarredList:B=[],choiceMemorizedList:N=[],choiceStarredList:g=[],calcMemorizedList:V=[],calcStarredList:I=[],fillMemorizedList:v=[],fillStarredList:C=[],shortMemorizedList:$=[],shortStarredList:n=[],essayMemorizedList:w=[],essayStarredList:h=[],practiceTab:o="terms",choiceCount:s=50,calcCount:f=12,fillCount:x=40,shortCount:Y=20,essayCount:S=6,currentChoiceIndex:A=0,onSelectChoiceIndex:P,currentCalcIndex:O=0,onSelectCalcIndex:M,currentFillIndex:q=0,onSelectFillIndex:L,currentShortIndex:R=0,onSelectShortIndex:W,currentEssayIndex:K=0,onSelectEssayIndex:pe,currentChapterId:ee,currentSectionId:we,currentQuestionText:Ce="",chapters:ne=[],onSelectSection:he,onJumpToPracticeTerm:le,isCollapsed:Pe=!1,onToggleCollapse:ce,className:ze=""})=>{const[se,Be]=i.useState("matrix"),[te,Ye]=i.useState(""),[qe,Ve]=i.useState(null),Xe=i.useMemo(()=>{const E=new Map,z=new Set(d);for(const ae of a){const H=`${ae.chapterId}:${ae.sectionId}`,G=E.get(H)||{total:0,memorized:0};G.total+=1,z.has(ae.id)&&(G.memorized+=1),E.set(H,G)}return E},[a,d]),be=i.useMemo(()=>{const E=te.trim().toLowerCase(),z=Ce.toLowerCase();return(E?j.filter(H=>H.term.toLowerCase().includes(E)||H.definition.toLowerCase().includes(E)):j).map(H=>{const G=H.term.split(/[（(]/)[0].trim().toLowerCase(),Q=!!z&&(z.includes(H.term.toLowerCase())||G.length>=2&&z.includes(G));return{term:H,isRelated:Q}}).sort((H,G)=>H.isRelated!==G.isRelated?H.isRelated?-1:1:H.term.id-G.term.id)},[j,te,Ce]),_e=i.useMemo(()=>{if(t==="exam")return null;if(t==="recitation"){const G=new Set(d),Q=new Set(m);return{summaryLabel:"全书速记",progressText:`已背 ${d.length}/${a.length}`,showStarLegend:!0,cells:a.map(U=>({key:U.id,label:U.id,isCurr:r===U.id,isDone:G.has(U.id),isStar:Q.has(U.id),onClick:()=>l(U.id)}))}}if(t==="homework"){const G=new Set(k),Q=_?p.filter(U=>U.chapterId===_):p;return{summaryLabel:_?`第 ${_} 章作业`:"平时作业",progressText:`已做 ${k.length}/${p.length}`,showStarLegend:!1,cells:Q.map(U=>({key:U.id,label:U.id,isCurr:c===U.id,isDone:G.has(U.id),isStar:!1,onClick:()=>b(U.id)}))}}if(o==="terms"){const G=new Set(X),Q=new Set(B);return{summaryLabel:"名词解释",progressText:`已掌握 ${X.length}/${j.length}`,showStarLegend:!0,cells:j.map(U=>({key:U.id,label:U.id,isCurr:y===U.id,isDone:G.has(U.id),isStar:Q.has(U.id),onClick:()=>T(U.id)}))}}const z={fill:{label:"填空题",count:x,currentIdx:q,memorized:v,starred:C,onSelect:L},choice:{label:"单选题",count:s,currentIdx:A,memorized:N,starred:g,onSelect:P},calc:{label:"计算与读表",count:f,currentIdx:O,memorized:V,starred:I,onSelect:M},short:{label:"简答题",count:Y,currentIdx:R,memorized:$,starred:n,onSelect:W},essay:{label:"证明与论述",count:S,currentIdx:K,memorized:w,starred:h,onSelect:pe}}[o],ae=new Set(z.memorized),H=new Set(z.starred);return{summaryLabel:z.label,progressText:`已掌握 ${z.memorized.length}/${z.count}`,showStarLegend:!0,cells:Array.from({length:z.count},(G,Q)=>{const U=Q+1;return{key:U,label:U,isCurr:z.currentIdx===Q,isDone:ae.has(U),isStar:H.has(U),onClick:()=>{var ie;return(ie=z.onSelect)==null?void 0:ie.call(z,Q)}}})}},[t,a,r,l,d,m,p,c,b,k,_,o,j,y,T,X,B,x,q,v,C,L,s,A,N,g,P,f,O,V,I,M,Y,R,$,n,W,S,K,w,h,pe]);if(Pe)return null;const lt=E=>{const z=document.getElementById(E);z&&z.scrollIntoView({behavior:"smooth",block:"start"})};return e.jsxs("aside",{"aria-label":"辅助导航栏",className:`w-80 shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 paper-chrome-surface border-l flex flex-col overflow-hidden text-stone-800 dark:text-stone-200 backdrop-blur-md transition-colors duration-200 ${ze}`,children:[e.jsxs("div",{className:"px-3 py-2.5 border-b border-[var(--paper-border)] flex items-center gap-2 shrink-0",children:[e.jsx("div",{role:"tablist","aria-label":"右侧栏视图",className:"flex-1 grid grid-cols-3 p-0.5 rounded-md bg-stone-200/70 dark:bg-stone-800/80",children:[{id:"matrix",label:"题号"},{id:"outline",label:"大纲"},{id:"terms",label:"名词"}].map(E=>{const z=se===E.id;return e.jsx("button",{type:"button",role:"tab","aria-selected":z,onClick:()=>Be(E.id),className:`py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${z?"bg-[#fbf8f1] dark:bg-stone-900 text-stone-900 dark:text-amber-300 shadow-xs":"text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"}`,children:E.label},E.id)})}),ce&&e.jsx("button",{type:"button",onClick:ce,"aria-label":"折叠右侧栏",className:"hidden lg:inline-flex w-8 h-8 rounded-md items-center justify-center text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0",children:e.jsx(Yt,{className:"w-4 h-4"})})]}),se==="matrix"&&e.jsx("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:t==="exam"?e.jsxs("div",{className:"flex-1 overflow-y-auto overscroll-contain p-3.5 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-stone-300/70 dark:border-stone-800",children:[e.jsxs("span",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-1.5",children:[e.jsx(Ft,{className:"w-3.5 h-3.5 text-purple-600 dark:text-purple-400"}),e.jsx("span",{children:"试卷大题跳转"})]}),e.jsx("span",{className:"text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400",children:"100分"})]}),e.jsx("div",{className:"divide-y divide-stone-200/80 dark:divide-stone-800/80",children:cr.map(E=>e.jsxs("button",{type:"button",onClick:()=>lt(E.id),className:"w-full px-2 py-2.5 hover:bg-stone-200/50 dark:hover:bg-stone-800/50 flex items-center justify-between text-left transition-colors cursor-pointer",children:[e.jsx("span",{className:"text-xs font-semibold text-stone-800 dark:text-stone-200",children:E.title}),e.jsx("span",{className:"text-xs font-mono tabular-nums text-purple-600 dark:text-purple-400",children:E.meta})]},E.id))})]}):_e&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"px-3.5 py-2.5 border-b border-slate-200/80 dark:border-slate-800 space-y-2 shrink-0",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsx("span",{className:"font-semibold text-slate-700 dark:text-slate-300",children:_e.summaryLabel}),e.jsx("span",{className:"font-mono tabular-nums font-semibold text-blue-600 dark:text-blue-400",children:_e.progressText})]}),e.jsxs("div",{className:"flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400",children:[e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-xs bg-blue-600"}),"当前"]}),e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-xs bg-emerald-500"}),"已掌握"]}),_e.showStarLegend&&e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-xs bg-amber-400"}),"收藏"]})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain p-3.5",children:e.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:_e.cells.map(E=>{let z="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";return E.isCurr?z="bg-blue-600 text-white ring-2 ring-blue-400/70 font-semibold":E.isDone?z="bg-emerald-500/90 text-white hover:bg-emerald-600":E.isStar&&(z="bg-amber-400/90 text-amber-950 hover:bg-amber-400"),e.jsx("button",{type:"button",onClick:E.onClick,"aria-label":`第 ${E.label} 题`,"aria-current":E.isCurr?"true":void 0,className:`h-8 rounded-lg text-xs font-mono tabular-nums flex items-center justify-center transition-colors cursor-pointer ${z}`,children:E.label},E.key)})})})]})}),se==="outline"&&e.jsxs("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:[e.jsxs("div",{className:"px-3.5 py-2.5 border-b border-stone-300/70 dark:border-stone-800 flex items-center justify-between shrink-0",children:[e.jsx("span",{className:"text-xs font-semibold text-stone-700 dark:text-stone-300",children:"章节大纲"}),e.jsxs("span",{className:"text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400",children:[ne.length," 章"]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain px-3 divide-y divide-stone-200/80 dark:divide-stone-800/80",children:ne.map(E=>{var H,G;const z=E.id===ee,ae=((G=(H=E.sections)==null?void 0:H[0])==null?void 0:G.id)||"";return e.jsxs("div",{className:`py-2 transition-colors ${z?"border-l-2 border-l-amber-600 dark:border-l-amber-400 pl-2":""}`,children:[e.jsxs("button",{type:"button",onClick:()=>he==null?void 0:he(E.id,ae),className:`w-full px-1 py-1 text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${z?"text-amber-800 dark:text-amber-300":"text-stone-800 dark:text-stone-200 hover:text-amber-700 dark:hover:text-amber-400"}`,children:[e.jsx("span",{className:"truncate",children:E.title}),e.jsxs("span",{className:"text-[11px] font-mono tabular-nums text-stone-400 shrink-0",children:[E.totalQuestions,"题"]})]}),E.sections&&E.sections.length>0&&e.jsx("div",{className:"pl-2 pt-1 space-y-0.5",children:E.sections.map(Q=>{const U=z&&Q.id===we,ie=Xe.get(`${E.id}:${Q.id}`),Ue=(ie==null?void 0:ie.total)??Q.questionCount,ve=(ie==null?void 0:ie.memorized)??0;return e.jsxs("button",{type:"button",onClick:()=>he==null?void 0:he(E.id,Q.id),className:`w-full px-2 py-1 rounded text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${U?"bg-amber-600 text-white font-medium":"text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-200"}`,children:[e.jsx("span",{className:"truncate",children:Q.title}),e.jsxs("span",{className:`text-[11px] font-mono tabular-nums shrink-0 ${U?"text-amber-100":"text-stone-400 dark:text-stone-500"}`,children:[ve,"/",Ue]})]},Q.id)})})]},E.id)})})]}),se==="terms"&&e.jsxs("div",{role:"tabpanel",className:"flex-1 flex flex-col min-h-0 overflow-hidden",children:[e.jsxs("div",{className:"p-3 border-b border-stone-300/70 dark:border-stone-800 space-y-2 shrink-0",children:[e.jsxs("div",{className:"flex items-center justify-between text-xs",children:[e.jsxs("span",{className:"font-semibold text-stone-700 dark:text-stone-300 tabular-nums",children:["名词 (",j.length,")"]}),te.trim()&&e.jsxs("span",{className:"text-[11px] font-mono tabular-nums text-stone-500 dark:text-stone-400",children:["匹配 ",be.length," 条"]})]}),e.jsxs("div",{className:"relative",children:[e.jsx(tt,{className:"w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"}),e.jsx("input",{type:"text","aria-label":"搜索核心名词",placeholder:"搜索名词或释义…",value:te,onChange:E=>Ye(E.target.value),className:"w-full pl-8 pr-8 py-1.5 text-xs rounded-md bg-white/70 dark:bg-stone-900 border border-stone-300/80 dark:border-stone-700 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-amber-600 transition-colors"}),te&&e.jsx("button",{type:"button",onClick:()=>Ye(""),"aria-label":"清空搜索",className:"absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer",children:e.jsx(ut,{className:"w-3.5 h-3.5"})})]})]}),e.jsx("div",{className:"flex-1 overflow-y-auto overscroll-contain px-3 divide-y divide-stone-200/80 dark:divide-stone-800/80",children:be.length===0?e.jsx("div",{className:"py-8 text-center text-xs text-stone-400 dark:text-stone-500",children:"未找到匹配名词"}):be.map(({term:E,isRelated:z})=>{const ae=X.includes(E.id),H=qe===E.id;return e.jsxs("div",{className:`transition-colors ${H?"bg-amber-500/5 dark:bg-amber-500/5":""}`,children:[e.jsxs("button",{type:"button","aria-expanded":H,onClick:()=>Ve(H?null:E.id),className:"w-full px-1 py-2.5 text-left flex items-center justify-between gap-2 cursor-pointer",children:[e.jsxs("div",{className:"flex items-center gap-1.5 min-w-0",children:[e.jsx("span",{className:"text-[11px] font-mono tabular-nums text-stone-400 shrink-0",children:E.id}),e.jsx("span",{className:"text-xs font-semibold text-stone-800 dark:text-stone-100 truncate",children:E.term}),z&&e.jsx("span",{className:"px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 shrink-0",children:"相关"})]}),e.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[ae&&e.jsx(rt,{className:"w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"}),e.jsx(Mt,{className:`w-3.5 h-3.5 text-stone-400 transition-transform duration-150 ${H?"rotate-180":""}`})]})]}),H&&e.jsxs("div",{className:"px-2 pb-3 pt-1.5 border-t border-dashed border-stone-200/80 dark:border-stone-800 space-y-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300",children:[e.jsx(ft,{content:E.definition,maskKeywords:!1}),le&&e.jsx("div",{className:"flex justify-end",children:e.jsxs("button",{type:"button",onClick:()=>le(E.id),className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 transition-colors cursor-pointer",children:[e.jsx("span",{children:"专项练习"}),e.jsx(Ya,{className:"w-3 h-3"})]})})]})]},E.id)})})]})]})},Bt=({currentIndex:t,totalFiltered:a,onPrev:r,onNext:l,onJumpToIndex:d,allItemIds:m,completedItemIds:p,starredItemIds:c=[],attemptedItemIds:b=[],wrongItemIds:k=[],isMemorized:_,onToggleMemorized:j,actionLabel:y="背会",isStarred:T,onToggleStar:X,revealed:B,onToggleRevealed:N,toggleLabel:g="遮挡",onCopy:V,isCopied:I,modeBadge:v,compactIcons:C=!1,isImmersive:$=!1,onToggleImmersive:n})=>{const[w,h]=i.useState(!1),o=y!=null&&y.startsWith("已")?y:`已${y||"背会"}`,s=B?`隐藏${g||"答案"}`:`显示${g||"答案"}`,f=_?`取消${o}`:`标记为${o}`,x=T?"取消收藏":"收藏本题",Y=I?"已复制":"复制本题",S=$?"退出沉浸 (F)":"沉浸做题 (F)";return e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsxs("div",{className:`sticky top-0 z-10 flex flex-wrap items-center justify-between bg-[var(--paper-surface,#fbf8f1)]/92 dark:bg-[#191815]/92 backdrop-blur-md border border-[var(--paper-border,rgba(162,142,112,0.35))] shadow-sm transition-colors ${C?"gap-1.5 px-2.5 py-1.5 rounded-xl":"gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl"}`,children:[e.jsxs("div",{className:`flex items-center ${C?"gap-1":"gap-1 sm:gap-2"}`,children:[v&&e.jsx("span",{className:C?"sr-only":"hidden sm:inline-flex px-2.5 py-1 rounded-xl text-xs font-bold bg-sky-50/90 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/80",children:v}),e.jsxs("button",{type:"button",onClick:r,disabled:t<=0,"aria-label":"上一题",title:"上一题 (← / J)",className:C?"h-7 w-7 rounded-lg bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 disabled:opacity-30 transition-colors flex items-center justify-center cursor-pointer":"px-2 sm:px-3 py-1.5 rounded-xl text-xs font-bold bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 disabled:opacity-30 transition-colors flex items-center gap-1 cursor-pointer",children:[e.jsx(Fa,{className:"w-4 h-4"}),e.jsx("span",{className:C?"sr-only":"hidden sm:inline",children:"上一题"})]}),e.jsx("button",{type:"button",onClick:()=>h(!w),"aria-expanded":w,title:"快速跳转题号",className:`rounded-lg text-xs font-semibold bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 flex items-center gap-1 transition-colors cursor-pointer tabular-nums ${C?"h-7 px-2":"px-2.5 sm:px-3 py-1.5 rounded-xl"}`,children:e.jsxs("span",{children:[t+1," / ",a," ▾"]})}),e.jsxs("button",{type:"button",onClick:l,disabled:t>=a-1,"aria-label":"下一题",title:"下一题 (→ / K)",className:C?"h-7 w-7 rounded-lg bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 disabled:opacity-30 transition-colors flex items-center justify-center cursor-pointer":"px-2 sm:px-3 py-1.5 rounded-xl text-xs font-bold bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-300/70 dark:border-stone-700 disabled:opacity-30 transition-colors flex items-center gap-1 cursor-pointer",children:[e.jsx("span",{className:C?"sr-only":"hidden sm:inline",children:"下一题"}),e.jsx(Ma,{className:"w-4 h-4"})]})]}),e.jsxs("div",{className:`flex items-center ${C?"gap-1":"gap-1.5 sm:gap-2"}`,children:[N&&e.jsxs("button",{type:"button",onClick:N,"aria-label":g||"遮挡","aria-pressed":!!B,title:`${s} (Space)`,className:`border transition-colors flex items-center justify-center cursor-pointer ${C?"h-7 w-7 rounded-lg":"px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold gap-1.5"} ${B?"bg-emerald-600 text-white border-emerald-700":"bg-white/60 dark:bg-stone-800/60 text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[C?B?e.jsx(Dt,{className:"w-3.5 h-3.5"}):e.jsx(Ot,{className:"w-3.5 h-3.5"}):e.jsx(Da,{className:"w-3.5 h-3.5"}),e.jsx("span",{className:C?"sr-only":"",children:g||"遮挡"})]}),e.jsxs("button",{type:"button",onClick:j,"aria-label":y||"背会","aria-pressed":_,title:`${f} (M)`,className:`border transition-colors flex items-center justify-center cursor-pointer ${C?"h-7 w-7 rounded-lg":"px-2.5 py-1.5 rounded-xl gap-1 text-xs font-bold"} ${_?"bg-emerald-600 text-white border-emerald-700":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-emerald-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(rt,{className:`w-3.5 h-3.5 ${_?"stroke-[3]":""}`}),e.jsx("span",{className:C?"sr-only":"",children:y||"背会"})]}),e.jsxs("button",{type:"button",onClick:X,"aria-label":"收藏","aria-pressed":T,title:`${x} (S)`,className:`border transition-colors flex items-center justify-center cursor-pointer ${C?"h-7 w-7 rounded-lg":"px-2.5 py-1.5 rounded-xl gap-1 text-xs font-bold"} ${T?"bg-amber-500 text-white border-amber-600":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-amber-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(Oa,{className:`w-3.5 h-3.5 ${T?"fill-white text-white":""}`}),e.jsx("span",{className:C?"sr-only":"",children:"收藏"})]}),e.jsxs("button",{type:"button",onClick:V,"aria-label":"复制",title:Y,className:`border transition-colors flex items-center justify-center cursor-pointer ${C?"h-7 w-7 rounded-lg":"px-2.5 py-1.5 rounded-xl gap-1 text-xs font-bold"} ${I?"bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border-emerald-300 dark:border-emerald-700":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-sky-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[e.jsx(rt,{className:`w-3.5 h-3.5 ${I?"text-emerald-600":"hidden"}`}),!I&&e.jsx(Wa,{className:"w-3.5 h-3.5"}),e.jsx("span",{className:C?"sr-only":"",children:"复制"})]}),n&&e.jsxs("button",{type:"button",onClick:n,"aria-label":$?"退出沉浸":"沉浸","aria-pressed":$,title:S,className:`border transition-colors flex items-center justify-center cursor-pointer ${C?"h-7 w-7 rounded-lg":"px-2.5 py-1.5 rounded-xl gap-1 text-xs font-bold"} ${$?"bg-sky-600 text-white border-sky-700":"bg-white/60 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:text-sky-600 hover:bg-white dark:hover:bg-stone-800 border-stone-300/70 dark:border-stone-700"}`,children:[$?e.jsx(Pa,{className:"w-3.5 h-3.5"}):e.jsx(za,{className:"w-3.5 h-3.5"}),e.jsx("span",{className:C?"sr-only":"",children:$?"退出沉浸":"沉浸"})]})]})]}),w&&e.jsxs("div",{className:"bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#191815] rounded-lg p-3.5 border border-[var(--paper-border,rgba(162,142,112,0.35))] shadow-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 dark:border-slate-800",children:[e.jsx("span",{className:"text-xs font-bold text-slate-700 dark:text-slate-300",children:"快速定位题目"}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] text-slate-500",children:[e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500 inline-block"}),o]}),k.length>0&&e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-500 inline-block"}),"答错"]}),b.length>0&&e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400 inline-block"}),"已练"]}),c.length>0&&e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400 inline-block"}),"已收藏"]}),e.jsxs("span",{className:"flex items-center gap-1",children:[e.jsx("span",{className:"w-2 h-2 rounded-full bg-blue-600 inline-block"}),"当前"]})]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 max-h-52 overflow-y-auto overscroll-contain p-1",children:m.map((A,P)=>{const O=P===t,M=p.includes(A),q=k.includes(A),L=b.includes(A),R=c.includes(A);let W="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200";return O?W="bg-blue-600 text-white ring-2 ring-blue-400 font-bold":M?W="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-400 font-bold":q?W="bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-400 font-bold":L?W="bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-400/70 font-semibold":R&&(W="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300"),e.jsxs("button",{onClick:()=>{d(P),h(!1)},className:`w-7 h-7 rounded-lg text-xs font-bold font-mono transition-colors relative cursor-pointer ${W}`,children:[P+1,M&&!O&&e.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold",children:"✓"}),!M&&q&&!O&&e.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold",children:"×"})]},A)})})]})]})};function dr(t){return t.replace(/^第[一二三四五六七八九十0-9]+章\s*/,"")}const qt=({chapters:t,selectedChapterId:a,onSelectChapter:r,compact:l=!1,className:d=""})=>{var T;const[m,p]=i.useState(!1),[c,b]=i.useState(0),k=i.useRef(null),_=i.useMemo(()=>[{id:null,badge:"全部",label:"全部章节"},...t.map(X=>({id:X.id,badge:String(X.id).padStart(2,"0"),label:`第${X.id}章 ${dr(X.title)}`}))],[t]),j=Math.max(0,_.findIndex(X=>X.id===a)),y=((T=_[j])==null?void 0:T.label)??"全部章节";return i.useEffect(()=>{if(!m)return;b(j);const X=N=>{k.current&&!k.current.contains(N.target)&&p(!1)},B=N=>{if(N.key==="Escape")N.preventDefault(),p(!1);else if(N.key==="ArrowDown")N.preventDefault(),b(g=>(g+1)%_.length);else if(N.key==="ArrowUp")N.preventDefault(),b(g=>(g-1+_.length)%_.length);else if(N.key==="Enter"||N.key===" "){N.preventDefault();const g=_[c];g&&(r(g.id),p(!1))}};return document.addEventListener("mousedown",X),document.addEventListener("keydown",B),()=>{document.removeEventListener("mousedown",X),document.removeEventListener("keydown",B)}},[m,j,c,_,r]),e.jsxs("div",{ref:k,className:`relative inline-block ${d}`,children:[e.jsxs("button",{type:"button","aria-haspopup":"listbox","aria-expanded":m,"aria-label":"选择章节",onClick:()=>p(X=>!X),className:`inline-flex items-center justify-between gap-1.5 rounded-full font-semibold bg-[var(--paper-surface,#fbf8f1)]/95 dark:bg-[#1c1917]/95 text-stone-700 dark:text-stone-200 border border-[var(--paper-border,rgba(162,142,112,0.45))] hover:border-sky-500/70 dark:hover:border-sky-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 transition-colors cursor-pointer shadow-sm ${l?"px-2.5 py-0.5 text-[11px] max-w-[195px]":"px-3 py-1 text-xs max-w-[220px]"}`,children:[e.jsx("span",{className:"truncate",children:y}),e.jsx(Mt,{className:`w-3.5 h-3.5 shrink-0 text-stone-500 dark:text-stone-400 transition-transform duration-150 ${m?"rotate-180":""}`,"aria-hidden":"true"})]}),m&&e.jsx("ul",{role:"listbox","aria-label":"章节列表",className:"absolute right-0 mt-1.5 z-40 w-64 max-h-72 overflow-y-auto overscroll-contain rounded-xl bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#1b1916] border border-[var(--paper-border,rgba(162,142,112,0.45))] shadow-xl p-1.5 space-y-0.5",children:_.map((X,B)=>{const N=X.id===a,g=B===c;return e.jsxs("li",{role:"option","aria-selected":N,onMouseEnter:()=>b(B),onClick:()=>{r(X.id),p(!1)},className:`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${N?"bg-sky-500/12 dark:bg-sky-500/20 text-sky-800 dark:text-sky-200 font-bold":g?"bg-stone-200/60 dark:bg-stone-800/80 text-stone-900 dark:text-stone-100":"text-stone-700 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-stone-800/60"}`,children:[e.jsx("span",{className:`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${N?"bg-sky-600/15 text-sky-700 dark:text-sky-300":"bg-stone-200/70 dark:bg-stone-800 text-stone-500 dark:text-stone-400"}`,children:X.badge}),e.jsx("span",{className:"flex-1 truncate",children:X.label}),N&&e.jsx(rt,{className:"w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0","aria-hidden":"true"})]},X.id??"all")})})]})};function Vt(t){return t.replace(/\s*[（(][^()（）]*(?:讲义|课件|p|P|真题|复习|EViews|第\d+周)[^()（）]*[）)]\s*$/,"").trim()}const Rt={},Et={},Yr={},Fr={},Mr={},Dr={},Or={},Wr={};function Ut(t,a){const[r,l]=i.useState(""),d=i.useRef(t),m=i.useRef(a);return i.useEffect(()=>{const p=d.current,c=m.current;if(d.current=t,m.current=a,p===t&&c===a)return;if(a>c)l("book-turn-next");else if(a<c)l("book-turn-prev");else{l("");return}const b=window.setTimeout(()=>{l("")},320);return()=>{window.clearTimeout(b)}},[t,a]),r}const mr=({questions:t,currentIndex:a,onPrev:r,onNext:l,onJumpToIndex:d,memorizedList:m,starredList:p,onToggleMemorized:c,onToggleStar:b,activeFilter:k="all",onSelectFilter:_,totalCount:j,memorizedCount:y,starredCount:T,chapters:X=[],selectedChapterId:B=null,onSelectChapter:N,onOpenHandbook:g})=>{const[V,I]=i.useState(!0),[v,C]=i.useState(!1),$=Math.min(Math.max(0,a),Math.max(0,t.length-1)),n=t[$]||t[0],w=Ut((n==null?void 0:n.id)??0,$),h=()=>{if(!n)return;const O=`【第 ${n.id} 题】${n.title} (${n.points}点)

${n.content}`;navigator.clipboard.writeText(O),C(!0),setTimeout(()=>C(!1),2e3)};i.useEffect(()=>{const O=M=>{["INPUT","TEXTAREA","SELECT"].includes(M.target.tagName)||(M.code==="Space"?(M.preventDefault(),I(q=>!q)):M.key==="j"||M.key==="J"||M.key==="ArrowLeft"?(M.preventDefault(),r()):M.key==="k"||M.key==="K"||M.key==="ArrowRight"?(M.preventDefault(),l()):M.key==="m"||M.key==="M"?n&&(M.preventDefault(),c(n.id)):(M.key==="s"||M.key==="S")&&n&&(M.preventDefault(),b(n.id)))};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[r,l,n,c,b]);const o=j??t.length,s=y??m.length,f=Math.max(0,o-s),x=T??p.length,Y=_||N?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-1",children:[_&&e.jsx("div",{role:"group","aria-label":"背诵题筛选",className:"flex flex-wrap items-center gap-1.5",children:[{key:"all",label:"全部",count:o},{key:"unmemorized",label:"未背",count:f},{key:"memorized",label:"已背",count:s},{key:"starred",label:"收藏",count:x}].map(O=>{const M=k===O.key;return e.jsxs("button",{type:"button",onClick:()=>_(O.key),"aria-pressed":M,className:`px-3 py-1 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${M?"bg-sky-600 text-white border-sky-700":"bg-transparent text-stone-600 dark:text-stone-400 border-stone-300/80 dark:border-stone-700/80 hover:border-sky-400 dark:hover:border-sky-600 hover:text-sky-700 dark:hover:text-sky-300"}`,children:[e.jsx("span",{children:O.label}),e.jsx("span",{className:`tabular-nums text-[11px] ${M?"text-sky-100":"text-stone-400 dark:text-stone-500"}`,children:O.count})]},O.key)})}),N&&X.length>0&&e.jsx(qt,{chapters:X,selectedChapterId:B,onSelectChapter:N,className:"ml-auto"})]}):null;if(!n)return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100vh-4rem)]",children:[Y,e.jsx("div",{className:"book-stage mt-1 mb-6 flex flex-col items-center justify-center",children:e.jsxs("div",{className:"book-page w-full max-w-2xl p-10 text-center flex flex-col items-center text-stone-600 dark:text-stone-400",children:[e.jsx(_t,{className:"w-12 h-12 mb-3 text-stone-300 dark:text-stone-600"}),e.jsx("p",{className:"text-base font-medium mb-3",children:"未找到符合条件的背诵题"}),_&&e.jsx("button",{type:"button",onClick:()=>_("all"),className:"px-4 py-1.5 rounded-md text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer",children:"查看全部"})]})})]});const S=m.includes(n.id),A=p.includes(n.id),P=t.map(O=>O.id);return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-2.5 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100vh-4rem)] select-text",children:[e.jsx(Bt,{currentIndex:$,totalFiltered:t.length,onPrev:r,onNext:l,onJumpToIndex:d,allItemIds:P,completedItemIds:m,starredItemIds:p,isMemorized:S,onToggleMemorized:()=>c(n.id),actionLabel:"背会",isStarred:A,onToggleStar:()=>b(n.id),revealed:V,onToggleRevealed:()=>I(O=>!O),toggleLabel:"遮挡",onCopy:h,isCopied:v,modeBadge:"全书速记"}),Y,e.jsx("div",{className:"book-stage mt-1 mb-6",children:e.jsxs("article",{className:`book-page ${w} p-4 sm:p-9 lg:px-11 lg:py-9`,children:[e.jsxs("div",{className:"book-marginalia flex flex-wrap items-center justify-between gap-2.5 pb-3 text-[0.82em] text-stone-600 dark:text-stone-400",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("span",{className:"font-bold text-stone-800 dark:text-stone-200",children:n.chapterTitle}),n.isCore&&e.jsxs("span",{className:"inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400",children:[e.jsx(Ba,{className:"w-3.5 h-3.5"}),"核心必背"]})]}),e.jsx("div",{className:"font-medium text-stone-600 dark:text-stone-400",children:n.sectionTitle})]}),e.jsxs("h2",{className:"py-4 text-[1.24em] font-bold leading-relaxed text-slate-900 dark:text-white",children:[e.jsxs("span",{className:"font-mono font-bold mr-1.5 text-slate-900 dark:text-white",children:[n.id,"."]}),e.jsx("span",{children:Vt(n.title)}),Rt[n.id]&&e.jsxs("span",{className:"font-mono text-[0.78em] font-semibold text-stone-600 dark:text-stone-400 ml-1",children:["（",Rt[n.id],"）"]})]}),e.jsx("hr",{className:"book-divider-double my-3"}),e.jsx("div",{className:"pt-2",children:e.jsx(ft,{content:n.content,keywords:n.keywords,maskHeadings:V})}),g&&e.jsxs("div",{className:"flex items-center justify-between gap-2 pt-4 mt-6 border-t border-dashed border-stone-300/70 dark:border-stone-700/70",children:[e.jsx("span",{className:"text-xs text-stone-500 dark:text-stone-400",children:n.chapterTitle}),e.jsxs("button",{type:"button",onClick:()=>g(`ch${n.chapterId}`),title:`直达讲义第 ${n.chapterId} 章`,className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-teal-700 dark:text-teal-300 border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 transition-colors cursor-pointer shrink-0",children:[e.jsx(ot,{className:"w-3 h-3","aria-hidden":"true"}),e.jsx("span",{children:"直达讲义"})]})]})]})})]})},hr=({questions:t,currentIndex:a,onPrev:r,onNext:l,onJumpToIndex:d,completedList:m,onToggleCompleted:p,starredList:c=[],onToggleStar:b=()=>{},activeFilter:k="all",onSelectFilter:_,totalCount:j,completedCount:y,starredCount:T,chapters:X=[],selectedChapterId:B=null,onSelectChapter:N,onOpenHandbook:g})=>{const[V,I]=i.useState(!1),[v,C]=i.useState(!1),[$,n]=i.useState(!1),w=Math.min(Math.max(0,a),Math.max(0,t.length-1)),h=t[w]||t[0],o=Ut((h==null?void 0:h.id)??0,w),s=()=>{if(!h)return;const q=`【第 ${h.chapterId} 章 · 第 ${h.id} 题】${h.question}

参考答案：
${h.answer}`;navigator.clipboard.writeText(q),n(!0),setTimeout(()=>n(!1),2e3)};i.useEffect(()=>{const q=L=>{["INPUT","TEXTAREA","SELECT"].includes(L.target.tagName)||(L.code==="Space"?(L.preventDefault(),I(R=>!R)):L.key==="j"||L.key==="J"||L.key==="ArrowLeft"?(L.preventDefault(),r()):L.key==="k"||L.key==="K"||L.key==="ArrowRight"?(L.preventDefault(),l()):(L.key==="m"||L.key==="M")&&h&&(L.preventDefault(),p(h.id)))};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[r,l,h,p]);const f=j??t.length,x=y??m.length,Y=Math.max(0,f-x),S=T??c.length,A=_||N?e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-1",children:[_&&e.jsx("div",{role:"group","aria-label":"作业题筛选",className:"flex flex-wrap items-center gap-1.5",children:[{key:"all",label:"全部",count:f},{key:"uncompleted",label:"未做",count:Y},{key:"completed",label:"已做",count:x},{key:"starred",label:"收藏",count:S}].map(q=>{const L=k===q.key;return e.jsxs("button",{type:"button",onClick:()=>_(q.key),"aria-pressed":L,className:`px-3 py-1 rounded-full text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${L?"bg-sky-600 text-white border-sky-700":"bg-transparent text-stone-600 dark:text-stone-400 border-stone-300/80 dark:border-stone-700/80 hover:border-sky-400 dark:hover:border-sky-600 hover:text-sky-700 dark:hover:text-sky-300"}`,children:[e.jsx("span",{children:q.label}),e.jsx("span",{className:`tabular-nums text-[11px] ${L?"text-sky-100":"text-stone-400 dark:text-stone-500"}`,children:q.count})]},q.key)})}),N&&X.length>0&&e.jsx(qt,{chapters:X,selectedChapterId:B,onSelectChapter:N,className:"ml-auto"})]}):null;if(!h)return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100vh-4rem)]",children:[A,e.jsx("div",{className:"book-stage mt-1 mb-6 flex flex-col items-center justify-center",children:e.jsxs("div",{className:"book-page w-full max-w-2xl p-10 text-center flex flex-col items-center text-stone-600 dark:text-stone-400",children:[e.jsx(_t,{className:"w-12 h-12 mb-3 text-stone-300 dark:text-stone-600"}),e.jsx("p",{className:"text-base font-medium mb-3",children:"当前章节暂无作业题"}),_&&e.jsx("button",{type:"button",onClick:()=>_("all"),className:"px-4 py-1.5 rounded-md text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer",children:"查看全部"})]})})]});const P=m.includes(h.id),O=c.includes(h.id),M=t.map(q=>q.id);return e.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3 p-2.5 sm:p-5 lg:p-6 overflow-y-auto max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100vh-4rem)] select-text",children:[e.jsx(Bt,{currentIndex:w,totalFiltered:t.length,onPrev:r,onNext:l,onJumpToIndex:d,allItemIds:M,completedItemIds:m,starredItemIds:c,isMemorized:P,onToggleMemorized:()=>p(h.id),actionLabel:"已做",isStarred:O,onToggleStar:()=>b(h.id),revealed:!V,onToggleRevealed:()=>I(q=>!q),toggleLabel:"答案",onCopy:s,isCopied:$,modeBadge:"平时作业本"}),A,e.jsx("div",{className:"book-stage mt-1 mb-6",children:e.jsxs("article",{className:`book-page ${o} p-4 sm:p-9 lg:px-11 lg:py-9`,children:[e.jsx("div",{className:"book-marginalia flex flex-wrap items-center justify-between gap-2.5 pb-3 text-[0.82em] text-stone-600 dark:text-stone-400",children:e.jsx("span",{className:"font-bold text-stone-800 dark:text-stone-200",children:h.chapterTitle||"计量经济学"})}),e.jsxs("h2",{className:"py-4 text-[1.24em] font-bold leading-relaxed text-slate-900 dark:text-white",children:[e.jsxs("span",{className:"font-mono font-bold mr-1.5 text-slate-900 dark:text-white",children:[h.id,"."]}),e.jsx(nr,{text:Vt(h.question)}),Et[h.id]&&e.jsxs("span",{className:"font-mono text-[0.78em] font-semibold text-stone-600 dark:text-stone-400 ml-1",children:["（",Et[h.id],"）"]})]}),e.jsx("hr",{className:"book-divider-double my-3"}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3",children:[e.jsx("span",{className:"text-xs font-bold text-stone-600 dark:text-stone-400 tracking-wider",children:"参考解析"}),e.jsx("button",{type:"button",onClick:()=>C(q=>!q),"aria-label":v?"显露关键词":"挖空遮挡","aria-pressed":v,className:`w-8 h-8 rounded-lg border transition-colors flex items-center justify-center cursor-pointer ${v?"bg-rose-500 text-white border-rose-600":"bg-transparent text-stone-600 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:text-rose-500 hover:border-rose-400"}`,children:v?e.jsx(Ot,{className:"w-4 h-4","aria-hidden":"true"}):e.jsx(Dt,{className:"w-4 h-4","aria-hidden":"true"})})]}),e.jsx(ft,{content:h.answer,keywords:h.keywords,maskKeywords:v,maskHeadings:V})]}),g&&e.jsxs("div",{className:"flex items-center justify-between gap-2 pt-4 mt-6 border-t border-dashed border-stone-300/70 dark:border-stone-700/70",children:[e.jsx("span",{className:"text-xs text-stone-500 dark:text-stone-400",children:h.chapterTitle||"计量经济学"}),e.jsxs("button",{type:"button",onClick:()=>g(`ch${h.chapterId}`),title:`直达讲义第 ${h.chapterId} 章`,className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-teal-700 dark:text-teal-300 border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 transition-colors cursor-pointer shrink-0",children:[e.jsx(ot,{className:"w-3 h-3","aria-hidden":"true"}),e.jsx("span",{children:"直达讲义"})]})]})]})})]})},ur="https://dweet.cc/dweet/for/",pr="https://dweet.cc/get/latest/dweet/for/",br="econ_v1:",pt="ECON:",_r=12e3;function ge(){return typeof localStorage<"u"&&typeof localStorage.getItem=="function"}const fr=t=>{const a=new TextEncoder().encode(t),r=[];for(let b=0;b<a.length;b++)r[b>>2]=(r[b>>2]||0)|a[b]<<24-b%4*8;const l=a.length*8;r[l>>5]=(r[l>>5]||0)|128<<24-l%32,r[(l+64>>9<<4)+15]=l;const d=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];let m=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];const p=(b,k)=>b>>>k|b<<32-k,c=new Array(64);for(let b=0;b<r.length;b+=16){for(let g=0;g<16;g++)c[g]=r[b+g]||0;for(let g=16;g<64;g++){const V=p(c[g-15],7)^p(c[g-15],18)^c[g-15]>>>3,I=p(c[g-2],17)^p(c[g-2],19)^c[g-2]>>>10;c[g]=c[g-16]+V+c[g-7]+I|0}let[k,_,j,y,T,X,B,N]=m;for(let g=0;g<64;g++){const V=p(T,6)^p(T,11)^p(T,25),I=T&X^~T&B,v=N+V+I+d[g]+c[g]|0,C=p(k,2)^p(k,13)^p(k,22),$=k&_^k&j^_&j,n=C+$|0;N=B,B=X,X=T,T=y+v|0,y=j,j=_,_=k,k=v+n|0}m=m.map((g,V)=>g+[k,_,j,y,T,X,B,N][V]|0)}return m.map(b=>(b>>>0).toString(16).padStart(8,"0")).join("")};function xr(t){let a="";for(let l=0;l<t.length;l++)a+=String.fromCharCode(t[l]);return(typeof btoa=="function"?btoa(a):"").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function gr(t){const a=t.replace(/-/g,"+").replace(/_/g,"/"),r=(4-a.length%4)%4,l=atob(a+"=".repeat(r)),d=new Uint8Array(l.length);for(let m=0;m<l.length;m++)d[m]=l.charCodeAt(m);return d}function F(t){return Array.isArray(t)?t.map(Number).filter(a=>Number.isFinite(a)):[]}function Ht(t){if(!t||typeof t!="object"||Array.isArray(t))return{};const a={};for(const[r,l]of Object.entries(t)){const d=Number(r);Number.isFinite(d)&&(l==="A"||l==="B"||l==="C"||l==="D")&&(a[d]=l)}return a}function Kt(t){if(!t||typeof t!="object"||Array.isArray(t))return{};const a={};for(const[r,l]of Object.entries(t)){const d=Number(r),m=Number(l);Number.isFinite(d)&&Number.isFinite(m)&&m>0&&(a[d]=Math.floor(m))}return a}function Gt(t){var l,d,m,p,c,b,k,_,j,y,T,X,B,N,g,V,I,v,C,$,n,w,h,o;const a={};(l=t.memorized)!=null&&l.length&&(a.m=t.memorized),(d=t.starred)!=null&&d.length&&(a.s=t.starred),(m=t.homeworkCompleted)!=null&&m.length&&(a.h=t.homeworkCompleted),(p=t.termMemorized)!=null&&p.length&&(a.tm=t.termMemorized),(c=t.termStarred)!=null&&c.length&&(a.ts=t.termStarred),(b=t.choiceMemorized)!=null&&b.length&&(a.cm=t.choiceMemorized),(k=t.choiceStarred)!=null&&k.length&&(a.cs=t.choiceStarred),(_=t.calcMemorized)!=null&&_.length&&(a.km=t.calcMemorized),(j=t.calcStarred)!=null&&j.length&&(a.ks=t.calcStarred),(y=t.tfMemorized)!=null&&y.length&&(a.tfm=t.tfMemorized),(T=t.tfStarred)!=null&&T.length&&(a.tfs=t.tfStarred),(X=t.fillMemorized)!=null&&X.length&&(a.fm=t.fillMemorized),(B=t.fillStarred)!=null&&B.length&&(a.fs=t.fillStarred),(N=t.shortMemorized)!=null&&N.length&&(a.sm=t.shortMemorized),(g=t.shortStarred)!=null&&g.length&&(a.ss=t.shortStarred),(V=t.essayMemorized)!=null&&V.length&&(a.em=t.essayMemorized),(I=t.essayStarred)!=null&&I.length&&(a.es=t.essayStarred),t.practiceChoiceAnswers&&Object.keys(t.practiceChoiceAnswers).length>0&&(a.pa=t.practiceChoiceAnswers),t.practiceChoiceWrongCounts&&Object.keys(t.practiceChoiceWrongCounts).length>0&&(a.pw=t.practiceChoiceWrongCounts);const r=t.practiceAttempted;if(r){const s={};(v=r.terms)!=null&&v.length&&(s.t=r.terms),(C=r.fill)!=null&&C.length&&(s.f=r.fill),($=r.choice)!=null&&$.length&&(s.c=r.choice),(n=r.calc)!=null&&n.length&&(s.k=r.calc),(w=r.short)!=null&&w.length&&(s.s=r.short),(h=r.essay)!=null&&h.length&&(s.e=r.essay),Object.keys(s).length>0&&(a.at=s)}return(o=t.examHistory)!=null&&o.length&&(a.eh=t.examHistory),a}function Sr(t){const a=t.at&&typeof t.at=="object"?t.at:{};return{memorized:F(t.m),starred:F(t.s),homeworkCompleted:F(t.h),termMemorized:F(t.tm),termStarred:F(t.ts),choiceMemorized:F(t.cm),choiceStarred:F(t.cs),calcMemorized:F(t.km),calcStarred:F(t.ks),tfMemorized:F(t.tfm),tfStarred:F(t.tfs),fillMemorized:F(t.fm),fillStarred:F(t.fs),shortMemorized:F(t.sm),shortStarred:F(t.ss),essayMemorized:F(t.em),essayStarred:F(t.es),practiceChoiceAnswers:Ht(t.pa),practiceChoiceWrongCounts:Kt(t.pw),practiceAttempted:{terms:F(a.t),fill:F(a.f),choice:F(a.c),calc:F(a.k),short:F(a.s),essay:F(a.e)},examHistory:Array.isArray(t.eh)?t.eh:[]}}function kr(t){const a=t.practiceAttempted;return{memorized:F(t.memorized),starred:F(t.starred),homeworkCompleted:F(t.homeworkCompleted),termMemorized:F(t.termMemorized),termStarred:F(t.termStarred),choiceMemorized:F(t.choiceMemorized),choiceStarred:F(t.choiceStarred),calcMemorized:F(t.calcMemorized),calcStarred:F(t.calcStarred),tfMemorized:F(t.tfMemorized),tfStarred:F(t.tfStarred),fillMemorized:F(t.fillMemorized),fillStarred:F(t.fillStarred),shortMemorized:F(t.shortMemorized),shortStarred:F(t.shortStarred),essayMemorized:F(t.essayMemorized),essayStarred:F(t.essayStarred),practiceChoiceAnswers:Ht(t.practiceChoiceAnswers),practiceChoiceWrongCounts:Kt(t.practiceChoiceWrongCounts),practiceAttempted:{terms:F(a==null?void 0:a.terms),fill:F(a==null?void 0:a.fill),choice:F(a==null?void 0:a.choice),calc:F(a==null?void 0:a.calc),short:F(a==null?void 0:a.short),essay:F(a==null?void 0:a.essay)},examHistory:Array.isArray(t.examHistory)?t.examHistory:[]}}function mt(t){const a=JSON.stringify(Gt(t)),r=new TextEncoder().encode(a);return`${pt}${xr(r)}`}function Tt(t){const a=(t||"").trim();if(!a)return null;try{if(a.startsWith(pt)){const r=a.slice(pt.length).trim(),l=gr(r),d=new TextDecoder().decode(l),m=JSON.parse(d);return!m||typeof m!="object"||Array.isArray(m)?null:Sr(m)}if(a.startsWith("{")){const r=JSON.parse(a);if(!r||typeof r!="object"||Array.isArray(r))return null;const l=r.data??r;return!l||typeof l!="object"||Array.isArray(l)?null:kr(l)}return null}catch{return null}}function Oe(t){return JSON.stringify(Gt(t))}async function Nt(t,a){const r=new AbortController,l=setTimeout(()=>r.abort(),_r);try{return await fetch(t,{...a,signal:r.signal})}finally{clearTimeout(l)}}function Lt(t,a){if(t&&typeof t=="object"){const r=t;if(r.name==="AbortError")return"连接云端超时，请稍后重试";if(r.message)return r.message}return a}class yr{constructor(){me(this,"accountKey","econ_sync_account");me(this,"autoSyncKey","econ_auto_sync_enabled");me(this,"lastSyncedKey","econ_last_synced_time");me(this,"channel",null);me(this,"debounceTimer",null);me(this,"listeners",new Set);me(this,"isSyncing",!1);me(this,"lastSyncedDigest","");me(this,"onExternalUpdate",null);if(typeof window<"u"&&"BroadcastChannel"in window)try{this.channel=new BroadcastChannel("econ_study_sync_channel"),this.channel.onmessage=a=>{var r,l,d;if(((r=a.data)==null?void 0:r.type)==="STATE_UPDATE"&&((l=a.data)!=null&&l.state)){const m=a.data.state;this.lastSyncedDigest=Oe(m),(d=this.onExternalUpdate)==null||d.call(this,m),this.emitStatus("已与同设备其他标签页同步")}}}catch(a){console.warn("BroadcastChannel error",a)}}registerExternalUpdateHandler(a){this.onExternalUpdate=a}subscribe(a){return this.listeners.add(a),a(this.getStatus()),()=>this.listeners.delete(a)}getCloudKey(a){const r=a.trim().toLowerCase();return`econ_v1_${fr(br+r).slice(0,28)}`}getAccount(){return ge()?(localStorage.getItem(this.accountKey)||"").trim():""}setAccount(a,r=!1){const l=a.trim();ge()&&(l?(localStorage.setItem(this.accountKey,l),r&&localStorage.setItem(this.autoSyncKey,"true")):(localStorage.removeItem(this.accountKey),localStorage.removeItem(this.lastSyncedKey))),this.emitStatus()}clearAccount(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),ge()&&(localStorage.removeItem(this.accountKey),localStorage.removeItem(this.lastSyncedKey)),this.lastSyncedDigest="",this.emitStatus("已退出账号")}isAutoSyncEnabled(){return ge()?localStorage.getItem(this.autoSyncKey)!=="false":!0}setAutoSyncEnabled(a){ge()&&localStorage.setItem(this.autoSyncKey,a?"true":"false"),this.emitStatus(a?"自动同步已开启":"自动同步已暂停")}getLastSyncedAt(){if(!ge())return null;const a=localStorage.getItem(this.lastSyncedKey);return a?parseInt(a,10):null}setLastSyncedAt(a){ge()&&localStorage.setItem(this.lastSyncedKey,a.toString())}getStatus(a){const r=this.getAccount(),l=this.isAutoSyncEnabled(),d=a||(this.isSyncing?"正在同步中...":r?l?`自动同步已开启 (${r})`:`已填账号 (${r})，可手动同步`:"输入账号即可开启多端同步");return{account:r,autoSyncEnabled:l,isSyncing:this.isSyncing,lastSyncedAt:this.getLastSyncedAt(),statusText:d}}emitStatus(a){const r=this.getStatus(a);this.listeners.forEach(l=>l(r))}markSyncedDigest(a){this.lastSyncedDigest=Oe(a)}triggerAutoSync(a){const r=this.getAccount();!r||!this.isAutoSyncEnabled()||Oe(a)===this.lastSyncedDigest||(this.debounceTimer&&clearTimeout(this.debounceTimer),this.debounceTimer=setTimeout(()=>{this.backupToCloud(r,a,!1).catch(d=>console.warn("Auto sync fail",d))},2e3))}broadcastLocalChange(a){var r;try{(r=this.channel)==null||r.postMessage({type:"STATE_UPDATE",state:a})}catch(l){console.warn("Broadcast error",l)}}async backupToCloud(a,r,l=!0){var p,c;const d=a.trim();if(!d)return{ok:!1,error:"请先输入自定义备考账号（如：zsz）"};this.setAccount(d,!0);const m=Oe(r);if(!l&&m===this.lastSyncedDigest)return{ok:!0,updatedAt:this.getLastSyncedAt()||Date.now()};this.isSyncing=!0,this.emitStatus("正在备份到云端...");try{const b=this.getCloudKey(d),k=mt(r),_=Date.now(),j=new URLSearchParams({v:"3",ts:String(_),p:k}),y=await Nt(`${ur}${b}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:j.toString()});if(!y.ok)throw new Error(`HTTP ${y.status}`);const T=await y.json();if((T==null?void 0:T.this)!=="succeeded"||((c=(p=T==null?void 0:T.with)==null?void 0:p.content)==null?void 0:c.p)!==k)throw new Error("云端写入校验失败，数据未保存");return this.lastSyncedDigest=m,this.setLastSyncedAt(_),this.isSyncing=!1,this.emitStatus(`已备份到云端 (${d})`),{ok:!0,updatedAt:_}}catch(b){this.isSyncing=!1;const k=Lt(b,"网络请求失败");return this.emitStatus(`备份失败: ${k}`),{ok:!1,error:k}}}async syncFromCloud(a){var l;const r=a.trim();if(!r)return{ok:!1,error:"请先输入自定义备考账号（如：zsz）"};this.setAccount(r,!0),this.isSyncing=!0,this.emitStatus("正在从云端同步...");try{const d=this.getCloudKey(r),m=await Nt(`${pr}${d}?_t=${Date.now()}`,{method:"GET",cache:"no-store"});if(!m.ok)throw new Error(`HTTP ${m.status}`);const p=await m.json();if((p==null?void 0:p.this)==="failed"||!Array.isArray(p==null?void 0:p.with)||p.with.length===0)return this.isSyncing=!1,this.emitStatus(`云端暂无「${r}」的备份`),{ok:!0,found:!1};const c=(l=p.with[0])==null?void 0:l.content,b=typeof(c==null?void 0:c.p)=="string"?Tt(c.p):null;if(!b)return this.isSyncing=!1,this.emitStatus("云端数据格式无法识别"),{ok:!1,error:"云端数据格式无法识别"};const k=Number(c==null?void 0:c.ts)||Date.now();return this.lastSyncedDigest=Oe(b),this.setLastSyncedAt(k),this.isSyncing=!1,this.emitStatus(`已从云端同步 (${r})`),{ok:!0,found:!0,state:b,updatedAt:k}}catch(d){this.isSyncing=!1;const m=Lt(d,"拉取失败");return this.emitStatus(`同步失败: ${m}`),{ok:!1,error:m}}}pushToCloud(a,r=!1){return this.backupToCloud(this.getAccount(),a,r)}pullFromCloud(a){return this.syncFromCloud(a??this.getAccount())}generateMobileDirectUrl(a,r){const l=(r??this.getAccount()).trim()||"guest",d=typeof window<"u"?window.location.origin+window.location.pathname:"https://coolzs77.github.io/econometrics-study-console/",m=mt(a);let p=`${d}?account=${encodeURIComponent(l)}&p=${encodeURIComponent(m)}`;if(p.length>2e3){const c=mt({...a,examHistory:[]});p=`${d}?account=${encodeURIComponent(l)}&p=${encodeURIComponent(c)}`}return p.length>2e3&&(p=`${d}?account=${encodeURIComponent(l)}&sync=pull`),p}checkUrlParamsOnStartup(a){if(typeof window>"u")return null;try{const r=new URLSearchParams(window.location.search),l=(r.get("account")||r.get("syncId")||"").trim(),d=r.get("p")||r.get("syncCode"),m=r.get("sync")==="pull",p=()=>{try{window.history.replaceState({},document.title,window.location.pathname+window.location.hash)}catch{}};if(l&&this.setAccount(l,!0),d){const c=Tt(d);return c&&(this.markSyncedDigest(c),a(c),this.setLastSyncedAt(Date.now()),this.emitStatus("已通过直达链接恢复进度")),p(),l||null}return l&&m&&this.syncFromCloud(l).then(c=>{c.ok&&c.found&&c.state&&a(c.state),p()}),l||null}catch{return null}}}const ye=new yr,At="econ_study_console_v1",at={memorized:[],starred:[],homeworkCompleted:[],termMemorized:[],termStarred:[],choiceMemorized:[],choiceStarred:[],calcMemorized:[],calcStarred:[],fillMemorized:[],fillStarred:[],shortMemorized:[],shortStarred:[],essayMemorized:[],essayStarred:[],practiceChoiceAnswers:{},practiceChoiceWrongCounts:{},practiceAttempted:{terms:[],fill:[],choice:[],calc:[],short:[],essay:[]},examHistory:[]};function bt(t){return{terms:Array.isArray(t==null?void 0:t.terms)?t.terms:[],fill:Array.isArray(t==null?void 0:t.fill)?t.fill:[],choice:Array.isArray(t==null?void 0:t.choice)?t.choice:[],calc:Array.isArray(t==null?void 0:t.calc)?t.calc:[],short:Array.isArray(t==null?void 0:t.short)?t.short:[],essay:Array.isArray(t==null?void 0:t.essay)?t.essay:[]}}function $r(t){if(!t||typeof t!="object"||Array.isArray(t))return{};const a={};for(const[r,l]of Object.entries(t)){const d=Number(r);Number.isFinite(d)&&(l==="A"||l==="B"||l==="C"||l==="D")&&(a[d]=l)}return a}function wr(t){if(!t||typeof t!="object"||Array.isArray(t))return{};const a={};for(const[r,l]of Object.entries(t)){const d=Number(r),m=Number(l);Number.isFinite(d)&&Number.isFinite(m)&&m>0&&(a[d]=Math.floor(m))}return a}function ht(t){return t?{memorized:Array.isArray(t.memorized)?t.memorized:[],starred:Array.isArray(t.starred)?t.starred:[],homeworkCompleted:Array.isArray(t.homeworkCompleted)?t.homeworkCompleted:[],termMemorized:Array.isArray(t.termMemorized)?t.termMemorized:[],termStarred:Array.isArray(t.termStarred)?t.termStarred:[],choiceMemorized:Array.isArray(t.choiceMemorized)?t.choiceMemorized:[],choiceStarred:Array.isArray(t.choiceStarred)?t.choiceStarred:[],calcMemorized:Array.isArray(t.calcMemorized)?t.calcMemorized:[],calcStarred:Array.isArray(t.calcStarred)?t.calcStarred:[],fillMemorized:Array.isArray(t.fillMemorized)?t.fillMemorized:[],fillStarred:Array.isArray(t.fillStarred)?t.fillStarred:[],shortMemorized:Array.isArray(t.shortMemorized)?t.shortMemorized:[],shortStarred:Array.isArray(t.shortStarred)?t.shortStarred:[],essayMemorized:Array.isArray(t.essayMemorized)?t.essayMemorized:[],essayStarred:Array.isArray(t.essayStarred)?t.essayStarred:[],practiceChoiceAnswers:$r(t.practiceChoiceAnswers),practiceChoiceWrongCounts:wr(t.practiceChoiceWrongCounts),practiceAttempted:bt(t.practiceAttempted),examHistory:Array.isArray(t.examHistory)?t.examHistory:[]}:at}function Cr(){const[t,a]=i.useState(()=>{try{if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return at;const o=localStorage.getItem(At);if(o)return ht(JSON.parse(o))}catch(o){console.error("Failed to load study state:",o)}return at}),r=i.useRef(!1);i.useEffect(()=>{try{if(typeof localStorage<"u"&&typeof localStorage.setItem=="function"&&localStorage.setItem(At,JSON.stringify(t)),!r.current){r.current=!0,ye.markSyncedDigest(t);return}ye.triggerAutoSync(t),ye.broadcastLocalChange(t)}catch(o){console.error("Failed to persist study state:",o)}},[t]),i.useEffect(()=>{ye.registerExternalUpdateHandler(o=>{a(s=>{const f=ht({...s,...o});return ye.markSyncedDigest(f),f})})},[]);const l=i.useCallback(o=>{a(s=>{const f=s.memorized.includes(o);return{...s,memorized:f?s.memorized.filter(x=>x!==o):[...s.memorized,o]}})},[]),d=i.useCallback(o=>{a(s=>{const f=s.starred.includes(o);return{...s,starred:f?s.starred.filter(x=>x!==o):[...s.starred,o]}})},[]),m=i.useCallback(o=>{a(s=>{const f=s.homeworkCompleted.includes(o);return{...s,homeworkCompleted:f?s.homeworkCompleted.filter(x=>x!==o):[...s.homeworkCompleted,o]}})},[]),p=i.useCallback(o=>{a(s=>{const f=s.termMemorized.includes(o);return{...s,termMemorized:f?s.termMemorized.filter(x=>x!==o):[...s.termMemorized,o]}})},[]),c=i.useCallback((o,s)=>{a(f=>{const x=Array.isArray(f[o])?f[o]:[],Y=x.includes(s);return{...f,[o]:Y?x.filter(S=>S!==s):[...x,s]}})},[]),b=i.useCallback(o=>c("termStarred",o),[c]),k=i.useCallback(o=>c("choiceMemorized",o),[c]),_=i.useCallback(o=>c("choiceStarred",o),[c]),j=i.useCallback(o=>c("calcMemorized",o),[c]),y=i.useCallback(o=>c("calcStarred",o),[c]),T=i.useCallback(o=>c("fillMemorized",o),[c]),X=i.useCallback(o=>c("fillStarred",o),[c]),B=i.useCallback(o=>c("shortMemorized",o),[c]),N=i.useCallback(o=>c("shortStarred",o),[c]),g=i.useCallback(o=>c("essayMemorized",o),[c]),V=i.useCallback(o=>c("essayStarred",o),[c]),I=i.useCallback((o,s,f)=>{a(x=>{const Y=x.practiceChoiceAnswers||{},S=x.practiceChoiceWrongCounts||{},A=bt(x.practiceAttempted),P=A.choice||[],O=Array.isArray(x.choiceMemorized)?x.choiceMemorized:[],M=!f&&Y[o]!==s;return{...x,practiceChoiceAnswers:{...Y,[o]:s},practiceChoiceWrongCounts:M?{...S,[o]:(S[o]||0)+1}:S,practiceAttempted:{...A,choice:P.includes(o)?P:[...P,o]},choiceMemorized:f&&!O.includes(o)?[...O,o]:O}})},[]),v=i.useCallback(o=>{a(s=>{const f={...s.practiceChoiceAnswers||{}};return delete f[o],{...s,practiceChoiceAnswers:f}})},[]),C=i.useCallback(()=>{a(o=>({...o,practiceChoiceAnswers:{}}))},[]),$=i.useCallback((o,s)=>{a(f=>{const x=bt(f.practiceAttempted),Y=x[o]||[];return Y.includes(s)?f:{...f,practiceAttempted:{...x,[o]:[...Y,s]}}})},[]),n=i.useCallback(o=>{a(s=>({...s,examHistory:[o,...s.examHistory]}))},[]),w=i.useCallback(o=>{const s=ht(o);ye.markSyncedDigest(s),a(s)},[]),h=i.useCallback(()=>{a(at)},[]);return{state:t,toggleMemorized:l,toggleStarred:d,toggleHomeworkCompleted:m,toggleTermMemorized:p,toggleTermStarred:b,toggleChoiceMemorized:k,toggleChoiceStarred:_,toggleCalcMemorized:j,toggleCalcStarred:y,toggleFillMemorized:T,toggleFillStarred:X,toggleShortMemorized:B,toggleShortStarred:N,toggleEssayMemorized:g,toggleEssayStarred:V,setChoiceAnswer:I,clearChoiceAnswer:v,clearAllChoiceAnswers:C,markPracticeAttempted:$,addExamRecord:n,importState:w,resetAllProgress:h}}const et=[{id:1,title:"第一章 绪论",totalQuestions:6,totalPoints:20,sections:[{id:"1.1",title:"第一节 计量经济学概述与模型要素",questionCount:3,points:10},{id:"1.2",title:"第二节 变量、数据类型与建模步骤",questionCount:3,points:10}]},{id:2,title:"第二章 一元线性回归模型",totalQuestions:12,totalPoints:42,sections:[{id:"2.1",title:"第一节 总体回归、样本回归与古典假定",questionCount:4,points:14},{id:"2.2",title:"第二节 OLS 估计、BLUE 证明与拟合优度",questionCount:4,points:14},{id:"2.3",title:"第三节 显著性检验、置信区间与预测",questionCount:4,points:14}]},{id:3,title:"第三章 多元线性回归模型",totalQuestions:9,totalPoints:32,sections:[{id:"3.1",title:"第一节 模型设定、矩阵 OLS 与自由度",questionCount:3,points:11},{id:"3.2",title:"第二节 调整可决系数、t/F 检验与受约束回归",questionCount:4,points:14},{id:"3.3",title:"第三节 多元回归预测与偏回归系数解释",questionCount:2,points:7}]},{id:4,title:"第四章 非线性回归模型的线性化",totalQuestions:5,totalPoints:18,sections:[{id:"4.1",title:"第一节 双对数、半对数、倒数与多项式模型",questionCount:3,points:11},{id:"4.2",title:"第二节 弹性/半弹性解释与拐点计算",questionCount:2,points:7}]},{id:5,title:"第五章 异方差性",totalQuestions:7,totalPoints:25,sections:[{id:"5.1",title:"第一节 异方差来源、后果与检验方法",questionCount:4,points:14},{id:"5.2",title:"第二节 WLS、FGLS 与 White 稳健标准误",questionCount:3,points:11}]},{id:6,title:"第六章 序列相关性（自相关）",totalQuestions:7,totalPoints:25,sections:[{id:"6.1",title:"第一节 自相关来源、后果与 DW/BG 检验",questionCount:4,points:14},{id:"6.2",title:"第二节 广义差分、C-O 迭代与 HAC 矫正",questionCount:3,points:11}]},{id:7,title:"第七章 多重共线性",totalQuestions:5,totalPoints:18,sections:[{id:"7.1",title:"第一节 产生原因、OLS 后果与 VIF 诊断",questionCount:3,points:11},{id:"7.2",title:"第二节 缓解与修正多重共线性的方法",questionCount:2,points:7}]},{id:8,title:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",totalQuestions:13,totalPoints:46,sections:[{id:"8.1",title:"第一节 随机解释变量、内生性与 IV/2SLS",questionCount:4,points:14},{id:"8.2",title:"第二节 滞后变量模型与 Koyck 变换",questionCount:3,points:11},{id:"8.3",title:"第三节 虚拟变量设定、陷阱与换基准组",questionCount:3,points:11},{id:"8.4",title:"第四节 时间变量、平稳性、单位根与伪回归",questionCount:3,points:10}]}],xt=[{id:1,chapterId:1,chapterTitle:"第一章 绪论",sectionId:"1.1",sectionTitle:"第一节 计量经济学概述与模型要素",title:"计量经济学的定义、“三位一体”与学科归属 (§1.1)",points:4,isCore:!0,keywords:["计量经济学","经济理论","数学方法","统计学推断","伪回归"],content:`- 根据第1章（§1.1），理解计量经济学必须抓住以下 4 个要点：	==4==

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
    $$\\operatorname{Var}(\\tilde{\\beta}_1) = \\sigma^2 \\sum (k_i + d_i)^2 = \\sigma^2 \\sum k_i^2 + \\sigma^2 \\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1)$$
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
    - $$Y_i = \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i \\iff \\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}$$

  - *（二）各矩阵与向量维度（易错必背）*
    - \\(\\mathbf{Y}\\)：\\(n \\times 1\\) 被解释变量列向量；\\(\\mathbf{u}\\)：\\(n \\times 1\\) 随机误差项列向量。
    - \\(\\mathbf{X}\\)：**\\(n \\times (k+1)\\)** **设计矩阵**（第 1 列全为 1，对应截距项！）；\\(\\boldsymbol{\\beta}\\)：\\((k+1) \\times 1\\) 参数向量。

  - *（三）新增核心假定——无完全多重共线性*
    - 要求 \\(\\operatorname{rank}(\\mathbf{X}) = k + 1 < n\\)（**满列秩**），确保 \\(\\mathbf{X}'\\mathbf{X}\\) 为可逆对称方阵。

  - *（四）偏回归系数的含义*
    - \\(\\beta_j\\) 表示在**其他解释变量保持不变**的条件下，\\(X_j\\) 每增加 1 单位，\\(Y\\) 的条件均值平均改变 \\(\\beta_j\\) 单位。`},{id:20,chapterId:3,chapterTitle:"第三章 多元线性回归模型",sectionId:"3.1",sectionTitle:"第一节 模型设定、矩阵 OLS 与自由度",title:"【必考证明】矩阵 OLS 估计量、无偏性与协方差矩阵 (§3.2)",points:4,isCore:!0,keywords:["矩阵OLS","协方差矩阵","无偏性","满列秩"],content:`- 根据第3章（§3.2），牢记两条矩阵求导规则：\\(\\frac{\\partial(\\mathbf{a}'\\boldsymbol{\\beta})}{\\partial\\boldsymbol{\\beta}} = \\mathbf{a}\\)、对称阵 \\(\\frac{\\partial(\\boldsymbol{\\beta}'\\mathbf{A}\\boldsymbol{\\beta})}{\\partial\\boldsymbol{\\beta}} = 2\\mathbf{A}\\boldsymbol{\\beta}\\)：	==4==

  - *（一）展开残差平方和*
    - 标量转置等于自身（\\(\\hat{\\boldsymbol{\\beta}}'\\mathbf{X}'\\mathbf{Y} = \\mathbf{Y}'\\mathbf{X}\\hat{\\boldsymbol{\\beta}}\\)）：
    $$\\mathbf{e}'\\mathbf{e} = (\\mathbf{Y}-\\mathbf{X}\\hat{\\boldsymbol{\\beta}})'(\\mathbf{Y}-\\mathbf{X}\\hat{\\boldsymbol{\\beta}}) = \\mathbf{Y}'\\mathbf{Y} - 2\\hat{\\boldsymbol{\\beta}}'\\mathbf{X}'\\mathbf{Y} + \\hat{\\boldsymbol{\\beta}}'\\mathbf{X}'\\mathbf{X}\\hat{\\boldsymbol{\\beta}}$$

  - *（二）求偏导解出矩阵 OLS 估计量*
    - $$\\frac{\\partial(\\mathbf{e}'\\mathbf{e})}{\\partial\\hat{\\boldsymbol{\\beta}}} = -2\\mathbf{X}'\\mathbf{Y} + 2\\mathbf{X}'\\mathbf{X}\\hat{\\boldsymbol{\\beta}} = \\mathbf{0} \\implies \\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'\\mathbf{Y}$$

  - *（三）无偏性证明*
    - 代入 \\(\\mathbf{Y}=\\mathbf{X}\\boldsymbol{\\beta}+\\mathbf{u}\\) 得 \\(\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{\\beta} + (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'\\mathbf{u}\\)，取条件期望得 \\(E(\\hat{\\boldsymbol{\\beta}}\\mid\\mathbf{X}) = \\boldsymbol{\\beta}\\)。

  - *（四）协方差矩阵（维度为 (k+1)×(k+1) 对称方阵）*
    - 由 \\(E(\\mathbf{u}\\mathbf{u}'\\mid\\mathbf{X})=\\sigma^2\\mathbf{I}_n\\)：
    $$\\operatorname{Cov}(\\hat{\\boldsymbol{\\beta}}\\mid\\mathbf{X}) = (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'(\\sigma^2\\mathbf{I}_n)\\mathbf{X}(\\mathbf{X}'\\mathbf{X})^{-1} = \\sigma^2(\\mathbf{X}'\\mathbf{X})^{-1}$$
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
    $$\\operatorname{Var}(u_i^*) = \\operatorname{Var}\\left(\\frac{u_i}{\\sigma_i}\\right) = \\frac{1}{\\sigma_i^2}\\operatorname{Var}(u_i) = \\frac{\\sigma_i^2}{\\sigma_i^2} = 1 = \\text{常数}$$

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
    - $$DW = \\frac{\\sum_{t=2}^n (e_t - e_{t-1})^2}{\\sum_{t=1}^n e_t^2} = \\frac{\\sum_{t=2}^n e_t^2 + \\sum_{t=2}^n e_{t-1}^2 - 2\\sum_{t=2}^n e_t e_{t-1}}{\\sum_{t=1}^n e_t^2}$$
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
    - $$(Y_t - \\rho Y_{t-1}) = \\beta_0(1 - \\rho) + \\beta_1(X_t - \\rho X_{t-1}) + \\underbrace{(u_t - \\rho u_{t-1})}_{v_t}$$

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
    $$\\operatorname{plim}_{n\\to\\infty} \\hat{\\beta}_1 = \\beta_1 + \\frac{\\operatorname{plim}\\left(\\frac{1}{n}\\sum x_i u_i\\right)}{\\operatorname{plim}\\left(\\frac{1}{n}\\sum x_i^2\\right)} = \\beta_1 + \\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)}$$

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
    $$\\hat{\\boldsymbol{\\beta}}_{IV} = (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'(\\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}) = \\boldsymbol{\\beta} + \\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{X}\\right)^{-1}\\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{u}\\right)$$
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
    - “先检平稳再回归，非平稳看协整；有协整谈长期均衡，无协整用差分建模。”`}];xt.length;xt.reduce((t,a)=>t+a.points,0);const Se=xt,$e=[{id:1,chapterId:1,chapterTitle:"第一章 绪论",question:"某研究组拟分析“2010–2023 年全国 31 个省份的人均研发投入对专利申请量的影响”。请判断：（1）该数据集属于哪一类样本数据？货币型研发投入应如何预处理？（2）请完整列出建立该计量经济学模型的四大步骤与四大检验体系。",points:4,keywords:["面板数据","可比性","经济意义检验","计量经济学检验"],answer:`- 根据第1章（§1.2），本题考察数据类型识别与经典建模闭环：	==4==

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
    - **模型预测检验**：检验样本外推预测误差，避免过拟合。`},{id:2,chapterId:2,chapterTitle:"第二章 一元线性回归模型",question:"【手算 OLS 作业】已知 5 个家庭的月收入 X（万元）与月消费 Y（万元）观测值：(1, 0.9)、(2, 1.5)、(3, 2.2)、(4, 2.7)、(5, 3.7)。请逐步手算：（1）均值与离差平方和/乘积和；（2）OLS 估计方程；（3）残差平方和 RSS、无偏方差估计 σ̂² 及可决系数 R²。",points:6,keywords:["普通最小二乘法","OLS","残差平方和","可决系数"],answer:`- 根据第2章（§2.3–§2.4），按“算均值 → 列离差 → 套公式”逐步手算：	==6==

  - *（一）计算均值与离差汇总*
    - \\(\\bar{X} = \\frac{1+2+3+4+5}{5} = 3\\)，\\(\\bar{Y} = \\frac{0.9+1.5+2.2+2.7+3.7}{5} = \\frac{11.0}{5} = 2.2\\)。
    - 离差 \\(x_i = X_i - 3\\)：\\(-2, -1, 0, 1, 2\\)，故 \\(\\sum x_i^2 = 4 + 1 + 0 + 1 + 4 = 10\\)。
    - 离差 \\(y_i = Y_i - 2.2\\)：\\(-1.3, -0.7, 0, 0.5, 1.5\\)。
    - 交叉乘积和：\\(\\sum x_i y_i = (-2)(-1.3) + (-1)(-0.7) + 0 + (1)(0.5) + (2)(1.5) = 2.6 + 0.7 + 0 + 0.5 + 3.0 = 6.8\\)。

  - *（二）求 OLS 参数与回归直线*
    - 斜率：$$\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{6.8}{10} = 0.68$$
    - 截距：$$\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X} = 2.2 - 0.68 \\times 3 = 0.16$$
    - 样本回归直线：\\(\\hat{Y}_i = 0.16 + 0.68 X_i\\)（边际消费倾向为 0.68，合理）。

  - *（三）求 TSS、ESS、RSS、σ̂² 与 R²*
    - 总平方和：\\(TSS = \\sum y_i^2 = 1.69 + 0.49 + 0 + 0.25 + 2.25 = 4.68\\)。
    - 回归平方和：\\(ESS = \\hat{\\beta}_1^2 \\sum x_i^2 = 0.68^2 \\times 10 = 4.624\\)。
    - **残差平方和**：\\(RSS = TSS - ESS = 4.68 - 4.624 = 0.056\\)。
    - 无偏误差方差：\\(\\hat{\\sigma}^2 = \\frac{RSS}{n - 2} = \\frac{0.056}{3} \\approx 0.0187\\)。
    - **可决系数**：$$R^2 = \\frac{ESS}{TSS} = \\frac{4.624}{4.68} \\approx 0.9880$$`},{id:3,chapterId:2,chapterTitle:"第二章 一元线性回归模型",question:"【必考证明作业】试在经典线性回归模型假定下，完整证明一元 OLS 斜率估计量 β̂₁ 是最佳线性无偏估计量（BLUE），并说明证明过程中每一步分别用到了哪条经典假定。",points:8,keywords:["高斯-马尔可夫定理","BLUE","零条件均值","同方差性","无自相关"],answer:`- 根据第2章（§2.3），引入确定性权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)（\\(\\sum k_i = 0,\\; \\sum k_i X_i = 1,\\; \\sum k_i^2 = \\frac{1}{\\sum x_i^2}\\)）：	==8==

  - *（一）线性性（用到：X 非随机、有变异性）*
    - \\(\\hat{\\beta}_1 = \\frac{\\sum x_i(Y_i - \\bar{Y})}{\\sum x_i^2} = \\sum k_i Y_i - \\bar{Y}\\sum k_i = \\sum k_i Y_i\\)，因 \\(k_i\\) 全为常数，故是 \\(Y_i\\) 的线性组合。

  - *（二）无偏性（用到：零条件均值 E(u|X)=0）*
    - 代入 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 得 \\(\\hat{\\beta}_1 = \\beta_0\\sum k_i + \\beta_1\\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i\\)。
    - 取条件期望：$$E(\\hat{\\beta}_1\\mid X) = \\beta_1 + \\sum k_i E(u_i\\mid X) = \\beta_1$$

  - *（三）方差公式（用到：同方差性 + 无自相关）*
    - 交叉项因无自相关归零，方差因同方差提出来：
    $$\\operatorname{Var}(\\hat{\\beta}_1\\mid X) = \\sum k_i^2 E(u_i^2\\mid X) + 2\\sum_{i<j} k_i k_j E(u_i u_j\\mid X) = \\sigma^2\\sum k_i^2 = \\frac{\\sigma^2}{\\sum x_i^2}$$

  - *（四）最小方差性（Best）*
    - 设任一竞争线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum c_i Y_i\\)，无偏性强制 \\(\\sum c_i = 0,\\; \\sum c_i X_i = 1\\)。
    - 令 \\(d_i = c_i - k_i\\)，则 \\(\\sum d_i = 0,\\; \\sum d_i X_i = 0\\)，于是 \\(\\sum k_i d_i = \\frac{1}{\\sum x_i^2}(\\sum X_i d_i - \\bar{X}\\sum d_i) = 0\\)。
    $$\\operatorname{Var}(\\tilde{\\beta}_1) = \\sigma^2\\sum (k_i + d_i)^2 = \\sigma^2\\sum k_i^2 + \\sigma^2\\sum d_i^2 = \\operatorname{Var}(\\hat{\\beta}_1) + \\sigma^2\\sum d_i^2 \\ge \\operatorname{Var}(\\hat{\\beta}_1)$$
    - 当且仅当 \\(d_i \\equiv 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号，BLUE 证毕。`},{id:4,chapterId:2,chapterTitle:"第二章 一元线性回归模型",question:"【EViews 10 读表与实操入门】在 EViews 10 中如何完成一元线性回归的“导入数据 → 估计方程 → 查看残差与导出结果”？请写出关键菜单路径与命令行命令，并解释回归报告中 4 组核心指标的勾稽关系。",points:5,keywords:["EViews","回归报告","t-Statistic","F-statistic","Adjusted R-squared"],answer:`- 根据专题 A（EViews 回归输出表零基础逐行拆解指南）：	==5==

  - *（一）菜单操作路径*
    - 导入数据：「File -> Open -> Foreign Data as Workfile」（支持 Excel/CSV）；
    - 建立回归：「Quick -> Estimate Equation...」，在方程框输入 「y c x」（「c」 表示截距项），Method 选择 「LS - Least Squares」 点击 「OK」。
    - 查看残差：结果窗口点 「View -> Actual,Fitted,Residual -> Actual,Fitted,Residual Graph」 或 「Table」。

  - *（二）等价命令行操作（更高效可复现）*
    - 估计并保存方程对象：「equation eq1.ls wage c exper」
    - 导出残差序列：「eq1.makeresid e1」；查看白检验：「eq1.hettest(type=White)」；查看高阶自相关：「eq1.auto(2)」。

  - *（三）回归报告 4 条黄金勾稽公式*
    - ① **t 统计量**：\\(t = \\frac{\\text{Coefficient}}{\\text{Std. Error}}\\)；
    - ② **回归标准误**：\\(\\hat{\\sigma} = \\sqrt{\\frac{\\text{Sum squared resid}}{n - k - 1}}\\)；
    - ③ **调整可决系数**：\\(\\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1}\\)；
    - ④ **整体 F 统计量**：\\(F = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)}\\)（一元时严格等于斜率 \\(t^2\\)）。`},{id:5,chapterId:3,chapterTitle:"第三章 多元线性回归模型",question:"【受约束 F 检验与规模报酬不变】用 n=28 个行业样本估计柯布-道格拉斯生产函数 ln Y = β₀ + β₁ ln K + β₂ ln L + u，无约束回归得 RSS_U = 0.25；施加规模报酬不变约束 β₁ + β₂ = 1 后回归得 RSS_R = 0.30。在 α=0.05（F₀.₀₅(1,25)=4.24）下检验该行业是否规模报酬不变。",points:5,keywords:["受约束回归","规模报酬不变","F检验","自由度"],answer:`- 根据第3章（§3.5），按“写假设 → 找参数 → 算 F → 判结论”四步求解：	==5==

  - *（一）提出原假设与备择假设*
    - \\(H_0: \\beta_1 + \\beta_2 = 1\\)（规模报酬不变）；\\(H_1: \\beta_1 + \\beta_2 \\neq 1\\)。

  - *（二）确定受约束模型写法与自由度*
    - 将 \\(\\beta_2 = 1 - \\beta_1\\) 代入原方程，整理得受约束回归：
    $$\\ln(Y/L) = \\beta_0 + \\beta_1 \\ln(K/L) + u$$
    - 本题样本量 \\(n = 28\\)，原解释变量个数 \\(k = 2\\)，约束个数 \\(q = 1\\)，分母自由度 \\(n - k - 1 = 28 - 2 - 1 = 25\\)。

  - *（三）计算受约束 F 统计量*
    - $$F = \\frac{(RSS_R - RSS_U)/q}{RSS_U/(n - k - 1)} = \\frac{(0.30 - 0.25)/1}{0.25 / 25} = \\frac{0.05}{0.01} = 5.00$$

  - *（四）结论*
    - 因 \\(F = 5.00 > F_{0.05}(1, 25) = 4.24\\)，在 5% 显著性水平下**拒绝原假设** \\(H_0\\)，说明该行业不满足规模报酬不变。`},{id:6,chapterId:3,chapterTitle:"第三章 多元线性回归模型",question:"【Chow 结构突变检验】研究我国某商品出口函数（k=2，含截距项）在加入 WTO 前后是否发生结构突变。总样本 n=30（前段 n₁=14，后段 n₂=16），合并回归 RSS_R = 48.0，前段 RSS₁ = 16.0，后段 RSS₂ = 20.0。已知 F₀.₀₅(3, 24) = 3.01，试进行检验。",points:5,keywords:["邹氏检验","Chow检验","结构突变检验","F检验"],answer:`- 根据第3章（§3.5），Chow 检验本质上是参数全相等的**受约束回归** F 检验：	==5==

  - *（一）设定假设与计算无约束残差平方和*
    - \\(H_0\\)：加入 WTO 前后回归模型的截距与全部斜率均相等（结构稳定）。
    - 无约束残差平方和：\\(RSS_U = RSS_1 + RSS_2 = 16.0 + 20.0 = 36.0\\)。

  - *（二）确定分子与分母自由度*
    - 约束个数 \\(q = k + 1 = 2 + 1 = 3\\)；
    - 无约束自由度：\\(n - 2(k+1) = 30 - 2 \\times 3 = 24\\)（也等于 \\((14-3)+(16-3)=24\\)）。

  - *（三）计算 Chow F 统计量*
    - $$F = \\frac{(RSS_R - RSS_U)/(k+1)}{RSS_U/(n - 2k - 2)} = \\frac{(48.0 - 36.0)/3}{36.0 / 24} = \\frac{4.0}{1.5} \\approx 2.6667$$

  - *（四）判定结论*
    - 因 \\(F = 2.6667 < F_{0.05}(3, 24) = 3.01\\)，在 5% 显著性水平下**不能拒绝原假设**，没有充分证据表明存在结构突变。`},{id:7,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",question:`【2019–2020 期末真题第 1 题】在工资调查（n=9799）中分别用 EViews 估计：
模型(1)：WAGE = C + EXPER + u₁（R²=0.006365, Adjusted R²=0.006264, SSR=2515131, AIC=8.386085, SC=8.387552）
模型(2)：WAGE = C + EXPER + EXPER² + u₂（R²=0.025998, Adjusted R²=0.025799, SSR=2465436, AIC=8.366333, SC=8.368534；其中 C=16.22919，EXPER=0.695976(SE=0.044243)，EXPER²=-0.012563(SE=0.000894)）。
请回答：（1）两个模型都是线性回归模型吗？（2）哪个拟合更好？（3）计算 EXPER 系数的 95% 置信区间（t₀.₉₇₅(9796)=1.9602，保留4位小数）；（4）最高工资对应的工作年数（保留整数）。`,points:10,keywords:["参数线性","调整可决系数","置信区间","拐点","多项式模型"],answer:`- 根据 2019–2020 期末真题及第4章（§4.1–§4.2），逐小题分步解答：	==10==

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
    $$\\frac{d\\,\\widehat{wage}}{d\\,exper} = 0.695976 + 2\\times(-0.012563)\\,exper = 0$$
    $$exper^* = \\frac{0.695976}{0.025126} \\approx 27.6994 \\approx 28\\text{（年）}$$`},{id:8,chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",question:"【弹性与半弹性解读作业】某研究用 3 个模型研究城市家庭年食品支出 Y（元）与年收入 X（元）的关系：（A）ln Y = 2.1 + 0.65 ln X；（B）ln Y = 7.5 + 0.000012 X；（C）Y = -8000 + 2500 ln X。请分别写出 X 的斜率系数的精确经济含义，并说明能否直接比较三个模型的普通 R²？",points:5,keywords:["双对数模型","半对数模型","常弹性","半弹性","可比性"],answer:`- 根据第4章（§4.2），严守“带 \\(\\ln\\) 读百分比，不带 \\(\\ln\\) 读单位”：	==5==

  - *（一）模型 (A)：双对数模型*
    - 收入每增加 **1%**，家庭年食品支出平均增加 **0.65%**（属于**常弹性**，食品收入弹性 0.65 < 1，符合必需品规律）。

  - *（二）模型 (B)：对数-线性模型（半对数①）*
    - 收入每增加 **1 元**，家庭年食品支出平均增加 \\(0.000012 \\times 100\\% = 0.0012\\%\\)（即每增加 1 万元，支出约增加 **12%**）。

  - *（三）模型 (C)：线性-对数模型（半对数②）*
    - 收入每增加 **1%**，家庭年食品支出的绝对量平均增加 \\(0.01 \\times 2500 = 25\\) **元**。

  - *（四）三个模型的普通 R² 能否直接比较*
    - **不能全部直接比较**。模型 (A) 与 (B) 的因变量均为 \\(\\ln Y\\)，二者的 \\(R^2\\) 可以直接比较；
    - 但模型 (C) 的因变量是水平值 \\(Y\\)，总离差平方和 \\(TSS\\) 完全不同，故不可拿普通 \\(R^2\\) 与 (A)、(B) 直接比高低。`},{id:9,chapterId:5,chapterTitle:"第五章 异方差性",question:"【异方差检验作业：Spearman 等级相关检验】对 n=10 个样本做一元 OLS 回归后，将解释变量 X 与残差绝对值 |e| 按升序分别排秩，求得等级差平方和 ∑dᵢ² = 32。请计算 Spearman 等级相关系数 r_s 与 t 统计量，并在 α=0.05（t₀.₀₂₅(8)=2.306）下判断是否存在异方差。",points:5,keywords:["斯皮尔曼等级相关检验","Spearman检验","异方差性","t检验"],answer:`- 根据第5章（§5.1，白秀广教授课堂重点）：	==5==

  - *（一）提出假设*
    - \\(H_0\\)：模型不存在异方差（\\(|e_i|\\) 与 \\(X_i\\) 等级无关）；\\(H_1\\)：存在异方差。

  - *（二）计算 Spearman 等级相关系数*
    - 代入 \\(n = 10,\\; \\sum d_i^2 = 32\\)：
    $$r_s = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6 \\times 32}{10 \\times (100 - 1)} = 1 - \\frac{192}{990} \\approx 0.806061 \\approx 0.8061$$

  - *（三）计算 t 检验统计量*
    - 用未四舍五入中间值 \\(r_s = 0.806061\\) 代入（防舍入误差）：
    $$t = \\frac{r_s\\sqrt{n - 2}}{\\sqrt{1 - r_s^2}} = \\frac{0.806061 \\times \\sqrt{8}}{\\sqrt{1 - 0.806061^2}} = \\frac{2.279885}{0.591833} \\approx 3.8522$$

  - *（四）判定结论*
    - 因 \\(|t| = 3.8522 > t_{0.025}(8) = 2.306\\)，在 5% 显著性水平下**拒绝原假设**，说明残差波动与 \\(X\\) 显著正相关，模型**存在异方差性**。`},{id:10,chapterId:5,chapterTitle:"第五章 异方差性",question:"【WLS 同方差恢复与 EViews 10 实操】已知一元回归 Yᵢ = β₀ + β₁ Xᵢ + uᵢ 存在异方差，且 Var(uᵢ) = σ² Xᵢ²。请：（1）推导加权变换后的回归方程并证明新误差项满足同方差性；（2）写出在 EViews 10 中执行 WLS 与 White 稳健标准误的操作步骤。",points:5,keywords:["加权最小二乘法","WLS","同方差性","White稳健标准误","EViews"],answer:`- 根据第5章（§5.2）及 EViews 10 实操指南：	==5==

  - *（一）确定权重并变换原方程*
    - 因 \\(\\sigma_i = \\sigma X_i\\)，应选择权重 \\(w_i = 1/X_i\\)（方程两边同除以 \\(X_i\\)）：
    $$\\frac{Y_i}{X_i} = \\beta_0 \\frac{1}{X_i} + \\beta_1 + \\frac{u_i}{X_i}$$
    - 注意：变换后原截距 \\(\\beta_0\\) 变成了变量 \\(1/X_i\\) 的斜率，原斜率 \\(\\beta_1\\) 变成了新常数项！

  - *（二）证明新误差项满足同方差性*
    - 记 \\(u_i^* = u_i / X_i\\)，计算其方差：
    $$\\operatorname{Var}(u_i^*) = \\operatorname{Var}\\left(\\frac{u_i}{X_i}\\right) = \\frac{1}{X_i^2}\\operatorname{Var}(u_i) = \\frac{\\sigma^2 X_i^2}{X_i^2} = \\sigma^2 = \\text{常数}$$
    - 新误差项方差恒为 \\(\\sigma^2\\)，彻底恢复同方差性，对其跑 OLS 即重新满足 BLUE。

  - *（三）EViews 10 实操步骤*
    - **WLS 法**：打开方程估计窗口 → 「Options」 → 勾选 「Weight」 → 选 「Type: Inverse std. dev.」（或按残差/方差设置 「Series: x」 与相应幂次），或直接输入无截距新方程 「ls (y/x) (1/x) c」。
    - **White 稳健标准误法**：方程窗口 → 「Options」 → 「Coefficient covariance matrix」 下拉选择 「Huber-White-Hinkley (HC1)」，大样本下直接修正标准误与 t/F 检验。`},{id:11,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",question:"【2022–2023 期末真题：交通事故回归表 1–3 小题】1981M01–1989M12 月度数据（n=108）建立 PRCFAT = β₁ + β₂FEB + … + β₁₂DEC + β₁₃UNEM + u。EViews 输出：C=0.729122(SE=0.039315)，OCT=0.114739，DEC=0.019150，UNEM=0.010225(SE=0.003975, t=a)，R²=0.541818，Adjusted R²=b，F=c，DW=0.844303。请解答：（1）指出基准组及理论表达式；（2）UNEM=10 时 10 月份估计值（保留 2 位小数）；（3）补全空白项 a、b、c（保留 4 位小数）。",points:8,keywords:["基准组","虚拟变量","t-Statistic","Adjusted R-squared","F-statistic"],answer:`- 根据 2022–2023 期末真题图 1（共 \\(n=108\\)，11 个月份虚拟变量 + 1 个失业率，故 \\(k=12,\\; n-k-1=95\\)）：	==8==

  - *（一）基准组及其期望致命事故率理论表达式*
    - 12 个月份中唯一被省略的是 1 月（JAN），故**基准组为 1 月份（JAN）**。
    - 令 「FEB=...=DEC=0」，得基准组理论表达式：
    $$E(PRCFAT_t \\mid JAN_t=1,\\; UNEM_t) = \\beta_1 + \\beta_{13}\\,UNEM_t$$

  - *（二）UNEM=10 时 10 月份估计值（保留 2 位小数）*
    - 10 月份取 「OCT=1」，其余月份虚拟变量全为 0，代入系数：
    $$\\widehat{PRCFAT} = 0.729122 + 0.114739 + 0.010225 \\times 10 = 0.946111 \\approx 0.95$$

  - *（三）补全空白项 a（UNEM 的 t 统计量）*
    - $$a = t_{UNEM} = \\frac{\\text{Coefficient}}{\\text{Std. Error}} = \\frac{0.010225}{0.003975} \\approx 2.5723$$

  - *（四）补全空白项 b（调整可决系数）与 c（总体 F 统计量）*
    - $$b = \\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1} = 1 - (1 - 0.541818)\\times\\frac{107}{95} \\approx 0.4839$$
    - $$c = F = \\frac{R^2 / k}{(1 - R^2)/(n - k - 1)} = \\frac{0.541818 / 12}{0.458182 / 95} = \\frac{0.0451515}{0.0048230} \\approx 9.3618$$`},{id:12,chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",question:"【2022–2023 期末真题：第 4、6、7 小题】承接交通事故案例（n=108，DW=0.844303，95% 置信度临界值 d_L=1.42, d_U=1.94）：（1）若模型(2)改为保留截距 α₁、省去 12 月 DEC（以 12 月为新基准组），求 α̂₁、α̂₁₁(OCT)、α̂₁₃(UNEM)（保留 4 位小数）；（2）执行 DW 检验并算 ρ̂；（3）说明图 3 采用的矫正方法名称及矫正前后的变化。",points:9,keywords:["换基准组","DW检验","正自相关","HAC稳健标准误","Newey-West"],answer:`- 根据 2022–2023 期末真题及第6章（§6.1–§6.2）、第8章（§8.3）：	==9==

  - *（一）换基准组求 α̂₁、α̂₁₁、α̂₁₃（先把绝对高度算出来，再减新基准组）*
    - 原模型 1 月绝对高度 \\(\\hat{\\beta}_1 = 0.729122\\)；12 月高度 \\(= 0.729122 + 0.019150 = 0.748272\\)；10 月高度 \\(= 0.729122 + 0.114739 = 0.843861\\)。
    - 新截距（12 月新基准）：$$\\hat{\\alpha}_1 = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483$$
    - 10 月相对 12 月差值：$$\\hat{\\alpha}_{11} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956$$
    - 定量变量失业率斜率不变：$$\\hat{\\alpha}_{13} = 0.010225 \\approx 0.0102$$

  - *（二）德宾-沃森（DW）检验与 ρ̂ 计算*
    - 假设：\\(H_0: \\rho = 0\\)（无一阶自相关）；\\(H_1: \\rho \\neq 0\\)。
    - 因 \\(DW = 0.844303 < d_L = 1.42\\)，落入正自相关拒绝域，**拒绝 \\(H_0\\)**，判定存在显著**一阶正自相关**。
    - 一阶自相关系数估计：$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 0.5778$$
    - （注：与题图 2 无截距残差辅助回归 「ET(-1) = 0.5696」 非常接近，相互印证！）

  - *（三）图 3 矫正方法与前后主要变化*
    - 矫正方法为 **HAC（Newey-West）稳健标准误**（Bartlett 核，固定带宽 5.0000）。
    - **保持不变**：所有回归系数（如 C=0.729122, UNEM=0.010225）、\\(R^2=0.541818\\)、\\(\\bar{R}^2=0.483943\\)、SSR=0.488077、DW=0.844303 与普通 F=9.361782。
    - **发生变化**：各变量 「Std. Error」、「t-Statistic」、「Prob.」 得到矫正（如 UNEM 的 t 值由 2.5723 修正为 2.4929、p 值由 0.0118 变为 0.0144），并新增稳健统计量 「Wald F-statistic = 8.876869」（p=0.000000）。`},{id:13,chapterId:7,chapterTitle:"第七章 多重共线性",question:"【多重共线性诊断与 VIF 计算】某粮食产量回归模型含化肥 X₁、农药 X₂、降雨量 X₃ 三个解释变量。回归报告显示 R²=0.96，F=180（p=0.0000），但 X₁ 与 X₂ 的 t 检验均不显著。进一步将 X₁ 对 X₂, X₃ 做辅助回归得 R₁²=0.95，将 X₃ 对 X₁, X₂ 做辅助回归得 R₃²=0.20。请计算 VIF₁、VIF₃，诊断问题并给出 3 条修正建议。",points:5,keywords:["多重共线性","方差膨胀因子","VIF","辅助回归"],answer:`- 根据第7章（§7.1–§7.2），结合症状与定量指标双重诊断：	==5==

  - *（一）综合症状诊断*
    - 整体 \\(R^2=0.96\\) 很高、\\(F=180\\) 极显著，但单个重要变量 \\(X_1, X_2\\) 的 **t检验** 却不显著，呈现典型严重**多重共线性**特征。

  - *（二）计算方差膨胀因子 VIF₁ 与 VIF₃*
    - $$VIF_1 = \\frac{1}{1 - R_1^2} = \\frac{1}{1 - 0.95} = 20 \\ge 10$$（方差膨胀 20 倍，标准误放大 \\(\\sqrt{20}\\approx 4.47\\) 倍！）
    - $$VIF_3 = \\frac{1}{1 - R_3^2} = \\frac{1}{1 - 0.20} = 1.25 < 10$$（降雨量不存在严重共线性）。

  - *（三）3 条针对性修正建议*
    - ① **利用先验信息或变量合并**：将固定比例配套投入的化肥与农药合成综合投入指标，或转化为单位面积投入比率；
    - ② **增大样本容量**（如改用多地区面板数据，降低解释变量间共线程度）；
    - ③ **逐步回归或岭回归**（谨慎直接剔除变量，防止遗漏重要变量引发内生偏误）。`},{id:14,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",question:"【2019–2020 期末真题第 2 题：完备虚拟变量与交互项】工资回归（n=9799）：WAGE = -15.32428 + 2.619504 EDUC + 0.191707 EXPER + 0.291797 WEST(p=0.5062) - 2.174738 MID(p=0.0000) - 0.681550 SOUTH(p=0.0995) - 4.317660 BLACK - 4.209497 FEMALE + 3.260838 BLACK*FEMALE(p=0.0012)。请回答：（1）基础组是谁？（2）东北、白人、男性且 EDUC=14、EXPER=23 的期望工资（保留 2 位小数）；（3）其他三区与东北的工资差及 5% 显著性；（4）性别与种族是否存在显著交互影响？",points:10,keywords:["虚拟变量","基准组","交互项","Prob."],answer:`- 根据 2019–2020 期末真题图 3 及第8章（§8.3）：	==10==

  - *（一）确定参照组（基础组）*
    - 地区省去东北（NORTHEAST），种族省去白人（WHITE），性别省去男性（MALE）。
    - 故不考虑定量变量时，基础组为：**东北地区、白人、男性**。

  - *（二）计算目标群体的期望工资（保留 2 位小数）*
    - 所有虚拟变量取 0，仅代入截距、「EDUC=14」 与 「EXPER=23」：
    $$\\widehat{WAGE} = -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23$$
    $$= -15.32428 + 36.673056 + 4.409261 = 25.758037 \\approx 25.76$$

  - *（三）其余三地区与东北的工资差及 5% 显著性检验*
    - **西部地区（WEST）**：高 **0.2918**，但 「Prob. = 0.5062 > 0.05」，**不显著**；
    - **中部地区（MID）**：低 **2.1747**，「Prob. = 0.0000 < 0.05」，**高度显著**；
    - **南部地区（SOUTH）**：低 **0.6816**，「Prob. = 0.0995 > 0.05」（在 10% 显著，但在 **5% 水平下不显著**）。

  - *（四）性别与种族的交互影响判定*
    - **存在显著交互影响**。交互项 「BLACK*FEMALE」 系数为 **3.260838**，「Prob. = 0.0012 < 0.05」（t=3.2286），在 1% 水平下高度显著异于 0；表明黑人女性相对白人男性的工资差距小于“黑人效应+女性效应”的简单相加。`},{id:15,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",question:"【第 8 章核心综合：IV 估计与 Koyck 变换】请分别完成：（1）用矩阵形式证明内生性下工具变量估计量 β̂_IV = (Z'X)⁻¹Z'Y 具有一致性；（2）对无限分布滞后模型 Y_t = α + ∑β₀λⁱ X_{t-i} + u_t 进行 Koyck 变换推导，计算 λ=0.6、β₀=0.4 时的短期与长期乘数，并指出变换后新误差项带来的两个问题。",points:8,keywords:["工具变量法","一致性","科伊克变换","长期乘数","内生性"],answer:`- 根据第8章（§8.1–§8.2），两道最核心推导一次打通：	==8==

  - *（一）IV 估计量一致性证明（满足相关性 Σ_{ZX} 非奇异、外生性 plim(Z'u/n)=0）*
    - 将真实模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\) 代入：
    $$\\hat{\\boldsymbol{\\beta}}_{IV} = (\\mathbf{Z}'\\mathbf{X})^{-1}\\mathbf{Z}'(\\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}) = \\boldsymbol{\\beta} + \\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{X}\\right)^{-1}\\left(\\frac{1}{n}\\mathbf{Z}'\\mathbf{u}\\right)$$
    - 两边取概率极限（\\(n \\to \\infty\\)）：
    $$\\operatorname{plim}\\hat{\\boldsymbol{\\beta}}_{IV} = \\boldsymbol{\\beta} + \\Sigma_{ZX}^{-1} \\cdot \\mathbf{0} = \\boldsymbol{\\beta}$$
    - 故 **IV 估计量在大样本下一致**。

  - *（二）Koyck 错位相减推导*
    - ①：\\(Y_t = \\alpha + \\beta_0 X_t + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + u_t\\)；
    - ②（滞后乘 \\(\\lambda\\)）：\\(\\lambda Y_{t-1} = \\alpha\\lambda + \\beta_0\\lambda X_{t-1} + \\beta_0\\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1}\\)。
    - ① − ② 移项得：$$Y_t = \\alpha(1-\\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t, \\qquad v_t = u_t - \\lambda u_{t-1}$$

  - *（三）短期与长期乘数计算（β₀=0.4, λ=0.6）*
    - **短期（即期）乘数**：\\(\\beta_0 = 0.4\\)。
    - **长期（总）乘数**：\\(\\frac{\\beta_0}{1 - \\lambda} = \\frac{0.4}{1 - 0.6} = 1.0\\)。

  - *（四）新误差项 v_t 的两大问题与对策*
    - ① 含 \\(u_t\\) 与 \\(u_{t-1}\\) 导致一阶 MA(1) **自相关**；② 与 \\(Y_{t-1}\\) 同期相关引发**内生性**。
    - 不可直接 OLS 或用 DW 检验，须改用**工具变量法**（如以 \\(X_{t-1}\\) 作 \\(Y_{t-1}\\) 的工具变量）。`},{id:16,chapterId:8,chapterTitle:"第八章 特殊解释变量（随机解释变量/滞后变量/虚拟变量/时间变量）",question:"【第 15 周压轴思考题 + 时间趋势】请完成四大违背经典假定（异方差性、自相关、多重共线性、内生性）在“常见数据、OLS 估计后果、核心检验、主要修正方法”四个维度的全景对比，并简述时间序列存在确定性趋势 vs 随机性趋势时各应如何避免伪回归。",points:8,keywords:["异方差性","自相关","多重共线性","内生性","伪回归"],answer:`- 根据第15周课堂思考题与第5–8章全景复盘：	==8==

  - *（一）异方差性与自相关（无偏但非有效、t/F 失效）*
    - **异方差性**：多见于**截面数据**；OLS 仍线性、无偏、一致，但非有效，**t/F 检验失效**；检验用图示法、**Spearman检验**、G-Q、**White检验**、Glejser；修正用 **WLS**、对数变换、**White稳健标准误**。
    - **自相关**：多见于**时间序列数据**；OLS 仍线性、无偏，但非有效，正自相关低估方差、**t 值虚高**；检验用 **DW检验**（一阶且无 \\(Y_{t-1}\\)）、Durbin h、**BG/LM检验**；修正用**广义差分法**、**C-O迭代法**、一阶差分、**HAC稳健标准误**。

  - *（二）多重共线性（仍是 BLUE 但方差极大）*
    - 多见于共同趋势/滞后变量过多；不完全共线性下 OLS **仍是 BLUE**，但方差急剧膨胀，高 \\(R^2/F\\) 与不显著 \\(t\\) 并存；
    - 检验用相关系数矩阵、**VIF ≥ 10**、辅助回归；修正用剔除次要变量、增大样本、先验信息、差分/比率变换、逐步回归、岭回归。

  - *（三）内生性（最严重：有偏且不一致）*
    - 源于**遗漏重要变量**、**测量误差**、**双向因果**及自回归含自相关；OLS **有偏且不一致**（大样本也不收敛）；
    - 检验用 **Hausman检验**；修正用 **工具变量法（IV）** 与 **二阶段最小二乘法（2SLS）**。

  - *（四）确定性趋势 vs 随机性趋势防伪回归*
    - **确定性趋势（趋势平稳）**：形如 \\(Y_t = \\alpha + \\beta t + u_t\\)，通过在回归中**引入时间趋势项 t**（去趋势法）解决；
    - **随机性趋势（差分平稳/随机游走）**：形如 \\(Y_t = Y_{t-1} + u_t\\)，须先做 **ADF单位根检验**，再通过**一阶差分**消除非平稳性（若存在**协整**关系则可建水平值长期均衡模型）。`}];$e.length;const Xr=[{id:1,term:"计量经济学 (Econometrics)",definition:"由挪威经济学家弗里希提出，是以揭示经济活动中客观存在的**数量关系**为内容的分支学科，是**经济理论、统计学和数学**三者的有机结合，主要借助随机性数学方程（回归模型）进行定量实证分析。",chapterId:1,chapterTitle:"第一章 绪论",source:"2019–2020期末填空第1题 / 复习总结"},{id:2,term:"随机干扰项（随机误差项）",definition:"总体回归模型中除解释变量外，反映所有**未被纳入模型的因素**对被解释变量综合影响的**不可观测随机变量**（记为 \\(u_i\\)），主要来源于遗漏变量、函数形式设定偏误、测量误差、数据残缺与内在随机性。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"2022–2023期末简答第2题 / 课件"},{id:3,term:"总体回归函数 (PRF)",definition:"描述在给定解释变量 \\(X_i\\) 取值条件下，被解释变量 \\(Y_i\\) 的**总体条件期望（均值）**随 \\(X_i\\) 变化的规律，写作 \\(E(Y \\mid X_i) = f(X_i)\\)；线性形式为 \\(E(Y \\mid X_i) = \\beta_0 + \\beta_1 X_i\\)。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"2019–2020 / 2022–2023期末填空第2题"},{id:4,term:"样本回归函数 (SRF)",definition:"根据抽样得到的**样本观测数据**估计出的回归函数，是总体回归函数的估计式，写作 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)；由于样本具有随机性，样本回归函数会随样本改变而变动。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结 / 试题二简答第2题"},{id:5,term:"残差 (Residual)",definition:"样本回归模型中，被解释变量的**实际观测值与样本回归拟合值之差**（\\(e_i = Y_i - \\hat{Y}_i\\)），是总体随机干扰项 \\(u_i\\) 在样本中的可观测对应物，但不等同于 \\(u_i\\)（包含参数估计误差）。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结第21条 / 2019–2020判断"},{id:6,term:"最佳线性无偏估计量 (BLUE)",definition:"根据**高斯—马尔可夫定理**，在满足经典线性回归基本假定（无需正态性）下，普通最小二乘估计量（OLS）同时具备**线性性、无偏性**和所有线性无偏估计量中的**最小方差性（有效性）**，即 BLUE。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结第13条 / 简答第11题"},{id:7,term:"拟合优度与可决系数 \\(R^2\\)",definition:"衡量样本回归直线对样本观测值拟合程度的指标，定义为回归平方和与总离差平方和之比：\\(R^2 = \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS}\\)，取值范围为 \\([0, 1]\\)，越接近 1 拟合程度越高。",chapterId:2,chapterTitle:"第二章 一元线性回归模型",source:"复习总结第18/20条 / 试题一计算第3题"},{id:8,term:"调整的可决系数 (\\(\\bar{R}^2\\))",definition:"用**自由度修正**后的可决系数：\\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)}\\)，用于克服普通 \\(R^2\\) 随解释变量增加而单调不减的缺陷，便于比较解释变量个数不同的多元回归模型。",chapterId:3,chapterTitle:"第三章 多元线性回归模型",source:"复习总结第26条 / 2022–2023期末计算"},{id:9,term:"受约束回归 (Restricted Regression)",definition:"对回归模型中的待估参数施加一个或多个**线性约束条件**（如某些参数为 0 或之和为 1）后进行的回归估计；常通过对比受约束与无约束残差平方和构造 **F 检验**来验证约束是否成立。",chapterId:3,chapterTitle:"第三章 多元线性回归模型",source:"2022–2023期末填空第4题 / 第3章课件"},{id:10,term:"参数线性回归模型",definition:"指回归函数关于**待估参数 \\(\\beta\\) 呈线性**的模型（变量本身可以是平方、对数或倒数等非线性形式），如 \\(Y_i = \\beta_0 + \\beta_1 X_i^2 + u_i\\)；只有参数线性模型才能直接使用 OLS 估计。",chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",source:"2019–2020单选第2题 / 2022–2023单选第2题"},{id:11,term:"双对数模型与常弹性",definition:"将解释变量与被解释变量同时取自然对数的模型：\\(\\ln Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\)。其中斜率 \\(\\beta_1\\) 直接衡量 \\(Y\\) 对 \\(X\\) 的**弹性**（\\(X\\) 每变动 1%，\\(Y\\) 平均变动 \\(\\beta_1\\%\\)）。",chapterId:4,chapterTitle:"第四章 非线性回归模型的线性化",source:"2022–2023单选第1题 / 试题七计算"},{id:12,term:"异方差性 (Heteroscedasticity)",definition:"违背同方差假定的现象，即随机干扰项的条件方差不再是常数，而随样本点（或解释变量取值）不同而变化：\\(\\operatorname{Var}(u_i \\mid X_i) = \\sigma_i^2 \\neq \\text{常数}\\)，在**横截面数据**中尤为常见。",chapterId:5,chapterTitle:"第五章 异方差性",source:"复习总结第28条 / 试题七单选第8题"},{id:13,term:"加权最小二乘法 (WLS)",definition:"修正异方差性的经典方法（广义最小二乘法的特例）：对残差波动较小的观测点赋予**较大权重**，对波动较大的赋予**较小权重**（通常同除以 \\(\\sigma_i\\) 或 \\(\\sqrt{f(X_i)}\\)），使变换后模型恢复同方差再做 OLS 估计。",chapterId:5,chapterTitle:"第五章 异方差性",source:"复习总结简答第18条 / 2022–2023填空第6题"},{id:14,term:"异方差稳健标准误 (White SE)",definition:"在不改变 OLS **点估计值**的前提下，利用残差平方 \\(e_i^2\\) 替代未知的 \\(\\sigma_i^2\\) 对参数估计量的方差协方差矩阵进行修正的方法，从而在大样本下恢复 \\(t\\) 检验和 \\(F\\) 检验的可靠性。",chapterId:5,chapterTitle:"第五章 异方差性",source:"第5章课件 / 第15周复习总结"},{id:15,term:"序列相关性（自相关）",definition:"违背无自相关假定的现象，即不同样本点或时期的随机干扰项之间存在相关关系：\\(\\operatorname{Cov}(u_i, u_j) \\neq 0 \\;(i \\neq j)\\)，在**时间序列数据**中因经济惯性与滞后效应而普遍存在。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"复习总结第32条 / 试题八单选第14题"},{id:16,term:"DW 检验 (Durbin-Watson Test)",definition:"德宾和沃森于 1951 年提出的检验**一阶自相关**（AR(1)）的小样本方法，统计量 \\(DW = \\frac{\\sum (e_t - e_{t-1})^2}{\\sum e_t^2} \\approx 2(1 - \\hat{\\rho})\\)，取值在 \\([0, 4]\\) 之间，\\(DW \\approx 2\\) 表示无一阶自相关。局限在于存在两个**不确定区间**且要求含截距、无滞后被解释变量。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"2019–2020填空第5题 / 2022–2023计算第6题"},{id:17,term:"广义差分法",definition:"修正一阶（或高阶）序列相关的方法：将原模型滞后一期乘以自相关系数 \\(\\rho\\) 后与当期方程相减，构造新变量 \\(Y_t^* = Y_t - \\rho Y_{t-1}\\)、\\(X_t^* = X_t - \\rho X_{t-1}\\)，使新误差项消除自相关后重新执行 OLS。",chapterId:6,chapterTitle:"第六章 序列相关性（自相关）",source:"2022–2023填空第6题 / 单选第9题"},{id:18,term:"多重共线性 (Multicollinearity)",definition:"多元线性回归模型中，两个或多个**解释变量**之间存在完全线性关系（\\(\\sum c_j X_{ji} = 0\\)）或高度近似线性关系的现象。注意它属于**样本特征**，不完全共线性下 OLS 仍无偏但方差被放大、\\(t\\) 检验易失效。",chapterId:7,chapterTitle:"第七章 多重共线性",source:"复习总结第42条 / 2022–2023单选第7题"},{id:19,term:"方差膨胀因子 (VIF)",definition:"度量多重共线性严重程度的定量指标，定义为 \\(VIF_j = \\frac{1}{1 - R_j^2}\\)（其中 \\(R_j^2\\) 是将 \\(X_j\\) 对其余解释变量做辅助回归的可决系数）。经验上 \\(VIF_j > 10\\)（即 \\(R_j^2 > 0.9\\)）表明存在严重多重共线性。",chapterId:7,chapterTitle:"第七章 多重共线性",source:"2019–2020填空第5题 / 2022–2023单选第5题"},{id:20,term:"内生解释变量（内生性）",definition:"违背“解释变量与随机干扰项不相关”假定的情形，即 \\(\\operatorname{Cov}(X_i, u_i) \\neq 0\\)。主要由**遗漏重要变量、联立方程双向因果、解释变量测量误差**引起，会导致 OLS 估计量**有偏且不一致**。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"2019–2020填空第6题 / 第8.1节课件"},{id:21,term:"工具变量 (IV) 与两阶段最小二乘法 (2SLS)",definition:"工具变量 \\(Z\\) 需同时满足**相关性**（与内生变量 \\(X\\) 高度相关）和**外生性**（与干扰项 \\(u\\) 不相关）。当存在多个工具变量时，2SLS 第一阶段用外生变量与工具变量回归得到 \\(\\hat{X}\\)，第二阶段用 \\(\\hat{X}\\) 替代 \\(X\\) 做 OLS，得到**有偏但一致**的估计量。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"2019–2020单选第9题 / 试题九单选第17题"},{id:22,term:"滞后变量与 Koyck 变换",definition:"滞后变量包括滞后解释变量与滞后被解释变量。针对系数按几何级数递减（\\(\\beta_j = \\beta_0 \\lambda^j\\)）的无限分布滞后模型，**Koyck 变换**通过滞后一期乘以 \\(\\lambda\\) 后错位相减，将其化简为仅含 \\(X_t\\) 与 \\(Y_{t-1}\\) 的有限自回归模型。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"第8.2节课件 / 零基础全本详讲"},{id:23,term:"虚拟变量与虚拟变量陷阱",definition:"虚拟变量是将定性属性量化为取 **0 或 1** 的人工变量。若模型包含截距项，且一个定性因素有 \\(m\\) 个互斥类别，则只能引入 **\\(m-1\\)** 个虚拟变量（余下一类为基准组）；若引入全部 \\(m\\) 个，各虚拟变量之和恒等于 1，与截距列形成**完全多重共线性**，即“虚拟变量陷阱”。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"2019–2020填空第4题 / 2022–2023单选第10题"},{id:24,term:"时间趋势项与伪回归",definition:"在时间序列回归中加入线性时间变量 \\(t=1,2,\\dots,T\\) 可分离变量共同的确定性趋势。若将两个**非平稳**（含单位根、无协整关系）的时间序列直接做 OLS 回归，常会得到虚高的 \\(R^2\\) 和显著的 \\(t\\) 值（同时伴有极低的 \\(DW\\) 值），这种缺乏真实因果关系的假象称为**伪回归**。",chapterId:8,chapterTitle:"第八章 特殊解释变量",source:"第8.4节课件 / 零基础全本详讲"}],fe=Xr,Ee=[{id:1,stem:"“计量经济学”的英文是_____，它是由挪威经济学家弗里希提出，是经济理论、统计学和数学三者的结合。",answers:["Econometrics","econometrics"],points:1,chapterId:1,recitationQuestionId:1,explanation:"2019–2020 期末填空第 1 题。"},{id:2,stem:"计量经济学是以揭示经济活动中客观存在的_____关系为内容的分支学科。",answers:["数量","定量"],points:1,chapterId:1,recitationQuestionId:1,explanation:"2019–2020 期末填空第 1 题 / 试题一第 1 题。"},{id:3,stem:"计量经济学模型成功的三要素是理论、方法和_____。",answers:["数据"],points:1,chapterId:1,recitationQuestionId:2,explanation:"第一章核心考点，三者缺一不可。"},{id:4,stem:"样本数据的质量通常从完整性、准确性、可比性和_____四个方面进行评价。",answers:["一致性"],points:1,chapterId:1,recitationQuestionId:4,explanation:"试题二填空第 1 题。"},{id:5,stem:"计量经济模型的检验一般包括_____检验、统计学检验、计量经济学检验和预测检验。",answers:["经济意义","经济理论"],points:1,chapterId:1,recitationQuestionId:5,explanation:"2022–2023 期末填空第 1 题。"},{id:6,stem:"选择计量经济模型数学形式的主要依据是_____。",answers:["经济行为理论","经济理论"],points:1,chapterId:1,recitationQuestionId:3,explanation:"试题三填空第 3 题。"},{id:7,stem:"研究经济问题常用的三类样本数据是时间序列数据、_____数据和面板数据。",answers:["截面","横截面"],points:1,chapterId:1,recitationQuestionId:4,explanation:"试题三填空第 4 题。"},{id:8,stem:"给定解释变量 \\(X\\) 条件下，被解释变量 \\(Y\\) 的期望的轨迹被称为_____。",answers:["总体回归线","总体回归函数"],points:1,chapterId:2,recitationQuestionId:7,explanation:"2019–2020 / 2022–2023 期末填空第 2 题。"},{id:9,stem:"对样本数据进行直线拟合得到的轨迹被称为_____。",answers:["样本回归线","样本回归函数"],points:1,chapterId:2,recitationQuestionId:7,explanation:"2019–2020 / 2022–2023 期末填空第 2 题。"},{id:10,stem:"被解释变量观测值 \\(Y_i\\) 与其回归估计值 \\(\\hat{Y}_i\\) 之间的偏差称为_____。",answers:["残差","样本残差"],points:1,chapterId:2,recitationQuestionId:8,explanation:"试题一填空第 2 题。"},{id:11,stem:"被解释变量观测值 \\(Y_i\\) 与其总体均值 \\(\\bar{Y}\\) 之离差的平方和称为_____，简记为 TSS。",answers:["总离差平方和","总变差","总体平方和"],points:1,chapterId:2,recitationQuestionId:13,explanation:"试题四 / 复习总结。"},{id:12,stem:"在经典线性回归假设下，普通最小二乘估计量（OLS）具备线性性、无偏性和_____（最小方差性）。",answers:["有效性","最优性"],points:1,chapterId:2,recitationQuestionId:12,explanation:"试题一填空第 5 题，合称 BLUE。"},{id:13,stem:"普通最小二乘估计（OLS）的准则函数是使_____达到最小。",answers:["残差平方和","剩余平方和"],points:1,chapterId:2,recitationQuestionId:11,explanation:"数学表达为 \\(\\min \\sum (Y_i - \\hat{Y}_i)^2\\)。"},{id:14,stem:"一元线性回归模型中，随机干扰项方差 \\(\\sigma^2\\) 的无偏估计量 \\(\\hat{\\sigma}^2 = \\frac{\\sum e_i^2}{n - \\_\\_}\\)。",answers:["2"],points:1,chapterId:2,recitationQuestionId:14,explanation:"扣除截距与斜率 2 个待估参数，自由度为 \\(n - 2\\)。"},{id:15,stem:"在给定显著性水平 \\(\\alpha\\) 下，均值 \\(E(Y \\mid X = X_0)\\) 预测置信区间总是_____个值 \\(Y \\mid X = X_0\\) 预测的置信区间。",answers:["窄于","小于","短于"],points:1,chapterId:2,recitationQuestionId:18,explanation:"2022–2023 期末填空第 5 题；个值预测方差多出一项 \\(\\sigma^2\\)。"},{id:16,stem:"在样本容量一定时，区间预测的置信带宽度在解释变量 \\(X\\) 的_____处最窄，预测精度最高。",answers:["均值","平均值"],points:1,chapterId:2,recitationQuestionId:18,explanation:"方差项 \\((X_0 - \\bar{X})^2 / \\sum x_i^2\\) 在 \\(X_0 = \\bar{X}\\) 时取 0。"},{id:17,stem:"对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则回归平方和 ESS 的自由度为_____。",answers:["3"],points:1,chapterId:3,recitationQuestionId:22,explanation:"2019–2020 / 2022–2023 期末填空第 3 题；ESS 自由度等于解释变量个数 \\(k = 3\\)。"},{id:18,stem:"对于含截距的三元线性回归模型 \\(Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + \\beta_4 X_{4i} + u_i\\)，若 \\(n = 20\\)，则残差平方和 RSS 的自由度为_____。",answers:["16"],points:1,chapterId:3,recitationQuestionId:22,explanation:"2022–2023 期末填空第 3 题；\\(n - k - 1 = 20 - 3 - 1 = 16\\)。"},{id:19,stem:"对于含截距的三元线性回归模型 \\(Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + u\\)，运用 OLS 求得参数估计量的最小样本容量应满足 \\(n \\ge\\)_____。",answers:["4"],points:1,chapterId:3,recitationQuestionId:21,explanation:"共有 4 个待估参数，至少需要 4 组观测值。"},{id:20,stem:"多元线性回归模型的矩阵 OLS 估计量公式为 \\(\\hat{\\boldsymbol{\\beta}} =\\)_____。",answers:["(X'X)^(-1)X'Y","(X^TX)^{-1}X^TY","(X′X)⁻¹X′Y"],points:1,chapterId:3,recitationQuestionId:20,explanation:"前提是矩阵 \\(X\\) 列满秩（不存在完全多重共线性）。"},{id:21,stem:"对参数施加若干个线性约束条件的计量经济模型，一般被称为_____。",answers:["受约束回归","受约束回归模型","受约束模型"],points:1,chapterId:3,recitationQuestionId:25,explanation:"2022–2023 期末填空第 4 题。"},{id:22,stem:"一般而言，受约束回归模型的残差平方和 \\(RSS_R\\) 总是_____无约束回归模型的残差平方和 \\(RSS_U\\)。",answers:["大于等于","不小于","大于"],points:1,chapterId:3,recitationQuestionId:25,explanation:"施加约束限制了优化空间，最小 RSS 不可能变小。"},{id:23,stem:"调整的可决系数 \\(\\bar{R}^2\\) 通过引入_____惩罚项，消除了解释变量个数对 \\(R^2\\) 的影响。",answers:["自由度"],points:1,chapterId:3,recitationQuestionId:23,explanation:"公式为 \\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)}\\)。"},{id:24,stem:"双对数模型 \\(\\ln Y = \\beta_0 + \\beta_1 \\ln X + u\\) 中，参数 \\(\\beta_1\\) 衡量的是 \\(Y\\) 关于 \\(X\\) 的_____。",answers:["弹性","常弹性"],points:1,chapterId:4,recitationQuestionId:30,explanation:"\\(X\\) 每增加 1%，\\(Y\\) 平均变化 \\(\\beta_1\\%\\)。"},{id:25,stem:"将非线性回归模型转化为线性回归模型常用的数学处理方法有直接置换法、_____和级数展开法。",answers:["对数变换法","对数变换"],points:1,chapterId:4,recitationQuestionId:28,explanation:"试题四填空第 5 题。"},{id:26,stem:"以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在异方差性。",answers:["截面","横截面"],points:1,chapterId:5,recitationQuestionId:33,explanation:"试题三填空第 2 题。"},{id:27,stem:"加权最小二乘法（WLS）常用于修正模型存在的_____问题。",answers:["异方差","异方差性"],points:1,chapterId:5,recitationQuestionId:37,explanation:"2022–2023 期末填空第 6 题。"},{id:28,stem:"普通最小二乘法（OLS）和加权最小二乘法（WLS）都是_____的特例。",answers:["广义最小二乘法","GLS"],points:1,chapterId:5,recitationQuestionId:38,explanation:"试题二填空第 5 题。"},{id:29,stem:"以_____数据为样本建立起来的计量经济模型，其随机误差项往往更容易存在序列相关性。",answers:["时间序列","时序"],points:1,chapterId:6,recitationQuestionId:40,explanation:"试题一填空第 4 题。"},{id:30,stem:"Durbin-Watson 检验法（DW 检验）常用于检验模型是否存在_____问题。",answers:["序列相关","自相关","一阶自相关","序列相关性"],points:1,chapterId:6,recitationQuestionId:42,explanation:"2019–2020 期末填空第 5 题。"},{id:31,stem:"广义差分方程法常用于修正模型存在的_____问题。",answers:["序列相关","自相关","序列相关性"],points:1,chapterId:6,recitationQuestionId:44,explanation:"2022–2023 期末填空第 6 题。"},{id:32,stem:"DW 统计量与残差一阶自相关系数 \\(\\hat{\\rho}\\) 的近似关系式为 \\(DW \\approx\\)_____。",answers:["2(1-ρ)","2(1-\\rho)","2(1 - ρ)"],points:1,chapterId:6,recitationQuestionId:42,explanation:"当 \\(\\rho=0\\) 时 \\(DW \\approx 2\\)；\\(\\rho=1\\) 时 \\(DW \\approx 0\\)；\\(\\rho=-1\\) 时 \\(DW \\approx 4\\)。"},{id:33,stem:"用于检验高阶序列相关的 LM 检验（BG 检验）在大样本下统计量 \\(LM = (T - p)R^2\\) 渐近服从_____分布。",answers:["卡方","χ²(p)","chi-square"],points:1,chapterId:6,recitationQuestionId:43,explanation:"自由度为检验的滞后阶数 \\(p\\)。"},{id:34,stem:"在多元线性回归模型中，解释变量之间呈现高度线性关系的现象称为_____。",answers:["多重共线性"],points:1,chapterId:7,recitationQuestionId:47,explanation:"试题一填空第 3 题。"},{id:35,stem:"方差膨胀因子（VIF）常用于检验模型是否存在_____问题。",answers:["多重共线性"],points:1,chapterId:7,recitationQuestionId:49,explanation:"2019–2020 期末填空第 5 题。"},{id:36,stem:"计量模型一旦出现内生解释变量（\\(\\operatorname{Cov}(X, u) \\neq 0\\)），OLS 估计量失效，此时可改用_____法（写一种即可）。",answers:["工具变量","IV","两阶段最小二乘","2SLS"],points:1,chapterId:8,recitationQuestionId:53,explanation:"2019–2020 期末填空第 6 题。"},{id:37,stem:"狭义工具变量法（IV）参数估计量在小样本下是有偏的，但在大样本下具有_____。",answers:["一致性","渐近无偏性"],points:1,chapterId:8,recitationQuestionId:54,explanation:"复习题库填空第 5 题：小样本有偏，大样本一致。"},{id:38,stem:"对于分类定性变量，建模时常构造成只取 0 或 1 的人工变量，这类变量称为_____。",answers:["虚拟变量"],points:1,chapterId:8,recitationQuestionId:59,explanation:"2019–2020 期末填空第 4 题。"},{id:39,stem:"对包含截距项的回归模型，若将四季（春、夏、秋、冬）引入模型，需设置_____个季节虚拟变量。",answers:["3"],points:1,chapterId:8,recitationQuestionId:60,explanation:"试题二填空第 3 题；\\(m - 1 = 4 - 1 = 3\\)。"},{id:40,stem:"若将两个非平稳且不存在协整关系的时间序列直接回归，出现高 \\(R^2\\) 与低 DW 值的假象称为_____。",answers:["伪回归","谬误回归"],points:1,chapterId:8,recitationQuestionId:64,explanation:"第 8.4 节核心考点，需先做单位根检验与差分/协整分析。"}],ke=[{id:1,stem:"弗里希将计量经济学定义为（ ）三者的结合。",options:{A:"经济理论、统计学和数学",B:"管理学、统计学和数学",C:"管理学、会计学和数学",D:"经济学、会计学和数学"},correctKey:"A",rationale:"Econometrics = 经济理论（定性指导）+ 统计学（数据收集与检验）+ 数学（方程表达与推导）。",points:1,chapterId:1},{id:2,stem:"狭义计量经济学模型是指（ ）。",options:{A:"投入产出模型",B:"数学规划模型",C:"包含随机方程的经济数学模型",D:"模糊数学模型"},correctKey:"C",rationale:"计量经济模型用随机性数学方程（包含随机干扰项 \\(u\\)）刻画经济变量间的数量因果关系。",points:1,chapterId:1},{id:3,stem:"在同一时点上，由不同统计单位的相同统计指标组成的数据是（ ）。",options:{A:"时间序列数据",B:"面板数据",C:"横截面数据",D:"混合数据"},correctKey:"C",rationale:"时间固定、个体变化为横截面数据（如某年全国 31 省 GDP）；个体固定、时间变化为时间序列数据。",points:1,chapterId:1},{id:4,stem:"下列哪一项不属于计量经济学理论模型设计环节的要求？（ ）",options:{A:"确定模型所包含的变量",B:"确定模型的函数形式",C:"拟定待估计参数的理论期望符号或范围",D:"收集和分析样本数据"},correctKey:"D",rationale:"2019–2020 期末单选第 3 题：收集样本数据是建模中独立的数据获取步骤，不属于理论模型设定。",points:1,chapterId:1},{id:5,stem:"下列哪一项不属于计量经济学检验的内容？（ ）",options:{A:"模型整体线性的显著性检验",B:"多重共线性检验",C:"异方差检验",D:"序列相关性检验"},correctKey:"A",rationale:"2019–2020 期末单选第 1 题：模型整体 F 检验属于“统计学检验”，不是“计量经济学准则检验”。",points:1,chapterId:1},{id:6,stem:"下列回归结果中，没有通过经济意义检验的是（ ）。",options:{A:"消费 = 500 + 0.8 × 收入",B:"商品需求量 = 10 + 0.8 × 收入 + 0.9 × 价格",C:"商品供给量 = 20 + 0.75 × 价格",D:"产出 = 0.65 × 资本^0.6 × 劳动^0.4"},correctKey:"B",rationale:"需求定律要求商品需求量与自身价格呈负相关，选项 B 中价格系数为 +0.9，违背经济理论。",points:1,chapterId:1},{id:7,stem:"计量经济模型中，由模型系统内部决定、受其他变量影响的随机变量称为（ ）。",options:{A:"内生变量",B:"外生变量",C:"控制变量",D:"前定变量"},correctKey:"A",rationale:"内生变量是模型求解的“果”；外生变量与滞后变量合称前定变量。",points:1,chapterId:1},{id:8,stem:"经济计量分析工作的四个基本步骤依次是（ ）。",options:{A:"设定模型、检验模型、估计模型、改进模型",B:"设定模型、估计参数、检验模型、应用模型",C:"估计模型、应用模型、检验模型、改进模型",D:"检验模型、估计参数、设定模型、应用模型"},correctKey:"B",rationale:"标准流程：设定模型 → 收集数据与估计参数 → 四大检验 → 结构分析/预测/政策评价。",points:1,chapterId:1},{id:9,stem:"相关分析与回归分析中，对变量随机性的典型假定区别是：回归分析中（ ）。",options:{A:"解释变量和被解释变量都是随机变量",B:"解释变量为非随机变量，被解释变量为随机变量",C:"解释变量和被解释变量都为非随机变量",D:"解释变量为随机变量，被解释变量为非随机变量"},correctKey:"B",rationale:"相关分析中两变量地位对称且均随机；经典回归中 \\(Y\\) 随机，\\(X\\) 非随机（或在给定 \\(X\\) 条件下分析）。",points:1,chapterId:2},{id:10,stem:"下列哪一个式子正确表示了总体回归模型（PRM）？（ ）",options:{A:"\\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\)",B:"\\(E(Y_i \\mid X_i) = \\beta_0 + \\beta_1 X_i\\)",C:"\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)",D:"\\(Y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i + e_i\\)"},correctKey:"C",rationale:"含真实参数 \\(\\beta\\) 与随机干扰项 \\(u_i\\) 的为总体回归模型；B 为总体回归函数；D 为样本回归模型。",points:1,chapterId:2},{id:11,stem:"经典假定中随机干扰项 \\(u_i\\) 具有零均值是指（ ）。",options:{A:"\\(E(u_i \\mid X_i) = 0\\)",B:"残差项 \\(e_i\\) 的期望恒为 0",C:"每个观测点的 \\(u_i\\) 取值都等于 0",D:"\\(u_i\\) 的样本观测平均值必然为 0"},correctKey:"A",rationale:"零均值是总体条件期望性质 \\(E(u_i \\mid X_i) = 0\\)，不是说每个具体误差都为零。",points:1,chapterId:2},{id:12,stem:"普通最小二乘法（OLS）确定样本回归方程的准则是使（ ）最小。",options:{A:"\\(\\left|\\sum (Y_i - \\hat{Y}_i)\\right|\\)",B:"\\(\\sum |Y_i - \\hat{Y}_i|\\)",C:"\\(\\sum (Y_i - \\hat{Y}_i)^2\\)",D:"\\(\\sum (Y_i - \\bar{Y})^2\\)"},correctKey:"C",rationale:"OLS 最小化残差平方和 \\(RSS = \\sum e_i^2 = \\sum (Y_i - \\hat{Y}_i)^2\\)。",points:1,chapterId:2},{id:13,stem:"假定满足经典线性回归假设，关于 OLS 样本回归直线 \\(\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i\\) 的性质，不正确的是（ ）。",options:{A:"必然通过样本均值点 \\((\\bar{X}, \\bar{Y})\\)",B:"残差 \\(e_i\\) 的均值为 0（常数）",C:"拟合值 \\(\\hat{Y}_i\\) 的平均值与 \\(Y_i\\) 的平均值相等",D:"残差 \\(e_i\\) 与解释变量 \\(X_i\\) 之间存在一定相关性"},correctKey:"D",rationale:"2022–2023 期末单选第 3 题：由 OLS 正规方程必有 \\(\\sum e_i X_i = 0\\)，残差与 \\(X_i\\) 样本正交不相关。",points:1,chapterId:2},{id:14,stem:"参数估计量 \\(\\hat{\\beta}\\) 具备“有效性”是指（ ）。",options:{A:"\\(\\operatorname{Var}(\\hat{\\beta}) = 0\\)",B:"在所有线性无偏估计量中 \\(\\operatorname{Var}(\\hat{\\beta})\\) 最小",C:"\\(\\hat{\\beta} - \\beta = 0\\)",D:"残差平方和为零"},correctKey:"B",rationale:"有效性即最小方差性：相同样本下估计量的抽样波动最小。",points:1,chapterId:2},{id:15,stem:"总离差平方和 TSS、回归平方和 ESS 与残差平方和 RSS 的恒等关系是（ ）。",options:{A:"\\(RSS = TSS + ESS\\)",B:"\\(TSS = ESS + RSS\\)",C:"\\(ESS = RSS - TSS\\)",D:"\\(ESS = TSS + RSS\\)"},correctKey:"B",rationale:"总波动 = 被回归线解释的波动 + 未被解释的残差波动，即 \\(TSS = ESS + RSS\\)。",points:1,chapterId:2},{id:16,stem:"下面哪一组一元回归方程与相关系数必定是错误的？（ ）",options:{A:"\\(\\hat{Y} = 30 + 0.2X, \\; r = 0.8\\)",B:"\\(\\hat{Y} = -75 + 1.5X, \\; r = 0.91\\)",C:"\\(\\hat{Y} = 5 - 2.1X, \\; r = 0.78\\)",D:"\\(\\hat{Y} = -12 - 3.5X, \\; r = -0.96\\)"},correctKey:"C",rationale:"一元回归中斜率 \\(\\hat{\\beta}_1 = r \\cdot \\frac{S_Y}{S_X}\\)，故斜率与相关系数 \\(r\\) 必须同号！C 中斜率负而 \\(r\\) 正，必错。",points:1,chapterId:2},{id:17,stem:"已知两个正相关变量的一元线性回归模型 \\(R^2 = 0.64\\)，则二者的相关系数 \\(r\\) 为（ ）。",options:{A:"0.32",B:"0.40",C:"0.64",D:"0.80"},correctKey:"D",rationale:"一元回归中 \\(r^2 = R^2 = 0.64\\)，且两变量正相关，故 \\(r = +\\sqrt{0.64} = 0.80\\)。",points:1,chapterId:2},{id:18,stem:"用样本量 \\(n = 30\\) 估计一元线性回归模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)，在 \\(\\alpha = 0.05\\) 下检验 \\(H_0: \\beta_1 = 0\\)（双侧）的临界值为（ ）。",options:{A:"\\(t_{0.05}(30)\\)",B:"\\(t_{0.025}(30)\\)",C:"\\(t_{0.05}(28)\\)",D:"\\(t_{0.025}(28)\\)"},correctKey:"D",rationale:"双侧检验用 \\(\\alpha/2 = 0.025\\)，一元回归自由度为 \\(n - 2 = 30 - 2 = 28\\)。",points:1,chapterId:2},{id:19,stem:"在区间预测中，如果总体随机误差项方差 \\(\\sigma^2\\) 越大，则（ ）。",options:{A:"预测区间越宽，预测精度越低",B:"预测区间越宽，预测误差越小",C:"预测区间越窄，预测精度越高",D:"预测区间宽度不变"},correctKey:"A",rationale:"预测区间半宽正比于 \\(\\hat{\\sigma}\\)，随机波动越大，区间越宽、精度越低。",points:1,chapterId:2},{id:20,stem:"回归方程 \\(\\hat{Y} = 356 - 1.5X\\)（\\(X\\) 为产量台数，\\(Y\\) 为单位成本元/台）说明（ ）。",options:{A:"产量每增加 1 台，单位成本增加 356 元",B:"产量每增加 1 台，单位成本精确减少 1.5 元",C:"产量每增加 1 台，单位成本平均增加 356 元",D:"产量每增加 1 台，单位成本平均减少 1.5 元"},correctKey:"D",rationale:"回归方程刻画的是条件期望变化，必须强调“平均”减少 1.5 元。",points:1,chapterId:2},{id:21,stem:"与一元线性回归相比，多元线性回归模型新增的一条基本假定是（ ）。",options:{A:"随机干扰项期望为零",B:"随机干扰项同方差",C:"随机干扰项无自相关",D:"解释变量之间无完全多重共线性"},correctKey:"D",rationale:"多元回归需要 \\((X'X)\\) 可逆，因此必须新增解释变量矩阵 \\(X\\) 列满秩（无完全多重共线性）假定。",points:1,chapterId:3},{id:22,stem:"对于有截距的 \\(k\\) 元线性模型 \\(\\mathbf{Y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{u}\\)（样本量为 \\(n\\)），下列说法错误的是（ ）。",options:{A:"\\(\\mathbf{Y}\\) 是 \\(n \\times 1\\) 列向量",B:"\\(\\mathbf{X}\\) 是 \\(n \\times k\\) 矩阵",C:"\\(\\boldsymbol{\\beta}\\) 是 \\((k+1) \\times 1\\) 列向量",D:"\\(\\mathbf{u}\\) 是 \\(n \\times 1\\) 列向量"},correctKey:"B",rationale:"2019–2020 期末单选第 4 题：因为包含截距项，设计矩阵 \\(\\mathbf{X}\\) 必须多一列全 1 向量，维度应为 \\(n \\times (k+1)\\)。",points:1,chapterId:3},{id:23,stem:"在经典假设下用 OLS 估计有截距的 \\(k\\) 元模型，关于 \\(\\hat{\\boldsymbol{\\beta}}\\) 方差协方差矩阵的说法错误的是（ ）。",options:{A:"理论公式为 \\(\\sigma^2 (\\mathbf{X}'\\mathbf{X})^{-1}\\)",B:"它的对角线元素全部相等",C:"它的维度是 \\((k+1) \\times (k+1)\\)",D:"它是一个对称方阵"},correctKey:"B",rationale:"2019–2020 期末单选第 6 题：对角线元素为各参数的方差 \\(\\operatorname{Var}(\\hat{\\beta}_j)\\)，一般互不相等。",points:1,chapterId:3},{id:24,stem:"带截距的三元线性回归模型估计得 \\(\\sum e_i^2 = 800\\)，样本容量 \\(n = 24\\)，则 \\(\\hat{\\sigma}^2\\) 为（ ）。",options:{A:"33.33",B:"40.00",C:"38.09",D:"36.36"},correctKey:"B",rationale:"2022–2023 期末单选第 4 题：带截距三元共有 4 个参数，自由度 \\(24 - 4 = 20\\)，故 \\(\\hat{\\sigma}^2 = 800 / 20 = 40\\)。",points:1,chapterId:3},{id:25,stem:"关于调整可决系数 \\(\\bar{R}^2\\) 与普通可决系数 \\(R^2\\) 的关系，叙述不正确的是（ ）。",options:{A:"\\(\\bar{R}^2\\) 与 \\(R^2\\) 均非负",B:"判断多元回归模型拟合优度时一般使用 \\(\\bar{R}^2\\)",C:"模型包含的解释变量个数越多，\\(\\bar{R}^2\\) 与 \\(R^2\\) 相差越大",D:"只要包含截距在内的参数个数大于 1 且 \\(R^2 < 1\\)，则 \\(\\bar{R}^2 < R^2\\)"},correctKey:"A",rationale:"2022–2023 期末单选第 6 题：当拟合很差且解释变量过多时，\\(\\bar{R}^2\\) 完全可能为**负值**！",points:1,chapterId:3},{id:26,stem:"多元回归模型整体显著性 F 检验统计量（含截距，\\(k\\) 为解释变量个数）表示为（ ）。",options:{A:"\\(\\frac{ESS/(n-k-1)}{RSS/k}\\)",B:"\\(\\frac{ESS/k}{RSS/(n-k-1)}\\)",C:"\\(\\frac{R^2/(n-k-1)}{(1-R^2)/k}\\)",D:"\\(\\frac{TSS/k}{RSS/(n-k-1)}\\)"},correctKey:"B",rationale:"分子是解释部分的均方 \\(ESS/k\\)，分母是残差均方 \\(RSS/(n-k-1)\\)，等价于 \\(\\frac{R^2/k}{(1-R^2)/(n-k-1)}\\)。",points:1,chapterId:3},{id:27,stem:"当多元回归模型的 \\(R^2 = 1\\) 时，整体显著性检验统计量 \\(F\\) 的取值为（ ）。",options:{A:"-1",B:"0",C:"1",D:"\\(+\\infty\\)"},correctKey:"D",rationale:"\\(R^2 = 1\\) 时分母 \\(1 - R^2 = 0\\)，故 \\(F \\to +\\infty\\)。",points:1,chapterId:3},{id:28,stem:"在 \\(n = 30\\)、包含 3 个解释变量的带截距多元回归中，\\(R^2 = 0.8500\\)，则 \\(\\bar{R}^2\\) 约为（ ）。",options:{A:"0.8603",B:"0.8389",C:"0.8655",D:"0.8327"},correctKey:"D",rationale:"\\(\\bar{R}^2 = 1 - (1 - 0.85) \\times \\frac{30-1}{30-3-1} = 1 - 0.15 \\times \\frac{29}{26} \\approx 0.8327\\)。",points:1,chapterId:3},{id:29,stem:"以下模型中，属于（参数）线性回归模型的是（ ）。",options:{A:"\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i^2\\)",B:"\\(E(Y_i \\mid X_i) = \\beta_1 + \\sqrt{\\beta_2} X_i\\)",C:"\\(E(Y_i \\mid X_i) = \\beta_1 + \\beta_2^2 X_i\\)",D:"\\(Y_i = \\beta_1 + X_i / \\beta_2 + u_i\\)"},correctKey:"A",rationale:"2022–2023 期末单选第 2 题：只需看待估参数 \\(\\beta\\) 是否都是一次线性进入，变量 \\(X_i^2\\) 平方完全不影响参数线性性。",points:1,chapterId:4},{id:30,stem:"以下模型中，不属于参数线性回归模型的是（ ）。",options:{A:"\\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)",B:"\\(Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i\\)",C:"\\(Y_i = \\beta_1 + \\beta_2^2 X_i + u_i\\)",D:"\\(Y_i = \\beta_1 + \\beta_2 (1/X_i) + u_i\\)"},correctKey:"C",rationale:"2019–2020 期末单选第 2 题：C 中参数出现平方项 \\(\\beta_2^2\\)，不是参数线性模型。",points:1,chapterId:4},{id:31,stem:"估计得人均消费对人均收入的回归方程为 \\(\\ln \\hat{Y}_i = 2.00 + 0.75 \\ln X_i\\)，这表示收入每增加 1%，消费支出平均增加（ ）。",options:{A:"0.20%",B:"0.75%",C:"2.00%",D:"7.50%"},correctKey:"B",rationale:"2022–2023 期末单选第 1 题：双对数模型的斜率直接就是弹性，即 0.75%。",points:1,chapterId:4},{id:32,stem:"在半对数模型 \\(Y_i = \\beta_0 + \\beta_1 \\ln X_i + u_i\\) 中，参数 \\(\\beta_1\\) 表示（ ）。",options:{A:"\\(X\\) 的绝对变化引起 \\(Y\\) 的绝对变化",B:"\\(Y\\) 关于 \\(X\\) 的弹性",C:"\\(X\\) 的相对变化引起 \\(Y\\) 期望值的绝对变化",D:"\\(X\\) 的绝对变化引起 \\(Y\\) 的相对变化"},correctKey:"C",rationale:"线性-对数模型（lin-log）：\\(\\Delta Y \\approx \\beta_1 (\\Delta X / X)\\)，即 \\(X\\) 变 1%，\\(Y\\) 平均变 \\(\\beta_1/100\\) 单位。",points:1,chapterId:4},{id:33,stem:"在柯布—道格拉斯生产函数 \\(\\ln Q = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u\\) 中，若 \\(\\beta_1 + \\beta_2 = 1\\)，则表明（ ）。",options:{A:"规模报酬递增",B:"规模报酬递减",C:"规模报酬不变",D:"资本与劳动弹性相等"},correctKey:"C",rationale:"\\(\\beta_1 + \\beta_2 > 1\\) 递增、\\(= 1\\) 不变、\\(< 1\\) 递减。",points:1,chapterId:4},{id:34,stem:"下列哪一种数学表达式刻画了随机干扰项存在异方差性？（ ）",options:{A:"\\(E(u_i) = 0\\)",B:"\\(E(u_i u_j) = 0 \\;(i \\neq j)\\)",C:"\\(E(u_i^2) = \\sigma^2\\)（常数）",D:"\\(E(u_i^2) = \\sigma_i^2\\)（随 \\(i\\) 变化）"},correctKey:"D",rationale:"异方差即不同观测点的干扰项方差不再是同一常数，而是 \\(\\sigma_i^2\\)。",points:1,chapterId:5},{id:35,stem:"若回归模型存在异方差性，则普通最小二乘（OLS）估计量（ ）。",options:{A:"无偏且有效",B:"无偏且一致，但非有效",C:"有偏但有效",D:"有偏且非有效"},correctKey:"B",rationale:"异方差不破坏线性性与无偏性，但破坏最小方差性（非有效），且常规标准误有偏导致 t/F 检验失真。",points:1,chapterId:5},{id:36,stem:"下列方法中，不是用于检验异方差性的是（ ）。",options:{A:"怀特检验（White）",B:"戈里瑟检验（Glejser）",C:"戈德菲尔德—匡特检验（G-Q）",D:"方差膨胀因子检验（VIF）"},correctKey:"D",rationale:"VIF 是检验多重共线性的指标，不是检验异方差的方法。",points:1,chapterId:5},{id:37,stem:"给定模型 \\(Y_i = \\beta_1 + \\beta_2 X_i + u_i\\)，已知 \\(\\operatorname{Var}(u_i) = \\sigma^2 f(X_i)\\)，正确的 WLS 变换是两端同时（ ）。",options:{A:"除以 \\(f(X_i)\\)",B:"除以 \\(\\sqrt{f(X_i)}\\)",C:"除以 \\(f^2(X_i)\\)",D:"乘以 \\(f(X_i)\\)"},correctKey:"B",rationale:"2022–2023 期末单选第 8 题：除以标准差比例因子 \\(\\sqrt{f(X_i)}\\)，新误差方差为 \\(\\frac{\\sigma^2 f(X_i)}{f(X_i)} = \\sigma^2\\)。",points:1,chapterId:5},{id:38,stem:"如果随机干扰项方差正比于 \\(X_i^2\\)，用加权最小二乘法（WLS）修正时，乘数权重 \\(w_i\\) 应选为（ ）。",options:{A:"\\(w_i = 1 / S_{Y_i}\\)",B:"\\(w_i = 1 / X_i\\)",C:"\\(w_i = 1 / \\sqrt{X_i}\\)",D:"\\(w_i = 1 / \\hat{Y}_i\\)"},correctKey:"B",rationale:"2019–2020 期末单选第 7 题：\\(\\sqrt{X_i^2} = |X_i|\\)，故模型两边同除以 \\(X_i\\)（权重 \\(1/X_i\\)）。",points:1,chapterId:5},{id:39,stem:"正确表达随机干扰项存在序列相关（自相关）的是（ ）。",options:{A:"\\(\\operatorname{Cov}(u_i, u_j) \\neq 0 \\;(i \\neq j)\\)",B:"\\(\\operatorname{Cov}(u_i, u_j) = 0 \\;(i \\neq j)\\)",C:"\\(\\operatorname{Cov}(X_i, X_j) \\neq 0 \\;(i \\neq j)\\)",D:"\\(\\operatorname{Cov}(X_i, u_i) \\neq 0\\)"},correctKey:"A",rationale:"序列相关专指不同时期/个体随机干扰项之间相关，不是 \\(X\\) 自身相关。",points:1,chapterId:6},{id:40,stem:"关于 Durbin-Watson（DW）检验适用条件的说法，错误的是（ ）。",options:{A:"解释变量 \\(X\\) 非随机",B:"主模型不包含截距项",C:"随机干扰项为一阶自回归 AR(1) 形式",D:"解释变量中不含因变量的滞后项"},correctKey:"B",rationale:"2019–2020 期末单选第 10 题：DW 检验**必须**要求主模型**包含截距项**！",points:1,chapterId:6},{id:41,stem:"已知回归模型 DW 统计量的值为 0.74，则相应的广义差分变量应为（ ）。",options:{A:"\\(Y_t - 0.63 Y_{t-1}, \\; X_t - 0.63 X_{t-1}\\)",B:"\\(Y_t - 0.74 Y_{t-1}, \\; X_t - 0.74 X_{t-1}\\)",C:"\\(Y_t - 0.26 Y_{t-1}, \\; X_t - 0.26 X_{t-1}\\)",D:"\\(Y_t - 0.37 Y_{t-1}, \\; X_t - 0.37 X_{t-1}\\)"},correctKey:"A",rationale:"2022–2023 期末单选第 9 题：\\(\\hat{\\rho} = 1 - DW/2 = 1 - 0.74/2 = 0.63\\)。",points:1,chapterId:6},{id:42,stem:"在 DW 检验中，若计算得到的 \\(DW\\) 值落在 \\(d_L < DW < d_U\\) 区间内，则结论是（ ）。",options:{A:"存在一阶正自相关",B:"存在一阶负自相关",C:"不存在一阶自相关",D:"无法判定（不确定区域）"},correctKey:"D",rationale:"\\([d_L, d_U]\\) 与 \\([4-d_U, 4-d_L]\\) 是 DW 检验的两个盲区，不能下结论。",points:1,chapterId:6},{id:43,stem:"一阶差分法修正自相关主要适用于一阶自相关系数 \\(\\rho\\) 满足（ ）的情形。",options:{A:"\\(\\rho \\approx 0\\)",B:"\\(\\rho \\approx 1\\)",C:"\\(\\rho \\approx -1\\)",D:"\\(0 < \\rho < 0.3\\)"},correctKey:"B",rationale:"一阶差分相当于取 \\(\\rho = 1\\) 的广义差分特例，仅在 \\(\\rho\\) 非常接近 1 时效果好。",points:1,chapterId:6},{id:44,stem:"对于二元回归模型，下列哪种关系表明存在多重共线性但不是完全共线性？（ ）",options:{A:"\\(X_{1i} + \\frac{1}{2} X_{2i} = 0\\)",B:"\\(X_{1i} e^{X_{2i}} + v_i = 0\\)",C:"\\(X_{1i} + \\frac{1}{2} X_{2i} + v_i = 0\\)（\\(v_i\\) 为小随机项）",D:"\\(X_{1i} + e^{X_{2i}} + v_i = 0\\)"},correctKey:"C",rationale:"2022–2023 期末单选第 7 题：A 是完全共线性；B、D 是非线性关系；C 是带随机项的近似线性关系。",points:1,chapterId:7},{id:45,stem:"用方差膨胀因子（VIF）诊断多重共线性时，经验上当 \\(VIF_j\\) 大于（ ）时认为存在严重多重共线性。",options:{A:"1",B:"3",C:"5",D:"10"},correctKey:"D",rationale:"2022–2023 期末单选第 5 题：教材与本课采用经验阈值 \\(VIF_j > 10\\)（对应辅助回归 \\(R_j^2 > 0.9\\)）。",points:1,chapterId:7},{id:46,stem:"如果模型存在较严重的多重共线性但仍坚持用 OLS 估计，下列说法错误的是（ ）。",options:{A:"在相同相关结构下模型的预测功能仍可能有意义",B:"参数估计量仍旧是无偏的",C:"在线性无偏估计量中 OLS 方差仍旧是最小的",D:"变量的显著性检验（t 检验）必然更显著"},correctKey:"D",rationale:"2019–2020 期末单选第 8 题：多重共线性会放大方差、压小 \\(|t|\\) 值，导致变量显著性检验难以拒绝原假设。",points:1,chapterId:7},{id:47,stem:"选择工具变量 \\(Z\\) 替代内生解释变量时，不需要满足的条件是（ ）。",options:{A:"与所替代的内生解释变量高度相关",B:"与随机干扰项不相关",C:"工具变量不能是随机变量",D:"与模型中其他外生解释变量不高度相关"},correctKey:"C",rationale:"2019–2020 期末单选第 9 题：工具变量完全可以是随机变量（如父母受教育年限、季度出生虚拟变量等），只要满足相关性与外生性即可。",points:1,chapterId:8},{id:48,stem:"使用两阶段最小二乘法（2SLS）或工具变量法（IV）得到的参数估计量具有的统计性质是（ ）。",options:{A:"小样本无偏、大样本一致",B:"小样本有偏、大样本一致",C:"小样本无偏、大样本不一致",D:"小样本有偏、大样本不一致"},correctKey:"B",rationale:"IV/2SLS 属于大样本渐近估计方法，小样本通常有偏，但样本量足够大时依概率收敛于真值（一致）。",points:1,chapterId:8},{id:49,stem:"对于含有截距项的线性回归模型，将具有 \\(m\\) 个互斥属性的定性变量引入模型，需要设置的虚拟变量个数是（ ）。",options:{A:"\\(m\\)",B:"\\(m - 1\\)",C:"\\(m + 1\\)",D:"\\(m - k\\)"},correctKey:"B",rationale:"2022–2023 期末单选第 10 题：留出一个类别作为基准组（由截距承载），避免虚拟变量陷阱。",points:1,chapterId:8},{id:50,stem:"当两个时间序列本身不平稳且无协整关系时直接做 OLS 回归，最容易出现（ ）。",options:{A:"高 \\(R^2\\)、高 \\(t\\) 值、极低 \\(DW\\) 值的伪回归",B:"低 \\(R^2\\)、低 \\(t\\) 值、\\(DW \\approx 2\\)",C:"完全多重共线性",D:"虚拟变量陷阱"},correctKey:"A",rationale:"Granger-Newbold 经验法则：若 \\(R^2 > DW\\)，需高度警惕非平稳时间序列引发的伪回归。",points:1,chapterId:8}],Te=[{id:1,chapterId:4,title:"【2019–2020真题】工资二次项模型：线性判定、拟合对比、置信区间与拐点",question:`研究者收集了 \\(n = 9799\\) 名劳动者的工资（\\(wage\\)）与工作年限（\\(exper\\)）数据，估计两个模型：

- 模型(1)：\\(wage_i = \\beta_1 + \\beta_2 exper_i + u_{1i}\\)，结果：\\(\\hat{\\beta}_1 = 21.20411\\)，\\(\\hat{\\beta}_2 = 0.099198\\)，\\(R^2 = 0.006365\\)，\\(\\bar{R}^2 = 0.006264\\)，\\(SER = 16.02263\\)，\\(RSS = 2515131\\)。
- 模型(2)：\\(wage_i = \\alpha_1 + \\alpha_2 exper_i + \\alpha_3 exper_i^2 + u_{2i}\\)，结果：\\(\\hat{\\alpha}_1 = 16.22919\\)，\\(\\hat{\\alpha}_2 = 0.695976\\)（\\(se = 0.044243\\)），\\(\\hat{\\alpha}_3 = -0.012563\\)（\\(se = 0.000894\\)），\\(R^2 = 0.025998\\)，\\(\\bar{R}^2 = 0.025799\\)，\\(SER = 15.86436\\)，\\(RSS = 2465436\\)。

已知 \\(t_{0.975}(9796) = 1.9602\\)。请完成：
1. 判断模型(1)和模型(2)是否都是线性回归模型？说明理由。
2. 哪个模型对样本数据拟合更好？说明理由。
3. 计算模型(2)中 \\(\\alpha_2\\)（\\(exper\\) 系数）的 95% 置信区间（保留 4 位小数）。
4. 根据模型(2)，工作多少年时工资达到最高？（结果保留整数）`,totalPoints:10,recitationQuestionId:31,sampleAnswer:`**第 1 步：判断是否为线性回归模型（2分）**
都是线性回归模型。
理由：计量经济学的“线性”指的是**对参数 \\(\\beta, \\alpha\\) 线性**，不要求对变量 \\(exper\\) 线性；模型(2)中虽然出现 \\(exper^2\\)，但待估参数 \\(\\alpha_1, \\alpha_2, \\alpha_3\\) 全是一次项。

**第 2 步：比较拟合优度（2分）**
模型(2)拟合更好。
因为与模型(1)相比，模型(2)的：
- 调整可决系数更大：\\(\\bar{R}^2: 0.025799 > 0.006264\\)；
- 回归标准误更小：\\(SER: 15.86436 < 16.02263\\)；
- 残差平方和更小：\\(RSS: 2465436 < 2515131\\)。

**第 3 步：计算 \\(\\alpha_2\\) 的 95% 置信区间（4分）**
找数：\\(\\hat{\\alpha}_2 = 0.695976\\)，\\(se(\\hat{\\alpha}_2) = 0.044243\\)，\\(t_{0.025}(9796) = 1.9602\\)。
算半宽：
$$1.9602 \\times 0.044243 = 0.086725$$
算下限：
$$0.695976 - 0.086725 = 0.609251 \\approx 0.6093$$
算上限：
$$0.695976 + 0.086725 = 0.782701 \\approx 0.7827$$
结论：\\(\\alpha_2\\) 的 95% 置信区间为 \\([0.6093, \\; 0.7827]\\)。

**第 4 步：求最高工资对应工作年限拐点（2分）**
因为二次项系数 \\(\\hat{\\alpha}_3 = -0.012563 < 0\\)，抛物线开口向下，存在最大值。
令一阶导数为 0：
$$\\frac{\\partial \\widehat{wage}}{\\partial exper} = 0.695976 + 2 \\times (-0.012563) \\cdot exper = 0$$
解得：
$$exper^* = -\\frac{0.695976}{2 \\times (-0.012563)} = \\frac{0.695976}{0.025126} \\approx 27.6994 \\approx 28\\text{（年）}$$`,rubricPoints:[{point:"正确判断两模型均为参数线性回归模型",score:2},{point:"依据 \\(\\bar{R}^2\\)/SER/RSS 正确判断模型(2)拟合更好",score:2},{point:"正确算出 \\(\\alpha_2\\) 的 95% 置信区间 [0.6093, 0.7827]",score:4},{point:"正确求导求出最高工资拐点约 28 年",score:2}]},{id:2,chapterId:8,title:"【2019–2020真题】工资完备虚拟变量与交互项模型读表分析",question:`基于同一批工资调查数据（\\(n=9799\\)），建立模型(3)：
$$wage_i = \\gamma_1 + \\gamma_2 educ_i + \\gamma_3 exper_i + \\gamma_4 west_i + \\gamma_5 mid_i + \\gamma_6 south_i + \\gamma_7 black_i + \\gamma_8 female_i + \\gamma_9 black_i \\cdot female_i + v_i$$
主要 EViews 输出系数如下（括号内为 p 值）：
- \\(C: -15.32428 \\;(0.0000)\\)
- \\(EDUC: 2.619504 \\;(0.0000)\\)
- \\(EXPER: 0.191707 \\;(0.0000)\\)
- \\(WEST: 0.291797 \\;(0.5062)\\)
- \\(MID: -2.174738 \\;(0.0000)\\)
- \\(SOUTH: -0.681550 \\;(0.0995)\\)
- \\(BLACK: -4.317660 \\;(0.0000)\\)
- \\(FEMALE: -4.209497 \\;(0.0000)\\)
- \\(BLACK \\times FEMALE: 3.260838 \\;(0.0012)\\)

请回答：
1. 指出该模型的参照组（基准组）群体是什么？
2. 计算“东北地区、白人、男性，教育 14 年、工作 23 年”的期望工资（保留 2 位小数）。
3. 相对东北地区，其他三个地区的工资差值分别是多少？在 5% 显著性水平下是否显著？
4. 种族和性别是否存在显著的交互影响？说明理由。`,totalPoints:10,recitationQuestionId:60,sampleAnswer:`**第 1 步：找参照组/基准组（2分）**
把公式里**没出现**的类别捡回来：
- 地区缺 \`northeast\` → 东北地区；
- 种族缺 \`white\` → 白人；
- 性别缺 \`male\` → 男性。
所以基准组群体为：**东北地区、白人、男性**。

**第 2 步：计算基准组特定个体的期望工资（3分）**
因为该个体属于基准组，所有虚拟变量全部取 0：
$$E(wage) = \\hat{\\gamma}_1 + \\hat{\\gamma}_2 \\times 14 + \\hat{\\gamma}_3 \\times 23$$
逐项代入：
$$= -15.32428 + 2.619504 \\times 14 + 0.191707 \\times 23$$
先算乘法：
$$2.619504 \\times 14 = 36.673056$$
$$0.191707 \\times 23 = 4.409261$$
再求和：
$$= -15.32428 + 36.673056 + 4.409261 = 25.758037 \\approx 25.76$$

**第 3 步：其他三地区相对东北地区的差值与显著性（3分）**
在 \\(\\alpha = 0.05\\) 下看 p 值：
- 西部（WEST）：差值 **+0.2918**，\\(p = 0.5062 > 0.05\\)，**不显著**；
- 中部（MID）：差值 **-2.1747**，\\(p = 0.0000 < 0.05\\)，**显著**（比东北显著低约 2.17）；
- 南部（SOUTH）：差值 **-0.6816**，\\(p = 0.0995 > 0.05\\)，**不显著**（仅在 10% 水平显著）。

**第 4 步：判断种族×性别交互项（2分）**
存在显著的交互影响。
因为交互项 \\(BLACK \\times FEMALE\\) 的系数为 \\(3.260838\\)，对应 \\(p = 0.0012 < 0.05\\)，统计显著。`,rubricPoints:[{point:"正确指出基准组为“东北地区、白人、男性”",score:2},{point:"正确算出期望工资 25.76",score:3},{point:"准确列出三地区差值并正确用 p 值判断 5% 显著性",score:3},{point:"正确依据交互项 p=0.0012 判断存在显著交互影响",score:2}]},{id:3,chapterId:3,title:"【2022–2023真题第1–3题】交通事故回归表基准组、预测与空白项 a/b/c 求解",question:`收集 1981M01–1989M12 月度数据（\\(n = 108\\)），以致命交通事故率 \\(PRCFAT\\) 为因变量，构建模型(1)：
$$PRCFAT_t = \\beta_1 + \\beta_2 FEB_t + \\dots + \\beta_{10} OCT_t + \\beta_{11} NOV_t + \\beta_{12} DEC_t + \\beta_{13} UNEM_t + u_t$$
部分 EViews 输出如下：
- \\(C: 0.729122 \\;(se = 0.039315)\\)
- \\(OCT: 0.114739 \\;(se = 0.034038)\\)
- \\(UNEM: 0.010225 \\;(se = 0.003975, \\; t = a)\\)
- \\(R^2 = 0.541818\\)，Adjusted R-squared = \\(b\\)，F-statistic = \\(c\\)，\\(RSS = 0.488077\\)。

请完成：
1. 指出基础组是什么，并写出基础组期望致命交通事故率的理论表达式。
2. 给定失业率 \\(UNEM = 10\\)，计算 10 月份致命交通事故率的估计值（保留 2 位小数）。
3. 分别计算空白项 \\(a\\)、\\(b\\)、\\(c\\)（保留 4 位小数）。`,totalPoints:10,recitationQuestionId:23,sampleAnswer:`**第 1 步：确定基础组与理论表达式（2分）**
12 个月中唯独没放入模型的是 1 月份（\`JAN\`），故基础组为 **1 月份**。
当 \\(FEB = MAR = \\dots = DEC = 0\\) 时，基础组理论表达式为：
$$E(PRCFAT_t \\mid \\text{1月}, UNEM_t) = \\beta_1 + \\beta_{13} UNEM_t$$

**第 2 步：计算 10 月、\\(UNEM = 10\\) 的估计值（2分）**
此时 \\(OCT = 1\\)，其余月份虚拟变量均为 0：
$$\\widehat{PRCFAT} = \\hat{\\beta}_1 + \\hat{\\beta}_{10} + \\hat{\\beta}_{13} \\times 10$$
代入数值：
$$= 0.729122 + 0.114739 + 0.010225 \\times 10$$
$$= 0.843861 + 0.102250 = 0.946111 \\approx 0.95$$

**第 3 步：逐项求解空白项 a、b、c（6分）**
注意参数个数：11 个月份虚拟变量 + 1 个失业率 = **\\(k = 12\\)** 个解释变量（共 \\(k+1 = 13\\) 个待估参数），样本量 \\(n = 108\\)，残差自由度 \\(n - k - 1 = 108 - 12 - 1 = 95\\)。

- **求 \\(a\\)（UNEM 的 t 统计量）**：
$$a = \\frac{\\hat{\\beta}_{13}}{se(\\hat{\\beta}_{13})} = \\frac{0.010225}{0.003975} \\approx 2.5723$$

- **求 \\(b\\)（调整可决系数 \\(\\bar{R}^2\\)）**：
$$b = 1 - (1 - R^2) \\cdot \\frac{n - 1}{n - k - 1} = 1 - (1 - 0.541818) \\cdot \\frac{107}{95}$$
$$= 1 - 0.458182 \\times 1.126316 = 1 - 0.516057 \\approx 0.4839$$

- **求 \\(c\\)（整体显著性 F 统计量）**：
$$c = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)} = \\frac{0.541818 / 12}{0.458182 / 95}$$
$$= \\frac{0.0451515}{0.00482297} \\approx 9.3618$$`,rubricPoints:[{point:"正确指出 1 月为基准组并写出理论表达式",score:2},{point:"正确算出 10 月估计值 0.95",score:2},{point:"正确算出 a = 2.5723",score:2},{point:"正确算出 b = 0.4839",score:2},{point:"正确算出 c = 9.3618",score:2}]},{id:4,chapterId:8,title:"【2022–2023真题第4题】虚拟变量“换基准组”系数换算",question:`延续上题交通事故案例，原模型(1)以 **1 月** 为基准组：
$$PRCFAT_t = \\beta_1 + \\beta_2 FEB_t + \\dots + \\beta_{10} OCT_t + \\beta_{11} NOV_t + \\beta_{12} DEC_t + \\beta_{13} UNEM_t + u_t$$
已知原模型估计值：\\(\\hat{\\beta}_1 = 0.729122\\)，\\(\\hat{\\beta}_{10} = 0.114739\\)，\\(\\hat{\\beta}_{12} = 0.019150\\)，\\(\\hat{\\beta}_{13} = 0.010225\\)。

现在研究人员改用 **12 月** 为新基准组，建立模型(2)：
$$PRCFAT_t = \\alpha_1 + \\alpha_2 JAN_t + \\dots + \\alpha_{11} OCT_t + \\alpha_{12} NOV_t + \\alpha_{13} UNEM_t + u_t$$
求参数估计值 \\(\\hat{\\alpha}_1\\)、\\(\\hat{\\alpha}_{11}\\)、\\(\\hat{\\alpha}_{13}\\)（保留 4 位小数），并用“绝对高度法”反验 10 月、\\(UNEM=10\\) 的预测值是否完全一致。`,totalPoints:10,recitationQuestionId:61,sampleAnswer:`**小白直觉（“量身高”原理）**
换基准组只是**换了一把尺子的零刻度**，每个月自己的“真实绝对高度”和失业率的影响根本没变！

**第 1 步：先把原模型里相关月份的“绝对截距高度”算出来（3分）**
- 1 月高度 = \\(\\hat{\\beta}_1 = 0.729122\\)
- 10 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{10} = 0.729122 + 0.114739 = 0.843861\\)
- 12 月高度 = \\(\\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272\\)

**第 2 步：算出新模型(2)的 3 个目标系数（5分）**
- 新截距 \\(\\hat{\\alpha}_1\\) 就是**新基准组（12 月）自己的高度**：
$$\\hat{\\alpha}_1 = \\hat{\\beta}_1 + \\hat{\\beta}_{12} = 0.729122 + 0.019150 = 0.748272 \\approx 0.7483$$

- 新 10 月系数 \\(\\hat{\\alpha}_{11}\\) 就是**10 月高度减 12 月高度**：
$$\\hat{\\alpha}_{11} = \\hat{\\beta}_{10} - \\hat{\\beta}_{12} = 0.114739 - 0.019150 = 0.095589 \\approx 0.0956$$

- 新失业率斜率 \\(\\hat{\\alpha}_{13}\\) **完全不变**：
$$\\hat{\\alpha}_{13} = \\hat{\\beta}_{13} = 0.010225 \\approx 0.0102$$

**第 3 步：代入反验（2分）**
用模型(2)算 10 月、\\(UNEM = 10\\) 的预测值：
$$\\widehat{PRCFAT} = 0.748272 + 0.095589 + 0.010225 \\times 10 = 0.946111 \\approx 0.95$$
与模型(1)算出的 \\(0.946111\\) **小数点后 6 位一模一样**，换算 100% 正确！`,rubricPoints:[{point:"正确求得新截距 \\(\\hat{\\alpha}_1 = 0.7483\\)",score:3},{point:"正确求得新 10 月虚拟变量系数 \\(\\hat{\\alpha}_{11} = 0.0956\\)",score:3},{point:"明确指出斜率 \\(\\hat{\\alpha}_{13} = 0.0102\\) 不变",score:2},{point:"成功反验预测值仍为 0.9461（0.95）",score:2}]},{id:5,chapterId:6,title:"【2022–2023真题第5–7题】DW 检验、自相关系数与 Newey-West HAC 矫正",question:`延续交通事故回归模型(1)（\\(n = 108\\)）：
- OLS 回归报出 \\(DW = 0.844303\\)，\\(R^2 = 0.541818\\)，\\(\\bar{R}^2 = 0.483943\\)。
- 已知 \\(\\alpha = 0.05\\) 时临界值 \\(d_L = 1.42\\)，\\(d_U = 1.94\\)。
- 随后对残差做无截距辅助回归 \\(e_t = 0.569560 e_{t-1} + v_t\\)（\\(t = 7.209270, \\; p = 0.0000\\)）。
- 最后研究者使用 **HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = 5.0000)** 重估，发现所有变量 Coefficient 与 \\(R^2\\) 均未变化，但 Std. Error、t-Statistic、Prob. 明显变化（例如 \`OCT\` 的 \\(se\\) 从 0.034038 变为 0.030239，\`UNEM\` 的 \\(t\\) 从 2.5723 变为 2.4929）。

请完成：
1. 完成 DW 检验并给出检验结论。
2. 利用 DW 值估算一阶自相关系数 \\(\\hat{\\rho}\\)（保留 4 位小数），并与辅助回归系数对比。
3. 指出图 3 所采用的矫正方法名称，并说明矫正前后系数、标准误与检验指标的主要变化。`,totalPoints:10,recitationQuestionId:45,sampleAnswer:`**第 1 步：完成 DW 检验（4分）**
- 提出假设：\\(H_0: \\rho = 0\\)（不存在一阶自相关）；\\(H_1: \\rho \\neq 0\\)（存在一阶自相关）。
- 找临界值：\\(d_L = 1.42\\)，\\(d_U = 1.94\\)。
- 比较判断：
$$0 < DW = 0.844303 < d_L = 1.42$$
- 结论：在 95% 置信水平下拒绝 \\(H_0\\)，模型随机干扰项存在显著的**一阶正自相关**。

**第 2 步：估算 \\(\\hat{\\rho}\\) 并对比辅助回归（3分）**
利用近似公式：
$$\\hat{\\rho} \\approx 1 - \\frac{DW}{2} = 1 - \\frac{0.844303}{2} = 1 - 0.422152 = 0.577848 \\approx 0.5778$$
对比辅助回归结果 \\(e_t = 0.569560 e_{t-1}\\)（\\(p = 0.0000\\)）：两者数值非常接近（均在 0.57~0.58 附近），互相印证存在明显一阶正自相关。

**第 3 步：识别矫正方法及前后变化（3分）**
- 方法名称：**Newey-West HAC 稳健标准误法**（异方差与自相关一致协方差矩阵法）。
- 矫正前后主要变化：
  1. **不变项**：所有回归系数点估计值（Coefficient）、\\(R^2\\)、\\(\\bar{R}^2\\)、RSS、SER、AIC/SC 与 DW 值均完全不变（因为并未改变 OLS 点估计公式）。
  2. **变化项**：参数标准误（Std. Error）、\\(t\\) 统计量及对应 \\(p\\) 值被修正，并额外报告了 **Wald F-statistic = 8.876869**（\\(p = 0.0000\\)），从而恢复了大样本下假设检验的可靠性。`,rubricPoints:[{point:"规范写出假设并准确判定存在一阶正自相关",score:4},{point:"正确算出 \\(\\hat{\\rho} = 0.5778\\) 并与辅助回归 0.5696 对比",score:3},{point:"准确识别 Newey-West HAC 法并列出不变/变化指标",score:3}]},{id:6,chapterId:2,title:"【试题五第26题】一元线性回归 OLS 手算与可决系数",question:`根据某地区居民过去 10 年（\\(n = 10\\)）的人均年储蓄额 \\(Y\\) 和人均年收入额 \\(X\\) 的历史数据，算得：
- \\(\\sum X_i = 293\\)
- \\(\\sum Y_i = 81\\)
- \\(\\sum (X_i - \\bar{X})(Y_i - \\bar{Y}) = 200.7\\)
- \\(\\sum (X_i - \\bar{X})^2 = 992.1\\)
- \\(\\sum (Y_i - \\bar{Y})^2 = 44.9\\)

求：（1）储蓄 \\(Y\\) 关于收入 \\(X\\) 的 OLS 线性回归方程；（2）该回归方程的可决系数 \\(R^2\\)（结果均保留 4 位小数）。`,totalPoints:10,recitationQuestionId:11,sampleAnswer:`**第 1 步：算均值 \\(\\bar{X}\\) 与 \\(\\bar{Y}\\)（2分）**
$$\\bar{X} = \\frac{293}{10} = 29.3$$
$$\\bar{Y} = \\frac{81}{10} = 8.1$$

**第 2 步：算斜率估计值 \\(\\hat{\\beta}_1\\)（3分）**
$$\\hat{\\beta}_1 = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\frac{200.7}{992.1} \\approx 0.2023$$

**第 3 步：算截距估计值 \\(\\hat{\\beta}_0\\)（2分）**
$$\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X} = 8.1 - 0.2023 \\times 29.3$$
$$= 8.1 - 5.92739 = 2.17261 \\approx 2.1727$$
（注：用未四舍五入的 \\(\\hat{\\beta}_1 = 0.202298\\) 得 \\(2.1727\\)）
写出样本回归方程：
$$\\hat{Y}_i = 2.1727 + 0.2023 X_i$$

**第 4 步：算可决系数 \\(R^2\\)（3分）**
先算回归平方和 ESS：
$$ESS = \\hat{\\beta}_1^2 \\sum (X_i - \\bar{X})^2 = \\frac{200.7^2}{992.1} = \\frac{40280.49}{992.1} \\approx 40.6012$$
再算 \\(R^2\\)：
$$R^2 = \\frac{ESS}{TSS} = \\frac{40.6012}{44.9} \\approx 0.9043$$
含义：收入变动能解释人均年储蓄额总波动的 **90.43%**。`,rubricPoints:[{point:"正确算出均值 29.3 和 8.1",score:2},{point:"正确算出斜率 0.2023",score:3},{point:"正确算出截距 2.1727 并写出回归方程",score:2},{point:"正确算出可决系数 0.9043",score:3}]},{id:7,chapterId:5,title:"【试题五第27题】Goldfeld-Quandt（G-Q）分段异方差检验",question:`收集某商品在 \\(n = 26\\) 个城市的销售量 \\(Y\\) 和销售价格 \\(X\\) 的横截面数据，做一元线性回归。将 26 组数据按 \\(X\\) 从大到小排序，中间剔除 \\(c = 0\\) 组：
- 前 13 组（高价组）回归残差平方和 \\(RSS_1 = 1536.8\\)；
- 后 13 组（低价组）回归残差平方和 \\(RSS_2 = 377.17\\)。

已知 \\(F_{0.05}(11, 11) = 2.82\\)，\\(F_{0.05}(12, 12) = 2.69\\)。
1. 在 5% 显著性水平下检验是否存在异方差性。
2. 简要说明存在异方差会对 OLS 分析造成什么影响。`,totalPoints:10,recitationQuestionId:35,sampleAnswer:`**第 1 步：确定假设与自由度（3分）**
- \\(H_0\\)：随机干扰项同方差（\\(\\sigma_1^2 = \\sigma_2^2\\)）；
- \\(H_1\\)：随机干扰项存在异方差（\\(\\sigma_1^2 > \\sigma_2^2\\)）。
- 一元回归含 2 个参数（\\(k+1=2\\)），每组样本量 \\(n_1 = n_2 = 13\\)，故分子、分母自由度均为：
$$df_1 = df_2 = 13 - 2 = 11$$

**第 2 步：计算 G-Q 检验 F 统计量并判断（4分）**
$$F = \\frac{RSS_1 / df_1}{RSS_2 / df_2} = \\frac{1536.8 / 11}{377.17 / 11} = \\frac{139.7091}{34.2882} \\approx 4.0746$$
查临界值 \\(F_{0.05}(11, 11) = 2.82\\)。
因为 \\(4.0746 > 2.82\\)，拒绝原假设 \\(H_0\\)，认定模型存在显著的**异方差性**。

**第 3 步：说明异方差后果（3分）**
1. OLS 估计量仍为线性、无偏、一致估计量，但**不再有效**（不是最小方差）。
2. 常规公式估计的参数方差**有偏**，导致 \\(t\\) 检验、\\(F\\) 检验和置信区间**失效**。
3. 区间预测精度下降。`,rubricPoints:[{point:"正确写出原/备择假设及自由度 (11, 11)",score:3},{point:"正确算出 F = 4.0746 > 2.82 并判定存在异方差",score:4},{point:"准确答出无偏非有效、检验失效、预测精度下降",score:3}]},{id:8,chapterId:2,title:"【试题一/八经典】系数、标准误与 t 值三角反推及置信区间",question:`（1）基于 1990–2003 年共 14 年数据估计 GDP 对 M1 的双对数模型：
$$\\widehat{\\ln(GDP)} = 1.37 + 0.76 \\ln(M1)$$
已知截距标准误 \\(se(\\hat{\\beta}_0) = 0.15\\)，斜率 \\(t\\) 值 \\(= 23\\)。请补全 \\(se(\\hat{\\beta}_1)\\) 和 \\(t(\\hat{\\beta}_0)\\)。

（2）基于 12 年数据估计消费函数 \\(\\hat{Y} = -231.80 + 0.7194 X\\)，\\(se = (0.9453, \\; 0.0217)\\)。已知 \\(t_{0.025}(10) = 2.228\\)，\\(t_{0.025}(12) = 2.179\\)。请检验斜率显著性并求其 95% 置信区间（保留 4 位小数）。`,totalPoints:10,recitationQuestionId:17,sampleAnswer:`**记住核心三角公式**：\\(t = \\frac{\\hat{\\beta}}{se(\\hat{\\beta})} \\iff se = \\frac{\\hat{\\beta}}{t}\\)

**第（1）题：补全空白项（4分）**
- 求斜率标准误：
$$se(\\hat{\\beta}_1) = \\frac{0.76}{23} \\approx 0.0330$$
- 求截距 t 值：
$$t(\\hat{\\beta}_0) = \\frac{1.37}{0.15} \\approx 9.1333$$

**第（2）题：斜率显著性检验（3分）**
- 样本量 \\(n = 12\\)，一元回归自由度 \\(n - 2 = 10\\)，双侧 \\(\\alpha = 0.05\\) 临界值 \\(t_{0.025}(10) = 2.228\\)。
- 计算斜率 t 值：
$$t_1 = \\frac{0.7194}{0.0217} \\approx 33.152$$
- 因为 \\(|t_1| = 33.152 > 2.228\\)，拒绝 \\(H_0: \\beta_1 = 0\\)，斜率高度显著。

**第（2）题：斜率 95% 置信区间（3分）**
算半宽：
$$2.228 \\times 0.0217 = 0.048348$$
算下限：
$$0.7194 - 0.048348 = 0.671052 \\approx 0.6711$$
算上限：
$$0.7194 + 0.048348 = 0.767748 \\approx 0.7677$$
斜率 95% 置信区间为 \\([0.6711, \\; 0.7677]\\)。`,rubricPoints:[{point:"正确反推 se = 0.0330 和 t = 9.1333",score:4},{point:"选对自由度 10 并算出 t1 = 33.152 显著",score:3},{point:"正确求出斜率 95% 置信区间 [0.6711, 0.7677]",score:3}]},{id:9,chapterId:3,title:"【试题一/八经典】方差分析表（ANOVA）补全与生产函数 F 检验",question:`（1）某三变量回归模型（含截距 + 2 个解释变量）方差分析表给出：\\(ESS = 65965\\)，\\(TSS = 66042\\)，TSS 自由度为 14。求样本容量 \\(n\\)、\\(RSS\\)、ESS 与 RSS 自由度、\\(R^2\\) 与 \\(\\bar{R}^2\\)（保留 4 位小数）。

（2）用 30 年数据估计生产函数 \\(\\widehat{\\ln Y} = 1.655 + 0.358 \\ln L + 0.745 \\ln K\\)，\\(R^2 = 0.955\\)。已知 \\(F_{0.05}(2, 27) = 3.42\\)。检验方程整体显著性并说明规模报酬情况。`,totalPoints:10,recitationQuestionId:24,sampleAnswer:`**第（1）题：补全 ANOVA 表（6分）**
- 样本容量：TSS 自由度为 \\(n - 1 = 14 \\implies n = 15\\)。
- 残差平方和：
$$RSS = TSS - ESS = 66042 - 65965 = 77$$
- 自由度：三变量（含截距，\\(k = 2\\)）下，ESS 自由度 \\(= k = 2\\)；RSS 自由度 \\(= n - k - 1 = 15 - 2 - 1 = 12\\)。
- 可决系数：
$$R^2 = \\frac{65965}{66042} \\approx 0.9988$$
- 调整可决系数：
$$\\bar{R}^2 = 1 - (1 - 0.998834) \\times \\frac{14}{12} \\approx 0.9986$$

**第（2）题：生产函数整体 F 检验（4分）**
- 原假设 \\(H_0: \\beta_L = \\beta_K = 0\\)；自由度 \\((k, n-k-1) = (2, 27)\\)。
- 计算 F 统计量：
$$F = \\frac{R^2 / 2}{(1 - R^2) / 27} = \\frac{0.955 / 2}{0.045 / 27} = \\frac{0.4775}{0.001667} = 286.5$$
- 因为 \\(286.5 > F_{0.05}(2, 27) = 3.42\\)，方程整体高度显著。
- 弹性之和 \\(0.358 + 0.745 = 1.103 > 1\\)，点估计初步显示可能存在**规模报酬递增**（若要严格检验需做受约束 F 检验 \\(H_0: \\beta_L + \\beta_K = 1\\)）。`,rubricPoints:[{point:"正确求出 n=15、RSS=77 与自由度 2/12",score:3},{point:"正确求出 R²=0.9988 与 adj-R²=0.9986",score:3},{point:"正确算出 F=286.5 并判定整体显著、解释弹性之和",score:4}]},{id:10,chapterId:3,title:"受约束回归 F 检验：检验多余变量是否可以联合剔除",question:`用 \\(n = 30\\) 组样本估计一个含截距、共有 \\(k_U = 4\\) 个解释变量的无约束模型：
$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + u$$
测得无约束残差平方和 \\(RSS_U = 100\\)。现在想检验两个变量能否同时剔除（即 \\(H_0: \\beta_3 = \\beta_4 = 0\\)），重估受约束模型测得 \\(RSS_R = 120\\)。
已知 \\(F_{0.05}(2, 25) = 3.39\\)。请执行受约束 F 检验并给出是否剔除 \\(X_3, X_4\\) 的结论。`,totalPoints:10,recitationQuestionId:25,sampleAnswer:`**第 1 步：写出原假设与备择假设（2分）**
- \\(H_0: \\beta_3 = \\beta_4 = 0\\)（\\(X_3, X_4\\) 可联合剔除，约束成立）
- \\(H_1: \\beta_3, \\beta_4\\) 不全为零（至少有一个需保留）

**第 2 步：找准约束个数与自由度（3分）**
- 约束条件个数（剔除变量数）：\\(q = 2\\)
- 无约束模型待估参数总数：\\(k_U + 1 = 4 + 1 = 5\\)
- 分母自由度：\\(n - k_U - 1 = 30 - 4 - 1 = 25\\)

**第 3 步：代入受约束 F 公式计算（3分）**
$$F = \\frac{(RSS_R - RSS_U) / q}{RSS_U / (n - k_U - 1)}$$
$$= \\frac{(120 - 100) / 2}{100 / 25} = \\frac{10}{4} = 2.5000$$

**第 4 步：查表对比下结论（2分）**
在 \\(\\alpha = 0.05\\) 下，\\(F = 2.5000 < F_{0.05}(2, 25) = 3.39\\)。
因此**不能拒绝原假设 \\(H_0\\)**，即没有充分证据表明 \\(X_3, X_4\\) 联合显著，可以考虑将它们从模型中剔除。`,rubricPoints:[{point:"正确写出原/备择假设",score:2},{point:"准确算出 q=2 与分母自由度 25",score:3},{point:"正确计算 F = 2.5000",score:3},{point:"正确与 3.39 比较并得出不拒绝原假设的结论",score:2}]},{id:11,chapterId:7,title:"VIF 多重共线性计算与 WLS 异方差模型变换（试题二第3题整合）",question:`（1）某三元回归模型中，将 \\(X_1\\) 对 \\(X_2, X_3\\) 辅助回归得 \\(R_1^2 = 0.92\\)；将 \\(X_2\\) 对 \\(X_1, X_3\\) 辅助回归得 \\(R_2^2 = 0.95\\)；将 \\(X_3\\) 对 \\(X_1, X_2\\) 辅助回归得 \\(R_3^2 = 0.40\\)。计算三个变量的 \\(VIF\\) 并判断哪些变量存在严重多重共线性。

（2）若模型 \\(Y_t = \\beta_1 + \\beta_2 X_t + u_t\\) 存在异方差 \\(\\operatorname{Var}(u_t) = \\sigma^2 X_t^3\\)（\\(X_t > 0\\)），写出 WLS 变换后的模型并证明新误差项同方差。`,totalPoints:10,recitationQuestionId:49,sampleAnswer:`**第（1）题：计算 VIF 并诊断多重共线性（5分）**
套用公式 \\(VIF_j = \\frac{1}{1 - R_j^2}\\)（经验阈值：\\(VIF > 10\\) 为严重）：
- \\(VIF_1 = \\frac{1}{1 - 0.92} = \\frac{1}{0.08} = 12.50 > 10\\)（严重多重共线性）
- \\(VIF_2 = \\frac{1}{1 - 0.95} = \\frac{1}{0.05} = 20.00 > 10\\)（严重多重共线性）
- \\(VIF_3 = \\frac{1}{1 - 0.40} = \\frac{1}{0.60} \\approx 1.67 < 10\\)（无严重共线性）
结论：\\(X_1\\) 与 \\(X_2\\) 之间存在严重的多重共线性。

**第（2）题：WLS 变换及同方差证明（5分）**
因为方差与 \\(X_t^3\\) 成正比，所以标准差与 \\(\\sqrt{X_t^3} = X_t^{3/2}\\) 成正比。
在原模型两边同时除以 \\(X_t^{3/2}\\)：
$$\\frac{Y_t}{X_t^{3/2}} = \\beta_1 \\frac{1}{X_t^{3/2}} + \\beta_2 \\frac{X_t}{X_t^{3/2}} + \\frac{u_t}{X_t^{3/2}}$$
令新误差项 \\(v_t = \\frac{u_t}{X_t^{3/2}}\\)，求其方差：
$$\\operatorname{Var}(v_t) = \\operatorname{Var}\\left(\\frac{u_t}{X_t^{3/2}}\\right) = \\frac{1}{X_t^3} \\operatorname{Var}(u_t) = \\frac{1}{X_t^3} \\cdot \\sigma^2 X_t^3 = \\sigma^2$$
新误差项方差为常数 \\(\\sigma^2\\)，成功恢复同方差！随后对变换后模型直接执行无截距 OLS 估计即可。`,rubricPoints:[{point:"正确算出 VIF1=12.50, VIF2=20.00, VIF3=1.67",score:3},{point:"依据 VIF>10 准确指出 X1 与 X2 严重共线性",score:2},{point:"正确写出同除以 X^(3/2) 的 WLS 变换模型",score:3},{point:"完整证明 Var(v_t) = σ² 恢复同方差",score:2}]},{id:12,chapterId:8,title:"Koyck 几何分布滞后模型：短期乘数、长期乘数与平均滞后期",question:`某消费对收入的无限分布滞后模型满足 Koyck 几何递减假设（\\(\\beta_j = \\beta_0 \\lambda^j, \\; 0 < \\lambda < 1\\)），经 Koyck 变换后估计得自回归模型：
$$\\hat{Y}_t = 12.5 + 0.40 X_t + 0.60 Y_{t-1}$$
请计算：
1. 短期（当期）乘数 \\(\\beta_0\\)；
2. 滞后 1 期与滞后 2 期的动态乘数 \\(\\beta_1, \\beta_2\\)；
3. 长期总乘数 \\(\\beta\\)；
4. 平均滞后期 \\(\\bar{j}\\)（并解释其经济含义）。`,totalPoints:10,recitationQuestionId:57,sampleAnswer:`**先对照 Koyck 变换标准形式**：
$$Y_t = \\alpha(1 - \\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + (u_t - \\lambda u_{t-1})$$
由估计方程直接读出：\\(\\hat{\\beta}_0 = 0.40\\)，\\(\\hat{\\lambda} = 0.60\\)。

**第 1 步：短期乘数（2分）**
$$\\beta_0 = 0.40$$
含义：收入 \\(X\\) 当期增加 1 单位，当期消费 \\(Y\\) 平均增加 **0.40** 单位。

**第 2 步：滞后 1 期与 2 期乘数（3分）**
- 滞后 1 期：\\(\\beta_1 = \\beta_0 \\lambda = 0.40 \\times 0.60 = 0.24\\)
- 滞后 2 期：\\(\\beta_2 = \\beta_0 \\lambda^2 = 0.40 \\times 0.60^2 = 0.144\\)

**第 3 步：长期总乘数（3分）**
无穷等比数列求和：
$$\\beta = \\sum_{j=0}^{\\infty} \\beta_0 \\lambda^j = \\frac{\\beta_0}{1 - \\lambda} = \\frac{0.40}{1 - 0.60} = \\frac{0.40}{0.40} = 1.00$$
含义：收入永久性增加 1 单位，全部影响释放完毕后消费累计增加 **1.00** 单位。

**第 4 步：平均滞后期（2分）**
$$\\bar{j} = \\frac{\\lambda}{1 - \\lambda} = \\frac{0.60}{1 - 0.60} = 1.5\\text{（期）}$$
含义：收入变动对消费的总影响平均需要 **1.5 期** 才能显现（中位滞后期约在此附近）。`,rubricPoints:[{point:"正确识别 β₀=0.40 与 λ=0.60",score:2},{point:"正确算出 β₁=0.24 与 β₂=0.144",score:3},{point:"正确算出长期总乘数 1.00",score:3},{point:"正确算出平均滞后期 1.5 期并解释含义",score:2}]}],vr=[{id:1,chapterId:2,title:"【2022–2023真题】正确设定的回归模型",question:"正确设置的回归模型，应该包含的内容有哪些？",totalPoints:6,sampleAnswer:`1. **选择了正确的变量**（2分）：纳入所有对被解释变量有重要影响的相关解释变量，不遗漏关键变量、不随意塞入无关变量。
2. **选择了正确的函数形式**（2分）：如线性、双对数、半对数或多项式等，符合经济理论与数据特征。
3. **符合随机干扰项与参数约束假设**（2分）：误差项满足零均值等基本假定，且模型能用随机数学方程准确刻画经济关系。`},{id:2,chapterId:2,title:"【2022–2023真题】随机误差项存在的原因",question:"在计量经济模型中，为什么会存在随机误差项（随机干扰项）？",totalPoints:6,sampleAnswer:`1. **被遗漏的影响因素**（1.5分）：理论或认知所限未纳入模型的重要或未知变量。
2. **众多细小随机因素与内在随机性**（1.5分）：大量微小但不可枚举的偶然因素及人类经济行为的内在随机波动。
3. **数据残缺与测量误差**（1.5分）：统计调查、口径差异或代理变量引入的观测误差。
4. **模型函数形式设定偏误**（1.5分）：用线性方程近似现实非线性关系产生的逼近误差。`},{id:3,chapterId:3,title:"【2022–2023真题】多元经典线性回归基本假设",question:"针对多元线性回归分析，经典线性回归模型（CLRM）假设包括哪些？",totalPoints:7,sampleAnswer:`1. **模型设定正确且参数线性**：变量选取与函数形式正确。
2. **解释变量具变异性且无完全多重共线性**：设计矩阵 \\(X\\) 列满秩（\\(\\operatorname{rank}(X) = k+1\\)）。
3. **条件零均值（严格外生性）**：\\(E(u_i \\mid X) = 0\\)，解释变量与干扰项不相关。
4. **同方差性**：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)（常数）。
5. **无序列相关性**：\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。
6. **正态性假设**：\\(u_i \\mid X \\sim N(0, \\sigma^2)\\)（用于精确的小样本 \\(t/F\\) 检验）。`},{id:4,chapterId:2,title:"【2022–2023真题】OLS 估计量统计性质与符号表达",question:"在满足古典假定条件下，一元线性回归模型的 OLS 估计量有哪些统计性质？并用符号（\\(\\beta_0, \\beta_1\\)）简要说明。",totalPoints:6,sampleAnswer:`1. **线性性**（2分）：\\(\\hat{\\beta}_0, \\hat{\\beta}_1\\) 都是观测值 \\(Y_i\\)（及干扰项 \\(u_i\\)）的线性组合，如 \\(\\hat{\\beta}_1 = \\sum w_i Y_i\\)。
2. **无偏性**（2分）：重复抽样下期望等于总体真值：\\(E(\\hat{\\beta}_0) = \\beta_0\\)，\\(E(\\hat{\\beta}_1) = \\beta_1\\)。
3. **有效性（最小方差性）**（2分）：在所有线性无偏估计量 \\(\\tilde{\\beta}_0, \\tilde{\\beta}_1\\) 中方差最小：\\(\\operatorname{Var}(\\hat{\\beta}_1) \\le \\operatorname{Var}(\\tilde{\\beta}_1)\\)，\\(\\operatorname{Var}(\\hat{\\beta}_0) \\le \\operatorname{Var}(\\tilde{\\beta}_0)\\)。三者合称 **BLUE**。`},{id:5,chapterId:1,title:"计量经济学与相关学科的关系",question:"简述计量经济学与经济学、统计学、数学三者之间的关系。",totalPoints:6,sampleAnswer:`1. **与经济学**：经济学提供定性理论与因果假设，计量经济学负责定量验证与发展理论。
2. **与统计学**：统计学提供数据收集与整理方法，计量经济学运用这些数据估计和检验经济关系。
3. **与数学**：数学提供模型表达、推导与求解工具，但计量经济学专用于经济领域且强调随机误差项。`},{id:6,chapterId:1,title:"计量经济模型四大应用领域",question:"简述计量经济模型的主要应用领域及各自原理。",totalPoints:6,sampleAnswer:`1. **结构分析**：通过弹性、乘数和比较静力分析研究变量间的定量影响。
2. **经济预测**：模拟历史数据规律，对未来经济指标做点预测与区间预测。
3. **政策评价**：通过工具-目标法或政策模拟比较不同政策方案的效果。
4. **检验与发展经济理论**：用真实数据验证理论假说是否与客观事实相符。`},{id:7,chapterId:1,title:"建立与应用计量经济模型的步骤与四大检验",question:"简述建立计量经济模型的基本步骤以及对模型的四类检验。",totalPoints:6,sampleAnswer:`**步骤**：理论陈述/设定模型 → 收集高质量样本数据 → 参数估计 → 模型检验 → 模型应用。
**四大检验**：
1. **经济意义检验**：核对参数符号、大小与经济关系是否合理；
2. **统计检验**：拟合优度 \\(R^2\\)、变量 \\(t\\) 检验、方程 \\(F\\) 检验；
3. **计量经济学检验**：异方差、序列相关、多重共线性、内生性与设定偏误检验；
4. **模型预测检验**：稳定性与样本外预测性能检验。`},{id:8,chapterId:2,title:"总体回归模型与样本回归模型的区别与联系",question:"简述总体回归模型（PRM）与样本回归模型（SRF）的区别与联系。",totalPoints:6,sampleAnswer:`**区别**：
1. 描述对象不同：PRM 刻画总体全部观测值规律，SRF 刻画抽样样本规律；
2. 已知性与随机性不同：PRM 参数 \\(\\beta\\) 是固定未知常数，SRF 参数 \\(\\hat{\\beta}\\) 是随样本变化的随机变量；
3. 误差项不同：PRM 含不可观测的随机干扰项 \\(u_i\\)，SRF 含可观测的样本残差 \\(e_i\\)。
**联系**：SRF 是 PRM 的估计式，建立 SRF 的目的正是为了推断和逼近未知的 PRM。`},{id:9,chapterId:2,title:"回归分析与相关分析的区别与联系",question:"简述回归分析与相关分析的联系与区别。",totalPoints:6,sampleAnswer:`**联系**：二者均研究变量间的非确定性统计依赖关系，相关分析是回归分析的基础，相关系数 \\(r\\) 与回归斜率符号一致（\\(r^2 = R^2\\)）。
**区别**：
1. 回归分析区分因果（有解释与被解释变量之分），相关分析地位对称；
2. 回归方程 \\(Y\\) 对 \\(X\\) 与 \\(X\\) 对 \\(Y\\) 不同，而 \\(r_{XY} = r_{YX}\\)；
3. 经典回归假定 \\(Y\\) 随机而 \\(X\\) 非随机，相关分析要求两变量均为随机变量。`},{id:10,chapterId:3,title:"多元回归为何做完 F 检验还要做 t 检验",question:"对于多元线性回归模型，为什么在通过了整体显著性 F 检验之后，还要对每个回归系数分别进行 t 检验？",totalPoints:6,sampleAnswer:`1. **检验假设不同**：F 检验检验所有解释变量对 \\(Y\\) 的**联合影响**（\\(H_0: \\beta_1 = \\dots = \\beta_k = 0\\)），拒绝 \\(H_0\\) 只说明“**至少有一个**”参数不为 0。
2. **不能推出单个显著**：即使整体显著，仍可能有部分变量对 \\(Y\\) 无显著影响（如出现多重共线性或混入无关变量），因此必须逐个做 \\(t\\) 检验甄别。
3. 注：只有在一元线性回归中，\\(F = t^2\\)，二者完全等价。`},{id:11,chapterId:3,title:"调整可决系数的公式与作用",question:"写出调整的可决系数 \\(\\bar{R}^2\\) 的公式，并说明其主要作用与与普通 \\(R^2\\) 的区别。",totalPoints:6,sampleAnswer:`**公式**：\\(\\bar{R}^2 = 1 - \\frac{RSS/(n-k-1)}{TSS/(n-1)} = 1 - (1 - R^2)\\frac{n-1}{n-k-1}\\)。
**作用**：
1. **消除解释变量数量干扰**：每增一个变量，只有其 \\(|t| > 1\\) 时 \\(\\bar{R}^2\\) 才会上升，避免盲目堆变量；
2. **跨模型可比**：可用于比较样本量或解释变量个数不同的多元回归模型拟合优度；
3. **取值特点**：普通 \\(R^2 \\in [0, 1]\\)，而 \\(\\bar{R}^2\\) 小于 \\(R^2\\) 且在极差拟合下可能为负。`},{id:12,chapterId:3,title:"受约束回归残差平方和性质",question:"为什么对回归模型施加约束条件后，残差平方和总是不会比无约束回归小？什么情况下两者相等？",totalPoints:6,sampleAnswer:`1. **优化空间变小**（4分）：无约束 OLS 是在整个参数空间中寻找使 RSS 最小的点；施加约束条件相当于缩小了可行域，受限最小值 \\(RSS_R\\) 必然大于或等于全局最小值 \\(RSS_U\\)（即 \\(RSS_R \\ge RSS_U\\)）。
2. **相等条件**（2分）：当无约束 OLS 估计值恰好满足所施加的约束条件时（例如在真实约束下抽样巧合），\\(RSS_R = RSS_U\\)。`},{id:13,chapterId:5,title:"异方差性的产生原因与后果",question:"简述异方差性的主要产生原因及对 OLS 估计量的后果。",totalPoints:6,sampleAnswer:`**产生原因**：① 遗漏重要解释变量或函数形式设定偏误；② 横截面个体规模差异悬殊（如收入与消费波动）；③ 测量误差随观测值变化；④ 数据汇总平均方式差异。
**OLS 后果**：① 估计量仍保持**线性、无偏、一致**；② **丧失有效性**（不再是 BLUE）；③ 常规方差估计有偏，导致 \\(t/F\\) 检验与置信区间**失效**；④ 区间预测精度降低。`},{id:14,chapterId:5,title:"加权最小二乘法（WLS）基本思想",question:"什么是加权最小二乘法（WLS）？它的基本思想是什么？",totalPoints:6,sampleAnswer:`1. **定义**：WLS 是广义最小二乘法（GLS）的特例，用于在已知异方差结构时对原模型加权变换后再做 OLS 估计。
2. **核心直觉**：异方差下各点误差波动不同——\\(\\sigma_i^2\\) 小的点信息更可靠、\\(\\sigma_i^2\\) 大的点噪声更大。
3. **操作准则**：给小波动点赋予**较大权重**，给大波动点赋予**较小权重**（权重 \\(w_i = 1/\\sigma_i\\)），最小化加权残差平方和 \\(\\sum w_i^2 e_i^2\\)，从而恢复同方差并重获 BLUE。`},{id:15,chapterId:5,title:"异方差常见检验方法",question:"简述检验异方差性的主要方法（至少写出 4 种）及 G-Q 检验的基本思想。",totalPoints:6,sampleAnswer:`**主要方法**：① 图示检验法（残差平方散点图）；② **戈德菲尔德—匡特检验（G-Q）**；③ **怀特检验（White）**；④ **帕克检验（Park）与戈里瑟检验（Glejser）**；⑤ **BP 检验**。
**G-Q 检验思想**：按引起异方差的解释变量排序，分成前后容量相等的两个子样本分别回归，比较两组残差平方和之比 \\(F = \\frac{RSS_2/df}{RSS_1/df}\\) 是否显著大于 1。`},{id:16,chapterId:6,title:"序列相关性的产生原因与后果",question:"简述序列相关性（自相关）产生的原因及对 OLS 估计量的后果。",totalPoints:6,sampleAnswer:`**产生原因**：① 经济变量固有的**惯性**；② 经济行为的**滞后效应**；③ 模型**设定偏误**（遗漏随时间相关的变量，造成虚假序列相关）；④ 数据平滑、插值等加工处理。
**OLS 后果**：① 仍**线性、无偏、一致**（前提无滞后因变量）；② **丧失有效性**（非 BLUE）；③ 常见正自相关下**低估**干扰项方差和标准误，虚高 \\(t\\) 值导致假显著；④ 预测区间不可靠。`},{id:17,chapterId:6,title:"DW 检验的前提条件与两大局限性",question:"简述 DW 检验的适用前提条件与主要局限性。",totalPoints:7,sampleAnswer:`**前提条件**：① 模型**包含截距项**；② 解释变量 \\(X\\) 非随机；③ 干扰项服从**一阶自回归** \\(u_t = \\rho u_{t-1} + v_t\\)；④ 解释变量中**不含滞后被解释变量**；⑤ 数据无缺失。
**局限性**：① 存在两个**无法判定的盲区** \\([d_L, d_U]\\) 和 \\([4-d_U, 4-d_L]\\)；② **只能检验一阶自相关**，无法直接检验高阶自相关（需改用 BG/LM 检验）。`},{id:18,chapterId:7,title:"多重共线性的后果与补救措施",question:"简述不完全多重共线性对 OLS 估计量的影响及常见补救措施。",totalPoints:6,sampleAnswer:`**后果**：① 理论上仍为 **BLUE**（无偏、最小方差）；② 但样本方差和标准误被极大**放大**（\\(VIF > 10\\)），置信区间变宽，\\(t\\) 值变小，常出现**高 \\(R^2\\)、显著 \\(F\\)，但单个 \\(t\\) 检验不显著**；③ 系数估计值对微小数据变动极敏感，符号可能违背经济常理。
**补救措施**：① **无需强行处理**（若用于预测且 \\(t\\) 值仍显著）；② 剔除不重要共线变量；③ 增加样本容量；④ 利用先验信息约束或做差分/比值变换；⑤ 岭回归或主成分回归。`},{id:19,chapterId:8,title:"内生性产生原因、后果及工具变量双条件",question:"简述解释变量产生内生性的三大原因、对 OLS 的后果，以及合格工具变量必须满足的条件。",totalPoints:7,sampleAnswer:`**三大原因**：① **遗漏重要变量**（且与保留变量相关）；② **联立方程双向因果**；③ **解释变量存在测量误差**。
**后果**：OLS 估计量**既小样本有偏，又大样本不一致**。
**工具变量 \\(Z\\) 条件**：① **相关性**：与内生解释变量 \\(X\\) 高度相关（避免弱工具变量）；② **外生性**：与随机干扰项 \\(u\\) 不相关（\\(\\operatorname{Cov}(Z, u) = 0\\)）；③ 与其余外生解释变量无严重多重共线性。`},{id:20,chapterId:8,title:"虚拟变量引入原则及加法/乘法模式",question:"简述虚拟变量的引入原则，以及加法模式和乘法模式的区别。",totalPoints:6,sampleAnswer:`**引入原则**：模型**含截距项**时，具有 \\(m\\) 个互斥属性的定性变量只能引入 **\\(m-1\\)** 个虚拟变量（余下 1 个作为基准组），否则陷入“虚拟变量陷阱”（完全多重共线性）；若不含截距项，可引入 \\(m\\) 个。
**引入方式**：
1. **加法模式**（\\(+\\gamma D_i\\)）：仅改变不同组别的**截距**（基准高度不同、斜率平行）；
2. **乘法模式**（\\(+\\delta D_i X_i\\)）：改变不同组别的**斜率**（也可与加法同时使用，让截距和斜率都不同，实现组间差异或分段回归）。`}],Ne=vr.map(t=>{const a=Math.floor(t.totalPoints/2);return{...t,points:t.totalPoints,rubricPoints:[{point:"核心定义、公式或前提条件表述准确",score:a},{point:"分点逻辑完整、关键结论与辨析无遗漏",score:t.totalPoints-a}]}}),Le=[{id:1,chapterId:2,topicCategory:"theory-proof",title:"高斯—马尔可夫定理：一元 OLS 斜率估计量 BLUE 完整证明",chapterRange:"第2章",question:"写出经典线性回归模型满足高斯—马尔可夫假定时的条件，并完整证明一元线性回归模型中 OLS 斜率估计量 \\(\\hat{\\beta}_1\\) 是最佳线性无偏估计量（BLUE）。",points:20,totalPoints:20,sampleAnswer:`**一、前提假定（4分）**
1. 模型正确设定：\\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\)；
2. \\(X_i\\) 在样本中具变异性（\\(\\sum x_i^2 > 0\\)，其中 \\(x_i = X_i - \\bar{X}\\)）；
3. 零均值：\\(E(u_i \\mid X) = 0\\)；
4. 同方差且无自相关：\\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2\\)，\\(\\operatorname{Cov}(u_i, u_j \\mid X) = 0 \\;(i \\neq j)\\)。
（注：证明 BLUE **不需要正态性假定**！）

**二、第 1 步：证明线性性（4分）**
令权重 \\(k_i = \\frac{x_i}{\\sum x_i^2}\\)，则：
$$\\hat{\\beta}_1 = \\frac{\\sum x_i (Y_i - \\bar{Y})}{\\sum x_i^2} = \\frac{\\sum x_i Y_i}{\\sum x_i^2} = \\sum k_i Y_i$$
（因为 \\(\\sum x_i \\bar{Y} = \\bar{Y} \\sum x_i = 0\\)）。且 \\(k_i\\) 仅依赖 \\(X\\)，满足三条性质：
$$\\sum k_i = 0, \\qquad \\sum k_i X_i = \\sum k_i x_i = 1, \\qquad \\sum k_i^2 = \\frac{1}{\\sum x_i^2}$$
故 \\(\\hat{\\beta}_1\\) 是 \\(Y_i\\) 的线性函数。

**三、第 2 步：证明无偏性（4分）**
将 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 代入：
$$\\hat{\\beta}_1 = \\beta_0 \\sum k_i + \\beta_1 \\sum k_i X_i + \\sum k_i u_i = \\beta_1 + \\sum k_i u_i$$
两侧取条件期望：
$$E(\\hat{\\beta}_1 \\mid X) = \\beta_1 + \\sum k_i E(u_i \\mid X) = \\beta_1$$

**四、第 3 步：求方差并证明最小方差性（6分）**
由同方差与无自相关假定：
$$\\operatorname{Var}(\\hat{\\beta}_1 \\mid X) = \\sum k_i^2 \\operatorname{Var}(u_i \\mid X) = \\sigma^2 \\sum k_i^2 = \\frac{\\sigma^2}{\\sum x_i^2}$$
任取另一个线性无偏估计量 \\(\\tilde{\\beta}_1 = \\sum c_i Y_i = \\sum (k_i + d_i) Y_i\\)（其中 \\(d_i = c_i - k_i\\)）。
因 \\(\\tilde{\\beta}_1\\) 无偏，必有 \\(\\sum c_i = 0\\) 与 \\(\\sum c_i X_i = 1\\)，故推出：
$$\\sum d_i = 0, \\qquad \\sum d_i X_i = \\sum d_i x_i = 0$$
因此交叉项：
$$\\sum k_i d_i = \\frac{1}{\\sum x_i^2} \\sum x_i d_i = 0$$
计算 \\(\\tilde{\\beta}_1\\) 的方差：
$$\\operatorname{Var}(\\tilde{\\beta}_1 \\mid X) = \\sigma^2 \\sum (k_i + d_i)^2 = \\sigma^2 \\left(\\sum k_i^2 + \\sum d_i^2 + 2\\sum k_i d_i\\right) = \\operatorname{Var}(\\hat{\\beta}_1 \\mid X) + \\sigma^2 \\sum d_i^2$$
由于 \\(\\sigma^2 \\sum d_i^2 \\ge 0\\)，当且仅当所有 \\(d_i = 0\\)（即 \\(\\tilde{\\beta}_1 = \\hat{\\beta}_1\\)）时取等号。

**五、结论（2分）**
综上，在满足高斯—马尔可夫四条假定下，OLS 估计量同时具备线性性、无偏性与最小方差性，即为 BLUE。`,rubric:{theory:{desc:"完整陈述高斯—马尔可夫四条假定并指出无需正态性",score:4},mechanism:{desc:"严密完成线性性与无偏性推导，准确给出权重三条性质",score:8},practice:{desc:"引入任意线性无偏估计量并完整证明交叉项为 0 与方差不等式",score:6},conclusion:{desc:"清晰点明取等号条件并总结 BLUE 含义",score:2}}},{id:2,chapterId:2,topicCategory:"theory-proof",title:"总离差平方和分解 TSS = ESS + RSS 证明及统计量恒等关系",chapterRange:"第2-3章",question:"利用 OLS 正规方程完整证明 \\(TSS = ESS + RSS\\)，并推导可决系数 \\(R^2\\)、调整可决系数 \\(\\bar{R}^2\\) 与整体显著性检验 \\(F\\) 统计量之间的数量关系。",points:20,totalPoints:20,sampleAnswer:`**一、基本定义（4分）**
对于样本回归模型 \\(Y_i = \\hat{Y}_i + e_i\\)：
- 总离差平方和：\\(TSS = \\sum (Y_i - \\bar{Y})^2\\)；
- 回归平方和：\\(ESS = \\sum (\\hat{Y}_i - \\bar{Y})^2\\)；
- 残差平方和：\\(RSS = \\sum (Y_i - \\hat{Y}_i)^2 = \\sum e_i^2\\)。

**二、证明 TSS = ESS + RSS（8分）**
从总离差恒等拆分出发：
$$Y_i - \\bar{Y} = (\\hat{Y}_i - \\bar{Y}) + (Y_i - \\hat{Y}_i) = (\\hat{Y}_i - \\bar{Y}) + e_i$$
两边平方后对 \\(i = 1, \\dots, n\\) 求和：
$$\\sum (Y_i - \\bar{Y})^2 = \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum e_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y}) e_i$$
只需证明交叉项为 0。展开交叉项：
$$\\sum (\\hat{Y}_i - \\bar{Y}) e_i = \\sum \\hat{Y}_i e_i - \\bar{Y} \\sum e_i$$
由含截距 OLS 正规方程（一阶条件）可知：
1. \\(\\sum e_i = 0\\)；
2. 对每个解释变量 \\(X_{ji}\\) 均有 \\(\\sum X_{ji} e_i = 0\\)，于是：
$$\\sum \\hat{Y}_i e_i = \\sum (\\hat{\\beta}_0 + \\hat{\\beta}_1 X_{1i} + \\dots + \\hat{\\beta}_k X_{ki}) e_i = \\hat{\\beta}_0 \\sum e_i + \\sum_{j=1}^k \\hat{\\beta}_j \\sum X_{ji} e_i = 0$$
因此交叉项恒为 0，得证：
$$TSS = ESS + RSS$$

**三、推导 \\(R^2, \\bar{R}^2, F\\) 三者关系（6分）**
1. 由 \\(TSS = ESS + RSS\\) 两边同除以 TSS 得：
$$1 = \\frac{ESS}{TSS} + \\frac{RSS}{TSS} \\implies R^2 = \\frac{ESS}{TSS} = 1 - \\frac{RSS}{TSS}$$
2. 调整可决系数：
$$\\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1}$$
3. 整体 F 统计量与 \\(R^2\\) 关系：
$$F = \\frac{ESS / k}{RSS / (n - k - 1)} = \\frac{R^2 / k}{(1 - R^2) / (n - k - 1)}$$
反解出 \\(1 - R^2 = \\frac{n - k - 1}{n - k - 1 + kF}\\)，代入 \\(\\bar{R}^2\\) 得：
$$\\bar{R}^2 = 1 - \\frac{n - 1}{n - k - 1 + kF}$$

**四、结论与适用边界（2分）**
证明关键依赖“模型含截距项”的正规方程 \\(\\sum e_i = 0\\)；无截距回归中该分解及 \\(R^2 \\in [0, 1]\\) 一般不再成立。`,rubric:{theory:{desc:"准确写出 TSS、ESS、RSS 定义与正规方程条件",score:4},mechanism:{desc:"零跳步展开交叉项并严密证明其恒为 0",score:8},practice:{desc:"完整推出 R²、adj-R² 与 F 统计量之间的代数恒等式",score:6},conclusion:{desc:"指出“必须含截距项”这一重要适用边界",score:2}}},{id:3,chapterId:5,topicCategory:"violation-remedy",title:"异方差下 WLS 同方差恢复证明与三大修正方法对比",chapterRange:"第5章",question:"设多元回归模型 \\(Y_i = \\beta_0 + \\beta_1 X_{1i} + \\dots + \\beta_k X_{ki} + u_i\\) 存在异方差 \\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2 h_i\\)（\\(h_i > 0\\)）。证明 WLS 变换后误差项满足同方差性，并全面对比 WLS、FGLS 与 White 异方差稳健标准误的异同。",points:20,totalPoints:20,sampleAnswer:`**一、异方差对 OLS 的影响（4分）**
异方差下 \\(E(u_i \\mid X) = 0\\) 仍然成立，故 OLS 仍线性、无偏、一致；但方差协方差矩阵 \\(\\operatorname{Var}(\\hat{\\beta}) = (X'X)^{-1}X'\\Omega X(X'X)^{-1} \\neq \\sigma^2 (X'X)^{-1}\\)，导致 OLS 丧失有效性且常规 \\(t/F\\) 检验失效。

**二、WLS 变换与同方差恢复证明（8分）**
因为 \\(\\operatorname{Var}(u_i \\mid X) = \\sigma^2 h_i\\)，选取权重 \\(w_i = \\frac{1}{\\sqrt{h_i}}\\)，对原模型两边同乘 \\(w_i\\)：
$$\\frac{Y_i}{\\sqrt{h_i}} = \\beta_0 \\frac{1}{\\sqrt{h_i}} + \\beta_1 \\frac{X_{1i}}{\\sqrt{h_i}} + \\dots + \\beta_k \\frac{X_{ki}}{\\sqrt{h_i}} + \\frac{u_i}{\\sqrt{h_i}}$$
记变换后干扰项为 \\(u_i^* = \\frac{u_i}{\\sqrt{h_i}}\\)，逐条验证高斯—马尔可夫条件：
1. **条件零均值**：\\(E(u_i^* \\mid X) = \\frac{1}{\\sqrt{h_i}} E(u_i \\mid X) = 0\\)；
2. **条件同方差**：
$$\\operatorname{Var}(u_i^* \\mid X) = \\frac{1}{h_i} \\operatorname{Var}(u_i \\mid X) = \\frac{1}{h_i} \\cdot \\sigma^2 h_i = \\sigma^2\\text{（常数）}$$
3. **无自相关**：对 \\(i \\neq j\\)，
$$\\operatorname{Cov}(u_i^*, u_j^* \\mid X) = \\frac{1}{\\sqrt{h_i h_j}} \\operatorname{Cov}(u_i, u_j \\mid X) = 0$$
因此对变换后模型（注意原截距变成 \\(\\beta_0 / \\sqrt{h_i}\\)，回归时**不另加常数项**）做 OLS 估计，即可重新获得 **BLUE**。

**三、三大修正方法全景对比（6分）**
1. **WLS（已知 \\(h_i\\)）**：点估计改变，小样本精确 **BLUE**；缺点是现实中 \\(h_i\\) 往往未知。
2. **FGLS（未知 \\(h_i\\) 时先估计 \\(\\hat{h}_i\\)）**：常用 \\(\\ln(e_i^2)\\) 对 \\(X\\) 回归得拟合值 \\(\\hat{g}_i\\)，取 \\(\\hat{h}_i = \\exp(\\hat{g}_i)\\) 后做 WLS；大样本渐近有效，但小样本有偏。
3. **White 稳健标准误**：**不改变 OLS 点估计值**，也不要求猜测 \\(h_i\\) 形式，仅用 \\(e_i^2\\) 替代 \\(\\sigma_i^2\\) 修正标准误与 \\(t/F\\) 检验；操作简便，是现代实证研究最常用标配。

**四、实证选择结论（2分）**
先用 White 或 BP 检验确诊异方差；若大样本下不追求极致效率，首选 **White 稳健标准误**；若能准确建模方差结构，则用 **WLS/FGLS** 提升估计效率。`,rubric:{theory:{desc:"准确写出异方差下 OLS 无偏但非有效及方差矩阵公式",score:4},mechanism:{desc:"严密验证变换后零均值、同方差与无自相关三条性质",score:8},practice:{desc:"清晰对比 WLS、FGLS、White 稳健标准误的原理与优缺点",score:6},conclusion:{desc:"给出合理的实证检验与修正选择流程",score:2}}},{id:4,chapterId:8,topicCategory:"violation-remedy",title:"内生性导致 OLS 不一致与工具变量（IV）一致性证明",chapterRange:"第8章",question:"在一元模型 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 中，若解释变量 \\(X_i\\) 与干扰项 \\(u_i\\) 相关（\\(\\operatorname{Cov}(X, u) \\neq 0\\)），证明 OLS 估计量 \\(\\hat{\\beta}_1^{OLS}\\) 是不一致的，并证明合格工具变量 \\(Z_i\\) 对应的 IV 估计量 \\(\\hat{\\beta}_1^{IV}\\) 是一致估计量。",points:20,totalPoints:20,sampleAnswer:`**一、内生性来源与假定破坏（4分）**
遗漏重要变量、联立方程双向因果、解释变量测量误差会导致 \\(\\operatorname{Cov}(X, u) \\neq 0\\)，违背外生性假定，使 OLS 在大样本下也无法收敛于真值。

**二、证明 OLS 估计量不一致（8分）**
将 \\(Y_i = \\beta_0 + \\beta_1 X_i + u_i\\) 代入 OLS 斜率公式：
$$\\hat{\\beta}_1^{OLS} = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\beta_1 + \\frac{\\frac{1}{n}\\sum (X_i - \\bar{X}) u_i}{\\frac{1}{n}\\sum (X_i - \\bar{X})^2}$$
当样本量 \\(n \\to \\infty\\) 时，由大数定律取概率极限（plim）：
$$\\operatorname{plim} \\hat{\\beta}_1^{OLS} = \\beta_1 + \\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)}$$
因为 \\(\\operatorname{Cov}(X, u) \\neq 0\\)，偏误项 \\(\\frac{\\operatorname{Cov}(X, u)}{\\operatorname{Var}(X)}\\) **不会随样本量增大而消失**！
- 若 \\(\\operatorname{Cov}(X, u) > 0\\)，OLS **渐近高估**斜率；
- 若 \\(\\operatorname{Cov}(X, u) < 0\\)，OLS **渐近低估**斜率。
故 \\(\\hat{\\beta}_1^{OLS}\\) 既小样本有偏，又大样本**不一致**。

**三、证明 IV 估计量一致性（6分）**
选取满足两个条件的工具变量 \\(Z_i\\)：
1. 相关性：\\(\\operatorname{Cov}(Z, X) \\neq 0\\)；
2. 外生性：\\(\\operatorname{Cov}(Z, u) = 0\\)。
构造 IV 估计量（利用样本矩条件 \\(\\sum (Z_i - \\bar{Z})(Y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 X_i) = 0\\)）：
$$\\hat{\\beta}_1^{IV} = \\frac{\\sum (Z_i - \\bar{Z})(Y_i - \\bar{Y})}{\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})} = \\beta_1 + \\frac{\\frac{1}{n}\\sum (Z_i - \\bar{Z}) u_i}{\\frac{1}{n}\\sum (Z_i - \\bar{Z})(X_i - \\bar{X})}$$
取概率极限（\\(n \\to \\infty\\)）：
$$\\operatorname{plim} \\hat{\\beta}_1^{IV} = \\beta_1 + \\frac{\\operatorname{Cov}(Z, u)}{\\operatorname{Cov}(Z, X)} = \\beta_1 + \\frac{0}{\\operatorname{Cov}(Z, X)} = \\beta_1$$
由此证明 \\(\\hat{\\beta}_1^{IV}\\) 是**一致估计量**！

**四、弱工具变量警示与结论（2分）**
若 \\(\\operatorname{Cov}(Z, X) \\approx 0\\)（弱工具变量），分母接近 0 会放大哪怕极微小的外生性偏误并使方差暴涨，因此实证中第一阶段 \\(F\\) 值通常要求大于 10。`,rubric:{theory:{desc:"准确陈述内生性三大来源与工具变量双条件",score:4},mechanism:{desc:"严密推导 OLS 概率极限偏误项 Cov(X,u)/Var(X) 并指出偏误方向",score:8},practice:{desc:"完整写出 IV 估计量并证明其概率极限收敛于真值 β₁",score:6},conclusion:{desc:"点明小样本有偏特性及弱工具变量风险",score:2}}},{id:5,chapterId:8,topicCategory:"model-specification",title:"Koyck 变换完整推导、新误差项三大病症与解法",chapterRange:"第8章",question:"针对无限分布滞后模型 \\(Y_t = \\alpha + \\sum_{j=0}^{\\infty} \\beta_j X_{t-j} + u_t\\)，完整推导 Koyck 几何递减变换过程，深入剖析变换后模型面临的三大计量经济学病症，并给出相应的估计方法。",points:20,totalPoints:20,sampleAnswer:`**一、建模困境与 Koyck 几何递减假定（4分）**
无限分布滞后模型有无穷多个参数，无法直接用有限样本做 OLS；即使截断为有限滞后模型，相邻滞后项 \\(X_t, X_{t-1}, \\dots\\) 之间也会引发严重多重共线性并损失大量自由度。
Koyck 假设参数按同一比例指数衰减：
$$\\beta_j = \\beta_0 \\lambda^j, \\qquad 0 < \\lambda < 1, \\quad j = 0, 1, 2, \\dots$$

**二、错位相减完整推导（8分）**
1. 写出第 \\(t\\) 期原方程（1）：
$$Y_t = \\alpha + \\beta_0 X_t + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + u_t$$
2. 写出滞后一期方程并两边同乘 \\(\\lambda\\) 得方程（2）：
$$\\lambda Y_{t-1} = \\lambda \\alpha + \\beta_0 \\lambda X_{t-1} + \\beta_0 \\lambda^2 X_{t-2} + \\dots + \\lambda u_{t-1}$$
3. 用（1）式减去（2）式，从 \\(X_{t-1}\\) 往后无穷多项**全部抵消**：
$$Y_t - \\lambda Y_{t-1} = \\alpha(1 - \\lambda) + \\beta_0 X_t + (u_t - \\lambda u_{t-1})$$
4. 移项整理得 Koyck 最终自回归模型：
$$Y_t = \\alpha(1 - \\lambda) + \\beta_0 X_t + \\lambda Y_{t-1} + v_t, \\qquad v_t = u_t - \\lambda u_{t-1}$$

**三、新误差项引发的三大病症（6分）**
1. **滞后被解释变量内生性（最致命）**：\\(Y_{t-1}\\) 含 \\(u_{t-1}\\)，而 \\(v_t = u_t - \\lambda u_{t-1}\\) 也含 \\(u_{t-1}\\)，故 \\(\\operatorname{Cov}(Y_{t-1}, v_t) = -\\lambda \\sigma^2 \\neq 0\\)，导致 OLS **有偏且不一致**！
2. **新误差项产生一阶移动平均自相关 MA(1)**：即便原 \\(u_t\\) 无自相关，\\(\\operatorname{Cov}(v_t, v_{t-1}) = -\\lambda \\sigma^2 \\neq 0\\)，破坏无自相关假定。
3. **DW 检验失效**：模型解释变量中出现了滞后被解释变量 \\(Y_{t-1}\\)，常规 DW 检验不再适用（需改用 **Durbin h 检验**或 LM 检验）。

**四、估计解法与结论（2分）**
应采用 **工具变量法（IV）**（常用 \\(X_{t-1}\\) 作为 \\(Y_{t-1}\\) 的工具变量，因其与 \\(Y_{t-1}\\) 相关但与 \\(v_t\\) 不相关）或最大似然估计法，获得一致估计量。`,rubric:{theory:{desc:"阐明无限滞后模型三大难点与几何衰减假设",score:4},mechanism:{desc:"严密完成错位相减并化简出最终方程与 v_t = u_t - λu_{t-1}",score:8},practice:{desc:"准确剖析内生性、MA(1) 自相关、DW 失效三大病症",score:6},conclusion:{desc:"正确给出 X_{t-1} 作工具变量与 Durbin h 检验结论",score:2}}},{id:6,chapterId:8,topicCategory:"violation-remedy",title:"虚拟变量陷阱矩阵证明与第 15 周四大违背假定全景对比",chapterRange:"第5-8章",question:"（1）用线性代数证明为何含截距模型引入全部 \\(m\\) 个互斥虚拟变量会产生“虚拟变量陷阱”；（2）系统构建“异方差、序列相关、多重共线性、内生解释变量”四大违背假定问题的全景对比分析框架（数据来源、OLS 统计性质、检验方法、修正措施）。",points:20,totalPoints:20,sampleAnswer:`**一、虚拟变量陷阱证明（6分）**
设一个定性变量有 \\(m\\) 个互斥穷尽类别，构造虚拟变量 \\(D_1, D_2, \\dots, D_m\\)。对任意观测点 \\(i\\)，它**有且仅有一个**类别取 1，其余为 0，故恒有：
$$D_{1i} + D_{2i} + \\dots + D_{mi} = 1 \\qquad (\\forall i = 1, \\dots, n)$$
若模型同时包含截距项（对应设计矩阵 \\(\\mathbf{X}\\) 中全为 1 的列向量 \\(\\mathbf{1}\\)）和全部 \\(m\\) 个虚拟变量列向量 \\(\\mathbf{D}_1, \\dots, \\mathbf{D}_m\\)，则存在非零常数向量 \\(c = (1, -1, -1, \\dots, -1)'\\) 使得：
$$1 \\cdot \\mathbf{1} - \\mathbf{D}_1 - \\mathbf{D}_2 - \\dots - \\mathbf{D}_m = \\mathbf{0}$$
因此 \\(\\mathbf{X}\\) **不满列秩**，\\(\\mathbf{X}'\\mathbf{X}\\) 奇异不可逆（\\(|\\mathbf{X}'\\mathbf{X}| = 0\\)），OLS 估计量 \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}'\\mathbf{X})^{-1}\\mathbf{X}'\\mathbf{Y}\\) **无唯一解**！
**规避方法**：保留截距项只放 \\(m - 1\\) 个虚拟变量，或删除截距项保留全部 \\(m\\) 个虚拟变量。

**二、第 15 周四大违背假定全景对比（12分）**

| 维度 | 异方差性（第5章） | 序列相关性（第6章） | 多重共线性（第7章） | 内生解释变量（第8章） |
|---|---|---|---|---|
| **高发数据** | 横截面数据 | 时间序列数据 | 宏观时序/滞后项 | 遗漏变量/双向因果 |
| **违背假定** | 同方差 \\(\\operatorname{Var}(u_i)=\\sigma^2\\) | 无自相关 \\(\\operatorname{Cov}(u_i,u_j)=0\\) | 无完全共线性（样本特征） | 严格外生 \\(\\operatorname{Cov}(X,u)=0\\) |
| **OLS 无偏/一致** | 无偏、一致 | 无偏、一致（无滞后 \\(Y\\)） | 不完全：无偏、一致；完全：无法估 | **有偏且不一致！** |
| **OLS 有效性** | 非有效（非 BLUE） | 非有效（非 BLUE） | 不完全：仍 BLUE（方差大） | 失效 |
| **检验方法** | White / BP / G-Q / 残差图 | DW / BG(LM) / Durbin h | VIF / 辅助回归 \\(R_j^2\\) / 高 \\(R^2\\) 低 \\(t\\) | Hausman 检验 / 过度识别检验 |
| **修正措施** | WLS / FGLS / White 稳健 SE | 广义差分 / C-O 迭代 / HAC | 增样本 / 删变量 / 差分 / 岭回归 | 工具变量 IV / 2SLS |

**三、核心记忆口诀（2分）**
- “**异方差与自相关**：不毁无偏毁方差（检验失真），改用加权/差分或稳健标准误。”
- “**不完全共线性**：仍是 BLUE 只是虚胖，看 VIF 超过 10 再动手。”
- “**内生性最致命**：大样本都不收敛，必须上工具变量（IV/2SLS）。”`,rubric:{theory:{desc:"用设计矩阵列线性相关严密证明虚拟变量陷阱并给出两种规避方式",score:6},mechanism:{desc:"准确对比四大问题的 OLS 无偏性、一致性与有效性差异",score:6},practice:{desc:"完整列出四大问题的高发数据、检验方法与修正措施",score:6},conclusion:{desc:"总结清晰好记的考场判别口诀与应对策略",score:2}}}],Ir=i.lazy(()=>nt(()=>import("./MockExamCanvas-Clng_8H4.js"),__vite__mapDeps([0,1,2,3])).then(t=>({default:t.MockExamCanvas}))),jr=i.lazy(()=>nt(()=>import("./PracticeCanvas-CpIbMer7.js"),__vite__mapDeps([4,1,3])).then(t=>({default:t.PracticeCanvas}))),Rr=i.lazy(()=>nt(()=>import("./HandbookCanvas-BMmQxWby.js"),__vite__mapDeps([5,1,3])).then(t=>({default:t.HandbookCanvas}))),Er=i.lazy(()=>nt(()=>import("./SyncModal-D_6QYo1p.js"),__vite__mapDeps([6,1,2,7,3])).then(t=>({default:t.SyncModal})));function Tr(){const{state:t,toggleMemorized:a,toggleStarred:r,toggleHomeworkCompleted:l,toggleTermMemorized:d,toggleTermStarred:m,toggleChoiceMemorized:p,toggleChoiceStarred:c,toggleCalcMemorized:b,toggleCalcStarred:k,toggleFillMemorized:_,toggleFillStarred:j,toggleShortMemorized:y,toggleShortStarred:T,toggleEssayMemorized:X,toggleEssayStarred:B,setChoiceAnswer:N,clearChoiceAnswer:g,clearAllChoiceAnswers:V,markPracticeAttempted:I,addExamRecord:v,importState:C}=Cr(),$=i.useMemo(()=>{try{if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return{};const u=localStorage.getItem("econ_nav_state");if(u)return JSON.parse(u)}catch{}return{}},[]),[n,w]=i.useState($.currentMode||"recitation"),[h,o]=i.useState($.handbookAnchor||"ch1"),[s,f]=i.useState($.selectedChapterId??null),[x,Y]=i.useState(""),[S,A]=i.useState("all"),[P,O]=i.useState("all"),[M,q]=i.useState("all"),[L,R]=i.useState($.practiceTab||"terms"),[W,K]=i.useState($.recitationIndex||0),[pe,ee]=i.useState($.homeworkIndex||0),[we,Ce]=i.useState($.practiceTermIndex||0),[ne,he]=i.useState($.practiceChoiceIndex||0),[le,Pe]=i.useState($.practiceCalcIndex||0),[ce,ze]=i.useState($.practiceFillIndex||0),[se,Be]=i.useState($.practiceShortIndex||0),[te,Ye]=i.useState($.practiceEssayIndex||0);i.useEffect(()=>{try{if(typeof localStorage>"u"||typeof localStorage.setItem!="function")return;localStorage.setItem("econ_nav_state",JSON.stringify({currentMode:n,handbookAnchor:h,selectedChapterId:s,practiceTab:L,recitationIndex:W,homeworkIndex:pe,practiceTermIndex:we,practiceChoiceIndex:ne,practiceCalcIndex:le,practiceFillIndex:ce,practiceShortIndex:se,practiceEssayIndex:te}))}catch{}},[n,h,s,L,W,pe,we,ne,le,ce,se,te]);const[qe,Ve]=i.useState(!1),[Xe,be]=i.useState(!1),[_e,lt]=i.useState(()=>typeof window<"u"?window.innerWidth<768:!1);i.useEffect(()=>{const u=()=>lt(window.innerWidth<768);return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]);const[E,z]=i.useState(!1),[ae,H]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?!1:localStorage.getItem("econ_left_sidebar_collapsed")==="true"}catch{return!1}}),[G,Q]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?!1:localStorage.getItem("econ_right_sidebar_collapsed")==="true"}catch{return!1}}),[U,ie]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?!1:localStorage.getItem("econ_immersive_mode")==="true"}catch{return!1}}),Ue=i.useCallback(()=>{ie(u=>{const D=!u;try{typeof localStorage<"u"&&typeof localStorage.setItem=="function"&&localStorage.setItem("econ_immersive_mode",String(D))}catch{}return D})},[]),ve=(n==="practice"||n==="handbook")&&U,[He,Qt]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?"ivory":localStorage.getItem("econ_paper_theme")||"ivory"}catch{return"ivory"}}),[Ke,Zt]=i.useState(()=>{try{return typeof localStorage>"u"||typeof localStorage.getItem!="function"?"system":localStorage.getItem("econ_font_theme")||"system"}catch{return"system"}}),[ct,Jt]=i.useState(()=>{try{if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return We;const u=Number(localStorage.getItem("econ_font_size"));if(Number.isFinite(u)&&u>=st&&u<=it)return u}catch{}return We}),ea=i.useCallback(u=>{Qt(u);try{localStorage.setItem("econ_paper_theme",u)}catch{}},[]),ta=i.useCallback(u=>{Zt(u);try{localStorage.setItem("econ_font_theme",u)}catch{}},[]),aa=i.useCallback(u=>{const D=Math.min(it,Math.max(st,Math.round(u)));Jt(D);try{localStorage.setItem("econ_font_size",String(D))}catch{}},[]),Ie=i.useCallback(u=>{u&&o(u),w("handbook")},[]);i.useEffect(()=>{if(!E)return;const u=D=>{D.key==="Escape"&&z(!1)};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[E]);const gt=i.useCallback(()=>{H(u=>{const D=!u;try{localStorage.setItem("econ_left_sidebar_collapsed",String(D))}catch{}return D})},[]),St=i.useCallback(()=>{Q(u=>{const D=!u;try{localStorage.setItem("econ_right_sidebar_collapsed",String(D))}catch{}return D})},[]),je=i.useMemo(()=>Se.filter(u=>{if(s&&u.chapterId!==s)return!1;if(x.trim()){const D=x.toLowerCase();if(!u.title.toLowerCase().includes(D)&&!u.content.toLowerCase().includes(D))return!1}return!(S==="memorized"&&!t.memorized.includes(u.id)||S==="unmemorized"&&t.memorized.includes(u.id)||S==="starred"&&!t.starred.includes(u.id))}),[s,x,S,t.memorized,t.starred]),Re=i.useMemo(()=>$e.filter(u=>{if(s&&u.chapterId!==s)return!1;if(x.trim()){const D=x.toLowerCase();if(!u.question.toLowerCase().includes(D)&&!u.answer.toLowerCase().includes(D))return!1}return!(P==="completed"&&!t.homeworkCompleted.includes(u.id)||P==="uncompleted"&&t.homeworkCompleted.includes(u.id)||P==="starred"&&!t.starred.includes(u.id))}),[s,x,P,t.homeworkCompleted,t.starred]),Fe=i.useMemo(()=>Se.filter(u=>!s||u.chapterId===s),[s]),ra=Fe.length,sa=i.useMemo(()=>Fe.filter(u=>t.memorized.includes(u.id)).length,[Fe,t.memorized]),ia=i.useMemo(()=>Fe.filter(u=>t.starred.includes(u.id)).length,[Fe,t.starred]),Me=i.useMemo(()=>$e.filter(u=>!s||u.chapterId===s),[s]),oa=Me.length,na=i.useMemo(()=>Me.filter(u=>t.homeworkCompleted.includes(u.id)).length,[Me,t.homeworkCompleted]),la=i.useMemo(()=>Me.filter(u=>t.starred.includes(u.id)).length,[Me,t.starred]),ca=i.useCallback(u=>{A(u),K(0)},[]),da=i.useCallback(u=>{O(u),ee(0)},[]),Ge=i.useCallback(u=>{f(u),K(0),ee(0)},[]),ma=i.useCallback(u=>{const D=je.findIndex(J=>J.id===u);if(D!==-1){K(D);return}const Z=Se.findIndex(J=>J.id===u);if(Z!==-1){const J=Se[Z];s&&J.chapterId!==s&&f(null),S!=="all"&&A("all"),x.trim()&&Y(""),K(Z)}},[je,s,S,x]),ha=i.useCallback(u=>{const D=Re.findIndex(J=>J.id===u);if(D!==-1){ee(D);return}const Z=$e.findIndex(J=>J.id===u);if(Z!==-1){const J=$e[Z];s&&J.chapterId!==s&&f(null),P!=="all"&&O("all"),x.trim()&&Y(""),ee(Z)}},[Re,s,P,x]),ua=i.useCallback((u,D)=>{w("recitation"),f(u),A("all"),Y("");const J=Se.filter(ue=>ue.chapterId===u).findIndex(ue=>ue.sectionId===D);K(J!==-1?J:0)},[]),pa=i.useCallback(u=>{w("practice"),R("terms");const D=fe.findIndex(Z=>Z.id===u);D!==-1&&Ce(D)},[]),Qe=Math.min(Math.max(0,W),Math.max(0,je.length-1)),Ze=Math.min(Math.max(0,pe),Math.max(0,Re.length-1)),re=je[Qe],de=Re[Ze],xe=fe[we]||fe[0],ba=i.useMemo(()=>{if(n==="recitation"&&re)return`${re.title}
${re.content}`;if(n==="homework"&&de)return`${de.question}
${de.answer}`;if(n==="practice"){if(L==="terms"&&xe)return`${xe.term}
${xe.definition}`;if(L==="fill"&&Ee[ce])return Ee[ce].stem;if(L==="choice"&&ke[ne])return ke[ne].stem;if(L==="calc"&&Te[le])return Te[le].question;if(L==="short"&&Ne[se])return Ne[se].question;if(L==="essay"&&Le[te])return Le[te].question}return""},[n,re,de,L,xe,ce,ne,le,se,te]);i.useEffect(()=>{ye.checkUrlParamsOnStartup(C)},[C]);const kt={currentMode:n==="mock-exam"?"exam":n==="handbook"?"recitation":n,recitationQuestions:Se,currentRecitationQuestionId:(re==null?void 0:re.id)||1,onSelectRecitationQuestionId:ma,memorizedList:t.memorized,starredList:t.starred,activeFilter:S,onSelectFilter:A,homeworkQuestions:$e,currentHomeworkQuestionId:(de==null?void 0:de.id)||1,onSelectHomeworkQuestionId:ha,homeworkCompletedList:t.homeworkCompleted,selectedHomeworkChapter:s,onSelectHomeworkChapter:Ge,terminologyList:fe,currentTermId:(xe==null?void 0:xe.id)||1,onSelectTermId:u=>{const D=fe.findIndex(Z=>Z.id===u);D!==-1&&Ce(D)},termMemorizedList:t.termMemorized,termStarredList:t.termStarred||[],choiceMemorizedList:t.choiceMemorized||[],choiceStarredList:t.choiceStarred||[],calcMemorizedList:t.calcMemorized||[],calcStarredList:t.calcStarred||[],fillMemorizedList:t.fillMemorized||[],fillStarredList:t.fillStarred||[],shortMemorizedList:t.shortMemorized||[],shortStarredList:t.shortStarred||[],essayMemorizedList:t.essayMemorized||[],essayStarredList:t.essayStarred||[],practiceTab:L,choiceCount:ke.length,calcCount:Te.length,fillCount:Ee.length,shortCount:Ne.length,essayCount:Le.length,currentChoiceIndex:ne,onSelectChoiceIndex:he,currentCalcIndex:le,onSelectCalcIndex:Pe,currentFillIndex:ce,onSelectFillIndex:ze,currentShortIndex:se,onSelectShortIndex:Be,currentEssayIndex:te,onSelectEssayIndex:Ye,currentChapterId:n==="homework"?(de==null?void 0:de.chapterId)||1:(re==null?void 0:re.chapterId)||1,currentSectionId:re==null?void 0:re.sectionId,currentQuestionText:ba,onSelectSection:ua,onJumpToPracticeTerm:pa,isCollapsed:G,onToggleCollapse:St,chapters:et},_a=i.useMemo(()=>{switch(L){case"choice":{const u=t.practiceChoiceAnswers||{},D=Object.keys(u).map(Number),Z=ke.filter(ue=>u[ue.id]&&u[ue.id]!==ue.correctKey).map(ue=>ue.id),J=Array.from(new Set([...t.choiceMemorized||[],...D]));return{tabLabel:"单选题",isChoiceTab:!0,items:ke,completedIds:J,wrongIds:Z}}case"terms":return{tabLabel:"名词解释",items:fe,completedIds:t.termMemorized||[]};case"fill":return{tabLabel:"填空题",items:Ee,completedIds:t.fillMemorized||[]};case"calc":return{tabLabel:"计算与读表",items:Te,completedIds:t.calcMemorized||[]};case"short":return{tabLabel:"简答题",items:Ne,completedIds:t.shortMemorized||[]};case"essay":default:return{tabLabel:"证明与论述",items:Le,completedIds:t.essayMemorized||[]}}},[L,t.practiceChoiceAnswers,t.choiceMemorized,t.termMemorized,t.fillMemorized,t.calcMemorized,t.shortMemorized,t.essayMemorized]),fa=!ve&&n!=="handbook";return e.jsxs("div",{"data-paper":He,"data-font":Ke,className:"paper-canvas min-h-screen w-full overflow-x-hidden text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200",children:[e.jsx("a",{href:"#main-content",className:"sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-xl focus:text-xs focus:font-bold focus:shadow-lg",children:"跳至主内容"}),!ve&&e.jsx(tr,{searchQuery:x,onSearchChange:Y,onOpenSync:()=>Ve(!0),onOpenHandbook:()=>Ie(s?`ch${s}`:h),onToggleMobileMenu:()=>be(!Xe),onToggleMobileRightDrawer:()=>z(u=>!u),isLeftCollapsed:ae,onToggleLeftCollapsed:gt,isRightCollapsed:G,onToggleRightCollapsed:St,paperTheme:He,onChangePaperTheme:ea,fontTheme:Ke,onChangeFontTheme:ta,fontSize:ct,onChangeFontSize:aa,activeMode:n}),e.jsxs("div",{className:"flex-1 w-full flex items-start overflow-hidden",children:[!ve&&e.jsx(or,{currentMode:n,onSelectMode:w,chapters:et||[],selectedChapterId:s,onSelectChapter:Ge,onOpenHandbookChapter:u=>Ie(`ch${u}`),onOpenHandbookSection:u=>Ie(u),activeHandbookSection:sr(h).sectionId,memorizedList:t.memorized,recitationQuestions:Se||[],homeworkCompleted:t.homeworkCompleted,homeworkQuestions:$e||[],practiceProgress:_a,className:Xe?"fixed inset-y-0 left-0 z-[45] flex shadow-2xl":"flex",onCloseMobile:()=>be(!1),isCollapsed:Xe?!1:_e||ae,onToggleCollapse:()=>{_e?be(u=>!u):gt()},activeQuickFilter:n==="homework"?P==="uncompleted"?"pending":P==="completed"?"done":null:n==="practice"?M==="unmemorized"?"pending":M==="memorized"?"done":null:n==="recitation"?S==="unmemorized"?"pending":S==="memorized"?"done":null:null,onQuickFilter:u=>{if(n==="homework"){const D=u==="pending"?"uncompleted":"completed";O(Z=>Z===D?"all":D),ee(0)}else if(n==="practice"){const D=u==="pending"?"unmemorized":"memorized";q(Z=>Z===D?"all":D)}else{w("recitation");const D=u==="pending"?"unmemorized":"memorized";A(Z=>Z===D?"all":D),K(0)}}}),Xe&&e.jsx("div",{className:"fixed inset-0 bg-slate-900/40 z-[42] md:hidden backdrop-blur-sm",onClick:()=>be(!1)}),e.jsxs("main",{id:"main-content","data-paper":He,"data-font":Ke,style:{"--reader-font-size":`${ct}px`,"--reader-font-scale":String(ct/16)},className:`bg-transparent flex-1 w-full min-w-0 overflow-hidden flex flex-col ${ve?"h-screen":n==="handbook"?"h-[calc(100dvh-3.5rem)]":"min-h-[calc(100dvh-3.5rem)] sm:h-[calc(100vh-3.5rem)]"}`,children:[n==="recitation"&&e.jsx(mr,{questions:je,currentIndex:Qe,onPrev:()=>K(Math.max(0,Qe-1)),onNext:()=>K(Math.min(Math.max(0,je.length-1),Qe+1)),onJumpToIndex:K,memorizedList:t.memorized,starredList:t.starred,onToggleMemorized:a,onToggleStar:r,activeFilter:S,onSelectFilter:ca,totalCount:ra,memorizedCount:sa,starredCount:ia,chapters:et,selectedChapterId:s,onSelectChapter:Ge,onOpenHandbook:Ie}),n==="homework"&&e.jsx(hr,{questions:Re,currentIndex:Ze,onPrev:()=>ee(Math.max(0,Ze-1)),onNext:()=>ee(Math.min(Math.max(0,Re.length-1),Ze+1)),onJumpToIndex:ee,completedList:t.homeworkCompleted,onToggleCompleted:l,starredList:t.starred,onToggleStar:r,activeFilter:P,onSelectFilter:da,totalCount:oa,completedCount:na,starredCount:la,chapters:et,selectedChapterId:s,onSelectChapter:Ge,onOpenHandbook:Ie}),n==="practice"&&e.jsx(i.Suspense,{fallback:e.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载中…"}),children:e.jsx(jr,{terms:fe,currentTermIndex:we,onJumpToTermIndex:Ce,singleChoices:ke,currentChoiceIndex:ne,onJumpToChoiceIndex:he,calculations:Te,currentCalcIndex:le,onJumpToCalcIndex:Pe,fillIns:Ee,currentFillIndex:ce,onJumpToFillIndex:ze,shortAnswers:Ne,currentShortIndex:se,onJumpToShortIndex:Be,essays:Le,currentEssayIndex:te,onJumpToEssayIndex:Ye,termMemorized:t.termMemorized,onToggleTermMemorized:d,termStarred:t.termStarred||[],onToggleTermStarred:m,choiceMemorized:t.choiceMemorized||[],onToggleChoiceMemorized:p,choiceStarred:t.choiceStarred||[],onToggleChoiceStarred:c,calcMemorized:t.calcMemorized||[],onToggleCalcMemorized:b,calcStarred:t.calcStarred||[],onToggleCalcStarred:k,fillMemorized:t.fillMemorized||[],onToggleFillMemorized:_,fillStarred:t.fillStarred||[],onToggleFillStarred:j,shortMemorized:t.shortMemorized||[],onToggleShortMemorized:y,shortStarred:t.shortStarred||[],onToggleShortStarred:T,essayMemorized:t.essayMemorized||[],onToggleEssayMemorized:X,essayStarred:t.essayStarred||[],onToggleEssayStarred:B,choiceAnswers:t.practiceChoiceAnswers||{},choiceWrongCounts:t.practiceChoiceWrongCounts||{},onSetChoiceAnswer:N,onClearChoiceAnswer:g,onClearAllChoiceAnswers:V,practiceAttempted:t.practiceAttempted,onMarkAttempted:I,isImmersive:U,onToggleImmersive:Ue,activePracticeTab:L,onPracticeTabChange:R,statusFilter:M,onStatusFilterChange:q,searchQuery:x,selectedChapterId:s,onSelectChapter:f,onOpenHandbook:Ie})}),n==="mock-exam"&&e.jsx(i.Suspense,{fallback:e.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载中…"}),children:e.jsx(Ir,{termsBank:fe,fillInsBank:Ee,singleChoicesBank:ke,calculationsBank:Te,shortAnswersBank:Ne,essaysBank:Le,onFinishExam:v})}),n==="handbook"&&e.jsx(i.Suspense,{fallback:e.jsx("div",{className:"flex-1 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400",children:"加载全本讲义中…"}),children:e.jsx(Rr,{anchor:h,onAnchorChange:o,paperTheme:He,fontTheme:Ke,isImmersive:U,onToggleImmersive:Ue})})]}),fa&&e.jsx(jt,{...kt,className:"hidden lg:flex"}),E&&n!=="handbook"&&e.jsxs("div",{className:"fixed inset-0 z-[45] lg:hidden flex justify-end",children:[e.jsx("div",{className:"fixed inset-0 z-[42] bg-slate-900/40 backdrop-blur-sm",onClick:()=>z(!1),"aria-hidden":"true"}),e.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"题号矩阵与大纲",className:"relative z-[45] h-full max-w-full bg-white dark:bg-slate-900 shadow-2xl overscroll-contain flex",children:e.jsx(jt,{...kt,isCollapsed:!1,onToggleCollapse:()=>z(!1),className:"flex h-full"})})]})]}),e.jsx(i.Suspense,{fallback:qe?e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm text-sm text-white",children:"加载中…"}):null,children:e.jsx(Er,{isOpen:qe,onClose:()=>Ve(!1),state:t,onImportState:C})})]})}Ga.createRoot(document.getElementById("root")).render(e.jsx(oe.StrictMode,{children:e.jsx(Tr,{})}));export{qt as C,Wr as E,Fr as F,Wt as H,ft as M,Or as S,Yr as T,nr as a,Bt as b,et as c,Mr as d,Dr as e,ar as f,mt as g,Tt as h,e as j,sr as r,ye as s,Ut as u};
